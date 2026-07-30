'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { AudioLines, Mic, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { cn } from '@/lib/utils';

import { AudioPlayer } from './AudioPlayer';
import { PermissionDialog } from './PermissionDialog';
import { RecordingControls } from './RecordingControls';
import { RecordingTimer } from './RecordingTimer';

export interface VoiceRecordingValue {
  blob: Blob;
  mimeType: string;
  duration: number;
  fileName: string;
  fileSize: number;
  audioUrl: string;
}

interface VoiceRecorderProps {
  value?: VoiceRecordingValue;
  onChange: (value?: VoiceRecordingValue) => void;
  disabled?: boolean;
}

export function VoiceRecorder({ value, onChange, disabled }: VoiceRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [duration, setDuration] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [audioUrl, setAudioUrl] = useState<string | null>(value?.audioUrl ?? null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(value?.blob ?? null);
  const [mimeType, setMimeType] = useState<string>(value?.mimeType ?? 'audio/webm');
  const [fileSize, setFileSize] = useState<number | null>(value?.fileSize ?? null);
  const [status, setStatus] = useState<'idle' | 'recording' | 'paused' | 'complete' | 'error'>('idle');
  const [error, setError] = useState<string | null>(null);
  const [hasPreviewed, setHasPreviewed] = useState(false);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);
  const cancelRef = useRef(false);
  const durationRef = useRef(0);
  const audioUrlRef = useRef<string | null>(value?.audioUrl ?? null);

  const supportsPauseResume =
    typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && 'pause' in MediaRecorder.prototype;

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
      }
      streamRef.current?.getTracks().forEach((track) => track.stop());
      if (audioUrlRef.current) {
        console.log('[voice-recorder] revoking object URL on unmount', audioUrlRef.current);
        URL.revokeObjectURL(audioUrlRef.current);
        audioUrlRef.current = null;
      }
    };
  }, []);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const startTimer = () => {
    clearTimer();
    timerRef.current = window.setInterval(() => {
      durationRef.current += 1;
      setDuration(durationRef.current);
    }, 1000);
  };

  const cleanupStream = () => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    mediaRecorderRef.current = null;
  };

  const revokeCurrentAudioUrl = (reason: string) => {
    if (!audioUrlRef.current) return;
    console.log(`[voice-recorder] revoking object URL (${reason})`, audioUrlRef.current);
    URL.revokeObjectURL(audioUrlRef.current);
    audioUrlRef.current = null;
  };

  const setRecordingUrl = (url: string | null) => {
    audioUrlRef.current = url;
    setAudioUrl(url);
  };

  const resetRecordingState = () => {
    clearTimer();
    cleanupStream();
    durationRef.current = 0;
    chunksRef.current = [];
    setDuration(0);
    setAudioDuration(0);
    setIsRecording(false);
    setIsPaused(false);
    setStatus('idle');
    setError(null);
    setHasPreviewed(false);
    setAudioBlob(null);
    setRecordingUrl(null);
    setFileSize(null);
    setMimeType('audio/webm');
  };

  const startRecording = async () => {
    if (disabled) return;

    clearTimer();
    cancelRef.current = false;
    durationRef.current = 0;
    setError(null);
    setHasPreviewed(false);
    setStatus('recording');
    setIsRecording(true);
    setIsPaused(false);
    setDuration(0);
    setAudioDuration(0);

    if (!navigator.mediaDevices?.getUserMedia || typeof window.MediaRecorder === 'undefined') {
      console.error('[voice-recorder] unsupported browser APIs', {
        supportsGetUserMedia: Boolean(navigator.mediaDevices?.getUserMedia),
        hasMediaRecorder: typeof window.MediaRecorder !== 'undefined',
      });
      setIsRecording(false);
      setIsPaused(false);
      setStatus('error');
      setError('This browser does not support voice recording.');
      return;
    }

    const preferredMimeTypes = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
    const mimeSupport = preferredMimeTypes.map((type) => ({
      type,
      recorderSupported: MediaRecorder.isTypeSupported(type),
      playbackSupported: document.createElement('audio').canPlayType(type),
    }));
    const selectedMimeType = preferredMimeTypes.find((type) => {
      const recorderSupported = MediaRecorder.isTypeSupported(type);
      const playbackSupported = document.createElement('audio').canPlayType(type);
      return recorderSupported && playbackSupported !== '';
    });

    console.log('[voice-recorder] MIME support check', mimeSupport);

    if (!selectedMimeType) {
      setIsRecording(false);
      setIsPaused(false);
      setStatus('error');
      setError('This browser does not support a compatible audio recording and playback format.');
      return;
    }

    console.log('[voice-recorder] starting capture', {
      selectedMimeType,
      supportsGetUserMedia: Boolean(navigator.mediaDevices?.getUserMedia),
      hasMediaRecorder: typeof window.MediaRecorder !== 'undefined',
    });

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      console.log('[voice-recorder] microphone permission granted', stream.getAudioTracks().length);
      streamRef.current = stream;
      chunksRef.current = [];
      console.log('[voice-recorder] chunk buffer reset', { chunkCount: chunksRef.current.length });

      const recorder = new MediaRecorder(stream, { mimeType: selectedMimeType });
      mediaRecorderRef.current = recorder;
      setMimeType(selectedMimeType);

      recorder.onstart = () => {
        console.log('[voice-recorder] MediaRecorder started', { state: recorder.state, mimeType: recorder.mimeType });
      };

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
          console.log('[voice-recorder] chunk received', {
            size: event.data.size,
            type: event.data.type,
            totalChunks: chunksRef.current.length,
            chunkSizes: chunksRef.current.map((chunk) => chunk.size),
          });
        } else {
          console.warn('[voice-recorder] empty chunk ignored', {
            size: event.data.size,
            type: event.data.type,
            recorderState: recorder.state,
          });
        }
      };

      recorder.onerror = (event) => {
        console.error('[voice-recorder] recorder error', event);
        setStatus('error');
        setError('Recording was interrupted. Please try again.');
        cleanupStream();
      };

      recorder.onstop = () => {
        const outputMimeType = recorder.mimeType || selectedMimeType;
        console.log('[voice-recorder] MediaRecorder stopped', {
          state: recorder.state,
          chunkCount: chunksRef.current.length,
          chunkSizes: chunksRef.current.map((chunk) => chunk.size),
          selectedMimeType,
          recorderMimeType: recorder.mimeType,
          outputMimeType,
        });

        if (cancelRef.current) {
          chunksRef.current = [];
          cleanupStream();
          setIsRecording(false);
          setIsPaused(false);
          setStatus('idle');
          setError(null);
          return;
        }

        const blob = new Blob(chunksRef.current, { type: outputMimeType });
        console.log('[voice-recorder] blob created', {
          size: blob.size,
          type: blob.type,
          chunkCount: chunksRef.current.length,
          chunkTypes: chunksRef.current.map((chunk) => chunk.type),
        });

        if (blob.size === 0) {
          console.error('[voice-recorder] empty blob created');
          setStatus('error');
          setError('The recording was empty. Try again.');
          cleanupStream();
          chunksRef.current = [];
          return;
        }

        const nextUrl = URL.createObjectURL(blob);
        console.log('[voice-recorder] object URL created', nextUrl);
        revokeCurrentAudioUrl('replaced by new recording');
        const fileName = `voice-note-${Date.now()}.${blob.type.includes('mp4') ? 'm4a' : 'webm'}`;

        setAudioBlob(blob);
        setRecordingUrl(nextUrl);
        setMimeType(outputMimeType);
        setFileSize(blob.size);
        setStatus('complete');
        setIsRecording(false);
        setIsPaused(false);
        onChange({
          blob,
          mimeType: outputMimeType,
          duration: durationRef.current,
          fileName,
          fileSize: blob.size,
          audioUrl: nextUrl,
        });
        cleanupStream();
      };

      recorder.start();
      startTimer();
    } catch (error) {
      console.error('[voice-recorder] getUserMedia failed', error);
      setStatus('error');
      setError('Microphone permission was denied or unavailable.');
      setIsRecording(false);
      setIsPaused(false);
      cleanupStream();
    }
  };

  const pauseRecording = () => {
    if (!mediaRecorderRef.current || mediaRecorderRef.current.state !== 'recording') return;
    mediaRecorderRef.current.pause();
    clearTimer();
    setIsPaused(true);
    setStatus('paused');
    console.log('[voice-recorder] MediaRecorder paused', { state: mediaRecorderRef.current.state });
  };

  const resumeRecording = () => {
    if (!mediaRecorderRef.current || mediaRecorderRef.current.state !== 'paused') return;
    mediaRecorderRef.current.resume();
    startTimer();
    setIsPaused(false);
    setStatus('recording');
    console.log('[voice-recorder] MediaRecorder resumed', { state: mediaRecorderRef.current.state });
  };

  const stopRecording = () => {
    if (!mediaRecorderRef.current || mediaRecorderRef.current.state === 'inactive') return;
    clearTimer();
    try {
      if (mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.requestData();
        console.log('[voice-recorder] requested final data chunk before stop');
      }
    } catch (error) {
      console.warn('[voice-recorder] requestData before stop failed', error);
    }
    console.log('[voice-recorder] stopping MediaRecorder', { state: mediaRecorderRef.current.state });
    mediaRecorderRef.current.stop();
  };

  const cancelRecording = () => {
    cancelRef.current = true;
    clearTimer();
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    } else {
      revokeCurrentAudioUrl('cancel/discard');
      resetRecordingState();
      onChange(undefined);
    }
  };

  const deleteRecording = () => {
    revokeCurrentAudioUrl('delete');
    resetRecordingState();
    onChange(undefined);
  };

  const hasRecording = Boolean(audioUrl && audioBlob);

  return (
    <div className="flex flex-col gap-4">
      <div
        className={cn(
          'rounded-2xl border border-border bg-background p-4 shadow-sm transition-colors',
          isRecording && 'border-destructive/40 bg-destructive/5',
          status === 'error' && 'border-warning/40 bg-warning/10'
        )}
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className={cn(
                  'flex h-11 w-11 shrink-0 items-center justify-center rounded-full',
                  isRecording ? 'bg-destructive/15 text-destructive' : 'bg-primary-subtle text-primary'
                )}
              >
                {isRecording ? <Mic className="h-5 w-5" /> : <AudioLines className="h-5 w-5" />}
              </div>
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                  Voice note
                  {isRecording ? (
                    <span className="rounded-full bg-destructive/15 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.2em] text-destructive">
                      Live
                    </span>
                  ) : null}
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  Record a short message to explain the issue more clearly.
                </p>
              </div>
            </div>
            <div className="rounded-full border border-border/70 bg-muted/50 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-muted-foreground">
              {status === 'recording' ? 'Recording' : status === 'paused' ? 'Paused' : status === 'complete' ? 'Ready' : 'Idle'}
            </div>
          </div>

          <div className="flex flex-col gap-3 rounded-xl border border-border/60 bg-surface/70 p-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <RecordingTimer duration={duration} isRecording={isRecording} isPaused={isPaused} status={status} />
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" />
                {status === 'recording' ? 'Microphone live' : 'Ready to capture'}
              </div>
            </div>

            <AnimatePresence mode="wait">
              {status === 'recording' || status === 'paused' ? (
                <motion.div
                  key="waveform"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="flex items-end justify-between gap-[3px] overflow-hidden rounded-lg bg-background/80 px-3 py-3"
                >
                  {Array.from({ length: 12 }).map((_, index) => {
                    const baseHeight = 10 + ((index % 4) + 1) * 5;
                    return (
                      <motion.span
                        key={index}
                        className="w-[3px] rounded-full bg-primary/80"
                        animate={{ height: [baseHeight, baseHeight + 8, baseHeight] }}
                        transition={{ duration: 0.9 + index * 0.04, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ height: baseHeight }}
                      />
                    );
                  })}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <RecordingControls
            isRecording={isRecording}
            isPaused={isPaused}
            canPause={supportsPauseResume}
            hasRecording={hasRecording}
            disabled={disabled}
            onStart={startRecording}
            onPause={pauseRecording}
            onResume={resumeRecording}
            onStop={stopRecording}
            onCancel={cancelRecording}
            onDelete={deleteRecording}
          />

          {error ? (
            <PermissionDialog title="Recording unavailable" message={error} onDismiss={() => setError(null)} />
          ) : null}

          {hasRecording && audioUrl ? (
            <div className="flex flex-col gap-2 rounded-xl border border-primary/20 bg-primary/5 p-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-medium text-foreground">Playback preview</div>
                  <p className="text-sm text-muted-foreground">
                    Listen to your message before moving on. You can re-record anytime.
                  </p>
                </div>
                {hasPreviewed ? (
                  <span className="rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-success">
                    Previewed
                  </span>
                ) : null}
              </div>
              <AudioPlayer
                audioUrl={audioUrl}
                mimeType={mimeType}
                duration={audioDuration || duration}
                fileSize={fileSize ?? 0}
                onPlaybackStart={() => setHasPreviewed(true)}
                onLoadedMetadata={(durationValue) => setAudioDuration(durationValue)}
              />
            </div>
          ) : null}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Voice notes help our team understand the context more clearly. Recordings are stored locally in your browser until you submit the form.
      </p>
    </div>
  );
}

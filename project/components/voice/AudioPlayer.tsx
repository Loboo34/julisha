'use client';

import { motion } from 'framer-motion';
import { AudioLines, Volume2 } from 'lucide-react';
import { useEffect, useRef } from 'react';

interface AudioPlayerProps {
  audioUrl: string;
  mimeType: string;
  duration: number;
  fileSize: number;
  onPlaybackStart?: () => void;
  onLoadedMetadata?: (duration: number) => void;
}

export function AudioPlayer({ audioUrl, mimeType, duration, fileSize, onPlaybackStart, onLoadedMetadata }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const onLoadedMetadataRef = useRef(onLoadedMetadata);
  const formatSize = (value: number) => {
    if (value < 1024) return `${value} B`;
    if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`;
    return `${(value / (1024 * 1024)).toFixed(1)} MB`;
  };

  useEffect(() => {
    onLoadedMetadataRef.current = onLoadedMetadata;
  }, [onLoadedMetadata]);

  useEffect(() => {
    const node = audioRef.current;
    if (!node) return;

    console.log('[voice-recorder] audio source assigned', {
      audioUrl,
      mimeType,
      readyState: node.readyState,
      networkState: node.networkState,
    });

    const handleLoadedMetadata = () => {
      console.log('[voice-recorder] audio loaded metadata', {
        duration: node.duration,
        readyState: node.readyState,
        networkState: node.networkState,
        src: node.currentSrc,
      });
      if (Number.isFinite(node.duration) && node.duration > 0) {
        onLoadedMetadataRef.current?.(Math.round(node.duration));
      } else {
        console.warn('[voice-recorder] audio metadata loaded without a finite duration', {
          duration: node.duration,
          readyState: node.readyState,
          networkState: node.networkState,
        });
      }
    };

    const handleCanPlay = () => {
      console.log('[voice-recorder] audio can play', {
        duration: node.duration,
        readyState: node.readyState,
        networkState: node.networkState,
        src: node.currentSrc,
      });
    };

    const handleError = () => {
      console.warn('[voice-recorder] audio playback error', {
        message: node.error?.message,
        code: node.error?.code,
        readyState: node.readyState,
        networkState: node.networkState,
        src: node.currentSrc,
      });
    };

    node.addEventListener('loadedmetadata', handleLoadedMetadata);
    node.addEventListener('canplay', handleCanPlay);
    node.addEventListener('error', handleError);
    node.load();

    return () => {
      node.removeEventListener('loadedmetadata', handleLoadedMetadata);
      node.removeEventListener('canplay', handleCanPlay);
      node.removeEventListener('error', handleError);
    };
  }, [audioUrl, mimeType]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-border bg-surface/70 p-4"
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-subtle text-primary">
          <AudioLines className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Volume2 className="h-4 w-4" />
            Listen back to your message
          </div>
          <audio
            ref={audioRef}
            controls
            key={audioUrl}
            className="mt-3 w-full"
            src={audioUrl}
            preload="auto"
            onPlay={onPlaybackStart}
          >
            <track kind="captions" />
          </audio>
          <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
            <span>Duration: {formatDuration(duration)}</span>
            <span>Format: {mimeType || 'audio/webm'}</span>
            <span>Size: {formatSize(fileSize)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function formatDuration(value: number) {
  const minutes = Math.floor(value / 60);
  const seconds = value % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

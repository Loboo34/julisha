'use client';

import { Pause, Play, RotateCcw, Square, Trash2, Mic } from 'lucide-react';

import { Button } from '@/components/ui/button';

interface RecordingControlsProps {
  isRecording: boolean;
  isPaused: boolean;
  canPause: boolean;
  hasRecording: boolean;
  disabled?: boolean;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onCancel: () => void;
  onDelete: () => void;
}

export function RecordingControls({
  isRecording,
  isPaused,
  canPause,
  hasRecording,
  disabled,
  onStart,
  onPause,
  onResume,
  onStop,
  onCancel,
  onDelete,
}: RecordingControlsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {!isRecording && !hasRecording ? (
        <Button
          type="button"
          onClick={onStart}
          disabled={disabled}
          className="gap-2"
          aria-label="Start recording"
        >
          <Mic className="h-4 w-4" />
          Start recording
        </Button>
      ) : null}

      {isRecording && canPause ? (
        <Button
          type="button"
          variant="outline"
          onClick={isPaused ? onResume : onPause}
          className="gap-2"
          aria-label={isPaused ? 'Resume recording' : 'Pause recording'}
        >
          {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
          {isPaused ? 'Resume' : 'Pause'}
        </Button>
      ) : null}

      {isRecording ? (
        <Button
          type="button"
          variant="secondary"
          onClick={onStop}
          className="gap-2"
          aria-label="Stop recording"
        >
          <Square className="h-4 w-4" />
          Stop
        </Button>
      ) : null}

      {isRecording || hasRecording ? (
        <Button
          type="button"
          variant="ghost"
          onClick={onCancel}
          className="gap-2"
          aria-label={hasRecording ? 'Discard recording' : 'Cancel recording'}
        >
          <RotateCcw className="h-4 w-4" />
          {hasRecording ? 'Discard' : 'Cancel'}
        </Button>
      ) : null}

      {hasRecording ? (
        <Button
          type="button"
          variant="destructive"
          onClick={onDelete}
          className="gap-2"
          aria-label="Delete recording"
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      ) : null}
    </div>
  );
}

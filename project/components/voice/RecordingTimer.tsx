'use client';

import { motion } from 'framer-motion';
import { Clock3 } from 'lucide-react';

interface RecordingTimerProps {
  duration: number;
  isRecording: boolean;
  isPaused: boolean;
  status: 'idle' | 'recording' | 'paused' | 'complete' | 'error';
}

export function RecordingTimer({
  duration,
  isRecording,
  isPaused,
  status,
}: RecordingTimerProps) {
  const formatTime = (value: number) => {
    const minutes = Math.floor(value / 60);
    const seconds = value % 60;
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center gap-2 text-sm font-medium text-foreground">
        <Clock3 className="h-4 w-4 text-primary" />
        <span>{formatTime(duration)}</span>
        <span className="text-muted-foreground">
          {status === 'recording' && 'Recording…'}
          {status === 'paused' && 'Paused'}
          {status === 'complete' && 'Complete'}
          {status === 'idle' && 'Ready'}
          {status === 'error' && 'Error'}
        </span>
      </div>
      <motion.div
        initial={false}
        animate={{ opacity: isRecording || isPaused ? 1 : 0.6 }}
        className="flex items-center gap-1.5"
      >
        <span
          className={cn(
            'h-2.5 w-2.5 rounded-full',
            status === 'recording' ? 'animate-pulse bg-destructive' : 'bg-muted-foreground/50'
          )}
        />
        <span className="text-xs uppercase tracking-[0.24em] text-muted-foreground">
          {status === 'recording' ? 'Live' : status === 'paused' ? 'Paused' : 'Ready'}
        </span>
      </motion.div>
    </div>
  );
}

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

'use client';

import { VoiceRecorder, type VoiceRecordingValue } from '@/components/voice/VoiceRecorder';

interface VoiceRecorderFieldProps {
  value?: string;
  onChange: (name: string | undefined) => void;
  onRecordingChange?: (recording?: VoiceRecordingValue) => void;
  disabled?: boolean;
}

export function VoiceRecorderField({
  value,
  onChange,
  onRecordingChange,
  disabled,
}: VoiceRecorderFieldProps) {
  const handleRecordingChange = (recording?: VoiceRecordingValue) => {
    if (recording) {
      onChange(recording.fileName);
    } else {
      onChange(undefined);
    }
    onRecordingChange?.(recording);
  };

  return <VoiceRecorder value={undefined} onChange={handleRecordingChange} disabled={disabled} />;
}

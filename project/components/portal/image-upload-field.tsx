'use client';

import { useRef, useState } from 'react';
import { ImagePlus, X, FileImage } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface UploadedImage {
  id: string;
  name: string;
  preview: string;
  size: number;
}

interface ImageUploadFieldProps {
  value?: UploadedImage[];
  onChange: (images: UploadedImage[]) => void;
  max?: number;
  disabled?: boolean;
}

export function ImageUploadField({
  value = [],
  onChange,
  max = 3,
  disabled,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    setError(null);

    const remaining = max - value.length;
    if (remaining <= 0) {
      setError(`You can attach up to ${max} images.`);
      return;
    }

    const accepted = Array.from(files)
      .slice(0, remaining)
      .filter((f) => f.type.startsWith('image/'));

    if (accepted.length === 0) {
      setError('Please upload image files only.');
      return;
    }

    const next = accepted.map((file) => ({
      id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2, 7)}`,
      name: file.name,
      preview: URL.createObjectURL(file),
      size: file.size,
    }));

    onChange([...value, ...next]);
  };

  const remove = (id: string) => {
    const target = value.find((img) => img.id === id);
    if (target) URL.revokeObjectURL(target.preview);
    onChange(value.filter((img) => img.id !== id));
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const formatSize = (bytes: number) =>
    bytes < 1024 ? `${bytes} B` : `${Math.round(bytes / 1024)} KB`;

  return (
    <div className="flex flex-col gap-3">
      {/* Drop zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={cn(
          'flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-background px-4 py-8 text-center transition-colors',
          dragOver && 'border-primary bg-primary-subtle/40',
          disabled && 'pointer-events-none opacity-50'
        )}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-subtle text-primary">
          <ImagePlus className="h-5 w-5" />
        </span>
        <p className="text-sm font-medium text-foreground">
          {dragOver ? 'Drop images here' : 'Click or drag to upload'}
        </p>
        <p className="text-xs text-muted-foreground">
          PNG, JPG up to 5MB · {value.length}/{max} attached
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          disabled={disabled}
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = '';
          }}
        />
      </div>

      {error && <p className="text-sm font-medium text-destructive">{error}</p>}

      {/* Previews */}
      {value.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {value.map((img) => (
            <div
              key={img.id}
              className="group relative overflow-hidden rounded-lg border border-border bg-surface"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.preview}
                alt={img.name}
                className="aspect-video w-full object-cover"
              />
              <div className="flex items-center gap-1.5 p-2">
                <FileImage className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                <span className="flex-1 truncate text-2xs text-muted-foreground">
                  {img.name}
                </span>
                <span className="text-2xs text-muted-foreground/70">
                  {formatSize(img.size)}
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  remove(img.id);
                }}
                className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-foreground/70 text-background opacity-0 transition-opacity group-hover:opacity-100"
                aria-label="Remove image"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

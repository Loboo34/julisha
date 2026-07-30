'use client';

import { useState } from 'react';
import { MapPin, LocateFixed, Crosshair, X } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

export interface GpsValue {
  lat: number;
  lng: number;
  label: string;
}

interface GpsSelectorFieldProps {
  value: GpsValue | null;
  onChange: (value: GpsValue | null) => void;
}

/**
 * GPS selector with a mock map grid and a "use my location" button
 * backed by the browser Geolocation API (falls back gracefully).
 */
export function GpsSelectorField({ value, onChange }: GpsSelectorFieldProps) {
  const [locating, setLocating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [manualLabel, setManualLabel] = useState('');

  const useMyLocation = () => {
    setError(null);
    setLocating(true);

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      // Graceful fallback: drop a pin at a plausible city centre
      const fallback: GpsValue = {
        lat: 12.9716,
        lng: 77.5946,
        label: 'Approximate location (Bengaluru)',
      };
      onChange(fallback);
      setLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onChange({
          lat: Number(pos.coords.latitude.toFixed(4)),
          lng: Number(pos.coords.longitude.toFixed(4)),
          label: `Pinned location (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`,
        });
        setLocating(false);
      },
      () => {
        setError('Could not access your location. Pin it on the map instead.');
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const pinOnMap = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    // Map the 0-100 grid to a lat/lng range around a city centre
    const lat = 12.97 + (50 - y) * 0.004;
    const lng = 77.59 + (x - 50) * 0.004;
    onChange({
      lat: Number(lat.toFixed(4)),
      lng: Number(lng.toFixed(4)),
      label: manualLabel || `Pinned location (${lat.toFixed(2)}, ${lng.toFixed(2)})`,
    });
  };

  const clear = () => {
    onChange(null);
    setManualLabel('');
    setError(null);
  };

  // Translate lat/lng to a position on the mock grid (inverse of pinOnMap)
  const pinX = value ? ((value.lng - 77.59) / 0.004 + 50) * 1 : 0;
  const pinY = value ? (50 - (value.lat - 12.97) / 0.004) * 1 : 0;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <Button
          type="button"
          variant="outline"
          onClick={useMyLocation}
          disabled={locating}
          className="gap-2"
        >
          <LocateFixed
            className={cn('h-4 w-4', locating && 'animate-spin')}
          />
          {locating ? 'Locating…' : 'Use my location'}
        </Button>
        {value && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={clear}
            className="gap-1.5 text-muted-foreground"
          >
            <X className="h-3.5 w-3.5" />
            Clear
          </Button>
        )}
      </div>

      {error && (
        <p className="text-sm font-medium text-destructive">{error}</p>
      )}

      {/* Mock map */}
      <div
        onClick={pinOnMap}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            (e.currentTarget as HTMLDivElement).click();
          }
        }}
        className="relative h-56 w-full cursor-crosshair overflow-hidden rounded-xl border border-border bg-grid bg-grid-sm"
        aria-label="Map — click to pin your location"
      >
        {/* Map "roads" */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/3 top-0 h-full w-px bg-border" />
          <div className="absolute left-2/3 top-0 h-full w-px bg-border" />
          <div className="absolute left-0 top-1/3 h-px w-full bg-border" />
          <div className="absolute left-0 top-2/3 h-px w-full bg-border" />
          <div className="absolute left-[15%] top-[15%] h-3 w-3 rounded-full bg-info/40" />
          <div className="absolute right-[20%] top-[25%] h-4 w-4 rounded-full bg-info/40" />
          <div className="absolute bottom-[18%] left-[40%] h-3 w-3 rounded-full bg-success/40" />
        </div>

        {/* Crosshair hint */}
        {!value && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-1 rounded-lg bg-background/80 px-3 py-2 backdrop-blur-sm">
              <Crosshair className="h-5 w-5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                Click to pin your location
              </span>
            </div>
          </div>
        )}

        {/* Pin */}
        {value && (
          <div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-full"
            style={{ left: `${pinX}%`, top: `${pinY}%` }}
          >
            <MapPin className="h-7 w-7 fill-primary text-primary drop-shadow-md" />
            <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground" />
          </div>
        )}
      </div>

      {/* Manual label */}
      <div className="flex flex-col gap-2">
        <Input
          placeholder="Add a landmark or address hint (optional)"
          value={manualLabel}
          onChange={(e) => {
            setManualLabel(e.target.value);
            if (value) {
              onChange({ ...value, label: e.target.value || value.label });
            }
          }}
          aria-label="Location label"
        />
        {value && (
          <div className="flex items-center gap-2 rounded-lg bg-primary-subtle px-3 py-2">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span className="text-sm font-medium text-primary">
              {value.label}
            </span>
            <span className="ml-auto font-mono text-2xs text-primary/70">
              {value.lat}, {value.lng}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

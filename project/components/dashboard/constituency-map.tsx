'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, TrendingUp, AlertTriangle, Activity } from 'lucide-react';

import { wardMarkers, type WardMarker } from '@/lib/queries/dashboard-data';
import { cn } from '@/lib/utils';

// Leaflet CSS must be loaded for the map to render correctly
import 'leaflet/dist/leaflet.css';

const severityConfig: Record<
  WardMarker['severity'],
  { color: string; radius: number; label: string }
> = {
  low: { color: 'hsl(142, 71%, 45%)', radius: 10, label: 'Low' },
  medium: { color: 'hsl(38, 92%, 50%)', radius: 14, label: 'Medium' },
  high: { color: 'hsl(20, 90%, 50%)', radius: 18, label: 'High' },
  critical: { color: 'hsl(0, 80%, 55%)', radius: 24, label: 'Critical' },
};

export function ConstituencyMap({
  selectedWard,
  onSelectWard,
}: {
  selectedWard: string | null;
  onSelectWard: (id: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) {
      return;
    }

    const map = L.map(containerRef.current, {
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: false,
    }).setView([12.965, 77.6], 13);

    L.tileLayer(
      'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
      {
        attribution: '&copy; OpenStreetMap',
      }
    ).addTo(map);

    const layerGroup = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = layerGroup;

    map.invalidateSize();

    return () => {
      layerGroup.clearLayers();
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  useEffect(() => {
    const layerGroup = layerGroupRef.current;
    if (!layerGroup) {
      return;
    }

    layerGroup.clearLayers();

    wardMarkers.forEach((ward) => {
      const cfg = severityConfig[ward.severity];
      const isSelected = selectedWard === ward.id;
      const marker = L.circleMarker([ward.lat, ward.lng], {
        radius: cfg.radius,
        color: cfg.color,
        weight: isSelected ? 3 : 1.5,
        fillColor: cfg.color,
        fillOpacity: isSelected ? 0.5 : 0.35,
      });

      marker.bindPopup(`
        <div class="flex flex-col gap-1">
          <span class="font-semibold text-foreground">${ward.name}</span>
          <span class="text-xs text-muted-foreground">${ward.openIssues} open · ${ward.resolved} resolved</span>
          <span class="mt-1 inline-flex w-fit rounded-full px-2 py-0.5 text-xs font-semibold" style="background-color:${cfg.color}22;color:${cfg.color};">
            ${cfg.label}
          </span>
        </div>
      `);

      marker.on('click', () => onSelectWard(ward.id));
      layerGroup.addLayer(marker);
    });
  }, [onSelectWard, selectedWard]);

  return (
    <div className="relative flex h-full flex-col">
      <div ref={containerRef} className="relative flex-1 overflow-hidden rounded-xl" />

      {/* Legend */}
      <div className="pointer-events-none absolute bottom-4 left-4 z-[500] flex flex-col gap-1.5 rounded-lg border border-border bg-background/90 p-3 backdrop-blur-sm">
        <span className="text-2xs font-semibold uppercase tracking-wider text-muted-foreground">
          Severity
        </span>
        {Object.entries(severityConfig).map(([key, cfg]) => (
          <div key={key} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: cfg.color }}
            />
            <span className="text-xs text-foreground">{cfg.label}</span>
          </div>
        ))}
      </div>

      {/* Ward detail overlay */}
      <AnimatePresence>
        {selectedWard && (
          <WardDetailOverlay
            ward={wardMarkers.find((w) => w.id === selectedWard) ?? null}
            onClose={() => onSelectWard('')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function WardDetailOverlay({
  ward,
  onClose,
}: {
  ward: WardMarker | null;
  onClose: () => void;
}) {
  if (!ward) return null;
  const cfg = severityConfig[ward.severity];
  const resolutionRate = Math.round(
    (ward.resolved / (ward.openIssues + ward.resolved)) * 100
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-auto absolute right-4 top-4 z-[500] w-64 overflow-hidden rounded-xl border border-border bg-background shadow-floating"
    >
      <div
        className="flex items-center gap-2 px-4 py-3"
        style={{ backgroundColor: `${cfg.color}15` }}
      >
        <MapPin className="h-4 w-4" style={{ color: cfg.color }} />
        <span className="flex-1 text-sm font-semibold text-foreground">
          {ward.name}
        </span>
        <button
          onClick={onClose}
          className="text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Close"
        >
          ×
        </button>
      </div>
      <div className="flex flex-col gap-3 p-4">
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-muted/50 p-2.5">
            <div className="text-2xs text-muted-foreground">Open</div>
            <div className="font-display text-lg font-semibold text-foreground">
              {ward.openIssues}
            </div>
          </div>
          <div className="rounded-lg bg-muted/50 p-2.5">
            <div className="text-2xs text-muted-foreground">Resolved</div>
            <div className="font-display text-lg font-semibold text-success">
              {ward.resolved}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1 text-muted-foreground">
              <Activity className="h-3 w-3" />
              Resolution rate
            </span>
            <span className="font-semibold text-foreground">
              {resolutionRate}%
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full rounded-full bg-success"
              style={{ width: `${resolutionRate}%` }}
            />
          </div>
        </div>
        <div
          className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium"
          style={{ backgroundColor: `${cfg.color}15`, color: cfg.color }}
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          {cfg.label} severity zone
        </div>
      </div>
    </motion.div>
  );
}

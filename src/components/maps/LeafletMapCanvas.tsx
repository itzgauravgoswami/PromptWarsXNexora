"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import { URGENCY_STYLES } from "@/config/constants";
import type { Incident } from "@/types";
import { CategoryBadge, UrgencyBadge } from "@/components/ui/badges";

function MapFocusController({
  target,
}: {
  target: { lat: number; lng: number } | null;
}) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo([target.lat, target.lng], 11, { duration: 0.7 });
    }
  }, [map, target]);
  return null;
}

export function LeafletMapCanvas({
  incidents,
  selectedId,
  onSelect,
}: {
  incidents: Incident[];
  selectedId: string | null;
  onSelect: (inc: Incident) => void;
}) {
  const [tileError, setTileError] = useState(false);
  const selected = incidents.find((i) => i.id === selectedId) ?? null;

  return (
    <div className="relative h-[520px] w-full overflow-hidden rounded-2xl border border-[#E7EAF0] bg-[#EDF2F7]">
      {tileError && (
        <div className="absolute left-3 top-3 z-[500] rounded-xl border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs text-amber-900 shadow-xs">
          Map tiles could not load (offline or blocked). Marker coordinates remain
          interactive.
        </div>
      )}

      <MapContainer
        center={[21.1458, 79.0882]}
        zoom={5}
        scrollWheelZoom
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          eventHandlers={{
            tileerror: () => setTileError(true),
          }}
        />
        <MapFocusController
          target={
            selected
              ? { lat: selected.location.lat, lng: selected.location.lng }
              : null
          }
        />

        {incidents.map((inc) => {
          const color = URGENCY_STYLES[inc.urgency].hex;
          const isSelected = inc.id === selectedId;
          return (
            <CircleMarker
              key={inc.id}
              center={[inc.location.lat, inc.location.lng]}
              radius={isSelected ? 12 : 8}
              pathOptions={{
                color: "#FFFFFF",
                weight: isSelected ? 3 : 2,
                fillColor: color,
                fillOpacity: 0.9,
              }}
              eventHandlers={{
                click: () => onSelect(inc),
              }}
            >
              <Popup>
                <div className="min-w-[210px] space-y-2 p-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#193B68]">
                      {inc.id}
                    </span>
                    <UrgencyBadge urgency={inc.urgency} />
                  </div>
                  <p className="text-xs font-bold text-[#17212F]">
                    {inc.title}
                  </p>
                  <div className="flex items-center gap-1.5">
                    <CategoryBadge category={inc.category} />
                  </div>
                  <p className="text-[11px] text-[#667085]">
                    {inc.location.label} (Simulated Demo)
                  </p>
                  <Link
                    href={`/analyze/${inc.id}`}
                    className="inline-block text-xs font-semibold text-[#3678E8] hover:underline"
                  >
                    Open AI Analysis →
                  </Link>
                </div>
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </div>
  );
}

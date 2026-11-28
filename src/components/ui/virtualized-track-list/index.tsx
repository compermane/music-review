'use client';

import { useVirtualizer } from '@tanstack/react-virtual';
import { type JSX, useRef } from 'react';

import { TrackCard } from '@/components/ui/track-card';
import type { Track } from '@/types/track';

interface VirtualizedTrackListProps {
  tracks: Track[];
}

export function VirtualizedTrackList({
  tracks,
}: VirtualizedTrackListProps): JSX.Element {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: tracks.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 73,
    getItemKey: (index) => tracks[index].id,
    overscan: 5,
  });

  return (
    <div
      ref={parentRef}
      role="list"
      className="minimal-scrollbar min-h-0 flex-1 overflow-y-auto pr-1"
    >
      <div
        className="relative w-full"
        style={{ height: `${virtualizer.getTotalSize()}px` }}
      >
        {virtualizer.getVirtualItems().map((virtualItem) => {
          const track = tracks[virtualItem.index];

          return (
            <div
              key={virtualItem.key}
              ref={virtualizer.measureElement}
              data-index={virtualItem.index}
              role="listitem"
              aria-setsize={tracks.length}
              aria-posinset={virtualItem.index + 1}
              className="absolute top-0 left-0 w-full border-b border-[var(--separator)]"
              style={{ transform: `translateY(${virtualItem.start}px)` }}
            >
              <TrackCard track={track} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

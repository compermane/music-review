'use client';

import Image from 'next/image';
import { type JSX } from 'react';

import { Card } from '@/components/layout/card';
import { Text } from '@/components/layout/text';
import type { Track } from '@/types/track';

interface TrackCardProps {
  track: Track;
}

function formatDuration(duration: number): string {
  const minutes = Math.floor(duration / 60);
  const seconds = duration % 60;

  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function TrackCard({ track }: TrackCardProps): JSX.Element {
  return (
    <Card
      variant="transparent"
      className="flex-row items-center gap-3 rounded-none px-0 py-3 shadow-none"
    >
      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-white/5">
        {track.album.cover !== null ? (
          <Image
            src={track.album.cover}
            alt={track.album.title}
            fill
            sizes="48px"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-foreground/20">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4"
              aria-hidden="true"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </div>
        )}
      </div>
      <Card.Header className="min-w-0 flex-1 gap-0.5">
        <div className="flex min-w-0 items-center gap-2">
          <Card.Title className="min-w-0 truncate text-sm font-medium">
            {track.title}
          </Card.Title>
          {track.explicit ? (
            <span className="shrink-0 rounded-sm border border-foreground/15 px-1 py-px text-[10px] font-medium tracking-wider text-foreground/45 uppercase">
              <Text>search.explicit</Text>
            </span>
          ) : null}
        </div>
        <Card.Description className="truncate text-xs text-foreground/50">
          {`${track.artist.name} · ${track.album.title} · ${formatDuration(track.duration)}`}
        </Card.Description>
      </Card.Header>
    </Card>
  );
}

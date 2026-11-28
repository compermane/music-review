'use server';

import { z } from 'zod';

import { actionClient } from '@/lib/safe-action';
import type { Track } from '@/types/track';

const MAX_TRACKS = 1000;

const searchSchema = z.object({
  query: z.string().trim().min(1).max(100),
  limit: z.number().int().min(1).max(100).default(100),
  index: z.number().int().min(0).default(0),
});

interface DeezerArtist {
  id: number;
  name: string;
  picture_medium?: string;
}

interface DeezerAlbum {
  id: number;
  title: string;
  cover?: string;
  cover_medium?: string;
  cover_big?: string;
  cover_xl?: string;
}

interface DeezerTrack {
  id: number;
  title: string;
  duration: number;
  explicit_lyrics?: boolean;
  artist: DeezerArtist;
  album: DeezerAlbum;
}

interface DeezerSearchResponse {
  data: DeezerTrack[];
  total?: number;
  next?: string;
}

interface DeezerErrorResponse {
  error: {
    type: string;
    message: string;
    code: number;
  };
}

async function fetchDeezerPage(
  query: string,
  limit: number,
  index: number,
): Promise<DeezerSearchResponse | DeezerErrorResponse> {
  const url = new URL('https://api.deezer.com/search');
  url.searchParams.set('q', query);
  url.searchParams.set('limit', String(limit));
  url.searchParams.set('index', String(index));

  const response = await fetch(url, {
    headers: { Accept: 'application/json' },
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Deezer request failed with status ${response.status}`);
  }

  return (await response.json()) as DeezerSearchResponse | DeezerErrorResponse;
}

export const searchDeezer = actionClient
  .inputSchema(searchSchema)
  .action(async ({ parsedInput: { query, limit, index } }) => {
    const firstPage = await fetchDeezerPage(query, limit, index);

    if ('error' in firstPage) {
      throw new Error(firstPage.error.message);
    }

    const total = firstPage.total ?? firstPage.data.length;
    const available = Math.max(total - index, 0);
    const take = Math.min(available, MAX_TRACKS);
    const pageCount = Math.ceil(take / limit);
    const remainingPages: Array<
      Promise<DeezerSearchResponse | DeezerErrorResponse>
    > = [];

    for (let page = 1; page < pageCount; page += 1) {
      remainingPages.push(fetchDeezerPage(query, limit, index + page * limit));
    }

    const pages = [firstPage, ...(await Promise.all(remainingPages))];
    const rawTracks: DeezerTrack[] = [];

    for (const page of pages) {
      if ('error' in page) {
        throw new Error(page.error.message);
      }

      rawTracks.push(...page.data);
    }

    const uniqueTracks = [
      ...new Map(rawTracks.map((track) => [track.id, track])).values(),
    ];

    const tracks: Track[] = uniqueTracks.map((track) => ({
      id: track.id,
      title: track.title,
      duration: track.duration,
      explicit: track.explicit_lyrics ?? false,
      artist: {
        id: track.artist.id,
        name: track.artist.name,
        picture: track.artist.picture_medium ?? null,
      },
      album: {
        id: track.album.id,
        title: track.album.title,
        cover:
          track.album.cover_big ??
          track.album.cover_xl ??
          track.album.cover_medium ??
          track.album.cover ??
          null,
      },
    }));

    return {
      total,
      truncated: available > take || rawTracks.length < take,
      tracks,
    };
  });

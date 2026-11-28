'use client';

import { useAction } from 'next-safe-action/hooks';
import { type JSX, useCallback, useMemo, useState } from 'react';

import { searchDeezer } from '@/actions/deezer';
import { Text } from '@/components/layout/text';
import SearchBar from '@/components/ui/search-bar';
import { VirtualizedTrackList } from '@/components/ui/virtualized-track-list';
import { useAddToast } from '@/hooks/use-add-toast';
import type { Track } from '@/types/track';

type SearchState = 'idle' | 'executing' | 'success' | 'error';

export default function Home(): JSX.Element {
  const [tracks, setTracks] = useState<Track[]>([]);
  const [truncated, setTruncated] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchState, setSearchState] = useState<SearchState>('idle');
  const addToast = useAddToast();
  const { execute, isExecuting } = useAction(searchDeezer, {
    onError: ({ error }) => {
      setTracks([]);
      setTruncated(false);
      setSearchState('error');
      addToast({
        title:
          error.validationErrors !== undefined
            ? 'toasts.validationFailed'
            : 'toasts.searchFailed',
        variant: 'warning',
      });
    },
    onSuccess: ({ data }) => {
      setTracks(data.tracks);
      setTruncated(data.truncated);
      setHasSearched(true);
      setSearchState('success');
    },
  });

  const handleSearch = useCallback(
    (query: string) => {
      setTracks([]);
      setTruncated(false);
      setSearchState('executing');
      execute({ query });
    },
    [execute],
  );

  const renderTextResult = useMemo(() => {
    if (searchState !== 'success') {
      return null;
    }

    if (tracks.length === 0) {
      return (
        <div className="flex flex-1 items-center justify-center">
          <Text className="text-sm text-foreground/40">search.noResults</Text>
        </div>
      );
    }

    return (
      <>
        <div className="mb-2 flex shrink-0 flex-col gap-1">
          <Text className="text-xs font-medium tracking-wider text-foreground/40 uppercase">
            search.results
          </Text>
          {truncated ? (
            <Text className="text-xs text-foreground/40">search.truncated</Text>
          ) : null}
        </div>
        <VirtualizedTrackList tracks={tracks} />
      </>
    );
  }, [searchState, tracks, truncated]);

  return (
    <main className="flex h-svh flex-col overflow-hidden">
      <div
        className="shrink-0 px-4 transition-[padding-top] duration-500 ease-out"
        style={{ paddingTop: hasSearched ? '3rem' : 'calc(50svh - 3rem)' }}
      >
        <SearchBar onSearch={handleSearch} isSearching={isExecuting} />
      </div>
      <div className="mx-auto flex w-full max-w-4xl min-h-0 flex-1 flex-col px-4 pb-4">
        {renderTextResult}
      </div>
    </main>
  );
}

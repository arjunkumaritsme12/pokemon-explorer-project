import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import { useEffect, useMemo, useState } from 'react';
import { ApiError, fetchPokemonByType, fetchPokemonDetail, fetchPokemonPage } from '../services/pokemonApi';
import type { SortKey } from './usePokemonExplorer.types';

const PAGE_SIZE = 20;
export type { SortKey };

export function usePokemonExplorer(searchTerm: string, typeFilter: string, sortKey: SortKey) {
  const trimmedSearch = searchTerm.trim();
  const mode: 'search' | 'type' | 'browse' = trimmedSearch ? 'search' : typeFilter !== 'all' ? 'type' : 'browse';
  
  // Search
  const { data: searchResult, isLoading: isSearchLoading, error: searchError, refetch: refetchSearch } = useQuery({
    queryKey: ['pokemon-search', trimmedSearch],
    queryFn: () => fetchPokemonDetail(trimmedSearch),
    enabled: mode === 'search',
    retry: false,
    staleTime: 1000 * 60 * 60,
  });

  // Type
  const { data: typeEntries, isLoading: isTypeLoading, error: typeError, refetch: refetchType } = useQuery({
    queryKey: ['pokemon-type', typeFilter],
    queryFn: () => fetchPokemonByType(typeFilter),
    enabled: mode === 'type',
    staleTime: 1000 * 60 * 60,
  });

  const [visibleTypeCount, setVisibleTypeCount] = useState(PAGE_SIZE);
  useEffect(() => {
    setVisibleTypeCount(PAGE_SIZE);
  }, [typeFilter, trimmedSearch]);

  // Browse (Infinite)
  const { 
    data: browseData, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage, 
    isLoading: isBrowseLoading,
    error: browseError,
    refetch: refetchBrowse
  } = useInfiniteQuery({
    queryKey: ['pokemon-browse'],
    queryFn: ({ pageParam = 0 }) => fetchPokemonPage(PAGE_SIZE, pageParam),
    initialPageParam: 0,
    getNextPageParam: (lastPage: any, allPages: any) => lastPage.hasMore ? allPages.length * PAGE_SIZE : undefined,
    enabled: mode === 'browse',
    staleTime: 1000 * 60 * 60,
  });

  const browseEntries = useMemo(() => {
    if (!browseData) return [];
    return browseData.pages.flatMap((p: any) => p.entries);
  }, [browseData]);

  // Sorting
  const sortedTypeEntries = useMemo(() => {
    if (!typeEntries) return null;
    const copy = [...typeEntries];
    copy.sort((a, b) => (sortKey === 'name' ? a.name.localeCompare(b.name) : a.id - b.id));
    return copy;
  }, [typeEntries, sortKey]);

  const sortedBrowseEntries = useMemo(() => {
    const copy = [...browseEntries];
    copy.sort((a, b) => (sortKey === 'name' ? a.name.localeCompare(b.name) : a.id - b.id));
    return copy;
  }, [browseEntries, sortKey]);

  // Derived state
  const visibleEntries = mode === 'type' ? (sortedTypeEntries ?? []).slice(0, visibleTypeCount) : sortedBrowseEntries;
  const totalTypeCount = sortedTypeEntries?.length ?? 0;
  
  const canLoadMore = mode === 'type'
    ? visibleTypeCount < totalTypeCount
    : mode === 'browse' && hasNextPage;

  function loadMore() {
    if (mode === 'type') {
      setVisibleTypeCount((c) => c + PAGE_SIZE);
    } else if (mode === 'browse') {
      fetchNextPage();
    }
  }

  let status: 'idle' | 'loading' | 'loading-more' | 'error' | 'ready' = 'idle';
  let errorKind: 'network' | 'not-found' | 'unknown' | null = null;
  
  const activeError = mode === 'search' ? searchError : mode === 'type' ? typeError : browseError;
  if (activeError) {
    status = 'error';
    if (activeError instanceof ApiError) {
      errorKind = (activeError.message === 'not-found' || activeError.message === 'network') ? activeError.message : 'unknown';
    } else {
      errorKind = 'unknown';
    }
  } else if (mode === 'search' && isSearchLoading) status = 'loading';
  else if (mode === 'type' && isTypeLoading) status = 'loading';
  else if (mode === 'browse' && isBrowseLoading) status = 'loading';
  else if (mode === 'browse' && isFetchingNextPage) status = 'loading-more';
  else status = 'ready';

  function retry() {
    if (mode === 'search') refetchSearch();
    else if (mode === 'type') refetchType();
    else if (mode === 'browse') refetchBrowse();
  }

  return {
    mode,
    status,
    entries: visibleEntries,
    totalTypeCount,
    searchResult: mode === 'search' ? searchResult ?? null : null,
    errorKind,
    canLoadMore,
    loadMore,
    retry,
  };
}

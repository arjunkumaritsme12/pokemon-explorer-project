import { useEffect, useMemo, useState } from 'react';
import { ApiError, fetchPokemonByType, fetchPokemonDetail, fetchPokemonPage } from '../services/pokemonApi';
import type { PokemonDetail, PokemonListEntry } from '../types/pokemon';

const PAGE_SIZE = 20;

export type SortKey = 'id' | 'name';

interface State {
  status: 'idle' | 'loading' | 'loading-more' | 'error' | 'ready';
  entries: PokemonListEntry[];
  hasMore: boolean;
  errorKind: 'network' | 'not-found' | 'unknown' | null;
  searchResult: PokemonDetail | null;
}

export function usePokemonExplorer(searchTerm: string, typeFilter: string, sortKey: SortKey) {
  const [offset, setOffset] = useState(0);
  const [typeEntries, setTypeEntries] = useState<PokemonListEntry[] | null>(null);
  const [state, setState] = useState<State>({
    status: 'idle',
    entries: [],
    hasMore: true,
    errorKind: null,
    searchResult: null,
  });
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [reloadToken, setReloadToken] = useState(0);

  const trimmedSearch = searchTerm.trim();

  // Reset pagination whenever the filter or search changes.
  useEffect(() => {
    setOffset(0);
    setVisibleCount(PAGE_SIZE);
    setTypeEntries(null);
  }, [typeFilter, trimmedSearch]);

  // Search mode: fetch a single exact pokemon.
  useEffect(() => {
    if (!trimmedSearch) return;
    let cancelled = false;
    setState((s) => ({ ...s, status: 'loading', errorKind: null, searchResult: null }));
    fetchPokemonDetail(trimmedSearch)
      .then((detail) => {
        if (cancelled) return;
        setState((s) => ({ ...s, status: 'ready', searchResult: detail, errorKind: null }));
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const kind = err instanceof ApiError && err.message === 'not-found' ? 'not-found'
          : err instanceof ApiError && err.message === 'network' ? 'network' : 'unknown';
        setState((s) => ({ ...s, status: 'error', errorKind: kind, searchResult: null }));
      });
    return () => {
      cancelled = true;
    };
  }, [trimmedSearch, reloadToken]);

  // Type-filter mode: fetch the full member list for the type once.
  useEffect(() => {
    if (trimmedSearch || typeFilter === 'all') return;
    let cancelled = false;
    setState((s) => ({ ...s, status: 'loading', errorKind: null }));
    fetchPokemonByType(typeFilter)
      .then((entries) => {
        if (cancelled) return;
        setTypeEntries(entries);
        setState((s) => ({ ...s, status: 'ready', errorKind: null }));
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const kind = err instanceof ApiError && err.message === 'network' ? 'network' : 'unknown';
        setState((s) => ({ ...s, status: 'error', errorKind: kind }));
      });
    return () => {
      cancelled = true;
    };
  }, [typeFilter, trimmedSearch, reloadToken]);

  // Default browse mode: paginated listing from the API.
  useEffect(() => {
    if (trimmedSearch || typeFilter !== 'all') return;
    let cancelled = false;
    setState((s) => ({ ...s, status: offset === 0 ? 'loading' : 'loading-more', errorKind: null }));
    fetchPokemonPage(PAGE_SIZE, offset)
      .then(({ entries, hasMore }) => {
        if (cancelled) return;
        setState((s) => ({
          ...s,
          status: 'ready',
          entries: offset === 0 ? entries : [...s.entries, ...entries],
          hasMore,
          errorKind: null,
        }));
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        const kind = err instanceof ApiError && err.message === 'network' ? 'network' : 'unknown';
        setState((s) => ({ ...s, status: 'error', errorKind: kind }));
      });
    return () => {
      cancelled = true;
    };
  }, [offset, typeFilter, trimmedSearch, reloadToken]);

  const sortedTypeEntries = useMemo(() => {
    if (!typeEntries) return null;
    const copy = [...typeEntries];
    copy.sort((a, b) => (sortKey === 'name' ? a.name.localeCompare(b.name) : a.id - b.id));
    return copy;
  }, [typeEntries, sortKey]);

  const sortedBrowseEntries = useMemo(() => {
    const copy = [...state.entries];
    copy.sort((a, b) => (sortKey === 'name' ? a.name.localeCompare(b.name) : a.id - b.id));
    return copy;
  }, [state.entries, sortKey]);

  const mode: 'search' | 'type' | 'browse' = trimmedSearch ? 'search' : typeFilter !== 'all' ? 'type' : 'browse';

  const visibleEntries = mode === 'type' ? (sortedTypeEntries ?? []).slice(0, visibleCount) : sortedBrowseEntries;
  const canLoadMore = mode === 'type'
    ? visibleCount < (sortedTypeEntries?.length ?? 0)
    : mode === 'browse' && state.hasMore;

  function loadMore() {
    if (mode === 'type') {
      setVisibleCount((c) => c + PAGE_SIZE);
    } else if (mode === 'browse') {
      setOffset((o) => o + PAGE_SIZE);
    }
  }

  function retry() {
    setReloadToken((t) => t + 1);
  }

  return {
    mode,
    status: state.status,
    entries: visibleEntries,
    totalTypeCount: sortedTypeEntries?.length ?? 0,
    searchResult: state.searchResult,
    errorKind: state.errorKind,
    canLoadMore,
    loadMore,
    retry,
  };
}

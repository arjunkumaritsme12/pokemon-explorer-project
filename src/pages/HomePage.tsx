import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { PokemonGrid } from '../components/PokemonGrid';
import { SearchBar } from '../components/SearchBar';
import { SortControl } from '../components/SortControl';
import { TypeFilter } from '../components/TypeFilter';
import { useDebounce } from '../hooks/useDebounce';
import type { SortKey } from '../hooks/usePokemonExplorer';
import { usePokemonExplorer } from '../hooks/usePokemonExplorer';
import { usePokemonTypes } from '../hooks/usePokemonTypes';
import type { PokemonDetail } from '../types/pokemon';
import { PokemonCard } from '../components/PokemonCard';

interface Props {
  isFavorite: (name: string) => boolean;
  onToggleFavorite: (name: string) => void;
}

export function HomePage({ isFavorite, onToggleFavorite }: Props) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchInput, setSearchInput] = useState(searchParams.get('q') ?? '');
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') ?? 'all');
  const [sortKey, setSortKey] = useState<SortKey>('id');
  const debouncedSearch = useDebounce(searchInput, 350);
  const types = usePokemonTypes();

  useEffect(() => {
    const next = new URLSearchParams();
    if (debouncedSearch.trim()) next.set('q', debouncedSearch.trim());
    if (typeFilter !== 'all') next.set('type', typeFilter);
    setSearchParams(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch, typeFilter]);

  const explorer = usePokemonExplorer(debouncedSearch, typeFilter, sortKey);

  const isInitialLoading = explorer.status === 'loading' && explorer.entries.length === 0 && !explorer.searchResult;

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col gap-3 sm:flex-row">
          <SearchBar value={searchInput} onChange={setSearchInput} />
          <TypeFilter types={types} value={typeFilter} onChange={setTypeFilter} />
        </div>
        {explorer.mode !== 'search' && <SortControl value={sortKey} onChange={setSortKey} />}
      </div>

      {explorer.mode === 'search' ? (
        <SearchResult
          status={explorer.status}
          errorKind={explorer.errorKind}
          query={debouncedSearch}
          result={explorer.searchResult}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
          onRetry={explorer.retry}
        />
      ) : (
        <>
          {isInitialLoading && <LoadingSkeleton />}
          {explorer.status === 'error' && <ErrorState kind={explorer.errorKind} onRetry={explorer.retry} />}
          {!isInitialLoading && explorer.status !== 'error' && explorer.entries.length === 0 && (
            <EmptyState message="No Pokemon found." hint="Try a different type filter." />
          )}
          {!isInitialLoading && explorer.entries.length > 0 && (
            <PokemonGrid
              entries={explorer.entries}
              isFavorite={isFavorite}
              onToggleFavorite={onToggleFavorite}
              canLoadMore={explorer.canLoadMore}
              isLoadingMore={explorer.status === 'loading-more'}
              onLoadMore={explorer.loadMore}
            />
          )}
        </>
      )}
    </div>
  );
}

function SearchResult({
  status,
  errorKind,
  query,
  result,
  isFavorite,
  onToggleFavorite,
  onRetry,
}: {
  status: string;
  errorKind: 'network' | 'not-found' | 'unknown' | null;
  query: string;
  result: PokemonDetail | null;
  isFavorite: (name: string) => boolean;
  onToggleFavorite: (name: string) => void;
  onRetry: () => void;
}) {
  if (status === 'loading') return <LoadingSkeleton count={1} />;
  if (status === 'error') return <ErrorState kind={errorKind} query={query} onRetry={onRetry} />;
  if (!result) return null;
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
      <PokemonCard
        name={result.name}
        id={result.id}
        isFavorite={isFavorite(result.name)}
        onToggleFavorite={onToggleFavorite}
        index={0}
      />
    </div>
  );
}

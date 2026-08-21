import type { PokemonListEntry } from '../types/pokemon';
import { PokeballSpinner } from './PokeballSpinner';
import { PokemonCard } from './PokemonCard';

interface Props {
  entries: PokemonListEntry[];
  isFavorite: (name: string) => boolean;
  onToggleFavorite: (name: string) => void;
  canLoadMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
}

export function PokemonGrid({ entries, isFavorite, onToggleFavorite, canLoadMore, isLoadingMore, onLoadMore }: Props) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
        {entries.map((entry, i) => (
          <PokemonCard
            key={entry.name}
            name={entry.name}
            id={entry.id}
            isFavorite={isFavorite(entry.name)}
            onToggleFavorite={onToggleFavorite}
            index={i}
          />
        ))}
      </div>

      {canLoadMore && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onLoadMore}
            disabled={isLoadingMore}
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--color-shell-2)] px-6 py-2.5 text-sm font-semibold text-[color:var(--color-cream)] ring-1 ring-inset ring-white/10 transition hover:ring-[color:var(--color-amber)] disabled:opacity-60"
          >
            {isLoadingMore && <PokeballSpinner size={16} />}
            {isLoadingMore ? 'Loading…' : 'Load More'}
          </button>
        </div>
      )}
    </div>
  );
}

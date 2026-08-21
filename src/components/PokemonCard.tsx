import { Link } from 'react-router-dom';
import { usePokemonCardData } from '../hooks/usePokemonCardData';
import { officialArtworkUrl } from '../lib/detailCache';
import { formatDexId, toTitleCase, typeStyle } from '../lib/typeStyles';
import { FavoriteButton } from './FavoriteButton';
import { TypeBadge } from './TypeBadge';

interface Props {
  name: string;
  id: number;
  isFavorite: boolean;
  onToggleFavorite: (name: string) => void;
  index: number;
}

export function PokemonCard({ name, id, isFavorite, onToggleFavorite, index }: Props) {
  const { detail, failed } = usePokemonCardData(name);
  const primaryType = detail?.types[0]?.type.name;
  const accent = primaryType ? typeStyle(primaryType).bg : 'var(--color-screen-dim)';

  return (
    <Link
      to={`/pokemon/${name}`}
      className="rise-in group relative block overflow-hidden rounded-2xl bg-[color:var(--color-screen)] p-4 shadow-sm transition duration-200 ease-out hover:-translate-y-1 hover:shadow-lg focus-visible:-translate-y-1"
      style={{ animationDelay: `${Math.min(index, 12) * 30}ms` }}
    >
      <span
        className="absolute inset-x-0 top-0 h-1.5 transition-all duration-200 group-hover:h-2"
        style={{ background: accent }}
        aria-hidden="true"
      />
      <div className="mb-1 flex items-start justify-between">
        <span className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[color:var(--color-ink-soft)]">
          {formatDexId(id)}
        </span>
        <FavoriteButton
          active={isFavorite}
          onToggle={() => onToggleFavorite(name)}
          className="text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-crimson)]"
        />
      </div>

      <div className="relative mx-auto mb-2 grid h-24 place-items-center">
        {!detail && !failed && <div className="size-16 rounded-full skeleton-shimmer" />}
        {detail && (
          <img
            src={officialArtworkUrl(id)}
            alt={toTitleCase(name)}
            loading="lazy"
            className="h-full w-full object-contain transition duration-200 group-hover:scale-110"
          />
        )}
        {failed && (
          <div className="grid size-16 place-items-center rounded-full bg-[color:var(--color-screen-dim)] text-xs text-[color:var(--color-ink-soft)]">
            n/a
          </div>
        )}
      </div>

      <h3 className="text-center font-[family-name:var(--font-display)] text-sm font-semibold capitalize text-[color:var(--color-ink)]">
        {toTitleCase(name)}
      </h3>

      <div className="mt-2 flex min-h-[26px] flex-wrap items-center justify-center gap-1.5">
        {detail?.types.map((t) => <TypeBadge key={t.type.name} type={t.type.name} size="sm" />)}
      </div>
    </Link>
  );
}

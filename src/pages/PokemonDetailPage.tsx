import { ArrowLeft, Play, Sparkles } from 'lucide-react';
import { useEffect, useState, lazy, Suspense, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ErrorState } from '../components/ErrorState';
import { FavoriteButton } from '../components/FavoriteButton';
import { PokeballSpinner } from '../components/PokeballSpinner';
import { StatBar } from '../components/StatBar';
import { TypeBadge } from '../components/TypeBadge';
import { useQuery } from '@tanstack/react-query';
import { officialArtworkUrl } from '../lib/detailCache';
import { fetchPokemonDetail, ApiError } from '../services/pokemonApi';
import { formatDexId, formatHeight, formatWeight, STAT_LABELS, toTitleCase, typeStyle } from '../lib/typeStyles';
import type { PokemonDetail } from '../types/pokemon';

const Pokemon3DViewer = lazy(() => import('../components/Pokemon3DViewer'));

interface Props {
  isFavorite: (name: string) => boolean;
  onToggleFavorite: (name: string) => void;
}

export function PokemonDetailPage({ isFavorite, onToggleFavorite }: Props) {
  const { name = '' } = useParams();
  const navigate = useNavigate();
  const [errorKind, setErrorKind] = useState<'network' | 'not-found' | 'unknown' | null>(null);
  const { data: detailData, error, refetch } = useQuery({
    queryKey: ['pokemon-detail', name],
    queryFn: () => fetchPokemonDetail(name),
    retry: false,
    staleTime: 1000 * 60 * 60,
  });

  const detail = detailData ?? null;

  useEffect(() => {
    document.title = detail ? `${toTitleCase(detail.name)} — Pokedex` : 'Pokedex';
  }, [detail]);

  useEffect(() => {
    if (error) {
      if (error instanceof ApiError) {
        setErrorKind(error.message === 'not-found' || error.message === 'network' ? error.message : 'unknown');
      } else {
        setErrorKind('unknown');
      }
    } else {
      setErrorKind(null);
    }
  }, [error]);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') navigate('/');
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 sm:px-6 sm:py-8">
      <Link
        to="/"
        className="mb-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[color:var(--color-cream)] transition hover:text-[color:var(--color-amber)]"
      >
        <ArrowLeft size={16} />
        Back to Pokedex
      </Link>

      {!detail && !errorKind && (
        <div className="flex justify-center py-20">
          <PokeballSpinner size={44} />
        </div>
      )}

      {errorKind && (
        <ErrorState kind={errorKind} query={name} onRetry={() => refetch()} />
      )}

      {detail && <DetailBody detail={detail} isFavorite={isFavorite(detail.name)} onToggleFavorite={() => onToggleFavorite(detail.name)} />}
    </div>
  );
}

function DetailBody({
  detail,
  isFavorite,
  onToggleFavorite,
}: {
  detail: PokemonDetail;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}) {
  const primaryType = detail.types[0]?.type.name ?? 'normal';
  const accent = typeStyle(primaryType).bg;
  const moves = detail.moves.slice(0, 8);
  const [isShiny, setIsShiny] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const imageUrl = isShiny 
    ? detail.sprites.other?.['official-artwork']?.front_shiny || detail.sprites.front_shiny || officialArtworkUrl(detail.id)
    : officialArtworkUrl(detail.id);

  const playCry = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.play().catch(e => console.log('Audio play failed', e));
    }
  };

  return (
    <div className="pop-in overflow-hidden rounded-3xl bg-[color:var(--color-screen)] shadow-xl">
      <div className="relative px-6 pb-6 pt-8 text-center sm:px-10" style={{ background: `${accent}33` }}>
        <span
          className="absolute inset-x-0 top-0 h-2"
          style={{ background: accent }}
          aria-hidden="true"
        />
        <div className="mb-1 flex items-center justify-between">
          <span className="font-[family-name:var(--font-mono)] text-sm font-semibold text-[color:var(--color-ink-soft)]">
            {formatDexId(detail.id)}
          </span>
          <FavoriteButton active={isFavorite} onToggle={onToggleFavorite} className="text-[color:var(--color-ink-soft)]" />
        </div>
        <div className="mx-auto flex justify-center relative group">
          <audio ref={audioRef} src={`https://raw.githubusercontent.com/PokeAPI/cries/main/cries/pokemon/latest/${detail.id}.ogg`} preload="none" />
          <Suspense fallback={
            <img
              src={imageUrl}
              alt={toTitleCase(detail.name)}
              className="h-40 w-40 object-contain drop-shadow-lg sm:h-52 sm:w-52"
            />
          }>
            <Pokemon3DViewer imageUrl={imageUrl} typeAccentColor={accent} />
          </Suspense>
        </div>
        <div className="flex justify-center gap-4 mt-4">
          <button onClick={playCry} className="flex items-center gap-1.5 rounded-full bg-[color:var(--color-shell)] px-3 py-1.5 text-xs font-semibold text-[color:var(--color-cream)] ring-1 ring-white/10 transition hover:ring-[color:var(--color-amber)]">
            <Play size={14} /> Cry
          </button>
          <button onClick={() => setIsShiny(s => !s)} className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${isShiny ? 'bg-amber-400 text-amber-950' : 'bg-[color:var(--color-shell)] text-[color:var(--color-cream)] ring-1 ring-white/10 hover:ring-[color:var(--color-amber)]'}`}>
            <Sparkles size={14} /> Shiny
          </button>
        </div>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold capitalize text-[color:var(--color-ink)] sm:text-3xl">
          {toTitleCase(detail.name)}
        </h1>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          {detail.types.map((t) => <TypeBadge key={t.type.name} type={t.type.name} />)}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 border-b border-[color:var(--color-screen-line)] px-6 py-5 text-center sm:px-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[color:var(--color-ink-soft)]">Height</p>
          <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-semibold text-[color:var(--color-ink)]">
            {formatHeight(detail.height)}
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-[color:var(--color-ink-soft)]">Weight</p>
          <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-semibold text-[color:var(--color-ink)]">
            {formatWeight(detail.weight)}
          </p>
        </div>
      </div>

      <div className="border-b border-[color:var(--color-screen-line)] px-6 py-5 sm:px-10">
        <h2 className="mb-3 font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wide text-[color:var(--color-ink)]">
          Abilities
        </h2>
        <div className="flex flex-wrap gap-2">
          {detail.abilities.map((a) => (
            <span
              key={a.ability.name}
              className="rounded-full bg-[color:var(--color-screen-dim)] px-3 py-1.5 text-xs font-medium capitalize text-[color:var(--color-ink)]"
            >
              {toTitleCase(a.ability.name)}
              {a.is_hidden && <span className="ml-1 text-[color:var(--color-ink-soft)]">(Hidden)</span>}
            </span>
          ))}
        </div>
      </div>

      <div className="border-b border-[color:var(--color-screen-line)] px-6 py-5 sm:px-10">
        <h2 className="mb-4 font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wide text-[color:var(--color-ink)]">
          Base Statistics
        </h2>
        <div className="flex flex-col gap-2.5">
          {detail.stats.map((s, i) => (
            <StatBar
              key={s.stat.name}
              label={STAT_LABELS[s.stat.name] ?? toTitleCase(s.stat.name)}
              value={s.base_stat}
              color={accent}
              delayMs={i * 60}
            />
          ))}
        </div>
      </div>

      <div className="px-6 py-5 sm:px-10">
        <h2 className="mb-3 font-[family-name:var(--font-display)] text-sm font-semibold uppercase tracking-wide text-[color:var(--color-ink)]">
          Moves
        </h2>
        <div className="flex flex-wrap gap-2">
          {moves.map((m) => (
            <span
              key={m.move.name}
              className="rounded-full bg-[color:var(--color-screen-dim)] px-3 py-1.5 text-xs font-medium capitalize text-[color:var(--color-ink)]"
            >
              {toTitleCase(m.move.name)}
            </span>
          ))}
          {detail.moves.length > moves.length && (
            <span className="rounded-full px-3 py-1.5 text-xs font-medium text-[color:var(--color-ink-soft)]">
              +{detail.moves.length - moves.length} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

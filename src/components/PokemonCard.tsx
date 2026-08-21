import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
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
  featured?: boolean;
}

export function PokemonCard({ name, id, isFavorite, onToggleFavorite, index, featured }: Props) {
  const { detail, failed } = usePokemonCardData(name);
  const primaryType = detail?.types[0]?.type.name;
  const accent = primaryType ? typeStyle(primaryType).bg : 'var(--color-screen-dim)';

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['7.5deg', '-7.5deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-7.5deg', '7.5deg']);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      style={{
        perspective: 1000,
        transformStyle: "preserve-3d",
      }}
    >
      <Link
        to={`/pokemon/${name}`}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className={`rise-in group relative block overflow-hidden rounded-2xl bg-[color:var(--color-screen)] p-4 shadow-sm transition duration-200 ease-out hover:shadow-lg focus-visible:-translate-y-1 ${featured ? 'h-full flex flex-col justify-between border border-amber-300/30' : ''}`}
        style={{ animationDelay: `${Math.min(index, 12) * 30}ms` }}
      >
        <motion.div
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
          className="absolute inset-0 z-0"
        />
      <span
        className="absolute inset-x-0 top-0 h-1.5 transition-all duration-200 group-hover:h-2"
        style={{ background: accent }}
        aria-hidden="true"
      />
      
      {/* Base sheen on all cards */}
      <div className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-overlay transition-opacity duration-300 group-hover:opacity-100 bg-gradient-to-tr from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] ease-in-out" style={{ transitionDuration: '1s' }} />
      
      {/* Holographic foil for featured */}
      {featured && (
        <div className="pointer-events-none absolute inset-0 z-10 opacity-0 mix-blend-color-dodge transition-opacity duration-300 group-hover:opacity-60 bg-[linear-gradient(125deg,#ff008450_15%,#fca04850_30%,#ffff0050_40%,#00ff8a50_60%,#00cfff50_70%,#cc4cfa50_85%)]" />
      )}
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

      <div className={`relative mx-auto mb-2 grid place-items-center ${featured ? 'h-36 sm:h-48' : 'h-24'}`}>
        {!detail && !failed && <div className={`rounded-full skeleton-shimmer ${featured ? 'size-24 sm:size-32' : 'size-16'}`} />}
        {detail && (
          <img
            src={officialArtworkUrl(id)}
            alt={toTitleCase(name)}
            loading="lazy"
            className="h-full w-full object-contain transition duration-200 group-hover:scale-110 drop-shadow-sm"
          />
        )}
        {failed && (
          <div className={`grid place-items-center rounded-full bg-[color:var(--color-screen-dim)] text-xs text-[color:var(--color-ink-soft)] ${featured ? 'size-24 sm:size-32' : 'size-16'}`}>
            n/a
          </div>
        )}
      </div>

      <h3 className="text-center font-[family-name:var(--font-display)] text-sm font-semibold capitalize text-[color:var(--color-ink)]">
        {toTitleCase(name)}
      </h3>

      <div className="mt-2 flex min-h-[26px] flex-wrap items-center justify-center gap-1.5">
        {detail?.types.map((t: any) => <TypeBadge key={t.type.name} type={t.type.name} size="sm" />)}
      </div>
      </Link>
    </motion.div>
  );
}

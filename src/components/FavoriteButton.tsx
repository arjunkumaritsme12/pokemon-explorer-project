import { Heart } from 'lucide-react';

interface Props {
  active: boolean;
  onToggle: () => void;
  className?: string;
}

export function FavoriteButton({ active, onToggle, className = '' }: Props) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      aria-pressed={active}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
      className={`grid size-8 place-items-center rounded-full bg-black/10 backdrop-blur-sm transition hover:scale-110 active:scale-95 ${className}`}
    >
      <Heart
        size={16}
        strokeWidth={2.5}
        fill={active ? 'var(--color-crimson)' : 'none'}
        color={active ? 'var(--color-crimson)' : 'currentColor'}
      />
    </button>
  );
}

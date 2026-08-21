import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

interface Props {
  active: boolean;
  onToggle: () => void;
  className?: string;
}

export function FavoriteButton({ active, onToggle, className = '' }: Props) {
  return (
    <motion.button
      type="button"
      onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      whileTap={{ scale: 0.8 }}
      whileHover={{ scale: 1.1 }}
      className={`transition-colors ${className}`}
      aria-label={active ? 'Remove from favorites' : 'Add to favorites'}
    >
      <Heart
        size={20}
        strokeWidth={active ? 2.5 : 2}
        className={active ? 'fill-[color:var(--color-crimson)] text-[color:var(--color-crimson)]' : ''}
      />
    </motion.button>
  );
}

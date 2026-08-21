import { toTitleCase, typeStyle } from '../lib/typeStyles';

export function TypeBadge({ type, size = 'md' }: { type: string; size?: 'sm' | 'md' }) {
  const style = typeStyle(type);
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full font-semibold tracking-wide ${
        size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs'
      }`}
      style={{ background: style.bg, color: style.text }}
    >
      <span aria-hidden="true">{style.glyph}</span>
      {toTitleCase(type)}
    </span>
  );
}

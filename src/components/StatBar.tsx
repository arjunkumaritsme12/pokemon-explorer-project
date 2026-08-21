import { STAT_MAX } from '../lib/typeStyles';

const SEGMENTS = 20;

interface Props {
  label: string;
  value: number;
  color?: string;
  delayMs?: number;
}

export function StatBar({ label, value, color = 'var(--color-amber)', delayMs = 0 }: Props) {
  const filledSegments = Math.round((Math.min(value, STAT_MAX) / STAT_MAX) * SEGMENTS);

  return (
    <div className="grid grid-cols-[64px_28px_1fr] items-center gap-3 sm:grid-cols-[76px_32px_1fr]">
      <span className="text-xs font-semibold text-[color:var(--color-ink-soft)]">{label}</span>
      <span className="text-right font-[family-name:var(--font-mono)] text-sm font-semibold text-[color:var(--color-ink)]">
        {value}
      </span>
      <div className="flex h-3 gap-[3px]" role="img" aria-label={`${label}: ${value} out of ${STAT_MAX}`}>
        {Array.from({ length: SEGMENTS }).map((_, i) => (
          <span
            key={i}
            className="led-segment flex-1 rounded-[1px] transition-all ease-out"
            style={{
              background: i < filledSegments ? color : 'var(--color-screen-dim)',
              transitionDuration: '450ms',
              transitionDelay: `${delayMs + i * 12}ms`,
              opacity: i < filledSegments ? 1 : 0.7,
            }}
          />
        ))}
      </div>
    </div>
  );
}

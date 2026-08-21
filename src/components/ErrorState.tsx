import { RefreshCcw, WifiOff, ZapOff } from 'lucide-react';

interface Props {
  kind: 'network' | 'not-found' | 'unknown' | null;
  onRetry?: () => void;
  query?: string;
}

const COPY: Record<string, { title: string; body: string; icon: 'wifi' | 'zap' }> = {
  network: {
    title: "Signal lost.",
    body: "We couldn't reach the Pokedex network. Check your connection and try again.",
    icon: 'wifi',
  },
  'not-found': {
    title: 'Pokemon not found.',
    body: 'Try searching for another Pokemon — check the spelling and try again.',
    icon: 'zap',
  },
  unknown: {
    title: 'Something went wrong.',
    body: "We couldn't load the Pokemon. Give it another try.",
    icon: 'zap',
  },
};

export function ErrorState({ kind, onRetry, query }: Props) {
  const copy = COPY[kind ?? 'unknown'];
  const Icon = copy.icon === 'wifi' ? WifiOff : ZapOff;
  return (
    <div className="rise-in flex flex-col items-center gap-3 rounded-2xl bg-[color:var(--color-screen)] px-6 py-14 text-center">
      <div className="grid size-14 place-items-center rounded-full bg-[color:var(--color-crimson)]/15">
        <Icon size={24} color="var(--color-crimson)" strokeWidth={2} />
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[color:var(--color-ink)]">
        {copy.title}
      </h3>
      <p className="max-w-xs text-sm text-[color:var(--color-ink-soft)]">
        {kind === 'not-found' && query
          ? `We couldn't find "${query}". Try searching for another Pokemon.`
          : copy.body}
      </p>
      {onRetry && kind !== 'not-found' && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-1 inline-flex items-center gap-2 rounded-full bg-[color:var(--color-amber)] px-5 py-2.5 text-sm font-semibold text-[color:var(--color-amber-ink)] transition hover:brightness-105 active:scale-95"
        >
          <RefreshCcw size={15} />
          Try Again
        </button>
      )}
    </div>
  );
}

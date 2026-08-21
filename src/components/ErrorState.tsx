import { RefreshCcw } from 'lucide-react';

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
  return (
    <div className="rise-in flex flex-col items-center gap-3 rounded-2xl bg-[color:var(--color-screen)] px-6 py-14 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-[color:var(--color-crimson)]/15">
        {copy.icon === 'wifi' ? (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[color:var(--color-crimson)] opacity-80">
            <path d="M2 12h20M12 2v20M4.93 4.93l14.14 14.14M4.93 19.07 19.07 4.93" opacity="0.3" />
            <path d="m19 5-7 7-7-7" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        ) : (
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[color:var(--color-crimson)] opacity-80">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
            <line x1="8" y1="21" x2="16" y2="21" />
            <line x1="12" y1="17" x2="12" y2="21" />
            <path d="M7 8h2m4 0h4m-8 4h1m4 0h3" strokeDasharray="2 3" />
          </svg>
        )}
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

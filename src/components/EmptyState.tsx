

export function EmptyState({ message = 'No Pokemon found.', hint = 'Try a different name or type.' }: { message?: string; hint?: string }) {
  return (
    <div className="rise-in flex flex-col items-center gap-3 rounded-2xl bg-[color:var(--color-screen)] px-6 py-14 text-center">
      <div className="grid size-16 place-items-center rounded-full bg-[color:var(--color-screen-dim)]">
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-[color:var(--color-ink-soft)] opacity-80">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
          <path d="M2 12h7m6 0h7" />
        </svg>
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[color:var(--color-ink)]">
        {message}
      </h3>
      <p className="max-w-xs text-sm text-[color:var(--color-ink-soft)]">{hint}</p>
    </div>
  );
}

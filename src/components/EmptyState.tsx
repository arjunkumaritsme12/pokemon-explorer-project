import { SearchX } from 'lucide-react';

export function EmptyState({ message = 'No Pokemon found.', hint = 'Try a different name or type.' }: { message?: string; hint?: string }) {
  return (
    <div className="rise-in flex flex-col items-center gap-3 rounded-2xl bg-[color:var(--color-screen)] px-6 py-14 text-center">
      <div className="grid size-14 place-items-center rounded-full bg-[color:var(--color-screen-dim)]">
        <SearchX size={24} color="var(--color-ink-soft)" strokeWidth={2} />
      </div>
      <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold text-[color:var(--color-ink)]">
        {message}
      </h3>
      <p className="max-w-xs text-sm text-[color:var(--color-ink-soft)]">{hint}</p>
    </div>
  );
}

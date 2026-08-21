import { Link } from 'react-router-dom';

export function Header({ favoriteCount }: { favoriteCount: number }) {
  return (
    <header className="relative overflow-hidden bg-[color:var(--color-shell-2)]">
      <div
        className="scan-sweep absolute top-0 h-px w-1/4 bg-gradient-to-r from-transparent via-[color:var(--color-amber)] to-transparent opacity-60"
        aria-hidden="true"
      />
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <span className="grid size-8 place-items-center rounded-full bg-[color:var(--color-amber)] text-xs font-bold text-[color:var(--color-amber-ink)]">
            #
          </span>
          <div className="leading-tight">
            <p className="font-[family-name:var(--font-display)] text-base font-bold tracking-tight text-[color:var(--color-cream)]">
              Pokedex
            </p>
            <p className="text-[11px] text-[color:var(--color-muted)]">Pokemon Explorer</p>
          </div>
        </Link>
        {favoriteCount > 0 && (
          <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-[color:var(--color-shell-3)] px-3 py-1.5 text-xs font-semibold text-[color:var(--color-cream)] sm:flex">
            ♥ {favoriteCount} saved
          </span>
        )}
      </div>
    </header>
  );
}

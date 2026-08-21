import { Search, X } from 'lucide-react';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: Props) {
  return (
    <div className="relative w-full sm:w-72">
      <Search
        size={16}
        strokeWidth={2.5}
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[color:var(--color-muted)]"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search Pokemon..."
        aria-label="Search Pokemon by name"
        className="w-full rounded-full bg-[color:var(--color-shell-2)] py-2.5 pl-10 pr-9 text-sm text-[color:var(--color-cream)] placeholder:text-[color:var(--color-muted)] outline-none ring-1 ring-inset ring-white/5 transition focus:ring-2 focus:ring-[color:var(--color-amber)]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[color:var(--color-muted)] transition hover:text-[color:var(--color-cream)]"
        >
          <X size={15} />
        </button>
      )}
    </div>
  );
}

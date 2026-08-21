import type { SortKey } from '../hooks/usePokemonExplorer.types';

interface Props {
  value: SortKey;
  onChange: (value: SortKey) => void;
}

export function SortControl({ value, onChange }: Props) {
  const options: { key: SortKey; label: string }[] = [
    { key: 'id', label: 'No.' },
    { key: 'name', label: 'Name' },
  ];
  return (
    <div
      role="group"
      aria-label="Sort Pokemon"
      className="flex shrink-0 items-center gap-0.5 rounded-full bg-[color:var(--color-shell-2)] p-1 ring-1 ring-inset ring-white/5"
    >
      {options.map((opt) => (
        <button
          key={opt.key}
          type="button"
          onClick={() => onChange(opt.key)}
          aria-pressed={value === opt.key}
          className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
            value === opt.key
              ? 'bg-[color:var(--color-amber)] text-[color:var(--color-amber-ink)]'
              : 'text-[color:var(--color-muted)] hover:text-[color:var(--color-cream)]'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

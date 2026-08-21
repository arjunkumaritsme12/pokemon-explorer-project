import { ChevronDown } from 'lucide-react';
import { toTitleCase, typeStyle } from '../lib/typeStyles';

interface Props {
  types: string[];
  value: string;
  onChange: (value: string) => void;
}

export function TypeFilter({ types, value, onChange }: Props) {
  const active = value !== 'all';
  return (
    <div className="relative w-full sm:w-48">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Filter Pokemon by type"
        className="w-full appearance-none rounded-full bg-[color:var(--color-shell-2)] py-2.5 pl-4 pr-9 text-sm text-[color:var(--color-cream)] outline-none ring-1 ring-inset ring-white/5 transition focus:ring-2 focus:ring-[color:var(--color-amber)]"
        style={active ? { background: typeStyle(value).bg, color: typeStyle(value).text } : undefined}
      >
        <option value="all">All types</option>
        {types.map((t) => (
          <option key={t} value={t}>
            {toTitleCase(t)}
          </option>
        ))}
      </select>
      <ChevronDown
        size={15}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2"
        style={{ color: active ? typeStyle(value).text : 'var(--color-muted)' }}
      />
    </div>
  );
}

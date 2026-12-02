import type {ReactNode} from 'react';

import type {Option} from './types';

function FilterField({
  id,
  label,
  value,
  onChange,
  options,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
}) {
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-semibold text-ink-soft">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-line bg-white dark:bg-[#17140f] px-4 py-3 text-sm text-ink outline-none transition focus:border-ink focus:ring-2 focus:ring-ink/20"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function Badge({children, tone = 'neutral'}: {children: ReactNode; tone?: 'neutral' | 'green' | 'blue'}) {
  const classes =
    tone === 'green'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
      : tone === 'blue'
        ? 'border-line bg-paper-deep/60 text-gold-ink'
        : 'border-line bg-paper-deep/40 text-ink-soft';

  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${classes}`}>
      {children}
    </span>
  );
}

function ChipGroup({
  label,
  value,
  onChange,
  options,
  colorMap,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Option[];
  colorMap?: Record<string, string>;
}) {
  return (
    <div className="space-y-2">
      <div className="text-sm font-semibold text-ink-soft">{label}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => {
          const isActive = value === option.value;
          const color = colorMap?.[option.value] || '';
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={`rounded-2xl border px-3 py-1.5 text-xs font-semibold transition ${
                isActive
                  ? color || 'border-ink bg-paper-deep/60 text-gold-ink'
                  : 'border-line bg-white text-ink-soft hover:border-line'
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export {Badge, ChipGroup, FilterField};

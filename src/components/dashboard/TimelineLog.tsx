import {Trash2} from 'lucide-react';
import type {AssessmentRecord} from '../../lib/supabase';

type TimelineLogProps = {
  isAr: boolean;
  records: AssessmentRecord[];
  onDelete: (id: string) => void;
  emptyMessage?: string;
};

export default function TimelineLog({isAr, records, onDelete, emptyMessage}: TimelineLogProps) {
  if (records.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-paper-deep/40 p-8 text-center text-ink-soft">
        {emptyMessage || (isAr ? 'لا توجد سجلات محفوظة حتى الآن.' : 'No saved assessment records yet.')}
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {records.map((item) => (
        <div
          key={item.id}
          className="flex flex-col gap-4 rounded-2xl border border-line p-4 md:flex-row md:items-center md:justify-between"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="font-bold text-ink">{item.calculator_type}</div>
              {item.value_unit ? (
                <span className="rounded-full bg-paper-deep/60 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  {item.value_unit}
                </span>
              ) : null}
            </div>
            <div className="mt-1 text-sm text-ink-soft">{item.value_label}</div>
            <div className="mt-2 text-xs text-ink-soft/80">
              {new Date(item.created_at).toLocaleString(isAr ? 'ar-EG' : 'en-US')}
            </div>
          </div>

          <button
            type="button"
            onClick={() => onDelete(item.id)}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-200 px-4 py-2 font-semibold text-rose-600 transition-all hover:bg-rose-50"
            aria-label={isAr ? 'حذف السجل' : 'Delete record'}
          >
            <Trash2 className="h-4 w-4" />
            <span>{isAr ? 'حذف' : 'Delete'}</span>
          </button>
        </div>
      ))}
    </div>
  );
}

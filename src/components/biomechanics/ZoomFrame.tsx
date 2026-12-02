import {useEffect, useRef, useState, type ReactNode} from 'react';
import {Maximize2, X} from 'lucide-react';

/** Wraps a diagram with a "View larger" button that opens the same diagram in a full-screen dialog (Esc or the close button to leave). */
export default function ZoomFrame({children, isAr}: {children: (zoomed: boolean) => ReactNode; isAr: boolean}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="relative">
      {children(false)}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="no-print mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft underline decoration-line underline-offset-4 hover:text-ink"
      >
        <Maximize2 className="h-3.5 w-3.5" />
        {isAr ? 'عرض أكبر' : 'View larger'}
      </button>
      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isAr ? 'عرض الرسم بحجم أكبر' : 'Diagram, larger view'}
          className="no-print fixed inset-0 z-[100] overflow-auto bg-paper p-4 sm:p-8"
        >
          <button
            ref={closeRef}
            type="button"
            onClick={() => setOpen(false)}
            className="fixed end-4 top-4 z-[101] inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-bold text-paper"
          >
            <X className="h-4 w-4" />
            {isAr ? 'إغلاق' : 'Close'}
          </button>
          <div className="mx-auto max-w-5xl pt-12">{children(true)}</div>
        </div>
      )}
    </div>
  );
}

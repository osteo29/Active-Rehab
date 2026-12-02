type Props = {
  count?: number;
  columns?: 'two' | 'three';
  label: string;
};

/**
 * Placeholder cards for a catalog that is still loading. Hidden from screen
 * readers, which get the label through aria-busy on the container instead.
 */
export default function SkeletonCards({count = 6, columns = 'two', label}: Props) {
  return (
    <div aria-hidden="true" className={columns === 'three' ? 'grid gap-3 sm:grid-cols-2 lg:grid-cols-3' : 'grid gap-3 md:grid-cols-2'}>
      <span className="sr-only">{label}</span>
      {Array.from({length: count}).map((_, index) => (
        <div key={index} className="card-surface animate-pulse p-4">
          <div className="h-2.5 w-24 rounded-full bg-ink/10" />
          <div className="mt-3 h-4 w-3/4 rounded-full bg-ink/15" />
          <div className="mt-2 h-3 w-1/2 rounded-full bg-ink/10" />
          <div className="mt-4 flex gap-2">
            <div className="h-6 w-16 rounded-full bg-ink/10" />
            <div className="h-6 w-12 rounded-full bg-ink/10" />
          </div>
        </div>
      ))}
    </div>
  );
}

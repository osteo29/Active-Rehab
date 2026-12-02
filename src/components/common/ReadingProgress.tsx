import {useEffect, useState} from 'react';

type Props = {
  label: string;
};

/**
 * Thin bar under the header showing how far through the article the reader is.
 * Purely decorative for assistive tech: the label is on the wrapper, the value
 * is exposed as a progressbar role.
 */
export default function ReadingProgress({label}: Props) {
  const [percent, setPercent] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setPercent(100);
        return;
      }
      setPercent(Math.min(100, Math.max(0, Math.round((window.scrollY / scrollable) * 100))));
    };
    update();
    window.addEventListener('scroll', update, {passive: true});
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
      className="fixed inset-x-0 top-0 z-50 h-[3px] bg-transparent"
    >
      <div className="h-full bg-gold-ink transition-[width] duration-150" style={{width: `${percent}%`}} />
    </div>
  );
}

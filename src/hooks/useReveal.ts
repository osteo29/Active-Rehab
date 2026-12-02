import {useEffect, useRef, useState} from 'react';

/**
 * Adds the `is-in` class target when the element scrolls into view.
 * Falls back to visible immediately when IntersectionObserver is missing or
 * the visitor asked for reduced motion.
 */
export default function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [isIn, setIsIn] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || isIn) return;

    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      setIsIn(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setIsIn(true);
        observer.disconnect();
      },
      {rootMargin: '0px 0px -12% 0px'},
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [isIn]);

  return {ref, isIn};
}

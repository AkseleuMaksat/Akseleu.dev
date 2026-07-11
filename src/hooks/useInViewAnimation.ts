import { useEffect, useRef, useState } from 'react';

/** Возвращает ref и флаг: элемент попал во вьюпорт (один раз). */
export function useInViewAnimation<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return { ref, inView };
}

export function fadeClass(inView: boolean) {
  return inView ? 'animate-fade-in-up' : 'opacity-0';
}

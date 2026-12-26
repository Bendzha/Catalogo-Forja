import { useEffect, useRef } from 'react';

/** Franja de cinta reflectante cuyo brillo sigue al puntero. Es decorativa. */
export default function Cinta({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    const mover = (e: PointerEvent) => {
      const el = ref.current;
      if (!el) return;
      el.dataset.activa = '';
      el.style.setProperty('--luz', `${(e.clientX / window.innerWidth) * 100}%`);
    };
    window.addEventListener('pointermove', mover, { passive: true });
    return () => window.removeEventListener('pointermove', mover);
  }, []);

  return <div ref={ref} aria-hidden="true" className={`cinta ${className}`} />;
}

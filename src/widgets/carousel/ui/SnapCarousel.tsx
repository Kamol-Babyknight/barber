import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type SnapCarouselProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  itemWidth: number;
  gap?: number;
  className?: string;
  breakpoints?: Record<number, number>;
};

export function SnapCarousel<T>({
  items,
  renderItem,
  itemWidth,
  gap = 24,
  className,
  breakpoints = { 1280: 4, 1024: 3, 640: 2, 0: 1 },
}: SnapCarouselProps<T>) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = React.useState(4);

  React.useEffect(() => {
    const calc = () => {
      const w = window.innerWidth;
      let v = 1;
      const keys = Object.keys(breakpoints).map(Number).sort((a, b) => b - a);
      for (const k of keys) { if (w >= k) { v = breakpoints[k]!; break; } }
      setVisible(v);
    };
    calc();
    window.addEventListener('resize', calc);
    return () => window.removeEventListener('resize', calc);
  }, [breakpoints]);

  const showArrows = items.length > visible;

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let isDown = false;
    let startX = 0;
    let scrollStart = 0;
    let velocity = 0;
    let lastX = 0;
    let lastT = 0;
    let raf = 0;

    const onDown = (e: MouseEvent | TouchEvent) => {
      isDown = true;
      const pageX = 'touches' in e ? e.touches[0].pageX : (e as MouseEvent).pageX;
      startX = pageX;
      scrollStart = el.scrollLeft;
      velocity = 0;
      lastX = pageX;
      lastT = performance.now();
      el.classList.add('cursor-grabbing');
    };

    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!isDown) return;
      const pageX = 'touches' in e ? e.touches[0].pageX : (e as MouseEvent).pageX;
      const dx = pageX - startX;
      el.scrollLeft = scrollStart - dx;

      const now = performance.now();
      const dt = now - lastT;
      if (dt > 0) velocity = (pageX - lastX) / dt;
      lastX = pageX; lastT = now;
    };

    const snapToNearest = () => {
      const step = itemWidth + gap;
      const targetIndex = Math.round(el.scrollLeft / step);
      const target = targetIndex * step;
      el.scrollTo({ left: target, behavior: 'smooth' });
    };

    const onUp = () => {
      if (!isDown) return;
      isDown = false;
      el.classList.remove('cursor-grabbing');

      const friction = 0.95;
      const step = () => {
        if (Math.abs(velocity) < 0.01) { cancelAnimationFrame(raf); snapToNearest(); return; }
        el.scrollLeft -= velocity * 16;
        velocity *= friction;
        raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    };

    el.addEventListener('mousedown', onDown);
    el.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);

    el.addEventListener('touchstart', onDown, { passive: true });
    el.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', onUp);

    return () => {
      el.removeEventListener('mousedown', onDown);
      el.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      el.removeEventListener('touchstart', onDown);
      el.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
      cancelAnimationFrame(raf);
    };
  }, [gap, itemWidth]);

  const stepScroll = (dir: -1 | 1) => {
    const el = ref.current;
    if (!el) return;
    const step = (itemWidth + gap) * visible;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <div className={['relative', className ?? ''].join(' ')}>
      {showArrows && (
        <>
          <button
            aria-label="Назад"
            onClick={() => stepScroll(-1)}
            className="absolute -top-12 right-14 h-9 w-9 grid place-items-center rounded-full bg-white/90 shadow ring-1 ring-black/10 hover:bg-white transition"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label="Вперёд"
            onClick={() => stepScroll(1)}
            className="absolute -top-12 right-2 h-9 w-9 grid place-items-center rounded-full bg-white/90 shadow ring-1 ring-black/10 hover:bg-white transition"
          >
            <ChevronRight size={18} />
          </button>
        </>
      )}

      <div
        ref={ref}
        className="overflow-x-auto scrollbar-hide select-none cursor-grab"
        style={{ scrollSnapType: 'x mandatory' }}
      >
        <div className="flex" style={{ gap, paddingBottom: 2 }}>
          {items.map((it, i) => (
            <div key={(it as any)?.id ?? i} style={{ width: itemWidth, scrollSnapAlign: 'start' }}>
              {renderItem(it, i)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

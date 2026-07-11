import { useCallback, useRef } from 'react';
import Button from './Button';
import { MARQUEE_IMAGES, TELEGRAM } from '../App';

/** GIF-стикеры разлетаются за курсором внутри секции. */
export default function PartnerSection() {
  const box = useRef<HTMLDivElement>(null);
  const lastSpawn = useRef(0);
  const imgIndex = useRef(0);

  const onMove = useCallback((e: React.MouseEvent) => {
    const now = performance.now();
    if (now - lastSpawn.current < 80 || !box.current) return;
    lastSpawn.current = now;

    const rect = box.current.getBoundingClientRect();
    const img = document.createElement('img');
    img.src = MARQUEE_IMAGES[imgIndex.current++ % MARQUEE_IMAGES.length];
    img.alt = '';
    const rot = Math.random() * 20 - 10;
    Object.assign(img.style, {
      position: 'absolute',
      left: `${e.clientX - rect.left - 70}px`,
      top: `${e.clientY - rect.top - 45}px`,
      width: '140px',
      height: '90px',
      objectFit: 'cover',
      borderRadius: '12px',
      transform: `rotate(${rot}deg) scale(1)`,
      transition: 'opacity 1s ease-out, transform 1s ease-out',
      pointerEvents: 'none',
      boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
    });
    box.current.appendChild(img);
    requestAnimationFrame(() => {
      img.style.opacity = '0';
      img.style.transform = `rotate(${rot}deg) scale(0.7)`;
    });
    setTimeout(() => img.remove(), 1000);
  }, []);

  return (
    <section className="w-full py-12 px-6">
      <div
        ref={box}
        onMouseMove={onMove}
        className="relative overflow-hidden max-w-7xl mx-auto py-48 rounded-[40px] bg-white shadow-[0_0_0_0.5px_rgba(0,0,0,0.05),0_4px_30px_rgba(0,0,0,0.06)] flex flex-col items-center justify-center"
      >
        <h2 className="relative z-10 font-serif text-[48px] md:text-[64px] lg:text-[80px] text-[#0D212C] mb-12 text-center">
          Работаем вместе?
        </h2>
        <div className="relative z-10">
          <Button href={TELEGRAM} className="!pl-2 !py-2">
            <img
              src="https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=80&h=80&fit=crop"
              alt=""
              className="w-10 h-10 rounded-full object-cover"
            />
            Написать Максату
          </Button>
        </div>
      </div>
    </section>
  );
}

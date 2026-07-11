import { useEffect, useRef, useState } from 'react';
import { Quote } from 'lucide-react';
import { useInViewAnimation, fadeClass } from '../hooks/useInViewAnimation';

export default function TestimonialSection() {
  const { ref, inView } = useInViewAnimation();
  const imgWrap = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const el = imgWrap.current;
    if (!el) return;
    let visible = false;
    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const progress = 1 - (rect.top + rect.height / 2) / window.innerHeight;
      setOffset(Math.max(-200, Math.min(200, progress * 200)));
    };
    const onScroll = () => {
      if (visible && !raf) raf = requestAnimationFrame(update);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) onScroll();
    });
    io.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={ref} className="py-12 px-6 max-w-2xl mx-auto text-center">
      <Quote className={`w-6 h-6 text-slate-900 mx-auto ${fadeClass(inView)}`} style={{ animationDelay: '0.1s' }} />
      <blockquote
        className={`mt-6 text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight ${fadeClass(inView)}`}
        style={{ animationDelay: '0.2s' }}
      >
        Я делаю <span className="font-serif">сайты</span>, с которыми сам хотел бы работать
      </blockquote>
      <p className={`mt-5 italic text-sm text-[#273C46] ${fadeClass(inView)}`} style={{ animationDelay: '0.3s' }}>
        Максат Акселеу
      </p>
      <div
        className={`mt-8 flex items-center justify-center gap-8 font-medium text-slate-900 ${fadeClass(inView)}`}
        style={{ animationDelay: '0.4s' }}
      >
        <span className="text-2xl">Halyk</span>
        <span className="text-2xl">Ainura</span>
        <span className="text-2xl">JARYQ</span>
      </div>
      <div ref={imgWrap} className={`mt-12 flex justify-center ${fadeClass(inView)}`} style={{ animationDelay: '0.5s' }}>
        <img
          src="/cashmaks-home.png"
          alt="CashMAks — приложение студии"
          className="w-full max-w-xs rounded-2xl shadow-lg"
          style={{ transform: `translateY(${offset * -0.25}px)`, willChange: 'transform' }}
          loading="lazy"
        />
      </div>
    </section>
  );
}

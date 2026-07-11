import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useInViewAnimation, fadeClass } from '../hooks/useInViewAnimation';

// ⚠️ Черновые отзывы-заглушки — заменить на реальные слова клиентов.
const TESTIMONIALS = [
  {
    name: 'Айнура',
    role: 'Салон красоты Ainura',
    quote:
      'Запись с сайта приходит прямо в WhatsApp — клиентки бронируют время сами, даже ночью. Сайт окупился в первый месяц.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=96&h=96&fit=crop',
  },
  {
    name: 'JARYQ Travel',
    role: 'Туры в Турцию',
    quote:
      'Видео, карта маршрута, календарь вылетов — сайт продаёт туры за нас. Заявки в WhatsApp идут каждый день.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=96&h=96&fit=crop',
  },
  {
    name: 'Карлыгаш',
    role: 'Персональная страница',
    quote:
      'Это был самый неожиданный и красивый подарок. Страница с музыкой и пейзажами — как маленькое кино обо мне.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=96&h=96&fit=crop',
  },
  {
    name: 'Ернур',
    role: 'pf-common-core',
    quote:
      'Ақселеу пишет код, который приятно читать: чисто, по конвенции, с тестами. Так же он делает и сайты.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?w=96&h=96&fit=crop',
  },
  {
    name: 'Коллега из банка',
    role: 'Middleware-команда',
    quote:
      'Человек, который держит продовые банковские потоки, ваш лендинг точно не уронит. Надёжность у него в крови.',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?w=96&h=96&fit=crop',
  },
];

const CARD_W = 427.5;
const GAP = 24;

export default function TestimonialCarousel() {
  const { ref, inView } = useInViewAnimation();
  const [index, setIndex] = useState(TESTIMONIALS.length);
  const [animate, setAnimate] = useState(true);
  const hoverRef = useRef(false);
  const items = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  useEffect(() => {
    const t = setInterval(() => {
      if (!hoverRef.current) setIndex((i) => i + 1);
    }, 3000);
    return () => clearInterval(t);
  }, []);

  // бесшовный сброс на середину тройного списка
  useEffect(() => {
    if (index >= TESTIMONIALS.length * 2 || index < TESTIMONIALS.length) {
      const t = setTimeout(() => {
        setAnimate(false);
        setIndex(TESTIMONIALS.length + (index % TESTIMONIALS.length));
        requestAnimationFrame(() => requestAnimationFrame(() => setAnimate(true)));
      }, 850);
      return () => clearTimeout(t);
    }
  }, [index]);

  return (
    <section ref={ref} className="w-full py-20 overflow-hidden" id="reviews">
      <div className="px-6 md:max-w-4xl md:ml-auto flex items-end justify-between gap-6 flex-wrap">
        <h2
          className={`text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight ${fadeClass(inView)}`}
          style={{ animationDelay: '0.1s' }}
        >
          Что говорят <span className="font-serif">клиенты</span>
        </h2>
        <div className={`flex items-center gap-2 ${fadeClass(inView)}`} style={{ animationDelay: '0.2s' }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-black text-black" />
          ))}
          <span className="ml-1 text-sm text-[#0D212C]">5/5</span>
        </div>
      </div>

      <div
        className="mt-10"
        onMouseEnter={() => (hoverRef.current = true)}
        onMouseLeave={() => (hoverRef.current = false)}
      >
        <div
          className="flex gap-6 px-6"
          style={{
            transform: `translateX(${-(index * (CARD_W + GAP))}px)`,
            transition: animate ? 'transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
            width: 'max-content',
          }}
        >
          {items.map((t, i) => (
            <figure
              key={i}
              className="bg-white rounded-[32px] md:rounded-[40px] shadow-[0_4px_16px_rgba(0,0,0,0.08)] px-6 md:pl-10 md:pr-24 py-8 w-[calc(100vw-48px)] md:w-[427.5px] shrink-0"
            >
              <svg width="28" height="22" viewBox="0 0 28 22" fill="#0D212C" aria-hidden="true">
                <path d="M0 22V13.2C0 9.6 0.8 6.7 2.4 4.4C4.1 2 6.5 0.5 9.7 0L11 3.1C9.1 3.6 7.7 4.6 6.7 6C5.7 7.3 5.2 8.9 5.2 10.7H10.4V22H0ZM16.6 22V13.2C16.6 9.6 17.4 6.7 19 4.4C20.7 2 23.1 0.5 26.3 0L27.6 3.1C25.7 3.6 24.3 4.6 23.3 6C22.3 7.3 21.8 8.9 21.8 10.7H27V22H16.6Z" />
              </svg>
              <blockquote className="mt-5 text-base text-[#0D212C] leading-relaxed">{t.quote}</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                <img src={t.avatar} alt="" className="w-12 h-12 rounded-full object-cover" loading="lazy" />
                <div>
                  <p className="font-semibold text-sm text-[#0D212C]">{t.name}</p>
                  <p className="text-sm text-[#273C46]">→ {t.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="px-6 mt-8 flex gap-3 md:max-w-4xl md:ml-auto">
        <button
          type="button"
          aria-label="Предыдущий отзыв"
          onClick={() => setIndex((i) => i - 1)}
          className="w-12 h-12 rounded-full border border-[#0D212C]/20 grid place-items-center hover:bg-black/5 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-[#0D212C]" />
        </button>
        <button
          type="button"
          aria-label="Следующий отзыв"
          onClick={() => setIndex((i) => i + 1)}
          className="w-12 h-12 rounded-full border border-[#0D212C]/20 grid place-items-center hover:bg-black/5 transition-colors"
        >
          <ChevronRight className="w-5 h-5 text-[#0D212C]" />
        </button>
      </div>
    </section>
  );
}

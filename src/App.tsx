import Button from './components/Button';
import TestimonialSection from './components/TestimonialSection';
import PricingSection from './components/PricingSection';
import TestimonialCarousel from './components/TestimonialCarousel';
import ProjectsSection from './components/ProjectsSection';
import PartnerSection from './components/PartnerSection';
import Footer from './components/Footer';
import CopyrightBar from './components/CopyrightBar';
import BottomNav from './components/BottomNav';
import { useInViewAnimation, fadeClass } from './hooks/useInViewAnimation';

export const TELEGRAM = 'https://t.me/AkseleuMaksat';

export const MARQUEE_IMAGES = [
  'https://motionsites.ai/assets/hero-space-voyage-preview-eECLH3Yc.gif',
  'https://motionsites.ai/assets/hero-portfolio-cosmic-preview-BpvWJ3Nc.gif',
  'https://motionsites.ai/assets/hero-velorah-preview-CJNTtbpd.gif',
  'https://motionsites.ai/assets/hero-asme-preview-B_nGDnTP.gif',
  'https://motionsites.ai/assets/hero-transform-data-preview-Cx5OU29N.gif',
  'https://motionsites.ai/assets/hero-aethera-preview-DknSlcTa.gif',
  'https://motionsites.ai/assets/hero-orbit-web3-preview-BXt4OttD.gif',
  'https://motionsites.ai/assets/hero-nexora-preview-cx5HmUgo.gif',
];

function Hero() {
  const { ref, inView } = useInViewAnimation();
  return (
    <section ref={ref} className="mx-auto max-w-[440px] px-6 pt-12 md:pt-16 text-left">
      <h1
        className={`font-serif text-[32px] md:text-[40px] lg:text-[44px] font-semibold text-[#051A24] tracking-tight mb-4 ${fadeClass(inView)}`}
        style={{ animationDelay: '0.1s' }}
      >
        Akseleu Studio
      </h1>
      <p
        className={`font-mono text-xs md:text-sm text-[#051A24] mb-2 ${fadeClass(inView)}`}
        style={{ animationDelay: '0.2s' }}
      >
        Студия Максата Акселеу
      </p>
      <h2
        className={`text-[32px] md:text-[40px] lg:text-[44px] leading-[1.1] text-[#0D212C] tracking-tight whitespace-nowrap ${fadeClass(inView)}`}
        style={{ animationDelay: '0.3s' }}
      >
        Сайты <span className="font-serif">новой волны</span>,
        <br />
        сделанные <span className="font-serif">смело.</span>
      </h2>
      <div
        className={`flex flex-col gap-6 text-sm md:text-base text-[#051A24] leading-relaxed mt-5 md:mt-6 ${fadeClass(inView)}`}
        style={{ animationDelay: '0.4s' }}
      >
        <p>
          Днём я строю банковские системы, которыми пользуются миллионы людей в Казахстане.
          Студию я создал, чтобы приносить тот же уровень надёжности тем, кто делает новое.
        </p>
        <p>
          Студия намеренно маленькая. Каждый проект я веду лично — от идеи и дизайна до запуска
          в продакшен, быстро и без компромиссов.
        </p>
        <p>Лендинг под ключ — от 150 000 ₸.</p>
      </div>
      <div
        className={`flex flex-col sm:flex-row gap-3 md:gap-4 mt-5 md:mt-6 ${fadeClass(inView)}`}
        style={{ animationDelay: '0.5s' }}
      >
        <Button href={TELEGRAM}>Написать мне</Button>
        <Button href="#projects" variant="secondary">
          Смотреть проекты
        </Button>
      </div>
    </section>
  );
}

function Marquee() {
  const imgs = [...MARQUEE_IMAGES, ...MARQUEE_IMAGES];
  return (
    <section className="w-full overflow-hidden mt-16 md:mt-20 mb-16">
      <div className="flex w-max animate-marquee">
        {imgs.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            loading="lazy"
            className="h-[280px] md:h-[500px] object-cover mx-3 rounded-2xl shadow-lg"
          />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <main className="bg-white min-h-screen overflow-x-clip">
      <Hero />
      <Marquee />
      <TestimonialSection />
      <PricingSection />
      <TestimonialCarousel />
      <ProjectsSection />
      <PartnerSection />
      <Footer />
      <CopyrightBar />
      <BottomNav />
    </main>
  );
}

import { useInViewAnimation, fadeClass } from '../hooks/useInViewAnimation';

const PROJECTS = [
  {
    name: 'Ainura',
    desc: 'Лендинг салона красоты с онлайн-записью в WhatsApp — работает и приносит заявки',
    img: 'https://motionsites.ai/assets/hero-evr-ventures-preview-DZxeVFEX.gif',
    href: 'https://aksproject.vercel.app',
  },
  {
    name: 'JARYQ Travel',
    desc: 'Туры в Турцию: видео-хиро, 3D-полёт и календарь вылетов',
    img: 'https://motionsites.ai/assets/hero-automation-machines-preview-DlTveRIN.gif',
    href: 'https://jaryq-travels.vercel.app',
  },
  {
    name: 'Old Spice',
    desc: 'Анимированный магазин с курсором-прожектором',
    img: 'https://motionsites.ai/assets/hero-xportfolio-preview-D4A8maiC.gif',
    href: 'https://old-spice-one.vercel.app',
  },
];

function ProjectItem({ p }: { p: (typeof PROJECTS)[number] }) {
  const { ref, inView } = useInViewAnimation();
  return (
    <a ref={ref as never} href={p.href} target="_blank" rel="noopener" className={`block ${fadeClass(inView)}`}>
      <div className="ml-20 md:ml-28 mb-5">
        <h3 className="font-serif text-2xl md:text-3xl font-semibold text-[#051A24]">{p.name}</h3>
        <p className="mt-1 text-sm md:text-base text-[#051A24]/70">{p.desc}</p>
      </div>
      <img src={p.img} alt={p.name} loading="lazy" className="w-full rounded-2xl shadow-lg object-cover" />
    </a>
  );
}

export default function ProjectsSection() {
  return (
    <section id="projects" className="max-w-[1200px] mx-auto px-6 py-12">
      <div className="flex flex-col gap-16 md:gap-20">
        {PROJECTS.map((p) => (
          <ProjectItem key={p.name} p={p} />
        ))}
      </div>
    </section>
  );
}

import Button from './Button';
import { TELEGRAM } from '../App';
import { useInViewAnimation, fadeClass } from '../hooks/useInViewAnimation';

export default function PricingSection() {
  const { ref, inView } = useInViewAnimation();
  return (
    <section ref={ref} className="w-full py-12 px-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:max-w-4xl md:ml-auto">
        <div
          className={`rounded-[40px] bg-[#051A24] pl-10 pr-10 md:pr-24 pt-3 pb-10 ${fadeClass(inView)}`}
          style={{ animationDelay: '0.1s', boxShadow: 'inset 0 2px 12px rgba(255,255,255,0.08)' }}
        >
          <h3 className="mt-7 text-[22px] font-medium text-[#F6FCFF]">Сайт под ключ</h3>
          <p className="mt-3 text-[#E0EBF0] leading-relaxed">
            Лендинг, визитка или магазин.
            <br />
            Работаете напрямую со мной.
          </p>
          <p className="mt-8 text-2xl text-[#F6FCFF]">от 150 000 ₸</p>
          <p className="text-sm text-[#E0EBF0]">за проект</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <Button href={TELEGRAM}>Написать мне</Button>
            <Button href="#projects" variant="secondary">
              Как это работает
            </Button>
          </div>
        </div>
        <div
          className={`rounded-[40px] bg-white pl-10 pr-10 md:pr-24 pt-3 pb-10 shadow-[0_4px_16px_rgba(0,0,0,0.08)] ${fadeClass(inView)}`}
          style={{ animationDelay: '0.2s' }}
        >
          <h3 className="mt-7 text-[22px] font-medium text-[#0D212C]">Поддержка и развитие</h3>
          <p className="mt-3 text-[#273C46] leading-relaxed">
            Правки, новые страницы, интеграции.
            <br />
            Та же команда, те же стандарты.
          </p>
          <p className="mt-8 text-2xl text-[#0D212C]">от 50 000 ₸</p>
          <p className="text-sm text-[#273C46]">в месяц</p>
          <div className="mt-8">
            <Button href={TELEGRAM} variant="tertiary">
              Написать мне
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

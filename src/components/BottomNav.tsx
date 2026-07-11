import Button from './Button';
import { TELEGRAM } from '../App';

export default function BottomNav() {
  return (
    <nav
      className="fixed z-50 bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-full pl-8 pr-2 py-2 flex items-center gap-6"
      style={{
        boxShadow:
          '0 0 0 0.5px rgba(0,0,0,0.06), 0 4px 4px rgba(5,26,36,0.06), 0 12px 24px rgba(5,26,36,0.12)',
      }}
    >
      <a href="#top" className="font-serif text-2xl font-semibold text-[#051A24]" aria-label="Наверх">
        A
      </a>
      <Button href={TELEGRAM} className="!px-5 !py-2 text-sm">
        Написать мне
      </Button>
    </nav>
  );
}

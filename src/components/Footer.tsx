import { ArrowUpRight } from 'lucide-react';
import Button from './Button';
import { TELEGRAM } from '../App';

export default function Footer() {
  return (
    <footer className="max-w-[1200px] mx-auto w-full py-12 px-6 flex flex-col md:flex-row items-start justify-between gap-10">
      <Button href={TELEGRAM}>Написать мне</Button>
      <div className="flex items-start gap-8">
        <ArrowUpRight className="w-5 h-5 text-[#051A24] mt-1" />
        <ul className="flex flex-col gap-2">
          <li><a href="#projects" className="text-base text-[#051A24] hover:opacity-70 transition-opacity">Проекты</a></li>
          <li><a href="#reviews" className="text-base text-[#051A24] hover:opacity-70 transition-opacity">Отзывы</a></li>
          <li><a href={TELEGRAM} className="text-base text-[#051A24] hover:opacity-70 transition-opacity">Контакты</a></li>
        </ul>
        <ul className="flex flex-col gap-2">
          <li>
            <a href="https://github.com/AkseleuMaksat" target="_blank" rel="noopener" className="text-base text-[#051A24] hover:opacity-70 transition-opacity">GitHub</a>
          </li>
          <li>
            <a href="https://www.linkedin.com/in/akseleu-maksat-48b05b275" target="_blank" rel="noopener" className="text-base text-[#051A24] hover:opacity-70 transition-opacity">LinkedIn</a>
          </li>
          <li>
            <a href="https://www.instagram.com/maksatakseleu/" target="_blank" rel="noopener" className="text-base text-[#051A24] hover:opacity-70 transition-opacity">Instagram</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}

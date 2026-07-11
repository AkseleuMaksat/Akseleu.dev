import { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'tertiary';

const SHADOW_PRIMARY =
  '0 1px 2px 0 rgba(5,26,36,0.1), 0 4px 4px 0 rgba(5,26,36,0.09), 0 9px 6px 0 rgba(5,26,36,0.05), 0 17px 7px 0 rgba(5,26,36,0.01), 0 26px 7px 0 rgba(5,26,36,0), inset 0 2px 8px 0 rgba(255,255,255,0.5)';
const SHADOW_SECONDARY = '0 0 0 0.5px rgba(0,0,0,0.05), 0 4px 30px rgba(0,0,0,0.08)';
const SHADOW_TERTIARY =
  '0 0 0 0.5px rgba(0,0,0,0.05), 0 4px 30px rgba(0,0,0,0.08), inset 0 2px 8px 0 rgba(255,255,255,0.9)';

export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
}: {
  children: ReactNode;
  href: string;
  variant?: Variant;
  className?: string;
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm md:text-base font-medium transition-transform duration-200 hover:-translate-y-0.5 active:scale-[0.98]';
  const styles: Record<Variant, { cls: string; shadow: string }> = {
    primary: { cls: 'bg-[#051A24] text-white', shadow: SHADOW_PRIMARY },
    secondary: { cls: 'bg-white text-[#051A24]', shadow: SHADOW_SECONDARY },
    tertiary: { cls: 'bg-white text-[#051A24]', shadow: SHADOW_TERTIARY },
  };
  const external = href.startsWith('http');
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener' : undefined}
      className={`${base} ${styles[variant].cls} ${className}`}
      style={{ boxShadow: styles[variant].shadow }}
    >
      {children}
    </a>
  );
}

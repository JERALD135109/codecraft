import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
  magnetic?: boolean;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
};

export default function MagneticButton({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className,
  href,
  magnetic = true,
  type = 'button',
  disabled = false,
}: Props) {
  const btnRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleMove = (e: MouseEvent) => {
    if (!magnetic) return;
    const el = btnRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    setOffset({ x: x * 0.3, y: y * 0.4 });
  };

  const handleLeave = () => setOffset({ x: 0, y: 0 });

  const handleClick = (e: MouseEvent) => {
    const el = btnRef.current;
    if (el) {
      const r = el.getBoundingClientRect();
      const id = Date.now();
      setRipples((prev) => [...prev, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
      setTimeout(() => setRipples((prev) => prev.filter((rp) => rp.id !== id)), 600);
    }
    onClick?.();
  };

  const base =
    'btn-3d relative inline-flex items-center justify-center gap-2 rounded-full font-semibold overflow-hidden select-none';
  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-7 py-3 text-sm',
    lg: 'px-8 py-4 text-base',
  };
  const variants = {
    primary:
      'bg-emerald-500 text-black shadow-glow hover:shadow-glow-lg',
    ghost:
      'glass text-[var(--text)] hover:border-emerald-500/40',
    outline:
      'border border-emerald-500/50 text-emerald-500 hover:bg-emerald-500/10',
  };

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      {ripples.map((r) => (
        <span
          key={r.id}
          className="ripple"
          style={{ left: r.x, top: r.y, width: 20, height: 20, marginLeft: -10, marginTop: -10 }}
        />
      ))}
    </>
  );

  const style = {
    transform: `translate(${offset.x}px, ${offset.y}px)`,
  };

  if (href) {
    return (
      <a
        ref={btnRef as React.RefObject<HTMLAnchorElement>}
        href={href}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={handleClick}
        style={style}
        className={cn(base, sizes[size], variants[variant], className)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      ref={btnRef as React.RefObject<HTMLButtonElement>}
      type={type}
      disabled={disabled}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={handleClick}
      style={style}
      className={cn(base, sizes[size], variants[variant], disabled && 'opacity-60 pointer-events-none', className)}
    >
      {content}
    </button>
  );
}

import { type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export default function TiltCard({
  children,
  className,
  glow = true,
}: {
  children: ReactNode;
  className?: string;
  glow?: boolean;
}) {
  return (
    <div
      className={cn(
        'group relative rounded-3xl glass p-6 transition-all duration-300',
        'hover:border-emerald-500/40 hover:shadow-glow',
        glow && 'hover:shadow-glow',
        className,
      )}
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgba(0,200,83,0.12), transparent 40%)',
        }}
      />
      {children}
    </div>
  );
}

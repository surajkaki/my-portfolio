import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface HolographicCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: 'primary' | 'secondary' | 'accent';
}

const HolographicCard = ({ children, className = '', glowColor = 'primary' }: HolographicCardProps) => {
  const glowClasses = {
    primary: 'glow hover:shadow-[0_0_40px_hsl(var(--primary)/0.8)]',
    secondary: 'glow-secondary hover:shadow-[0_0_40px_hsl(var(--secondary)/0.8)]',
    accent: 'glow-accent hover:shadow-[0_0_40px_hsl(var(--accent)/0.8)]'
  };

  return (
    <div className={cn(
      'holographic rounded-lg p-6 backdrop-blur-sm transition-all duration-300',
      'hover:scale-105 hover:border-opacity-60',
      glowClasses[glowColor],
      className
    )}>
      {children}
    </div>
  );
};

export default HolographicCard;
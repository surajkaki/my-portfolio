import { cn } from '@/lib/utils';

interface BadgeProps {
  text: string;
  icon?: string;
  className?: string;
  glowColor?: 'primary' | 'secondary' | 'accent';
}

const Badge = ({ text, icon, className = '', glowColor = 'primary' }: BadgeProps) => {
  const glowClasses = {
    primary: 'border-primary/50 text-primary hover:border-primary hover:shadow-glow',
    secondary: 'border-secondary/50 text-secondary hover:border-secondary hover:shadow-glow-secondary',
    accent: 'border-accent/50 text-accent hover:border-accent hover:shadow-glow-accent'
  };

  return (
    <span className={cn(
      'inline-flex items-center px-3 py-1 rounded-full border bg-background/20 backdrop-blur-sm',
      'font-mono text-xs transition-all duration-300 hover:scale-105',
      glowClasses[glowColor],
      className
    )}>
      {icon && <span className="mr-2">{icon}</span>}
      {text}
    </span>
  );
};

export default Badge;
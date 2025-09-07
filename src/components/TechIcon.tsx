import { cn } from '@/lib/utils';

interface TechIconProps {
  name: string;
  category?: string;
  className?: string;
}

const TechIcon = ({ name, category, className = '' }: TechIconProps) => {
  return (
    <div className={cn(
      'flex flex-col items-center p-4 rounded-lg bg-gradient-card border border-primary/20',
      'hover:border-primary/50 transition-all duration-300 hover:scale-105 group',
      'holographic glow',
      className
    )}>
      <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mb-2 group-hover:bg-primary/30 transition-colors">
        <span className="text-primary font-mono font-bold text-lg">
          {name.charAt(0).toUpperCase()}
        </span>
      </div>
  <span className="text-foreground font-mono text-sm text-center">{name}</span>
    </div>
  );
};

export default TechIcon;
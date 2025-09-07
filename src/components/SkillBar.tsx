import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

interface SkillBarProps {
  skill: string;
  percentage: number;
  delay?: number;
  color?: 'primary' | 'secondary' | 'accent';
}

const SkillBar = ({ skill, percentage, delay = 0, color = 'primary' }: SkillBarProps) => {
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setWidth(percentage);
    }, delay);

    return () => clearTimeout(timer);
  }, [percentage, delay]);

  const colorClasses = {
    primary: 'bg-primary shadow-glow',
    secondary: 'bg-secondary shadow-glow-secondary',
    accent: 'bg-accent shadow-glow-accent'
  };

  return (
    <div className="mb-4">
      <div className="flex justify-between items-center mb-2">
        <span className="font-mono text-foreground">{skill}</span>
        <span className="font-mono text-sm text-primary">{percentage}%</span>
      </div>
      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
        <div 
          className={cn(
            'h-full rounded-full transition-all duration-1000 ease-out',
            colorClasses[color]
          )}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

export default SkillBar;
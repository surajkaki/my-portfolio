interface TimelineItemProps {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  isLast?: boolean;
}

const TimelineItem = ({ year, title, subtitle, description, isLast = false }: TimelineItemProps) => {
  return (
    <div className="flex items-start space-x-4 group">
      <div className="flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-primary glow animate-glow-pulse flex-shrink-0"></div>
        {!isLast && (
          <div className="w-0.5 h-16 bg-gradient-to-b from-primary/50 to-transparent mt-2"></div>
        )}
      </div>
      <div className="flex-1 pb-8">
        <div className="flex items-center space-x-3 mb-2">
          <span className="font-mono text-primary font-bold">{year}</span>
          <div className="h-px bg-primary/30 flex-1"></div>
        </div>
        <h4 className="font-mono font-bold text-foreground group-hover:text-primary transition-colors">
          {title}
        </h4>
        <p className="text-secondary text-sm font-mono mb-1">{subtitle}</p>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>
    </div>
  );
};

export default TimelineItem;
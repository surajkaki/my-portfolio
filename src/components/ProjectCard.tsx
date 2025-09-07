import HolographicCard from './HolographicCard';
import { Badge } from '@/components/ui/badge';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

const ProjectCard = ({ 
  title, 
  description, 
  technologies, 
  demoUrl, 
  githubUrl, 
  imageUrl
}: ProjectCardProps) => {
  return (
    <HolographicCard className="group h-full flex flex-col" glowColor="primary">
      {imageUrl && (
        <div className="aspect-video bg-muted rounded-lg mb-4 overflow-hidden">
          <img 
            src={imageUrl} 
            alt={title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
        </div>
      )}
      
      <div className="flex-1">
        <h3 className="text-xl font-bold text-primary mb-2 font-mono">
          &gt; {title}
        </h3>
        
        <p 
          className="text-muted-foreground mb-4 text-sm leading-relaxed" 
          style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}
        >
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, index) => (
            <Badge 
              key={index}
              variant="outline" 
              className="border-primary/30 text-primary hover:bg-primary/10 text-xs font-mono"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>
      
      <div className="flex gap-3">
        {demoUrl && (
          <a 
            href={demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 bg-primary text-primary-foreground hover:bg-primary-glow transition-colors px-3 py-1.5 rounded text-center font-mono text-sm glow"
          >
            DEMO
          </a>
        )}
        {githubUrl && (
          <a 
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 border border-primary text-primary hover:bg-primary/10 transition-colors px-3 py-1.5 rounded text-center font-mono text-sm"
          >
            CODE
          </a>
        )}
      </div>
    </HolographicCard>
  );
};

export default ProjectCard;

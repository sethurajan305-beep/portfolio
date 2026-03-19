import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  tech: string[];
  image: string;
  tag: string;
  featured?: boolean;
  highlight?: string;
}

const ProjectCard = ({ title, description, tech, image, tag, featured, highlight }: ProjectCardProps) => {
  return (
    <div className={`group ${featured ? "col-span-full" : "col-span-full md:col-span-6"}`}>
      <div className="overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:shadow-md hover:border-accent/30">
        <div className={`relative ${featured ? "aspect-[2.2/1]" : "aspect-[16/10]"} overflow-hidden`}>
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            loading="lazy"
          />
          <div className="absolute top-3 left-3">
            <span className="font-mono text-[10px] uppercase tracking-wider bg-foreground/80 text-primary-foreground px-2.5 py-1 rounded-md font-medium backdrop-blur-sm">
              {tag}
            </span>
          </div>
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-base font-semibold tracking-tight">{title}</h3>
            <ArrowUpRight className="w-4 h-4 text-muted-foreground shrink-0 mt-0.5 group-hover:text-accent transition-colors" />
          </div>
          <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{description}</p>
          
          {highlight && (
            <p className="text-xs font-medium text-accent mt-3">{highlight}</p>
          )}

          <div className="flex flex-wrap gap-1.5 mt-4 pt-4 border-t border-border">
            {tech.map((t) => (
              <span key={t} className="font-mono text-[11px] text-muted-foreground bg-secondary px-2 py-0.5 rounded">
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;

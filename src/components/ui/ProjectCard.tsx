import { ArrowUpRight } from 'lucide-react';
import type { ProjectItem } from '../../types';
import { resolveExternalLink } from '../../utils/navigation';
import { AbstractVisual } from './AbstractVisual';
import { Button } from './Button';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const codeLink = resolveExternalLink(project.githubUrl);
  const demoLink = resolveExternalLink(project.liveDemoUrl);
  const hasAnyLink = codeLink.isAvailable || demoLink.isAvailable;

  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-border-soft/80 bg-surface p-6 shadow-sm transition-shadow duration-200 hover:shadow-md dark:border-border-dark dark:bg-surface-dark">
      <div>
        <div className="overflow-hidden rounded-xl border border-border-soft/60 bg-canvas dark:border-border-dark dark:bg-canvas-dark">
          <div className="aspect-[2/1] w-full">
            <AbstractVisual kind={project.visualKind} title={project.title} />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-semibold tracking-tight text-ink dark:text-ink-dark">
            {project.title}
          </h3>
          {project.status && (
            <span className="rounded-full bg-cobalt-600/10 px-3 py-1 text-xs font-medium text-cobalt-700 dark:bg-cobalt-500/20 dark:text-cobalt-500">
              {project.status}
            </span>
          )}
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-muted dark:text-muted-dark">
          {project.description}
        </p>

        {project.tags.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-chip px-3 py-1 text-xs font-medium text-ink/85 dark:bg-chip-dark dark:text-ink-dark/85"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {hasAnyLink && (
        <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border-soft/70 pt-5 dark:border-border-dark">
          {codeLink.isAvailable && (
            <Button
              href={codeLink.href}
              external
              variant="secondary"
              ariaLabel={`${project.title} GitHub repository`}
            >
              <span>Code</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}

          {demoLink.isAvailable && (
            <Button
              href={demoLink.href}
              external
              variant="secondary"
              ariaLabel={`${project.title} live demo`}
            >
              <span>Live Demo</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Button>
          )}
        </div>
      )}
    </article>
  );
}

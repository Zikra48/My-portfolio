import { projectsList, projectsSectionCopy } from '../../data/projects';
import { Reveal, StaggerGrid, StaggerItem } from '../ui/MotionPrimitives';
import { ProjectCard } from '../ui/ProjectCard';
import { SectionHeading } from '../ui/SectionHeading';

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="border-t border-border-soft/70 bg-canvas py-20 sm:py-24 lg:py-28 dark:border-border-dark dark:bg-canvas-dark"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            kicker={projectsSectionCopy.kicker}
            heading={projectsSectionCopy.heading}
            subtitle={projectsSectionCopy.subtitle}
          />
        </Reveal>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {projectsList.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

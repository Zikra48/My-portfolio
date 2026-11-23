import { skillGroups, skillsSectionCopy } from '../../data/skills';
import { Reveal, StaggerGrid, StaggerItem } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-t border-border-soft/70 bg-canvas py-20 sm:py-24 lg:py-28 dark:border-border-dark dark:bg-canvas-dark"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            kicker={skillsSectionCopy.kicker}
            heading={skillsSectionCopy.heading}
            subtitle={skillsSectionCopy.subtitle}
          />
        </Reveal>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {skillGroups.map((group, idx) => {
            const spanClass = idx < 3 ? 'lg:col-span-2' : 'lg:col-span-3';
            return (
              <StaggerItem key={group.id} className={spanClass}>
                <article className="flex h-full flex-col justify-between rounded-2xl border border-border-soft/70 bg-surface p-6 shadow-sm dark:border-border-dark dark:bg-surface-dark">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight text-ink dark:text-ink-dark">
                      {group.category}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted dark:text-muted-dark">
                      {group.description}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-border-soft/70 pt-5 dark:border-border-dark">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-chip px-3.5 py-1.5 text-xs font-medium text-ink dark:bg-chip-dark dark:text-ink-dark"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}

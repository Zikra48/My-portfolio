import { learningEntries, learningSectionCopy } from '../../data/learning';
import { Reveal, StaggerGrid, StaggerItem } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';

export function LearningSection() {
  return (
    <section
      id="learning"
      className="border-t border-border-soft/70 bg-canvas py-20 sm:py-24 lg:py-28 dark:border-border-dark dark:bg-canvas-dark"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            kicker={learningSectionCopy.kicker}
            heading={learningSectionCopy.heading}
            subtitle={learningSectionCopy.subtitle}
          />
        </Reveal>

        <StaggerGrid className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {learningEntries.map((entry) => (
            <StaggerItem key={entry.id}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-border-soft/70 bg-surface p-6 shadow-sm dark:border-border-dark dark:bg-surface-dark">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-medium text-cobalt-600 dark:text-cobalt-500">
                      {entry.category}
                    </span>
                    <span className="font-mono text-muted dark:text-muted-dark">
                      {entry.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-semibold tracking-tight text-ink dark:text-ink-dark">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-muted dark:text-muted-dark">
                    {entry.providerOrContext}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted dark:text-muted-dark">
                    {entry.summary}
                  </p>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

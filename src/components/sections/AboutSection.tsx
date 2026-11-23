import { aboutContent } from '../../data/site';
import { Button } from '../ui/Button';
import { Reveal } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-canvas py-20 sm:py-24 lg:py-28 dark:bg-canvas-dark"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading kicker={aboutContent.kicker} heading={aboutContent.statement} />

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-start-5 lg:col-span-8">
              <Button href={aboutContent.ctaHref} variant="pill-arrow">
                {aboutContent.ctaLabel}
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Bottom split: editorial perspective card left + 2x2 white bento grid right */}
        <Reveal delay={0.08}>
          <div className="mt-14 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between rounded-2xl border border-border-soft/70 bg-surface p-6 shadow-sm lg:col-span-4 dark:border-border-dark dark:bg-surface-dark">
              <div>
                <p className="text-xs font-medium text-cobalt-600 dark:text-cobalt-500">
                  Approach
                </p>
                <h3 className="mt-3 text-xl font-semibold leading-snug tracking-tight text-ink dark:text-ink-dark">
                  Mathematical rigor meets practical software.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted dark:text-muted-dark">
                  {aboutContent.bioNote}
                </p>
              </div>

              <div className="mt-6 border-t border-border-soft/70 pt-4 dark:border-border-dark">
                <p className="font-mono text-xs text-muted dark:text-muted-dark">
                  BS Mathematics · 2023–2027
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
              {aboutContent.bentoCards.map((card) => (
                <div
                  key={card.id}
                  className="flex flex-col justify-between rounded-2xl border border-border-soft/70 bg-surface p-6 shadow-sm dark:border-border-dark dark:bg-surface-dark"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-ink dark:text-ink-dark">
                        {card.label}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted dark:text-muted-dark">
                        {card.sublabel}
                      </p>
                    </div>
                    <span className="font-display text-xl font-semibold tracking-tight text-ink whitespace-nowrap dark:text-ink-dark">
                      {card.value}
                    </span>
                  </div>
                </div>
              ))}

              {/* Fourth bento card mirroring "Strategic Thinking, Clean Execution" + soft pill tags */}
              <div className="flex flex-col justify-between rounded-2xl border border-border-soft/70 bg-surface p-6 shadow-sm dark:border-border-dark dark:bg-surface-dark">
                <h3 className="text-lg font-semibold leading-snug tracking-tight text-ink dark:text-ink-dark">
                  {aboutContent.focusCardTitle}
                </h3>

                <div className="mt-5 flex flex-wrap gap-2">
                  {aboutContent.focusTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-chip px-3.5 py-1.5 text-xs font-medium text-ink dark:bg-chip-dark dark:text-ink-dark"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowUpRight } from 'lucide-react';
import { contactContent } from '../../data/contact';
import { resolveExternalLink } from '../../utils/navigation';
import { Reveal } from '../ui/MotionPrimitives';
import { SectionHeading } from '../ui/SectionHeading';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="border-t border-border-soft/70 bg-canvas py-20 sm:py-24 lg:py-28 dark:border-border-dark dark:bg-canvas-dark"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        <Reveal>
          <SectionHeading
            kicker={contactContent.kicker}
            heading={contactContent.heading}
            subtitle={contactContent.description}
          />
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactContent.channels.map((channel) => {
              const link = resolveExternalLink(channel.href);

              if (link.isAvailable && link.href) {
                return (
                  <a
                    key={channel.id}
                    href={link.href}
                    target={channel.isExternal ? '_blank' : undefined}
                    rel={channel.isExternal ? 'noreferrer' : undefined}
                    className="group flex min-h-[120px] flex-col justify-between rounded-2xl border border-border-soft/80 bg-surface p-6 shadow-sm transition-all duration-150 hover:border-cobalt-600/50 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt-600 dark:border-border-dark dark:bg-surface-dark dark:hover:border-cobalt-500/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink dark:text-ink-dark">
                        {channel.label}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-cobalt-600 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-cobalt-500"
                        aria-hidden="true"
                      />
                    </div>
                    <span className="mt-4 text-sm font-medium text-muted break-words group-hover:text-ink dark:text-muted-dark dark:group-hover:text-ink-dark">
                      {channel.displayValue}
                    </span>
                  </a>
                );
              }

              return (
                <button
                  key={channel.id}
                  type="button"
                  disabled
                  aria-disabled="true"
                  title={`${channel.label} — Coming soon`}
                  className="flex min-h-[120px] cursor-not-allowed flex-col justify-between rounded-2xl border border-border-soft/70 bg-surface/65 p-6 text-left dark:border-border-dark dark:bg-surface-dark/65"
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-muted dark:text-muted-dark">
                      {channel.label}
                    </span>
                    <span className="rounded-full bg-chip px-2.5 py-0.5 text-[11px] font-medium text-muted dark:bg-chip-dark dark:text-muted-dark">
                      Coming soon
                    </span>
                  </div>
                  <span className="mt-4 text-sm text-muted dark:text-muted-dark">
                    {channel.displayValue}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

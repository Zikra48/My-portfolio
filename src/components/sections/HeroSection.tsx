import { projectsList } from '../../data/projects';
import { siteMetadata } from '../../data/site';
import { AbstractVisual } from '../ui/AbstractVisual';
import { Reveal } from '../ui/MotionPrimitives';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-hero-top via-[#DCE0EE] to-canvas pt-6 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24 dark:from-[#12182B] dark:via-[#0E1322] dark:to-canvas-dark"
    >
      {/* Subtle oversized display wordmark backdrop echoing the reference hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-8 flex justify-center overflow-hidden select-none sm:top-10"
      >
        <span className="font-display text-[17vw] font-bold leading-none tracking-tight text-white/45 sm:text-[13vw] lg:text-[11.5rem] dark:text-white/[0.04]">
          INTELLIGENT
        </span>
      </div>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-6 lg:px-10">
        {/* Centered cobalt arch + subtle floating chips */}
        <div className="relative mx-auto flex max-w-md flex-col items-center pt-4 sm:pt-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-32 -left-4 hidden -rotate-12 rounded-full bg-surface/95 px-4 py-2 text-xs font-medium text-ink shadow-sm md:inline-flex dark:bg-surface-dark/95 dark:text-ink-dark"
          >
            Data &amp; AI
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-20 -right-4 hidden rotate-12 rounded-full bg-surface/95 px-4 py-2 text-xs font-medium text-ink shadow-sm md:inline-flex dark:bg-surface-dark/95 dark:text-ink-dark"
          >
            Mathematics
          </div>

          <div className="w-64 sm:w-80 lg:w-[340px]">
            <AbstractVisual kind="hero-arch" />
          </div>
        </div>

        {/* Bottom hero split: headline left + frosted focus card right */}
        <Reveal>
          <div className="mt-2 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-8">
              <p className="text-sm font-medium text-muted sm:text-base dark:text-muted-dark">
                {siteMetadata.introGreeting}{' '}
                <span className="text-ink/80 dark:text-ink-dark/80">{siteMetadata.role}</span>
              </p>

              <h1 className="hero-display-title mt-3 font-semibold text-ink dark:text-ink-dark">
                {siteMetadata.headline}
              </h1>
            </div>

            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <div className="flex w-full items-center justify-between gap-6 rounded-2xl border border-white/70 bg-surface/90 px-6 py-4 shadow-sm backdrop-blur-sm sm:w-auto sm:min-w-[290px] dark:border-border-dark dark:bg-surface-dark/90">
                <div>
                  <p className="text-xs font-semibold text-ink dark:text-ink-dark">
                    Practical Builds
                  </p>
                  <p className="mt-0.5 text-xs text-muted dark:text-muted-dark">
                    Data, ML &amp; GenAI Apps
                  </p>
                </div>
                <span className="font-display text-2xl font-semibold tracking-tight text-ink tabular-nums dark:text-ink-dark">
                  {projectsList.length}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

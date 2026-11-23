import { ArrowUp } from 'lucide-react';
import { contactContent } from '../../data/contact';
import { siteMetadata } from '../../data/site';
import { resolveExternalLink } from '../../utils/navigation';

export function Footer() {
  const githubChannel = contactContent.channels.find((c) => c.id === 'github');
  const githubResolved = resolveExternalLink(githubChannel?.href);

  return (
    <footer className="border-t border-border-soft bg-surface dark:border-border-dark dark:bg-surface-dark">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-10">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted dark:text-muted-dark">
          <span className="font-semibold text-ink dark:text-ink-dark">
            © {siteMetadata.copyrightYear} {siteMetadata.name}
          </span>
          <span aria-hidden="true">·</span>
          <span>{siteMetadata.role}</span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {githubResolved.isAvailable && githubResolved.href && (
            <a
              href={githubResolved.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center text-xs font-medium text-muted transition-colors hover:text-cobalt-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt-600 dark:text-muted-dark dark:hover:text-cobalt-500"
            >
              GitHub
            </a>
          )}

          <a
            href="#home"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-cobalt-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cobalt-600 dark:text-ink-dark dark:hover:text-cobalt-500"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

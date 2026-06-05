import { Link } from 'react-router';
import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-[2] border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-16 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-acid">Let's build</p>
            <Link
              to="/contact"
              className="group mt-3 inline-flex items-end gap-2 font-display text-4xl font-semibold text-ink transition-colors hover:text-acid md:text-6xl"
            >
              Start a conversation
              <ArrowUpRight className="mb-1 h-7 w-7 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 md:h-10 md:w-10" />
            </Link>
          </div>

          <div className="flex gap-3">
            {[
              { icon: Github, href: 'https://github.com/onyeka050', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com/in/onyekabo', label: 'LinkedIn' },
              { icon: Mail, href: 'mailto:onwubikoonyeka@gmail.com', label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-ink-dim transition-all duration-300 hover:border-acid hover:text-acid"
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-line pt-6 font-mono text-xs text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <span>© {year} Onyeka Onwubiko</span>
          <span>Designed &amp; built with care · Lubbock, TX</span>
        </div>
      </div>
    </footer>
  );
}

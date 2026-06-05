import { Github, Linkedin, Mail } from 'lucide-react';

const socials = [
  { icon: Github, href: 'https://github.com/onyeka050', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com/in/onyekabo', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:onwubikoonyeka@gmail.com', label: 'Email' },
];

export function SideRail() {
  return (
    <>
      {/* left: social icons */}
      <div className="pointer-events-none fixed bottom-0 left-6 z-40 hidden flex-col items-center gap-5 lg:flex">
        {socials.map(({ icon: Icon, href, label }) => (
          <a
            key={label}
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            aria-label={label}
            className="pointer-events-auto text-ink-faint transition-all duration-300 hover:-translate-y-1 hover:text-acid"
          >
            <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
          </a>
        ))}
        <span className="h-24 w-px bg-line-2" />
      </div>

      {/* right: vertical email */}
      <div className="pointer-events-none fixed bottom-0 right-7 z-40 hidden flex-col items-center gap-6 lg:flex">
        <a
          href="mailto:onwubikoonyeka@gmail.com"
          className="pointer-events-auto font-mono text-xs tracking-widest text-ink-faint transition-colors duration-300 hover:text-acid [writing-mode:vertical-rl]"
        >
          onwubikoonyeka@gmail.com
        </a>
        <span className="h-24 w-px bg-line-2" />
      </div>
    </>
  );
}

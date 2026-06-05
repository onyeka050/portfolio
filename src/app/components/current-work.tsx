import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './section-heading';

const ease = [0.22, 1, 0.36, 1] as const;

const projects = [
  {
    name: 'Janded',
    role: 'Founder & Lead Developer',
    description: 'An innovative platform for seamless digital solutions, built and run end to end.',
    status: 'Active development',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
    link: null as string | null,
  },
  {
    name: 'ConduitJobs',
    role: 'Co-Founder & Tech Lead',
    description: 'A modern job marketplace connecting talent with the right opportunities.',
    status: 'Active development',
    technologies: ['TypeScript', 'Next.js', 'Supabase', 'Tailwind CSS'],
    link: 'https://www.conduitjobs.io/',
  },
];

export function CurrentWork() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="02"
          label="Currently"
          title={<>Things I'm <span className="text-ink-dim">building now.</span></>}
        />

        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.1, ease }}
              className="group relative overflow-hidden rounded-2xl border border-line bg-paper-2/60 p-7 transition-colors duration-300 hover:border-line-2"
            >
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-acid/0 blur-2xl transition-all duration-500 group-hover:bg-acid/10" />

              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">{p.name}</h3>
                  <p className="mt-1 font-mono text-xs tracking-wide text-acid">{p.role}</p>
                </div>
                <span className="flex items-center gap-1.5 whitespace-nowrap rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ink-dim">
                  <span className="h-1.5 w-1.5 rounded-full bg-acid" />
                  {p.status}
                </span>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-ink-dim">{p.description}</p>

              <div className="mb-6 flex flex-wrap gap-2">
                {p.technologies.map((t) => (
                  <span key={t} className="rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-dim">
                    {t}
                  </span>
                ))}
              </div>

              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-sm text-ink transition-colors hover:text-acid"
                >
                  Visit site
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

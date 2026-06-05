import { motion } from 'motion/react';
import { GraduationCap } from 'lucide-react';
import { SectionHeading } from './section-heading';

const ease = [0.22, 1, 0.36, 1] as const;

const education = [
  {
    degree: 'Dual BS/MS in Computer Science',
    school: 'Texas Tech University',
    period: '2021 — 2026 (Expected)',
    gpa: '3.8 / 4.0',
    highlights: [
      'Concurrent Bachelor\u2019s and Master\u2019s degrees',
      'Concentration in Software & Security Engineering',
      'Dean\u2019s List: Fall 2022, Spring 2023, Fall 2023',
      'Member, Association for Computing Machinery (ACM)',
      'Teaching Assistant for core CS courses',
    ],
  },
];

export function Education() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="03"
          label="Education"
          title={<>Where it <span className="text-ink-dim">started.</span></>}
        />

        {education.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease }}
            className="overflow-hidden rounded-2xl border border-line bg-paper-2/60"
          >
            <div className="grid md:grid-cols-12">
              <div className="flex flex-col justify-between gap-6 border-b border-line p-8 md:col-span-5 md:border-b-0 md:border-r">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-paper text-acid">
                  <GraduationCap className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-ink">{edu.degree}</h3>
                  <p className="mt-1.5 text-ink-dim">{edu.school}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="rounded-full border border-line px-3 py-1 text-ink-dim">{edu.period}</span>
                    <span className="rounded-full bg-acid px-3 py-1 font-medium text-[#10130a]">GPA {edu.gpa}</span>
                  </div>
                </div>
              </div>

              <div className="p-8 md:col-span-7">
                <p className="mb-5 font-mono text-xs uppercase tracking-widest text-ink-faint">Highlights</p>
                <ul className="space-y-3.5">
                  {edu.highlights.map((h, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-ink-dim">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-acid" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

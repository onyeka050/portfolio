import { motion } from 'motion/react';
import { Briefcase, Code2, GraduationCap } from 'lucide-react';
import { SectionHeading } from './section-heading';

const ease = [0.22, 1, 0.36, 1] as const;

const cards = [
  {
    icon: Briefcase,
    title: 'Experience',
    body: 'Internships at AWS (Solutions Architect) and Korapay (Software Engineer) — shipping enterprise-grade, scalable systems.',
  },
  {
    icon: Code2,
    title: 'Technical range',
    body: 'Python, C++, Java & TypeScript across React, Node, TensorFlow, AWS and Docker — comfortable from infra to interface.',
  },
  {
    icon: GraduationCap,
    title: 'Education',
    body: 'Dual BS/MS in Computer Science at Texas Tech University, concentrating in Software & Security Engineering.',
  },
];

export function AboutSummary() {
  return (
    <section className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          index="01"
          label="About"
          title={<>Engineer first, <span className="text-ink-dim">builder always.</span></>}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* narrative */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease }}
            className="space-y-5 text-base leading-relaxed text-ink-dim lg:col-span-7 md:text-lg"
          >
            <p>
              I'm a Computer Science student at <span className="text-ink">Texas Tech University</span>,
              pursuing dual BS/MS degrees in Computer Science and Software &amp; Security Engineering.
              I work across cloud architecture, machine learning and full-stack development, and I like
              problems that sit at the intersection of all three.
            </p>
            <p>
              My path runs through <span className="text-ink">Amazon Web Services</span>, where I designed
              scalable cloud solutions as a Solutions Architect Intern, and <span className="text-ink">Korapay</span>,
              where I built robust fintech features as a Software Engineer Intern. Those rooms taught me how to
              architect complex systems, sweat performance, and ship software people actually rely on.
            </p>
            <p>
              Whether it's an AI-powered research engine, a real-time financial dashboard, or a cloud-native
              backend, I'm happiest pushing on the edge of what's possible — and helping a team get there.
            </p>
          </motion.div>

          {/* quick facts */}
          <div className="grid gap-4 lg:col-span-5">
            {cards.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease }}
                  className="group rounded-2xl border border-line bg-paper-2/60 p-6 transition-colors duration-300 hover:border-line-2"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-line bg-paper text-acid transition-colors duration-300 group-hover:border-acid/40">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">{c.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-ink-dim">{c.body}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

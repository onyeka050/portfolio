import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './section-heading';

const ease = [0.22, 1, 0.36, 1] as const;

const experiences = [
  {
    title: 'Solutions Architect Intern',
    company: 'Amazon Web Services (AWS)',
    period: 'Summer 2024',
    type: 'Internship',
    description:
      'Designed and implemented scalable cloud architectures for enterprise clients, focused on high-availability systems and cost optimization.',
    achievements: [
      'Architected serverless solutions that cut infrastructure costs by 40%',
      'Led migration of legacy applications onto AWS cloud infrastructure',
      'Partnered with cross-functional teams to deliver client presentations',
      'Built CI/CD pipelines with AWS CodePipeline and CloudFormation',
    ],
    technologies: ['AWS', 'Python', 'Terraform', 'Docker', 'Kubernetes'],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Korapay',
    period: 'Summer 2023',
    type: 'Internship',
    description:
      'Developed full-stack features for a fintech payment platform serving thousands of users across Africa.',
    achievements: [
      'Built RESTful APIs handling 10,000+ daily transactions',
      'Implemented secure payment processing with encryption and fraud detection',
      'Optimized database queries, reducing response time by 60%',
      'Worked with product to design user-friendly interfaces',
    ],
    technologies: ['Node.js', 'React', 'PostgreSQL', 'Redis', 'TypeScript'],
  },
  {
    title: 'Learning Assistant',
    company: 'Texas Tech University',
    period: '2023 — Present',
    type: 'Part-time',
    description:
      'Help students master complex computer science concepts and guide them through programming assignments.',
    achievements: [
      'Mentored 50+ students across data structures and algorithms',
      'Ran weekly tutoring sessions and code reviews',
      'Created supplementary learning materials and practice problems',
      'Maintained a 95% student satisfaction rating',
    ],
    technologies: ['C++', 'Python', 'Java', 'Git', 'Teaching'],
  },
];

export function Experience() {
  return (
    <section className="relative min-h-screen pt-36 pb-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          as="h1"
          index="01"
          label="Experience"
          title={<>Where I've <span className="text-ink-dim">made a dent.</span></>}
          intro="A track record across cloud architecture, fintech and education — turning ambiguous problems into systems that ship."
        />

        <div className="relative ml-3 border-l border-line pl-8 md:ml-4 md:pl-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.55, delay: i * 0.05, ease }}
              className="relative pb-12 last:pb-0"
            >
              {/* node */}
              <span className="absolute -left-[39px] top-1.5 flex h-3.5 w-3.5 items-center justify-center md:-left-[55px]">
                <span className="absolute h-3.5 w-3.5 rounded-full bg-acid/25" />
                <span className="h-2 w-2 rounded-full bg-acid ring-4 ring-paper" />
              </span>

              <div className="group rounded-2xl border border-line bg-paper-2/60 p-7 transition-colors duration-300 hover:border-line-2 md:p-8">
                <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-ink">{exp.title}</h2>
                    <p className="mt-1 flex items-center gap-1.5 text-acid">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex flex-shrink-0 items-center gap-2 font-mono text-[11px]">
                    <span className="rounded-full border border-line px-3 py-1 text-ink-dim">{exp.period}</span>
                    <span className="rounded-full bg-paper-3 px-3 py-1 text-ink-dim">{exp.type}</span>
                  </div>
                </div>

                <p className="mb-6 text-sm leading-relaxed text-ink-dim md:text-base">{exp.description}</p>

                <ul className="mb-6 grid gap-2.5 sm:grid-cols-2">
                  {exp.achievements.map((a, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-dim">
                      <ArrowUpRight className="mt-0.5 h-4 w-4 flex-shrink-0 text-acid" strokeWidth={2} />
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 border-t border-line pt-5">
                  {exp.technologies.map((t) => (
                    <span key={t} className="rounded-md border border-line bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-dim">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

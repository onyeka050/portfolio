import { motion } from 'motion/react';
import { Code2, Database, Cloud, Terminal, Cpu, Layout } from 'lucide-react';
import { SectionHeading } from './section-heading';

const ease = [0.22, 1, 0.36, 1] as const;

const skillCategories = [
  {
    title: 'Languages',
    icon: Code2,
    skills: [
      { name: 'Python', level: 95 },
      { name: 'JavaScript / TypeScript', level: 90 },
      { name: 'C++', level: 85 },
      { name: 'Java', level: 85 },
      { name: 'SQL', level: 80 },
      { name: 'Go', level: 70 },
    ],
  },
  {
    title: 'Frontend',
    icon: Layout,
    skills: [
      { name: 'React', level: 95 },
      { name: 'Next.js', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Redux', level: 85 },
      { name: 'React Native', level: 80 },
    ],
  },
  {
    title: 'Backend & Data',
    icon: Database,
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 90 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'MongoDB', level: 85 },
      { name: 'Redis', level: 80 },
      { name: 'GraphQL', level: 75 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: Cloud,
    skills: [
      { name: 'AWS', level: 95 },
      { name: 'Docker', level: 90 },
      { name: 'Kubernetes', level: 85 },
      { name: 'CI/CD', level: 85 },
      { name: 'Terraform', level: 80 },
      { name: 'Azure', level: 70 },
    ],
  },
  {
    title: 'Machine Learning',
    icon: Cpu,
    skills: [
      { name: 'TensorFlow', level: 85 },
      { name: 'Scikit-learn', level: 85 },
      { name: 'PyTorch', level: 80 },
      { name: 'NLP', level: 80 },
      { name: 'Deep Learning', level: 80 },
      { name: 'Computer Vision', level: 75 },
    ],
  },
  {
    title: 'Tooling',
    icon: Terminal,
    skills: [
      { name: 'Git', level: 95 },
      { name: 'VS Code', level: 95 },
      { name: 'Linux', level: 90 },
      { name: 'Postman', level: 85 },
      { name: 'Jira', level: 80 },
      { name: 'Figma', level: 75 },
    ],
  },
];

const marquee = [
  'Python', 'React', 'AWS', 'TypeScript', 'Docker', 'Node.js', 'TensorFlow',
  'PostgreSQL', 'Kubernetes', 'Next.js', 'C++', 'GraphQL', 'Terraform', 'Redis',
];

function DotMeter({ level }: { level: number }) {
  const filled = Math.round(level / 20);
  return (
    <span className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${i < filled ? 'bg-acid' : 'bg-line-2'}`}
        />
      ))}
    </span>
  );
}

export function Skills() {
  return (
    <section className="relative min-h-screen pt-36 pb-28">
      {/* marquee */}
      <div className="relative mb-16 overflow-hidden border-y border-line py-4">
        <div className="flex w-max animate-marquee gap-10 font-display text-2xl font-medium text-ink/[0.18] md:text-3xl">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i} className="flex items-center gap-10 whitespace-nowrap">
              {m}
              <span className="text-acid/40">✦</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          as="h1"
          index="01"
          label="Capabilities"
          title={<>The full <span className="text-ink-dim">toolkit.</span></>}
          intro="Technical depth across modern software development, cloud architecture and machine learning — and the judgment to know which tool fits the problem."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease }}
                className="rounded-2xl border border-line bg-paper-2/60 p-6 transition-colors duration-300 hover:border-line-2"
              >
                <div className="mb-6 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-paper text-acid">
                    <Icon className="h-5 w-5" strokeWidth={1.6} />
                  </span>
                  <h3 className="font-display text-lg font-semibold text-ink">{category.title}</h3>
                </div>

                <ul className="space-y-3.5">
                  {category.skills.map((skill) => (
                    <li key={skill.name} className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[13px] text-ink-dim">{skill.name}</span>
                      <DotMeter level={skill.level} />
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { Github, ArrowUpRight } from 'lucide-react';
import { SectionHeading } from './section-heading';

const ease = [0.22, 1, 0.36, 1] as const;

const projects = [
  {
    title: 'Multi-Document Research Intelligence System',
    description:
      'An ML-powered research assistant that analyzes, compares and synthesizes insights across many academic papers at once — built with NLP and clustering to surface the connections humans miss.',
    technologies: ['Python', 'TensorFlow', 'Flask', 'PostgreSQL', 'Docker'],
    features: [
      'NLP-driven document analysis',
      'ML similarity detection & clustering',
      'Interactive visualization of research links',
      'RESTful API for research tooling',
    ],
    github: 'https://github.com/JCBailey1227/Capstone-Project',
    demo: null as string | null,
    image:
      'https://images.unsplash.com/photo-1740677335600-66c45c5b8d79?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXNlYXJjaCUyMGRvY3VtZW50cyUyMEFJJTIwYW5hbHlzaXN8ZW58MXx8fHwxNzY5NTM0ODMzfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    title: 'Travel Agent Chatbot',
    description:
      'A conversational AI agent that plans trips, books stays and recommends destinations — with contextual dialogue management and live booking integrations.',
    technologies: ['Python', 'OpenAI API', 'React', 'Node.js', 'MongoDB'],
    features: [
      'Contextual conversation flow',
      'Booking API integration',
      'Personalized recommendations',
      'Multi-language support',
    ],
    github: null,
    demo: null,
    image:
      'https://images.unsplash.com/photo-1763593898650-091a450bca70?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmF2ZWwlMjBwbGFubmluZyUyMGRlc3RpbmF0aW9ufGVufDF8fHx8MTc2OTUzNDgzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    title: 'Financial Dashboard Application',
    description:
      'A full-stack platform giving users real-time insight into spending patterns, investment performance and budget forecasting through interactive analytics.',
    technologies: ['React', 'TypeScript', 'Express.js', 'PostgreSQL', 'Chart.js'],
    features: [
      'Real-time financial sync',
      'Interactive charts & visualizations',
      'Budget planning & expense tracking',
      'Investment portfolio management',
    ],
    github: 'https://github.com/onyeka050/financial-dashboard',
    demo: null,
    image:
      'https://images.unsplash.com/photo-1748609160056-7b95f30041f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBkYXNoYm9hcmQlMjBhbmFseXRpY3N8ZW58MXx8fHwxNzY5NDk2OTk4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    title: 'Cryptocurrency Transaction Analyzer',
    description:
      'An analytics platform that monitors crypto transactions across multiple blockchains, detecting patterns and flagging anomalies in real time.',
    technologies: ['Python', 'Web3.js', 'React', 'Redis', 'AWS Lambda'],
    features: [
      'Multi-chain support (ETH, BTC, BSC)',
      'Real-time transaction monitoring',
      'Pattern detection & anomaly alerts',
      'Historical analysis & reporting',
    ],
    github: 'https://github.com/onyeka050/crypto-analyzer',
    demo: null,
    image:
      'https://images.unsplash.com/photo-1590286162167-70fb467846ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcnlwdG9jdXJyZW5jeSUyMGJsb2NrY2hhaW4lMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc2OTQ5MTQyOXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    title: 'Expense Tracker App',
    description:
      'A mobile-friendly app for tracking daily spending, with automatic categorization, OCR receipt scanning and intelligent budget recommendations.',
    technologies: ['React Native', 'Firebase', 'Node.js', 'Expo'],
    features: [
      'Automatic expense categorization',
      'Budget setting & alerts',
      'Receipt scanning with OCR',
      'Monthly & yearly reports',
    ],
    github: 'https://github.com/onyeka050/expense-tracker',
    demo: null,
    image:
      'https://images.unsplash.com/photo-1652422485224-102f6784c149?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleHBlbnNlJTIwdHJhY2tlciUyMGJ1ZGdldGluZ3xlbnwxfHx8fDE3Njk1MzQ4MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

export function Projects() {
  return (
    <section className="relative min-h-screen pt-36 pb-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          as="h1"
          index="01"
          label="Selected Work"
          title={<>Projects worth <span className="text-ink-dim">talking about.</span></>}
          intro="A selection spanning machine learning, full-stack product and cloud architecture — each one shipped, not just sketched."
        />

        <div className="space-y-20 md:space-y-28">
          {projects.map((project, index) => {
            const flip = index % 2 === 1;
            return (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, ease }}
                className="grid items-center gap-8 md:grid-cols-2 md:gap-12"
              >
                {/* image */}
                <div className={`group relative ${flip ? 'md:order-2' : ''}`}>
                  <span className="absolute -left-3 -top-6 font-display text-7xl font-bold text-ink/[0.06] md:-left-6 md:text-8xl">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="relative overflow-hidden rounded-2xl border border-line">
                    <div className="absolute inset-0 z-10 bg-gradient-to-tr from-acid/20 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-0" />
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="h-64 w-full object-cover grayscale transition-all duration-700 ease-out group-hover:scale-[1.04] group-hover:grayscale-0 md:h-80"
                    />
                  </div>
                </div>

                {/* content */}
                <div className={flip ? 'md:order-1' : ''}>
                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-acid">
                    Featured project
                  </p>
                  <h2 className="mb-4 font-display text-3xl font-semibold leading-tight text-ink">
                    {project.title}
                  </h2>
                  <p className="mb-6 text-base leading-relaxed text-ink-dim">{project.description}</p>

                  <ul className="mb-6 grid gap-2 sm:grid-cols-2">
                    {project.features.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-ink-dim">
                        <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-acid" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((t) => (
                      <span key={t} className="rounded-md border border-line bg-paper-2/60 px-2.5 py-1 font-mono text-[11px] text-ink-dim">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-line-2 px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-acid hover:text-acid"
                      >
                        <Github className="h-4 w-4" />
                        Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-acid px-5 py-2.5 text-sm font-medium text-[#10130a] transition-colors hover:bg-acid-deep"
                      >
                        Live demo
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

const ease = [0.22, 1, 0.36, 1] as const;

export function SectionHeading({
  index,
  label,
  title,
  intro,
  as = 'h2',
}: {
  index: string;
  label: string;
  title: ReactNode;
  intro?: string;
  as?: 'h1' | 'h2';
}) {
  const Title = as;
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease }}
      className="mb-12 md:mb-16"
    >
      <div className="mb-4 flex items-center gap-3 font-mono text-xs tracking-widest text-acid">
        <span>{index}</span>
        <span className="h-px w-8 bg-acid/50" />
        <span className="uppercase text-ink-faint">{label}</span>
      </div>
      <Title className="max-w-3xl text-balance font-display text-4xl font-semibold tracking-tight text-ink md:text-6xl">
        {title}
      </Title>
      {intro && (
        <p className="mt-5 max-w-2xl text-balance text-base leading-relaxed text-ink-dim md:text-lg">
          {intro}
        </p>
      )}
    </motion.div>
  );
}

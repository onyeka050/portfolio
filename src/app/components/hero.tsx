import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { Link } from 'react-router';
import { motion } from 'motion/react';

const ease = [0.22, 1, 0.36, 1] as const;
const rise = {
  hidden: { opacity: 0, y: 24 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: 0.1 + i * 0.09, ease },
  }),
};

const focusAreas = ['Cloud Architecture', 'Machine Learning', 'Full-Stack Development'];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20">
      {/* oversized background wordmark */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 select-none font-display text-[26vw] font-bold leading-none text-ink/[0.025] lg:block"
      >
        OO
      </span>

      <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
        <div className="max-w-3xl">
          <motion.div custom={0} variants={rise} initial="hidden" animate="show"
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-paper-2/60 px-3.5 py-1.5 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-acid" />
            </span>
            <span className="font-mono text-xs tracking-wide text-ink-dim">Available for Summer 2026</span>
          </motion.div>

          <motion.p custom={1} variants={rise} initial="hidden" animate="show"
            className="mb-3 font-mono text-sm tracking-wide text-acid">
            Hi, my name is
          </motion.p>

          <motion.h1 custom={2} variants={rise} initial="hidden" animate="show"
            className="text-balance font-display text-6xl font-semibold tracking-tight text-ink sm:text-7xl md:text-8xl">
            Onyeka
            <br />
            <span className="text-ink-dim">Onwubiko.</span>
          </motion.h1>

          <motion.p custom={3} variants={rise} initial="hidden" animate="show"
            className="mt-6 max-w-xl text-balance text-lg leading-relaxed text-ink-dim md:text-xl">
            Software Engineer &amp; Solutions Architect building scalable, cloud-native
            systems — and the occasional intelligent app that turns messy data into something useful.
          </motion.p>

          <motion.div custom={4} variants={rise} initial="hidden" animate="show"
            className="mt-7 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-ink-faint">
            {focusAreas.map((f, i) => (
              <span key={f} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-acid" />
                {f}
                {i < focusAreas.length - 1 && <span className="ml-3 text-line-2 md:hidden lg:inline">/</span>}
              </span>
            ))}
          </motion.div>

          <motion.div custom={5} variants={rise} initial="hidden" animate="show"
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-acid px-7 py-3.5 font-medium text-[#10130a] transition-all duration-300 hover:bg-acid-deep hover:shadow-[0_0_30px_-6px_rgba(202,248,59,0.5)]"
            >
              Get in touch
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <Link
              to="/projects"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line-2 px-7 py-3.5 font-medium text-ink transition-colors duration-300 hover:border-acid hover:text-acid"
            >
              View work
            </Link>
          </motion.div>
        </div>
      </div>

      {/* scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-faint md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown className="h-4 w-4 animate-bounce" />
      </motion.div>
    </section>
  );
}

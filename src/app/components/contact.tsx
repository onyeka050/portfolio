import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send, MapPin } from 'lucide-react';
import { SectionHeading } from './section-heading';

const ease = [0.22, 1, 0.36, 1] as const;
const EMAIL = 'onwubikoonyeka@gmail.com';

const inputBase =
  'w-full rounded-xl border border-line bg-paper px-4 py-3 text-ink placeholder:text-ink-faint outline-none transition-colors duration-300 focus:border-acid/60 focus:ring-2 focus:ring-acid/20';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `Hello from ${form.name || 'your portfolio'}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`
    );
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <section className="relative min-h-screen pt-36 pb-28">
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <SectionHeading
          as="h1"
          index="01"
          label="Contact"
          title={<>Let's make <span className="text-ink-dim">something.</span></>}
          intro="Open to full-time roles, internships and freelance work. If you've got an idea or an opportunity, my inbox is always open."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <a
              href={`mailto:${EMAIL}`}
              className="group rounded-2xl border border-line bg-paper-2/60 p-6 transition-colors duration-300 hover:border-acid/40"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-paper text-acid">
                <Mail className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-ink-faint">Email</p>
              <p className="mt-1 text-ink transition-colors group-hover:text-acid">{EMAIL}</p>
            </a>

            <div className="rounded-2xl border border-line bg-paper-2/60 p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-paper text-acid">
                <MapPin className="h-5 w-5" strokeWidth={1.6} />
              </span>
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-ink-faint">Based in</p>
              <p className="mt-1 text-ink">Lubbock, Texas — open to relocation</p>
            </div>

            <div className="rounded-2xl border border-line bg-paper-2/60 p-6">
              <p className="font-mono text-xs uppercase tracking-widest text-ink-faint">Find me</p>
              <div className="mt-3 flex gap-3">
                <a
                  href="https://github.com/onyeka050"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line py-3 text-sm text-ink-dim transition-colors hover:border-acid hover:text-acid"
                >
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a
                  href="https://linkedin.com/in/onyekabo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line py-3 text-sm text-ink-dim transition-colors hover:border-acid hover:text-acid"
                >
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-acid/25 bg-acid-soft p-5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-70" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-acid" />
              </span>
              <span className="font-mono text-sm text-ink">Available for Summer 2026 opportunities</span>
            </div>
          </motion.div>

          {/* form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, ease }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-line bg-paper-2/60 p-7 md:p-9"
            >
              <h2 className="mb-7 font-display text-2xl font-semibold text-ink">Send a message</h2>
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-faint">Name</label>
                    <input value={form.name} onChange={set('name')} type="text" placeholder="Jane Doe" className={inputBase} />
                  </div>
                  <div>
                    <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-faint">Email</label>
                    <input value={form.email} onChange={set('email')} type="email" placeholder="jane@company.com" className={inputBase} />
                  </div>
                </div>
                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-faint">Subject</label>
                  <input value={form.subject} onChange={set('subject')} type="text" placeholder="Let's work together" className={inputBase} />
                </div>
                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-widest text-ink-faint">Message</label>
                  <textarea value={form.message} onChange={set('message')} rows={5} placeholder="Tell me about your project or role..." className={`${inputBase} resize-none`} />
                </div>
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-acid px-6 py-4 font-medium text-[#10130a] transition-all duration-300 hover:bg-acid-deep hover:shadow-[0_0_30px_-6px_rgba(202,248,59,0.5)]"
                >
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  Send message
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

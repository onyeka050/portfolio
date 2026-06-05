import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Experience', path: '/experience' },
  { label: 'Skills', path: '/skills' },
  { label: 'Projects', path: '/projects' },
  { label: 'Contact', path: '/contact' },
];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (path: string) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-line bg-paper/70 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <Link to="/" className="group flex items-center gap-3" aria-label="Home">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-acid font-display text-base font-bold text-[#10130a] transition-transform duration-300 group-hover:rotate-[-6deg]">
            O
          </span>
          <span className="font-display text-base font-semibold tracking-tight text-ink">
            Onyeka<span className="text-ink-faint">.dev</span>
          </span>
        </Link>

        {/* desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map((item, i) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className={`group relative px-3.5 py-2 font-mono text-[13px] transition-colors ${
                  isActive(item.path) ? 'text-acid' : 'text-ink-dim hover:text-ink'
                }`}
              >
                <span className="mr-1.5 text-ink-faint">0{i + 1}.</span>
                {item.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-px origin-left bg-acid transition-transform duration-300 ${
                    isActive(item.path) ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </Link>
            </li>
          ))}
        </ul>

        <button
          onClick={() => setOpen((v) => !v)}
          className="text-ink transition-colors hover:text-acid md:hidden"
          aria-label="Menu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-line bg-paper/95 backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {navItems.map((item, i) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-lg px-3 py-3 font-mono text-sm transition-colors ${
                      isActive(item.path)
                        ? 'bg-acid-soft text-acid'
                        : 'text-ink-dim hover:bg-paper-3 hover:text-ink'
                    }`}
                  >
                    <span className="text-ink-faint">0{i + 1}.</span>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

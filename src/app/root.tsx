import { Outlet, useLocation } from 'react-router';
import { useEffect } from 'react';
import { Navigation } from './components/navigation';
import { Footer } from './components/footer';
import { SideRail } from './components/side-rail';

export function Root() {
  const { pathname } = useLocation();

  // jump to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="grain relative min-h-screen overflow-x-clip bg-paper text-ink">
      {/* ambient accent bloom, fixed behind everything */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-glow absolute -top-40 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(202,248,59,0.10),transparent_60%)] blur-2xl" />
        <div className="absolute bottom-[-10rem] right-[-8rem] h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(202,248,59,0.05),transparent_60%)] blur-2xl" />
      </div>

      <Navigation />
      <SideRail />

      <main className="relative z-[2]">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}

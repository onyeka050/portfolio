import { Hero } from '../components/hero';
import { AboutSummary } from '../components/about-summary';
import { CurrentWork } from '../components/current-work';
import { Education } from '../components/education';

export function HomePage() {
  return (
    <>
      <Hero />
      <AboutSummary />
      <CurrentWork />
      <Education />
    </>
  );
}
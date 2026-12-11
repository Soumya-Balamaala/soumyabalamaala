import { Navbar } from '@/components/portfolio/Navbar';
import { VisitorTracker } from '@/components/portfolio/VisitorTracker';
import { HashScrollHandler } from '@/components/portfolio/HashScrollHandler';
import { Hero } from '@/components/portfolio/Hero';
import { PageBanner } from '@/components/portfolio/PageBanner';
import { About } from '@/components/portfolio/About';
import { FeaturedWork } from '@/components/portfolio/FeaturedWork';
import { FinalCTA } from '@/components/portfolio/FinalCTA';
import { ReferralCTA } from '@/components/portfolio/ReferralCTA';
import { Achievements } from '@/components/portfolio/Achievements';
import { CaseStudies } from '@/components/portfolio/CaseStudies';
import { Skills } from '@/components/portfolio/Skills';
import { Experience } from '@/components/portfolio/Experience';
import { Projects } from '@/components/portfolio/Projects';
import { Recommendations } from '@/components/portfolio/Recommendations';
import { Contact } from '@/components/portfolio/Contact';
import { Footer } from '@/components/portfolio/Footer';

export default function Home() {

  return (
    <main className="min-h-screen bg-white">
      <VisitorTracker page="home" />
      <HashScrollHandler />
      <Navbar />
      <Hero />
      {/* Best work first, then supporting detail, social proof, and one final call to action. */}
      <FeaturedWork />
      <Projects />
      <CaseStudies />
      <About />
      <Experience />
      <Skills />
      <Achievements />
      <PageBanner page="Home" />
      <Recommendations />
      <ReferralCTA />
      <FinalCTA />
      <Contact />
      <Footer />
    </main>
  );
}

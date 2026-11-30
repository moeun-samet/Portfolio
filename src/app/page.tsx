import { AnimatedBackground } from '@/components/animations/animated-background';
import { ScrollProgress } from '@/components/animations/smooth-scroll';
import { Navbar } from '@/components/layout/navbar';
import { MobileBottomNav } from '@/components/layout/bottom-nav';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Skills } from '@/components/sections/skills';
import { Experience } from '@/components/sections/experience';
import { Certificates } from '@/components/sections/certificates';
import { Projects } from '@/components/sections/projects';
import { Services } from '@/components/sections/services';
import { Contact } from '@/components/sections/contact';

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <ScrollProgress />
      <Navbar />
      <main className="pb-16 md:pb-0">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Certificates limit={6} />
        <Projects />
        <Services />
        <Contact />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  );
}
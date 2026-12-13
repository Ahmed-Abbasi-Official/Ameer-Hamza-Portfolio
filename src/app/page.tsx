'use client';

import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Projects from '@/components/sections/projects';
import Experience from '@/components/sections/experience';
import Research from '@/components/sections/research';
import Achievements from '@/components/sections/achievements';
import Education from '@/components/sections/education';
import Contact from '@/components/sections/contact';
import Stats from '@/components/sections/stats';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { useEffect } from 'react';
import { initGA } from '@/lib/analytics';


export default function Home() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID) {
      initGA();
    }
  }, []);

  return (
    <main>
      <div className="min-h-screen bg-white dark:bg-dark-200 transition-colors duration-300">
        <Header />
        <Hero />
        <Stats />
        <About />
        <Experience />
        <Projects />
        <Research />
        <Achievements />
        <Education />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}

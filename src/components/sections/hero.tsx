"use client";

import { useEffect, useRef } from "react";
import { FileUser, Github, Linkedin } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import Gears from "../Gears";
import { profileData } from "../../../constant";

export default function Hero() {
  const sectionRef = useRef(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-hero]",
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", stagger: 0.12, delay: 0.1 }
      );
      gsap.fromTo(
        "[data-gears]",
        { opacity: 0, scale: 0.85, rotate: -10 },
        { opacity: 1, scale: 1, rotate: 0, duration: 1.4, ease: "power3.out", delay: 0.3 }
      );
    }, contentRef);

    return () => ctx.revert();
  }, []);

  const { hero } = profileData;
  const iconBtn =
    "p-3 border border-primary-500/40 dark:hover:border-amber-400 hover:border-amber-500 hover:text-amber-600 dark:hover:text-amber-400 bg-white/70 dark:bg-dark-100/70 rounded-full transition-colors";

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="blueprint-grid sm:min-h-[640px] relative overflow-hidden pt-24 bg-light-200 dark:bg-dark-200"
    >
      <Link
        href="#about"
        className="absolute bottom-3 left-1/2 -translate-x-1/2 flex flex-col items-center text-gray-700 dark:text-gray-100 animate-bounce cursor-pointer z-10"
        aria-label="Scroll Down"
      >
        <span className="font-tech text-xs mb-1 tracking-widest uppercase">Scroll</span>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>

      <div ref={contentRef} className="container mx-auto px-6 py-10 pb-20 flex flex-col lg:flex-row items-center justify-between gap-10">
        <div className="lg:w-3/5 text-center lg:text-left relative z-10">
          <p data-hero className="font-tech text-sm md:text-base tracking-[0.25em] uppercase text-amber-600 dark:text-amber-400 mb-3">
            {hero.greeting}
          </p>
          <h1
            data-hero
            className="text-5xl md:text-7xl font-bold uppercase leading-[1.05] mb-4 bg-gradient-to-r from-primary-700 to-primary-400 bg-clip-text text-transparent"
          >
            {hero.name}
          </h1>
          <h2 data-hero className="text-xl md:text-3xl font-semibold mb-5 text-gray-800 dark:text-gray-100">
            {hero.title}
          </h2>
          <p data-hero className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto lg:mx-0">
            {hero.subtitle}
          </p>

          <div data-hero className="flex flex-wrap gap-2 justify-center lg:justify-start mb-5">
            {hero.focus.map((item) => (
              <span
                key={item}
                className="font-tech text-xs md:text-sm px-3 py-1 border border-primary-500/40 text-primary-700 dark:text-primary-300 bg-white/60 dark:bg-dark-100/60"
              >
                {item}
              </span>
            ))}
          </div>

          {hero.highlights.length > 0 && (
            <div data-hero className="flex flex-wrap gap-2 justify-center lg:justify-start mb-8">
              {hero.highlights.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1 rounded-full text-sm font-medium bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/40"
                >
                  ★ {item}
                </span>
              ))}
            </div>
          )}

          <div data-hero className="flex gap-4 justify-center lg:justify-start flex-wrap items-center">
            <Link
              href="#projects"
              className="px-8 py-3 bg-primary-700 hover:bg-primary-800 text-white font-semibold uppercase tracking-wide rounded transition-colors"
              aria-label="Explore Projects"
            >
              Explore Projects
            </Link>
            <Link
              href="#contact"
              className="px-8 py-3 border-2 border-amber-500 text-amber-700 dark:text-amber-400 hover:bg-amber-500 hover:text-white dark:hover:text-white font-semibold uppercase tracking-wide rounded transition-colors"
              aria-label="Contact Me"
            >
              Contact Me
            </Link>
            <div className="flex gap-3">
              {hero.social_links.github && (
                <Link href={hero.social_links.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Profile" className={iconBtn} title="GitHub Profile">
                  <Github className="w-6 h-6" />
                </Link>
              )}
              {hero.social_links.linkedin && (
                <Link href={hero.social_links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Profile" className={iconBtn} title="LinkedIn Profile">
                  <Linkedin className="w-6 h-6" />
                </Link>
              )}
              {hero.resume && (
                <Link href={hero.resume} target="_blank" aria-label="Download CV" className={iconBtn} title="Download CV">
                  <FileUser className="w-6 h-6" />
                </Link>
              )}
            </div>
          </div>
        </div>

        <div data-gears className="lg:w-2/5 w-full max-w-sm lg:max-w-none relative">
          <Gears className="w-full h-auto max-h-[480px]" />
          {/* drawing title block */}
          <div className="hidden md:block absolute -bottom-2 right-0 font-tech text-[10px] leading-tight border border-primary-500/50 bg-white/80 dark:bg-dark-100/80 px-3 py-2 text-gray-600 dark:text-gray-300">
            <p>DWG: PORTFOLIO-001</p>
            <p>DRAWN BY: M. A. HAMZA</p>
            <p>SCALE: 1:1 &nbsp; UNITS: mm</p>
          </div>
        </div>
      </div>
    </section>
  );
}

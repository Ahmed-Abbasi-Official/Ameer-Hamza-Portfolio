'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useEffect, useRef } from 'react';
import { profileData } from '../../../constant';
import { Icon } from '../Icon';
import SectionHeading from '../SectionHeading';
import { useSectionTracking } from '@/hooks/useSectionTracking';

export default function About() {
  const headingRef = useRef(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const sectionRef = useSectionTracking('About Section');

  useEffect(() => {
    const currentHeading = headingRef.current;
    const currentCards = [...cardsRef.current];

    if (currentHeading) {
      gsap.fromTo(
        currentHeading,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: currentHeading,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );
    }

    currentCards.forEach((card, index) => {
      if (!card) return;

      gsap.fromTo(
        card,
        {
          opacity: 0,
          y: 20,
          scale: 0.8,
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none none"
          },
          onComplete: () => {
            card.addEventListener("mouseenter", () => {
              gsap.to(card, { y: -8, duration: 0.3, ease: "power2.out" });
            });

            card.addEventListener("mouseleave", () => {
              gsap.to(card, { y: 0, duration: 0.3, ease: "power2.out" });
            });
          }
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      gsap.killTweensOf(currentCards);
    };
  }, []);

  return (
    <section ref={sectionRef} id="about" className="blueprint-grid py-20 bg-light-300 dark:bg-dark-100">
      <div className="container mx-auto px-6">
        <div
          ref={headingRef}
          className="text-center mb-16"
        >
          <SectionHeading index="01" label="Profile" title="About Me" />
          <p className="text-gray-700 dark:text-gray-300 max-w-3xl mx-auto text-lg leading-relaxed">
            {profileData.about.description}
          </p>
        </div>

        <div className="flex items-center mb-12">
          <h2 className="text-3xl font-bold uppercase tracking-wide">Toolbox</h2>
          <div className="h-px bg-gradient-to-r from-cyan-500 to-indigo-500 flex-grow ml-4"></div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {profileData.about.expertise.map((section, index) => (
            <div
              key={index}
              ref={(i) => {
                cardsRef.current[index] = i;
              }}
              className="tech-card bg-white dark:bg-dark-200 p-6 shadow-lg hover:-translate-y-1 group"
            >
              <div className="bg-primary-100 dark:bg-primary-900/30 p-3 rounded w-fit mb-4 text-primary-700 dark:text-primary-300 group-hover:bg-amber-500/20 group-hover:text-amber-600 transition-colors">
                <Icon iconName={`${section.icon}`} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">{section.title}</h3>
              <ul>
                {
                  section.skills.map((skill) => (
                    <li key={skill} className="flex items-center contrast-150">
                      <span className="w-2 h-2 rotate-45 bg-amber-500 mr-3"></span>
                      <span className="text-gray-800 dark:text-gray-300 hover:underline">{skill}</span>
                    </li>
                  ))
                }
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
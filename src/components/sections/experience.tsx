"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { profileData } from "../../../constant"
import SectionHeading from "../SectionHeading"
import type { IExperience } from "../../../types"
import { useSectionTracking } from "@/hooks/useSectionTracking"

const ExperienceCard = ({ exp }: { exp: IExperience }) => (
  <>
    <div className="flex justify-between items-start mb-2 gap-1 flex-wrap">
      <h3 className="text-2xl font-semibold">{exp.title}</h3>
      {exp.period && <span className="font-tech text-xs px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">{exp.period}</span>}
    </div>
    <p className="text-primary-600 dark:text-primary-400 mb-2">{exp.company}</p>
    {exp.description && <p className="text-gray-600 dark:text-gray-300">{exp.description}</p>}
    {exp.highlights.length > 0 && (
      <ul className="list-disc marker:text-amber-500 pl-5 mt-2 text-gray-600 dark:text-gray-300 space-y-1">
        {exp.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    )}
    {exp.skills.length > 0 && (
      <div className="flex flex-wrap gap-2 my-2">
        {exp.skills.map((skill, skillIndex) => (
          <span
            key={skillIndex}
            className="px-3 py-1 bg-primary-100 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400 rounded-full text-sm group-hover:bg-primary-500/20 dark:group-hover:bg-primary-100/20 dark:group-hover:text-gray-300"
          >
            {skill}
          </span>
        ))}
      </div>
    )}
  </>
)

export default function Experience() {
  const offset = profileData.experiences.length
  const headingRef = useRef(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const sectionRef = useSectionTracking('Experience Section');

  useEffect(() => {
    const currentCards = [...cardsRef.current];

    gsap.fromTo(
      headingRef.current,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      },
    );

    currentCards.forEach((card, index) => {
      if (!card) return;

      gsap.fromTo(
        card,
        { opacity: 0, x: -40, y: 0 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          delay: index * 0.2,
          scrollTrigger: {
            trigger: card,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          onComplete: () => {
            card.addEventListener("mouseenter", () => {
              gsap.to(card, { y: -8, duration: 0.3, ease: "power2.out" });
            });

            card.addEventListener("mouseleave", () => {
              gsap.to(card, { y: 0, duration: 0.3, ease: "power2.out" });
            });
          },
        },
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
      gsap.killTweensOf(currentCards);
    };
  }, []);

  return (
    <section id="experience" className="blueprint-grid py-20 bg-light-200 dark:bg-dark-200" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div ref={headingRef} className="text-center mb-10">
          <SectionHeading
            index="02"
            label="Experience"
            title="Professional Experience"
            subtitle="Real machines, real deadlines and a team to get things done with, all from my time at a steel mill."
          />
        </div>
        {[
          { label: null, items: profileData.experiences, start: 0 },
          { label: "Internships & Industrial Training", items: profileData.internships, start: offset },
        ].map((group, g) => (
          <div key={g} className="max-w-3xl mx-auto">
            {group.label && (
              <h3 className="text-3xl font-bold uppercase tracking-wide mt-14 mb-6 text-center">{group.label}</h3>
            )}
            {group.items.map((exp, index) => (
              <div
                key={index}
                ref={(el) => {
                  cardsRef.current[group.start + index] = el;
                }}
                className={`tech-card flex gap-2 mb-5 shadow-lg bg-white dark:bg-dark-100 group ${g === 0 ? "border-l-4 border-l-amber-500" : ""}`}
              >
                <div className="flex-grow p-6 py-4">
                  <ExperienceCard exp={exp} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
"use client"

import { Award, Trophy } from "lucide-react"
import { profileData } from "../../../constant"
import { useSectionTracking } from "@/hooks/useSectionTracking"
import SectionHeading from "../SectionHeading"

export default function Achievements() {
  const sectionRef = useSectionTracking("Achievements Section")
  const { fellowship, activities } = profileData

  return (
    <section id="achievements" className="blueprint-grid py-20 bg-light-300 dark:bg-dark-100" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <SectionHeading
            index="05"
            label="Growth"
            title="Achievements"
            subtitle="Engineering is as much about people as it is about physics. This is how I've worked on the people side."
          />
        </div>

        <div className="tech-card max-w-5xl mx-auto bg-white dark:bg-dark-200 shadow-xl p-6 md:p-10 mb-14 border-l-4 border-l-amber-500">
          <div className="flex flex-col md:flex-row md:items-start gap-6 mb-6">
            <div className="bg-amber-500/15 p-4 w-fit text-amber-600 dark:text-amber-400">
              <Trophy className="w-10 h-10" />
            </div>
            <div>
              <h3 className="text-3xl font-bold">{fellowship.title}</h3>
              <p className="font-tech text-sm text-primary-600 dark:text-primary-400 mt-1">
                {[fellowship.status, fellowship.batch].filter(Boolean).join(" · ")}
              </p>
              {fellowship.focus && <p className="text-gray-600 dark:text-gray-300 mt-1">{fellowship.focus}</p>}
            </div>
          </div>

          {fellowship.award && (
            <div className="flex items-center gap-3 bg-amber-500/10 border border-amber-500/40 p-4 mb-6">
              <Award className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0" />
              <p className="font-semibold">
                Awarded: <span className="text-amber-700 dark:text-amber-300">{fellowship.award}</span>
              </p>
            </div>
          )}

          {fellowship.learningAreas.length > 0 && (
            <>
              <h4 className="font-tech text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-3">
                What I took away
              </h4>
              <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-gray-700 dark:text-gray-300">
                {fellowship.learningAreas.map((a) => (
                  <li key={a} className="flex gap-2">
                    <span className="w-2 h-2 mt-2 rotate-45 bg-amber-500 shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>

        <h3 className="text-3xl font-bold uppercase tracking-wide text-center mb-8">Beyond the classroom</h3>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-6">
          {activities.map((a) => (
            <div key={a.name} className="tech-card bg-white dark:bg-dark-200 shadow-lg p-6 hover:-translate-y-1">
              <h4 className="text-xl font-semibold">{a.name}</h4>
              <p className="text-primary-600 dark:text-primary-400">{a.role}</p>
              {a.period && <p className="font-tech text-xs text-gray-500 dark:text-gray-400 mt-1">{a.period}</p>}
              {a.description && <p className="mt-3 text-gray-600 dark:text-gray-300">{a.description}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

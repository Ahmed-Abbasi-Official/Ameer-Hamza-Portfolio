"use client"

import { GraduationCap } from "lucide-react"
import { profileData } from "../../../constant"
import { useSectionTracking } from "@/hooks/useSectionTracking"
import SectionHeading from "../SectionHeading"

export default function Education() {
  const sectionRef = useSectionTracking("Education Section")

  return (
    <section id="education" className="blueprint-grid py-20 bg-light-200 dark:bg-dark-200" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <SectionHeading
            index="06"
            label="Education"
            title="Education"
            subtitle="Where I studied, and where I'm studying now."
          />
        </div>

        <div className="max-w-3xl mx-auto space-y-6">
          {profileData.education.map((edu, i) => (
            <div
              key={edu.degree}
              className={`tech-card bg-white dark:bg-dark-100 shadow-lg p-6 flex gap-5 ${i === 0 ? "border-l-4 border-l-amber-500" : ""}`}
            >
              <div className="hidden sm:block bg-primary-100 dark:bg-primary-900/30 p-3 h-fit text-primary-700 dark:text-primary-300">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div className="flex-grow">
                <div className="flex justify-between items-start gap-2 flex-wrap">
                  <h3 className="text-2xl font-semibold">{edu.degree}</h3>
                  {edu.period && (
                    <span className="font-tech text-xs px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300">
                      {edu.period}
                    </span>
                  )}
                </div>
                <p className="text-primary-600 dark:text-primary-400">{edu.institution}</p>
                {edu.campus && <p className="text-gray-600 dark:text-gray-300">{edu.campus}</p>}
                {edu.grade && (
                  <p className="mt-4 text-gray-600 dark:text-gray-300 flex items-baseline gap-3 flex-wrap">
                    <span className="text-4xl font-bold text-amber-600 dark:text-amber-400">{edu.grade}</span>
                    {edu.gradeLabel}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

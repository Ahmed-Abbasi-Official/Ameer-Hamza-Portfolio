"use client"

import { profileData } from "../../../constant"
import { useSectionTracking } from "@/hooks/useSectionTracking"
import SectionHeading from "../SectionHeading"

const chip =
  "font-tech px-2 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-xs md:text-sm"

export default function Research() {
  const sectionRef = useSectionTracking("Research Section")

  return (
    <section id="research" className="blueprint-grid py-20 bg-light-200 dark:bg-dark-200" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <SectionHeading
            index="04"
            label="Research"
            title="Research & Publications"
            subtitle="My main research work, written up and currently with the journal for review."
          />
        </div>

        <div className="max-w-5xl mx-auto space-y-8">
          {profileData.research.map((item) => (
            <article
              key={item.title}
              className="tech-card bg-white dark:bg-dark-100 shadow-xl p-6 md:p-10 border-t-4 border-t-amber-500"
            >
              <div className="flex items-center gap-3 mb-4 flex-wrap">
                <span className="inline-flex items-center gap-2 px-3 py-1 text-sm font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/40">
                  <span className="pulse-dot inline-block w-2 h-2 rounded-full bg-amber-500" />
                  {item.status} · under review
                </span>
                {item.journal.ranking && (
                  <span className="font-tech text-xs px-2 py-1 bg-primary-700 text-white">
                    {item.journal.ranking} · {item.journal.name}
                  </span>
                )}
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2 leading-tight">{item.title}</h3>
              <p className="font-tech text-sm text-primary-600 dark:text-primary-400 mb-8">{item.tags.join("  /  ")}</p>

              <div className="grid md:grid-cols-5 gap-8">
                <div className="md:col-span-2 space-y-6">
                  {item.overview && (
                    <div>
                      <h4 className="font-tech text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                        What this is about
                      </h4>
                      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{item.overview}</p>
                    </div>
                  )}
                  {item.methods.length > 0 && (
                    <div>
                      <h4 className="font-tech text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                        Tools &amp; methods
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.methods.map((m) => (
                          <span key={m} className={chip}>
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div>
                    <h4 className="font-tech text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-2">
                      Where it stands
                    </h4>
                    <p className="text-gray-700 dark:text-gray-300">{item.journal.status}</p>
                    {item.journal.note && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{item.journal.note}</p>
                    )}
                  </div>
                </div>

                {item.contributions.length > 0 && (
                  <div className="md:col-span-3">
                    <h4 className="font-tech text-xs uppercase tracking-widest text-amber-600 dark:text-amber-400 mb-3">
                      What I did
                    </h4>
                    <ol className="space-y-3">
                      {item.contributions.map((c, i) => (
                        <li key={c} className="flex gap-3 text-gray-700 dark:text-gray-300">
                          <span className="font-tech text-sm text-primary-600 dark:text-primary-400 shrink-0 pt-0.5">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

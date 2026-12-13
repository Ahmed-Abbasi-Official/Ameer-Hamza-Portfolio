"use client"

import { useEffect, useRef } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { profileData } from "../../../constant"

export default function Stats() {
  const valueRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const triggers: ScrollTrigger[] = []

    profileData.stats.forEach((stat, i) => {
      const el = valueRefs.current[i]
      if (!el || stat.text) return
      const counter = { v: 0 }
      const tween = gsap.to(counter, {
        v: stat.value,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true },
        onUpdate: () => {
          el.textContent = counter.v.toFixed(stat.decimals)
        },
      })
      if (tween.scrollTrigger) triggers.push(tween.scrollTrigger)
    })

    return () => triggers.forEach((t) => t.kill())
  }, [])

  return (
    <section className="py-12 bg-white dark:bg-dark-100 border-y border-primary-500/20">
      <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
        {profileData.stats.map((stat, i) => (
          <div key={stat.label} className="tech-card bg-light-100 dark:bg-dark-200 p-5 text-center">
            <div className="text-4xl md:text-5xl font-bold text-primary-600 dark:text-primary-400">
              <span ref={(el) => { valueRefs.current[i] = el }}>
                {stat.text || (0).toFixed(stat.decimals)}
              </span>
              {stat.suffix && <span className="text-xl text-amber-500 ml-1">{stat.suffix}</span>}
            </div>
            <p className="font-tech text-xs md:text-sm text-gray-600 dark:text-gray-300 mt-2 leading-snug">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

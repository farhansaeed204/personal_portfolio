import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform, useMotionValueEvent } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import FadeIn from '../components/FadeIn'
import ProjectCard from './ProjectCard'
import { PROJECTS } from '../data/projects'

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [activeIndex, setActiveIndex] = useState(0)

  const total = PROJECTS.length
  const maxIndex = total > 1 ? total - 1 : 0

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.round(v * maxIndex)
    setActiveIndex(next < 0 ? 0 : next > maxIndex ? maxIndex : next)
  })

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      const max = track.scrollWidth - window.innerWidth
      setDistance(max > 0 ? max : 0)
    }

    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  const scrollToIndex = (index: number) => {
    const el = sectionRef.current
    if (!el) return
    const clamped = index < 0 ? 0 : index > maxIndex ? maxIndex : index
    const progress = maxIndex > 0 ? clamped / maxIndex : 0
    const top = el.getBoundingClientRect().top + window.scrollY
    const scrollable = el.offsetHeight - window.innerHeight
    window.scrollTo({ top: top + progress * scrollable, behavior: 'smooth' })
  }

  return (
    <section
      id="projects"
      className="relative -mt-10 sm:-mt-12 md:-mt-14 z-10 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] pt-20 sm:pt-24 md:pt-28 pb-0"
      style={{ background: '#0C0C0C' }}
    >
      <FadeIn delay={0} y={30}>
        <h2
          className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-16 sm:mb-20 md:mb-24 px-5 sm:px-8 md:px-10"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div
        ref={sectionRef}
        className="relative"
        style={{ height: `calc(100vh + ${distance * 1.15}px)` }}
      >
        <div className="sticky top-0 h-screen flex flex-col overflow-hidden">
          <div className="flex-1 min-h-0 flex items-center overflow-hidden">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex gap-6 md:gap-10 pl-[5vw] pr-[5vw] will-change-transform"
            >
              {PROJECTS.map((project) => (
                <ProjectCard key={project.number} project={project} />
              ))}
            </motion.div>
          </div>

          {/* Controls */}
          <div className="px-[5vw] pb-6 sm:pb-9 pt-2 sm:pt-3 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous project"
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-opacity duration-200 hover:opacity-80 disabled:opacity-20 disabled:cursor-not-allowed"
              style={{ border: '1px solid rgba(215,226,234,0.4)', color: '#D7E2EA' }}
            >
              <ArrowLeft size={18} strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-2 sm:gap-2.5">
              {PROJECTS.map((project, i) => (
                <button
                  key={project.number}
                  type="button"
                  onClick={() => scrollToIndex(i)}
                  aria-label={`Go to ${project.name}`}
                  aria-current={i === activeIndex}
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    width: i === activeIndex ? '28px' : '8px',
                    background: '#D7E2EA',
                    opacity: i === activeIndex ? 1 : 0.35,
                  }}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex === maxIndex}
              aria-label="Next project"
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full transition-opacity duration-200 hover:opacity-80 disabled:opacity-20 disabled:cursor-not-allowed"
              style={{ border: '1px solid rgba(215,226,234,0.4)', color: '#D7E2EA' }}
            >
              <ArrowRight size={18} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

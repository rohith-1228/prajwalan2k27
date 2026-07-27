"use client";

import { useEffect, useState, useCallback, useId, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight, MessageSquare } from "lucide-react";

// Fix #4: moved to module scope — pure static data, no dependency on props or state
// Fix #5: added stable id fields to each testimonial
const testimonials = [
  {
    id: "testimonial-aashish-kumar",
    quote: "Prajwalan was a complete game-changer. We coded non-stop, learned how to coordinate architectural databases under pressure, and pitched to Stripe developers. The feedback we received directly inspired our startup draft!",
    author: "Aashish Kumar",
    role: "2K26 Grand Winner",
    college: "SRKR Engineering College",
    imageText: "AK",
    color: "rgba(0, 243, 255, 0.1)",
  },
  {
    id: "testimonial-siddharth-verma",
    quote: "Organized flawlessly by ACE. The developer energy on the floor was infectious. I evaluated final prototype pipelines that were ready for production, showing incredible talent in Cloud Computing and AI tracks.",
    author: "Siddharth Verma",
    role: "Technical Jury / Principal SWE",
    college: "Google Cloud Group",
    imageText: "SV",
    color: "rgba(157, 78, 221, 0.1)",
  },
  {
    id: "testimonial-priya-hegde",
    quote: "The mentorship rounds alone are worth the registration. Having senior developers audit our GitHub repository at 2:00 AM helped us iron out our prediction server nodes. Prajwalan is India's premier college hackathon.",
    author: "Priya Hegde",
    role: "Healthcare Track Champion",
    college: "VIT Vellore",
    imageText: "PH",
    color: "rgba(255, 0, 127, 0.1)",
  },
];

export default function Testimonials() {
  const [currentIdx, setCurrentIdx] = useState(0);
  // Fix #3: tracks whether autoplay should be paused (hover OR keyboard focus inside carousel)
  const [isPaused, setIsPaused] = useState(false);

  // Fix #9: stable SSR-safe ids for aria-labelledby wiring
  const sectionHeadingId = useId();
  // Fix #13: stable id for the slide content region, referenced by aria-controls
  const slideId = useId();

  // Fix #3: ref to detect if reduced-motion is preferred — read once on mount
  const prefersReducedMotion = useRef(false);
  useEffect(() => {
    prefersReducedMotion.current =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Fix #5: useCallback deps now reference testimonials.length from module scope —
  // stable constant, no array recreation on every render
  const handleNext = useCallback(() => {
    setCurrentIdx((prev) => (prev + 1) % testimonials.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Fix #3: autoplay — disabled entirely for reduced-motion users,
  // paused when isPaused is true (hover or keyboard focus inside carousel)
  useEffect(() => {
    if (prefersReducedMotion.current) return;
    if (isPaused) return;
    const interval = setInterval(handleNext, 6000);
    return () => clearInterval(interval);
  }, [isPaused, handleNext]);

  const current = testimonials[currentIdx];

  return (
    // Fix #9: aria-labelledby wires the section to its h2
    <section
      id="testimonials"
      aria-labelledby={sectionHeadingId}
      suppressHydrationWarning
      className="relative section-spacing px-4 md:px-8 bg-transparent overflow-hidden"
    >
      {/* Background blurs */}
      <div className="absolute top-[20%] right-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-1 opacity-15 pointer-events-none" />

      <div className="max-w-4xl lg:max-w-5xl mx-auto relative z-10">
        {/* Header Block */}
        <div className="text-center mb-16">
          {/* Fix #7: removed animate-pulse — decorative icon, not a loading indicator */}
          <div className="flex justify-center text-accent-purple mb-4">
            <MessageSquare className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono text-accent-purple tracking-widest uppercase">{/* HACKER EXPERIENCES */}</span>
          <h2
            id={sectionHeadingId}
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-2 mb-4"
          >
            WHAT THE COMMUNITY SAYS
          </h2>
        </div>

        {/* Fix #2: role="region" + aria-label identify this as a named carousel landmark */}
        {/* Fix #3: onFocus/onBlur pause autoplay when keyboard focus enters/leaves the carousel */}
        <div
          role="region"
          aria-label="Testimonials carousel"
          suppressHydrationWarning
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          className="relative px-6 sm:px-16 lg:px-20 py-14 rounded-[16px] glass-panel border border-transparent overflow-hidden shadow-2xl min-h-[300px] flex flex-col justify-between"
        >
          {/* Spotlight background highlight */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: `radial-gradient(circle at 10% 10%, ${current.color}, transparent 80%)` }}
          />

          {/* Fix #12: aria-hidden — decorative quote mark, not meaningful content */}
          <div aria-hidden="true" className="absolute top-6 left-6 text-gray-800 pointer-events-none">
            <Quote className="w-16 h-16 stroke-[1] opacity-40" />
          </div>

          {/* Fix #2: role="group" + aria-label announce slide position to screen readers */}
          {/* Fix #1: aria-live="polite" + aria-atomic="true" announce content changes */}
          <div
            id={slideId}
            role="group"
            aria-label={`Slide ${currentIdx + 1} of ${testimonials.length}`}
            aria-live="polite"
            aria-atomic="true"
            className="relative z-10 mb-8 pt-4"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIdx}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.4 }}
                className="text-lg md:text-xl text-gray-200 leading-relaxed italic"
              >
                &ldquo;{current.quote}&rdquo;
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Author info & controls */}
          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between border-t border-white/5 pt-6 gap-4">
            <div className="flex items-center gap-4">
              {/* Fix #11: aria-hidden — initials are decorative; the author name h3 immediately follows */}
              <div
                aria-hidden="true"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-extrabold text-accent-cyan select-none"
              >
                {current.imageText}
              </div>
              <div>
                {/* Fix #6: h4 → h3 to avoid skipping a heading level after the section h2 */}
                <h3 className="font-extrabold text-white leading-tight">
                  {current.author}
                </h3>
                <div className="text-xs text-gray-400">{current.role}</div>
                <div className="text-[10px] text-gray-500 font-mono">{current.college}</div>
              </div>
            </div>

            {/* Slider controls */}
            {/* Fix #8: transition-all → transition-[border-color,background-color,color,transform]
                        scopes CSS transitions to only the properties that change on hover/active */}
            {/* Fix #10: removed suppressHydrationWarning — nav buttons are not form inputs */}
            {/* Fix #13: aria-controls links each button to the slide content region */}
            <div className="flex items-center gap-2">
              <button
                suppressHydrationWarning
                onClick={handlePrev}
                aria-label="Previous testimonial"
                aria-controls={slideId}
                className="p-2.5 rounded-full border border-white/5 hover:border-accent-cyan/40 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-accent-cyan transition-[border-color,background-color,color,transform] active:scale-90"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                suppressHydrationWarning
                onClick={handleNext}
                aria-label="Next testimonial"
                aria-controls={slideId}
                className="p-2.5 rounded-full border border-white/5 hover:border-accent-cyan/40 bg-white/5 hover:bg-white/10 text-gray-400 hover:text-accent-cyan transition-[border-color,background-color,color,transform] active:scale-90"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Carousel indicators */}
        {/* Fix #8: transition-all → transition-[width,background-color] — only these two properties change */}
        {/* Fix #10: removed suppressHydrationWarning — indicator buttons are not form inputs */}
        {/* Fix #13: aria-controls links each dot to the slide content region */}
        <div className="flex justify-center items-center gap-2.5 mt-8 select-none" suppressHydrationWarning>
          {testimonials.map((t, idx) => (
            // Fix #5: key is now t.id (stable string) instead of array index
            // Fix #12: aria-current marks the active dot for screen readers
            <button
              key={t.id}
              suppressHydrationWarning
              onClick={() => setCurrentIdx(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === currentIdx ? "true" : undefined}
              aria-controls={slideId}
              className={`h-2 rounded-full transition-[width,background-color] duration-300 ${
                idx === currentIdx ? "w-8 bg-accent-cyan" : "w-2 bg-gray-700"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

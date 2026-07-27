"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, HelpCircle } from "lucide-react";

// Fix #6: moved to module scope — static data, no reason to recreate on every render
const faqs = [
  {
    id: "faq-participation",
    q: "Who can participate in Prajwalan 2K27?",
    a: "Any undergraduate or postgraduate student currently enrolled in a recognized university or college in India can participate. Teams can consist of 1 to 4 members. Inter-college teams are permitted.",
  },
  {
    id: "faq-registration-fee",
    q: "Is there a registration fee?",
    a: "No, registration is completely free. Shortlisted teams attending the offline event at SRKR Engineering College will be provided with refreshments, snacks, dinners, high-speed Wi-Fi, and exclusive swags at zero cost.",
  },
  {
    id: "faq-branches",
    q: "Can students from different branches form a team?",
    a: "Yes, we encourage interdisciplinary collaborations. Teams combining developers, designers, and business strategists are often successful in prototyping balanced projects.",
  },
  {
    id: "faq-format",
    q: "Is it a physical (offline) or online hackathon?",
    a: "Prajwalan 2K27 is a physical offline hackathon held at the CSE Department blocks, SRKR Engineering College campus, Bhimavaram, Andhra Pradesh.",
  },
  {
    id: "faq-selection",
    q: "What are the core selection criteria?",
    a: "Initial selection is based on the project abstract/PPT you submit during registration. The ACE technical committee reviews proposals based on innovation, technical feasibility, theme relevance, and prototype scope.",
  },
  {
    id: "faq-hardware",
    q: "What hardware/software requirements should I prepare?",
    a: "Every participant must bring their own laptops, development boards (if hacking on IoT tracks), extension power cords, and toiletries. We provide tables, power grid connections, dev Wi-Fi access nodes, and food blocks.",
  },
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const toggleFAQ = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="relative section-spacing pb-24 md:pb-32 bg-transparent">
      {/* Background blurs */}
      <div className="absolute bottom-[10%] left-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-3 opacity-15 pointer-events-none" />

      {/* Structured Max-Width Centered Box */}
      <div className="max-w-5xl w-full mx-auto px-6 md:px-8 relative z-10">

        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 flex flex-col items-center">
          <div className="flex justify-center text-accent-cyan mb-4">
            <HelpCircle className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase block">// EXPLANATIONS</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-6 text-center leading-tight">
            FREQUENTLY ASKED
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan">
              QUESTIONS
            </span>
          </h2>
          <p className="editorial-p text-gray-400 max-w-[720px] mx-auto text-center">
            Find immediate details regarding team rules, hardware submissions, local accommodation, and eligibility guidelines.
          </p>
        </div>

        {/* Improved FAQ 2-column Accordion grid with centered layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 xl:gap-12 items-stretch lg:max-w-6xl w-full mx-auto">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const answerId = `${faq.id}-answer`;
            const questionId = `${faq.id}-question`;

            return (
              <div
                key={faq.id}
                className={`glass-card rounded-[16px] border transition-all duration-300 w-full max-w-[500px] lg:max-w-[540px] mx-auto ${
                  isOpen
                    ? "bg-[#0b1120]/75 border-accent-cyan/20 shadow-[0_0_30px_rgba(0,243,255,0.04)]"
                    : "bg-[#0b1120]/35 border-white/5 hover:border-white/10 hover:bg-[#0b1120]/50"
                }`}
              >
                <button
                  id={questionId}
                  onClick={() => toggleFAQ(idx)}
                  suppressHydrationWarning
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="w-full flex items-center justify-between py-8 px-8 text-left font-bold text-gray-200 hover:text-white transition-colors"
                >
                  <span className="text-base lg:text-xl pr-4">{faq.q}</span>

                  <span className={`p-2.5 rounded-[16px] border transition-all duration-300 ${
                    isOpen ? "border-accent-cyan/40 bg-accent-cyan/10 text-accent-cyan" : "border-white/5 bg-white/5 text-gray-400"
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4 transition-transform duration-300" /> : <Plus className="w-4 h-4 transition-transform duration-300" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      style={{ overflow: "hidden" }}
                    >
                      <div className="px-8 pt-6 pb-8 text-sm md:text-base text-gray-400 leading-relaxed border-t border-white/5 bg-[#0b1120]/45 rounded-b-[16px]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

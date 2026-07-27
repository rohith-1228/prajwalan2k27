"use client";

import { useId } from "react";
import { motion } from "framer-motion";
import { Handshake } from "lucide-react";

// Fix #1: moved to module scope — pure static data, no dependency on props or state
// Fix #2: row1 and row2 removed — they were computed but never referenced in JSX
const platinum = ["VERCEL", "STRIPE", "DEVFOLIO"];
const gold = ["GITHUB", "SUPABASE", "GOOGLE CLOUD", "REPLIT", "POSTMAN"];
const silver = ["CLERK", "RESEND", "MONGO DB", "PINATA", "DIGITAL OCEAN"];

export default function Sponsors() {
  // Fix #6: stable SSR-safe id for aria-labelledby wiring between section and h2
  const headingId = useId();

  return (
    // Fix #6: aria-labelledby points to the h2 so screen readers announce the section name
    <section id="sponsors" aria-labelledby={headingId} className="relative section-spacing bg-transparent">
      {/* Background spotlights */}
      <div className="absolute top-[25%] right-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-2 opacity-15 pointer-events-none" />

      {/* Expanded Container Width */}
      <div className="max-w-7xl w-full mx-auto px-6 relative z-10">

        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 lg:mb-24 flex flex-col items-center">
          {/* Fix #3: removed animate-pulse — decorative icon, not a loading indicator */}
          <div className="flex justify-center text-accent-cyan mb-4">
            <Handshake className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase block">// ALIGNMENTS</span>
          {/* Fix #4: mb-12 → mb-4 so heading and description paragraph are grouped tightly */}
          <h2 id={headingId} className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-6 text-center leading-tight">
            VALUED PARTNERS &
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan">
              EVENT SPONSORS
            </span>
          </h2>
          <p className="editorial-p text-gray-400 max-w-[720px] mx-auto text-center">
            Collaborating with leading technology firms and networks to power computing resources, API integrations, and developer grants.
          </p>
        </div>

        {/* Platinum Sponsors */}
        <div className="mb-20 sm:mb-24 lg:mb-28">
          {/* Fix #7: h4 → h3 to avoid skipping a heading level after the h2 above */}
          <h3 className="text-center text-xs font-mono tracking-widest text-accent-cyan uppercase mb-10">// Platinum Sponsors</h3>
          {/* Fix #5: grid wrapper is now a ul — gives correct list semantics for screen readers */}
          <ul className="grid grid-cols-3 gap-8 lg:gap-10 xl:gap-12 w-full max-w-4xl mx-auto justify-items-center place-items-center list-none">
            {platinum.map((plat) => (
              // Fix #5: motion.li preserves all existing Framer Motion behaviour on a semantic list item
              // Fix #8: transition-all → transition-[color,border-color,box-shadow] so CSS transitions
              //         only cover the properties that need them; transform is left exclusively to Framer Motion
              <motion.li
                key={plat}
                whileHover={{ scale: 1.04 }}
                className="w-full h-28 rounded-[16px] glass-card border border-accent-cyan/15 flex items-center justify-center font-black tracking-widest text-2xl text-gray-400 hover:text-white transition-[color,border-color,box-shadow] shadow-[0_0_30px_rgba(0,0,0,0.3)] hover:shadow-[0_0_40px_rgba(0,243,255,0.12)] hover:border-accent-cyan/40 group relative overflow-hidden select-none"
              >
                {/* Glowing cyan hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Fix #9: aria-hidden so screen readers skip the decorative label */}
                <div aria-hidden="true" className="absolute top-2 left-2 text-[8px] font-mono text-gray-600">{/* PLATINUM_NODE */}</div>
                {plat}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Gold Sponsors */}
        <div className="mb-20 sm:mb-24 lg:mb-28">
          {/* Fix #7: h4 → h3 */}
          <h3 className="text-center text-xs font-mono tracking-widest text-accent-purple uppercase mb-10">// Gold Sponsors</h3>
          {/* Fix #5: ul with list-none */}
          <ul className="flex flex-wrap justify-center gap-8 w-full max-w-5xl mx-auto list-none">
            {gold.map((item) => (
              // Fix #8: transition-all → transition-[color,border-color]
              <motion.li
                key={item}
                whileHover={{ scale: 1.04 }}
                className="w-full sm:w-[calc(50%-16px)] md:w-[calc(33.333%-21.33px)] lg:w-[calc(20%-25.6px)] h-20 rounded-[16px] glass-card border border-white/[0.04] flex items-center justify-center font-bold tracking-wider text-sm text-gray-500 hover:text-accent-blue hover:border-accent-blue/35 transition-[color,border-color] select-none relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {item}
              </motion.li>
            ))}
          </ul>
        </div>

        {/* Community Partners */}
        <div>
          {/* Fix #7: h4 → h3 */}
          <h3 className="text-center text-xs font-mono tracking-widest text-accent-pink uppercase mb-10">// Community Partners</h3>
          {/* Fix #5: ul with list-none */}
          <ul className="flex flex-wrap justify-center gap-8 w-full max-w-5xl mx-auto list-none">
            {silver.map((item) => (
              // Fix #8: transition-all → transition-[color,border-color]
              <motion.li
                key={item}
                whileHover={{ scale: 1.04 }}
                className="w-full sm:w-[calc(50%-16px)] md:w-[calc(33.333%-21.33px)] lg:w-[calc(20%-25.6px)] h-20 rounded-[16px] glass-card border border-white/[0.04] flex items-center justify-center font-bold tracking-wider text-sm text-gray-500 hover:text-accent-purple hover:border-accent-purple/35 transition-[color,border-color] select-none relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-accent-purple/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                {item}
              </motion.li>
            ))}
          </ul>
        </div>

      </div>
    </section>
  );
}

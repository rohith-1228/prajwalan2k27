"use client";

import { useEffect, useState, useRef, useId } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Sparkles, Trophy } from "lucide-react";
import TiltCard from "../TiltCard";

// Fix #1: moved to module scope — pure static data, no dependency on props or state
const prizes = [
  {
    place: "2nd Place",
    title: "RUNNER UP",
    amount: 30000,
    perks: ["Direct Internship Screening", "ACE Merit Credentials", "Premium Developer Swag", "Cloud Hosting Nodes"],
    color: "from-accent-blue/15 to-transparent",
    glow: "rgba(0, 114, 255, 0.12)",
    borderColor: "border-accent-blue/20 group-hover:border-accent-blue/40",
    textColor: "text-accent-blue",
    hoverClass: "hover:shadow-[0_0_40px_rgba(0,114,255,0.18)] hover:border-accent-blue/40",
    bulletClass: "bg-accent-blue shadow-[0_0_6px_rgba(0,114,255,0.8)]",
    // Fix #6: removed redundant lg:scale-[0.98] — md: already covers lg and above in Tailwind's cascade
    scaleClass: "md:scale-[0.98] md:mt-8 lg:mt-10 origin-top",
    span: "col-span-1",
  },
  {
    place: "1st Place",
    title: "GRAND CHAMPION",
    amount: 50000,
    perks: ["Direct Placement Fast-track", "Prajwalan Champion Trophy", "Exclusive Winner Hoodies", "₹50K Direct Cash", "Cloud Project Sponsorship"],
    color: "from-accent-cyan/25 to-transparent",
    glow: "rgba(0, 243, 255, 0.22)",
    borderColor: "border-accent-cyan/30 group-hover:border-accent-cyan/50",
    textColor: "text-accent-cyan",
    hoverClass: "hover:shadow-[0_0_60px_rgba(0,243,255,0.30)] hover:border-accent-cyan/50",
    bulletClass: "bg-accent-cyan shadow-[0_0_6px_rgba(0,243,255,0.8)]",
    // Winner card intentionally differs between md and lg — both variants kept
    scaleClass: "lg:scale-[1.04] md:scale-[1.02] origin-top",
    featured: true,
    span: "col-span-1",
  },
  {
    place: "3rd Place",
    title: "SECOND RUNNER",
    amount: 20000,
    perks: ["Placement Prep Access", "ACE Performance Credentials", "Developer Swag Bag", "API Node Credits"],
    color: "from-accent-purple/15 to-transparent",
    glow: "rgba(157, 78, 221, 0.12)",
    borderColor: "border-accent-purple/20 group-hover:border-accent-purple/40",
    textColor: "text-accent-purple",
    hoverClass: "hover:shadow-[0_0_40px_rgba(157,78,221,0.18)] hover:border-accent-purple/40",
    bulletClass: "bg-accent-purple shadow-[0_0_6px_rgba(157,78,221,0.8)]",
    // Fix #6: removed redundant lg:scale-[0.98]
    scaleClass: "md:scale-[0.98] md:mt-8 lg:mt-10 origin-top",
    span: "col-span-1",
  },
];

// Fix #1: moved to module scope
const tracks = [
  { name: "Best Women-led Team", bounty: "Special Swag & Vouchers" },
  { name: "Best All-CSE SRKR Team", bounty: "Premium Mentorship Sessions" },
  { name: "Best First-Year Team", bounty: "Novice Tech Toolkit Kits" },
  { name: "Top Hardware Hack", bounty: "Custom IoT Hardware Bounties" },
];

// Fix #3: rewritten to use requestAnimationFrame + time-based easing.
// - No fixed step size → no final-frame jump.
// - easeOutQuart curve matches the visual feel of the original (fast start, smooth deceleration).
// - Preserves: initial value of 0, duration prop, en-IN locale formatting, once-only trigger.
function AnimatedCounter({ value, duration = 2 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isInView) return;

    const startTime = performance.now();
    const durationMs = duration * 1000;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // easeOutQuart: fast start, smooth deceleration — no abrupt final jump
      const eased = 1 - Math.pow(1 - progress, 4);
      setCount(Math.round(eased * value));

      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isInView, value, duration]);

  return <span ref={ref}>{count.toLocaleString("en-IN")}</span>;
}

export default function PrizePool() {
  // Fix #8: stable id for aria-labelledby wiring between section and h2
  const headingId = useId();

  return (
    // Fix #8: aria-labelledby points to the h2 so screen readers announce the section name
    <section id="prizes" aria-labelledby={headingId} className="relative section-spacing flex items-center bg-transparent">
      {/* Immersive background lighting beams */}
      <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[70vw] h-[40vh] bg-gradient-to-b from-accent-cyan/15 to-transparent blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-[20%] left-[10%] w-[35vw] h-[35vw] rounded-full aurora-blur-1 opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[35vw] h-[35vw] rounded-full aurora-blur-2 opacity-20 pointer-events-none" />

      {/* Expanded Container Width */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10">

        {/* Massive bounty title block */}
        <div className="text-center max-w-3xl mx-auto mb-20 md:mb-32">
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase">// THE BOUNTIES</span>
          {/* Fix #8: id wired to aria-labelledby on the section */}
          <h2
            id={headingId}
            className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight mt-4 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan leading-none"
          >
            ₹<AnimatedCounter value={100000} />+ POOL
          </h2>
          <p className="editorial-p max-w-[720px] mx-auto text-gray-300">
            Push your lines of code to the absolute limit. Win direct cash incentives, developer swags, API credits, and claim the Prajwalan Grand Trophy.
          </p>
        </div>

        {/* Dynamic Podium card layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 lg:gap-16 xl:gap-20 items-start lg:max-w-7xl mx-auto mb-20 md:mb-24">
          {prizes.map((prize, idx) => {
            const isWinner = prize.featured;
            return (
              <motion.div
                key={prize.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`col-span-1 transition-all duration-500 ${prize.scaleClass} ${isWinner ? "order-1 md:order-2" : idx === 0 ? "order-2 md:order-1" : "order-3"
                  }`}
              >
                <TiltCard
                  glowColor={prize.glow}
                  className={`glass-card p-6 md:p-8 border ${prize.borderColor} relative overflow-hidden bg-gradient-to-t ${prize.color} rounded-[16px] transition-all duration-300 ${prize.hoverClass} ${isWinner ? "shadow-[0_0_60px_rgba(0,243,255,0.25)] ring-1 ring-accent-cyan/30 min-h-[300px]" : ""
                    }`}
                >
                  {/* Neon border strip on winner */}
                  {isWinner && (
                    <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple shadow-[0_0_15px_rgba(0,243,255,0.9)] rounded-t-[16px]" />
                  )}

                  {/* Inside card layout grid */}
                  <div className="text-center relative z-10 flex flex-col items-center justify-start gap-6 w-full">

                    {/* Place Label & Icon grouped together */}
                    <div className="flex flex-col items-center gap-3">
                      <span aria-hidden="true" className="text-[10px] font-mono tracking-widest text-gray-500 uppercase block">
                        {prize.place}
                      </span>

                      {/* Icon */}
                      <div className={`p-4 rounded-2xl bg-white/5 border border-white/10 w-fit mx-auto ${prize.textColor} shadow-inner`}>
                        {isWinner ? <Trophy className="w-14 h-14 stroke-[1.2]" /> : <Award className="w-12 h-12 stroke-[1.2]" />}
                      </div>
                    </div>

                    <h3 className="text-2xl font-extrabold text-white leading-none">
                      <span className="sr-only">{prize.place} — </span>
                      {prize.title}
                    </h3>

                    {/* Middle amount */}
                    <div
                      className={`text-4xl md:text-5xl font-mono font-extrabold ${prize.textColor} flex items-center justify-center`}
                      style={{ textShadow: "0 0 12px currentColor" }}
                    >
                      <span>₹</span>
                      <AnimatedCounter value={prize.amount} />
                    </div>

                    {/* Divider */}
                    <div className="w-full h-[1px] bg-white/5" />

                    {/* Perks list */}
                    {/* Fix #2: key is now the perk string — stable, unique within each card */}
                    {/* Fix #9: aria-label identifies which prize's perks this list belongs to */}
                    <ul aria-label={`${prize.title} perks`} className="w-full text-left space-y-3 px-6">
                      {prize.perks.map((perk) => (
                        <li key={perk} className="flex items-center gap-3 text-xs text-gray-400">
                          <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${prize.bulletClass}`} />
                          {perk}
                        </li>
                      ))}
                    </ul>

                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Special category awards */}
        {/* Fix #4: removed mt-20 — pt-24 from the border-t is the sole vertical separator */}
        <div className="lg:max-w-7xl mx-auto border-t border-white/5 pt-20 md:pt-24">
          <h4 className="text-center text-xs font-mono tracking-widest text-accent-purple uppercase mb-16">// TRACK BOUNTIES</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 xl:gap-12">
            {tracks.map((track, idx) => (
              <motion.div
                key={track.name}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="glass-card p-6 rounded-[16px] border border-white/5 hover:border-accent-pink/30 hover:shadow-[0_4px_20px_rgba(255,0,127,0.05)] text-center flex flex-col justify-between min-h-[160px] h-auto gap-4 transition-all duration-300"
              >
                {/* Fix #5: removed animate-pulse — decorative icon, not a loading indicator */}
                <div className="flex justify-center text-accent-pink mb-2">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="text-sm font-bold text-gray-200 mb-1 leading-snug">{track.name}</h5>
                  <span className="text-[10px] font-mono text-gray-500 tracking-wider uppercase">{track.bounty}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

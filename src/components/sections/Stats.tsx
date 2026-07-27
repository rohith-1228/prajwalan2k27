"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";
import { Terminal, GraduationCap, Users2, Layers } from "lucide-react";

// Local counter component
function StatCounter({ value, suffix = "", duration = 2 }: { value: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!isInView) return;
    // Guard: do not start a second interval if one is already running
    if (timerRef.current) return;

    let start = 0;
    const end = value;
    const totalSteps = 60;
    const stepTime = (duration * 1000) / totalSteps;

    timerRef.current = setInterval(() => {
      start += Math.ceil(end / totalSteps);
      if (start >= end) {
        setCount(end);
        clearInterval(timerRef.current!);
        timerRef.current = null;
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-mono font-extrabold tracking-tight">
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function Stats() {
  const statistics = [
    {
      icon: <Users2 className="w-6 h-6 text-accent-cyan" />,
      label: "Registrants Engaged",
      value: 3000,
      suffix: "+",
      description: "Ambitious developers from across the country since inception.",
      glow: "shadow-[0_0_20px_rgba(0,243,255,0.05)]"
    },
    {
      icon: <Layers className="w-6 h-6 text-accent-blue" />,
      label: "Teams Formed",
      value: 850,
      suffix: "+",
      description: "Diverse software and hardware teams collaborating on solutions.",
      glow: "shadow-[0_0_20px_rgba(0,114,255,0.05)]"
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-accent-purple" />,
      label: "Engineering Colleges",
      value: 120,
      suffix: "+",
      description: "Academic institutions submitting code models.",
      glow: "shadow-[0_0_20px_rgba(157,78,221,0.05)]"
    },
    {
      icon: <Terminal className="w-6 h-6 text-accent-pink" />,
      label: "Lines of Code Deployed",
      value: 120000,
      suffix: "+",
      description: "GitHub commits pushed during offline hacking sprints.",
      glow: "shadow-[0_0_20px_rgba(255,0,127,0.05)]"
    }
  ];

  return (
    <section className="relative section-spacing px-4 md:px-8 bg-[#040817]/40 border-y border-white/5 overflow-hidden">
      <div className="absolute inset-0 cyber-grid opacity-5 pointer-events-none" />

      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase block">// HISTORICAL FOOTPRINT</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-6 text-center leading-tight">
            PRAJWALAN IN NUMBERS
          </h2>
          <p className="editorial-p text-gray-400 max-w-[720px] mx-auto text-center">
            A track record of software execution, inter-collegiate collaboration, and massive code deployment.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 xl:gap-12">
          {statistics.map((stat) => (
            <div
              key={stat.label}
              className={`p-8 rounded-[16px] glass-card border border-white/[0.04] flex flex-col justify-between items-center text-center relative group overflow-hidden ${stat.glow}`}
            >
              {/* Top icon indicator */}
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl mb-4 group-hover:border-accent-cyan/20 transition-colors duration-300">
                {stat.icon}
              </div>

              {/* Number and description */}
              <div className="mb-2">
                <div className="text-4xl md:text-5xl font-black text-white mb-2">
                  <StatCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <h4 className="text-sm font-semibold tracking-wide text-gray-300 group-hover:text-accent-cyan transition-colors">
                  {stat.label}
                </h4>
              </div>

              <p className="text-xs text-gray-500 max-w-[200px] leading-relaxed">
                {stat.description}
              </p>

              {/* Cyber outline decoration */}
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/10" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/10" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

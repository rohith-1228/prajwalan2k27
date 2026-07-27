"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Terminal, Cpu, Timer, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

interface HeroProps {
  onRegisterClick?: () => void;
}

export default function Hero({ onRegisterClick }: HeroProps) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isMounted, setIsMounted] = useState(false);

  // Set Target Date: Feb 19, 2027 at 09:00:00 AM IST
  const targetDate = new Date("2027-02-19T09:00:00+05:30").getTime();

  useEffect(() => {
    setIsMounted(true);
    const updateCountdown = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleExploreClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const targetElement = document.getElementById("themes");
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  // Stagger configurations for text reveal
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 100, damping: 15 },
    },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex flex-col items-center justify-center px-4 md:px-12 section-spacing-large overflow-x-hidden"
    >
      {/* Visual cyber mesh and lights */}
      <div className="absolute inset-0 cyber-grid z-0" />

      {/* Neon glowing radial light beams */}
      <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[80vw] h-[30vh] bg-gradient-to-b from-accent-cyan/10 to-transparent blur-[120px] rounded-full pointer-events-none" />

      {/* Floating 3D Code Snippets & Circuit Lines (Parallax Simulation) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden hidden md:block">
        {/* Floating snippet 1 */}
        <motion.div
          animate={{ y: [0, -15, 0], rotate: [2, -2, 2] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[22%] left-[3%] glass-panel px-3 py-1.5 rounded-lg border border-white/5 font-mono text-[8px] text-accent-cyan/25 select-none opacity-25"
        >
          <span className="text-accent-pink">const</span> hackathon = &#123;
          <br />
          &nbsp;&nbsp;name: <span className="text-green-400">&quot;Prajwalan&quot;</span>,
          <br />
          &nbsp;&nbsp;year: <span className="text-yellow-400">2027</span>
          <br />
          &#125;;
        </motion.div>

        {/* Floating snippet 2 */}
        <motion.div
          animate={{ y: [0, 15, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[50%] right-[3%] glass-panel px-3 py-1.5 rounded-lg border border-white/5 font-mono text-[8px] text-accent-cyan/25 select-none opacity-25"
        >
          <span className="text-accent-blue">interface</span> Dev &#123;
          <br />
          &nbsp;&nbsp;coffee: <span className="text-purple-400">boolean</span>;
          <br />
          &nbsp;&nbsp;code: <span className="text-purple-400">string[]</span>;
          <br />
          &#125;
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">

        {/* Stagger-revealed text container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Neon Mini Badge tag */}
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-[18px] py-1.5 rounded-full bg-[#050816] border border-accent-cyan/20 hover:border-accent-cyan/50 text-accent-cyan font-mono text-[10px] font-bold tracking-widest uppercase mb-12 transition-colors select-none"
          >
            <Terminal className="w-3.5 h-3.5 text-accent-cyan animate-pulse" />
            <span>National Level Hackathon</span>
          </motion.div>

          {/* Main Title Heading (Spacious & Bold) */}
          <motion.h1
            variants={itemVariants}
            className="text-glow-cyan text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-none text-white uppercase select-text"
          >
            PRAJWALAN<span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple font-mono">
              2K27
            </span>
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="w-24 h-[3px] bg-gradient-to-r from-accent-cyan to-accent-blue rounded-full my-10"
          />

          {/* Clean Subtitle Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-[22px] text-gray-300 max-w-[650px] mx-auto mb-16 leading-[1.9]"
          >
            Join India&apos;s ultimate code battleground at SRKR Engineering College.
            Unleash your creativity, collaborate with expert minds, and build high-impact solutions.
          </motion.p>

          {/* Register & Explore CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full mb-14"
          >
            <button
              onClick={onRegisterClick}
              suppressHydrationWarning
              className="w-full sm:w-auto h-16 relative group flex items-center justify-center gap-2 px-14 rounded-[16px] text-base font-bold text-primary-dark overflow-hidden transition-all duration-300 active:scale-95 shadow-[0_0_20px_rgba(0,243,255,0.24)] hover:shadow-[0_0_30px_rgba(0,243,255,0.38)] hover:-translate-y-0.5 hover:scale-[1.03]"
            >
              {/* Gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan to-accent-blue group-hover:opacity-95 transition-opacity duration-300 shadow-[0_15px_35px_rgba(0,243,255,.22)] hover:scale-[1.03]" />
              <span className="relative flex items-center gap-1.5 z-10 uppercase tracking-wider">
                Register Now <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>

            <button
              onClick={handleExploreClick}
              suppressHydrationWarning
              className="w-full sm:w-auto h-16 relative group flex items-center justify-center gap-2 px-14 rounded-[16px] text-base font-bold text-gray-100 bg-[#0b1120]/30 backdrop-blur-md border border-accent-cyan/20 hover:border-accent-cyan/60 hover:bg-[#0b1120]/50 transition-all duration-300 active:scale-95 hover:-translate-y-0.5 hover:scale-[1.03]"
            >
              <span className="relative flex items-center gap-1.5 z-10 uppercase tracking-wider">
                Explore Themes <ChevronRight className="w-4 h-4 text-accent-cyan/80 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </button>
          </motion.div>

          {/* Begins In Label */}
          <motion.div
            variants={itemVariants}
            className="mt-2 flex items-center justify-center gap-2 tracking-widest text-accent-cyan/60 uppercase mb-8"
          >
            <Timer className="w-4 h-4 animate-pulse text-accent-cyan/80" />
          </motion.div>

          {/* Live Countdown Timer Grid */}
          <motion.div
            variants={itemVariants}
            className="glass-panel mx-auto w-full max-w-[480px] px-6 sm:px-16 py-6 rounded-[16px] backdrop-blur-xl border border-white/5 shadow-[0_12px_35px_rgba(0,0,0,0.35)] hover:border-accent-cyan/20 hover:shadow-[0_14px_45px_rgba(0,243,255,0.12)] relative overflow-hidden transition-all duration-300"
          >
            {/* Subtle neon glowing border */}
            <div className="absolute inset-0 border border-accent-cyan/[0.02] rounded-[16px] pointer-events-none" />

            {isMounted && (
              <div className="grid grid-cols-4 place-items-center gap-4 sm:gap-8">
                {/* Days */}
                <div className="w-16 sm:w-20 flex flex-col items-center">
                  <span className="text-4xl md:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                    {timeLeft.days.toString().padStart(2, "0")}
                  </span>
                  <span className="mt-1 text-[10px] font-mono tracking-[0.2em] uppercase">Days</span>
                </div>
                {/* Hours */}
                <div className="w-16 sm:w-20 flex flex-col items-center">
                  <span className="text-4xl md:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                    {timeLeft.hours.toString().padStart(2, "0")}
                  </span>
                  <span className="mt-1 text-[10px] font-mono tracking-[0.2em] uppercase">Hours</span>
                </div>
                {/* Minutes */}
                <div className="w-16 sm:w-20 flex flex-col items-center">
                  <span className="text-4xl md:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                    {timeLeft.minutes.toString().padStart(2, "0")}
                  </span>
                  <span className="mt-1 text-[10px] font-mono tracking-[0.2em] uppercase">Mins</span>
                </div>
                {/* Seconds */}
                <div className="w-16 sm:w-20 flex flex-col items-center">
                  <span className="text-4xl md:text-5xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-400">
                    {timeLeft.seconds.toString().padStart(2, "0")}
                  </span>
                  <span className="mt-1 text-[10px] font-mono tracking-[0.2em] uppercase">Secs</span>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>

      {/* Down Scroll Indicator */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-1.5 select-none z-10 pointer-events-none opacity-40">
        <span className="text-[8px] font-mono tracking-widest text-gray-600 uppercase">Scroll to Discover</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="w-1 h-1 bg-accent-cyan rounded-full shadow-[0_0_4px_rgba(0,243,255,0.8)]"
        />
      </div>
    </section>
  );
}

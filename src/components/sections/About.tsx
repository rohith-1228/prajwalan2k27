"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Cpu, Code2, Users2 } from "lucide-react";
import TiltCard from "../TiltCard";

export default function About() {
  return (
    <section
      id="about" className="relative overflow-hidden section-spacing bg-[#060a1b]/40">
      {/* Dynamic ambient blurs */}
      <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] rounded-full aurora-blur-2 opacity-35 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] w-[45vw] h-[45vw] rounded-full aurora-blur-1 opacity-30 pointer-events-none" />

      {/* Spaced Container Width */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-28 items-center pt-8">

          {/* Left Column: Title & Editorial copy */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="max-w-[580px]">
              <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase">// INCEPTION & LEGACY</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-8">
                ABOUT THE
                <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan">
                  PRAJWALAN SPRINT
                </span>
              </h2>
              <div className="space-y-6 text-gray-300">
                <p className="editorial-p leading-loose">
                  Prajwalan is the signature national-level hackathon organized by ACE, Department of Computer Science & Engineering, SRKR Engineering College.
                </p>
                <p className="editorial-p text-gray-400">
                  We assemble the country&apos;s next generation of builders to prototype technical breakthroughs in a high-octane 24-hour sandbox.
                  Whether you build AI agents, Web3 protocols, or embedded IoT systems, Prajwalan provides the floor to scale your code.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Asymmetric Cards Layout */}
          <div className="lg:col-span-7 flex flex-col gap-8">

            {/* Primary Large Highlight Card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <TiltCard
                glowColor="rgba(0, 243, 255, 0.18)"
                className="glass-card p-8 sm:p-12 border border-white/5 relative overflow-hidden group flex flex-col justify-between rounded-[16px]"
              >
                {/* Tech drawing details overlay */}
                <div className="absolute inset-0 opacity-10 cyber-grid" />
                <div className="absolute bottom-32 right-6 w-32 h-32 opacity-15 border border-dashed border-gray-600 rounded-full flex items-center justify-center font-mono text-[9px] text-gray-500 z-0 select-none">
                  // CSE_SRKREC_NODE
                </div>

                <div className="relative z-10 mb-10">
                  <div className="p-3 bg-white/5 border border-white/10 rounded-2xl w-fit mb-6 text-accent-cyan">
                    <Cpu className="w-8 h-8 stroke-[1.5]" />
                  </div>
                  <h3 className="text-3xl font-extrabold text-white mb-4 group-hover:text-accent-cyan transition-colors">
                    Fueling Indian Technical Talents
                  </h3>
                  <p className="text-gray-400 text-base leading-relaxed max-w-xl">
                    Established by the Department of Computer Science & Engineering and run by the student body ACE (Association of Computer Engineers), Prajwalan has served as the premier technical playground at SRKR Engineering College for years, attracting hackers nationally to pitch functional builds.
                  </p>
                </div>

                {/* Symmetrical mini-timeline checklist to fill space and tell a story */}
                <div className="relative z-10 border-t border-white/5 pt-10 grid grid-cols-1 sm:grid-cols-3 gap-10 text-left">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-accent-cyan block">// INCEPTION</span>
                    <h5 className="text-xs font-bold text-white">2020 Edition</h5>
                    <p className="text-[10px] text-gray-500 leading-snug">First local CSE cohort sprint.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-accent-blue block">// SCALING</span>
                    <h5 className="text-xs font-bold text-white">2023 Launch</h5>
                    <p className="text-[10px] text-gray-500 leading-snug">National rollout with cloud API platform partners.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono text-accent-purple block">// CONVERGENCE</span>
                    <h5 className="text-xs font-bold text-white">2027 Chapter</h5>
                    <p className="text-[10px] text-gray-500 leading-snug">Autonomous agent frameworks and bento grid setups.</p>
                  </div>
                </div>

              </TiltCard>
            </motion.div>

            {/* Secondary Supporting Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

              {/* Supporting Card 1 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <TiltCard
                  glowColor="rgba(157, 78, 221, 0.12)"
                  className="glass-card p-6 sm:p-8 border border-white/5 h-full flex flex-col justify-start gap-4 group rounded-[16px]"
                >
                  <div className="mb-4">
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl w-fit mb-4 text-accent-purple">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <h4 className="text-xl font-bold text-white group-hover:text-accent-purple transition-colors">
                      24-Hour Code Sprint
                    </h4>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    An intense overnight coding battle. Boot repositories, interface APIs, and build functional software prototypes under the clock.
                  </p>
                </TiltCard>
              </motion.div>

              {/* Supporting Card 2 */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <TiltCard
                  glowColor="rgba(255, 0, 127, 0.12)"
                  className="glass-card p-6 sm:p-8 border border-white/5 h-full flex flex-col justify-start gap-4 group rounded-[16px]"
                >
                  <div className="mb-4">
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl w-fit mb-4 text-accent-pink">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <h4 className="text-xl font-bold text-white group-hover:text-accent-pink transition-colors">
                      Elite Mentorship
                    </h4>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    Acquire technical audit reports and backend architecture guidance directly from corporate developers on the hacking floor.
                  </p>
                </TiltCard>
              </motion.div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

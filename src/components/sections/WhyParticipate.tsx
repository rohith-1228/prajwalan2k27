"use client";

import { motion } from "framer-motion";
import { Trophy, Compass, GitMerge, Award, Milestone, Sparkles, Network } from "lucide-react";
import TiltCard from "../TiltCard";

export default function WhyParticipate() {
  return (
    <section id="why-participate" className="relative section-spacing bg-transparent scroll-mt-28">
      {/* Background decor elements */}
      <div className="absolute top-[20%] right-[-10%] w-[35vw] h-[35vw] rounded-full aurora-blur-3 opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-10%] w-[35vw] h-[35vw] rounded-full aurora-blur-1 opacity-20 pointer-events-none" />

      {/* Expanded Container Width */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 flex flex-col items-center">
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase block">// PERKS & REWARDS</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-6 text-center leading-tight">
            WHY CODESPRINT IN
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan">
              PRAJWALAN 2K27?
            </span>
          </h2>
          <p className="editorial-p text-gray-400 max-w-[720px] mx-auto text-center">
            Beyond the intense 24-hour sprint, we supply the ultimate engineering environment to build career placement leads, obtain high-profile mentorship, and claim massive bounties.
          </p>
        </div>

        {/* Bento Grid: 3-column asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">

          {/* 1. Cash Prizes - Row 1, Span 2 (Large Highlight) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <TiltCard
              glowColor="rgba(0, 243, 255, 0.15)"
              className="glass-card h-full p-6 sm:p-8 border border-white/[0.04] relative overflow-hidden group flex flex-col justify-between rounded-[16px]"
            >
              {/* Technical background details */}
              <div className="absolute inset-0 opacity-10 cyber-grid" />
              <div className="absolute right-10 top-10 w-40 h-40 opacity-10 border-2 border-dashed border-accent-cyan rounded-full flex items-center justify-center font-mono text-[9px] text-accent-cyan animate-spin" style={{ animationDuration: "30s" }}>
                <span>// ₹100,000 BOUNTY</span>
              </div>

              <div className="relative z-10 mb-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-accent-cyan group-hover:border-accent-cyan/20 transition-all">
                    <Trophy className="w-10 h-10 stroke-[1.5]" />
                  </div>
                  <span className="text-xs font-mono font-bold tracking-widest text-accent-cyan bg-accent-cyan/10 border border-accent-cyan/20 px-4 py-1 rounded-full">
                    ₹1,00,000+ POOL
                  </span>
                </div>
                <h3 className="text-3xl font-black text-white mb-4 group-hover:text-accent-cyan transition-colors">
                  Grand Cash Prizes
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
                  Compete for massive monetary bounties distributed across top standing teams, runner ups, and specialized track submissions. Claim the bragging rights of winning SRKREC&apos;s flagship hackathon.
                </p>
              </div>
              <div className="text-[10px] font-mono text-gray-500 uppercase relative z-10">
                // SEGMENT_01: PRIZES_GRID_CORE
              </div>
            </TiltCard>
          </motion.div>

          {/* 2. Internship Leads - Row 1, Span 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-1"
          >
            <TiltCard
              glowColor="rgba(0, 114, 255, 0.12)"
              className="glass-card h-full p-6 sm:p-8 border border-white/[0.04] relative overflow-hidden group flex flex-col justify-between rounded-[16px]"
            >
              <div className="mb-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-accent-blue w-fit mb-6">
                  <Compass className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-accent-blue transition-colors">
                  Placement Leads
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Win direct technical screening invitations, placement preparation access, and paid internship leads with our partnering corporate tech sponsors.
                </p>
              </div>

              {/* Technical schematic lines */}
              <div className="h-10 w-full border-t border-dashed border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
                <span>INCUBATE_NODE</span>
                <span>[ OK ]</span>
              </div>
            </TiltCard>
          </motion.div>

          {/* 3. Elite Networking - Row 2, Span 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-1"
          >
            <TiltCard
              glowColor="rgba(157, 78, 221, 0.12)"
              className="glass-card h-full p-6 sm:p-8 border border-white/[0.04] relative overflow-hidden group flex flex-col justify-between rounded-[16px]"
            >
              <div className="mb-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-accent-purple w-fit mb-6">
                  <Network className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-accent-purple transition-colors">
                  Networking
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Form relationships with brilliant student developers, alumni founders, and design leads. Bootstrap your technical community from within SRKR blocks.
                </p>
              </div>
              <div className="h-10 w-full border-t border-dashed border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
                <span>PEERS_CONNECT</span>
                <span>GDG_SUPPORT</span>
              </div>
            </TiltCard>
          </motion.div>

          {/* 4. Mentorship - Row 2, Span 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-1"
          >
            <TiltCard
              glowColor="rgba(255, 0, 127, 0.12)"
              className="glass-card h-full p-6 sm:p-8 border border-white/[0.04] relative overflow-hidden group flex flex-col justify-between rounded-[16px]"
            >
              <div className="mb-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-accent-pink w-fit mb-6">
                  <GitMerge className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-accent-pink transition-colors">
                  1:1 Mentoring
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Receive critical feedback, server scaling inputs, and deployment tips directly from corporate staff engineers circulating the hacking floor.
                </p>
              </div>
              <div className="h-10 w-full border-t border-dashed border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
                <span>REVIEW_INTERVAL</span>
                <span>02:00_AM</span>
              </div>
            </TiltCard>
          </motion.div>

          {/* 5. Industry Exposure - Row 2, Span 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-1"
          >
            <TiltCard
              glowColor="rgba(0, 243, 255, 0.12)"
              className="glass-card h-full p-6 sm:p-8 border border-white/[0.04] relative overflow-hidden group flex flex-col justify-between rounded-[16px]"
            >
              <div className="mb-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-accent-cyan w-fit mb-6">
                  <Milestone className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-accent-cyan transition-colors">
                  Exposure
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Pitch your architectural projects to corporate venture leads, startup engineers, and academic coordinators during the stage-evaluations.
                </p>
              </div>
              <div className="h-10 w-full border-t border-dashed border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
                <span>PITCH_PIPELINE</span>
                <span>STAGE_MAIN</span>
              </div>
            </TiltCard>
          </motion.div>

          {/* 6. Official Credentials - Row 3, Span 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-1"
          >
            <TiltCard
              glowColor="rgba(0, 114, 255, 0.12)"
              className="glass-card h-full p-6 sm:p-8 border border-white/[0.04] relative overflow-hidden group flex flex-col justify-between rounded-[16px]"
            >
              <div className="mb-6">
                <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-accent-blue w-fit mb-6">
                  <Award className="w-8 h-8 stroke-[1.5]" />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-3 group-hover:text-accent-blue transition-colors">
                  Credentials
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Acquire verified certificates of merit or participation officially endorsed by the CSE Department and ACE, boosting your professional resume.
                </p>
              </div>
              <div className="h-10 w-full border-t border-dashed border-white/5 flex items-center justify-between font-mono text-[9px] text-gray-600">
                <span>VERIFIED_HASH</span>
                <span>[ SIGNED ]</span>
              </div>
            </TiltCard>
          </motion.div>

          {/* 7. Swags & Collectibles - Row 3, Span 2 (Large Highlight) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2"
          >
            <TiltCard
              glowColor="rgba(157, 78, 221, 0.15)"
              className="glass-card h-full p-6 sm:p-8 border border-white/[0.04] relative overflow-hidden group flex flex-col justify-between rounded-[16px]"
            >
              <div className="absolute inset-0 opacity-10 cyber-grid" />
              <div className="absolute right-10 bottom-10 w-36 h-28 opacity-10 border border-dashed border-accent-purple rounded-xl flex items-center justify-center font-mono text-[9px] text-accent-purple">
                <span>HOODIES_STICKS_MERCH</span>
              </div>

              <div className="relative z-10 mb-6">
                <div className="flex justify-between items-center mb-6">
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-accent-purple group-hover:border-accent-purple/20 transition-all">
                    <Sparkles className="w-10 h-10 stroke-[1.5]" />
                  </div>
                  <span className="text-xs font-mono font-bold tracking-widest text-accent-purple bg-accent-purple/10 border border-accent-purple/20 px-4 py-1 rounded-full">
                    COLLECTIBLES
                  </span>
                </div>
                <h3 className="text-3xl font-black text-white mb-4 group-hover:text-accent-purple transition-colors">
                  Exclusive Developer Swags
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xl">
                  Take home custom-designed Prajwalan 2K27 hacker hoodies, developer stickers, device decals, high-quality note logs, and specialized cyber credentials.
                </p>
              </div>
              <div className="text-[10px] font-mono text-gray-500 uppercase relative z-10">
                // SEGMENT_03: SWAGS_PACK_OUT
              </div>
            </TiltCard>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

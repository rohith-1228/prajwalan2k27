"use client";

import { motion } from "framer-motion";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/SocialIcons";
import { Users } from "lucide-react";
import TiltCard from "../TiltCard";

export default function JudgesMentors() {
  const people = [
    {
      name: "Dr. BH. V. S. R. K. Raju",
      role: "Head of Department, CSE",
      company: "SRKR Engineering College",
      bio: "Decades of academic expertise in distributed systems, network architectures, and machine learning models.",
      type: "Jury",
      glow: "rgba(0, 243, 255, 0.15)",
      imageText: "R",
      linkedin: null,
      github: null,
      twitter: null,
    },
    {
      name: "Aditya Vardhan",
      role: "Senior Staff Engineer",
      company: "Google Cloud",
      bio: "SRKREC CSE Alumnus. Cloud scaler, Kubernetes contributor, and veteran evaluator of technical hackathons.",
      type: "Mentor",
      glow: "rgba(0, 114, 255, 0.15)",
      imageText: "AV",
      linkedin: null,
      github: null,
      twitter: null,
    },
    {
      name: "Niharika Sen",
      role: "Principal Product Designer",
      company: "Stripe",
      bio: "Specializes in developer-centric user experiences, fintech ledger flows, and interactive dashboard systems.",
      type: "Jury",
      glow: "rgba(157, 78, 221, 0.15)",
      imageText: "NS",
      linkedin: null,
      github: null,
      twitter: null,
    },
    {
      name: "Rohan Kulkarni",
      role: "VP of Security Infrastructure",
      company: "SecOps Solutions",
      bio: "Advises enterprise firms on zero-trust architectures, database penetration reviews, and secure code audits.",
      type: "Mentor",
      glow: "rgba(255, 0, 127, 0.15)",
      imageText: "RK",
      linkedin: null,
      github: null,
      twitter: null,
    },
  ];

  return (
    <section id="judges-mentors" className="relative section-spacing bg-transparent overflow-hidden">
      {/* Background radial spotlights */}
      <div className="absolute top-[20%] left-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-3 opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-2 opacity-20 pointer-events-none" />

      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 flex flex-col items-center">
          <div className="flex justify-center text-accent-cyan mb-4">
            <Users className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase block">// EXPERTS GRID</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-6 text-center leading-tight">
            EVALUATORS &
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan">
              TECHNICAL MENTORS
            </span>
          </h2>
          <p className="editorial-p text-gray-400 max-w-[720px] mx-auto text-center">
            Get critiques, ideas refinement, and code reviews from industry leaders, startup founders, and CSE professors.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 xl:gap-12">
          {people.map((person, idx) => (
            <motion.div
              key={person.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="col-span-1"
            >
              <TiltCard
                glowColor={person.glow}
                className="glass-card p-8 border border-white/[0.04] relative overflow-hidden group flex flex-col justify-between h-[410px] rounded-[16px]"
              >
                <div>
                  {/* Photo Placeholder Graphic with Initial initials */}
                  <div className="relative w-full h-44 rounded-xl overflow-hidden bg-[#070c1e] border border-white/5 flex items-center justify-center mb-6 group-hover:border-accent-cyan/20 transition-colors duration-300">
                    <span className="text-4xl font-extrabold text-gray-700 select-none group-hover:text-accent-cyan/40 transition-colors duration-300">
                      {person.imageText}
                    </span>
                    
                    {/* Floating badge for Judge/Mentor */}
                    <span className={`absolute top-3 right-3 text-[9px] font-mono font-bold tracking-wider px-2.5 py-0.5 rounded-full border ${
                      person.type === "Jury" 
                        ? "text-accent-cyan border-accent-cyan/20 bg-accent-cyan/5" 
                        : "text-accent-purple border-accent-purple/20 bg-accent-purple/5"
                    }`}>
                      {person.type}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white leading-tight mb-1 group-hover:text-accent-cyan transition-colors">
                    {person.name}
                  </h3>
                  <div className="text-xs text-gray-300 font-medium">
                    {person.role}
                  </div>
                  <div className="text-[10px] text-gray-500 font-mono tracking-wide mt-0.5 uppercase">
                    {person.company}
                  </div>
                </div>

                {/* Sliding bio overlay or bottom info */}
                <div className="mt-4 pt-4 border-t border-white/5 flex flex-col gap-3 justify-end">
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-3">
                    {person.bio}
                  </p>
                  
                  {/* Social links bar — only rendered when a real URL is provided */}
                  {(person.linkedin || person.github || person.twitter) && (
                    <div className="flex items-center gap-3">
                      {person.linkedin && (
                        <a href={person.linkedin} target="_blank" rel="noreferrer" aria-label={`${person.name} on LinkedIn`} className="text-gray-500 hover:text-accent-cyan transition-colors">
                          <LinkedinIcon className="w-4 h-4" />
                        </a>
                      )}
                      {person.github && (
                        <a href={person.github} target="_blank" rel="noreferrer" aria-label={`${person.name} on GitHub`} className="text-gray-500 hover:text-accent-cyan transition-colors">
                          <GithubIcon className="w-4 h-4" />
                        </a>
                      )}
                      {person.twitter && (
                        <a href={person.twitter} target="_blank" rel="noreferrer" aria-label={`${person.name} on Twitter`} className="text-gray-500 hover:text-accent-cyan transition-colors">
                          <TwitterIcon className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

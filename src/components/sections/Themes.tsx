"use client";

import { motion } from "framer-motion";
import { BrainCircuit, ShieldAlert, Cpu, HeartPulse, GraduationCap, Leaf, Coins, Link2, Orbit } from "lucide-react";
import TiltCard from "../TiltCard";

const titleHoverClass: Record<string, string> = {
  "text-accent-cyan": "group-hover:text-accent-cyan",
  "text-accent-blue": "group-hover:text-accent-blue",
  "text-accent-purple": "group-hover:text-accent-purple",
  "text-accent-pink": "group-hover:text-accent-pink",
};

export default function Themes() {
  const themes = [
    {
      id: "ai",
      icon: <BrainCircuit className="w-7 h-7" />,
      title: "Artificial Intelligence & Agents",
      description: "Build adaptive LLM systems, cognitive developer chains, deep prediction neural models, and visual generation runtimes that challenge human limits.",
      code: "import { OpenAI, LangChain } from 'agents/core';\nconst agent = new LangChain.Agent({ model: 'gpt-5' });\nawait agent.solve(problem);",
      glow: "rgba(0, 243, 255, 0.18)",
      badge: "FEATURED TRACK",
      span: "md:col-span-2 lg:col-span-2",
      innerClass: "p-6 md:p-8 flex flex-col justify-between h-full gap-6 min-w-0",
      textColor: "text-accent-cyan",
      badgeClass: "text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20",
      hoverClass: "hover:border-accent-cyan/30 hover:shadow-[0_10px_40px_rgba(0,243,255,0.06)]",
      iconBorderClass: "group-hover:border-accent-cyan/30",
      pulseClass: "bg-accent-cyan/40",
      iconContainerSize: "w-14 h-14"
    },
    {
      id: "cyber",
      icon: <ShieldAlert className="w-6 h-6" />,
      title: "Cybersecurity & Privacy",
      description: "Engineer penetration blueprints, cryptographic ledger encryptions, and sovereign authentication gateways.",
      code: "const cipher = crypto.hash(salt, key);",
      glow: "rgba(255, 0, 127, 0.12)",
      badge: "SECURITY",
      span: "col-span-1",
      innerClass: "p-6 md:p-8 flex flex-col justify-between h-full gap-6 min-w-0",
      textColor: "text-accent-pink",
      badgeClass: "text-accent-pink bg-accent-pink/10 border-accent-pink/20",
      hoverClass: "hover:border-accent-pink/30 hover:shadow-[0_10px_40px_rgba(255,0,127,0.06)]",
      iconBorderClass: "group-hover:border-accent-pink/30",
      pulseClass: "bg-accent-pink/40",
      iconContainerSize: "w-12 h-12"
    },
    {
      id: "web3",
      icon: <Link2 className="w-6 h-6" />,
      title: "Blockchain & Web3",
      description: "Develop secure smart contracts, decentralized transaction protocols, zero-knowledge proofs, and sovereign token systems.",
      code: "contract.methods.mint().send();",
      glow: "rgba(157, 78, 221, 0.12)",
      badge: "WEB3",
      span: "col-span-1",
      innerClass: "p-6 md:p-8 flex flex-col justify-between h-full gap-6 min-w-0",
      textColor: "text-accent-purple",
      badgeClass: "text-accent-purple bg-accent-purple/10 border-accent-purple/20",
      hoverClass: "hover:border-accent-purple/30 hover:shadow-[0_10px_40px_rgba(157,78,221,0.06)]",
      iconBorderClass: "group-hover:border-accent-purple/30",
      pulseClass: "bg-accent-purple/40",
      iconContainerSize: "w-12 h-12"
    },
    {
      id: "health",
      icon: <HeartPulse className="w-6 h-6" />,
      title: "Healthcare Tech",
      description: "Design automated diagnostics scanners, real-time vital telemetry trackers, and computer vision clinical assistants.",
      code: "telemetry.on('ecg', (data) => check(data));",
      glow: "rgba(0, 243, 255, 0.12)",
      badge: "BIOMEDICAL",
      span: "col-span-1",
      innerClass: "p-6 md:p-8 flex flex-col justify-between h-full gap-6 min-w-0",
      textColor: "text-accent-cyan",
      badgeClass: "text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20",
      hoverClass: "hover:border-accent-cyan/30 hover:shadow-[0_10px_40px_rgba(0,243,255,0.06)]",
      iconBorderClass: "group-hover:border-accent-cyan/30",
      pulseClass: "bg-accent-cyan/40",
      iconContainerSize: "w-12 h-12"
    },
    {
      id: "edu",
      icon: <GraduationCap className="w-6 h-6" />,
      title: "Education Technology",
      description: "Build immersive learning spaces, gamified logic classrooms, accessibility aids, and adaptive student models.",
      code: "tutor.teach(student.gaps);",
      glow: "rgba(0, 114, 255, 0.12)",
      badge: "EDTECH",
      span: "col-span-1",
      innerClass: "p-6 md:p-8 flex flex-col justify-between h-full gap-6 min-w-0",
      textColor: "text-accent-blue",
      badgeClass: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
      hoverClass: "hover:border-accent-blue/30 hover:shadow-[0_10px_40px_rgba(0,114,255,0.06)]",
      iconBorderClass: "group-hover:border-accent-blue/30",
      pulseClass: "bg-accent-blue/40",
      iconContainerSize: "w-12 h-12"
    },
    {
      id: "climate",
      icon: <Leaf className="w-6 h-6" />,
      title: "Climate & Green Tech",
      description: "Implement carbon ledger monitors, smart green routing models, and decentralized grid monitoring nodes.",
      code: "offset = grid.offset(solar.input);",
      glow: "rgba(157, 78, 221, 0.12)",
      badge: "ECOTECH",
      span: "col-span-1",
      innerClass: "p-6 md:p-8 flex flex-col justify-between h-full gap-6 min-w-0",
      textColor: "text-accent-purple",
      badgeClass: "text-accent-purple bg-accent-purple/10 border-accent-purple/20",
      hoverClass: "hover:border-accent-purple/30 hover:shadow-[0_10px_40px_rgba(157,78,221,0.06)]",
      iconBorderClass: "group-hover:border-accent-purple/30",
      pulseClass: "bg-accent-purple/40",
      iconContainerSize: "w-12 h-12"
    },
    {
      id: "fin",
      icon: <Coins className="w-6 h-6" />,
      title: "FinTech & Payments",
      description: "Design micro-lending portals, automated ledger routers, auditing dashboards, and ML fraud classification nets.",
      code: "ledger.routeTransaction(paymentObj);",
      glow: "rgba(255, 0, 127, 0.12)",
      badge: "FINTECH",
      span: "col-span-1",
      innerClass: "p-6 md:p-8 flex flex-col justify-between h-full gap-6 min-w-0",
      textColor: "text-accent-pink",
      badgeClass: "text-accent-pink bg-accent-pink/10 border-accent-pink/20",
      hoverClass: "hover:border-accent-pink/30 hover:shadow-[0_10px_40px_rgba(255,0,127,0.06)]",
      iconBorderClass: "group-hover:border-accent-pink/30",
      pulseClass: "bg-accent-pink/40",
      iconContainerSize: "w-12 h-12"
    },
    {
      id: "iot",
      icon: <Cpu className="w-6 h-6" />,
      title: "IoT & Smart Devices",
      description: "Interface sensory microcontrollers, edge analytical gateways, smart environment sensors, and smart mesh architectures.",
      code: "gpio.output(pins.relay, HIGH);",
      glow: "rgba(0, 114, 255, 0.12)",
      badge: "HARDWARE",
      span: "md:col-span-2 lg:col-span-1",
      innerClass: "p-6 md:p-8 flex flex-col justify-between h-full gap-6 min-w-0",
      textColor: "text-accent-blue",
      badgeClass: "text-accent-blue bg-accent-blue/10 border-accent-blue/20",
      hoverClass: "hover:border-accent-blue/30 hover:shadow-[0_10px_40px_rgba(0,114,255,0.06)]",
      iconBorderClass: "group-hover:border-accent-blue/30",
      pulseClass: "bg-accent-blue/40",
      iconContainerSize: "w-12 h-12"
    },
    {
      id: "open",
      icon: <Orbit className="w-7 h-7" />,
      title: "Open Innovation Sandbox",
      description: "Engineered a technical prototype that defies categories? Developing a project that transcends classification? Propose your code here.",
      code: "while (hackers.code) {\n  sandbox.compile(idea);\n  console.log('🌌 Innovation is boundless.');\n}",
      glow: "rgba(0, 243, 255, 0.18)",
      badge: "SANDBOX ANCHOR",
      span: "md:col-span-2 lg:col-span-3",
      innerClass: "p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 h-full min-w-0",
      textColor: "text-accent-cyan",
      badgeClass: "text-accent-cyan bg-accent-cyan/10 border-accent-cyan/20",
      hoverClass: "hover:border-accent-cyan/30 hover:shadow-[0_10px_40px_rgba(0,243,255,0.06)]",
      iconBorderClass: "group-hover:border-accent-cyan/30",
      pulseClass: "bg-accent-cyan/40",
      iconContainerSize: "w-14 h-14"
    }
  ];

  return (
    <section id="themes" className="relative section-spacing bg-[#040715]/60 scroll-mt-28 overflow-hidden">
      {/* Background visual components */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />
      <div className="absolute top-[10%] left-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-1 opacity-20 pointer-events-none" />

      {/* Expanded Container Width */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-20 flex flex-col items-center">
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase block">// CODING SECONDS</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-6 text-center leading-tight">
            HACKATHON
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan">
              THEMES & TRACKS
            </span>
          </h2>
          <p className="editorial-p text-gray-400 max-w-[720px] mx-auto text-center">
            Select your track, organize repositories, and target one of these core tech sectors. We accept submissions across software, hardware, and open integrations.
          </p>
        </div>

        {/* Bento Grid layout - Responsive columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">
          {themes.map((theme, idx) => {
            const isWideOpen = theme.id === "open";
            return (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`${theme.span} min-w-0`}
              >
                <TiltCard
                  glowColor={theme.glow}
                  className={`glass-card h-full border border-white/5 relative overflow-hidden group rounded-[16px] transition-all duration-300 ${theme.hoverClass}`}
                >
                  <div className={theme.innerClass}>
                    
                    {/* Left/Top Content Column */}
                    <div className={isWideOpen ? "max-w-xl" : "flex flex-col gap-3 w-full"}>
                      <div className="flex justify-between items-start mb-2">
                        <div className={`flex items-center justify-center bg-white/5 border border-white/10 rounded-2xl transition-all ${theme.iconContainerSize} ${theme.textColor} ${theme.iconBorderClass}`}>
                          {theme.icon}
                        </div>
                        <span className={`text-[10px] font-mono tracking-widest px-3 py-1 rounded-full font-bold border ${theme.badgeClass}`}>
                          {theme.badge}
                        </span>
                      </div>

                      <h3 className={`text-2xl font-extrabold text-white transition-colors ${titleHoverClass[theme.textColor]}`}>
                        {theme.title}
                      </h3>
                      <p className="text-gray-400 text-xs leading-relaxed">
                        {theme.description}
                      </p>
                    </div>

                    {/* Right/Bottom Code block column */}
                    <div
                      className={`bg-[#050817] p-4 pb-6 rounded-2xl border border-white/5 font-mono text-xs text-slate-400/30 overflow-x-auto relative select-none min-w-0 ${
                        isWideOpen ? "w-full md:w-80 flex-shrink-0" : "w-full"
                      }`}
                      style={{
                        WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
                        maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)"
                      }}
                    >
                      <div className={`absolute top-3 right-3 w-2 h-2 rounded-full animate-pulse ${theme.pulseClass}`} />
                      <pre className="block w-full overflow-x-auto whitespace-pre leading-relaxed">{theme.code}</pre>
                    </div>

                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

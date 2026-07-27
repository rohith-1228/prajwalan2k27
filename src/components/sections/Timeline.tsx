"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useInView } from "framer-motion";
import { CalendarRange, ShieldCheck, Flag, Sparkles, Terminal, MessageSquareCode, Award } from "lucide-react";

type TimelineEvent = {
  id: string;
  date: string;
  time: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  status: string;
  textColor: string;
  borderColor: string;
  hoverClass: string;
  pulseColor: string;
  badgeClass: string;
  dotColor: string;
};

function NodeBullet({
  event,
  isUpcoming,
  isEven,
  idx,
  cardNode,
  stageNode,
}: {
  event: TimelineEvent;
  isUpcoming: boolean;
  isEven: boolean;
  idx: number;
  cardNode: React.ReactNode;
  stageNode: React.ReactNode;
}) {
  const bulletRef = useRef<HTMLDivElement>(null);
  const inView = useInView(bulletRef, { once: !isUpcoming, margin: "-100px 0px" });

  return (
    <li className="relative flex flex-col md:flex-row items-stretch w-full group">
      {/* Symmetrical Node Bullet */}
      <div
        ref={bulletRef}
        className={`absolute left-[-29px] md:left-1/2 top-6 md:top-12 w-6 h-6 rounded-full bg-[#050816] border-2 z-20 flex items-center justify-center -translate-x-1/2 -translate-y-1/2 transition-colors duration-300 shadow-[0_0_8px_rgba(0,0,0,0.8)] ${event.dotColor}`}
      >
        <motion.div
          animate={
            inView
              ? { scale: isUpcoming ? 1.4 : 1.2, backgroundColor: event.pulseColor }
              : { scale: 1, backgroundColor: isUpcoming ? event.pulseColor : "#4b5563" }
          }
          transition={{
            duration: 0.6,
            ease: "easeInOut",
            repeat: isUpcoming ? Infinity : 0,
            repeatType: "mirror",
          }}
          className={`w-2.5 h-2.5 rounded-full ${isUpcoming ? "" : "bg-gray-600"}`}
          style={{
            backgroundColor: isUpcoming ? event.pulseColor : undefined,
            boxShadow: isUpcoming ? `0 0 8px ${event.pulseColor}` : undefined,
          }}
        />
      </div>

      {/* Left Side Container Block */}
      <div className={`w-full md:w-[45%] flex ${isEven ? "md:justify-end" : "md:justify-end md:items-center"} order-2 md:order-1`}>
        {isEven ? cardNode : stageNode}
      </div>

      {/* Spacer for center line (10% width) */}
      <div className="hidden md:block w-[10%] order-2" />

      {/* Right Side Container Block */}
      <div className={`w-full md:w-[45%] flex ${isEven ? "md:justify-start md:items-center" : "md:justify-start"} order-3`}>
        {isEven ? (
          <div className="hidden md:flex flex-col items-start justify-center pl-10 text-left select-none opacity-25 group-hover:opacity-60 transition-opacity duration-300 gap-1">
            <span className="text-[10px] font-mono text-gray-500 font-bold uppercase tracking-widest">
              // STAGE_{idx + 1}
            </span>
            <span className={`text-[9px] font-mono ${event.textColor}`}>
              STATUS: {event.status}
            </span>
          </div>
        ) : cardNode}
      </div>
    </li>
  );
}

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 20 });

  const timelineEvents: TimelineEvent[] = [
    {
      id: "reg-open",
      date: "Dec 15, 2026",
      time: "09:00 AM",
      title: "Registrations Open",
      description: "Hacker application portal goes live. Open to all colleges across India.",
      icon: <CalendarRange className="w-5 h-5 text-accent-cyan" />,
      status: "UPCOMING",
      textColor: "text-accent-cyan",
      borderColor: "border-accent-cyan/30",
      hoverClass: "hover:border-accent-cyan/50 hover:shadow-[0_0_30px_rgba(0,243,255,0.15)]",
      pulseColor: "#00f3ff",
      badgeClass: "border-accent-cyan/30 text-accent-cyan bg-accent-cyan/5",
      dotColor: "border-accent-cyan/50",
    },
    {
      id: "abstract-close",
      date: "Jan 31, 2027",
      time: "11:59 PM",
      title: "Idea Abstract Closes",
      description: "Submission of initial project abstracts and core themes selection.",
      icon: <Terminal className="w-5 h-5 text-accent-blue" />,
      status: "LOCKED",
      textColor: "text-accent-blue",
      borderColor: "border-white/[0.04]",
      hoverClass: "hover:border-accent-blue/30 hover:shadow-[0_0_20px_rgba(0,114,255,0.1)]",
      pulseColor: "#0072ff",
      badgeClass: "border-white/10 text-gray-500 group-hover:border-accent-blue/30 group-hover:text-accent-blue group-hover:bg-accent-blue/5",
      dotColor: "border-gray-800 hover:border-accent-blue/50",
    },
    {
      id: "shortlist-out",
      date: "Feb 08, 2027",
      time: "05:00 PM",
      title: "Final Shortlist Out",
      description: "Announcement of selected teams who make it to the offline sprint.",
      icon: <ShieldCheck className="w-5 h-5 text-accent-purple" />,
      status: "LOCKED",
      textColor: "text-accent-purple",
      borderColor: "border-white/[0.04]",
      hoverClass: "hover:border-accent-purple/30 hover:shadow-[0_0_20px_rgba(157,78,221,0.1)]",
      pulseColor: "#9d4ede",
      badgeClass: "border-white/10 text-gray-500 group-hover:border-accent-purple/30 group-hover:text-accent-purple group-hover:bg-accent-purple/5",
      dotColor: "border-gray-800 hover:border-accent-purple/50",
    },
    {
      id: "day1-kickoff",
      date: "Feb 19, 2027",
      time: "09:00 AM",
      title: "Day 1 Hackathon Kickoff",
      description: "Inauguration, team check-ins, and coding battles begin officially.",
      icon: <Flag className="w-5 h-5 text-accent-pink" />,
      status: "LOCKED",
      textColor: "text-accent-pink",
      borderColor: "border-white/[0.04]",
      hoverClass: "hover:border-accent-pink/30 hover:shadow-[0_0_20px_rgba(255,0,127,0.1)]",
      pulseColor: "#ff007f",
      badgeClass: "border-white/10 text-gray-500 group-hover:border-accent-pink/30 group-hover:text-accent-pink group-hover:bg-accent-pink/5",
      dotColor: "border-gray-800 hover:border-accent-pink/50",
    },
    {
      id: "mentorship-review",
      date: "Feb 19, 2027",
      time: "09:00 PM",
      title: "Mentorship Review",
      description: "Overnight architecture reviews and debugging tips by technical jury.",
      icon: <MessageSquareCode className="w-5 h-5 text-accent-cyan" />,
      status: "LOCKED",
      textColor: "text-accent-cyan",
      borderColor: "border-white/[0.04]",
      hoverClass: "hover:border-accent-cyan/30 hover:shadow-[0_0_20px_rgba(0,243,255,0.1)]",
      pulseColor: "#00f3ff",
      badgeClass: "border-white/10 text-gray-500 group-hover:border-accent-cyan/30 group-hover:text-accent-cyan group-hover:bg-accent-cyan/5",
      dotColor: "border-gray-800 hover:border-accent-cyan/50",
    },
    {
      id: "repo-submission",
      date: "Feb 20, 2027",
      time: "10:00 AM",
      title: "Repository Submission",
      description: "Frozen commits, project uploads to GitHub, and pitching rounds.",
      icon: <Sparkles className="w-5 h-5 text-accent-blue" />,
      status: "LOCKED",
      textColor: "text-accent-blue",
      borderColor: "border-white/[0.04]",
      hoverClass: "hover:border-accent-blue/30 hover:shadow-[0_0_20px_rgba(0,114,255,0.1)]",
      pulseColor: "#0072ff",
      badgeClass: "border-white/10 text-gray-500 group-hover:border-accent-blue/30 group-hover:text-accent-blue group-hover:bg-accent-blue/5",
      dotColor: "border-gray-800 hover:border-accent-blue/50",
    },
    {
      id: "grand-valedictory",
      date: "Feb 20, 2027",
      time: "04:00 PM",
      title: "Grand Valedictory",
      description: "ACE jury evaluations, prize distribution, and concluding ceremony.",
      icon: <Award className="w-5 h-5 text-accent-purple" />,
      status: "LOCKED",
      textColor: "text-accent-purple",
      borderColor: "border-white/[0.04]",
      hoverClass: "hover:border-accent-purple/30 hover:shadow-[0_0_20px_rgba(157,78,221,0.1)]",
      pulseColor: "#9d4ede",
      badgeClass: "border-white/10 text-gray-500 group-hover:border-accent-purple/30 group-hover:text-accent-purple group-hover:bg-accent-purple/5",
      dotColor: "border-gray-800 hover:border-accent-purple/50",
    },
  ];

  return (
    <section id="timeline" ref={containerRef} aria-label="Event timeline" className="relative section-spacing bg-transparent">
      {/* Background radial effects */}
      <div className="absolute top-[20%] right-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-2 opacity-20 pointer-events-none" />
      <div className="absolute bottom-[20%] left-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-1 opacity-20 pointer-events-none" />

      {/* Expanded Container Width */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10 flex flex-col">

        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 flex flex-col items-center">
          <div className="flex justify-center text-accent-cyan mb-4">
            <CalendarRange className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase block">// CHRONOLOGY</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-6 text-center leading-tight">
            INTERACTIVE
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan">
              EVENT TIMELINE
            </span>
          </h2>
          <p className="editorial-p text-gray-400 max-w-[720px] mx-auto text-center">
            Track the roadmap of Prajwalan 2K27. Make note of submission deadlines and offline hacking intervals to align your code sprints.
          </p>
        </div>

        {/* Center Pinned Timeline Layout */}
        <div
          className="relative max-w-[1300px] mx-auto pl-10 md:pl-0"
          style={{ paddingTop: "clamp(64px, 6vw, 112px)" }}
        >

          {/* Vertical progress wire running down (reduced to 1.5px) */}
          <div className="absolute left-[11px] md:left-1/2 top-8 md:top-12 bottom-0 w-[1.5px] bg-gray-800 -translate-x-1/2" />

          {/* Active scroll illuminated wire overlay */}
          <motion.div
            className="absolute left-[11px] md:left-1/2 top-8 md:top-12 bottom-0 w-[1.5px] bg-gradient-to-b from-accent-cyan via-accent-blue to-accent-purple -translate-x-1/2 origin-top shadow-[0_0_10px_rgba(0,243,255,0.8)]"
            style={{ scaleY }}
          />

          <ol className="flex flex-col gap-16 md:gap-24" aria-label="Timeline events">
            {timelineEvents.map((event, idx) => {
              const isEven = idx % 2 === 0;
              const isUpcoming = event.status === "UPCOMING";

              const cardNode = (
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  aria-current={isUpcoming ? "step" : undefined}
                  className={`group w-full glass-card p-6 md:p-8 border bg-[#0b1120]/45 rounded-[16px] flex gap-6 items-start h-auto relative transition-all duration-300 hover:scale-[1.01] ${event.borderColor} ${event.hoverClass}`}
                >
                  {/* Floating Date Badge */}
                  <div className={`absolute -top-3.5 left-6 md:left-10 px-4 py-1.5 rounded-full bg-[#050816] border font-mono text-[9px] font-bold uppercase tracking-widest shadow-[0_4px_12px_rgba(0,0,0,0.5)] z-30 select-none transition-colors duration-300 ${event.badgeClass}`}>
                    <time dateTime={`${event.date} ${event.time}`}>
                      {event.date}
                      <span aria-hidden="true"> &bull; </span>
                      <span className="sr-only"> at </span>
                      {event.time}
                    </time>
                  </div>

                  <div className={`p-3 bg-white/5 border border-white/10 rounded-xl flex-shrink-0 text-white transition-colors duration-300 group-hover:border-white/20 ${isUpcoming ? "shadow-[0_0_12px_rgba(0,243,255,0.1)]" : ""}`}>
                    {event.icon}
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-lg md:text-xl font-bold text-white leading-tight">
                      {event.title}
                    </h4>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              );

              const stageNode = (
                <div className="hidden md:flex flex-col items-end justify-center pr-10 text-right select-none opacity-25 group-hover:opacity-60 transition-opacity duration-300 gap-1">
                  <span className="text-[10px] font-mono text-gray-500 font-bold uppercase tracking-widest">
                    // STAGE_{idx + 1}
                  </span>
                  <span className={`text-[9px] font-mono ${event.textColor}`}>
                    STATUS: {event.status}
                  </span>
                </div>
              );

              return (
                <NodeBullet
                  key={event.id}
                  event={event}
                  isUpcoming={isUpcoming}
                  isEven={isEven}
                  idx={idx}
                  cardNode={cardNode}
                  stageNode={stageNode}
                />
              );
            })}
          </ol>
        </div>

      </div>
    </section>
  );
}

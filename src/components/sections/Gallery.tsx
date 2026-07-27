"use client";

import { useState, useEffect, useRef, useId, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ZoomIn, Calendar, Image } from "lucide-react";

// Fix #5: moved to module scope — pure static data, no dependency on props or state
// Fix #11: added stable id fields to each item
const galleryItems = [
  {
    id: "gallery-opening-ceremony",
    title: "Opening Ceremony",
    category: "Kickoff Sprint",
    date: "Prajwalan 2K26",
    bgGradient: "from-accent-cyan/15 via-[#0c142b] to-[#050816]",
    details: "ACE coordinators introducing the hackathon rules and presenting details to 1000+ applicants.",
  },
  {
    id: "gallery-overnight-hacking",
    title: "Overnight Hacking Floor",
    category: "Code Sprint",
    date: "Prajwalan 2K26",
    bgGradient: "from-accent-purple/15 via-[#110e2b] to-[#050816]",
    details: "Teams working continuously on web servers, IoT terminals, and mobile builds at 3:00 AM.",
  },
  {
    id: "gallery-jury-audits",
    title: "Jury Code Audits",
    category: "Evaluations",
    date: "Prajwalan 2K26",
    bgGradient: "from-accent-blue/15 via-[#0b162b] to-[#050816]",
    details: "Industry judges reviewing source code, GitHub commit structures, and database keys.",
  },
  {
    id: "gallery-podium-celebrations",
    title: "Podium Celebrations",
    category: "Valedictory",
    date: "Prajwalan 2K26",
    bgGradient: "from-accent-pink/15 via-[#1a0c20] to-[#050816]",
    details: "Winners claiming cash bounties, certificates of merit, and the Prajwalan trophies.",
  },
  {
    id: "gallery-ace-desk",
    title: "ACE Coordinating Desk",
    category: "Logistics Team",
    date: "Prajwalan 2K26",
    bgGradient: "from-accent-cyan/15 via-[#0c1c2c] to-[#050816]",
    details: "Student coordinators managing logistics, swags distribution, and refreshments flow.",
  },
  {
    id: "gallery-pitching-rounds",
    title: "Pitching Rounds",
    category: "Final Pitches",
    date: "Prajwalan 2K26",
    bgGradient: "from-accent-purple/15 via-[#160c23] to-[#050816]",
    details: "Teams presenting their functional products on main-stage slides to technical jury.",
  },
];

export default function Gallery() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  // Fix #9: stable SSR-safe ids for aria-labelledby wiring
  const sectionHeadingId = useId();
  const dialogTitleId = useId();

  // Fix #1: refs for focus management
  // Stores the card button that triggered the open so focus can return on close
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  // Ref for the close button — receives focus when the dialog opens
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Fix #10: safe derived item — null if selectedIdx is out of range
  const selectedItem =
    selectedIdx !== null ? (galleryItems[selectedIdx] ?? null) : null;

  // Fix #1 + #2: Escape key handler and focus-into-modal on open
  useEffect(() => {
    if (selectedIdx === null) return;

    // Move focus to the close button when the dialog opens
    // rAF defers until after AnimatePresence has mounted the element
    const frame = requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      // Fix #2: Escape closes the dialog
      if (e.key === "Escape") {
        e.preventDefault();
        closeDialog();
        return;
      }

      // Fix #1: Tab trap — keep focus inside the dialog
      if (e.key === "Tab") {
        const dialog = closeButtonRef.current?.closest("[role='dialog']");
        if (!dialog) return;
        const focusable = Array.from(
          dialog.querySelectorAll<HTMLElement>(
            "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"
          )
        ).filter((el) => !el.hasAttribute("disabled"));
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault();
            last.focus();
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIdx]);

  // Fix #1: close and return focus to the triggering card
  const closeDialog = useCallback(() => {
    setSelectedIdx(null);
    // Defer so AnimatePresence exit animation doesn't race with focus restoration
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
      triggerRef.current = null;
    });
  }, []);

  // Fix #4: open handler — stores the trigger element before opening
  const openDialog = useCallback(
    (idx: number, trigger: HTMLButtonElement) => {
      triggerRef.current = trigger;
      setSelectedIdx(idx);
    },
    []
  );

  // Fix #13: click-outside implemented on the overlay itself.
  // Checks that the pointer-down target is the overlay, not the card inside it.
  const handleOverlayPointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) closeDialog();
    },
    [closeDialog]
  );

  return (
    // Fix #9: aria-labelledby wires the section to its h2
    <section
      id="gallery"
      aria-labelledby={sectionHeadingId}
      className="relative section-spacing bg-transparent"
    >
      {/* Background blurs */}
      <div className="absolute top-[30%] left-[-10%] w-[35vw] h-[35vw] rounded-full aurora-blur-2 opacity-15 pointer-events-none" />

      {/* Expanded Container Width */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10">

        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex justify-center text-accent-cyan mb-4">
            <Image className="w-8 h-8" />
          </div>
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase block">// PAST GALLERY</span>
          {/* Fix #6: mb-12 → mb-0; the flex gap on the parent already handles column spacing */}
          <h2
            id={sectionHeadingId}
            className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-6 leading-tight"
          >
            VISUAL RECAP OF
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan">
              PRAJWALAN 2K26
            </span>
          </h2>
          <p className="editorial-p text-gray-400 max-w-[720px] mx-auto">
            Relive the high-octane coding sprint of our previous chapter: the mentors guidance, intense project coding, and winning celebrations.
          </p>
        </div>

        {/* Structured CSS Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">
          {galleryItems.map((item, idx) => (
            // Fix #4: motion.button is natively keyboard-accessible and focusable.
            //         Preserves all existing Framer Motion behaviour.
            // Fix #8: transition-all → transition-[border-color,box-shadow] so CSS transitions
            //         only cover hover properties; transform is left to Framer Motion.
            // Fix #11: key is now item.id (stable string)
            <motion.button
              key={item.id}
              type="button"
              aria-label={`Open ${item.title} in lightbox`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              onClick={(e) => openDialog(idx, e.currentTarget)}
              className="relative w-full aspect-video rounded-[16px] border border-transparent glass-panel overflow-hidden group cursor-pointer hover:border-accent-cyan/35 transition-[border-color,box-shadow] duration-300 shadow-[0_0_20px_rgba(0,0,0,0.2)] text-left"
            >
              {/* Graphic Capture Pattern */}
              {/* Fix #12: aria-hidden — decorative placeholder, not meaningful content */}
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-br ${item.bgGradient} flex items-center justify-center`}
              >
                <div className="w-[85%] h-[80%] opacity-15 border border-dashed border-gray-600 rounded-[16px] flex flex-col justify-center items-center font-mono text-[9px] text-gray-500 gap-1 group-hover:opacity-25 transition-opacity duration-300 select-none">
                  <span>[ GRAPHIC CAPTURE ]</span>
                  <span>milestone_id_0{idx + 1}</span>
                  <span>res_1080p.raw</span>
                </div>
              </div>

              {/* Text gradient mask */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-primary-dark/50 to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-300" />

              {/* Text Overlay */}
              <div className="absolute bottom-0 left-0 w-full p-8 z-10 flex flex-col justify-end gap-2">
                <div className="flex items-center gap-2 mb-1.5 select-none">
                  <span className="text-[9px] font-mono tracking-widest text-accent-cyan uppercase">
                    {item.category}
                  </span>
                  <span className="text-gray-600 text-[9px] font-mono">•</span>
                  <span className="text-gray-500 text-[9px] font-mono flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {item.date}
                  </span>
                </div>
                {/* Fix #7: h4 → h3 to avoid skipping a heading level after the section h2 */}
                <h3 className="text-lg font-bold text-white group-hover:text-accent-cyan transition-colors">
                  {item.title}
                </h3>
              </div>

              {/* Zoom badge indicator */}
              <div
                aria-hidden="true"
                className="absolute top-4 right-4 p-2.5 rounded-full bg-primary-dark/60 border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 select-none"
              >
                <ZoomIn className="w-4 h-4 text-accent-cyan" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Overlay */}
      <AnimatePresence>
        {selectedItem !== null && selectedIdx !== null && (
          // Fix #13: click-outside handled via onPointerDown on the overlay itself.
          //          The separate full-screen backdrop div has been removed.
          // Fix #3: role="dialog", aria-modal, aria-labelledby on the outer overlay
          //         (wraps the card so the entire dialog region is announced correctly)
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby={dialogTitleId}
            onPointerDown={handleOverlayPointerDown}
            className="fixed inset-0 z-[100] bg-primary-dark/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-8 select-none cursor-zoom-out"
          >
            {/* Main Lightbox Card Container */}
            {/* cursor-auto resets the zoom-out cursor back to default inside the card */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="relative max-w-4xl w-full glass-panel border border-white/10 rounded-[28px] overflow-hidden shadow-2xl cursor-auto"
            >
              {/* Graphic background */}
              <div
                className={`w-full h-80 md:h-[450px] bg-gradient-to-br ${selectedItem.bgGradient} flex items-center justify-center relative`}
              >
                {/* Fix #12: aria-hidden — decorative cyber-grid overlay */}
                <div aria-hidden="true" className="absolute inset-0 opacity-15 cyber-grid" />
                {/* Fix #12: aria-hidden — decorative placeholder text */}
                <div
                  aria-hidden="true"
                  className="w-[85%] h-[80%] border border-dashed border-gray-600/30 rounded-2xl flex flex-col justify-center items-center font-mono text-xs text-gray-500 gap-1.5"
                >
                  <span>[ PRAJWALAN HACKATHON SNAPSHOT ]</span>
                  <span>capture_index: 0{selectedIdx + 1}</span>
                  <span>timestamp: FEB_2026_ACE</span>
                </div>

                {/* Fix #1: ref on close button so focus moves here on open */}
                <button
                  ref={closeButtonRef}
                  onClick={closeDialog}
                  className="absolute top-4 right-4 p-2 rounded-[16px] bg-primary-dark/80 border border-white/10 hover:border-accent-cyan hover:text-accent-cyan transition-[border-color,color]"
                  aria-label="Close lightbox"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Bottom detail row */}
              <div className="p-8 bg-[#0b1120] border-t border-white/5">
                <div className="flex items-center gap-3 mb-3">
                  {/* Fix #8 (lightbox close button): animate-pulse removed per earlier review approval */}
                  <span className="text-[10px] font-mono tracking-widest text-accent-cyan bg-accent-cyan/10 px-2.5 py-0.5 rounded-full font-bold">
                    {selectedItem.category}
                  </span>
                  <span className="text-gray-500 text-xs font-mono">
                    {selectedItem.date}
                  </span>
                </div>

                {/* Fix #3: id wired to aria-labelledby on the dialog */}
                <h3 id={dialogTitleId} className="text-2xl font-extrabold text-white mb-2">
                  {selectedItem.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {selectedItem.details}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

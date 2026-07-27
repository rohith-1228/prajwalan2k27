"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Check, ArrowRight, ArrowLeft, Loader2, Download, AlertCircle } from "lucide-react";
import confetti from "canvas-confetti";

interface RegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegisterModal({ isOpen, onClose }: RegisterModalProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    branch: "",
    teamSize: "1",
    teamName: "",
    track: "AI",
    github: "",
    skills: "",
    // Honeypot — must remain empty; bots fill it, humans don't see it
    _hp: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [ticketId, setTicketId] = useState("");
  const [ticketImageUrl, setTicketImageUrl] = useState("");
  const ticketCanvasRef = useRef<HTMLCanvasElement>(null);

  // Focus trap refs
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFocusableRef = useRef<HTMLButtonElement>(null);

  // Generate unique ID on success
  useEffect(() => {
    if (success && !ticketId) {
      const randomId = "PRAJ-" + Math.floor(1000 + Math.random() * 9000);
      setTicketId(randomId);
    }
  }, [success, ticketId]);

  // Compile ticket canvas to image — only runs once per ticketId
  useEffect(() => {
    if (!success || !ticketId || !ticketCanvasRef.current || ticketImageUrl) return;

    const canvas = ticketCanvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    try {
      const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
      grad.addColorStop(0, "#050816");
      grad.addColorStop(0.5, "#0B1120");
      grad.addColorStop(1, "#111827");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = "rgba(0, 243, 255, 0.4)";
      ctx.lineWidth = 4;
      ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

      ctx.strokeStyle = "rgba(255, 0, 127, 0.3)";
      ctx.lineWidth = 1;
      ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(canvas.width - 180, 10);
      ctx.lineTo(canvas.width - 180, canvas.height - 10);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = "#050816";
      ctx.beginPath();
      ctx.arc(canvas.width - 180, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(canvas.width - 180, canvas.height, 12, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#00f3ff";
      ctx.font = "bold 20px Outfit, sans-serif";
      ctx.fillText("PRAJWALAN 2K27", 24, 40);

      ctx.fillStyle = "rgba(255, 0, 127, 0.95)";
      ctx.font = "9px monospace";
      ctx.fillText("OFFICIAL HACKER PASS", 24, 60);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 22px Outfit, sans-serif";
      ctx.fillText(formData.name.toUpperCase(), 24, 110);

      ctx.fillStyle = "rgba(255, 255, 255, 0.6)";
      ctx.font = "11px monospace";
      ctx.fillText(`COLLEGE : ${formData.college.substring(0, 36).toUpperCase()}`, 24, 135);
      ctx.fillText(`BRANCH  : ${formData.branch.toUpperCase()}`, 24, 153);
      ctx.fillText(`TRACK   : ${formData.track.toUpperCase()}`, 24, 171);

      const sizeDesc = formData.teamSize === "1" ? "SOLO PARTICIPANT" : `TEAM SIZE: ${formData.teamSize} MEMBER(S)`;
      ctx.fillText(sizeDesc, 24, 195);

      ctx.fillStyle = "#00f3ff";
      ctx.font = "bold 14px monospace";
      ctx.fillText(ticketId, 24, 245);

      ctx.fillStyle = "rgba(255, 255, 255, 0.3)";
      ctx.font = "10px monospace";
      ctx.fillText("DATE: FEB 19-20, 2027", 140, 245);
      ctx.fillText("LOC: SRKR CSE BLOCK", 290, 245);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 13px Outfit, sans-serif";
      ctx.fillText("STUB TICKET", canvas.width - 155, 40);

      // Seeded pseudo-random QR pattern using ticketId so it is deterministic
      ctx.fillStyle = "#00f3ff";
      const qrStartX = canvas.width - 145;
      const qrStartY = 75;
      const qrSize = 100;
      const cellSize = 5;
      const cols = qrSize / cellSize;

      // Simple seeded hash from ticketId
      let seed = ticketId.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
      const seededRand = () => {
        seed = (seed * 1664525 + 1013904223) & 0xffffffff;
        return (seed >>> 0) / 0xffffffff;
      };

      for (let r = 0; r < cols; r++) {
        for (let c = 0; c < cols; c++) {
          const isCorner =
            (r < 5 && c < 5) ||
            (r < 5 && c >= cols - 5) ||
            (r >= cols - 5 && c < 5);

          if (isCorner) {
            const isBorder = (r === 0 || r === 4 || c === 0 || c === 4) && r < 5 && c < 5;
            const isBorder2 = (r === 0 || r === 4 || c === cols - 5 || c === cols - 1) && r < 5 && c >= cols - 5;
            const isBorder3 = (r === cols - 5 || r === cols - 1 || c === 0 || c === 4) && r >= cols - 5 && c < 5;
            if (isBorder || isBorder2 || isBorder3 || (r === 2 && c === 2) || (r === 2 && c === cols - 3) || (r === cols - 3 && c === 2)) {
              ctx.fillRect(qrStartX + c * cellSize, qrStartY + r * cellSize, cellSize, cellSize);
            }
          } else if (seededRand() > 0.5) {
            ctx.fillRect(qrStartX + c * cellSize, qrStartY + r * cellSize, cellSize, cellSize);
          }
        }
      }

      ctx.fillStyle = "rgba(255, 255, 255, 0.4)";
      ctx.font = "8px monospace";
      ctx.fillText("// SCAN QR AT DESK", canvas.width - 150, 205);

      ctx.fillStyle = "#ff007f";
      ctx.font = "bold 13px monospace";
      ctx.fillText("SRKR ACE", canvas.width - 130, 245);

      const url = canvas.toDataURL("image/png");
      setTicketImageUrl(url);
    } catch (err) {
      console.error("Failed to render ticket canvas:", err);
    }
  }, [success, ticketId, ticketImageUrl, formData]);

  // Escape key handler
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();

      // Focus trap: keep Tab inside the dialog
      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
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
    },
    [onClose]
  );

  useEffect(() => {
    if (!isOpen) return;
    document.addEventListener("keydown", handleKeyDown);
    // Move focus into dialog on open
    setTimeout(() => firstFocusableRef.current?.focus(), 50);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleKeyDown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    // Honeypot check — if filled, silently abort (bot detected)
    if (formData._hp) return;

    setLoading(true);

    const sheetData = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      college: formData.college,
      branch: formData.branch,
      teamSize: formData.teamSize,
      teamName: formData.teamName || "N/A",
      track: formData.track,
      github: formData.github,
      skills: formData.skills || "N/A",
    };

    const SHEETS_URL = process.env.NEXT_PUBLIC_SHEETS_URL || "";

    try {
      if (SHEETS_URL) {
        await fetch(SHEETS_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(sheetData),
        });
      } else {
        console.log("No NEXT_PUBLIC_SHEETS_URL configured. Registration details:", sheetData);
      }

      setLoading(false);
      setSuccess(true);

      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ["#00f3ff", "#0072ff", "#9d4edd", "#ff007f"],
      });
    } catch (err) {
      console.error("Sheets submission failed:", err);
      setLoading(false);
      setSubmitError("Submission failed. Please check your connection and try again.");
    }
  };

  const handleNext = () => {
    if (step === 1 && (!formData.name || !formData.email || !formData.phone || !formData.college || !formData.branch)) return;
    if (step === 2 && formData.teamSize !== "1" && !formData.teamName) return;
    setStep(step + 1);
  };

  const handlePrev = () => setStep(step - 1);

  const inputClass =
    "px-5 py-4 rounded-[14px] border border-white/5 bg-primary-dark/60 text-white placeholder-gray-600 focus:outline-none focus:border-accent-cyan focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] transition-colors";

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-primary-dark/85 backdrop-blur-xl"
        >
          {/* Backdrop click closer */}
          <div className="absolute inset-0 cursor-default" onClick={onClose} />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            transition={{ type: "spring", stiffness: 300, damping: 26 }}
            className="relative max-w-4xl w-full rounded-[16px] glass-panel border border-white/10 bg-[#0B1120] shadow-2xl z-10 p-10 flex flex-col gap-6"
          >
            {/* Close Button — first focusable element for focus trap */}
            <button
              ref={firstFocusableRef}
              onClick={onClose}
              className="absolute top-6 right-6 p-2 rounded-[16px] border border-white/5 hover:border-accent-cyan hover:text-accent-cyan text-gray-400 bg-white/5 hover:bg-white/10 transition-colors"
              aria-label="Close registration modal"
            >
              <X className="w-5 h-5" />
            </button>

            {success ? (
              <div className="flex flex-col items-center justify-center text-center gap-6 py-6 select-none">
                <div className="w-16 h-16 rounded-full bg-accent-cyan/10 border border-accent-cyan/40 text-accent-cyan flex items-center justify-center animate-bounce">
                  <Check className="w-8 h-8" />
                </div>
                <div>
                  <h3 id="modal-title" className="text-3xl font-black text-white">Registration Locked!</h3>
                  <p className="text-gray-400 text-sm mt-1 max-w-lg mx-auto">
                    Your hacker seat is reserved. Bring this ticket (Hacker Pass) to the campus registration desks on Feb 19, 2027.
                  </p>
                </div>

                <div className="w-full max-w-xl mt-4 border border-white/5 rounded-[16px] overflow-hidden shadow-[0_0_30px_rgba(0,243,255,0.05)] bg-[#050816]">
                  {ticketImageUrl ? (
                    <img src={ticketImageUrl} alt="Prajwalan 2K27 Hacker Pass" className="w-full h-auto object-contain" />
                  ) : (
                    <div className="w-full h-48 flex items-center justify-center text-xs text-gray-500 font-mono">
                      Generating Ticket Node...
                    </div>
                  )}
                </div>

                <canvas ref={ticketCanvasRef} width="600" height="280" className="hidden" aria-hidden="true" />

                <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                  {ticketImageUrl && (
                    <a
                      href={ticketImageUrl}
                      download={`Prajwalan2K27_Pass_${ticketId}.png`}
                      className="inline-flex items-center gap-2 px-8 py-3 rounded-[16px] text-sm font-bold text-primary-dark bg-accent-cyan hover:bg-accent-cyan/90 transition-colors"
                    >
                      <Download className="w-4 h-4" /> Download Pass
                    </a>
                  )}
                  <button
                    onClick={onClose}
                    className="px-8 py-3 rounded-[16px] border border-gray-800 hover:border-accent-purple text-gray-300 hover:text-accent-purple text-sm font-semibold bg-[#070b19]/60 hover:bg-[#070b19] transition-all"
                  >
                    Done
                  </button>
                </div>

                <div className="text-[10px] text-gray-500 font-mono border border-white/5 p-4 rounded-xl max-w-md mt-4 text-left leading-relaxed">
                  <span className="text-accent-purple">// Deploy backend sheets endpoint:</span>
                  <br />
                  Add variable <span className="text-accent-pink">NEXT_PUBLIC_SHEETS_URL</span> in your production hosting, connecting to your Google Apps Script Web App post request code.
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3 mb-2 select-none">
                  <span className="text-xs font-mono text-accent-cyan font-bold">
                    STEP {step} OF 3
                  </span>
                  <div className="flex-grow h-[1px] bg-white/5 relative">
                    <div
                      className="absolute top-0 left-0 h-full bg-accent-cyan transition-all duration-300"
                      style={{ width: `${(step / 3) * 100}%` }}
                    />
                  </div>
                </div>

                <h3 id="modal-title" className="text-2xl font-black text-white mb-2">
                  {step === 1 && "Personal Credentials"}
                  {step === 2 && "Hacker Group Info"}
                  {step === 3 && "Coding Track details"}
                </h3>

                {submitError && (
                  <div role="alert" className="flex items-center gap-3 p-4 rounded-[14px] border border-red-500/20 bg-red-500/5 text-red-400 text-xs font-mono">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    {submitError}
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Honeypot — visually hidden, not accessible to real users */}
                  <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
                    <label htmlFor="modal-hp">Leave this empty</label>
                    <input
                      id="modal-hp"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData._hp}
                      onChange={(e) => setFormData({ ...formData, _hp: e.target.value })}
                    />
                  </div>

                  {step === 1 && (
                    <div className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label htmlFor="modal-name" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">Full Name *</label>
                          <input
                            id="modal-name"
                            type="text"
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label htmlFor="modal-email" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">Email Address *</label>
                          <input
                            id="modal-email"
                            type="email"
                            required
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="flex flex-col gap-2">
                          <label htmlFor="modal-phone" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">WhatsApp Contact *</label>
                          <input
                            id="modal-phone"
                            type="tel"
                            required
                            placeholder="+91 98765 43210"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                        <div className="flex flex-col gap-2">
                          <label htmlFor="modal-branch" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">Branch / Dept *</label>
                          <input
                            id="modal-branch"
                            type="text"
                            required
                            placeholder="Computer Science & Engineering"
                            value={formData.branch}
                            onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="modal-college" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">College / University Name *</label>
                        <input
                          id="modal-college"
                          type="text"
                          required
                          placeholder="SRKR Engineering College"
                          value={formData.college}
                          onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="modal-teamsize" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">Hacking Mode *</label>
                        <select
                          id="modal-teamsize"
                          value={formData.teamSize}
                          onChange={(e) => setFormData({ ...formData, teamSize: e.target.value })}
                          className="px-5 py-4 rounded-[14px] border border-white/5 bg-[#050816] text-white focus:outline-none focus:border-accent-cyan transition-colors"
                        >
                          <option value="1">Solo Hacker (1 member)</option>
                          <option value="2">Duo (2 members)</option>
                          <option value="3">Trio (3 members)</option>
                          <option value="4">Full Squad (4 members)</option>
                        </select>
                      </div>

                      {formData.teamSize !== "1" && (
                        <div className="flex flex-col gap-2 animate-fadeIn">
                          <label htmlFor="modal-teamname" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">Team Name *</label>
                          <input
                            id="modal-teamname"
                            type="text"
                            required
                            placeholder="Byte Busters"
                            value={formData.teamName}
                            onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                            className={inputClass}
                          />
                        </div>
                      )}

                      <div className="p-6 rounded-[22px] border border-accent-purple/15 bg-accent-purple/5 text-xs text-gray-400 leading-relaxed mt-2">
                        <strong>Important:</strong> Inter-college team formations are fully accepted. Please coordinate single-point submissions to avoid registration conflict.
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6">
                      <div className="flex flex-col gap-2">
                        <label htmlFor="modal-track" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">Thematic Hacking Track *</label>
                        <select
                          id="modal-track"
                          value={formData.track}
                          onChange={(e) => setFormData({ ...formData, track: e.target.value })}
                          className="px-5 py-4 rounded-[14px] border border-white/5 bg-[#050816] text-white focus:outline-none focus:border-accent-cyan transition-colors"
                        >
                          <option value="AI">Artificial Intelligence & ML</option>
                          <option value="Security">Cybersecurity & Cryptography</option>
                          <option value="Web3">Blockchain & Web3 Ecosystems</option>
                          <option value="Healthcare">Healthcare & Bio-Tech</option>
                          <option value="IoT">IoT & Smart Embedded Hardware</option>
                          <option value="Open">Open Innovation sandbox</option>
                        </select>
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="modal-github" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">GitHub Profile URL *</label>
                        <input
                          id="modal-github"
                          type="url"
                          required
                          placeholder="https://github.com/yourusername"
                          value={formData.github}
                          onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                          className={inputClass}
                        />
                      </div>

                      <div className="flex flex-col gap-2">
                        <label htmlFor="modal-skills" className="text-[10px] font-mono text-gray-400 uppercase tracking-widest pl-1">Primary Tech Stack & Skillset</label>
                        <input
                          id="modal-skills"
                          type="text"
                          placeholder="React, Node.js, Python, OpenCV, Solves IoT, Figma"
                          value={formData.skills}
                          onChange={(e) => setFormData({ ...formData, skills: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center border-t border-white/5 pt-6 mt-8 select-none">
                    {step > 1 ? (
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="flex items-center gap-2 px-6 py-3 rounded-[16px] border border-gray-800 text-gray-300 hover:text-accent-cyan transition-all text-xs font-bold"
                      >
                        <ArrowLeft className="w-4 h-4" /> Back
                      </button>
                    ) : (
                      <div />
                    )}

                    {step < 3 ? (
                      <button
                        type="button"
                        onClick={handleNext}
                        className="flex items-center gap-2 px-8 py-3 rounded-[16px] bg-accent-cyan text-primary-dark hover:bg-accent-cyan/95 transition-all text-xs font-bold shadow-[0_0_15px_rgba(0,243,255,0.2)] ml-auto"
                      >
                        Continue <ArrowRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="submit"
                        disabled={loading}
                        className="flex items-center gap-2 px-8 py-3 rounded-[16px] bg-gradient-to-r from-accent-cyan to-accent-blue text-primary-dark text-xs font-bold hover:opacity-95 disabled:opacity-50 transition-all shadow-[0_0_20px_rgba(0,243,255,0.3)] ml-auto"
                      >
                        {loading ? (
                          <>Securing seat... <Loader2 className="w-4 h-4 animate-spin" /></>
                        ) : (
                          <>Complete Registration <Check className="w-4 h-4" /></>
                        )}
                      </button>
                    )}
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

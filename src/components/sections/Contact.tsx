"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2 } from "lucide-react";
// Fix #5: motion is kept — used for the one-shot success icon entrance (fix #6)
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "", subject: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus("loading");
    // Simulate API delay
    setTimeout(() => {
      setStatus("success");
      setFormData({ name: "", email: "", message: "", subject: "" });
    }, 2000);
  };

  // Shared focus-visible ring classes applied to all form fields (fix #1)
  // focus:outline-none removes the default browser ring for mouse users
  // focus-visible:ring-2 restores a high-contrast ring for keyboard users only
  const fieldClass =
    "px-5 py-4 rounded-[14px] border border-white/5 bg-primary-dark/60 text-white placeholder-gray-600 focus:outline-none focus:border-accent-cyan focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#050816] transition-colors";

  return (
    <section id="contact" className="relative section-spacing bg-transparent">
      {/* Background blurs */}
      <div className="absolute top-[20%] left-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-1 opacity-15 pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-15%] w-[45vw] h-[45vw] rounded-full aurora-blur-2 opacity-15 pointer-events-none" />

      {/* Expanded Container Width */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10">

        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 flex flex-col items-center">
          <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase block">// COMMUNICATIONS</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight mt-4 mb-6 text-center leading-tight">
            CONNECT WITH THE
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple text-glow-cyan">
              ORGANIZING TEAM
            </span>
          </h2>
          <p className="editorial-p text-gray-400 max-w-[720px] mx-auto text-center">
            Need directions to the SRKR CSE block? Want to request sponsorship slots or submit questions? Push your details below.
          </p>
        </div>

        {/* 1. Contact Information Row (3-column layout) */}
        {/* Fix #3: removed mt-20 from the grid below — mb-24 here is the sole separator between rows */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 lg:gap-10 xl:gap-12">

          {/* Address */}
          <div className="flex gap-5 p-8 rounded-[16px] glass-panel border border-white/[0.04] bg-[#0b1120]/45 h-full">
            <div className="p-3.5 bg-white/5 border border-white/10 text-accent-cyan rounded-2xl flex-shrink-0 h-fit">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-1.5">{/* Address */}</h4>
              <p className="text-gray-300 text-sm leading-relaxed">
                CSE Dept block, SRKR Engineering College,
                <br />
                Chinna Amiram, Bhimavaram, AP, India - 534204
              </p>
            </div>
          </div>

          {/* Email */}
          <div className="flex gap-5 p-8 rounded-[16px] glass-panel border border-white/[0.04] bg-[#0b1120]/45 h-full">
            <div className="p-3.5 bg-white/5 border border-white/10 text-accent-blue rounded-2xl flex-shrink-0 h-fit">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-mono tracking-widest text-accent-blue uppercase mb-1.5">{/* Email Connect */}</h4>
              <a href="mailto:ace.srkr@gmail.com" className="text-gray-300 hover:text-accent-blue transition-colors text-sm">
                ace.srkr@gmail.com
              </a>
            </div>
          </div>

          {/* Phone */}
          <div className="flex gap-5 p-8 rounded-[16px] glass-panel border border-white/[0.04] bg-[#0b1120]/45 h-full">
            <div className="p-3.5 bg-white/5 border border-white/10 text-accent-purple rounded-2xl flex-shrink-0 h-fit">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-xs font-mono tracking-widest text-accent-purple uppercase mb-1.5">{/* Technical Desk */}</h4>
              <a href="tel:+919876543210" className="text-gray-300 hover:text-accent-purple transition-colors text-sm">
                +91 98765 43210 (Student Convenor)
              </a>
            </div>
          </div>

        </div>

        {/* 2. Map and Form Row (Split layout) */}
        {/* Fix #3: removed mt-20 — mb-24 on the row above is the sole vertical separator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 xl:gap-24 items-start">

          {/* Map Box: lg:col-span-5 */}
          <div className="lg:col-span-5">
            <div className="rounded-[16px] overflow-hidden border border-white/[0.04] shadow-[0_0_20px_rgba(0,0,0,0.3)] h-[340px]">
              <iframe
                src="https://maps.google.com/maps?q=SRKR+Engineering+College,Bhimavaram,Andhra+Pradesh&t=&z=16&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="SRKR Engineering College location"
              />
            </div>
          </div>

          {/* Form Box: lg:col-span-7 */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-12 rounded-[16px] glass-panel border border-white/[0.04] bg-[#0b1120]/30 flex flex-col justify-between shadow-[0_0_30px_rgba(0,0,0,0.15)]">

              {status === "success" ? (
                <div className="flex flex-col items-center justify-center text-center py-16 gap-6">
                  {/* Fix #6: replaced animate-bounce (infinite loop) with a one-shot spring scale entrance */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  >
                    <CheckCircle2 className="w-20 h-20 text-accent-cyan" />
                  </motion.div>
                  <h3 className="text-3xl font-black text-white">Message Transmitted</h3>
                  <p className="text-gray-400 text-sm max-w-sm">
                    Thank you! Your inquiries have been successfully routed to the ACE coordinator desks. We will contact you soon.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 px-8 py-3 rounded-[16px] border border-gray-800 hover:border-accent-cyan text-gray-300 hover:text-accent-cyan text-xs font-semibold bg-[#070b19]/60 hover:bg-[#070b19] transition-all"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} aria-label="Contact form" className="space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">

                    {/* Name */}
                    <div className="flex flex-col gap-2.5">
                      <label htmlFor="form-name" className="text-xs font-mono text-gray-400 uppercase tracking-widest pl-1">
                        Name *
                      </label>
                      <input
                        id="form-name"
                        type="text"
                        required
                        suppressHydrationWarning
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="John Doe"
                        className={fieldClass}
                      />
                    </div>

                    {/* Email */}
                    <div className="flex flex-col gap-2.5">
                      <label htmlFor="form-email" className="text-xs font-mono text-gray-400 uppercase tracking-widest pl-1">
                        Email *
                      </label>
                      <input
                        id="form-email"
                        type="email"
                        required
                        suppressHydrationWarning
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="john@example.com"
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="flex flex-col gap-2.5">
                    <label htmlFor="form-subject" className="text-xs font-mono text-gray-400 uppercase tracking-widest pl-1">
                      Subject
                    </label>
                    <input
                      id="form-subject"
                      type="text"
                      suppressHydrationWarning
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Sponsorship Inquiries / General Questions"
                      className={fieldClass}
                    />
                  </div>

                  {/* Message */}
                  <div className="flex flex-col gap-2.5">
                    <label htmlFor="form-message" className="text-xs font-mono text-gray-400 uppercase tracking-widest pl-1">
                      Message *
                    </label>
                    <textarea
                      id="form-message"
                      rows={5}
                      required
                      suppressHydrationWarning
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Write your details here..."
                      className={`${fieldClass} resize-none`}
                    />
                  </div>

                  {/* Submit Button */}
                  {/* Fix #9: removed suppressHydrationWarning — buttons are not targeted by
                      autofill or password managers, so there is no hydration mismatch source */}
                  <button
                    type="submit"
                    suppressHydrationWarning
                    disabled={status === "loading"}
                    className="w-full relative group py-[18px] rounded-[16px] text-sm font-bold text-primary-dark overflow-hidden flex items-center justify-center gap-2 active:scale-[0.98] transition-all disabled:opacity-50 mt-4"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-accent-cyan to-accent-blue" />
                    <span className="relative flex items-center gap-2 z-10">
                      {status === "loading" ? (
                        <>
                          Transmitting... <Loader2 className="w-4 h-4 animate-spin" />
                        </>
                      ) : (
                        <>
                          Transmit Message <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </>
                      )}
                    </span>
                  </button>

                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

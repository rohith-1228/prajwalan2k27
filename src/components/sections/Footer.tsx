"use client";

import { ArrowUp, MapPin, Globe } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon } from "@/components/SocialIcons";

// Fix #10: shared constant for the repeated social link class string —
// eliminates the 120-char duplication across all three anchors.
// Fix #5: focus-visible ring included here so it applies to every social link.
const socialLinkClass =
  "p-3 rounded-[16px] border border-gray-800 hover:border-accent-cyan bg-[#070b19] hover:bg-[#070b19]/80 text-gray-400 hover:text-accent-cyan transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#030611]";

// Fix #5: shared focus-visible class for nav anchor links
const navLinkClass =
  "text-gray-400 hover:text-accent-cyan transition-colors text-sm focus-visible:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-accent-cyan";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-gray-800 bg-[#030611] pt-24 md:pt-32 pb-20 md:pb-24">
      {/* Animated wireframe grid backdrop */}
      <div className="absolute inset-0 opacity-10 cyber-grid pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-cyan to-transparent shadow-[0_0_15px_rgba(0,243,255,0.8)]" />

      {/* Expanded Container Width */}
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-12 gap-8 md:gap-12 mb-16">

          {/* Brand block */}
          <div className="col-span-12 md:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <span className="text-3xl font-extrabold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple">
                PRAJWALAN
              </span>
              <span className="text-xs bg-accent-pink/20 text-accent-pink border border-accent-pink/30 px-3 py-1 rounded-full font-mono font-semibold">
                2K27
              </span>
            </div>
            <p className="text-gray-400 max-w-sm leading-relaxed text-sm">
              The flagship national-level hackathon organized by ACE (Association of Computer Engineers), Department of CSE, SRKR Engineering College. Build, innovate, and conquer.
            </p>
          </div>

          {/* Quick links */}
          <div className="col-span-12 sm:col-span-4 md:col-span-2">
            {/* Fix #4: h4 → h3 to avoid skipping a heading level */}
            <h3 className="text-sm font-mono tracking-widest text-accent-cyan uppercase mb-6">// Hackathon</h3>
            <ul className="space-y-4">
              <li><a href="#about" className={navLinkClass}>About Us</a></li>
              <li><a href="#themes" className={navLinkClass}>Tracks &amp; Themes</a></li>
              <li><a href="#timeline" className={navLinkClass}>Event Timeline</a></li>
              <li><a href="#prizes" className={navLinkClass}>Prize Pool</a></li>
            </ul>
          </div>

          {/* Resources / Organization */}
          <div className="col-span-12 sm:col-span-4 md:col-span-3">
            {/* Fix #4: h4 → h3 */}
            <h3 className="text-sm font-mono tracking-widest text-accent-purple uppercase mb-6">// Organizers</h3>
            <ul className="space-y-4">
              <li>
                {/* Fix #2: rel="noreferrer" → rel="noopener noreferrer" */}
                {/* Fix #5: focus-visible ring on organizer external link */}
                <a
                  href="https://srkrec.edu.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-accent-purple transition-colors text-sm flex items-center gap-1.5 focus-visible:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-accent-cyan"
                >
                  SRKR Engg College
                  {/* Fix #9: Globe is decorative — the link text already communicates the destination */}
                  <Globe aria-hidden="true" className="w-4 h-4" />
                </a>
              </li>
              <li>
                <span className="text-gray-400 text-sm block leading-snug">ACE (Association of Computer Engineers)</span>
              </li>
              <li>
                <span className="text-gray-400 text-sm block leading-snug">Department of CSE</span>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="col-span-12 sm:col-span-4 md:col-span-3">
            {/* Fix #4: h4 → h3 */}
            <h3 className="text-sm font-mono tracking-widest text-accent-pink uppercase mb-6">// Communication</h3>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>
                <span className="block text-xs font-mono text-gray-600 mb-1">// Email</span>
                <a
                  href="mailto:ace.srkr@gmail.com"
                  className="hover:text-accent-pink transition-colors focus-visible:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-accent-cyan"
                >
                  ace.srkr@gmail.com
                </a>
              </li>
              <li>
                <span className="block text-xs font-mono text-gray-600 mb-1">// Location Node</span>
                <span className="flex items-center gap-1.5">
                  {/* Fix #9: MapPin is decorative — the text immediately follows */}
                  <MapPin aria-hidden="true" className="w-4 h-4 text-accent-pink" />
                  Bhimavaram, AP, India - 534204
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom footer row */}
        <div className="flex flex-col md:flex-row items-center justify-between border-t border-gray-800/80 pt-8 mt-12 text-xs text-gray-500 font-mono gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-center sm:text-left">
            {/* Fix #11: Prajwalan 2K27 is a fixed-year event — hardcoded to avoid
                a hydration mismatch at the year boundary and unnecessary runtime evaluation */}
            <span>&copy; 2027 ACE, SRKREC. All Rights Reserved.</span>
            <span className="hidden sm:inline-block text-gray-800">|</span>
            <span className="text-gray-400">Crafted for Gen-Z Developers</span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {/* Fix #1: real URL unknown — TODO placeholder prevents linking to wrong destination */}
            {/* Fix #2: rel="noopener noreferrer" on all target="_blank" links */}
            {/* Fix #3: aria-labels now indicate the links open in a new tab */}
            {/* Fix #10: socialLinkClass constant used on all three anchors */}
            <a
              href="https://instagram.com/ace.srkr" // TODO: replace with official ACE Instagram profile URL
              target="_blank"
              rel="noopener noreferrer"
              className={socialLinkClass}
              aria-label="Follow ACE on Instagram (opens in new tab)"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href="https://linkedin.com/company/ace-srkr" // TODO: replace with official ACE LinkedIn profile URL
              target="_blank"
              rel="noopener noreferrer"
              className={socialLinkClass}
              aria-label="Connect with ACE on LinkedIn (opens in new tab)"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>
            <a
              href="https://github.com/ace-srkr" // TODO: replace with official ACE GitHub organisation URL
              target="_blank"
              rel="noopener noreferrer"
              className={socialLinkClass}
              aria-label="View ACE on GitHub (opens in new tab)"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Fix #7: removed suppressHydrationWarning — button is not a form input */}
          {/* Fix #8: transition-all → transition-[border-color,background-color,color,transform] */}
          {/* Fix #5: focus-visible ring on scroll-to-top button */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top of page"
            className="flex items-center gap-2 py-3 px-6 rounded-[16px] border border-gray-800 hover:border-accent-cyan text-gray-400 hover:text-accent-cyan bg-[#070b19]/60 hover:bg-[#070b19] transition-[border-color,background-color,color,transform] group active:scale-95 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-[#030611]"
          >
            Scroll to Top <ArrowUp className="w-4 h-4 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}

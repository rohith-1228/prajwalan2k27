"use client";

import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface NavbarProps {
  onRegisterClick?: () => void;
}

export default function Navbar({ onRegisterClick }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  const navItems = [
    { name: "About", href: "#about" },
    { name: "Themes", href: "#themes" },
    { name: "Prizes", href: "#prizes" },
    { name: "Timeline", href: "#timeline" },
    { name: "FAQs", href: "#faq" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    // Track active section on scroll
    const handleIntersection = () => {
      const sections = ["hero", "about", "why-participate", "themes", "prizes", "timeline", "faq", "contact"];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("scroll", handleIntersection);
    
    // Initial run
    handleScroll();
    handleIntersection();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scroll", handleIntersection);
    };
  }, []);

  // Smooth scroll helper
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 md:px-8 py-6 transition-all duration-300">
      <nav
        className={`mx-auto w-full rounded-[24px] transition-all duration-500 flex items-center justify-between ${
          isScrolled
            ? "glass-navbar h-[72px] max-w-[1400px] px-8 md:px-12 border border-white/[0.04] shadow-md md:scale-[0.99]"
            : "bg-[#050816]/35 backdrop-blur-xl h-[80px] max-w-[1440px] px-8 border border-white/[0.02] shadow-sm"
        }`}
      >
        {/* Logo / Branding */}
        <div className="flex-1 flex justify-start pl-2">
          <a href="#hero" onClick={(e) => handleNavClick(e, "#hero")} className="flex items-center gap-2 group select-none">
            <span className="text-2xl font-bold tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-accent-cyan via-accent-blue to-accent-purple group-hover:opacity-80 transition-opacity">
              PRAJWALAN
            </span>
            <span className="text-xs bg-accent-pink/20 text-accent-pink border border-accent-pink/30 px-2 py-0.5 rounded-full font-mono tracking-widest font-semibold">
              2K27
            </span>
          </a>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center justify-center gap-12">
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative text-sm tracking-wide font-medium transition-colors hover:text-accent-cyan/80 py-1 ${
                  isActive ? "text-white" : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {item.name}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    className="absolute bottom-0 left-0 w-full h-[1px] bg-accent-cyan/60"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
        </div>

        {/* Action Button & Menu Button */}
        <div className="flex-1 flex justify-end items-center gap-4 pr-2">
          <button
            onClick={onRegisterClick}
            suppressHydrationWarning
            className="relative hidden sm:inline-flex items-center gap-1.5 px-5 py-1.5 rounded-[12px] text-xs font-bold tracking-wide text-gray-300 bg-white/5 border border-white/10 hover:border-accent-cyan/30 hover:text-accent-cyan transition-all duration-300 active:scale-95 group"
          >
            <span className="relative flex items-center gap-1">
              Register Now <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 text-accent-cyan/80" />
            </span>
          </button>

          {/* Mobile Hamburguer Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            suppressHydrationWarning
            className="p-2 text-gray-300 hover:text-accent-cyan rounded-full border border-gray-800 bg-primary-dark/40 inline-flex md:hidden"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Glass Drawer Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-primary-dark/95 backdrop-blur-2xl flex flex-col justify-center px-8 md:hidden"
          >
            {/* Close button in full screen drawer */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              suppressHydrationWarning
              className="absolute top-6 right-6 p-2 text-gray-300 hover:text-accent-cyan rounded-full border border-gray-800"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Circuit Background representation in Drawer */}
            <div className="absolute inset-0 opacity-10 pointer-events-none cyber-grid" />

            <div className="flex flex-col gap-6 text-left relative z-10">
              <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase">
                // Navigate Platform
              </span>
              {navItems.map((item, idx) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="text-3xl font-bold text-gray-100 hover:text-accent-cyan transition-colors"
                >
                  {item.name}
                </motion.a>
              ))}
              
              <motion.button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  if (onRegisterClick) onRegisterClick();
                }}
                suppressHydrationWarning
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="mt-8 flex items-center justify-center gap-2 w-full py-4 rounded-[16px] text-lg font-bold text-primary-dark bg-gradient-to-r from-accent-cyan to-accent-blue shadow-[0_0_20px_rgba(0,243,255,0.3)]"
              >
                Register Now <ArrowUpRight className="w-5 h-5" />
              </motion.button>
            </div>
            
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center text-xs text-gray-500 font-mono">
              <span>ACE SRKREC</span>
              <span>PRAJWALAN 2K27</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

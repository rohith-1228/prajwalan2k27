"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

// Fix 3: spring config at module scope — not recreated on every render
const SPRING_CONFIG = { damping: 40, stiffness: 400, mass: 0.4 };

// Fix 4 & 7: variants at module scope; hidden variant fully deterministic
const CURSOR_VARIANTS = {
  normal: {
    width: 32,
    height: 32,
    backgroundColor: "rgba(0, 0, 0, 0)",
    border: "1.5px solid rgba(0, 243, 255, 0.6)",
    boxShadow: "none",
    opacity: 1,
  },
  link: {
    width: 64,
    height: 64,
    backgroundColor: "rgba(0, 243, 255, 0.15)",
    border: "1px solid rgba(0, 243, 255, 1)",
    boxShadow: "0 0 20px rgba(0, 243, 255, 0.4)",
    opacity: 1,
  },
  card: {
    width: 48,
    height: 48,
    backgroundColor: "rgba(157, 78, 221, 0.1)",
    border: "1.5px solid rgba(157, 78, 221, 0.8)",
    boxShadow: "0 0 15px rgba(157, 78, 221, 0.3)",
    opacity: 1,
  },
  hidden: {
    width: 32,
    height: 32,
    backgroundColor: "rgba(0, 0, 0, 0)",
    border: "1.5px solid rgba(0, 243, 255, 0.6)",
    boxShadow: "none",
    opacity: 0,
  },
};

export default function CustomCursor() {
  // Fix 2: respect prefers-reduced-motion — disable cursor entirely
  const prefersReducedMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  // Fix 5: disable on coarse-pointer (touch) devices instead of CSS-hiding
  const isTouchDevice = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
  );

  const [hoverType, setHoverType] = useState<"normal" | "link" | "card" | "text" | "hidden">("normal");
  const [click, setClick] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Fix 1: ref tracks visibility so moveCursor never reads a stale closure value
  const isVisibleRef = useRef(false);

  // Fix 8: ref tracks last resolved hover type to skip redundant state updates
  const lastHoverTypeRef = useRef<string>("normal");

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const cursorXSpring = useSpring(cursorX, SPRING_CONFIG);
  const cursorYSpring = useSpring(cursorY, SPRING_CONFIG);

  useEffect(() => {
    // Guards already checked as refs above; bail out inside effect too
    if (prefersReducedMotion.current || isTouchDevice.current) return;

    document.body.classList.add("custom-cursor-active");

    // Fix 1: read isVisibleRef instead of the stale isVisible closure
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisibleRef.current) {
        isVisibleRef.current = true;
        setIsVisible(true);
      }
    };

    const handleMouseLeave = () => {
      isVisibleRef.current = false;
      setIsVisible(false);
      setHoverType("hidden");
    };

    const handleMouseEnter = () => {
      isVisibleRef.current = true;
      setIsVisible(true);
      setHoverType("normal");
    };

    const handleMouseDown = () => setClick(true);
    const handleMouseUp = () => setClick(false);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Fix 8: only call setHoverType when the resolved type actually changes
    const updateHoverState = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      const isInteractive = target.closest("a, button, [role='button'], input, select, textarea");
      const isCard = target.closest(".glass-card, .tilt-card");
      const next = isInteractive ? "link" : isCard ? "card" : "normal";
      if (next !== lastHoverTypeRef.current) {
        lastHoverTypeRef.current = next;
        setHoverType(next as "normal" | "link" | "card");
      }
    };

    document.addEventListener("mouseover", updateHoverState);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseover", updateHoverState);
    };
  }, [cursorX, cursorY]);

  // Fix 2 & 5: render nothing for reduced-motion or touch users
  if (prefersReducedMotion.current || isTouchDevice.current) return null;

  if (!isVisible) return null;

  return (
    <>
      {/* Lagging outer follower ring — Fix 11: aria-hidden, Fix 5: no hidden lg:block */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 rounded-full pointer-events-none z-[9999] select-none mix-blend-screen"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          ...CURSOR_VARIANTS[hoverType as keyof typeof CURSOR_VARIANTS],
          scale: hoverType === "hidden" ? 0 : click ? 0.85 : 1,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
      />
      {/* Sharp inner dot — Fix 9: backgroundColor only in initial/animate, Fix 10: explicit transition, Fix 11: aria-hidden */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[10000] select-none shadow-[0_0_8px_rgba(0,243,255,1)]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        initial={{ scale: 1, backgroundColor: "#00f3ff" }}
        animate={{
          scale: hoverType === "link" ? 1.5 : 1,
          backgroundColor: hoverType === "card" ? "#ff007f" : "#00f3ff",
        }}
        transition={{ type: "tween", duration: 0.15, ease: "easeOut" }}
      />
    </>
  );
}

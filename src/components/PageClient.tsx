"use client";

import { useState } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import CanvasBackground from "@/components/CanvasBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import WhyParticipate from "@/components/sections/WhyParticipate";
import Themes from "@/components/sections/Themes";
import PrizePool from "@/components/sections/PrizePool";
import Timeline from "@/components/sections/Timeline";
import JudgesMentors from "@/components/sections/JudgesMentors";
import Sponsors from "@/components/sections/Sponsors";
import Stats from "@/components/sections/Stats";
import Gallery from "@/components/sections/Gallery";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import RegisterModal from "@/components/RegisterModal";
import ErrorBoundary from "@/components/ErrorBoundary";

export default function PageClient() {
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);

  const openRegisterModal = () => setIsRegisterOpen(true);
  const closeRegisterModal = () => setIsRegisterOpen(false);

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#050816] text-gray-100 overflow-x-hidden font-sans">
        {/* Core Layout Experiences */}
        <CustomCursor />
        <CanvasBackground />

        {/* Navigation Head */}
        <Navbar onRegisterClick={openRegisterModal} />

        {/* Content sections stack */}
        <ErrorBoundary>
          <main className="relative z-10 flex w-full flex-col">
            <Hero onRegisterClick={openRegisterModal} />
            <About />
            <WhyParticipate />
            <Themes />
            <PrizePool />
            <Timeline />
            <JudgesMentors />
            <Stats />
            <Sponsors />
            <Gallery />
            <Testimonials />
            <FAQ />
            <Contact />
          </main>
        </ErrorBoundary>

        {/* Footer Base */}
        <Footer />

        {/* Modal overlays */}
        <ErrorBoundary>
          <RegisterModal isOpen={isRegisterOpen} onClose={closeRegisterModal} />
        </ErrorBoundary>
      </div>
    </SmoothScroll>
  );
}

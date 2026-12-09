import React, { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ContextLensStory } from "./components/ContextLensStory";
import { ConstellationSection } from "./components/ConstellationSection";
import { FeatureDioramaSection } from "./components/FeatureDioramaSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { LandingFooter } from "./components/LandingFooter";
import { PhilosophyModal } from "./components/PhilosophyModal";
import { InteractiveBackground } from "./components/InteractiveBackground";
import { soundFx } from "./utils/soundFx";

export default function App() {
  const [isPhilosophyOpen, setIsPhilosophyOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    soundFx.setEnabled(soundEnabled);
  }, [soundEnabled]);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundFx.setEnabled(next);
      if (next) soundFx.playStep();
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-[#0B0816] text-[#F5F2FF] font-sans selection:bg-[#7C5CE0] selection:text-white flex flex-col relative overflow-x-hidden">
      <InteractiveBackground />

      <Navbar
        onOpenPhilosophy={() => setIsPhilosophyOpen(true)}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
      />

      <main className="flex-1 relative z-10">
        <HeroSection />
        <ContextLensStory />
        <ConstellationSection />
        <FeatureDioramaSection />
        <FinalCtaSection />
      </main>

      <LandingFooter onOpenPhilosophy={() => setIsPhilosophyOpen(true)} />

      <PhilosophyModal
        isOpen={isPhilosophyOpen}
        onClose={() => setIsPhilosophyOpen(false)}
      />
    </div>
  );
}

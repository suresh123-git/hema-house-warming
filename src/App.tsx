import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import type { Language } from './data/invitation';
import { invitationContent } from './data/invitation';
import { JaliEntranceScreen } from './components/JaliEntranceScreen';
import { FloatingDockNav } from './components/FloatingDockNav';
import { GoldenEmbersEffect } from './components/GoldenEmbersEffect';
import { ArchHeroSection } from './components/ArchHeroSection';
import { JourneyBentoSection } from './components/JourneyBentoSection';
import { ScheduleSection } from './components/ScheduleSection';
import { VenueSplitSection } from './components/VenueSplitSection';
import { BlessingPatrikaSection } from './components/BlessingPatrikaSection';
import { CourtyardFooter } from './components/CourtyardFooter';

export const App: React.FC = () => {
  const [currentLang, setCurrentLang] = useState<Language>('en');
  const [doorsOpening, setDoorsOpening] = useState<boolean>(false);
  const [isUnveiled, setIsUnveiled] = useState<boolean>(false);
  const [entranceKey, setEntranceKey] = useState<number>(0);

  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.title = invitationContent[currentLang].metaTitle;
  }, [currentLang]);

  const handleUnveil = () => {
    setIsUnveiled(true);
  };

  const handleReplayEntrance = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setDoorsOpening(false);
    setEntranceKey((prev) => prev + 1);
    setIsUnveiled(false);
  };

  const revealMain = doorsOpening || isUnveiled;

  return (
    <div
      className={`min-h-screen bg-[#FCFBF8] text-[#223833] flex flex-col relative overflow-x-clip ${
        !isUnveiled ? 'h-[100dvh] overflow-hidden' : ''
      }`}
    >
      {/* Screen 1: Interactive Diya Ignition & 3D Swinging Brass Jali Doors */}
      {!isUnveiled && (
        <JaliEntranceScreen
          key={entranceKey}
          currentLang={currentLang}
          onLanguageChange={setCurrentLang}
          onDoorsOpening={() => setDoorsOpening(true)}
          onUnveil={handleUnveil}
        />
      )}

      {/* Fixed ambient overlays mounted after reveal */}
      {isUnveiled && <GoldenEmbersEffect />}

      {isUnveiled && (
        <FloatingDockNav
          currentLang={currentLang}
          onLanguageChange={setCurrentLang}
          onReplayEntrance={handleReplayEntrance}
        />
      )}

      {/* Screen 2: Main Page slowly sharpens from blur into crisp focus as the doors open */}
      <motion.main
        id="main-content"
        initial={false}
        animate={{
          opacity: revealMain ? 1 : 0,
          filter: revealMain ? 'blur(0px)' : 'blur(18px)',
          scale: revealMain ? 1 : 0.97,
        }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className={`flex-1 w-full ${!revealMain ? 'pointer-events-none' : ''}`}
      >
        <ArchHeroSection currentLang={currentLang} />
        <JourneyBentoSection currentLang={currentLang} />
        <ScheduleSection currentLang={currentLang} />
        <VenueSplitSection currentLang={currentLang} />
        <BlessingPatrikaSection currentLang={currentLang} />
      </motion.main>

      <motion.div
        initial={false}
        animate={{
          opacity: revealMain ? 1 : 0,
          filter: revealMain ? 'blur(0px)' : 'blur(14px)',
        }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <CourtyardFooter
          currentLang={currentLang}
          onReplayEntrance={handleReplayEntrance}
        />
      </motion.div>
    </div>
  );
};

export default App;

import React, { useState, useEffect, useRef } from 'react';
import type { Language } from './data/invitation';
import { EVENT_CONFIG, invitationContent } from './data/invitation';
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
  const [isUnveiled, setIsUnveiled] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    document.documentElement.lang = currentLang;
    document.title = invitationContent[currentLang].metaTitle;
  }, [currentLang]);

  useEffect(() => {
    const audio = new Audio(EVENT_CONFIG.audioSrc);
    audio.loop = true;
    audio.volume = 0.25;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const handleToggleAudio = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlayingAudio) {
      audio.pause();
      setIsPlayingAudio(false);
    } else {
      try {
        await audio.play();
        setIsPlayingAudio(true);
      } catch {
        setIsPlayingAudio(false);
      }
    }
  };

  const handleUnveil = () => {
    setIsUnveiled(true);
    const audio = audioRef.current;
    if (audio && !isPlayingAudio) {
      audio
        .play()
        .then(() => setIsPlayingAudio(true))
        .catch(() => setIsPlayingAudio(false));
    }
  };

  const handleReplayEntrance = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsUnveiled(false);
  };

  return (
    <div className="min-h-screen bg-[#0B242B] text-[#17282E] flex flex-col relative">
      {/* Screen 1: Interactive Diya Ignition & Sliding Brass Jali Entrance */}
      <JaliEntranceScreen
        currentLang={currentLang}
        onLanguageChange={setCurrentLang}
        isOpen={isUnveiled}
        onUnveil={handleUnveil}
      />

      {/* Screen 2: Unveiled Courtyard Invitation */}
      <div
        className={`flex flex-col flex-1 w-full transition-opacity duration-700 ${
          isUnveiled ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        {isUnveiled && <GoldenEmbersEffect />}

        {isUnveiled && (
          <FloatingDockNav
            currentLang={currentLang}
            onLanguageChange={setCurrentLang}
            isPlayingAudio={isPlayingAudio}
            onToggleAudio={handleToggleAudio}
            onReplayEntrance={handleReplayEntrance}
          />
        )}

        <main id="main-content" className="flex-1 w-full">
          <ArchHeroSection currentLang={currentLang} />
          <JourneyBentoSection currentLang={currentLang} />
          <ScheduleSection currentLang={currentLang} />
          <VenueSplitSection currentLang={currentLang} />
          <BlessingPatrikaSection currentLang={currentLang} />
        </main>

        <CourtyardFooter
          currentLang={currentLang}
          onReplayEntrance={handleReplayEntrance}
        />
      </div>
    </div>
  );
};

export default App;

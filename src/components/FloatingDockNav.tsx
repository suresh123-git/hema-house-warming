import React, { useState, useEffect } from 'react';
import {
  Home,
  BookOpen,
  CalendarDays,
  MapPin,
  HeartHandshake,
  Volume2,
  VolumeX,
  RotateCcw,
} from 'lucide-react';
import type { Language } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest } from './TempleMotifs';

interface FloatingDockNavProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  onReplayEntrance: () => void;
}

type SectionKey = 'hero' | 'journey' | 'schedule' | 'venue' | 'blessings';

export const FloatingDockNav: React.FC<FloatingDockNavProps> = ({
  currentLang,
  onLanguageChange,
  isPlayingAudio,
  onToggleAudio,
  onReplayEntrance,
}) => {
  const navCopy = invitationContent[currentLang].nav;
  const [activeSection, setActiveSection] = useState<SectionKey>('hero');
  const isTe = currentLang === 'te';

  useEffect(() => {
    const sections: SectionKey[] = ['hero', 'journey', 'schedule', 'venue', 'blessings'];

    const onScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.35;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const bottom = top + el.offsetHeight;
          if (marker >= top && marker < bottom) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: SectionKey) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const dockItems: Array<{ id: SectionKey; label: string; icon: React.ReactNode }> = [
    { id: 'hero', label: navCopy.hero, icon: <Home size={16} /> },
    { id: 'journey', label: navCopy.journey, icon: <BookOpen size={16} /> },
    { id: 'schedule', label: navCopy.schedule, icon: <CalendarDays size={16} /> },
    { id: 'venue', label: navCopy.venue, icon: <MapPin size={16} /> },
    { id: 'blessings', label: navCopy.blessings, icon: <HeartHandshake size={16} /> },
  ];

  return (
    <>
      {/* Top Floating Corner Controls (No full-width sticky navbar!) */}
      <div className="fixed top-4 inset-x-4 z-40 flex items-center justify-between pointer-events-none">
        {/* Top-Left Minimal Family Crest */}
        <button
          type="button"
          onClick={() => jumpTo('hero')}
          className="pointer-events-auto cursor-pointer flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#0B242B]/80 backdrop-blur-md border border-[#D8B467]/40 text-[#FAF7F0] shadow-lg hover:border-[#D8B467] transition-all"
        >
          <LotusCrest className="w-5 h-5 text-[#D8B467]" />
          <span
            className={`${
              isTe ? 'font-te-serif text-xs sm:text-sm' : 'font-crest text-xs sm:text-sm'
            } tracking-wider font-semibold`}
          >
            {navCopy.crest}
          </span>
        </button>

        {/* Top-Right Language + Flute Audio + Replay Utility Capsule */}
        <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 px-2 py-1.5 rounded-full bg-[#0B242B]/80 backdrop-blur-md border border-[#D8B467]/40 shadow-lg">
          {/* 2-Language Segmented Pill: EN | తెలుగు */}
          <div className="flex items-center bg-[#07181D]/90 p-0.5 rounded-full border border-[#D8B467]/25">
            {(
              [
                { code: 'en', label: 'EN', font: 'font-ui' },
                { code: 'te', label: 'తెలుగు', font: 'font-te-sans' },
              ] as const
            ).map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => onLanguageChange(lang.code)}
                className={`cursor-pointer px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all ${lang.font} ${
                  currentLang === lang.code
                    ? 'bg-[#D8B467] text-[#0B242B]'
                    : 'text-[#FAF7F0]/75 hover:text-[#FAF7F0]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Audio Play / Mute Button */}
          <button
            type="button"
            onClick={onToggleAudio}
            title={isPlayingAudio ? navCopy.musicOn : navCopy.musicOff}
            aria-label={isPlayingAudio ? navCopy.musicOn : navCopy.musicOff}
            className={`cursor-pointer p-2 rounded-full transition-colors ${
              isPlayingAudio
                ? 'bg-[#D98B28] text-[#0B242B]'
                : 'text-[#E8C574] hover:bg-[#123640]'
            }`}
          >
            {isPlayingAudio ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {/* Replay Entrance Button */}
          <button
            type="button"
            onClick={onReplayEntrance}
            title={navCopy.replay}
            aria-label={navCopy.replay}
            className="cursor-pointer p-2 rounded-full text-[#E8C574] hover:bg-[#123640] transition-colors"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </div>

      {/* Bottom Floating Glassmorphic Navigation Dock */}
      <nav
        aria-label="Primary Section Navigation"
        className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]"
      >
        <div className="flex items-center gap-1 sm:gap-1.5 px-2 py-1.5 rounded-full bg-[#0B242B]/88 backdrop-blur-xl border border-[#D8B467]/45 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
          {dockItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`cursor-pointer flex items-center gap-1.5 px-3 sm:px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                  isTe ? 'font-te-sans' : 'font-ui'
                } ${
                  isActive
                    ? 'bg-gradient-to-r from-[#D8B467] to-[#E8C574] text-[#0B242B] shadow-sm'
                    : 'text-[#FAF7F0]/75 hover:text-[#FAF7F0] hover:bg-[#123640]/80'
                }`}
              >
                {item.icon}
                <span className={isActive ? 'inline' : 'hidden md:inline'}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

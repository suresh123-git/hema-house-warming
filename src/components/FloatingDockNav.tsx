import React, { useState, useEffect } from 'react';
import {
  Home,
  BookOpen,
  CalendarDays,
  MapPin,
  HeartHandshake,
  RotateCcw,
} from 'lucide-react';
import type { Language } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest } from './TempleMotifs';

interface FloatingDockNavProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onReplayEntrance: () => void;
}

type SectionKey = 'hero' | 'journey' | 'schedule' | 'venue' | 'blessings';

export const FloatingDockNav: React.FC<FloatingDockNavProps> = ({
  currentLang,
  onLanguageChange,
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
      {/* Top Floating Corner Controls */}
      <div className="fixed top-3 sm:top-4 inset-x-3 sm:inset-x-4 z-40 flex items-center justify-between gap-2 pointer-events-none">
        {/* Top-Left Minimal Family Crest */}
        <button
          type="button"
          onClick={() => jumpTo('hero')}
          className="pointer-events-auto cursor-pointer flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white/88 backdrop-blur-md border border-[#C69749]/50 text-[#1F4239] shadow-[0_6px_20px_rgba(31,66,57,0.1)] hover:border-[#C69749] transition-all shrink-0"
        >
          <LotusCrest className="w-4 h-4 sm:w-5 sm:h-5 text-[#C69749]" />
          <span
            className={`${
              isTe ? 'font-te-serif text-xs sm:text-sm' : 'font-crest text-xs sm:text-sm'
            } tracking-wider font-semibold`}
          >
            {navCopy.crest}
          </span>
        </button>

        {/* Top-Right Language + Replay Utility Capsule */}
        <div className="pointer-events-auto flex items-center gap-1 sm:gap-2 px-1.5 sm:px-2 py-1 sm:py-1.5 rounded-full bg-white/88 backdrop-blur-md border border-[#C69749]/50 shadow-[0_6px_20px_rgba(31,66,57,0.1)] shrink-0">
          {/* 2-Language Segmented Pill: EN | తెలుగు */}
          <div className="flex items-center bg-[#EAF1EC] p-0.5 rounded-full border border-[#C69749]/35">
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
                className={`cursor-pointer px-2 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all ${lang.font} ${
                  currentLang === lang.code
                    ? 'bg-[#2E5B4F] text-[#FCFBF8] shadow-xs'
                    : 'text-[#536B65] hover:text-[#1F4239]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Replay Entrance Button */}
          <button
            type="button"
            onClick={onReplayEntrance}
            title={navCopy.replay}
            aria-label={navCopy.replay}
            className="cursor-pointer p-1.5 sm:p-2 rounded-full text-[#2E5B4F] hover:bg-[#EAF1EC] transition-colors"
          >
            <RotateCcw size={14} className="sm:w-[15px] sm:h-[15px]" />
          </button>
        </div>
      </div>

      {/* Bottom Floating Glassmorphic Navigation Dock */}
      <nav
        aria-label="Primary Section Navigation"
        className="fixed bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[96vw]"
      >
        <div className="flex items-center gap-0.5 sm:gap-1.5 px-1.5 sm:px-2 py-1.5 rounded-full bg-white/90 backdrop-blur-xl border border-[#C69749]/50 shadow-[0_12px_36px_rgba(31,66,57,0.16)]">
          {dockItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`cursor-pointer flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-2 rounded-full text-[11px] sm:text-xs font-semibold whitespace-nowrap transition-all duration-200 ${
                  isTe ? 'font-te-sans' : 'font-ui'
                } ${
                  isActive
                    ? 'bg-[#2E5B4F] text-[#FCFBF8] shadow-sm'
                    : 'text-[#536B65] hover:text-[#1F4239] hover:bg-[#EAF1EC]'
                }`}
              >
                {item.icon}
                <span className={isActive ? 'inline max-w-[88px] sm:max-w-none truncate' : 'hidden md:inline'}>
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

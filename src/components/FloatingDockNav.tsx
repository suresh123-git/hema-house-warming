import React, { useState, useEffect } from 'react';
import {
  Home,
  BookOpen,
  CalendarDays,
  MapPin,
  HeartHandshake,
  RotateCcw,
  Sun,
  Moon,
} from 'lucide-react';
import type { Language, ThemeMode } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest } from './TempleMotifs';

interface FloatingDockNavProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onReplayEntrance: () => void;
}

type SectionKey = 'hero' | 'journey' | 'schedule' | 'venue' | 'blessings';

export const FloatingDockNav: React.FC<FloatingDockNavProps> = ({
  currentLang,
  onLanguageChange,
  theme,
  onToggleTheme,
  onReplayEntrance,
}) => {
  const navCopy = invitationContent[currentLang].nav;
  const [activeSection, setActiveSection] = useState<SectionKey>('hero');
  const isTe = currentLang === 'te';
  const isDark = theme === 'dark';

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

  const themeTitle = isDark ? navCopy.switchToLight : navCopy.switchToDark;

  return (
    <>
      {/* Top Floating Corner Controls */}
      <div className="fixed top-3 sm:top-4 inset-x-3 sm:inset-x-4 z-40 flex items-center justify-between gap-2 pointer-events-none">
        {/* Top-Left Minimal Family Crest */}
        <button
          type="button"
          onClick={() => jumpTo('hero')}
          className={`pointer-events-auto cursor-pointer flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-full backdrop-blur-md transition-all shrink-0 ${
            isDark
              ? 'bg-[#0B242B]/85 border border-[#D8B467]/40 text-[#FAF7F0] shadow-lg hover:border-[#D8B467]'
              : 'bg-white/88 border border-[#C69749]/50 text-[#1F4239] shadow-[0_6px_20px_rgba(31,66,57,0.1)] hover:border-[#C69749]'
          }`}
        >
          <LotusCrest
            className={`w-4 h-4 sm:w-5 sm:h-5 ${isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}`}
          />
          <span
            className={`${
              isTe ? 'font-te-serif text-xs sm:text-sm' : 'font-crest text-xs sm:text-sm'
            } tracking-wider font-semibold`}
          >
            {navCopy.crest}
          </span>
        </button>

        {/* Top-Right Language + Theme + Replay Utility Capsule */}
        <div
          className={`pointer-events-auto flex items-center gap-1 sm:gap-1.5 px-1.5 sm:px-2 py-1 sm:py-1.5 rounded-full backdrop-blur-md transition-all shrink-0 ${
            isDark
              ? 'bg-[#0B242B]/85 border border-[#D8B467]/40 shadow-lg'
              : 'bg-white/88 border border-[#C69749]/50 shadow-[0_6px_20px_rgba(31,66,57,0.1)]'
          }`}
        >
          {/* 2-Language Segmented Pill: EN | తెలుగు */}
          <div
            className={`flex items-center p-0.5 rounded-full border ${
              isDark
                ? 'bg-[#07181D]/90 border-[#D8B467]/25'
                : 'bg-[#EAF1EC] border-[#C69749]/35'
            }`}
          >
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
                    ? isDark
                      ? 'bg-[#D8B467] text-[#0B242B]'
                      : 'bg-[#2E5B4F] text-[#FCFBF8] shadow-xs'
                    : isDark
                    ? 'text-[#FAF7F0]/75 hover:text-[#FAF7F0]'
                    : 'text-[#536B65] hover:text-[#1F4239]'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={themeTitle}
            aria-label={themeTitle}
            className={`cursor-pointer p-1.5 sm:p-2 rounded-full transition-colors ${
              isDark
                ? 'text-[#E8C574] hover:bg-[#123640]'
                : 'text-[#2E5B4F] hover:bg-[#EAF1EC]'
            }`}
          >
            {isDark ? (
              <Sun size={14} className="sm:w-[15px] sm:h-[15px]" />
            ) : (
              <Moon size={14} className="sm:w-[15px] sm:h-[15px]" />
            )}
          </button>

          {/* Replay Entrance Button */}
          <button
            type="button"
            onClick={onReplayEntrance}
            title={navCopy.replay}
            aria-label={navCopy.replay}
            className={`cursor-pointer p-1.5 sm:p-2 rounded-full transition-colors ${
              isDark
                ? 'text-[#E8C574] hover:bg-[#123640]'
                : 'text-[#2E5B4F] hover:bg-[#EAF1EC]'
            }`}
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
        <div
          className={`flex items-center gap-0.5 sm:gap-1.5 px-1.5 sm:px-2 py-1.5 rounded-full backdrop-blur-xl border transition-all ${
            isDark
              ? 'bg-[#0B242B]/90 border-[#D8B467]/45 shadow-[0_12px_36px_rgba(0,0,0,0.45)]'
              : 'bg-white/90 border-[#C69749]/50 shadow-[0_12px_36px_rgba(31,66,57,0.16)]'
          }`}
        >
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
                    ? isDark
                      ? 'bg-gradient-to-r from-[#D8B467] to-[#E8C574] text-[#0B242B] shadow-sm'
                      : 'bg-[#2E5B4F] text-[#FCFBF8] shadow-sm'
                    : isDark
                    ? 'text-[#FAF7F0]/75 hover:text-[#FAF7F0] hover:bg-[#123640]/80'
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

import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import type { Language } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest, KolamArchDivider } from './TempleMotifs';

interface JaliEntranceScreenProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  isOpen: boolean;
  onUnveil: () => void;
}

/**
 * Interactive Brass Diya + Sliding Jali Lattice Screen Reveal
 */
export const JaliEntranceScreen: React.FC<JaliEntranceScreenProps> = ({
  currentLang,
  onLanguageChange,
  isOpen,
  onUnveil,
}) => {
  const copy = invitationContent[currentLang].entrance;
  const [lampLit, setLampLit] = useState(false);
  const [screensParted, setScreensParted] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setLampLit(false);
      setScreensParted(false);
      setUnmounted(false);
    } else if (!lampLit && !screensParted) {
      setUnmounted(true);
    }
  }, [isOpen, lampLit, screensParted]);

  const handleIgniteAndEnter = useCallback(() => {
    if (lampLit || screensParted) return;
    setLampLit(true);

    setTimeout(() => {
      setScreensParted(true);
    }, 450);

    setTimeout(() => {
      onUnveil();
    }, 1250);

    setTimeout(() => {
      setUnmounted(true);
    }, 1900);
  }, [lampLit, screensParted, onUnveil]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!isOpen && !lampLit && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleIgniteAndEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, lampLit, handleIgniteAndEnter]);

  if (unmounted) return null;

  const isTe = currentLang === 'te';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Gruha Pravesham Invitation Entrance"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#07181D] text-[#FAF7F0] transition-opacity duration-700 ${
        screensParted ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {/* Underlying golden courtyard glow revealed as Jali panels slide apart */}
      <div
        className="absolute inset-0 transition-transform duration-1000 ease-out"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(217, 139, 40, 0.35) 0%, rgba(18, 54, 64, 0.9) 48%, #07181D 100%)',
          transform: screensParted ? 'scale(1.12)' : 'scale(1)',
        }}
      />

      {/* Left Sliding Carved Brass & Peacock Jali Panel */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 bg-[#0B242B] jali-grid-bg border-r-2 border-[#D8B467]/50 shadow-[inset_-30px_0_60px_rgba(0,0,0,0.65)] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: screensParted ? 'translateX(-102%)' : 'translateX(0)',
        }}
      >
        {/* Decorative vertical gold arch border */}
        <div className="absolute inset-y-6 right-4 w-3 border-r border-l border-[#D8B467]/25 hidden sm:block" />
      </div>

      {/* Right Sliding Carved Brass & Peacock Jali Panel */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 bg-[#0B242B] jali-grid-bg border-l-2 border-[#D8B467]/50 shadow-[inset_30px_0_60px_rgba(0,0,0,0.65)] transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{
          transform: screensParted ? 'translateX(102%)' : 'translateX(0)',
        }}
      >
        <div className="absolute inset-y-6 left-4 w-3 border-r border-l border-[#D8B467]/25 hidden sm:block" />
      </div>

      {/* Top Language Pill on Entrance */}
      <div
        className={`absolute top-5 right-5 z-30 flex items-center bg-[#07181D]/85 backdrop-blur-md p-1 rounded-full border border-[#D8B467]/40 transition-opacity duration-300 ${
          lampLit ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {(
          [
            { code: 'en', label: 'EN', font: 'font-ui' },
            { code: 'te', label: 'తెలుగు', font: 'font-te-sans' },
          ] as const
        ).map((item) => (
          <button
            key={item.code}
            type="button"
            onClick={() => onLanguageChange(item.code)}
            className={`cursor-pointer px-3 py-1 rounded-full text-xs font-semibold transition-all ${item.font} ${
              currentLang === item.code
                ? 'bg-[#D8B467] text-[#0B242B]'
                : 'text-[#FAF7F0]/75 hover:text-[#FAF7F0]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Center Scalloped Archway Medallion */}
      <div
        className={`relative z-20 mx-4 w-full max-w-lg rounded-t-[14rem] rounded-b-3xl bg-gradient-to-b from-[#123640]/95 via-[#0E2B33]/95 to-[#091D23]/98 border border-[#D8B467]/55 px-6 sm:px-10 pt-10 pb-9 text-center shadow-[0_24px_80px_rgba(0,0,0,0.75)] transition-all duration-500 ${
          screensParted ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Inner hairline gold arch border */}
        <div className="pointer-events-none absolute inset-2.5 rounded-t-[13.2rem] rounded-b-2xl border border-[#D8B467]/25" />

        {/* Lotus Emblem */}
        <div className="flex justify-center text-[#D8B467] mb-3">
          <LotusCrest className="w-11 h-11" />
        </div>

        {/* Auspicious Sanskrit Verse */}
        <p className="font-te-serif text-xs sm:text-sm text-[#E8C574] tracking-wide mb-2">
          {copy.sanskritVerse}
        </p>

        <p
          className={`${
            isTe ? 'font-te-sans' : 'font-ui'
          } text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#FAF7F0]/75 mb-4`}
        >
          {copy.familyBanner}
        </p>

        {/* Main Title */}
        <h1
          className={`${
            isTe ? 'font-te-serif text-2xl sm:text-4xl' : 'font-editorial text-3xl sm:text-4xl'
          } text-[#FAF7F0] font-semibold leading-snug tracking-tight`}
        >
          {copy.heading.split('\n').map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i === 0 && <br />}
            </React.Fragment>
          ))}
        </h1>

        <KolamArchDivider className="text-[#D8B467] my-4" />

        <p
          className={`${
            isTe ? 'font-te-sans' : 'font-ui'
          } text-xs sm:text-sm text-[#FAF7F0]/90 font-medium`}
        >
          {copy.hostsLine}
        </p>

        <div className="inline-flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full bg-[#07181D]/70 border border-[#D8B467]/35">
          <span
            className={`${
              isTe ? 'font-te-sans' : 'font-ui'
            } text-[11px] sm:text-xs text-[#E8C574] font-medium`}
          >
            {copy.dateChip}
          </span>
        </div>

        {/* Interactive Diya Ignition Trigger */}
        <div className="mt-7 flex flex-col items-center">
          <button
            id="ignite-lamp-btn"
            type="button"
            onClick={handleIgniteAndEnter}
            disabled={lampLit}
            className="group relative cursor-pointer inline-flex flex-col items-center gap-3 focus:outline-none"
          >
            {/* Pulsing golden halo behind diya */}
            <div className="relative flex items-center justify-center w-20 h-20 rounded-full bg-[#07181D] border border-[#D8B467]/60 shadow-[0_0_25px_rgba(216,180,103,0.28)] group-hover:shadow-[0_0_36px_rgba(217,139,40,0.6)] transition-all duration-300 group-hover:scale-105">
              <span
                className={`absolute inset-0 rounded-full border border-[#D98B28]/50 animate-pulse-halo ${
                  lampLit ? 'scale-150 opacity-0 bg-[#D98B28]/30' : ''
                }`}
              />

              {/* Traditional Brass Diya Icon */}
              <svg viewBox="0 0 48 48" className="w-12 h-12">
                {/* Flame */}
                <path
                  d="M24 6C24 6 31 15 31 21C31 24.8 27.9 27.5 24 27.5C20.1 27.5 17 24.8 17 21C17 15 24 6 24 6Z"
                  fill={lampLit ? '#FFF3B0' : '#E59A33'}
                  className="animate-sacred-flame"
                />
                <path
                  d="M24 12C24 12 27.5 17 27.5 21.5C27.5 23.8 25.9 25.5 24 25.5C22.1 25.5 20.5 23.8 20.5 21.5C20.5 17 24 12 24 12Z"
                  fill="#FFFBEB"
                />
                {/* Brass Bowl */}
                <path
                  d="M9 28C11 36 17 39 24 39C31 39 37 36 39 28H9Z"
                  fill="#D8B467"
                  stroke="#8D6C2A"
                  strokeWidth="1.2"
                />
                <ellipse cx="24" cy="28" rx="15" ry="3" fill="#E8C574" />
                <rect x="20" y="39" width="8" height="3" rx="1" fill="#B68F40" />
                <ellipse cx="24" cy="43" rx="10" ry="2.2" fill="#D8B467" />
              </svg>
            </div>

            <span
              className={`${
                isTe ? 'font-te-sans' : 'font-ui'
              } inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#D8B467] via-[#E8C574] to-[#D8B467] text-[#0B242B] font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_24px_rgba(216,180,103,0.3)] group-hover:shadow-[0_10px_30px_rgba(217,139,40,0.5)] transition-all`}
            >
              <Sparkles size={15} />
              <span>{copy.ctaLabel}</span>
            </span>
          </button>

          <p
            className={`${
              isTe ? 'font-te-sans' : 'font-ui'
            } text-[11px] text-[#FAF7F0]/55 mt-3`}
          >
            {copy.hint}
          </p>
        </div>
      </div>
    </div>
  );
};

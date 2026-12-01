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
 * Interactive Brass Diya + 3D Swinging Jali Lattice Door Reveal
 */
export const JaliEntranceScreen: React.FC<JaliEntranceScreenProps> = ({
  currentLang,
  onLanguageChange,
  isOpen,
  onUnveil,
}) => {
  const copy = invitationContent[currentLang].entrance;
  const [lampLit, setLampLit] = useState(false);
  const [doorsSwung, setDoorsSwung] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setLampLit(false);
      setDoorsSwung(false);
      setUnmounted(false);
    } else if (!lampLit && !doorsSwung) {
      setUnmounted(true);
    }
  }, [isOpen, lampLit, doorsSwung]);

  const handleIgniteAndEnter = useCallback(() => {
    if (lampLit || doorsSwung) return;
    setLampLit(true);

    setTimeout(() => {
      setDoorsSwung(true);
    }, 350);

    setTimeout(() => {
      onUnveil();
    }, 1550);

    setTimeout(() => {
      setUnmounted(true);
    }, 2200);
  }, [lampLit, doorsSwung, onUnveil]);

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
        doorsSwung ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
      style={{
        transitionDelay: doorsSwung ? '950ms' : '0ms',
      }}
    >
      {/* Warm golden threshold glow revealed behind the swinging Jali doors */}
      <div
        className="absolute inset-0 transition-all duration-1000 ease-out"
        style={{
          background: doorsSwung
            ? 'radial-gradient(circle at 50% 48%, rgba(248, 208, 130, 0.72) 0%, rgba(217, 139, 40, 0.42) 38%, rgba(18, 54, 64, 0.92) 72%, #07181D 100%)'
            : 'radial-gradient(circle at 50% 48%, rgba(217, 139, 40, 0.25) 0%, rgba(18, 54, 64, 0.85) 52%, #07181D 100%)',
          transform: doorsSwung ? 'scale(1.15)' : 'scale(1)',
        }}
      />

      {/* Vertical light beam streaming through the parting door seam */}
      <div
        className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-24 sm:w-48 blur-2xl transition-all duration-1000"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,243,176,0.2) 0%, rgba(248,208,130,0.85) 50%, rgba(255,243,176,0.2) 100%)',
          opacity: doorsSwung ? 0.95 : 0,
          transform: doorsSwung ? 'scaleX(2.4)' : 'scaleX(0.2)',
        }}
      />

      {/* 3D Perspective Stage for Double Swinging Jali Doors */}
      <div
        className="absolute inset-0 flex"
        style={{
          perspective: '1500px',
          perspectiveOrigin: '50% 50%',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* LEFT 3D SWINGING JALI DOOR */}
        <div
          className="relative w-1/2 h-full bg-[#0B242B] jali-grid-bg border-r-2 border-[#D8B467]/70"
          style={{
            transformOrigin: 'left center',
            transformStyle: 'preserve-3d',
            transform: doorsSwung ? 'rotateY(-108deg) translateZ(8px)' : 'rotateY(0deg)',
            transition: 'transform 1.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 1.45s ease',
            boxShadow: doorsSwung
              ? '-24px 0 55px rgba(0, 0, 0, 0.75)'
              : 'inset -30px 0 60px rgba(0, 0, 0, 0.55)',
          }}
        >
          {/* Carved Brass Vertical Frame & Door Pull */}
          <div className="absolute inset-y-6 right-3 sm:right-5 w-2.5 sm:w-3.5 border-x border-[#D8B467]/35" />
          <div className="hidden sm:flex absolute right-7 top-1/2 -translate-y-1/2 w-3 h-16 rounded-full border border-[#D8B467]/70 bg-gradient-to-b from-[#E8C574] via-[#D8B467] to-[#8D6C2A] shadow-md" />
          {/* Door shadow shading as it swings */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/55 to-transparent transition-opacity duration-1000"
            style={{ opacity: doorsSwung ? 0.75 : 0 }}
          />
        </div>

        {/* RIGHT 3D SWINGING JALI DOOR */}
        <div
          className="relative w-1/2 h-full bg-[#0B242B] jali-grid-bg border-l-2 border-[#D8B467]/70"
          style={{
            transformOrigin: 'right center',
            transformStyle: 'preserve-3d',
            transform: doorsSwung ? 'rotateY(108deg) translateZ(8px)' : 'rotateY(0deg)',
            transition: 'transform 1.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 1.45s ease',
            boxShadow: doorsSwung
              ? '24px 0 55px rgba(0, 0, 0, 0.75)'
              : 'inset 30px 0 60px rgba(0, 0, 0, 0.55)',
          }}
        >
          {/* Carved Brass Vertical Frame & Door Pull */}
          <div className="absolute inset-y-6 left-3 sm:left-5 w-2.5 sm:w-3.5 border-x border-[#D8B467]/35" />
          <div className="hidden sm:flex absolute left-7 top-1/2 -translate-y-1/2 w-3 h-16 rounded-full border border-[#D8B467]/70 bg-gradient-to-b from-[#E8C574] via-[#D8B467] to-[#8D6C2A] shadow-md" />
          {/* Door shadow shading as it swings */}
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/55 to-transparent transition-opacity duration-1000"
            style={{ opacity: doorsSwung ? 0.75 : 0 }}
          />
        </div>
      </div>

      {/* Top Language Pill on Entrance */}
      <div
        className={`absolute top-5 right-5 z-30 flex items-center bg-[#07181D]/85 backdrop-blur-md p-1 rounded-full border border-[#D8B467]/40 transition-opacity duration-300 ${
          lampLit ? 'opacity-0 pointer-events-none' : 'opacity-100'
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
          doorsSwung ? 'scale-90 opacity-0 pointer-events-none' : 'scale-100 opacity-100'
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

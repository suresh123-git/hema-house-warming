import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { Language } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest, KolamArchDivider } from './TempleMotifs';

interface JaliEntranceScreenProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  onDoorsOpening?: () => void;
  onUnveil: () => void;
}

interface CarvedJaliDoorLeafProps {
  side: 'left' | 'right';
  doorsSwung: boolean;
}

/**
 * Sunlit Pearl-Ivory & Celadon Carved Jali Door Leaf animated in 3D via Framer Motion
 */
const CarvedJaliDoorLeaf: React.FC<CarvedJaliDoorLeafProps> = ({ side, doorsSwung }) => {
  const isLeft = side === 'left';

  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: doorsSwung ? (isLeft ? -105 : 105) : 0 }}
      transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-1/2 h-full bg-gradient-to-b from-[#315D51] via-[#24493F] to-[#19362E] ${
        isLeft ? 'border-r-2 border-[#DFB96E]' : 'border-l-2 border-[#DFB96E]'
      }`}
      style={{
        transformOrigin: isLeft ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        boxShadow: doorsSwung
          ? isLeft
            ? '18px 0 40px rgba(31, 66, 57, 0.35)'
            : '-18px 0 40px rgba(31, 66, 57, 0.35)'
          : 'inset 0 0 32px rgba(24, 52, 45, 0.28)',
      }}
    >
      {/* Outer Champagne-Gold Molding Frame */}
      <div className="pointer-events-none absolute inset-1.5 sm:inset-4 border-2 border-[#DFB96E]/85 rounded-sm flex flex-col gap-2 sm:gap-4 p-1.5 sm:p-3.5">
        {/* Upper Arched Carved Gold & Warm Ivory Jali Filigree Panel */}
        <div className="relative flex-1 rounded-t-full border-2 border-[#DFB96E]/80 bg-gradient-to-b from-[#FBF6EC] via-[#F4EAD8] to-[#E6EFE9] overflow-hidden shadow-inner">
          {/* Warm sunlit glow inside arch */}
          <div
            className="absolute inset-0 opacity-85"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(255, 240, 198, 0.75) 0%, rgba(198, 151, 73, 0.16) 55%, transparent 80%)',
            }}
          />

          {/* Fine Gold Geometric Jali SVG Lattice */}
          <svg
            className="absolute inset-0 w-full h-full opacity-65"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id={`jali-filigree-${side}`}
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M18 0 L36 18 L18 36 L0 18 Z"
                  fill="none"
                  stroke="#C69749"
                  strokeWidth="0.85"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="6"
                  fill="none"
                  stroke="#2E5B4F"
                  strokeWidth="0.6"
                  opacity="0.5"
                />
                <circle cx="18" cy="18" r="1.6" fill="#B85364" opacity="0.65" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#jali-filigree-${side})`} />
          </svg>

          {/* Inner Gold Arch Hairline */}
          <div className="absolute inset-2 rounded-t-full border border-[#C69749]/45" />

          {/* Central Brass & Lotus-Rose Rosette */}
          <div className="absolute inset-0 flex items-center justify-center opacity-85">
            <div className="w-12 h-12 sm:w-20 sm:h-20 rounded-full border-2 border-[#C69749] bg-[#FCFBF8]/85 flex items-center justify-center shadow-[0_4px_18px_rgba(31,66,57,0.16)]">
              <div className="w-7 h-7 sm:w-11 sm:h-11 rotate-45 border border-[#2E5B4F]/60 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-[#B85364]" />
              </div>
            </div>
          </div>
        </div>

        {/* Lower Carved Coffered Panel */}
        <div className="relative h-[32%] border border-[#DFB96E]/75 bg-gradient-to-b from-[#284D43] to-[#19352D] flex items-center justify-center shadow-inner">
          <div className="absolute inset-2 border border-[#DFB96E]/40" />
          <div className="w-7 h-7 sm:w-11 sm:h-11 rotate-45 border border-[#DFB96E]/80 bg-[#DFB96E]/15 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#DFB96E]" />
          </div>
        </div>
      </div>

      {/* Ornate Brass Door Pull / Handle near the center seam */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          isLeft ? 'right-2 sm:right-6' : 'left-2 sm:left-6'
        } flex flex-col items-center gap-1`}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#F2D593] border border-[#9E722A]" />
        <div className="w-2 sm:w-2.5 h-10 sm:h-16 rounded-full bg-gradient-to-b from-[#FFF3D1] via-[#DFB96E] to-[#9E722A] border border-[#8F6522] shadow-[0_2px_10px_rgba(0,0,0,0.3)]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#F2D593] border border-[#9E722A]" />
      </div>

      {/* Subtle Depth Shading as Door Swings */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: doorsSwung ? 0.45 : 0 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className={`pointer-events-none absolute inset-0 ${
          isLeft
            ? 'bg-gradient-to-r from-[#16312A]/65 via-[#16312A]/20 to-transparent'
            : 'bg-gradient-to-l from-[#16312A]/65 via-[#16312A]/20 to-transparent'
        }`}
      />
    </motion.div>
  );
};

interface EntrancePetalItem {
  id: number;
  side: 'left' | 'right';
  offset: string;
  variant: 'marigold' | 'ivory' | 'lotus' | 'sage';
  size: number;
  duration: string;
  delay: string;
}

const ENTRANCE_PETALS: EntrancePetalItem[] = [
  { id: 1, side: 'left', offset: '3%', variant: 'marigold', size: 17, duration: '9.5s', delay: '-2.1s' },
  { id: 2, side: 'left', offset: '7%', variant: 'lotus', size: 15, duration: '11.8s', delay: '-6.4s' },
  { id: 3, side: 'left', offset: '11%', variant: 'ivory', size: 16, duration: '10.2s', delay: '-4.0s' },
  { id: 4, side: 'left', offset: '15%', variant: 'sage', size: 14, duration: '12.4s', delay: '-8.5s' },
  { id: 5, side: 'left', offset: '5%', variant: 'lotus', size: 15, duration: '11.0s', delay: '-1.2s' },
  { id: 6, side: 'left', offset: '18%', variant: 'marigold', size: 16, duration: '10.6s', delay: '-5.7s' },
  { id: 7, side: 'left', offset: '9%', variant: 'ivory', size: 14, duration: '12.8s', delay: '-9.3s' },
  { id: 8, side: 'right', offset: '3%', variant: 'marigold', size: 17, duration: '10.0s', delay: '-3.2s' },
  { id: 9, side: 'right', offset: '7%', variant: 'lotus', size: 15, duration: '12.2s', delay: '-7.1s' },
  { id: 10, side: 'right', offset: '11%', variant: 'ivory', size: 16, duration: '9.8s', delay: '-1.6s' },
  { id: 11, side: 'right', offset: '15%', variant: 'sage', size: 14, duration: '11.6s', delay: '-5.4s' },
  { id: 12, side: 'right', offset: '5%', variant: 'lotus', size: 15, duration: '10.8s', delay: '-8.9s' },
  { id: 13, side: 'right', offset: '18%', variant: 'marigold', size: 16, duration: '12.0s', delay: '-4.3s' },
  { id: 14, side: 'right', offset: '9%', variant: 'ivory', size: 14, duration: '11.2s', delay: '-9.8s' },
];

const PETAL_COLORS: Record<EntrancePetalItem['variant'], string> = {
  marigold: '#E29E3B',
  ivory: '#FFFFFF',
  lotus: '#C86D7C',
  sage: '#7EA191',
};

/**
 * Auspicious flower petals drifting along both left and right sides of the entrance screen
 */
const EntranceSidePetals: React.FC<{ hidden: boolean }> = ({ hidden }) => (
  <div
    aria-hidden="true"
    className={`pointer-events-none absolute inset-0 z-30 overflow-hidden transition-opacity duration-300 ${
      hidden ? 'opacity-0' : 'opacity-100'
    }`}
  >
    {ENTRANCE_PETALS.map((petal) => (
      <div
        key={petal.id}
        className="absolute top-0 animate-entrance-petal"
        style={{
          left: petal.side === 'left' ? petal.offset : undefined,
          right: petal.side === 'right' ? petal.offset : undefined,
          width: `${petal.size}px`,
          height: `${petal.size}px`,
          animationDuration: petal.duration,
          animationDelay: petal.delay,
        }}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-full h-full drop-shadow-[0_2px_4px_rgba(31,66,57,0.22)]"
        >
          <path
            d="M12 2C16.5 6 20.5 11.5 19.5 17C18.5 21 15 22.5 12 22.5C9 22.5 5.5 21 4.5 17C3.5 11.5 7.5 6 12 2Z"
            fill={PETAL_COLORS[petal.variant]}
            fillOpacity="0.88"
          />
        </svg>
      </div>
    ))}
  </div>
);

/**
 * Interactive Brass Diya + 3D Swinging Pearl & Champagne-Gold Jali Double Doors
 */
export const JaliEntranceScreen: React.FC<JaliEntranceScreenProps> = ({
  currentLang,
  onLanguageChange,
  onDoorsOpening,
  onUnveil,
}) => {
  const copy = invitationContent[currentLang].entrance;
  const [lampLit, setLampLit] = useState(false);
  const [doorsSwung, setDoorsSwung] = useState(false);
  const [fadingOut, setFadingOut] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };
  }, []);

  const handleIgniteAndEnter = useCallback(() => {
    if (lampLit) return;
    setLampLit(true);
    onDoorsOpening?.();

    const swingTimer = window.setTimeout(() => {
      setDoorsSwung(true);
    }, 40);

    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 1250);

    const finishTimer = window.setTimeout(() => {
      onUnveil();
    }, 1950);

    timersRef.current.push(swingTimer, fadeTimer, finishTimer);
  }, [lampLit, onDoorsOpening, onUnveil]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!lampLit && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        handleIgniteAndEnter();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lampLit, handleIgniteAndEnter]);

  const isTe = currentLang === 'te';

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Gruha Pravesham Invitation Entrance"
      initial={{ opacity: 1, scale: 1 }}
      animate={{
        opacity: fadingOut ? 0 : 1,
        scale: fadingOut ? 1.04 : 1,
      }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none ${
        fadingOut ? 'pointer-events-none' : ''
      }`}
    >
      {/* Floating Flower Petals along Left & Right Sides */}
      <EntranceSidePetals hidden={lampLit} />

      {/* Top Language Pill */}
      <div
        className={`absolute top-3 right-3 sm:top-5 sm:right-5 z-40 flex items-center bg-white/90 backdrop-blur-md p-1 rounded-full border border-[#C69749]/50 shadow-sm transition-opacity duration-300 ${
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
            className={`cursor-pointer px-2.5 sm:px-3 py-1 rounded-full text-[11px] sm:text-xs font-semibold transition-all ${item.font} ${
              currentLang === item.code
                ? 'bg-[#2E5B4F] text-[#FCFBF8]'
                : 'text-[#536B65] hover:text-[#1F4239]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* ================= FRAMED 3D DOORWAY PORTAL ================= */}
      {/* Solid celadon border + 100vmax shadow masks outside; interior is transparent so blurred main page reveals live */}
      <div
        className="relative z-10 w-[94vw] max-w-[1040px] h-[82dvh] sm:h-[86dvh] max-h-[720px] mt-7 sm:mt-0 rounded-t-3xl rounded-b-xl bg-transparent border-[8px] sm:border-[14px] border-[#1A3830] ring-1 ring-[#DFB96E]"
        style={{
          boxShadow:
            'inset 0 0 0 1px rgba(223, 185, 110, 0.7), 0 0 0 100vmax #E4EDE7, 0 28px 80px rgba(31, 66, 57, 0.28)',
        }}
      >
        {/* Inner Doorway Cavity */}
        <div className="relative w-full h-full">
          {/* Subpixel center-seam seal behind the doors while closed */}
          {!doorsSwung && (
            <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[4px] bg-[#1D3E35] z-[5]" />
          )}

          {/* Warm Sunlit Halo Expanding Through the Parting Door Seam */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.25 }}
            animate={{
              opacity: doorsSwung ? [0, 0.6, 0] : 0,
              scaleX: doorsSwung ? 1.8 : 0.25,
            }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(255, 246, 214, 0.85) 0%, rgba(223, 185, 110, 0.3) 45%, transparent 75%)',
            }}
          />

          {/* LAYER 2: 3D DOUBLE SWINGING CARVED DOORS */}
          <div
            className="relative z-10 w-full h-full flex"
            style={{
              perspective: '1100px',
              perspectiveOrigin: '50% 50%',
            }}
          >
            <CarvedJaliDoorLeaf side="left" doorsSwung={doorsSwung} />
            <CarvedJaliDoorLeaf side="right" doorsSwung={doorsSwung} />
          </div>

          {/* LAYER 3: CENTER INVITATION MEDALLION & LAMP IGNITION CTA (no overflow scrollbar) */}
          <motion.div
            initial={{ opacity: 1, scale: 1 }}
            animate={{
              opacity: lampLit ? 0 : 1,
              scale: lampLit ? 0.94 : 1,
            }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className={`absolute inset-0 z-20 flex items-center justify-center p-2.5 sm:p-6 ${
              lampLit ? 'pointer-events-none' : ''
            }`}
          >
            <div className="relative w-full max-w-md rounded-t-[8rem] sm:rounded-t-[12rem] rounded-b-2xl sm:rounded-b-3xl bg-gradient-to-b from-[#FFFFFF]/96 via-[#FCFBF8]/97 to-[#F3ECE1]/98 border border-[#C69749]/75 px-4 sm:px-9 pt-5 pb-4 sm:pt-7 sm:pb-6 text-center shadow-[0_24px_64px_rgba(31,66,57,0.2)] backdrop-blur-md">
              <div className="pointer-events-none absolute inset-2 rounded-t-[7.5rem] sm:rounded-t-[11.2rem] rounded-b-2xl border border-[#C69749]/30" />

              <div className="flex justify-center text-[#C69749] mb-1.5 sm:mb-2">
                <LotusCrest className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>

              <p
                className={`${
                  isTe ? 'font-te-serif text-[11px] sm:text-xs' : 'font-crest text-[9px] sm:text-xs'
                } text-[#9E722A] tracking-wide sm:tracking-wider mb-1`}
              >
                {copy.sanskritVerse}
              </p>

              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[9px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#536B65] mb-2 sm:mb-2.5`}
              >
                {copy.familyBanner}
              </p>

              <h1
                className={`${
                  isTe ? 'font-te-serif text-lg sm:text-3xl' : 'font-editorial text-xl sm:text-3xl'
                } text-[#1F4239] font-semibold leading-snug tracking-tight`}
              >
                {copy.heading.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i === 0 && <br />}
                  </React.Fragment>
                ))}
              </h1>

              <KolamArchDivider className="text-[#C69749] my-2 sm:my-2.5" />

              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#B85364] font-semibold`}
              >
                {copy.hostsLabel}
              </p>
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-xs sm:text-sm text-[#1F4239] font-semibold mt-0.5`}
              >
                {copy.hostsLine}
              </p>

              <div className="inline-flex items-center gap-2 mt-2 px-3.5 py-1 rounded-full bg-[#EAF1EC] border border-[#C69749]/45">
                <span
                  className={`${
                    isTe ? 'font-te-sans' : 'font-ui'
                  } text-[10px] sm:text-xs text-[#2E5B4F] font-semibold`}
                >
                  {copy.dateChip}
                </span>
              </div>

              {/* Interactive Diya Ignition Trigger */}
              <div className="mt-3.5 sm:mt-4 flex flex-col items-center">
                <button
                  id="ignite-lamp-btn"
                  type="button"
                  onClick={handleIgniteAndEnter}
                  disabled={lampLit}
                  className="group relative cursor-pointer inline-flex flex-col items-center gap-2 focus:outline-none"
                >
                  <div className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#FAF6EE] border border-[#C69749]/75 shadow-[0_6px_20px_rgba(198,151,73,0.22)] group-hover:shadow-[0_8px_28px_rgba(217,139,40,0.45)] transition-all duration-300 group-hover:scale-105">
                    <span
                      className={`absolute inset-0 rounded-full border border-[#D98B28]/45 animate-pulse-halo ${
                        lampLit ? 'scale-150 opacity-0 bg-[#D98B28]/25' : ''
                      }`}
                    />
                    <svg viewBox="0 0 48 48" className="w-9 h-9 sm:w-10 sm:h-10">
                      <path
                        d="M24 6C24 6 31 15 31 21C31 24.8 27.9 27.5 24 27.5C20.1 27.5 17 24.8 17 21C17 15 24 6 24 6Z"
                        fill={lampLit ? '#FFF3B0' : '#E59A33'}
                        className="animate-sacred-flame"
                      />
                      <path
                        d="M24 12C24 12 27.5 17 27.5 21.5C27.5 23.8 25.9 25.5 24 25.5C22.1 25.5 20.5 23.8 20.5 21.5C20.5 17 24 12 24 12Z"
                        fill="#FFFBEB"
                      />
                      <path
                        d="M9 28C11 36 17 39 24 39C31 39 37 36 39 28H9Z"
                        fill="#C69749"
                        stroke="#8F6522"
                        strokeWidth="1.2"
                      />
                      <ellipse cx="24" cy="28" rx="15" ry="3" fill="#DFB96E" />
                      <rect x="20" y="39" width="8" height="3" rx="1" fill="#A67A34" />
                      <ellipse cx="24" cy="43" rx="10" ry="2.2" fill="#C69749" />
                    </svg>
                  </div>

                  <span
                    className={`${
                      isTe ? 'font-te-sans' : 'font-ui'
                    } inline-flex items-center gap-2 px-5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-[#2E5B4F] via-[#244940] to-[#2E5B4F] text-[#FCFBF8] font-semibold text-xs sm:text-sm tracking-wide shadow-[0_8px_22px_rgba(31,66,57,0.22)] group-hover:brightness-110 transition-all border border-[#C69749]/40`}
                  >
                    <Sparkles size={14} className="text-[#DFB96E]" />
                    <span>{copy.ctaLabel}</span>
                  </span>
                </button>

                <p
                  className={`${
                    isTe ? 'font-te-sans' : 'font-ui'
                  } text-[10px] sm:text-[11px] text-[#536B65] mt-2`}
                >
                  {copy.hint}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

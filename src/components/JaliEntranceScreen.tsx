import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Sun, Moon } from 'lucide-react';
import type { Language, ThemeMode } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest, KolamArchDivider } from './TempleMotifs';

interface JaliEntranceScreenProps {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onDoorsOpening?: () => void;
  onUnveil: () => void;
}

interface CarvedJaliDoorLeafProps {
  side: 'left' | 'right';
  doorsSwung: boolean;
  isDark: boolean;
}

/**
 * 3D Carved Jali Door Leaf supporting both Light (Botanical Emerald/Gold) and Dark (Peacock Indigo/Gold) themes
 */
const CarvedJaliDoorLeaf: React.FC<CarvedJaliDoorLeafProps> = ({
  side,
  doorsSwung,
  isDark,
}) => {
  const isLeft = side === 'left';

  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: doorsSwung ? (isLeft ? -105 : 105) : 0 }}
      transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-1/2 h-full ${
        isDark
          ? `bg-gradient-to-b from-[#164551] via-[#0F313B] to-[#081D24] ${
              isLeft ? 'border-r-2 border-[#D8B467]' : 'border-l-2 border-[#D8B467]'
            }`
          : `bg-gradient-to-b from-[#315D51] via-[#24493F] to-[#19362E] ${
              isLeft ? 'border-r-2 border-[#DFB96E]' : 'border-l-2 border-[#DFB96E]'
            }`
      }`}
      style={{
        transformOrigin: isLeft ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        boxShadow: doorsSwung
          ? isLeft
            ? isDark
              ? '20px 0 45px rgba(0, 0, 0, 0.75)'
              : '18px 0 40px rgba(31, 66, 57, 0.35)'
            : isDark
            ? '-20px 0 45px rgba(0, 0, 0, 0.75)'
            : '-18px 0 40px rgba(31, 66, 57, 0.35)'
          : isDark
          ? 'inset 0 0 36px rgba(0, 0, 0, 0.55)'
          : 'inset 0 0 32px rgba(24, 52, 45, 0.28)',
      }}
    >
      {/* Outer Champagne/Antique-Gold Molding Frame */}
      <div
        className={`pointer-events-none absolute inset-1.5 sm:inset-4 border-2 rounded-sm flex flex-col gap-2 sm:gap-4 p-1.5 sm:p-3.5 ${
          isDark ? 'border-[#D8B467]/75' : 'border-[#DFB96E]/85'
        }`}
      >
        {/* Upper Arched Carved Gold Jali Filigree Panel */}
        <div
          className={`relative flex-1 rounded-t-full overflow-hidden shadow-inner ${
            isDark
              ? 'border border-[#D8B467]/60 bg-gradient-to-b from-[#0E2E37] via-[#092027] to-[#06151A]'
              : 'border-2 border-[#DFB96E]/80 bg-gradient-to-b from-[#FBF6EC] via-[#F4EAD8] to-[#E6EFE9]'
          }`}
        >
          {/* Ambient glow inside arch */}
          <div
            className="absolute inset-0 opacity-85"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 50% 42%, rgba(217, 139, 40, 0.22) 0%, rgba(216, 180, 103, 0.08) 45%, transparent 75%)'
                : 'radial-gradient(circle at 50% 42%, rgba(255, 240, 198, 0.75) 0%, rgba(198, 151, 73, 0.16) 55%, transparent 80%)',
            }}
          />

          {/* Fine Gold Geometric Jali SVG Lattice */}
          <svg
            className={`absolute inset-0 w-full h-full ${isDark ? 'opacity-45' : 'opacity-65'}`}
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <pattern
                id={`jali-filigree-${side}-${isDark ? 'dark' : 'light'}`}
                width="36"
                height="36"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M18 0 L36 18 L18 36 L0 18 Z"
                  fill="none"
                  stroke={isDark ? '#D8B467' : '#C69749'}
                  strokeWidth={isDark ? '0.7' : '0.85'}
                />
                <circle
                  cx="18"
                  cy="18"
                  r="6"
                  fill="none"
                  stroke={isDark ? '#D8B467' : '#2E5B4F'}
                  strokeWidth="0.6"
                  opacity={isDark ? '0.6' : '0.5'}
                />
                <circle
                  cx="18"
                  cy="18"
                  r={isDark ? '1.4' : '1.6'}
                  fill={isDark ? '#D8B467' : '#B85364'}
                  opacity={isDark ? '0.7' : '0.65'}
                />
              </pattern>
            </defs>
            <rect
              width="100%"
              height="100%"
              fill={`url(#jali-filigree-${side}-${isDark ? 'dark' : 'light'})`}
            />
          </svg>

          {/* Inner Gold Arch Hairline */}
          <div
            className={`absolute inset-2 rounded-t-full border ${
              isDark ? 'border-[#D8B467]/40' : 'border-[#C69749]/45'
            }`}
          />

          {/* Central Brass Rosette */}
          <div
            className={`absolute inset-0 flex items-center justify-center ${
              isDark ? 'opacity-60' : 'opacity-85'
            }`}
          >
            <div
              className={`w-12 h-12 sm:w-20 sm:h-20 rounded-full flex items-center justify-center ${
                isDark
                  ? 'border border-[#D8B467]/80 bg-[#081C22]/55 shadow-[0_0_24px_rgba(216,180,103,0.18)]'
                  : 'border-2 border-[#C69749] bg-[#FCFBF8]/85 shadow-[0_4px_18px_rgba(31,66,57,0.16)]'
              }`}
            >
              <div
                className={`w-7 h-7 sm:w-11 sm:h-11 rotate-45 border flex items-center justify-center ${
                  isDark ? 'border-[#D8B467]/85' : 'border-[#2E5B4F]/60'
                }`}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full ${
                    isDark ? 'bg-[#D8B467]/80' : 'bg-[#B85364]'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Lower Carved Coffered Panel */}
        <div
          className={`relative h-[32%] flex items-center justify-center shadow-inner ${
            isDark
              ? 'border border-[#D8B467]/60 bg-gradient-to-b from-[#133A46] to-[#091E25]'
              : 'border border-[#DFB96E]/75 bg-gradient-to-b from-[#284D43] to-[#19352D]'
          }`}
        >
          <div
            className={`absolute inset-2 border ${
              isDark ? 'border-[#D8B467]/35' : 'border-[#DFB96E]/40'
            }`}
          />
          <div
            className={`w-7 h-7 sm:w-11 sm:h-11 rotate-45 border flex items-center justify-center ${
              isDark
                ? 'border-[#D8B467]/65 bg-[#D8B467]/12'
                : 'border-[#DFB96E]/80 bg-[#DFB96E]/15'
            }`}
          >
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                isDark ? 'bg-[#D8B467]/75' : 'bg-[#DFB96E]'
              }`}
            />
          </div>
        </div>
      </div>

      {/* Ornate Brass Door Pull / Handle near the center seam */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          isLeft ? 'right-2 sm:right-6' : 'left-2 sm:left-6'
        } flex flex-col items-center gap-1`}
      >
        <div
          className={`w-2.5 h-2.5 rounded-full border ${
            isDark ? 'bg-[#E8C574] border-[#8D6C2A]' : 'bg-[#F2D593] border-[#9E722A]'
          }`}
        />
        <div
          className={`w-2 sm:w-2.5 h-10 sm:h-16 rounded-full bg-gradient-to-b ${
            isDark
              ? 'from-[#FFF1C1] via-[#D8B467] to-[#8D6C2A] border-[#6E521C] shadow-[0_2px_10px_rgba(0,0,0,0.6)]'
              : 'from-[#FFF3D1] via-[#DFB96E] to-[#9E722A] border-[#8F6522] shadow-[0_2px_10px_rgba(0,0,0,0.3)]'
          } border`}
        />
        <div
          className={`w-2.5 h-2.5 rounded-full border ${
            isDark ? 'bg-[#E8C574] border-[#8D6C2A]' : 'bg-[#F2D593] border-[#9E722A]'
          }`}
        />
      </div>

      {/* Subtle Depth Shading as Door Swings */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: doorsSwung ? (isDark ? 0.75 : 0.45) : 0 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className={`pointer-events-none absolute inset-0 ${
          isLeft
            ? isDark
              ? 'bg-gradient-to-r from-black/65 via-black/20 to-transparent'
              : 'bg-gradient-to-r from-[#16312A]/65 via-[#16312A]/20 to-transparent'
            : isDark
            ? 'bg-gradient-to-l from-black/65 via-black/20 to-transparent'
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
  variant: 'marigold' | 'ivory' | 'lotus' | 'accent';
  size: number;
  duration: string;
  delay: string;
}

const ENTRANCE_PETALS: EntrancePetalItem[] = [
  { id: 1, side: 'left', offset: '3%', variant: 'marigold', size: 17, duration: '9.5s', delay: '-2.1s' },
  { id: 2, side: 'left', offset: '7%', variant: 'lotus', size: 15, duration: '11.8s', delay: '-6.4s' },
  { id: 3, side: 'left', offset: '11%', variant: 'ivory', size: 16, duration: '10.2s', delay: '-4.0s' },
  { id: 4, side: 'left', offset: '15%', variant: 'accent', size: 14, duration: '12.4s', delay: '-8.5s' },
  { id: 5, side: 'left', offset: '5%', variant: 'lotus', size: 15, duration: '11.0s', delay: '-1.2s' },
  { id: 6, side: 'left', offset: '18%', variant: 'marigold', size: 16, duration: '10.6s', delay: '-5.7s' },
  { id: 7, side: 'left', offset: '9%', variant: 'ivory', size: 14, duration: '12.8s', delay: '-9.3s' },
  { id: 8, side: 'right', offset: '3%', variant: 'marigold', size: 17, duration: '10.0s', delay: '-3.2s' },
  { id: 9, side: 'right', offset: '7%', variant: 'lotus', size: 15, duration: '12.2s', delay: '-7.1s' },
  { id: 10, side: 'right', offset: '11%', variant: 'ivory', size: 16, duration: '9.8s', delay: '-1.6s' },
  { id: 11, side: 'right', offset: '15%', variant: 'accent', size: 14, duration: '11.6s', delay: '-5.4s' },
  { id: 12, side: 'right', offset: '5%', variant: 'lotus', size: 15, duration: '10.8s', delay: '-8.9s' },
  { id: 13, side: 'right', offset: '18%', variant: 'marigold', size: 16, duration: '12.0s', delay: '-4.3s' },
  { id: 14, side: 'right', offset: '9%', variant: 'ivory', size: 14, duration: '11.2s', delay: '-9.8s' },
];

/**
 * Auspicious flower petals drifting along both left and right sides of the entrance screen
 */
const EntranceSidePetals: React.FC<{ hidden: boolean; isDark: boolean }> = ({
  hidden,
  isDark,
}) => {
  const colors: Record<EntrancePetalItem['variant'], string> = isDark
    ? {
        marigold: '#E59A33',
        ivory: '#FAF7F0',
        lotus: '#C95668',
        accent: '#E8C574',
      }
    : {
        marigold: '#E29E3B',
        ivory: '#FFFFFF',
        lotus: '#C86D7C',
        accent: '#7EA191',
      };

  return (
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
            className={`w-full h-full ${
              isDark
                ? 'drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]'
                : 'drop-shadow-[0_2px_4px_rgba(31,66,57,0.22)]'
            }`}
          >
            <path
              d="M12 2C16.5 6 20.5 11.5 19.5 17C18.5 21 15 22.5 12 22.5C9 22.5 5.5 21 4.5 17C3.5 11.5 7.5 6 12 2Z"
              fill={colors[petal.variant]}
              fillOpacity="0.9"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};

/**
 * Interactive Brass Diya + 3D Swinging Jali Double Doors
 * Supports both Light Mode (Pearl & Celadon) and Dark Mode (Peacock Indigo & Gold)
 */
export const JaliEntranceScreen: React.FC<JaliEntranceScreenProps> = ({
  currentLang,
  onLanguageChange,
  theme,
  onToggleTheme,
  onDoorsOpening,
  onUnveil,
}) => {
  const copy = invitationContent[currentLang].entrance;
  const navCopy = invitationContent[currentLang].nav;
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

  // Automatically open the entrance doors after 1 second if the visitor hasn't clicked
  useEffect(() => {
    if (lampLit) return;
    const autoOpenTimer = window.setTimeout(() => {
      handleIgniteAndEnter();
    }, 1000);
    return () => window.clearTimeout(autoOpenTimer);
  }, [lampLit, handleIgniteAndEnter]);

  const isTe = currentLang === 'te';
  const isDark = theme === 'dark';
  const themeTitle = isDark ? navCopy.switchToLight : navCopy.switchToDark;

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
      <EntranceSidePetals hidden={lampLit} isDark={isDark} />

      {/* Top-Right Language + Theme Switcher */}
      <div
        className={`absolute top-3 right-3 sm:top-5 sm:right-5 z-40 flex items-center gap-1.5 backdrop-blur-md p-1 rounded-full border transition-opacity duration-300 ${
          isDark
            ? 'bg-[#07181D]/90 border-[#D8B467]/45'
            : 'bg-white/90 border-[#C69749]/50 shadow-sm'
        } ${lampLit ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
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
                ? isDark
                  ? 'bg-[#D8B467] text-[#0B242B]'
                  : 'bg-[#2E5B4F] text-[#FCFBF8]'
                : isDark
                ? 'text-[#FAF7F0]/75 hover:text-[#FAF7F0]'
                : 'text-[#536B65] hover:text-[#1F4239]'
            }`}
          >
            {item.label}
          </button>
        ))}

        <button
          type="button"
          onClick={onToggleTheme}
          title={themeTitle}
          aria-label={themeTitle}
          className={`cursor-pointer p-1.5 rounded-full transition-colors ${
            isDark
              ? 'text-[#E8C574] hover:bg-[#123640]'
              : 'text-[#2E5B4F] hover:bg-[#EAF1EC]'
          }`}
        >
          {isDark ? <Sun size={14} /> : <Moon size={14} />}
        </button>
      </div>

      {/* ================= FRAMED 3D DOORWAY PORTAL ================= */}
      <div
        className={`relative z-10 w-[94vw] max-w-[1040px] h-[82dvh] sm:h-[86dvh] max-h-[720px] mt-7 sm:mt-0 rounded-t-3xl rounded-b-xl bg-transparent border-[8px] sm:border-[14px] ring-1 ${
          isDark
            ? 'border-[#1C2E33] ring-[#D8B467]'
            : 'border-[#1A3830] ring-[#DFB96E]'
        }`}
        style={{
          boxShadow: isDark
            ? 'inset 0 0 0 1px rgba(216, 180, 103, 0.55), 0 0 0 100vmax #061418, 0 30px 90px rgba(0, 0, 0, 0.85)'
            : 'inset 0 0 0 1px rgba(223, 185, 110, 0.7), 0 0 0 100vmax #E4EDE7, 0 28px 80px rgba(31, 66, 57, 0.28)',
        }}
      >
        {/* Inner Doorway Cavity */}
        <div className="relative w-full h-full">
          {/* Subpixel center-seam seal behind the doors while closed */}
          {!doorsSwung && (
            <div
              className={`pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[4px] z-[5] ${
                isDark ? 'bg-[#0B242B]' : 'bg-[#1D3E35]'
              }`}
            />
          )}

          {/* Warm Sunlit Halo Expanding Through the Parting Door Seam */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.25 }}
            animate={{
              opacity: doorsSwung ? (isDark ? [0, 0.45, 0] : [0, 0.6, 0]) : 0,
              scaleX: doorsSwung ? 1.8 : 0.25,
            }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background: isDark
                ? 'radial-gradient(circle at 50% 50%, rgba(255, 243, 196, 0.65) 0%, rgba(217, 139, 40, 0.25) 45%, transparent 75%)'
                : 'radial-gradient(circle at 50% 50%, rgba(255, 246, 214, 0.85) 0%, rgba(223, 185, 110, 0.3) 45%, transparent 75%)',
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
            <CarvedJaliDoorLeaf side="left" doorsSwung={doorsSwung} isDark={isDark} />
            <CarvedJaliDoorLeaf side="right" doorsSwung={doorsSwung} isDark={isDark} />
          </div>

          {/* LAYER 3: CENTER INVITATION MEDALLION & LAMP IGNITION CTA */}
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
            <div
              className={`relative w-full max-w-md rounded-t-[8rem] sm:rounded-t-[12rem] rounded-b-2xl sm:rounded-b-3xl px-4 sm:px-9 pt-5 pb-4 sm:pt-7 sm:pb-6 text-center backdrop-blur-md border ${
                isDark
                  ? 'bg-gradient-to-b from-[#123640]/95 via-[#0E2B33]/96 to-[#091D23]/98 border-[#D8B467]/65 shadow-[0_20px_60px_rgba(0,0,0,0.8)]'
                  : 'bg-gradient-to-b from-[#FFFFFF]/96 via-[#FCFBF8]/97 to-[#F3ECE1]/98 border-[#C69749]/75 shadow-[0_24px_64px_rgba(31,66,57,0.2)]'
              }`}
            >
              <div
                className={`pointer-events-none absolute inset-2 rounded-t-[7.5rem] sm:rounded-t-[11.2rem] rounded-b-2xl border ${
                  isDark ? 'border-[#D8B467]/25' : 'border-[#C69749]/30'
                }`}
              />

              <div
                className={`flex justify-center mb-1.5 sm:mb-2 ${
                  isDark ? 'text-[#D8B467]' : 'text-[#C69749]'
                }`}
              >
                <LotusCrest className="w-8 h-8 sm:w-10 sm:h-10" />
              </div>

              <p
                className={`${
                  isTe ? 'font-te-serif text-[11px] sm:text-xs' : 'font-crest text-[9px] sm:text-xs'
                } tracking-wide sm:tracking-wider mb-1 ${
                  isDark ? 'text-[#E8C574]' : 'text-[#9E722A]'
                }`}
              >
                {copy.sanskritVerse}
              </p>

              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[9px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] mb-2 sm:mb-2.5 ${
                  isDark ? 'text-[#FAF7F0]/75' : 'text-[#536B65]'
                }`}
              >
                {copy.familyBanner}
              </p>

              <h1
                className={`${
                  isTe ? 'font-te-serif text-lg sm:text-3xl' : 'font-editorial text-xl sm:text-3xl'
                } font-semibold leading-snug tracking-tight ${
                  isDark ? 'text-[#FAF7F0]' : 'text-[#1F4239]'
                }`}
              >
                {copy.heading.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i === 0 && <br />}
                  </React.Fragment>
                ))}
              </h1>

              <KolamArchDivider
                className={`my-2 sm:my-2.5 ${isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}`}
              />

              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[10px] sm:text-[11px] uppercase tracking-[0.18em] font-semibold ${
                  isDark ? 'text-[#D8B467]/90' : 'text-[#B85364]'
                }`}
              >
                {copy.hostsLabel}
              </p>
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-xs sm:text-sm font-semibold mt-0.5 ${
                  isDark ? 'text-[#FAF7F0]/95' : 'text-[#1F4239]'
                }`}
              >
                {copy.hostsLine}
              </p>

              <div
                className={`inline-flex items-center gap-2 mt-2 px-3.5 py-1 rounded-full border ${
                  isDark
                    ? 'bg-[#07181D]/75 border-[#D8B467]/35'
                    : 'bg-[#EAF1EC] border-[#C69749]/45'
                }`}
              >
                <span
                  className={`${
                    isTe ? 'font-te-sans' : 'font-ui'
                  } text-[10px] sm:text-xs font-semibold ${
                    isDark ? 'text-[#E8C574]' : 'text-[#2E5B4F]'
                  }`}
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
                  <div
                    className={`relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full border transition-all duration-300 group-hover:scale-105 ${
                      isDark
                        ? 'bg-[#07181D] border-[#D8B467]/65 shadow-[0_0_24px_rgba(216,180,103,0.3)] group-hover:shadow-[0_0_36px_rgba(217,139,40,0.65)]'
                        : 'bg-[#FAF6EE] border-[#C69749]/75 shadow-[0_6px_20px_rgba(198,151,73,0.22)] group-hover:shadow-[0_8px_28px_rgba(217,139,40,0.45)]'
                    }`}
                  >
                    <span
                      className={`absolute inset-0 rounded-full border border-[#D98B28]/50 animate-pulse-halo ${
                        lampLit ? 'scale-150 opacity-0 bg-[#D98B28]/30' : ''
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
                        fill={isDark ? '#D8B467' : '#C69749'}
                        stroke={isDark ? '#8D6C2A' : '#8F6522'}
                        strokeWidth="1.2"
                      />
                      <ellipse cx="24" cy="28" rx="15" ry="3" fill={isDark ? '#E8C574' : '#DFB96E'} />
                      <rect x="20" y="39" width="8" height="3" rx="1" fill={isDark ? '#B68F40' : '#A67A34'} />
                      <ellipse cx="24" cy="43" rx="10" ry="2.2" fill={isDark ? '#D8B467' : '#C69749'} />
                    </svg>
                  </div>

                  <span
                    className={`${
                      isTe ? 'font-te-sans' : 'font-ui'
                    } inline-flex items-center gap-2 px-5 py-2 sm:py-2.5 rounded-full font-semibold text-xs sm:text-sm tracking-wide transition-all ${
                      isDark
                        ? 'bg-gradient-to-r from-[#D8B467] via-[#E8C574] to-[#D8B467] text-[#0B242B] font-bold shadow-[0_8px_24px_rgba(216,180,103,0.35)] group-hover:shadow-[0_10px_30px_rgba(217,139,40,0.55)]'
                        : 'bg-gradient-to-r from-[#2E5B4F] via-[#244940] to-[#2E5B4F] text-[#FCFBF8] shadow-[0_8px_22px_rgba(31,66,57,0.22)] group-hover:brightness-110 border border-[#C69749]/40'
                    }`}
                  >
                    <Sparkles size={14} className={isDark ? 'text-[#0B242B]' : 'text-[#DFB96E]'} />
                    <span>{copy.ctaLabel}</span>
                  </span>
                </button>

                <p
                  className={`${
                    isTe ? 'font-te-sans' : 'font-ui'
                  } text-[10px] sm:text-[11px] mt-2 ${
                    isDark ? 'text-[#FAF7F0]/60' : 'text-[#536B65]'
                  }`}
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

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
 * Ornate Peacock-Indigo & Antique-Gold Carved Jali Door Leaf animated in 3D via Framer Motion
 */
const CarvedJaliDoorLeaf: React.FC<CarvedJaliDoorLeafProps> = ({ side, doorsSwung }) => {
  const isLeft = side === 'left';

  return (
    <motion.div
      initial={{ rotateY: 0 }}
      animate={{ rotateY: doorsSwung ? (isLeft ? -105 : 105) : 0 }}
      transition={{ duration: 1.45, ease: [0.16, 1, 0.3, 1] }}
      className={`relative w-1/2 h-full bg-gradient-to-b from-[#164551] via-[#0F313B] to-[#081D24] ${
        isLeft ? 'border-r-2 border-[#D8B467]' : 'border-l-2 border-[#D8B467]'
      }`}
      style={{
        transformOrigin: isLeft ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
        willChange: 'transform',
        boxShadow: doorsSwung
          ? isLeft
            ? '20px 0 45px rgba(0, 0, 0, 0.75)'
            : '-20px 0 45px rgba(0, 0, 0, 0.75)'
          : 'inset 0 0 36px rgba(0, 0, 0, 0.55)',
      }}
    >
      {/* Outer Carved Gold Molding Frame */}
      <div className="pointer-events-none absolute inset-1.5 sm:inset-4 border-2 border-[#D8B467]/75 rounded-sm flex flex-col gap-2 sm:gap-4 p-1.5 sm:p-3.5">
        {/* Upper Arched Carved Gold Jali Filigree Panel */}
        <div className="relative flex-1 rounded-t-full border border-[#D8B467]/60 bg-gradient-to-b from-[#0E2E37] via-[#092027] to-[#06151A] overflow-hidden shadow-inner">
          {/* Warm interior amber sconce glow */}
          <div
            className="absolute inset-0 opacity-75"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(217, 139, 40, 0.22) 0%, rgba(216, 180, 103, 0.08) 45%, transparent 75%)',
            }}
          />

          {/* Fine Gold Geometric Jali SVG Lattice */}
          <svg
            className="absolute inset-0 w-full h-full opacity-45"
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
                  stroke="#D8B467"
                  strokeWidth="0.7"
                />
                <circle
                  cx="18"
                  cy="18"
                  r="6"
                  fill="none"
                  stroke="#D8B467"
                  strokeWidth="0.55"
                />
                <circle cx="18" cy="18" r="1.4" fill="#D8B467" opacity="0.7" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#jali-filigree-${side})`} />
          </svg>

          {/* Inner Gold Arch Hairline */}
          <div className="absolute inset-2 rounded-t-full border border-[#D8B467]/40" />

          {/* Central Brass Lotus Rosette */}
          <div className="absolute inset-0 flex items-center justify-center opacity-55">
            <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full border border-[#D8B467]/80 bg-[#081C22]/55 flex items-center justify-center shadow-[0_0_24px_rgba(216,180,103,0.18)]">
              <div className="w-8 h-8 sm:w-11 sm:h-11 rotate-45 border border-[#D8B467]/85 flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#D8B467]/75" />
              </div>
            </div>
          </div>
        </div>

        {/* Lower Carved Coffered Panel */}
        <div className="relative h-[34%] border border-[#D8B467]/60 bg-gradient-to-b from-[#133A46] to-[#091E25] flex items-center justify-center shadow-inner">
          <div className="absolute inset-2 border border-[#D8B467]/35" />
          <div className="w-8 h-8 sm:w-11 sm:h-11 rotate-45 border border-[#D8B467]/65 bg-[#D8B467]/12 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-[#D8B467]/70" />
          </div>
        </div>
      </div>

      {/* Ornate Brass Door Pull / Handle near the center seam */}
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 ${
          isLeft ? 'right-2 sm:right-6' : 'left-2 sm:left-6'
        } flex flex-col items-center gap-1`}
      >
        <div className="w-2.5 h-2.5 rounded-full bg-[#E8C574] border border-[#8D6C2A]" />
        <div className="w-2 sm:w-2.5 h-12 sm:h-16 rounded-full bg-gradient-to-b from-[#FFF1C1] via-[#D8B467] to-[#8D6C2A] border border-[#6E521C] shadow-[0_2px_10px_rgba(0,0,0,0.6)]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#E8C574] border border-[#8D6C2A]" />
      </div>

      {/* Dynamic Depth Shading as Door Swings */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: doorsSwung ? 0.75 : 0 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
        className={`pointer-events-none absolute inset-0 ${
          isLeft
            ? 'bg-gradient-to-r from-black/65 via-black/20 to-transparent'
            : 'bg-gradient-to-l from-black/65 via-black/20 to-transparent'
        }`}
      />
    </motion.div>
  );
};

interface EntrancePetalItem {
  id: number;
  side: 'left' | 'right';
  offset: string;
  variant: 'marigold' | 'jasmine' | 'lotus' | 'gold';
  size: number;
  duration: string;
  delay: string;
}

const ENTRANCE_PETALS: EntrancePetalItem[] = [
  { id: 1, side: 'left', offset: '3%', variant: 'marigold', size: 17, duration: '9.5s', delay: '-2.1s' },
  { id: 2, side: 'left', offset: '7%', variant: 'jasmine', size: 14, duration: '11.8s', delay: '-6.4s' },
  { id: 3, side: 'left', offset: '11%', variant: 'lotus', size: 16, duration: '10.2s', delay: '-4.0s' },
  { id: 4, side: 'left', offset: '15%', variant: 'gold', size: 15, duration: '12.4s', delay: '-8.5s' },
  { id: 5, side: 'left', offset: '5%', variant: 'lotus', size: 15, duration: '11.0s', delay: '-1.2s' },
  { id: 6, side: 'left', offset: '18%', variant: 'marigold', size: 16, duration: '10.6s', delay: '-5.7s' },
  { id: 7, side: 'left', offset: '9%', variant: 'gold', size: 13, duration: '12.8s', delay: '-9.3s' },
  { id: 8, side: 'right', offset: '3%', variant: 'marigold', size: 17, duration: '10.0s', delay: '-3.2s' },
  { id: 9, side: 'right', offset: '7%', variant: 'jasmine', size: 14, duration: '12.2s', delay: '-7.1s' },
  { id: 10, side: 'right', offset: '11%', variant: 'lotus', size: 16, duration: '9.8s', delay: '-1.6s' },
  { id: 11, side: 'right', offset: '15%', variant: 'gold', size: 15, duration: '11.6s', delay: '-5.4s' },
  { id: 12, side: 'right', offset: '5%', variant: 'lotus', size: 15, duration: '10.8s', delay: '-8.9s' },
  { id: 13, side: 'right', offset: '18%', variant: 'marigold', size: 16, duration: '12.0s', delay: '-4.3s' },
  { id: 14, side: 'right', offset: '9%', variant: 'jasmine', size: 13, duration: '11.2s', delay: '-9.8s' },
];

const PETAL_COLORS: Record<EntrancePetalItem['variant'], string> = {
  marigold: '#E59A33',
  jasmine: '#FAF7F0',
  lotus: '#C95668',
  gold: '#E8C574',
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
          className="w-full h-full drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]"
        >
          <path
            d="M12 2C16.5 6 20.5 11.5 19.5 17C18.5 21 15 22.5 12 22.5C9 22.5 5.5 21 4.5 17C3.5 11.5 7.5 6 12 2Z"
            fill={PETAL_COLORS[petal.variant]}
            fillOpacity="0.9"
          />
        </svg>
      </div>
    ))}
  </div>
);

/**
 * Interactive Brass Diya + 3D Swinging Peacock-Gold Jali Double Doors
 * Reveals the live main invitation page directly behind the opening doors.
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

    // 1. Start swinging both 3D carved doors open right as the medallion fades
    const swingTimer = window.setTimeout(() => {
      setDoorsSwung(true);
    }, 40);

    // 2. Overlap a smooth zoom-fade while the doors finish opening & page comes into focus
    const fadeTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, 1250);

    // 3. Complete unveil & unmount portal cleanly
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
        className={`absolute top-3 right-3 sm:top-5 sm:right-5 z-40 flex items-center bg-[#07181D]/90 backdrop-blur-md p-1 rounded-full border border-[#D8B467]/45 transition-opacity duration-300 ${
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
                ? 'bg-[#D8B467] text-[#0B242B]'
                : 'text-[#FAF7F0]/75 hover:text-[#FAF7F0]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* ================= FRAMED 3D DOORWAY PORTAL ================= */}
      {/* Solid border + 100vmax outer shadow masks outside the doorway; interior is bg-transparent so main page reveals live as doors swing */}
      <div
        className="relative z-10 w-[94vw] max-w-[1040px] h-[80dvh] sm:h-[86dvh] max-h-[720px] mt-7 sm:mt-0 rounded-t-3xl rounded-b-xl bg-transparent border-[8px] sm:border-[14px] border-[#1C2E33] ring-1 ring-[#D8B467]"
        style={{
          boxShadow:
            'inset 0 0 0 1px rgba(216, 180, 103, 0.55), 0 0 0 100vmax #061418, 0 30px 90px rgba(0, 0, 0, 0.85)',
        }}
      >
        {/* Inner Doorway Cavity (transparent so main page shines directly through as doors open) */}
        <div className="relative w-full h-full bg-transparent">
          {/* Subpixel center-seam seal behind the doors while closed */}
          {!doorsSwung && (
            <div className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-[4px] bg-[#0B242B] z-[5]" />
          )}

          {/* Subtle Golden Sunlight Halo Through the Parting Door Seam */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.25 }}
            animate={{
              opacity: doorsSwung ? [0, 0.45, 0] : 0,
              scaleX: doorsSwung ? 1.8 : 0.25,
            }}
            transition={{ duration: 1.1, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(255, 243, 196, 0.65) 0%, rgba(217, 139, 40, 0.25) 45%, transparent 75%)',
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
            <div className="relative w-full max-w-md max-h-full overflow-y-auto no-scrollbar rounded-t-[8rem] sm:rounded-t-[12rem] rounded-b-2xl sm:rounded-b-3xl bg-gradient-to-b from-[#123640]/95 via-[#0E2B33]/96 to-[#091D23]/98 border border-[#D8B467]/65 px-4 sm:px-9 pt-5 pb-4 sm:pt-7 sm:pb-6 text-center shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-sm">
              <div className="pointer-events-none absolute inset-2 rounded-t-[7.5rem] sm:rounded-t-[11.2rem] rounded-b-2xl border border-[#D8B467]/25" />

              <div className="flex justify-center text-[#D8B467] mb-2">
                <LotusCrest className="w-9 h-9 sm:w-10 sm:h-10" />
              </div>

              <p
                className={`${
                  isTe ? 'font-te-serif text-[11px] sm:text-xs' : 'font-crest text-[9px] sm:text-xs'
                } text-[#E8C574] tracking-wide sm:tracking-wider mb-1.5`}
              >
                {copy.sanskritVerse}
              </p>

              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[9px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.2em] text-[#FAF7F0]/75 mb-2.5 sm:mb-3`}
              >
                {copy.familyBanner}
              </p>

              <h1
                className={`${
                  isTe ? 'font-te-serif text-lg sm:text-3xl' : 'font-editorial text-xl sm:text-3xl'
                } text-[#FAF7F0] font-semibold leading-snug tracking-tight`}
              >
                {copy.heading.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i === 0 && <br />}
                  </React.Fragment>
                ))}
              </h1>

              <KolamArchDivider className="text-[#D8B467] my-2.5" />

              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#D8B467]/90 font-semibold`}
              >
                {copy.hostsLabel}
              </p>
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-xs sm:text-sm text-[#FAF7F0]/95 font-medium mt-0.5`}
              >
                {copy.hostsLine}
              </p>

              <div className="inline-flex items-center gap-2 mt-2.5 px-3.5 py-1 rounded-full bg-[#07181D]/75 border border-[#D8B467]/35">
                <span
                  className={`${
                    isTe ? 'font-te-sans' : 'font-ui'
                  } text-[10px] sm:text-xs text-[#E8C574] font-medium`}
                >
                  {copy.dateChip}
                </span>
              </div>

              {/* Interactive Diya Ignition Trigger (Clicking Lamp or Button Opens the Doors) */}
              <div className="mt-4 flex flex-col items-center">
                <button
                  id="ignite-lamp-btn"
                  type="button"
                  onClick={handleIgniteAndEnter}
                  disabled={lampLit}
                  className="group relative cursor-pointer inline-flex flex-col items-center gap-2.5 focus:outline-none"
                >
                  <div className="relative flex items-center justify-center w-16 h-16 sm:w-18 sm:h-18 rounded-full bg-[#07181D] border border-[#D8B467]/65 shadow-[0_0_24px_rgba(216,180,103,0.3)] group-hover:shadow-[0_0_36px_rgba(217,139,40,0.65)] transition-all duration-300 group-hover:scale-105">
                    <span
                      className={`absolute inset-0 rounded-full border border-[#D98B28]/55 animate-pulse-halo ${
                        lampLit ? 'scale-150 opacity-0 bg-[#D98B28]/30' : ''
                      }`}
                    />
                    <svg viewBox="0 0 48 48" className="w-10 h-10 sm:w-11 sm:h-11">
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
                    } inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D8B467] via-[#E8C574] to-[#D8B467] text-[#0B242B] font-bold text-xs sm:text-sm tracking-wide shadow-[0_8px_24px_rgba(216,180,103,0.35)] group-hover:shadow-[0_10px_30px_rgba(217,139,40,0.55)] transition-all`}
                  >
                    <Sparkles size={15} />
                    <span>{copy.ctaLabel}</span>
                  </span>
                </button>

                <p
                  className={`${
                    isTe ? 'font-te-sans' : 'font-ui'
                  } text-[10px] sm:text-[11px] text-[#FAF7F0]/60 mt-2.5`}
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

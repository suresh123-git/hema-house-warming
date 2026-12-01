import React, { useState, useEffect } from 'react';
import { Calendar, Utensils, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Language } from '../data/invitation';
import { EVENT_CONFIG, invitationContent } from '../data/invitation';
import { LotusCrest, KolamArchDivider, ScallopedBandEdge } from './TempleMotifs';

interface ArchHeroSectionProps {
  currentLang: Language;
}

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function getTimeRemaining(targetIso: string): TimeRemaining {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    passed: false,
  };
}

export const ArchHeroSection: React.FC<ArchHeroSectionProps> = ({ currentLang }) => {
  const copy = invitationContent[currentLang].hero;
  const isTe = currentLang === 'te';
  const [countdown, setCountdown] = useState<TimeRemaining>(() =>
    getTimeRemaining(EVENT_CONFIG.isoDateTime)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getTimeRemaining(EVENT_CONFIG.isoDateTime));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const scrollToJourney = () => {
    const el = document.getElementById('journey');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      aria-label="Sabhapathi Family House Warming Invitation Hero"
      className="relative w-full bg-[#0B242B] text-[#FAF7F0] pt-20 sm:pt-24 overflow-hidden jali-grid-bg"
    >
      {/* Warm golden ambient glow behind the arch */}
      <div
        className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full opacity-25 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #D98B28 0%, #D8B467 35%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Center-Left / Masthead Typography & Live Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#123640]/90 border border-[#D8B467]/40 mb-5">
              <LotusCrest className="w-4 h-4 text-[#D8B467]" />
              <span
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#E8C574]`}
              >
                {copy.eyebrow}
              </span>
            </div>

            <h1
              className={`${
                isTe
                  ? 'font-te-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.2]'
                  : 'font-editorial text-3xl sm:text-5xl lg:text-[58px] leading-[1.1]'
              } font-semibold text-[#FAF7F0] tracking-tight`}
            >
              {copy.title.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  {i === 0 && <br />}
                </React.Fragment>
              ))}
            </h1>

            <p
              className={`${
                isTe ? 'font-te-sans text-base sm:text-lg' : 'font-ui text-sm sm:text-base'
              } text-[#FAF7F0]/80 leading-relaxed mt-5 max-w-xl`}
            >
              {copy.subtitle}
            </p>

            {/* Hosts Banner Card */}
            <div className="mt-6 w-full max-w-xl rounded-2xl bg-[#123640]/75 border border-[#D8B467]/35 px-5 py-4 backdrop-blur-sm">
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[11px] uppercase tracking-[0.2em] text-[#D8B467] font-semibold`}
              >
                {copy.hostsIntro}
              </p>
              <p
                className={`${
                  isTe ? 'font-te-serif text-lg sm:text-xl' : 'font-editorial text-lg sm:text-xl'
                } text-[#FAF7F0] font-medium mt-1`}
              >
                {copy.hostsNames}
              </p>
            </div>

            {/* Date & Lunch Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-5">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF7F0]/10 border border-[#D8B467]/35 text-xs sm:text-sm font-medium text-[#FAF7F0]">
                <Calendar size={15} className="text-[#D8B467]" />
                <span className={isTe ? 'font-te-sans' : 'font-ui'}>{copy.dateBadge}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D98B28]/20 border border-[#D98B28]/50 text-xs sm:text-sm font-semibold text-[#F8D082]">
                <Utensils size={15} className="text-[#F8D082]" />
                <span className={isTe ? 'font-te-sans' : 'font-ui'}>{copy.lunchBadge}</span>
              </div>
            </div>

            {/* Live Countdown Widget */}
            <div className="mt-7 w-full max-w-md">
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[11px] uppercase tracking-[0.2em] text-[#E8C574]/85 mb-2.5`}
              >
                {copy.countdownTitle}
              </p>

              {countdown.passed ? (
                <div className="rounded-2xl bg-[#123640] border border-[#D8B467]/50 px-5 py-3 text-[#E8C574] font-semibold">
                  {copy.countdownStarted}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2.5">
                  {[
                    { value: countdown.days, label: copy.countdownUnits.days },
                    { value: countdown.hours, label: copy.countdownUnits.hours },
                    { value: countdown.minutes, label: copy.countdownUnits.minutes },
                    { value: countdown.seconds, label: copy.countdownUnits.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-xl bg-[#07181D]/85 border border-[#D8B467]/35 py-2.5 px-2 text-center shadow-inner"
                    >
                      <div className="font-crest text-xl sm:text-2xl font-bold text-[#E8C574] tabular-nums">
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div
                        className={`${
                          isTe ? 'font-te-sans' : 'font-ui'
                        } text-[10px] sm:text-[11px] text-[#FAF7F0]/70 uppercase tracking-wider mt-0.5`}
                      >
                        {unit.label}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Scroll Prompt */}
            <button
              type="button"
              onClick={scrollToJourney}
              className={`mt-7 cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#D8B467] hover:text-[#F8D082] transition-colors ${
                isTe ? 'font-te-sans' : 'font-ui'
              }`}
            >
              <span>{copy.scrollPrompt}</span>
              <ArrowDown size={15} className="animate-bounce" />
            </button>
          </motion.div>

          {/* Right Column: Arched Temple-Window Courtyard Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[400px] p-2.5 sm:p-3 arch-frame bg-gradient-to-b from-[#D8B467]/45 via-[#D8B467]/15 to-[#123640]/60 shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
              <div className="overflow-hidden arch-frame border border-[#D8B467]/50 bg-[#07181D]">
                <img
                  src="/assets/images/hero-courtyard.jpg"
                  alt="Sunlit South Indian courtyard with brass urlis, jasmine, and marigold flowers"
                  className="w-full aspect-[3/4] object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              {/* Floating Lotus Crest badge at arch base */}
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B242B] border border-[#D8B467] text-[#E8C574] shadow-lg">
                <span className="font-crest text-[11px] tracking-[0.22em] uppercase whitespace-nowrap">
                  04 • 12 • 2026
                </span>
              </div>
            </div>

            <KolamArchDivider className="text-[#D8B467] mt-9" />
          </motion.div>
        </div>
      </div>

      {/* Scalloped Transition Edge into Ivory Silk Journey Section */}
      <ScallopedBandEdge fill="#FAF7F0" />
    </section>
  );
};

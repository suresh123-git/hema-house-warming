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
      className="relative w-full bg-gradient-to-b from-[#E7F0EA] via-[#EEF4EF] to-[#E5EEE8] text-[#223833] pt-20 sm:pt-24 overflow-hidden jali-grid-bg"
    >
      {/* Soft sunlit golden ambient halo */}
      <div
        className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full opacity-55 blur-3xl"
        style={{
          background: 'radial-gradient(circle, #FFF8E6 0%, #F5E6C4 45%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10 pb-14 sm:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Masthead Typography & Live Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 border border-[#C69749]/45 shadow-xs mb-5">
              <LotusCrest className="w-4 h-4 text-[#C69749]" />
              <span
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#2E5B4F]`}
              >
                {copy.eyebrow}
              </span>
            </div>

            <h1
              className={`${
                isTe
                  ? 'font-te-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.2]'
                  : 'font-editorial text-3xl sm:text-5xl lg:text-[58px] leading-[1.1]'
              } font-semibold text-[#1F4239] tracking-tight`}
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
              } text-[#536B65] leading-relaxed mt-5 max-w-xl`}
            >
              {copy.subtitle}
            </p>

            {/* Hosts Banner Card */}
            <div className="mt-6 w-full max-w-xl rounded-2xl bg-white/85 border border-[#C69749]/45 px-5 py-4 backdrop-blur-sm shadow-[0_8px_24px_rgba(31,66,57,0.06)]">
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[11px] uppercase tracking-[0.2em] text-[#B85364] font-bold`}
              >
                {copy.hostsIntro}
              </p>
              <p
                className={`${
                  isTe ? 'font-te-serif text-lg sm:text-xl' : 'font-editorial text-lg sm:text-xl'
                } text-[#1F4239] font-semibold mt-1`}
              >
                {copy.hostsNames}
              </p>
            </div>

            {/* Date & Lunch Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mt-5">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[#C69749]/45 text-xs sm:text-sm font-semibold text-[#1F4239] shadow-xs">
                <Calendar size={15} className="text-[#C69749]" />
                <span className={isTe ? 'font-te-sans' : 'font-ui'}>{copy.dateBadge}</span>
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F9EFE2] border border-[#C69749]/60 text-xs sm:text-sm font-semibold text-[#8F6522] shadow-xs">
                <Utensils size={15} className="text-[#C69749]" />
                <span className={isTe ? 'font-te-sans' : 'font-ui'}>{copy.lunchBadge}</span>
              </div>
            </div>

            {/* Live Countdown Widget */}
            <div className="mt-7 w-full max-w-md">
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[11px] uppercase tracking-[0.2em] text-[#2E5B4F] font-semibold mb-2.5`}
              >
                {copy.countdownTitle}
              </p>

              {countdown.passed ? (
                <div className="rounded-2xl bg-white/90 border border-[#C69749]/55 px-5 py-3 text-[#1F4239] font-semibold shadow-xs">
                  {copy.countdownStarted}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                  {[
                    { value: countdown.days, label: copy.countdownUnits.days },
                    { value: countdown.hours, label: copy.countdownUnits.hours },
                    { value: countdown.minutes, label: copy.countdownUnits.minutes },
                    { value: countdown.seconds, label: copy.countdownUnits.seconds },
                  ].map((unit) => (
                    <div
                      key={unit.label}
                      className="rounded-xl bg-white/90 border border-[#C69749]/45 py-2.5 px-2 text-center shadow-[0_6px_18px_rgba(31,66,57,0.06)]"
                    >
                      <div className="font-crest text-xl sm:text-2xl font-bold text-[#1F4239] tabular-nums">
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div
                        className={`${
                          isTe ? 'font-te-sans' : 'font-ui'
                        } text-[10px] sm:text-[11px] text-[#536B65] uppercase tracking-wider mt-0.5`}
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
              className={`mt-7 cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#2E5B4F] hover:text-[#1F4239] transition-colors ${
                isTe ? 'font-te-sans' : 'font-ui'
              }`}
            >
              <span>{copy.scrollPrompt}</span>
              <ArrowDown size={15} className="animate-bounce text-[#C69749]" />
            </button>
          </motion.div>

          {/* Right Column: Arched Temple-Window Courtyard Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div className="relative w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[400px] p-2.5 sm:p-3 arch-frame bg-gradient-to-b from-[#DFB96E]/55 via-white/75 to-[#D9E5DD]/80 shadow-[0_24px_60px_rgba(31,66,57,0.16)]">
              <div className="overflow-hidden arch-frame border border-[#C69749]/65 bg-white">
                <img
                  src="/assets/images/hero-courtyard.jpg"
                  alt="Sunlit South Indian courtyard with brass urlis, jasmine, and marigold flowers"
                  className="w-full aspect-[3/4] object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#C69749] text-[#1F4239] shadow-md">
                <span className="font-crest text-[11px] font-bold tracking-[0.22em] uppercase whitespace-nowrap">
                  04 • 12 • 2026
                </span>
              </div>
            </div>

            <KolamArchDivider className="text-[#C69749] mt-9" />
          </motion.div>
        </div>
      </div>

      {/* Scalloped Transition Edge into Pearl White Journey Section */}
      <ScallopedBandEdge fill="#FCFBF8" />
    </section>
  );
};

import React, { useState, useEffect } from 'react';
import { Calendar, Clock, Utensils, ArrowDown } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Language, ThemeMode } from '../data/invitation';
import { EVENT_CONFIG, invitationContent } from '../data/invitation';
import { LotusCrest, KolamArchDivider, ScallopedBandEdge } from './TempleMotifs';

interface ArchHeroSectionProps {
  currentLang: Language;
  theme: ThemeMode;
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

export const ArchHeroSection: React.FC<ArchHeroSectionProps> = ({ currentLang, theme }) => {
  const copy = invitationContent[currentLang].hero;
  const isTe = currentLang === 'te';
  const isDark = theme === 'dark';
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
      className={`relative w-full pt-20 sm:pt-24 overflow-hidden jali-grid-bg transition-colors duration-300 ${
        isDark
          ? 'bg-[#0B242B] text-[#FAF7F0]'
          : 'bg-gradient-to-b from-[#E7F0EA] via-[#EEF4EF] to-[#E5EEE8] text-[#223833]'
      }`}
    >
      {/* Ambient halo behind hero */}
      <div
        className={`pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full blur-3xl ${
          isDark ? 'opacity-25' : 'opacity-55'
        }`}
        style={{
          background: isDark
            ? 'radial-gradient(circle, #D98B28 0%, #D8B467 35%, transparent 72%)'
            : 'radial-gradient(circle, #FFF8E6 0%, #F5E6C4 45%, transparent 75%)',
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
            <div
              className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border mb-5 ${
                isDark
                  ? 'bg-[#123640]/90 border-[#D8B467]/40'
                  : 'bg-white/85 border-[#C69749]/45 shadow-xs'
              }`}
            >
              <LotusCrest
                className={`w-4 h-4 ${isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}`}
              />
              <span
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase ${
                  isDark ? 'text-[#E8C574]' : 'text-[#2E5B4F]'
                }`}
              >
                {copy.eyebrow}
              </span>
            </div>

            <h1
              className={`${
                isTe
                  ? 'font-te-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.2]'
                  : 'font-editorial text-3xl sm:text-5xl lg:text-[58px] leading-[1.1]'
              } font-semibold tracking-tight ${
                isDark ? 'text-[#FAF7F0]' : 'text-[#1F4239]'
              }`}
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
              } leading-relaxed mt-5 max-w-xl ${
                isDark ? 'text-[#FAF7F0]/80' : 'text-[#536B65]'
              }`}
            >
              {copy.subtitle}
            </p>

            {/* Hosts Banner Card */}
            <div
              className={`mt-6 w-full max-w-xl rounded-2xl border px-5 py-4 backdrop-blur-sm ${
                isDark
                  ? 'bg-[#123640]/75 border-[#D8B467]/35'
                  : 'bg-white/85 border-[#C69749]/45 shadow-[0_8px_24px_rgba(31,66,57,0.06)]'
              }`}
            >
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[11px] uppercase tracking-[0.2em] font-bold ${
                  isDark ? 'text-[#D8B467]' : 'text-[#B85364]'
                }`}
              >
                {copy.hostsIntro}
              </p>
              <p
                className={`${
                  isTe ? 'font-te-serif text-lg sm:text-xl' : 'font-editorial text-lg sm:text-xl'
                } font-semibold mt-1 ${isDark ? 'text-[#FAF7F0]' : 'text-[#1F4239]'}`}
              >
                {copy.hostsNames}
              </p>
            </div>

            {/* Date, Muhurtham & Lunch Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 mt-5">
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold ${
                  isDark
                    ? 'bg-[#FAF7F0]/10 border-[#D8B467]/35 text-[#FAF7F0]'
                    : 'bg-white/90 border-[#C69749]/45 text-[#1F4239] shadow-xs'
                }`}
              >
                <Calendar
                  size={15}
                  className={isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}
                />
                <span className={isTe ? 'font-te-sans' : 'font-ui'}>{copy.dateBadge}</span>
              </div>
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold ${
                  isDark
                    ? 'bg-[#123640]/90 border-[#D8B467]/50 text-[#E8C574]'
                    : 'bg-[#EAF1EC] border-[#C69749]/55 text-[#1F4239] shadow-xs'
                }`}
              >
                <Clock
                  size={15}
                  className={isDark ? 'text-[#E8C574]' : 'text-[#2E5B4F]'}
                />
                <span className={isTe ? 'font-te-sans' : 'font-ui'}>{copy.muhurthamBadge}</span>
              </div>
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs sm:text-sm font-semibold ${
                  isDark
                    ? 'bg-[#D98B28]/20 border-[#D98B28]/50 text-[#F8D082]'
                    : 'bg-[#F9EFE2] border-[#C69749]/60 text-[#8F6522] shadow-xs'
                }`}
              >
                <Utensils
                  size={15}
                  className={isDark ? 'text-[#F8D082]' : 'text-[#C69749]'}
                />
                <span className={isTe ? 'font-te-sans' : 'font-ui'}>{copy.lunchBadge}</span>
              </div>
            </div>

            {/* Live Countdown Widget */}
            <div className="mt-7 w-full max-w-md">
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-[11px] uppercase tracking-[0.2em] font-semibold mb-2.5 ${
                  isDark ? 'text-[#E8C574]/85' : 'text-[#2E5B4F]'
                }`}
              >
                {copy.countdownTitle}
              </p>

              {countdown.passed ? (
                <div
                  className={`rounded-2xl border px-5 py-3 font-semibold ${
                    isDark
                      ? 'bg-[#123640] border-[#D8B467]/50 text-[#E8C574]'
                      : 'bg-white/90 border-[#C69749]/55 text-[#1F4239] shadow-xs'
                  }`}
                >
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
                      className={`rounded-xl border py-2.5 px-2 text-center ${
                        isDark
                          ? 'bg-[#07181D]/85 border-[#D8B467]/35 shadow-inner'
                          : 'bg-white/90 border-[#C69749]/45 shadow-[0_6px_18px_rgba(31,66,57,0.06)]'
                      }`}
                    >
                      <div
                        className={`font-crest text-xl sm:text-2xl font-bold tabular-nums ${
                          isDark ? 'text-[#E8C574]' : 'text-[#1F4239]'
                        }`}
                      >
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div
                        className={`${
                          isTe ? 'font-te-sans' : 'font-ui'
                        } text-[10px] sm:text-[11px] uppercase tracking-wider mt-0.5 ${
                          isDark ? 'text-[#FAF7F0]/70' : 'text-[#536B65]'
                        }`}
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
              className={`mt-7 cursor-pointer inline-flex items-center gap-2 text-xs sm:text-sm font-semibold transition-colors ${
                isDark
                  ? 'text-[#D8B467] hover:text-[#F8D082]'
                  : 'text-[#2E5B4F] hover:text-[#1F4239]'
              } ${isTe ? 'font-te-sans' : 'font-ui'}`}
            >
              <span>{copy.scrollPrompt}</span>
              <ArrowDown
                size={15}
                className={`animate-bounce ${isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}`}
              />
            </button>
          </motion.div>

          {/* Right Column: Arched Temple-Window Courtyard Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="lg:col-span-5 flex flex-col items-center"
          >
            <div
              className={`relative w-full max-w-[290px] sm:max-w-[380px] lg:max-w-[400px] p-2.5 sm:p-3 arch-frame ${
                isDark
                  ? 'bg-gradient-to-b from-[#D8B467]/45 via-[#D8B467]/15 to-[#123640]/60 shadow-[0_24px_70px_rgba(0,0,0,0.55)]'
                  : 'bg-gradient-to-b from-[#DFB96E]/55 via-white/75 to-[#D9E5DD]/80 shadow-[0_24px_60px_rgba(31,66,57,0.16)]'
              }`}
            >
              <div
                className={`overflow-hidden arch-frame border ${
                  isDark ? 'border-[#D8B467]/50 bg-[#07181D]' : 'border-[#C69749]/65 bg-white'
                }`}
              >
                <img
                  src="/assets/images/hero-courtyard.jpg"
                  alt="Sunlit South Indian courtyard with brass urlis, jasmine, and marigold flowers"
                  className="w-full aspect-[3/4] object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div
                className={`absolute -bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-1.5 rounded-full border shadow-lg ${
                  isDark
                    ? 'bg-[#0B242B] border-[#D8B467] text-[#E8C574]'
                    : 'bg-white border-[#C69749] text-[#1F4239]'
                }`}
              >
                <span className="font-crest text-[11px] font-bold tracking-[0.22em] uppercase whitespace-nowrap">
                  04 • 12 • 2026
                </span>
              </div>
            </div>

            <KolamArchDivider
              className={`mt-9 ${isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}`}
            />
          </motion.div>
        </div>
      </div>

      {/* Scalloped Transition Edge */}
      <ScallopedBandEdge fill={isDark ? '#FAF7F0' : '#FCFBF8'} />
    </section>
  );
};

import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Language, ThemeMode } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest, KolamArchDivider } from './TempleMotifs';

interface BlessingPatrikaSectionProps {
  currentLang: Language;
  theme: ThemeMode;
}

export const BlessingPatrikaSection: React.FC<BlessingPatrikaSectionProps> = ({
  currentLang,
  theme,
}) => {
  const copy = invitationContent[currentLang].blessings;
  const isTe = currentLang === 'te';
  const isDark = theme === 'dark';
  const [hasBlessed, setHasBlessed] = useState(false);
  const [blessingCount, setBlessingCount] = useState(0);

  const handleSendBlessings = () => {
    setHasBlessed(true);
    setBlessingCount((prev) => prev + 1);

    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.65 },
      colors: isDark
        ? ['#D8B467', '#D98B28', '#A8384B', '#123640', '#FAF7F0']
        : ['#C69749', '#DFB96E', '#B85364', '#2E5B4F', '#FCFBF8'],
    });
  };

  return (
    <section
      id="blessings"
      aria-label="Invitation Letter and Blessings"
      className={`relative w-full py-16 sm:py-24 kolam-dot-bg overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#FAF7F0] text-[#17282E]' : 'bg-[#FCFBF8] text-[#223833]'
      }`}
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className={`relative rounded-3xl border-2 p-5 sm:p-12 md:p-14 text-center ${
            isDark
              ? 'bg-white/95 border-[#D8B467]/55 shadow-[0_22px_60px_rgba(11,36,43,0.09)]'
              : 'bg-white border-[#C69749]/50 shadow-[0_22px_60px_rgba(31,66,57,0.08)]'
          }`}
        >
          {/* Inner hairline gold patrika border */}
          <div
            className={`pointer-events-none absolute inset-2 sm:inset-3 rounded-2xl border ${
              isDark ? 'border-[#123640]/15' : 'border-[#2E5B4F]/15'
            }`}
          />

          <div className="relative z-10 flex flex-col items-center">
            <LotusCrest
              className={`w-11 h-11 mb-3 ${isDark ? 'text-[#A8384B]' : 'text-[#B85364]'}`}
            />

            <p
              className={`${
                isTe ? 'font-te-sans' : 'font-ui'
              } text-xs font-bold uppercase tracking-[0.25em] mb-2 ${
                isDark ? 'text-[#A8384B]' : 'text-[#B85364]'
              }`}
            >
              {copy.eyebrow}
            </p>

            <h2
              className={`${
                isTe ? 'font-te-serif text-3xl sm:text-5xl' : 'font-editorial text-3xl sm:text-5xl'
              } font-semibold ${isDark ? 'text-[#0B242B]' : 'text-[#1F4239]'}`}
            >
              {copy.heading}
            </h2>

            <KolamArchDivider
              className={`my-6 ${isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}`}
            />

            <blockquote
              className={`${
                isTe
                  ? 'font-te-serif text-lg sm:text-2xl'
                  : 'font-editorial italic text-xl sm:text-2xl'
              } max-w-2xl leading-relaxed ${isDark ? 'text-[#123640]' : 'text-[#2E5B4F]'}`}
            >
              {copy.quote}
            </blockquote>

            <p
              className={`${
                isTe ? 'font-te-sans text-sm sm:text-base' : 'font-ui text-sm sm:text-base'
              } max-w-xl leading-relaxed mt-5 ${isDark ? 'text-[#4B6268]' : 'text-[#536B65]'}`}
            >
              {copy.letterBody}
            </p>

            {/* Sign-off & Signature */}
            <div className="mt-8">
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-xs uppercase tracking-[0.2em] font-semibold ${
                  isDark ? 'text-[#A8384B]' : 'text-[#B85364]'
                }`}
              >
                {copy.signOffLabel}
              </p>
              <p
                className={`${
                  isTe
                    ? 'font-te-serif text-2xl sm:text-3xl font-bold mt-2'
                    : 'font-calligraphy text-3xl sm:text-5xl mt-1'
                } ${isDark ? 'text-[#0B242B]' : 'text-[#1F4239]'}`}
              >
                {copy.hostSignature}
              </p>
            </div>

            {/* Interactive Confetti Blessings Trigger */}
            <div className="mt-9 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleSendBlessings}
                className={`cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border transition-all active:scale-95 text-xs sm:text-sm font-semibold tracking-wide ${
                  isDark
                    ? 'bg-gradient-to-r from-[#0B242B] via-[#123640] to-[#0B242B] hover:from-[#123640] hover:to-[#1A4854] text-[#E8C574] border-[#D8B467] font-bold shadow-[0_10px_28px_rgba(11,36,43,0.22)]'
                    : 'bg-[#2E5B4F] hover:bg-[#1F4239] text-[#FCFBF8] border-[#C69749]/60 shadow-[0_10px_28px_rgba(31,66,57,0.16)]'
                } ${isTe ? 'font-te-sans' : 'font-ui'}`}
              >
                <Sparkles
                  size={16}
                  className={isDark ? 'text-[#E8C574]' : 'text-[#DFB96E]'}
                />
                <span>{copy.blessingBtn}</span>
              </button>

              {hasBlessed && (
                <div
                  className={`inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl sm:rounded-full border text-xs sm:text-sm font-medium mt-1 ${
                    isDark
                      ? 'bg-[#EFE7D8] text-[#0B242B] border-[#D8B467]/60'
                      : 'bg-[#EAF1EC] text-[#1F4239] border-[#C69749]/55'
                  }`}
                >
                  <CheckCircle2
                    size={15}
                    className={`shrink-0 ${isDark ? 'text-[#123640]' : 'text-[#2E5B4F]'}`}
                  />
                  <span className={isTe ? 'font-te-sans' : 'font-ui'}>
                    {copy.blessingConfirmed} ({blessingCount} {copy.blessingCountLabel})
                  </span>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

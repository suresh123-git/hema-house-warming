import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Language } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest, KolamArchDivider } from './TempleMotifs';

interface BlessingPatrikaSectionProps {
  currentLang: Language;
}

export const BlessingPatrikaSection: React.FC<BlessingPatrikaSectionProps> = ({ currentLang }) => {
  const copy = invitationContent[currentLang].blessings;
  const isTe = currentLang === 'te';
  const [hasBlessed, setHasBlessed] = useState(false);
  const [blessingCount, setBlessingCount] = useState(0);

  const handleSendBlessings = () => {
    setHasBlessed(true);
    setBlessingCount((prev) => prev + 1);

    confetti({
      particleCount: 75,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#C69749', '#DFB96E', '#B85364', '#2E5B4F', '#FCFBF8'],
    });
  };

  return (
    <section
      id="blessings"
      aria-label="Invitation Letter and Blessings"
      className="relative w-full bg-[#FCFBF8] text-[#223833] py-16 sm:py-24 kolam-dot-bg overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-5 sm:px-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="relative rounded-3xl bg-white border-2 border-[#C69749]/50 p-5 sm:p-12 md:p-14 text-center shadow-[0_22px_60px_rgba(31,66,57,0.08)]"
        >
          {/* Inner hairline gold patrika border */}
          <div className="pointer-events-none absolute inset-2 sm:inset-3 rounded-2xl border border-[#2E5B4F]/15" />

          <div className="relative z-10 flex flex-col items-center">
            <LotusCrest className="w-11 h-11 text-[#B85364] mb-3" />

            <p
              className={`${
                isTe ? 'font-te-sans' : 'font-ui'
              } text-xs font-bold uppercase tracking-[0.25em] text-[#B85364] mb-2`}
            >
              {copy.eyebrow}
            </p>

            <h2
              className={`${
                isTe ? 'font-te-serif text-3xl sm:text-5xl' : 'font-editorial text-3xl sm:text-5xl'
              } font-semibold text-[#1F4239]`}
            >
              {copy.heading}
            </h2>

            <KolamArchDivider className="text-[#C69749] my-6" />

            <blockquote
              className={`${
                isTe
                  ? 'font-te-serif text-lg sm:text-2xl'
                  : 'font-editorial italic text-xl sm:text-2xl'
              } text-[#2E5B4F] max-w-2xl leading-relaxed`}
            >
              {copy.quote}
            </blockquote>

            <p
              className={`${
                isTe ? 'font-te-sans text-sm sm:text-base' : 'font-ui text-sm sm:text-base'
              } text-[#536B65] max-w-xl leading-relaxed mt-5`}
            >
              {copy.letterBody}
            </p>

            {/* Sign-off & Signature */}
            <div className="mt-8">
              <p
                className={`${
                  isTe ? 'font-te-sans' : 'font-ui'
                } text-xs uppercase tracking-[0.2em] text-[#B85364] font-semibold`}
              >
                {copy.signOffLabel}
              </p>
              <p
                className={`${
                  isTe
                    ? 'font-te-serif text-2xl sm:text-3xl font-bold mt-2'
                    : 'font-calligraphy text-3xl sm:text-5xl mt-1'
                } text-[#1F4239]`}
              >
                {copy.hostSignature}
              </p>
            </div>

            {/* Interactive Confetti Blessings Trigger */}
            <div className="mt-9 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={handleSendBlessings}
                className={`cursor-pointer inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#2E5B4F] hover:bg-[#1F4239] text-[#FCFBF8] border border-[#C69749]/60 shadow-[0_10px_28px_rgba(31,66,57,0.16)] transition-all active:scale-95 text-xs sm:text-sm font-semibold tracking-wide ${
                  isTe ? 'font-te-sans' : 'font-ui'
                }`}
              >
                <Sparkles size={16} className="text-[#DFB96E]" />
                <span>{copy.blessingBtn}</span>
              </button>

              {hasBlessed && (
                <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-2 rounded-2xl sm:rounded-full bg-[#EAF1EC] text-[#1F4239] border border-[#C69749]/55 text-xs sm:text-sm font-medium mt-1">
                  <CheckCircle2 size={15} className="text-[#2E5B4F] shrink-0" />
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

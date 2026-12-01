import React from 'react';
import { motion } from 'framer-motion';
import type { Language, ThemeMode } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { KolamArchDivider } from './TempleMotifs';

interface JourneyBentoSectionProps {
  currentLang: Language;
  theme: ThemeMode;
}

export const JourneyBentoSection: React.FC<JourneyBentoSectionProps> = ({
  currentLang,
  theme,
}) => {
  const copy = invitationContent[currentLang].journey;
  const isTe = currentLang === 'te';
  const isDark = theme === 'dark';

  return (
    <section
      id="journey"
      aria-label="Milestone & Home Story"
      className={`relative w-full py-16 sm:py-24 kolam-dot-bg overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#FAF7F0] text-[#17282E]' : 'bg-[#FCFBF8] text-[#223833]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mb-12"
        >
          <p
            className={`${
              isTe ? 'font-te-sans' : 'font-ui'
            } text-xs font-bold uppercase tracking-[0.25em] mb-3 ${
              isDark ? 'text-[#A8384B]' : 'text-[#B85364]'
            }`}
          >
            {copy.eyebrow}
          </p>
          <h2
            className={`${
              isTe ? 'font-te-serif text-3xl sm:text-5xl' : 'font-editorial text-3xl sm:text-5xl'
            } font-semibold leading-tight ${isDark ? 'text-[#0B242B]' : 'text-[#1F4239]'}`}
          >
            {copy.heading}
          </h2>
          <p
            className={`${
              isTe ? 'font-te-sans text-base' : 'font-ui text-sm sm:text-base'
            } leading-relaxed mt-4 ${isDark ? 'text-[#4B6268]' : 'text-[#536B65]'}`}
          >
            {copy.lead}
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Featured Arched Sanctuary Photo Tile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
            className={`lg:col-span-6 relative rounded-3xl overflow-hidden border flex flex-col justify-end min-h-[260px] sm:min-h-[380px] lg:min-h-[420px] ${
              isDark
                ? 'bg-[#123640] border-[#D8B467]/40 shadow-[0_18px_45px_rgba(11,36,43,0.12)]'
                : 'bg-[#EAF1EC] border-[#C69749]/45 shadow-[0_18px_45px_rgba(31,66,57,0.1)]'
            }`}
          >
            <img
              src="/assets/images/sanctuary-interior.jpg"
              alt="Sunlit South Indian contemporary living sanctuary with peacock-teal velvet and brass accents"
              className="absolute inset-0 w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
            />
            <div
              className={`absolute inset-0 bg-gradient-to-t ${
                isDark
                  ? 'from-[#0B242B]/90 via-[#0B242B]/20'
                  : 'from-[#1F4239]/85 via-[#1F4239]/15'
              } to-transparent`}
            />
            <div className="relative z-10 p-6 sm:p-8 text-[#FAF7F0]">
              <span
                className={`inline-block w-10 h-0.5 mb-3 ${
                  isDark ? 'bg-[#D8B467]' : 'bg-[#DFB96E]'
                }`}
              />
              <p
                className={`${
                  isTe ? 'font-te-serif text-lg' : 'font-editorial italic text-lg sm:text-xl'
                } text-[#FCFBF8]`}
              >
                {copy.photoCaption}
              </p>
            </div>
          </motion.div>

          {/* 3 Staggered Bento Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {copy.cards.map((card, index) => {
              const isFeature = index === 2;
              return (
                <motion.div
                  key={card.number}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                  className={`rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                    isFeature
                      ? isDark
                        ? 'sm:col-span-2 bg-[#123640] text-[#FAF7F0] border-[#D8B467]/45 shadow-[0_14px_34px_rgba(11,36,43,0.16)]'
                        : 'sm:col-span-2 bg-[#EAF1EC] text-[#1F4239] border-[#C69749]/55 shadow-[0_14px_34px_rgba(31,66,57,0.08)]'
                      : isDark
                      ? 'bg-white/85 text-[#17282E] border-[#D8B467]/35 shadow-[0_10px_28px_rgba(11,36,43,0.06)]'
                      : 'bg-white text-[#223833] border-[#C69749]/35 shadow-[0_10px_28px_rgba(31,66,57,0.05)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`font-crest text-xs font-bold tracking-[0.2em] px-3 py-1 rounded-full ${
                        isFeature
                          ? isDark
                            ? 'bg-[#D8B467]/20 text-[#E8C574] border border-[#D8B467]/40'
                            : 'bg-white/85 text-[#2E5B4F] border border-[#C69749]/45'
                          : isDark
                          ? 'bg-[#FAF7F0] text-[#A8384B] border border-[#A8384B]/20'
                          : 'bg-[#FCFBF8] text-[#B85364] border border-[#B85364]/25'
                      }`}
                    >
                      {card.number} • {card.label}
                    </span>
                  </div>

                  <h3
                    className={`${
                      isTe ? 'font-te-serif text-xl' : 'font-editorial text-xl sm:text-2xl'
                    } font-semibold mb-2.5 ${
                      isFeature && isDark
                        ? 'text-[#FAF7F0]'
                        : isDark
                        ? 'text-[#0B242B]'
                        : 'text-[#1F4239]'
                    }`}
                  >
                    {card.title}
                  </h3>

                  <p
                    className={`${
                      isTe ? 'font-te-sans text-sm' : 'font-ui text-sm'
                    } leading-relaxed ${
                      isFeature && isDark
                        ? 'text-[#FAF7F0]/80'
                        : isDark
                        ? 'text-[#4B6268]'
                        : 'text-[#536B65]'
                    }`}
                  >
                    {card.body}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        <KolamArchDivider
          className={`mt-14 ${isDark ? 'text-[#123640]' : 'text-[#C69749]'}`}
        />
      </div>
    </section>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import type { Language } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { KolamArchDivider } from './TempleMotifs';

interface JourneyBentoSectionProps {
  currentLang: Language;
}

export const JourneyBentoSection: React.FC<JourneyBentoSectionProps> = ({ currentLang }) => {
  const copy = invitationContent[currentLang].journey;
  const isTe = currentLang === 'te';

  return (
    <section
      id="journey"
      aria-label="Milestone & Home Story"
      className="relative w-full bg-[#FAF7F0] text-[#17282E] py-16 sm:py-24 kolam-dot-bg overflow-hidden"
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
            } text-xs font-bold uppercase tracking-[0.25em] text-[#A8384B] mb-3`}
          >
            {copy.eyebrow}
          </p>
          <h2
            className={`${
              isTe ? 'font-te-serif text-3xl sm:text-5xl' : 'font-editorial text-3xl sm:text-5xl'
            } font-semibold text-[#0B242B] leading-tight`}
          >
            {copy.heading}
          </h2>
          <p
            className={`${
              isTe ? 'font-te-sans text-base' : 'font-ui text-sm sm:text-base'
            } text-[#4B6268] leading-relaxed mt-4`}
          >
            {copy.lead}
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid: Left Sanctuary Visual + Right 3 Milestone Tiles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Featured Arched Sanctuary Photo Tile */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6 relative rounded-3xl overflow-hidden bg-[#123640] border border-[#D8B467]/40 shadow-[0_18px_45px_rgba(11,36,43,0.12)] flex flex-col justify-end min-h-[260px] sm:min-h-[380px] lg:min-h-[420px]"
          >
            <img
              src="/assets/images/sanctuary-interior.jpg"
              alt="Sunlit South Indian contemporary living sanctuary with peacock-teal velvet and brass accents"
              className="absolute inset-0 w-full h-full object-cover hover:scale-[1.03] transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B242B]/90 via-[#0B242B]/20 to-transparent" />
            <div className="relative z-10 p-6 sm:p-8 text-[#FAF7F0]">
              <span className="inline-block w-10 h-0.5 bg-[#D8B467] mb-3" />
              <p
                className={`${
                  isTe ? 'font-te-serif text-lg' : 'font-editorial italic text-lg sm:text-xl'
                } text-[#FAF7F0]`}
              >
                {copy.photoCaption}
              </p>
            </div>
          </motion.div>

          {/* 3 Staggered Bento Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {copy.cards.map((card, index) => (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className={`rounded-3xl p-6 border transition-all duration-300 hover:-translate-y-1 ${
                  index === 2
                    ? 'sm:col-span-2 bg-[#123640] text-[#FAF7F0] border-[#D8B467]/45 shadow-[0_14px_34px_rgba(11,36,43,0.16)]'
                    : 'bg-white/85 text-[#17282E] border-[#D8B467]/35 shadow-[0_10px_28px_rgba(11,36,43,0.06)]'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`font-crest text-xs font-bold tracking-[0.2em] px-3 py-1 rounded-full ${
                      index === 2
                        ? 'bg-[#D8B467]/20 text-[#E8C574] border border-[#D8B467]/40'
                        : 'bg-[#FAF7F0] text-[#A8384B] border border-[#A8384B]/20'
                    }`}
                  >
                    {card.number} • {card.label}
                  </span>
                </div>

                <h3
                  className={`${
                    isTe ? 'font-te-serif text-xl' : 'font-editorial text-xl sm:text-2xl'
                  } font-semibold mb-2.5 ${index === 2 ? 'text-[#FAF7F0]' : 'text-[#0B242B]'}`}
                >
                  {card.title}
                </h3>

                <p
                  className={`${
                    isTe ? 'font-te-sans text-sm' : 'font-ui text-sm'
                  } leading-relaxed ${index === 2 ? 'text-[#FAF7F0]/80' : 'text-[#4B6268]'}`}
                >
                  {card.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <KolamArchDivider className="text-[#123640] mt-14" />
      </div>
    </section>
  );
};

import React from 'react';
import { ArrowUp, RotateCcw } from 'lucide-react';
import type { Language, ThemeMode } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest, ScallopedBandEdge } from './TempleMotifs';

interface CourtyardFooterProps {
  currentLang: Language;
  theme: ThemeMode;
  onReplayEntrance: () => void;
}

export const CourtyardFooter: React.FC<CourtyardFooterProps> = ({
  currentLang,
  theme,
  onReplayEntrance,
}) => {
  const copy = invitationContent[currentLang].footer;
  const isTe = currentLang === 'te';
  const isDark = theme === 'dark';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      aria-label="Invitation Footer"
      className={`relative w-full overflow-hidden transition-colors duration-300 ${
        isDark ? 'bg-[#07181D] text-[#FAF7F0]' : 'bg-[#DFEAE3] text-[#1F4239]'
      }`}
    >
      <ScallopedBandEdge fill={isDark ? '#FAF7F0' : '#FCFBF8'} flip />

      <div className="max-w-5xl mx-auto px-6 pt-12 pb-28 text-center flex flex-col items-center">
        <LotusCrest
          className={`w-10 h-10 mb-3 ${isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}`}
        />

        <h3
          className={`${
            isTe ? 'font-te-serif text-xl sm:text-2xl' : 'font-editorial text-2xl sm:text-3xl'
          } font-semibold ${isDark ? 'text-[#FAF7F0]' : 'text-[#1F4239]'}`}
        >
          {copy.familyBanner}
        </h3>

        <p
          className={`${
            isTe ? 'font-te-sans text-sm sm:text-base' : 'font-ui text-sm sm:text-base'
          } font-semibold mt-2 ${isDark ? 'text-[#E8C574]' : 'text-[#2E5B4F]'}`}
        >
          {copy.hosts}
        </p>

        <p
          className={`${
            isTe ? 'font-te-sans text-xs sm:text-sm' : 'font-ui text-xs sm:text-sm'
          } mt-1.5 ${isDark ? 'text-[#FAF7F0]/70' : 'text-[#536B65]'}`}
        >
          {copy.dateAndPlace}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
          <button
            type="button"
            onClick={scrollToTop}
            className={`cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-medium transition-colors ${
              isDark
                ? 'bg-[#123640] hover:bg-[#1A4854] border-[#D8B467]/40 text-[#FAF7F0]'
                : 'bg-white hover:bg-[#FCFBF8] border-[#C69749]/50 text-[#1F4239] shadow-2xs'
            } ${isTe ? 'font-te-sans' : 'font-ui'}`}
          >
            <ArrowUp
              size={14}
              className={isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}
            />
            <span>{copy.backToTop}</span>
          </button>

          <button
            type="button"
            onClick={onReplayEntrance}
            className={`cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-medium transition-colors ${
              isDark
                ? 'bg-[#123640] hover:bg-[#1A4854] border-[#D8B467]/40 text-[#FAF7F0]'
                : 'bg-white hover:bg-[#FCFBF8] border-[#C69749]/50 text-[#1F4239] shadow-2xs'
            } ${isTe ? 'font-te-sans' : 'font-ui'}`}
          >
            <RotateCcw
              size={14}
              className={isDark ? 'text-[#D8B467]' : 'text-[#C69749]'}
            />
            <span>{copy.replayEntrance}</span>
          </button>
        </div>

        <p
          className={`${
            isTe ? 'font-te-sans' : 'font-ui'
          } text-[11px] mt-6 ${isDark ? 'text-[#FAF7F0]/45' : 'text-[#536B65]/80'}`}
        >
          {copy.closingLine}
        </p>
      </div>
    </footer>
  );
};

import React from 'react';
import { ArrowUp, RotateCcw } from 'lucide-react';
import type { Language } from '../data/invitation';
import { invitationContent } from '../data/invitation';
import { LotusCrest, ScallopedBandEdge } from './TempleMotifs';

interface CourtyardFooterProps {
  currentLang: Language;
  onReplayEntrance: () => void;
}

export const CourtyardFooter: React.FC<CourtyardFooterProps> = ({
  currentLang,
  onReplayEntrance,
}) => {
  const copy = invitationContent[currentLang].footer;
  const isTe = currentLang === 'te';

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      aria-label="Invitation Footer"
      className="relative w-full bg-[#DFEAE3] text-[#1F4239] overflow-hidden"
    >
      <ScallopedBandEdge fill="#FCFBF8" flip />

      <div className="max-w-5xl mx-auto px-6 pt-12 pb-28 text-center flex flex-col items-center">
        <LotusCrest className="w-10 h-10 text-[#C69749] mb-3" />

        <h3
          className={`${
            isTe ? 'font-te-serif text-xl sm:text-2xl' : 'font-editorial text-2xl sm:text-3xl'
          } text-[#1F4239] font-semibold`}
        >
          {copy.familyBanner}
        </h3>

        <p
          className={`${
            isTe ? 'font-te-sans text-sm sm:text-base' : 'font-ui text-sm sm:text-base'
          } text-[#2E5B4F] font-semibold mt-2`}
        >
          {copy.hosts}
        </p>

        <p
          className={`${
            isTe ? 'font-te-sans text-xs sm:text-sm' : 'font-ui text-xs sm:text-sm'
          } text-[#536B65] mt-1.5`}
        >
          {copy.dateAndPlace}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
          <button
            type="button"
            onClick={scrollToTop}
            className={`cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FCFBF8] border border-[#C69749]/50 text-xs font-medium text-[#1F4239] shadow-2xs transition-colors ${
              isTe ? 'font-te-sans' : 'font-ui'
            }`}
          >
            <ArrowUp size={14} className="text-[#C69749]" />
            <span>{copy.backToTop}</span>
          </button>

          <button
            type="button"
            onClick={onReplayEntrance}
            className={`cursor-pointer inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#FCFBF8] border border-[#C69749]/50 text-xs font-medium text-[#1F4239] shadow-2xs transition-colors ${
              isTe ? 'font-te-sans' : 'font-ui'
            }`}
          >
            <RotateCcw size={14} className="text-[#C69749]" />
            <span>{copy.replayEntrance}</span>
          </button>
        </div>

        <p
          className={`${
            isTe ? 'font-te-sans' : 'font-ui'
          } text-[11px] text-[#536B65]/80 mt-6`}
        >
          {copy.closingLine}
        </p>
      </div>
    </footer>
  );
};

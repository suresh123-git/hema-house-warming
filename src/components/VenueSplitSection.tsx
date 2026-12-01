import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Language } from '../data/invitation';
import { EVENT_CONFIG, invitationContent } from '../data/invitation';
import { ScallopedBandEdge } from './TempleMotifs';

interface VenueSplitSectionProps {
  currentLang: Language;
}

export const VenueSplitSection: React.FC<VenueSplitSectionProps> = ({ currentLang }) => {
  const copy = invitationContent[currentLang].venue;
  const isTe = currentLang === 'te';
  const [copied, setCopied] = useState(false);

  const handleCopyLocation = async () => {
    try {
      await navigator.clipboard.writeText(EVENT_CONFIG.mapsUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="venue"
      aria-label="Venue and Directions"
      className="relative w-full bg-[#E7F0EA] text-[#223833] overflow-hidden jali-grid-bg"
    >
      {/* Scalloped Transition from Champagne Sand above */}
      <ScallopedBandEdge fill="#F5EFE6" flip />

      <div className="max-w-6xl mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p
            className={`${
              isTe ? 'font-te-sans' : 'font-ui'
            } text-xs font-bold uppercase tracking-[0.25em] text-[#B85364] mb-3`}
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
          <p
            className={`${
              isTe ? 'font-te-sans text-base' : 'font-ui text-sm sm:text-base'
            } text-[#536B65] mt-3`}
          >
            {copy.subtitle}
          </p>
        </div>

        {/* Full-Width Split Travel Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-[#C69749]/50 bg-white shadow-[0_22px_56px_rgba(31,66,57,0.1)]"
        >
          {/* Left: Stylized Compass & GPS Pin Panel */}
          <div className="lg:col-span-7 relative p-7 sm:p-10 flex flex-col justify-between min-h-[290px] bg-gradient-to-br from-[#F9F6EE] via-[#FCFBF8] to-[#EEF4EF]">
            {/* Concentric Compass Circles */}
            <svg
              viewBox="0 0 400 260"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="290" cy="130" r="45" stroke="#C69749" strokeWidth="1" strokeDasharray="4 4" />
              <circle cx="290" cy="130" r="85" stroke="#C69749" strokeWidth="1" />
              <circle cx="290" cy="130" r="125" stroke="#2E5B4F" strokeWidth="0.6" strokeDasharray="2 6" />
              <path d="M290 0V260M150 130H400" stroke="#C69749" strokeWidth="0.6" />
            </svg>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 max-w-full px-3 py-1.5 rounded-full bg-white border border-[#C69749]/45 text-[#2E5B4F] text-[11px] sm:text-xs font-semibold mb-5 shadow-2xs">
                <Compass size={14} className="shrink-0 text-[#C69749]" />
                <span className="font-ui tracking-wide truncate">{copy.coordsLabel}</span>
              </div>

              <div className="flex items-start gap-4">
                <div className="shrink-0 w-12 h-12 rounded-2xl bg-[#EAF1EC] border border-[#C69749]/55 flex items-center justify-center text-[#2E5B4F]">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3
                    className={`${
                      isTe ? 'font-te-serif text-2xl sm:text-3xl' : 'font-editorial text-2xl sm:text-3xl'
                    } font-semibold text-[#1F4239]`}
                  >
                    {copy.residenceName}
                  </h3>
                  <p
                    className={`${
                      isTe ? 'font-te-sans text-sm sm:text-base' : 'font-ui text-sm sm:text-base'
                    } text-[#536B65] mt-1`}
                  >
                    {copy.cityLabel}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="relative z-10 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 mt-8">
              <a
                href={EVENT_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#2E5B4F] hover:bg-[#1F4239] text-[#FCFBF8] font-semibold text-xs sm:text-sm shadow-md transition-all active:scale-95 ${
                  isTe ? 'font-te-sans' : 'font-ui'
                }`}
              >
                <Navigation size={16} className="text-[#DFB96E]" />
                <span>{copy.openMapsBtn}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyLocation}
                className={`cursor-pointer inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#F5EFE6] text-[#1F4239] border border-[#C69749]/55 font-medium text-xs sm:text-sm transition-all active:scale-95 ${
                  isTe ? 'font-te-sans' : 'font-ui'
                }`}
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-[#2E5B4F]" />
                    <span className="text-[#2E5B4F] font-semibold">{copy.copiedFeedback}</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} className="text-[#C69749]" />
                    <span>{copy.copyCoordsBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Arrival Notes Panel */}
          <div className="lg:col-span-5 p-7 sm:p-10 bg-white text-[#223833] border-t lg:border-t-0 lg:border-l border-[#C69749]/25 flex flex-col justify-center">
            <h4
              className={`${
                isTe ? 'font-te-serif text-xl sm:text-2xl' : 'font-editorial text-xl sm:text-2xl'
              } font-semibold text-[#1F4239] mb-5`}
            >
              {copy.arrivalTitle}
            </h4>

            <ul className="space-y-4">
              {copy.arrivalNotes.map((note, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <span className="mt-1 shrink-0 w-6 h-6 rounded-full bg-[#EAF1EC] border border-[#C69749]/60 text-[#1F4239] font-crest text-xs font-bold flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <p
                    className={`${
                      isTe ? 'font-te-sans text-sm' : 'font-ui text-sm'
                    } text-[#536B65] leading-relaxed`}
                  >
                    {note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>

      {/* Scalloped Transition Edge into Pearl White Blessings Section */}
      <ScallopedBandEdge fill="#FCFBF8" />
    </section>
  );
};

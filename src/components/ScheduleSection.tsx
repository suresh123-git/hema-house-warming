import React from 'react';
import { CalendarPlus, Clock, Sparkles, Utensils } from 'lucide-react';
import { motion } from 'framer-motion';
import type { Language } from '../data/invitation';
import { EVENT_CONFIG, invitationContent } from '../data/invitation';

interface ScheduleSectionProps {
  currentLang: Language;
}

function downloadCalendarInvite() {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sabhapathi Family//Gruha Pravesam//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    'UID:sabhapathi-gruha-pravesam-20261204@hema-house-warming',
    'DTSTAMP:20261201T000000Z',
    'DTSTART:20261204T073000Z',
    'DTEND:20261204T103000Z',
    'SUMMARY:Sabhapathi Family House Warming Invitation (Kalavathi & Hemalatha)',
    'DESCRIPTION:Warmly invited by Sabhapathi Kalavathi & daughter Sabhapathi Hemalatha. Festive Lunch at 1:00 PM IST.',
    `LOCATION:Sabhapathi Residence, Visakhapatnam (${EVENT_CONFIG.coordinates})`,
    `URL:${EVENT_CONFIG.mapsUrl}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'sabhapathi-gruha-pravesam-2026.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export const ScheduleSection: React.FC<ScheduleSectionProps> = ({ currentLang }) => {
  const copy = invitationContent[currentLang].schedule;
  const isTe = currentLang === 'te';

  return (
    <section
      id="schedule"
      aria-label="Ceremony Itinerary and Schedule"
      className="relative w-full bg-[#F5EFE6] text-[#223833] py-16 sm:py-24 border-t border-[#E6DAC7] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-10">
        {/* Top Row: Heading + Add to Calendar Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p
              className={`${
                isTe ? 'font-te-sans' : 'font-ui'
              } text-xs font-bold uppercase tracking-[0.25em] text-[#B85364] mb-2.5`}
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
              } text-[#536B65] mt-2 max-w-xl`}
            >
              {copy.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={downloadCalendarInvite}
            className={`cursor-pointer self-start md:self-auto inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#2E5B4F] hover:bg-[#1F4239] text-[#FCFBF8] border border-[#C69749]/50 shadow-sm transition-all active:scale-95 text-xs sm:text-sm font-semibold ${
              isTe ? 'font-te-sans' : 'font-ui'
            }`}
          >
            <CalendarPlus size={17} className="text-[#DFB96E]" />
            <span>{copy.calendarBtn}</span>
          </button>
        </div>

        {/* Main Split: Left Vertical Ritual Timeline | Right Pooja Kalash Feature + Date/Lunch Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left 7 Cols: Timeline */}
          <div className="lg:col-span-7 space-y-5">
            {copy.stages.map((stage, idx) => (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`relative rounded-3xl p-6 sm:p-7 border transition-all ${
                  stage.highlight
                    ? 'bg-[#244940] text-[#FCFBF8] border-[#C69749] shadow-[0_18px_42px_rgba(31,66,57,0.16)]'
                    : 'bg-[#FCFBF8] text-[#223833] border-[#C69749]/40 shadow-xs'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] px-3 py-1 rounded-full ${
                      stage.highlight
                        ? 'bg-[#DFB96E] text-[#1F4239]'
                        : 'bg-[#F5EFE6] text-[#B85364]'
                    } ${isTe ? 'font-te-sans' : 'font-ui'}`}
                  >
                    {stage.highlight ? <Utensils size={12} /> : <Sparkles size={12} />}
                    {stage.tag}
                  </span>

                  <span
                    className={`inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold ${
                      stage.highlight ? 'text-[#DFB96E]' : 'text-[#2E5B4F]'
                    } ${isTe ? 'font-te-sans' : 'font-ui'}`}
                  >
                    <Clock size={14} />
                    {stage.time}
                  </span>
                </div>

                <h3
                  className={`${
                    isTe ? 'font-te-serif text-xl sm:text-2xl' : 'font-editorial text-xl sm:text-2xl'
                  } font-semibold mb-2 ${stage.highlight ? 'text-[#FCFBF8]' : 'text-[#1F4239]'}`}
                >
                  {stage.title}
                </h3>

                <p
                  className={`${
                    isTe ? 'font-te-sans text-sm' : 'font-ui text-sm'
                  } leading-relaxed ${stage.highlight ? 'text-[#FCFBF8]/85' : 'text-[#536B65]'}`}
                >
                  {stage.description}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Right 5 Cols: Ceremonial Still Life & Key Time Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            {/* Quick Highlight Pill Grid */}
            <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-3 sm:gap-4">
              <div className="rounded-2xl bg-[#FCFBF8] border border-[#C69749]/45 p-4 text-center shadow-xs">
                <p
                  className={`${
                    isTe ? 'font-te-sans' : 'font-ui'
                  } text-[11px] uppercase tracking-widest text-[#B85364] font-bold`}
                >
                  {copy.dateLabel}
                </p>
                <p
                  className={`${
                    isTe ? 'font-te-serif text-base sm:text-lg' : 'font-editorial text-base sm:text-lg'
                  } font-semibold text-[#1F4239] mt-1`}
                >
                  {copy.dateValue}
                </p>
              </div>
              <div className="rounded-2xl bg-[#EAF1EC] border border-[#C69749]/60 p-4 text-center shadow-xs text-[#1F4239]">
                <p
                  className={`${
                    isTe ? 'font-te-sans' : 'font-ui'
                  } text-[11px] uppercase tracking-widest text-[#2E5B4F] font-bold`}
                >
                  {copy.lunchLabel}
                </p>
                <p
                  className={`${
                    isTe ? 'font-te-serif text-base sm:text-lg' : 'font-editorial text-base sm:text-lg'
                  } font-semibold text-[#1F4239] mt-1`}
                >
                  {copy.lunchValue}
                </p>
              </div>
            </div>

            {/* Ceremonial Kalasham & Kuthuvilakku Image Card */}
            <div className="rounded-3xl overflow-hidden bg-white border border-[#C69749]/50 shadow-[0_16px_40px_rgba(31,66,57,0.1)]">
              <div className="overflow-hidden">
                <img
                  src="/assets/images/pooja-kalash.jpg"
                  alt="Brass Kalasham with mango leaves, coconut, lit Kuthuvilakku oil lamps, and jasmine garlands"
                  className="w-full aspect-[4/3] object-cover hover:scale-[1.03] transition-transform duration-700"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h4
                  className={`${
                    isTe ? 'font-te-serif text-lg' : 'font-editorial text-xl'
                  } text-[#1F4239] font-semibold`}
                >
                  {copy.photoTitle}
                </h4>
                <p
                  className={`${
                    isTe ? 'font-te-sans text-xs sm:text-sm' : 'font-ui text-xs sm:text-sm'
                  } text-[#536B65] mt-1`}
                >
                  {copy.photoSubtitle}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

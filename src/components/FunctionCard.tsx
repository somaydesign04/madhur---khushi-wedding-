import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, ArrowDownRight, X } from 'lucide-react';
import { weddingConfig, type WeddingFunctionItem } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';

interface FunctionCardItemProps {
  fn: WeddingFunctionItem;
  index: number;
  onSelect: (fn: WeddingFunctionItem) => void;
}

/**
 * Reusable Printed-Stationery Style Wedding Function Invitation Card
 */
export function FunctionCard({ fn, index, onSelect }: FunctionCardItemProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08 }}
      className="group relative flex flex-col"
    >
      {/* Subtle 3D Printed Stationery Card Stack Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-1 top-3 -bottom-2 rounded-[14px] bg-[#160A08]/25 blur-lg transition-all duration-300 group-hover:translate-y-1.5"
      />

      <button
        type="button"
        onClick={() => onSelect(fn)}
        className="relative flex h-full w-full flex-col overflow-hidden rounded-[12px] border border-[#C59B4E]/80 bg-ivory-paper p-2.5 text-center shadow-[0_14px_34px_rgba(32,18,8,0.16)] transition-transform duration-300 group-hover:-translate-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77B36] cursor-pointer"
      >
        {/* Inner Double Antique-Gold Stationery Frame */}
        <div className="relative flex h-full w-full flex-col border border-[#A77B36]/55 p-4 sm:p-5">
          <CornerOrnament
            color="#A77B36"
            className="pointer-events-none absolute -top-1 -left-1 h-8 w-8"
          />
          <CornerOrnament
            color="#A77B36"
            className="pointer-events-none absolute -top-1 -right-1 h-8 w-8 rotate-90"
          />
          <CornerOrnament
            color="#A77B36"
            className="pointer-events-none absolute -bottom-1 -right-1 h-8 w-8 rotate-180"
          />
          <CornerOrnament
            color="#A77B36"
            className="pointer-events-none absolute -bottom-1 -left-1 h-8 w-8 -rotate-90"
          />

          {/* Editorial Number & Function Title */}
          <p className="font-[family-name:var(--font-display)] text-[11px] font-semibold tracking-[0.28em] text-[#8A5F20] tabular-nums">
            {fn.number} · CELEBRATION
          </p>

          <h3 className="mt-2 font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-[0.12em] text-[#641B32] leading-snug text-balance">
            {fn.name}
          </h3>

          {/* Recessed Royal Arched 3D Visual Window */}
          <div className="relative mt-4 mb-5 w-full overflow-hidden rounded-t-[110px] rounded-b-[6px] border-2 border-[#C59B4E]/75 bg-[#101A35] shadow-[inset_0_2px_10px_rgba(0,0,0,0.4)]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={fn.image}
                alt={`${fn.displayTitle} 3D visual invitation scene`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              />
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 shadow-[inset_0_0_22px_rgba(16,26,53,0.35)]"
            />
          </div>

          {/* Date · Time · Special Note · Venue — Clean Unboxed Luxury Stationery Typography */}
          <div className="mt-auto flex flex-col items-center space-y-1.5">
            <p className="font-[family-name:var(--font-display)] text-xs sm:text-[13px] font-semibold tracking-[0.2em] text-[#101A35] tabular-nums">
              {fn.date.toUpperCase()}
            </p>

            <p className="font-[family-name:var(--font-editorial)] italic text-[17px] sm:text-[18px] font-semibold text-[#5C3D26]">
              {fn.time}
            </p>

            {fn.specialNote && (
              <p className="font-[family-name:var(--font-display)] text-[11px] font-semibold tracking-[0.26em] text-[#8A5F20] pt-0.5">
                {fn.specialNote}
              </p>
            )}

            <div className="my-2 h-px w-12 bg-[#D2AE69]/65" />

            <p className="font-[family-name:var(--font-display)] text-[11px] sm:text-xs font-semibold tracking-[0.14em] text-[#641B32]">
              {fn.venue}
            </p>
            <p className="font-[family-name:var(--font-editorial)] italic text-[14px] text-[#5C4533]">
              Diversion Road, {fn.city}
            </p>

            <span className="mt-3 inline-flex items-center gap-1 font-[family-name:var(--font-display)] text-[10px] font-semibold tracking-[0.24em] text-[#8A5F20] transition-colors group-hover:text-[#641B32]">
              <span>VIEW INVITATION</span>
              <ArrowDownRight className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}

/**
 * PAGE 07 – WEDDING FUNCTIONS
 * Showcases all 7 royal wedding functions in exact chronological order, grouped cleanly
 * under their respective dates (25, 26 & 27 December 2026), followed by the Baraat & Mamera
 * royal ceremonial details plaque.
 */
export function FunctionsSection() {
  const [selectedModalFn, setSelectedModalFn] = useState<WeddingFunctionItem | null>(null);

  // Preserve strict chronological grouping by dateGroup
  const dateGroups: Array<{ dateLabel: string; items: WeddingFunctionItem[] }> = [];
  for (const fn of weddingConfig.functions) {
    const existing = dateGroups.find((g) => g.dateLabel === fn.dateGroup);
    if (existing) {
      existing.items.push(fn);
    } else {
      dateGroups.push({ dateLabel: fn.dateGroup, items: [fn] });
    }
  }

  const { baraat, mamera } = weddingConfig.ceremonialDetails;

  return (
    <section
      id="wedding-functions"
      className="relative w-full overflow-hidden bg-maroon-damask py-20 sm:py-28 px-4 sm:px-8"
      aria-label="Our Wedding Celebrations"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D2AE69]/60 to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center mb-14 sm:mb-16"
        >
          <p className="font-[family-name:var(--font-display)] text-xs tracking-[0.32em] text-[#D2AE69]">
            THE ROYAL ITINERARY · {weddingConfig.couple.groomFirstName} &amp; {weddingConfig.couple.brideFirstName}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-medium tracking-[0.15em] text-gold-foil text-balance">
            OUR WEDDING CELEBRATIONS
          </h2>
          <p className="mt-4 font-[family-name:var(--font-editorial)] italic text-lg sm:text-xl text-[#FFF3DE]/90">
            Beautiful days filled with traditions, family warmth, music and royal celebrations.
          </p>
          <LotusDivider color="#D2AE69" className="mt-6" />
        </motion.div>

        {/* All Seven Functions Grouped Chronologically Under Their Respective Dates */}
        <div className="space-y-14 sm:space-y-16">
          {dateGroups.map((group) => (
            <div key={group.dateLabel}>
              {/* Ornate Antique-Gold Date Header */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65 }}
                className="mb-8 flex items-center justify-center gap-4"
              >
                <span
                  aria-hidden="true"
                  className="h-px flex-1 max-w-[110px] bg-gradient-to-r from-transparent via-[#D2AE69]/65 to-[#D2AE69]"
                />
                <h3 className="font-[family-name:var(--font-display)] text-sm sm:text-base font-semibold tracking-[0.28em] text-[#F5E2B8] tabular-nums text-center">
                  {group.dateLabel}
                </h3>
                <span
                  aria-hidden="true"
                  className="h-px flex-1 max-w-[110px] bg-gradient-to-l from-transparent via-[#D2AE69]/65 to-[#D2AE69]"
                />
              </motion.div>

              {group.items.length === 1 ? (
                <div className="mx-auto max-w-md">
                  {group.items.map((fn, idx) => (
                    <FunctionCard
                      key={fn.id}
                      fn={fn}
                      index={idx}
                      onSelect={setSelectedModalFn}
                    />
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
                  {group.items.map((fn, idx) => (
                    <FunctionCard
                      key={fn.id}
                      fn={fn}
                      index={idx}
                      onSelect={setSelectedModalFn}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* BARAAT & MAMERA — Additional Royal Ceremonial Details */}
        <motion.div
          id="ceremonial-details"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-16 sm:mt-20 max-w-4xl"
        >
          <div className="relative rounded-[14px] border border-[#D2AE69]/60 bg-[#3B0E1D]/78 p-2.5 sm:p-4 shadow-[0_24px_64px_rgba(16,4,8,0.48)]">
            <div className="relative border border-[#D2AE69]/40 px-5 py-9 sm:px-10 sm:py-11 text-center">
              <CornerOrnament className="pointer-events-none absolute -top-1 -left-1 h-9 w-9" />
              <CornerOrnament className="pointer-events-none absolute -top-1 -right-1 h-9 w-9 rotate-90" />
              <CornerOrnament className="pointer-events-none absolute -bottom-1 -right-1 h-9 w-9 rotate-180" />
              <CornerOrnament className="pointer-events-none absolute -bottom-1 -left-1 h-9 w-9 -rotate-90" />

              <p className="font-[family-name:var(--font-display)] text-[11px] sm:text-xs tracking-[0.32em] text-[#D2AE69]">
                AUSPICIOUS CEREMONIAL DETAILS
              </p>

              <LotusDivider color="#D2AE69" className="my-5" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
                {/* BARAAT */}
                <div className="space-y-2 md:pr-4 md:border-r md:border-[#D2AE69]/30">
                  <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-[0.24em] text-gold-foil">
                    {baraat.title}
                  </h3>
                  <p className="font-[family-name:var(--font-editorial)] italic text-base sm:text-lg text-[#F5E2B8]/90">
                    {baraat.lead}
                  </p>
                  <p className="font-[family-name:var(--font-editorial)] text-lg sm:text-xl font-medium leading-relaxed text-[#FFF3DE]">
                    {baraat.detail}
                  </p>
                </div>

                {/* MAMERA */}
                <div className="space-y-2 md:pl-2">
                  <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-xl font-semibold tracking-[0.24em] text-gold-foil">
                    {mamera.title}
                  </h3>
                  <p className="font-[family-name:var(--font-editorial)] italic text-base sm:text-lg text-[#F5E2B8]/90">
                    {mamera.lead}
                  </p>
                  <p className="font-[family-name:var(--font-editorial)] text-lg sm:text-xl font-medium leading-relaxed text-[#FFF3DE]">
                    {mamera.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Individual Invitation Card Detail Modal */}
      <AnimatePresence>
        {selectedModalFn && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedModalFn(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1124]/88 p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedModalFn.displayTitle} invitation details`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-[14px] border-2 border-[#C59B4E] bg-ivory-paper p-3 text-[#101A35] shadow-[0_32px_90px_rgba(0,0,0,0.7)]"
            >
              <button
                type="button"
                onClick={() => setSelectedModalFn(null)}
                aria-label="Close invitation modal"
                className="absolute top-5 right-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#A77B36]/60 bg-[#FFF3DE] text-[#641B32] transition-colors hover:bg-[#641B32] hover:text-[#FFF3DE] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative border border-[#A77B36]/55 px-6 py-8 text-center">
                <CornerOrnament color="#A77B36" className="pointer-events-none absolute -top-1 -left-1 h-9 w-9" />
                <CornerOrnament color="#A77B36" className="pointer-events-none absolute -top-1 -right-1 h-9 w-9 rotate-90" />
                <CornerOrnament color="#A77B36" className="pointer-events-none absolute -bottom-1 -right-1 h-9 w-9 rotate-180" />
                <CornerOrnament color="#A77B36" className="pointer-events-none absolute -bottom-1 -left-1 h-9 w-9 -rotate-90" />

                <p className="font-[family-name:var(--font-display)] text-[11px] font-semibold tracking-[0.3em] text-[#8A5F20]">
                  {selectedModalFn.number} · AUSPICIOUS CELEBRATION
                </p>

                <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl sm:text-3xl font-semibold tracking-[0.13em] text-[#641B32] leading-snug text-balance">
                  {selectedModalFn.name}
                </h3>

                <div className="mx-auto mt-4 mb-5 aspect-[16/10] w-full overflow-hidden rounded-t-[90px] rounded-b-[6px] border-2 border-[#C59B4E]">
                  <img
                    src={selectedModalFn.image}
                    alt={selectedModalFn.displayTitle}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="font-[family-name:var(--font-editorial)] italic text-lg leading-relaxed text-[#4C3226]">
                  {selectedModalFn.description}
                </p>

                <LotusDivider color="#A77B36" className="my-4" />

                <div className="space-y-1.5">
                  <p className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.2em] text-[#101A35] tabular-nums">
                    {selectedModalFn.date.toUpperCase()} · {selectedModalFn.time}
                  </p>
                  {selectedModalFn.specialNote && (
                    <p className="font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.28em] text-[#8A5F20]">
                      {selectedModalFn.specialNote}
                    </p>
                  )}
                  <p className="pt-1 font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.16em] text-[#641B32]">
                    {selectedModalFn.venue.toUpperCase()}
                  </p>
                  <p className="font-[family-name:var(--font-editorial)] italic text-base text-[#5C4533]">
                    {selectedModalFn.venueAddressLine}
                  </p>
                </div>

                <a
                  href={selectedModalFn.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#8A5F20] bg-[#641B32] px-6 py-2.5 font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.22em] text-[#FFF3DE] transition-colors hover:bg-[#4E1326] whitespace-nowrap"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#D2AE69]" />
                  <span>OPEN VENUE MAP</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

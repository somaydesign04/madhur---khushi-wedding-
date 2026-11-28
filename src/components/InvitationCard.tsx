import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';
import { CinematicParticles } from './CinematicParticles';

interface InvitationCardProps {
  onOpened: () => void;
}

/**
 * PAGE 01 – THE OUTER INVITATION CARD
 * Physical 3D royal gatefold wedding invitation card on deep royal maroon damask.
 * Unfolds both panels smoothly in 3D perspective, releasing emerging golden volumetric light
 * and floating flower petals before transitioning seamlessly into Page 02.
 */
export function InvitationCard({ onOpened }: InvitationCardProps) {
  const [phase, setPhase] = useState<'closed' | 'opening' | 'done'>('closed');
  const [burstKey, setBurstKey] = useState(0);

  const handleOpen = () => {
    if (phase !== 'closed') return;
    setPhase('opening');
    setBurstKey((k) => k + 1);

    // Smooth cinematic handoff after gatefold unfolds and golden radiance emerges
    window.setTimeout(() => {
      setPhase('done');
      onOpened();
    }, 1850);
  };

  return (
    <AnimatePresence>
      {phase !== 'done' && (
        <motion.section
          key="outer-invitation-stage"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex min-h-screen w-full items-center justify-center overflow-hidden bg-maroon-damask px-4 py-6 sm:px-6"
          aria-label="Outer Wedding Invitation Card"
        >
          {/* Ambient Soft Vignette & Corner Gold Glow */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(210,174,105,0.16) 0%, rgba(100,27,50,0.08) 45%, rgba(20,4,10,0.82) 100%)',
            }}
          />

          {/* Subtle Golden Particles & Opening Celebration Petal Shower */}
          <CinematicParticles
            variant={phase === 'opening' ? 'shower' : 'gold'}
            density={22}
            burstKey={burstKey}
            className="z-20"
          />

          {/* Radiant Volumetric Golden Light Burst when card unfolds */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={
              phase === 'opening'
                ? { opacity: [0, 0.95, 1], scale: [0.5, 1.4, 2.3] }
                : { opacity: 0, scale: 0.4 }
            }
            transition={{ duration: 1.7, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
          >
            <div
              className="h-[75vmin] w-[75vmin] rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,243,222,0.95) 0%, rgba(210,174,105,0.65) 42%, rgba(217,130,50,0.18) 72%, transparent 100%)',
              }}
            />
          </motion.div>

          {/* 3D Physical Royal Invitation Card Assembly */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={
              phase === 'opening'
                ? { opacity: 1, y: 0, scale: 1.07 }
                : { opacity: 1, y: 0, scale: 1 }
            }
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="perspective-2000 relative z-30 w-full max-w-[460px] sm:max-w-[500px]"
          >
            {/* Card Floor Ambient Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -bottom-8 h-16 rounded-full bg-black/60 blur-2xl"
            />

            {/* Main Card Container (Interior Radiant Preview + Physical Gatefold Panels) */}
            <div className="preserve-3d relative w-full rounded-[20px] shadow-[0_36px_90px_rgba(14,3,8,0.75)]">
              {/* Physical Card Depth / Thick Gilded Paper Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 inset-x-2 h-4 rounded-b-[18px] bg-gradient-to-r from-[#8D6222] via-[#E9CA86] to-[#8D6222] shadow-md"
              />

              {/* INNER REVEAL BED (Visible as the two 3D panels unfold outward) */}
              <div className="relative overflow-hidden rounded-[20px] border-2 border-[#D2AE69]/80 bg-[#181020] min-h-[590px] sm:min-h-[640px] flex flex-col items-center justify-center">
                <img
                  src={weddingConfig.assets.welcomePalace}
                  alt="Divine Royal Palace beside the sacred river"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 h-full w-full object-cover opacity-85 scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at center, rgba(255,243,222,0.55) 0%, rgba(210,174,105,0.35) 38%, rgba(16,26,53,0.75) 100%)',
                  }}
                />
                <div className="relative z-10 px-6 text-center">
                  <p className="font-[family-name:var(--font-devanagari)] text-base sm:text-lg text-[#FFF3DE] drop-shadow">
                    {weddingConfig.copy.invocationSanskrit}
                  </p>
                  <p className="mt-3 font-[family-name:var(--font-display)] text-2xl sm:text-3xl tracking-[0.22em] text-[#FFF3DE] drop-shadow">
                    {weddingConfig.couple.groomFirstName} &amp; {weddingConfig.couple.brideFirstName}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-editorial)] italic text-lg text-[#FFF3DE]/90">
                    Entering the Divine Celebration
                  </p>
                </div>
              </div>

              {/* LEFT 3D PHYSICAL GATEFOLD PANEL */}
              <motion.div
                aria-hidden="true"
                initial={{ rotateY: 0 }}
                animate={{ rotateY: phase === 'opening' ? -136 : 0 }}
                transition={{ duration: 1.45, ease: [0.25, 0.85, 0.35, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="preserve-3d pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-l-[20px] bg-ivory-paper border-y-2 border-l-2 border-[#C49A4F] shadow-[inset_-8px_0_18px_rgba(167,123,54,0.18)]"
              >
                {/* Double Antique Gold Inner Border Left */}
                <div className="absolute inset-y-3 left-3 right-0 border-y border-l border-[#A77B36]/60 rounded-tl-[13px] rounded-bl-[13px]" />
                <div className="absolute inset-y-[18px] left-[18px] right-0 border-y border-l border-[#D2AE69]/70 rounded-tl-[9px] rounded-bl-[9px]" />
                <CornerOrnament
                  color="#A77B36"
                  className="absolute top-3 left-3 h-11 w-11 sm:h-12 sm:w-12"
                />
                <CornerOrnament
                  color="#A77B36"
                  className="absolute bottom-3 left-3 h-11 w-11 sm:h-12 sm:w-12 -rotate-90"
                />
                {/* Subtle seam shadow */}
                <div className="absolute inset-y-0 right-0 w-px bg-[#A77B36]/35" />
                {/* Back face of left panel (royal maroon silk lining) */}
                <div
                  style={{ transform: 'rotateY(180deg)' }}
                  className="backface-hidden absolute inset-0 rounded-r-[20px] bg-maroon-damask border border-[#D2AE69]/60"
                />
              </motion.div>

              {/* RIGHT 3D PHYSICAL GATEFOLD PANEL */}
              <motion.div
                aria-hidden="true"
                initial={{ rotateY: 0 }}
                animate={{ rotateY: phase === 'opening' ? 136 : 0 }}
                transition={{ duration: 1.45, ease: [0.25, 0.85, 0.35, 1] }}
                style={{ transformOrigin: 'right center' }}
                className="preserve-3d pointer-events-none absolute inset-y-0 right-0 w-1/2 rounded-r-[20px] bg-ivory-paper border-y-2 border-r-2 border-[#C49A4F] shadow-[inset_8px_0_18px_rgba(167,123,54,0.18)]"
              >
                {/* Double Antique Gold Inner Border Right */}
                <div className="absolute inset-y-3 right-3 left-0 border-y border-r border-[#A77B36]/60 rounded-tr-[13px] rounded-br-[13px]" />
                <div className="absolute inset-y-[18px] right-[18px] left-0 border-y border-r border-[#D2AE69]/70 rounded-tr-[9px] rounded-br-[9px]" />
                <CornerOrnament
                  color="#A77B36"
                  className="absolute top-3 right-3 h-11 w-11 sm:h-12 sm:w-12 rotate-90"
                />
                <CornerOrnament
                  color="#A77B36"
                  className="absolute bottom-3 right-3 h-11 w-11 sm:h-12 sm:w-12 rotate-180"
                />
                <div className="absolute inset-y-0 left-0 w-px bg-[#A77B36]/35" />
                {/* Back face of right panel */}
                <div
                  style={{ transform: 'rotateY(180deg)' }}
                  className="backface-hidden absolute inset-0 rounded-l-[20px] bg-maroon-damask border border-[#D2AE69]/60"
                />
              </motion.div>

              {/* FRONT EMBOSSED INVITATION TYPOGRAPHY & LORD GANESHA MEDALLION (Fades swiftly as panels part) */}
              <motion.div
                animate={{
                  opacity: phase === 'opening' ? 0 : 1,
                  scale: phase === 'opening' ? 1.06 : 1,
                }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                className={`absolute inset-0 z-20 flex flex-col items-center justify-between px-7 py-8 sm:px-10 sm:py-10 text-center ${
                  phase === 'opening' ? 'pointer-events-none' : ''
                }`}
              >
                {/* Top: Circular Antique-Gold Lord Ganesha Emblem */}
                <div className="flex flex-col items-center">
                  <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full p-[3px] bg-gradient-to-br from-[#F4DFB0] via-[#A77B36] to-[#6B4A1B] shadow-[0_10px_24px_rgba(92,60,18,0.3)]">
                    <div className="h-full w-full overflow-hidden rounded-full bg-[#FFF3DE]">
                      <img
                        src={weddingConfig.assets.ganeshaEmblem}
                        alt="Antique-gold embossed Lord Ganesha emblem"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover scale-115"
                      />
                    </div>
                  </div>

                  <p className="mt-3.5 font-[family-name:var(--font-devanagari)] text-sm sm:text-base font-medium tracking-wider text-[#641B32]">
                    {weddingConfig.copy.invocationSanskrit}
                  </p>
                </div>

                {/* Middle: Royal Stationery Copy */}
                <div className="my-auto flex flex-col items-center">
                  <p className="font-[family-name:var(--font-display)] text-[11px] sm:text-xs font-semibold tracking-[0.28em] text-[#8A5F20]">
                    {weddingConfig.copy.outerCardLead}
                  </p>

                  <p className="mt-3 max-w-[300px] font-[family-name:var(--font-editorial)] italic text-base sm:text-[18px] leading-snug text-[#4A2B29]">
                    {weddingConfig.copy.outerCardSubtext}
                  </p>

                  <div className="my-4 sm:my-5 flex flex-col items-center">
                    <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-[40px] font-semibold tracking-[0.2em] text-[#641B32] leading-tight">
                      {weddingConfig.couple.groomFirstName}
                    </h1>
                    <span className="my-0.5 font-[family-name:var(--font-editorial)] italic text-2xl sm:text-3xl text-[#A77B36]">
                      &amp;
                    </span>
                    <h1 className="font-[family-name:var(--font-display)] text-3xl sm:text-[40px] font-semibold tracking-[0.2em] text-[#641B32] leading-tight">
                      {weddingConfig.couple.brideFirstName}
                    </h1>
                  </div>

                  <LotusDivider color="#A77B36" className="my-1" />

                  <p className="mt-2.5 font-[family-name:var(--font-display)] text-sm sm:text-base font-semibold tracking-[0.26em] text-[#101A35] tabular-nums">
                    {weddingConfig.couple.weddingDateDisplay}
                  </p>

                  <p className="mt-3 max-w-[310px] font-[family-name:var(--font-editorial)] italic text-[15px] sm:text-base leading-relaxed text-[#5C3B34]">
                    {weddingConfig.copy.outerCardBlessing}
                  </p>
                </div>

                {/* Bottom: Tactile Antique-Gold Wax Seal / Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleOpen}
                    className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-[#8A5F20] bg-gradient-to-b from-[#7E2440] via-[#641B32] to-[#4A1224] px-8 py-3.5 text-xs sm:text-[13px] font-[family-name:var(--font-display)] font-semibold tracking-[0.26em] text-[#FFF3DE] shadow-[0_12px_28px_rgba(100,27,50,0.38),inset_0_1px_0_rgba(248,229,188,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(100,27,50,0.48)] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77B36] whitespace-nowrap cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-[#F5E2B8]/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                    />
                    <span className="relative">TAP TO OPEN</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

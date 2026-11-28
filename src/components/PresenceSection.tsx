import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';
import { CinematicParticles } from './CinematicParticles';

/**
 * PAGE 09 – YOUR PRESENCE
 * Full-screen golden-sunset Indian royal palace courtyard with reflective water shimmer,
 * drifting rose petals, and a deep-maroon translucent architectural veil framing golden typography.
 */
export function PresenceSection() {
  return (
    <section
      id="your-presence"
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#2A0B17] px-4 py-24 sm:px-8 sm:py-32"
      aria-label="Your Presence"
    >
      {/* Photorealistic 3D Golden Sunset Royal Palace Courtyard */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={weddingConfig.assets.yourPresencePalace}
          alt="Magnificent Indian royal palace courtyard with illuminated arches and reflective water at golden sunset"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center animate-camera-push"
        />

        {/* Subtle Reflective Courtyard Water Shimmer */}
        <div
          className="absolute inset-x-0 bottom-0 h-[34%] animate-water-ripple"
          style={{
            background:
              'repeating-linear-gradient(180deg, rgba(255,243,222,0) 0px, rgba(210,174,105,0.16) 3px, rgba(255,243,222,0) 9px)',
            maskImage: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
            WebkitMaskImage: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
          }}
        />

        {/* Ambient Warm Royal Sunset Vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(54,14,28,0.58) 0%, rgba(64,16,32,0.38) 48%, rgba(40,9,20,0.78) 100%)',
          }}
        />
      </div>

      <CinematicParticles variant="petals" density={24} className="z-10" />

      {/* Subtle Deep-Maroon Transparent Overlay Card behind Golden Typography */}
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto w-full max-w-3xl"
      >
        <div className="relative border border-[#D2AE69]/55 bg-[#641B32]/68 p-2.5 sm:p-4 backdrop-blur-[3px] shadow-[0_32px_90px_rgba(24,5,12,0.65)]">
          <div className="relative border border-[#D2AE69]/40 px-6 py-12 sm:px-14 sm:py-16 text-center">
            <CornerOrnament className="pointer-events-none absolute -top-1 -left-1 h-10 w-10" />
            <CornerOrnament className="pointer-events-none absolute -top-1 -right-1 h-10 w-10 rotate-90" />
            <CornerOrnament className="pointer-events-none absolute -bottom-1 -right-1 h-10 w-10 rotate-180" />
            <CornerOrnament className="pointer-events-none absolute -bottom-1 -left-1 h-10 w-10 -rotate-90" />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8 }}
              className="font-[family-name:var(--font-display)] text-sm sm:text-base tracking-[0.34em] text-[#F5E2B8]"
            >
              {weddingConfig.couple.groomFirstName} &amp; {weddingConfig.couple.brideFirstName}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.15 }}
              className="mt-5 font-[family-name:var(--font-display)] text-2xl sm:text-4xl md:text-[42px] font-medium tracking-[0.14em] text-gold-foil leading-snug text-balance"
            >
              {weddingConfig.copy.presenceHeading}
            </motion.h2>

            <LotusDivider color="#D2AE69" className="my-7" />

            <div className="mx-auto max-w-xl space-y-4">
              {weddingConfig.copy.presenceParagraphs.map((line, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.85, delay: 0.25 + i * 0.18 }}
                  className="font-[family-name:var(--font-editorial)] italic text-xl sm:text-2xl leading-relaxed text-[#FFF3DE]/95"
                >
                  {line}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, delay: 0.65 }}
              className="mt-9 flex items-center justify-center gap-4 font-[family-name:var(--font-display)] text-xs sm:text-sm tracking-[0.28em] text-[#F5E2B8] tabular-nums"
            >
              <span>{weddingConfig.couple.weddingDateDisplay}</span>
              <span aria-hidden="true">·</span>
              <span>{weddingConfig.couple.city}</span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

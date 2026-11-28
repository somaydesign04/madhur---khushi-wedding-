import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';
import { CinematicParticles } from './CinematicParticles';

/**
 * PAGE 09 – A NOTE TO OUR DEAR GUESTS
 * Compact, site-native warm ivory damask invitation section with a subtle edge-to-edge
 * Shiva-Parvati divine background wash, antique-gold ornamental corners, lotus dividers,
 * and balanced serif typography matching the exact visual identity of the website.
 */
export function GuestMessage() {
  const blocks = weddingConfig.copy.guestNoteBlocks;

  return (
    <section
      id="guest-note"
      className="relative w-full overflow-hidden bg-ivory-damask py-12 sm:py-16 px-4 sm:px-8 text-[#101A35]"
      aria-label="A Note to Our Dear Guests"
    >
      {/* Seamless Edge-to-Edge Subtle Shiva-Parvati Divine Background Wash */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={weddingConfig.assets.shivaParvatiKailash}
          alt=""
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-[0.15] mix-blend-multiply saturate-[0.75] select-none"
        />

        {/* Soft Warm Ivory & Champagne-Gold Veil so Background Blends Naturally Edge-to-Edge */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 48%, rgba(255,243,222,0.52) 0%, rgba(255,243,222,0.78) 62%, rgba(255,243,222,0.95) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,243,222,0.9) 0%, rgba(255,243,222,0.18) 25%, rgba(255,243,222,0.18) 75%, rgba(255,243,222,0.94) 100%)',
          }}
        />
      </div>

      {/* Subtle Floating Petals */}
      <CinematicParticles variant="petals" density={10} className="z-10" />

      {/* Top Hairline Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A77B36]/55 to-transparent"
      />

      {/* Native Site-Consistent Ornamental Luxury Invitation Frame */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto w-full max-w-4xl border border-[#A77B36]/45 bg-[#FFF3DE]/68 p-2.5 sm:p-4 shadow-[0_20px_54px_rgba(92,62,24,0.11)] backdrop-blur-[1px]"
      >
        <div className="relative border border-[#D2AE69]/65 px-5 py-8 sm:px-10 sm:py-11 text-center">
          <CornerOrnament
            color="#A77B36"
            className="pointer-events-none absolute -top-1 -left-1 h-8 w-8 sm:h-10 sm:w-10"
          />
          <CornerOrnament
            color="#A77B36"
            className="pointer-events-none absolute -top-1 -right-1 h-8 w-8 sm:h-10 sm:w-10 rotate-90"
          />
          <CornerOrnament
            color="#A77B36"
            className="pointer-events-none absolute -bottom-1 -right-1 h-8 w-8 sm:h-10 sm:w-10 rotate-180"
          />
          <CornerOrnament
            color="#A77B36"
            className="pointer-events-none absolute -bottom-1 -left-1 h-8 w-8 sm:h-10 sm:w-10 -rotate-90"
          />

          {/* Compact Header */}
          <p className="font-[family-name:var(--font-devanagari)] text-sm sm:text-base text-[#8A5F20]">
            {weddingConfig.copy.invocationSanskrit}
          </p>

          <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-medium tracking-[0.16em] text-[#641B32] text-balance">
            {weddingConfig.copy.guestNoteHeading}
          </h2>

          <LotusDivider color="#A77B36" className="my-5 sm:my-6" />

          {/* Balanced, Compact Guest Message Composition */}
          <div className="mx-auto grid max-w-3xl grid-cols-1 md:grid-cols-2 gap-6 md:gap-0 items-start">
            {blocks.map((block, idx) => (
              <motion.div
                key={block.heading}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.1 * idx, ease: [0.16, 1, 0.3, 1] }}
                className={`space-y-2 md:px-8 ${
                  idx === 0 && blocks.length > 1
                    ? 'md:border-r md:border-[#D2AE69]/55'
                    : ''
                }`}
              >
                <h3 className="font-[family-name:var(--font-display)] text-xs sm:text-[13px] font-semibold tracking-[0.24em] text-[#8A5F20]">
                  {block.heading}
                </h3>
                <p className="font-[family-name:var(--font-editorial)] italic text-lg sm:text-xl leading-relaxed text-[#4A2B29]">
                  {block.body}
                </p>

                {idx < blocks.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mx-auto mt-5 h-px w-16 bg-gradient-to-r from-transparent via-[#A77B36]/55 to-transparent md:hidden"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';
import { CinematicParticles } from './CinematicParticles';

/**
 * PAGE 10 – WITH BEST COMPLIMENTS FROM & SPECIAL INVITATION
 * Compact, seamless warm ivory damask continuation of "A Note to Our Dear Guests"
 * featuring antique-gold ornamental corner detailing, lotus dividers, deep maroon &
 * antique-gold serif typography, and a balanced layout for all family names.
 */
export function FamilyCompliments() {
  const { compliments } = weddingConfig;

  return (
    <section
      id="family-compliments"
      className="relative w-full overflow-hidden bg-ivory-damask pt-4 pb-14 sm:pt-6 sm:pb-20 px-4 sm:px-8 text-[#101A35]"
      aria-label="With Best Compliments From and Special Invitation"
    >
      {/* Seamless Edge-to-Edge Subtle Warm Ivory & Champagne-Gold Ambient Wash */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={weddingConfig.assets.kailashIvoryBackdrop}
          alt=""
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center opacity-[0.28] select-none"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(255,243,222,0.48) 0%, rgba(255,243,222,0.78) 64%, rgba(255,243,222,0.95) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,243,222,0.94) 0%, rgba(255,243,222,0.2) 24%, rgba(255,243,222,0.2) 78%, rgba(255,243,222,0.94) 100%)',
          }}
        />
      </div>

      {/* Subtle Floating Petals */}
      <CinematicParticles variant="petals" density={10} className="z-10" />

      {/* Bottom Antique-Gold Hairline Transition into Countdown */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#A77B36]/55 to-transparent"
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

          {/* Main Heading */}
          <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-medium tracking-[0.16em] text-[#641B32] text-balance">
            {compliments.heading}
          </h2>

          <LotusDivider color="#A77B36" className="my-5 sm:my-6" />

          {/* Clean, Balanced Family Names Grid in Exact Provided Order */}
          <div className="mx-auto grid max-w-2xl grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 sm:gap-y-3.5">
            {compliments.names.map((name, idx) => (
              <motion.p
                key={name}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: 0.05 * idx, ease: [0.16, 1, 0.3, 1] }}
                className="font-[family-name:var(--font-editorial)] text-lg sm:text-[21px] font-semibold leading-snug text-[#4A2B29]"
              >
                {name}
              </motion.p>
            ))}
          </div>

          {/* Subtle Golden Lotus Divider into Special Invitation */}
          <LotusDivider color="#A77B36" className="my-6 sm:my-7" />

          {/* Special Invitation Subsection */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-2"
          >
            <h3 className="font-[family-name:var(--font-display)] text-xs sm:text-[14px] font-semibold tracking-[0.26em] text-[#8A5F20]">
              {compliments.specialInvitationHeading}
            </h3>
            <p className="font-[family-name:var(--font-editorial)] italic text-xl sm:text-2xl font-semibold leading-relaxed text-[#641B32]">
              {compliments.specialInvitationName}
            </p>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

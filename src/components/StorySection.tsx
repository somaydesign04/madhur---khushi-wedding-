import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';
import { CinematicParticles } from './CinematicParticles';

/**
 * PAGE 05 – THE WEDDING STORY
 * Full-screen 3D Shiva-Parvati-inspired sacred temple mandap beside a twilight river.
 * Features gentle scroll parallax, glowing golden diya warmth, atmospheric cloud drift,
 * and gradual emotional text reveal while scrolling.
 */
export function StorySection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const bgScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.1]);

  return (
    <section
      id="wedding-story"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#101A35] px-4 py-24 sm:px-8 sm:py-32"
      aria-label="The Wedding Story"
    >
      {/* Parallax 3D Photorealistic Shiva-Parvati Divine Mandap Background */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={weddingConfig.assets.storyMandap}
          alt="Sacred ancient temple mandap inspired by the divine wedding of Lord Shiva and Goddess Parvati beside a river at golden twilight"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Atmospheric Twilight Clouds & Volumetric Golden Diya Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[42%] animate-cloud-drift opacity-35"
        style={{
          background:
            'radial-gradient(ellipse at 50% 20%, rgba(255,243,222,0.38), rgba(217,130,50,0.14) 55%, transparent 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[35%] animate-diya-flicker"
        style={{
          background:
            'radial-gradient(ellipse at 50% 80%, rgba(217,130,50,0.28) 0%, transparent 65%)',
        }}
      />

      {/* Measured Deep Royal Twilight Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(16,26,53,0.72) 0%, rgba(16,26,53,0.48) 35%, rgba(28,12,24,0.62) 72%, rgba(16,26,53,0.88) 100%)',
        }}
      />

      <CinematicParticles variant="petals" density={22} className="z-10" />

      {/* Centered Editorial Narrative Panel */}
      <div className="relative z-20 mx-auto w-full max-w-3xl">
        <div className="relative border border-[#D2AE69]/50 bg-[#101A35]/62 p-2.5 sm:p-4 backdrop-blur-[2px] shadow-[0_32px_80px_rgba(6,10,24,0.65)]">
          <div className="relative border border-[#D2AE69]/35 px-6 py-12 sm:px-12 sm:py-16 text-center">
            <CornerOrnament className="pointer-events-none absolute -top-1 -left-1 h-10 w-10" />
            <CornerOrnament className="pointer-events-none absolute -top-1 -right-1 h-10 w-10 rotate-90" />
            <CornerOrnament className="pointer-events-none absolute -bottom-1 -right-1 h-10 w-10 rotate-180" />
            <CornerOrnament className="pointer-events-none absolute -bottom-1 -left-1 h-10 w-10 -rotate-90" />

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.75 }}
              className="font-[family-name:var(--font-devanagari)] text-sm sm:text-base text-[#F5E2B8]/90"
            >
              {weddingConfig.copy.invocationSanskrit}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: 0.08 }}
              className="mt-3 font-[family-name:var(--font-display)] text-xs sm:text-sm tracking-[0.34em] text-[#F5E2B8]"
            >
              {weddingConfig.couple.groomFirstName} &amp; {weddingConfig.couple.brideFirstName}
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.85, delay: 0.14 }}
              className="mt-3 font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-[44px] font-medium tracking-[0.16em] text-gold-foil text-balance"
            >
              {weddingConfig.copy.storyHeading}
            </motion.h2>

            <LotusDivider color="#D2AE69" className="my-7" />

            <div className="mx-auto max-w-2xl space-y-6">
              {weddingConfig.copy.storyParagraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.85, delay: 0.22 + idx * 0.18 }}
                  className={
                    idx === 0
                      ? 'font-[family-name:var(--font-editorial)] italic text-2xl sm:text-[28px] leading-snug text-[#FFF3DE]'
                      : 'font-[family-name:var(--font-editorial)] text-lg sm:text-xl leading-relaxed text-[#FFF3DE]/90'
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

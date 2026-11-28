import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';
import { CinematicParticles } from './CinematicParticles';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

function calculateTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const nowMs = Date.now();
  const diff = targetMs - nowMs;

  if (Number.isNaN(targetMs) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds, isComplete: false };
}

/**
 * PAGE 11 – COUNTDOWN TO FOREVER
 * Dynamic real-time countdown updating every second until 27 December 2026,
 * styled on a deep celestial navy backdrop with antique-gold numerals, ornamental border,
 * golden particles, and floating flower petals.
 */
export function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    calculateTimeLeft(weddingConfig.couple.weddingIsoDate)
  );

  useEffect(() => {
    const update = () => setTimeLeft(calculateTimeLeft(weddingConfig.couple.weddingIsoDate));
    update();
    const timerId = window.setInterval(update, 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const units = [
    { label: 'DAYS', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'HOURS', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'MINUTES', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'SECONDS', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      className="relative flex min-h-[78svh] w-full items-center justify-center overflow-hidden bg-navy-celestial px-4 py-20 sm:px-8 sm:py-28"
      aria-label="Countdown to Forever"
    >
      {/* Celestial Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(210,174,105,0.14) 0%, rgba(73,107,165,0.12) 40%, transparent 72%)',
        }}
      />

      {/* Golden Dust & Floating Petals */}
      <CinematicParticles variant="petals" density={20} className="z-10" />

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 mx-auto w-full max-w-4xl border border-[#D2AE69]/50 bg-[#101A35]/72 p-3 sm:p-5 shadow-[0_30px_90px_rgba(4,8,20,0.65)]"
      >
        <div className="relative border border-[#D2AE69]/35 px-4 py-12 sm:px-10 sm:py-16 text-center">
          <CornerOrnament className="pointer-events-none absolute -top-1 -left-1 h-10 w-10 sm:h-12 sm:w-12" />
          <CornerOrnament className="pointer-events-none absolute -top-1 -right-1 h-10 w-10 sm:h-12 sm:w-12 rotate-90" />
          <CornerOrnament className="pointer-events-none absolute -bottom-1 -right-1 h-10 w-10 sm:h-12 sm:w-12 rotate-180" />
          <CornerOrnament className="pointer-events-none absolute -bottom-1 -left-1 h-10 w-10 sm:h-12 sm:w-12 -rotate-90" />

          <p className="font-[family-name:var(--font-editorial)] italic text-lg sm:text-xl text-[#F5E2B8]/90">
            Every moment brings us closer to the sacred vows
          </p>

          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-medium tracking-[0.18em] text-gold-foil text-balance">
            COUNTDOWN TO FOREVER
          </h2>

          <LotusDivider color="#D2AE69" className="my-7" />

          {/* Live 4-Column Countdown Grid */}
          {timeLeft.isComplete ? (
            <p className="py-6 font-[family-name:var(--font-display)] text-2xl sm:text-3xl tracking-[0.2em] text-gold-foil">
              THE AUSPICIOUS DAY HAS ARRIVED
            </p>
          ) : (
            <div className="mx-auto grid max-w-3xl grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {units.map((unit) => (
                <div
                  key={unit.label}
                  className="relative flex flex-col items-center justify-center rounded-[10px] border border-[#D2AE69]/45 bg-gradient-to-b from-[#172448]/85 to-[#0D162E]/95 px-3 py-6 sm:py-8 shadow-[inset_0_1px_0_rgba(248,229,188,0.22),0_12px_28px_rgba(0,0,0,0.35)]"
                >
                  <span className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-[54px] font-semibold tracking-[0.06em] text-gold-foil tabular-nums leading-none">
                    {unit.value}
                  </span>
                  <span className="mt-3 h-px w-8 bg-[#D2AE69]/45" aria-hidden="true" />
                  <span className="mt-2.5 font-[family-name:var(--font-display)] text-[10px] sm:text-xs font-medium tracking-[0.28em] text-[#FFF3DE]/80">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}

          <p className="mt-9 font-[family-name:var(--font-display)] text-xs sm:text-sm tracking-[0.28em] text-[#F5E2B8]/85 tabular-nums">
            {weddingConfig.couple.weddingDateDisplay} · {weddingConfig.couple.locationDisplay}
          </p>
        </div>
      </motion.div>
    </section>
  );
}

import { motion } from 'motion/react';
import { MapPin, Phone } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';
import { CinematicParticles } from './CinematicParticles';

const SOMAY_LOGO_SRC =
  './assets/aistudio/E3278B19-CD7C-4B82-BA26-3D26FD201614_7431e932.PNG';

/**
 * PAGE 12 – VENUE, FINAL BLESSINGS & SOMAYDESIGN FOOTER
 * Illuminated royal Indian palace at night with glowing golden lights,
 * Google Maps venue directions button, heartfelt closing blessings for Madhur & Khushi,
 * and the SomayDesign monogram & contact footer blending seamlessly into the existing theme.
 */
export function RSVPSection() {
  return (
    <footer
      id="rsvp-venue"
      className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#0C1329] px-4 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24"
      aria-label="Wedding Venue and SomayDesign Credits"
    >
      {/* Illuminated Royal Indian Palace at Night */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={weddingConfig.assets.finalPalaceNight}
          alt="Magnificent illuminated royal Indian heritage palace at night with golden lighting and floral decorations"
          referrerPolicy="no-referrer"
          loading="lazy"
          className="h-full w-full object-cover object-center animate-camera-pull"
        />

        {/* Warm Palace Illumination Flicker */}
        <div
          className="absolute inset-x-0 bottom-0 h-[40%] animate-diya-flicker"
          style={{
            background:
              'radial-gradient(ellipse at 50% 70%, rgba(210,174,105,0.26) 0%, transparent 70%)',
          }}
        />

        {/* Deep Royal Night Contrast Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,26,53,0.82) 0%, rgba(16,26,53,0.52) 42%, rgba(16,26,53,0.74) 76%, rgba(8,13,28,0.96) 100%)',
          }}
        />
      </div>

      <CinematicParticles variant="gold" density={26} className="z-10" />

      {/* Main Venue & Final Blessings Royal Plaque */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-20 w-full max-w-2xl"
      >
        <div className="relative border border-[#D2AE69]/55 bg-[#101A35]/72 p-2.5 sm:p-4 backdrop-blur-[3px] shadow-[0_36px_96px_rgba(0,0,0,0.72)]">
          <div className="relative border border-[#D2AE69]/40 px-6 py-10 sm:px-12 sm:py-12 text-center">
            <CornerOrnament className="pointer-events-none absolute -top-1 -left-1 h-10 w-10" />
            <CornerOrnament className="pointer-events-none absolute -top-1 -right-1 h-10 w-10 rotate-90" />
            <CornerOrnament className="pointer-events-none absolute -bottom-1 -right-1 h-10 w-10 rotate-180" />
            <CornerOrnament className="pointer-events-none absolute -bottom-1 -left-1 h-10 w-10 -rotate-90" />

            <p className="font-[family-name:var(--font-display)] text-xs sm:text-[13px] tracking-[0.34em] text-[#D2AE69]">
              WEDDING VENUE
            </p>

            <h2 className="mt-4 font-[family-name:var(--font-display)] text-2xl sm:text-4xl md:text-[40px] font-medium tracking-[0.14em] text-gold-foil text-balance">
              {weddingConfig.couple.primaryVenue}
            </h2>

            <div className="mt-3 space-y-1">
              <p className="font-[family-name:var(--font-editorial)] italic text-lg sm:text-xl text-[#F5E2B8]">
                {weddingConfig.couple.primaryVenueStreet}
              </p>
              <p className="font-[family-name:var(--font-display)] text-xs sm:text-sm tracking-[0.26em] text-[#FFF3DE]/90">
                {weddingConfig.couple.primaryVenueCityLine.toUpperCase()}
              </p>
            </div>

            <LotusDivider color="#D2AE69" className="my-8" />

            {/* Action Button: GET DIRECTIONS */}
            <div className="flex items-center justify-center">
              <a
                href={weddingConfig.couple.primaryVenueMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#D2AE69] bg-[#101A35]/80 px-8 py-3.5 font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.22em] text-[#FFF3DE] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D2AE69] hover:text-[#101A35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AE69] whitespace-nowrap"
              >
                <MapPin className="h-4 w-4 shrink-0" />
                <span>GET DIRECTIONS</span>
              </a>
            </div>

            {/* SomayDesign Branding Inside Venue Section */}
            <div className="mt-9 flex w-full flex-col items-center text-center">
              {/* Thin Decorative Gold Hairline Divider with Centered Diamond */}
              <div className="mb-6 flex w-full max-w-[300px] items-center justify-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D2AE69]/75 to-[#F5E2B8]" />
                <span className="h-2 w-2 rotate-45 bg-[#F5E2B8] shadow-[0_0_10px_rgba(245,226,184,0.85)]" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D2AE69]/75 to-[#F5E2B8]" />
              </div>

              {/* Centered Original Uploaded SomayDesign Monogram Logo in Antique Gold */}
              <div className="flex h-[66px] w-[56px] sm:h-[72px] sm:w-[62px] shrink-0 items-center justify-center">
                <svg
                  viewBox="22 18 56 66"
                  role="img"
                  aria-label="SomayDesign logo"
                  className="h-full w-full overflow-visible drop-shadow-[0_3px_10px_rgba(210,174,105,0.34)] select-none"
                >
                  <defs>
                    <filter id="somayLogoAlphaFilter" colorInterpolationFilters="sRGB">
                      <feComponentTransfer>
                        <feFuncR type="linear" slope="1.43" intercept="-0.37" />
                        <feFuncG type="linear" slope="1.43" intercept="-0.37" />
                        <feFuncB type="linear" slope="1.43" intercept="-0.37" />
                      </feComponentTransfer>
                    </filter>
                    <mask
                      id="somayLogoMask"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="100"
                      height="100"
                      style={{ maskType: 'luminance' }}
                    >
                      <image
                        href={SOMAY_LOGO_SRC}
                        x="0"
                        y="0"
                        width="100"
                        height="100"
                        preserveAspectRatio="xMidYMid meet"
                        filter="url(#somayLogoAlphaFilter)"
                      />
                    </mask>
                    <linearGradient
                      id="somayAntiqueGoldGrad"
                      x1="25"
                      y1="20"
                      x2="75"
                      y2="82"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#FAEBBE" />
                      <stop offset="48%" stopColor="#E1BF76" />
                      <stop offset="100%" stopColor="#BC8F42" />
                    </linearGradient>
                  </defs>
                  <rect
                    x="0"
                    y="0"
                    width="100"
                    height="100"
                    fill="url(#somayAntiqueGoldGrad)"
                    mask="url(#somayLogoMask)"
                  />
                </svg>
              </div>

              {/* SOMAY DESIGN Brand Name */}
              <p className="mt-4 pl-[0.26em] font-[family-name:var(--font-display)] text-[15px] sm:text-[18px] font-medium tracking-[0.26em] text-[#F1D89B]">
                {weddingConfig.brand.studioName}
              </p>

              {/* Compact Contact Phone Icon & Number on Single Horizontal Line */}
              <a
                href={weddingConfig.brand.phoneHref}
                aria-label={`Call Somay Design at ${weddingConfig.brand.phoneDisplay}`}
                className="group mt-3 inline-flex items-center justify-center gap-2.5 whitespace-nowrap text-[#F1D89B] transition-colors duration-200 hover:text-[#FFF3DE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AE69]"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#DFBC74]/85 text-[#F1D89B] transition-all duration-200 group-hover:border-[#FFF3DE] group-hover:bg-[#D2AE69]/15">
                  <Phone className="h-3.5 w-3.5 stroke-[1.5]" aria-hidden="true" />
                </span>
                <span className="font-[family-name:var(--font-display)] text-[13px] sm:text-[15px] tracking-[0.14em] tabular-nums">
                  {weddingConfig.brand.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </footer>
  );
}

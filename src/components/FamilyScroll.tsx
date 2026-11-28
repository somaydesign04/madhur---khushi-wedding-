import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { weddingConfig } from '../config/weddingConfig';
import { useAlphaCutout } from '../utils/alphaCutout';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';

function splitFamilyCouple(input: string): string[] {
  return input.includes('&')
    ? input.split('&').map((part, idx) => (idx === 0 ? `${part.trim()} &` : part.trim()))
    : [input];
}

/**
 * Delicate Antique-Gold 4-Petal Floral Divider matching the reference scrolls
 */
function GoldFloralDivider({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center justify-center gap-2 w-full" aria-hidden="true">
      <span
        className={`h-[1px] ${compact ? 'w-8' : 'w-12 sm:w-16'}`}
        style={{
          background: 'linear-gradient(90deg, transparent, #C69A4B 72%, #A6782B)',
        }}
      />
      <svg
        width={compact ? '12' : '15'}
        height={compact ? '12' : '15'}
        viewBox="0 0 20 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M10 1.5C11.3 5.2 11.3 7.8 10 10C8.7 7.8 8.7 5.2 10 1.5Z"
          fill="#D4A857"
          stroke="#9A6D25"
          strokeWidth="0.65"
        />
        <path
          d="M10 18.5C11.3 14.8 11.3 12.2 10 10C8.7 12.2 8.7 14.8 10 18.5Z"
          fill="#D4A857"
          stroke="#9A6D25"
          strokeWidth="0.65"
        />
        <path
          d="M1.5 10C5.2 8.7 7.8 8.7 10 10C7.8 11.3 5.2 11.3 1.5 10Z"
          fill="#D4A857"
          stroke="#9A6D25"
          strokeWidth="0.65"
        />
        <path
          d="M18.5 10C14.8 8.7 12.2 8.7 10 10C12.2 11.3 14.8 11.3 18.5 10Z"
          fill="#D4A857"
          stroke="#9A6D25"
          strokeWidth="0.65"
        />
        <circle cx="10" cy="10" r="1.4" fill="#FFF3DE" stroke="#9A6D25" strokeWidth="0.6" />
      </svg>
      <span
        className={`h-[1px] ${compact ? 'w-8' : 'w-12 sm:w-16'}`}
        style={{
          background: 'linear-gradient(270deg, transparent, #C69A4B 72%, #A6782B)',
        }}
      />
    </div>
  );
}

/**
 * Hanging Beaded Silk Tassel with Realistic Pendulum Motion
 */
function SilkTassel({
  theme,
  size = 'side',
  sway,
}: {
  theme: 'shiva' | 'parvati';
  size?: 'side' | 'center';
  sway: MotionValue<number>;
}) {
  const isSide = size === 'side';
  const silkGrad =
    theme === 'shiva'
      ? 'linear-gradient(90deg, #09173B 0%, #1F3F86 35%, #2B52A3 50%, #16316D 72%, #081230 100%)'
      : isSide
      ? 'linear-gradient(90deg, #8B601B 0%, #DFB763 38%, #F8E3AE 52%, #B58634 75%, #6B4812 100%)'
      : 'linear-gradient(90deg, #4B0A19 0%, #8E1A36 35%, #B52749 50%, #74122B 72%, #3D0713 100%)';

  return (
    <motion.div
      style={{ rotate: sway, transformOrigin: 'top center' }}
      className="flex flex-col items-center pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Hanging Beaded Gold Cord */}
      {isSide && (
        <div className="flex flex-col items-center gap-[1.5px] py-[1.5px]">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className="h-[3.5px] w-[3.5px] rounded-full bg-gradient-to-br from-[#F9E8BE] via-[#C99B48] to-[#6E4B15] shadow-xs"
            />
          ))}
        </div>
      )}
      {!isSide && (
        <div className="flex flex-col items-center gap-[1.5px] pt-[1px]">
          <span className="h-[4px] w-[4px] rounded-full bg-gradient-to-br from-[#F9E8BE] via-[#C99B48] to-[#6E4B15]" />
        </div>
      )}

      {/* Sculpted Metallic Gold Tassel Bead Cap */}
      <div
        className={`${
          isSide ? 'h-2 w-2' : 'h-3 w-3'
        } rounded-full bg-gradient-to-br from-[#FFF1CC] via-[#D4A64F] to-[#6D4912] shadow-[0_2px_4px_rgba(0,0,0,0.32)] border border-[#5A3A0E]/40`}
      />
      <div
        className={`${
          isSide ? 'h-1 w-2.5' : 'h-1.5 w-3.5'
        } -mt-0.5 rounded-t-sm bg-gradient-to-r from-[#7A541A] via-[#F4DCA1] to-[#6E4A14]`}
      />

      {/* Flowing Silk Tassel Skirt */}
      <div
        className={`relative -mt-[1px] ${
          isSide ? 'h-5 w-3.5' : 'h-8 w-5'
        } rounded-b-[3px] shadow-[0_6px_12px_rgba(18,12,8,0.34)]`}
        style={{
          background: silkGrad,
          clipPath: 'polygon(22% 0%, 78% 0%, 100% 100%, 0% 100%)',
        }}
      >
        {/* Fine vertical silk thread sheen */}
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage:
              'repeating-linear-gradient(90deg, rgba(255,248,230,0.35) 0px, rgba(255,248,230,0.35) 1px, transparent 1px, transparent 3px)',
          }}
        />
      </div>
    </motion.div>
  );
}

/**
 * Separate Photorealistic 3D Ornate Brocade Scroll Rod
 * - Groom: Royal Deep Navy-Blue & Antique Gold Floral Brocade Cylinder + Gold Finials
 * - Bride: Royal Crimson-Maroon & Pink-Lotus Gold Brocade Cylinder + Gold Finials
 */
function BrocadeScrollRod({
  theme,
  position,
  rollShift,
  tasselSway,
}: {
  theme: 'shiva' | 'parvati';
  position: 'top' | 'bottom';
  rollShift?: MotionValue<string>;
  tasselSway: MotionValue<number>;
}) {
  const isShiva = theme === 'shiva';

  // Rich floral brocade SVG pattern woven onto the 3D cylinder
  const brocadePattern = isShiva
    ? `url("data:image/svg+xml,%3Csvg width='56' height='32' viewBox='0 0 56 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cpath d='M28 6C30 11 30 14 28 16C26 14 26 11 28 6ZM28 26C30 21 30 18 28 16C26 18 26 21 28 26ZM18 16C23 14 26 14 28 16C26 18 23 18 18 16ZM38 16C33 14 30 14 28 16C30 18 33 18 38 16Z' fill='%23E3BD6B' fill-opacity='0.88'/%3E%3Ccircle cx='28' cy='16' r='2' fill='%23FFF2CE'/%3E%3Cpath d='M4 16C8 10 14 10 18 16C14 22 8 22 4 16ZM38 16C42 10 48 10 52 16C48 22 42 22 38 16Z' stroke='%23D2AE69' stroke-opacity='0.55' stroke-width='0.9'/%3E%3Ccircle cx='8' cy='8' r='1.3' fill='%23E5C277' fill-opacity='0.75'/%3E%3Ccircle cx='48' cy='24' r='1.3' fill='%23E5C277' fill-opacity='0.75'/%3E%3C/g%3E%3C/svg%3E")`
    : `url("data:image/svg+xml,%3Csvg width='56' height='32' viewBox='0 0 56 32' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cpath d='M28 5C30.2 10.5 30.2 13.8 28 16C25.8 13.8 25.8 10.5 28 5ZM28 27C30.2 21.5 30.2 18.2 28 16C25.8 18.2 25.8 21.5 28 27ZM17 16C22.5 13.8 25.8 13.8 28 16C25.8 18.2 22.5 18.2 17 16ZM39 16C33.5 13.8 30.2 13.8 28 16C30.2 18.2 33.5 18.2 39 16Z' fill='%23F59CB1' fill-opacity='0.9'/%3E%3Ccircle cx='28' cy='16' r='2.1' fill='%23F7DC9C'/%3E%3Cpath d='M3 16C8 9 14 9 18 16C14 23 8 23 3 16ZM38 16C42 9 48 9 53 16C48 23 42 23 38 16Z' stroke='%23E5BE70' stroke-opacity='0.68' stroke-width='0.95'/%3E%3Ccircle cx='9' cy='9' r='1.3' fill='%23F2D085' fill-opacity='0.8'/%3E%3Ccircle cx='47' cy='23' r='1.3' fill='%23F2D085' fill-opacity='0.8'/%3E%3C/g%3E%3C/svg%3E")`;

  const baseCylinderGradient = isShiva
    ? 'linear-gradient(180deg, #0A1636 0%, #1F3F82 24%, #2B52A0 38%, #152D63 68%, #071029 100%)'
    : 'linear-gradient(180deg, #3D0814 0%, #7C152E 24%, #A0203F 38%, #600F22 68%, #2E050F 100%)';

  return (
    <div className="relative flex w-full items-center justify-center select-none">
      {/* Left Turned 3D Antique-Gold Finial */}
      <div className="relative z-10 flex items-center shrink-0">
        <div className="h-3 w-2.5 rounded-full gold-rod-cylinder border border-[#5D3F14]/45" />
        <div className="h-5 w-2 -ml-0.5 rounded-l-md gold-rod-cylinder border-y border-l border-[#5D3F14]/45" />
        <div className="h-6 w-1.5 rounded-xs gold-rod-cylinder border border-[#5D3F14]/45" />
        <div className="h-[26px] w-2 rounded-r-xs gold-rod-cylinder border-y border-r border-[#5D3F14]/45" />
      </div>

      {/* Main 3D Brocade Cylindrical Roll */}
      <div
        className="relative h-5 sm:h-[22px] flex-1 overflow-hidden border-y border-[#E3BE72]/70 shadow-[0_8px_18px_rgba(22,12,6,0.34)]"
        style={{ background: baseCylinderGradient }}
      >
        {/* Woven Brocade Pattern — shifts vertically as bottom roller unrolls */}
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            backgroundImage: brocadePattern,
            backgroundSize: '42px 24px',
            backgroundRepeat: 'repeat',
            ...(rollShift ? { backgroundPositionY: rollShift } : {}),
          }}
        />

        {/* Cylindrical PBR Specular Highlight & Bottom Curvature Shadow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.38) 0%, rgba(255,244,214,0.32) 26%, rgba(255,244,214,0.08) 46%, rgba(0,0,0,0.48) 100%)',
          }}
        />
      </div>

      {/* Right Turned 3D Antique-Gold Finial */}
      <div className="relative z-10 flex items-center shrink-0">
        <div className="h-[26px] w-2 rounded-l-xs gold-rod-cylinder border-y border-l border-[#5D3F14]/45" />
        <div className="h-6 w-1.5 rounded-xs gold-rod-cylinder border border-[#5D3F14]/45" />
        <div className="h-5 w-2 -mr-0.5 rounded-r-md gold-rod-cylinder border-y border-r border-[#5D3F14]/45" />
        <div className="h-3 w-2.5 rounded-full gold-rod-cylinder border border-[#5D3F14]/45" />
      </div>

      {/* Left & Right Hanging Beaded Silk Tassels on TOP Rod */}
      {position === 'top' && (
        <>
          <div className="absolute left-3.5 sm:left-4 top-[82%] z-20">
            <SilkTassel theme={theme} size="side" sway={tasselSway} />
          </div>
          <div className="absolute right-3.5 sm:right-4 top-[82%] z-20">
            <SilkTassel theme={theme} size="side" sway={tasselSway} />
          </div>
        </>
      )}

      {/* Center Weighted Hanging Silk Tassel on BOTTOM Rod */}
      {position === 'bottom' && (
        <div className="absolute left-1/2 -translate-x-1/2 top-[88%] z-20">
          <SilkTassel theme={theme} size="center" sway={tasselSway} />
        </div>
      )}
    </div>
  );
}

/**
 * Sacred Lotus Motif for Groom (Blue & Gold) or Bride (Blooming Pink & Gold)
 */
function ScrollLotusCrest({
  theme,
  size = 'md',
}: {
  theme: 'shiva' | 'parvati';
  size?: 'sm' | 'md';
}) {
  const isShiva = theme === 'shiva';
  const w = size === 'sm' ? 32 : 56;
  const h = size === 'sm' ? 18 : 28;

  if (isShiva) {
    return (
      <svg width={w} height={h} viewBox="0 0 76 38" fill="none" aria-hidden="true">
        <path
          d="M38 4C34.2 12.5 34.2 21 38 28.5C41.8 21 41.8 12.5 38 4Z"
          fill="#264C94"
          stroke="#C89B42"
          strokeWidth="1.2"
        />
        <path
          d="M38 28.5C30.5 26 24.5 19.5 22.5 11.5C29.5 14 34.8 20.5 38 28.5Z"
          fill="#3E67B1"
          fillOpacity="0.85"
          stroke="#C89B42"
          strokeWidth="1.1"
        />
        <path
          d="M38 28.5C45.5 26 51.5 19.5 53.5 11.5C46.5 14 41.2 20.5 38 28.5Z"
          fill="#3E67B1"
          fillOpacity="0.85"
          stroke="#C89B42"
          strokeWidth="1.1"
        />
        <path
          d="M38 29.5C27.5 29.5 17 26.2 9 20.5C18 21.5 28.5 25 38 29.5Z"
          fill="#D4A956"
          fillOpacity="0.35"
          stroke="#B88833"
          strokeWidth="1"
        />
        <path
          d="M38 29.5C48.5 29.5 59 26.2 67 20.5C58 21.5 47.5 25 38 29.5Z"
          fill="#D4A956"
          fillOpacity="0.35"
          stroke="#B88833"
          strokeWidth="1"
        />
        <circle cx="38" cy="33.5" r="2" fill="#C89B42" />
      </svg>
    );
  }

  return (
    <svg width={w} height={h} viewBox="0 0 76 38" fill="none" aria-hidden="true">
      {/* Green lotus leaves */}
      <path
        d="M12 30C20 26 28 26 35 30C27 33 19 33 12 30Z"
        fill="#6D8643"
        fillOpacity="0.72"
        stroke="#4D622B"
        strokeWidth="0.8"
      />
      <path
        d="M64 30C56 26 48 26 41 30C49 33 57 33 64 30Z"
        fill="#6D8643"
        fillOpacity="0.72"
        stroke="#4D622B"
        strokeWidth="0.8"
      />
      {/* Outer pink lotus petals */}
      <path
        d="M38 29.5C27 29.5 18 24.5 14 17.5C22.5 19 31 23.5 38 29.5Z"
        fill="#E98BA1"
        stroke="#A4435B"
        strokeWidth="0.9"
      />
      <path
        d="M38 29.5C49 29.5 58 24.5 62 17.5C53.5 19 45 23.5 38 29.5Z"
        fill="#E98BA1"
        stroke="#A4435B"
        strokeWidth="0.9"
      />
      {/* Mid petals */}
      <path
        d="M38 29C30.5 26 25 18.5 24 10.5C30.5 13.5 35.5 20.5 38 29Z"
        fill="#F4A8BA"
        stroke="#B54F68"
        strokeWidth="0.9"
      />
      <path
        d="M38 29C45.5 26 51 18.5 52 10.5C45.5 13.5 40.5 20.5 38 29Z"
        fill="#F4A8BA"
        stroke="#B54F68"
        strokeWidth="0.9"
      />
      {/* Center luminous petal */}
      <path
        d="M38 4C33.8 12.5 33.8 21.5 38 29C42.2 21.5 42.2 12.5 38 4Z"
        fill="#FBD0DA"
        stroke="#B54F68"
        strokeWidth="1"
      />
      <circle cx="38" cy="28" r="2.2" fill="#E3B353" />
    </svg>
  );
}

interface LiveAnimatedScrollProps {
  side: 'groom' | 'bride';
}

/**
 * LIVE, INTERACTIVE, MULTI-LAYERED 3D ANIMATED SCROLL EXPERIENCE
 * Separate animated layers:
 * 1. Isolated true-alpha 3D Divine Hand (Shiva blue + Tripundra + rudraksha | Parvati bridal alta + bangles)
 * 2. Separate 3D Brocade Top Scroll Rod + swaying beaded silk tassels
 * 3. Separate physically unrolling textured ivory parchment with progressive typography reveal
 * 4. Separate moving 3D Brocade Bottom Scroll Rod + weighted center hanging tassel
 */
function LiveAnimatedRoyalScroll({ side }: LiveAnimatedScrollProps) {
  const isGroom = side === 'groom';
  const theme = isGroom ? 'shiva' : 'parvati';

  const stageRef = useRef<HTMLDivElement | null>(null);
  const parchmentRef = useRef<HTMLDivElement | null>(null);
  const [paperHeight, setPaperHeight] = useState(320);

  // Measure real rendered parchment height so the moving bottom rod stays in exact pixel lockstep
  useEffect(() => {
    const el = parchmentRef.current;
    if (!el) return;
    const updateHeight = () => {
      const h = el.getBoundingClientRect().height;
      if (h > 120) setPaperHeight(h);
    };
    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // True-alpha background removal for the isolated 3D hand (preserving white Tripundra & pearls)
  const rawHandSrc = isGroom ? weddingConfig.assets.shivaHand : weddingConfig.assets.parvatiHand;
  const handCutoutUrl = useAlphaCutout(rawHandSrc, {
    extraSeeds: isGroom ? [[0.7, 0.65]] : [[0.285, 0.65]],
    protectRects: isGroom ? [[0.612, 0.426, 0.688, 0.49]] : [],
    whiteThreshold: 242,
  });

  // Independent scroll progress per scroll stage!
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start 90%', 'center 52%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 68,
    damping: 20,
    mass: 0.9,
    restDelta: 0.001,
  });

  // --- LAYER 1 & 2: Hand Enters & Physically Grips/Pulls the Top Rod ---
  // Groom enters gently from the left edge; Bride enters symmetrically from the right edge,
  // each meeting the top rod and holding it steady as the parchment unrolls smoothly underneath.
  const handX = useTransform(smoothProgress, [0, 0.28], isGroom ? [-96, 0] : [96, 0]);
  const handY = useTransform(smoothProgress, [0, 0.28, 0.5], [-14, 0, 0]);
  const handRotate = useTransform(smoothProgress, [0, 0.28], isGroom ? [2, 8] : [-2, -8]);
  const handOpacity = useTransform(smoothProgress, [0, 0.14], [0.2, 1]);
  const handRotateX = useTransform(smoothProgress, [0, 0.32], [4, 0]);
  const topRodY = useTransform(smoothProgress, [0, 0.28, 0.5], [-8, 0, 0]);

  // --- LAYER 3: Physically Unrolling Parchment (No Text Squashing) ---
  const unrollRatio = useTransform(smoothProgress, [0.16, 0.94], [0.07, 1]);
  const parchmentClip = useTransform(
    unrollRatio,
    (u) => `inset(0px 0px ${Math.max(0, (1 - u) * 100).toFixed(2)}% 0px)`
  );
  const paperTiltX = useTransform(smoothProgress, [0.16, 0.92], [8, 0]);

  // --- LAYER 4: Bottom Rod Physically Glides Downward with the Unfolding Paper ---
  const bottomRodY = useTransform(unrollRatio, (u) => -(1 - u) * paperHeight);
  const bottomRollSheen = useTransform(unrollRatio, (u) => `${Math.round(u * 96)}px`);

  // Gentle pendulum sway on tassels during unrolling motion
  const tasselSway = useTransform(smoothProgress, [0, 0.35, 0.65, 1], [-4.5, 3.8, -2.2, 0]);

  // Progressive text reveal inside the unfolding parchment
  const headerOpacity = useTransform(smoothProgress, [0.26, 0.44], [0, 1]);
  const headerY = useTransform(smoothProgress, [0.26, 0.44], [14, 0]);

  const grandOpacity = useTransform(smoothProgress, [0.46, 0.66], [0, 1]);
  const grandY = useTransform(smoothProgress, [0.46, 0.66], [14, 0]);

  const parentOpacity = useTransform(smoothProgress, [0.64, 0.84], [0, 1]);
  const parentY = useTransform(smoothProgress, [0.64, 0.84], [14, 0]);

  const crestOpacity = useTransform(smoothProgress, [0.78, 0.94], [0, 1]);

  // Dynamic editorial text from weddingConfig (strictly short couple names only: MADHUR & KHUSHI)
  const roleLabel = isGroom
    ? weddingConfig.families.groom.roleLabel
    : weddingConfig.families.bride.roleLabel;
  const personName = isGroom
    ? weddingConfig.couple.groomFirstName
    : weddingConfig.couple.brideFirstName;
  const relationGrand = isGroom ? 'Grandson of' : 'Granddaughter of';
  const grandparents = isGroom
    ? weddingConfig.families.groom.grandparents
    : weddingConfig.families.bride.grandparents;
  const relationParent = isGroom ? 'Son of' : 'Daughter of';
  const parents = isGroom
    ? weddingConfig.families.groom.parents
    : weddingConfig.families.bride.parents;

  const grandparentLines = splitFamilyCouple(grandparents);
  const parentLines = splitFamilyCouple(parents);

  const primaryTextColor = isGroom ? '#122452' : '#6A1526';
  const familyTextColor = isGroom ? '#132756' : '#4B1621';
  const italicTextColor = isGroom ? '#785219' : '#6A1E2B';
  const edgeAccent = isGroom ? '#1E3C7B' : '#8A1C35';

  return (
    <div
      ref={stageRef}
      className={`perspective-2000 relative flex w-full max-w-[325px] sm:max-w-[365px] mx-auto flex-col items-center ${
        !isGroom ? 'lg:mt-10' : ''
      }`}
    >
      {/* LAYER 1: SEPARATE 3D DIVINE HAND (True-Alpha Cutout Gripping the Top Rod) */}
      {isGroom ? (
        <div className="relative z-30 w-full h-[126px] sm:h-[156px] xl:h-[168px] pointer-events-none select-none overflow-visible">
          <motion.div
            style={{
              x: handX,
              y: handY,
              rotate: handRotate,
              opacity: handOpacity,
              rotateX: handRotateX,
              transformOrigin: '72.5% 74%',
            }}
            className="absolute bottom-[-77px] sm:bottom-[-96px] xl:bottom-[-103px] right-[calc(50%-132px)] sm:right-[calc(50%-165px)] xl:right-[calc(50%-182px)] w-[480px] sm:w-[600px] xl:w-[660px] max-w-none"
          >
            <img
              src={handCutoutUrl || rawHandSrc}
              alt="3D divine blue forearm and hand inspired by Lord Shiva entering diagonally from the left edge with rudraksha bracelets and Tripundra tilak gripping the top scroll rod"
              referrerPolicy="no-referrer"
              className={`w-full h-auto max-w-none object-contain ${
                handCutoutUrl
                  ? 'drop-shadow-[0_12px_16px_rgba(24,14,6,0.34)]'
                  : 'mix-blend-multiply'
              }`}
              style={{
                maskImage: 'linear-gradient(90deg, transparent 0%, black 4%, black 100%)',
                WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, black 4%, black 100%)',
              }}
            />
          </motion.div>
        </div>
      ) : (
        <div className="relative z-30 w-full h-[126px] sm:h-[156px] xl:h-[168px] pointer-events-none select-none overflow-visible">
          <motion.div
            style={{
              x: handX,
              y: handY,
              rotate: handRotate,
              opacity: handOpacity,
              rotateX: handRotateX,
              transformOrigin: '26.5% 74%',
            }}
            className="absolute bottom-[-77px] sm:bottom-[-95px] xl:bottom-[-103px] left-[calc(50%-127px)] sm:left-[calc(50%-159px)] xl:left-[calc(50%-175px)] w-[480px] sm:w-[600px] xl:w-[660px] max-w-none"
          >
            <img
              src={handCutoutUrl || rawHandSrc}
              alt="3D graceful bridal forearm and hand inspired by Goddess Parvati entering diagonally from the right edge with traditional golden kundan bangles and intricate mehendi gripping the top scroll rod"
              referrerPolicy="no-referrer"
              className={`w-full h-auto max-w-none object-contain ${
                handCutoutUrl
                  ? 'drop-shadow-[0_12px_16px_rgba(24,14,6,0.34)]'
                  : 'mix-blend-multiply'
              }`}
              style={{
                maskImage: 'linear-gradient(270deg, transparent 0%, black 4%, black 100%)',
                WebkitMaskImage: 'linear-gradient(270deg, transparent 0%, black 4%, black 100%)',
              }}
            />
          </motion.div>
        </div>
      )}

      {/* LAYER 2: SEPARATE 3D ORNATE BROCADE TOP SCROLL ROD + SWAYING SIDE TASSELS */}
      <motion.div style={{ y: topRodY }} className="relative z-20 w-full">
        <BrocadeScrollRod theme={theme} position="top" tasselSway={tasselSway} />
      </motion.div>

      {/* LAYER 3 + 4 ASSEMBLY: UNROLLING PARCHMENT + SYNCHRONIZED MOVING BOTTOM ROD */}
      <div className="relative z-10 -mt-1.5 w-[84%] flex flex-col items-center">
        {/* LAYER 3: SEPARATE PHYSICALLY UNROLLING TEXTURED IVORY PARCHMENT */}
        <motion.div
          ref={parchmentRef}
          style={{
            clipPath: parchmentClip,
            rotateX: paperTiltX,
            transformOrigin: 'top center',
          }}
          className="relative w-full border-x-[2.5px] px-3 pt-6 pb-5 sm:px-5 sm:pt-7 sm:pb-6 text-center"
        >
          {/* Realistic Warm Handmade Ivory Paper Surface & Subtle Cylindrical Edge Shading */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #E8D5B3 0%, #FDF2DC 8%, #FFF6E6 50%, #FDF2DC 92%, #E3CCA4 100%)',
              boxShadow: '0 22px 46px rgba(42, 24, 8, 0.22)',
            }}
          />

          {/* Subtle Brocade Edge Trim matching Top/Bottom Rods */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-[2.5px]"
            style={{ backgroundColor: edgeAccent }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-[2.5px]"
            style={{ backgroundColor: edgeAccent }}
          />

          {/* Top Rod Cast Shadow falling onto the Parchment Paper */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-9"
            style={{
              background:
                'linear-gradient(180deg, rgba(28,16,6,0.32) 0%, rgba(28,16,6,0.09) 48%, transparent 100%)',
            }}
          />

          {/* Delicate Double Antique-Gold Ornamental Inner Border */}
          <div className="relative z-10 border border-[#C69A4A]/80 p-1 sm:p-1.5">
            <div className="relative border border-[#D4AD63]/70 px-3.5 py-4 sm:px-5 sm:py-5">
              <CornerOrnament
                color="#B88B38"
                className="pointer-events-none absolute -top-1 -left-1 h-6 w-6 sm:h-7 sm:w-7"
              />
              <CornerOrnament
                color="#B88B38"
                className="pointer-events-none absolute -top-1 -right-1 h-6 w-6 sm:h-7 sm:w-7 rotate-90"
              />
              <CornerOrnament
                color="#B88B38"
                className="pointer-events-none absolute -bottom-1 -right-1 h-6 w-6 sm:h-7 sm:w-7 rotate-180"
              />
              <CornerOrnament
                color="#B88B38"
                className="pointer-events-none absolute -bottom-1 -left-1 h-6 w-6 sm:h-7 sm:w-7 -rotate-90"
              />

              {/* Top Blue-Gold Lotus Crest for Groom */}
              {isGroom && (
                <motion.div
                  style={{ opacity: headerOpacity }}
                  className="mb-1 flex justify-center"
                >
                  <ScrollLotusCrest theme="shiva" size="sm" />
                </motion.div>
              )}

              {/* Progressive Block 1: Role + Calligraphic Name */}
              <motion.div style={{ opacity: headerOpacity, y: headerY }}>
                <p
                  className="font-[family-name:var(--font-display)] text-[10px] sm:text-[11px] font-semibold tracking-[0.28em]"
                  style={{ color: primaryTextColor }}
                >
                  {roleLabel}
                </p>

                {!isGroom && (
                  <div className="my-1.5">
                    <GoldFloralDivider compact />
                  </div>
                )}

                <h3
                  className="mt-1.5 font-[family-name:var(--font-display)] text-[26px] sm:text-[31px] font-semibold tracking-[0.22em] leading-[1.12]"
                  style={{ color: primaryTextColor }}
                >
                  {personName}
                </h3>
              </motion.div>

              {/* Divider 1 */}
              <motion.div style={{ opacity: grandOpacity }} className="my-2.5 sm:my-3">
                <GoldFloralDivider />
              </motion.div>

              {/* Progressive Block 2: Grandparents */}
              <motion.div style={{ opacity: grandOpacity, y: grandY }} className="space-y-0.5">
                <p
                  className="font-[family-name:var(--font-editorial)] italic text-[14.5px] sm:text-[16px] font-medium"
                  style={{ color: italicTextColor }}
                >
                  {relationGrand}
                </p>
                <div
                  className="font-[family-name:var(--font-editorial)] text-[14px] sm:text-[15.5px] font-semibold leading-snug"
                  style={{ color: familyTextColor }}
                >
                  {grandparentLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </motion.div>

              {/* Divider 2 */}
              <motion.div style={{ opacity: parentOpacity }} className="my-2.5 sm:my-3">
                <GoldFloralDivider />
              </motion.div>

              {/* Progressive Block 3: Parents */}
              <motion.div style={{ opacity: parentOpacity, y: parentY }} className="space-y-0.5">
                <p
                  className="font-[family-name:var(--font-editorial)] italic text-[14.5px] sm:text-[16px] font-medium"
                  style={{ color: italicTextColor }}
                >
                  {relationParent}
                </p>
                <div
                  className="font-[family-name:var(--font-editorial)] text-[14.5px] sm:text-[16px] font-semibold leading-snug"
                  style={{ color: familyTextColor }}
                >
                  {parentLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </motion.div>

              {/* Bottom Sacred Lotus Ornament */}
              <motion.div
                style={{ opacity: crestOpacity }}
                className="mt-3 flex justify-center"
              >
                <ScrollLotusCrest theme={theme} size="md" />
              </motion.div>
            </div>
          </div>

          {/* Bottom Roll Curvature Shadow where Parchment Meets the Moving Bottom Rod */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-8"
            style={{
              background:
                'linear-gradient(0deg, rgba(28,16,6,0.26) 0%, rgba(28,16,6,0.07) 55%, transparent 100%)',
            }}
          />
        </motion.div>

        {/* LAYER 4: SEPARATE MOVING 3D BROCADE BOTTOM SCROLL ROD + HANGING CENTER TASSEL */}
        <motion.div
          style={{ y: bottomRodY }}
          className="relative z-20 -mt-1.5 w-[119%]"
        >
          <BrocadeScrollRod
            theme={theme}
            position="bottom"
            rollShift={bottomRollSheen}
            tasselSway={tasselSway}
          />
        </motion.div>
      </div>
    </div>
  );
}

/**
 * PAGE 03 – THE DIVINE FAMILY SCROLL REVEAL
 * Live, interactive, scroll-driven 3D experience where Lord Shiva's divine blue hand and
 * Goddess Parvati's bridal-bangled hand independently hold and unroll separate ornate brocade
 * wedding scrolls as the visitor scrolls down.
 * Desktop: side-by-side staggered independent animations.
 * Mobile: Groom scroll animation first, Bride scroll animation beneath it.
 */
export function FamilyScroll() {
  return (
    <section
      id="family-scrolls"
      className="relative w-full overflow-hidden bg-ivory-damask pt-20 pb-28 sm:pt-28 sm:pb-36 px-4 sm:px-8 text-[#101A35]"
      aria-label="The Divine Family Scroll Reveal"
    >
      {/* Soft Warm Sunlight Diagonal Atmospheric Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 18% 15%, rgba(255,248,232,0.75) 0%, transparent 48%), radial-gradient(ellipse at 85% 80%, rgba(210,174,105,0.16) 0%, transparent 55%)',
        }}
      />

      {/* Top & Bottom Antique-Gold Hairline Dividers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A77B36]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#A77B36]/60 to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center mb-10 sm:mb-14"
        >
          <p className="font-[family-name:var(--font-display)] text-xs tracking-[0.3em] text-[#8A5F20]">
            BLESSED BY SHIVA &amp; SHAKTI
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-[42px] font-medium tracking-[0.14em] text-[#641B32] text-balance">
            THE UNION OF TWO FAMILIES
          </h2>
          <p className="mt-3 font-[family-name:var(--font-editorial)] italic text-lg sm:text-xl text-[#5C4533]">
            Scroll slowly to witness the divine hands unroll the royal family invitations.
          </p>
          <LotusDivider color="#A77B36" className="mt-5" />
        </motion.div>

        {/* Two Completely Independent Live-Animated 3D Scrolls */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-10 xl:gap-14 items-start">
          {/* FIRST / LEFT: LORD SHIVA — GROOM SCROLL */}
          <LiveAnimatedRoyalScroll side="groom" />

          {/* SECOND / RIGHT: GODDESS PARVATI — BRIDE SCROLL */}
          <LiveAnimatedRoyalScroll side="bride" />
        </div>
      </div>
    </section>
  );
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';
import { CinematicParticles } from './CinematicParticles';
import { divineAmbientAudio } from '../utils/ambientAudio';

const GRID_COLS = 64;
const GRID_ROWS = 32;
const AUTO_REVEAL_THRESHOLD = 0.58; // 58% within requested 55–65% band

interface FoilSpark {
  id: number;
  x: number;
  y: number;
  dx: number;
  dy: number;
  size: number;
}

/**
 * Extracts full uppercase month name from weddingDateDisplay (e.g. "27 DECEMBER 2026" -> "DECEMBER")
 * with fallback to weddingMonthShort so the card stays 100% synced with weddingConfig.
 */
function getFullWeddingMonth(): string {
  const tokens = weddingConfig.couple.weddingDateDisplay.trim().split(/\s+/);
  const monthToken = tokens.find((t) => /^[A-Za-z]{3,}$/.test(t));
  return (monthToken || weddingConfig.couple.weddingMonthShort).toUpperCase();
}

/**
 * Draws the metallic antique-gold scratch foil coating, subtle embossed filigree patterns,
 * centered circular royal-maroon monogram seal, and debossed invitation text onto the canvas.
 */
function paintAntiqueGoldFoil(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  monogram: string
) {
  ctx.save();
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, width, height);

  // 1. Rich Multi-Stop Brushed Antique-Gold Metallic Gradient
  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  baseGrad.addColorStop(0.0, '#C59A45');
  baseGrad.addColorStop(0.18, '#EBD293');
  baseGrad.addColorStop(0.36, '#BA8B37');
  baseGrad.addColorStop(0.54, '#F5E1AE');
  baseGrad.addColorStop(0.72, '#B68632');
  baseGrad.addColorStop(0.88, '#E4C57D');
  baseGrad.addColorStop(1.0, '#9E7024');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // 2. Diagonal Satin Metallic Sheen Sweep
  const sheenGrad = ctx.createLinearGradient(width * 0.12, 0, width * 0.88, height);
  sheenGrad.addColorStop(0.0, 'rgba(255, 249, 230, 0)');
  sheenGrad.addColorStop(0.38, 'rgba(255, 250, 232, 0.24)');
  sheenGrad.addColorStop(0.5, 'rgba(255, 255, 245, 0.34)');
  sheenGrad.addColorStop(0.62, 'rgba(255, 248, 224, 0.12)');
  sheenGrad.addColorStop(1.0, 'rgba(90, 56, 12, 0.14)');
  ctx.fillStyle = sheenGrad;
  ctx.fillRect(0, 0, width, height);

  // 3. Subtle Brushed-Metal Horizontal Micro-Grain
  ctx.lineWidth = 0.75;
  for (let y = 1; y < height; y += 3) {
    const alpha = (y % 6 === 1 ? 0.055 : 0.032);
    ctx.strokeStyle = y % 9 === 1 ? `rgba(255, 248, 224, ${alpha})` : `rgba(88, 56, 14, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(width, y);
    ctx.stroke();
  }

  // 4. Subtle Embossed Royal Lattice / Diamond Filigree Pattern
  const step = Math.max(26, Math.round(width / 16));
  ctx.save();
  ctx.lineWidth = 0.85;
  for (let gx = -step; gx <= width + step; gx += step) {
    for (let gy = -step; gy <= height + step; gy += step) {
      const cx = gx + (Math.round(gy / step) % 2 === 0 ? 0 : step / 2);
      const r = step * 0.34;

      // Highlight bevel
      ctx.strokeStyle = 'rgba(255, 246, 214, 0.22)';
      ctx.beginPath();
      ctx.moveTo(cx, gy - r);
      ctx.lineTo(cx + r, gy);
      ctx.lineTo(cx, gy + r);
      ctx.lineTo(cx - r, gy);
      ctx.closePath();
      ctx.stroke();

      // Shadow bevel offset 1px
      ctx.strokeStyle = 'rgba(94, 60, 15, 0.15)';
      ctx.beginPath();
      ctx.moveTo(cx + 0.8, gy - r + 0.8);
      ctx.lineTo(cx + r + 0.8, gy + 0.8);
      ctx.lineTo(cx + 0.8, gy + r + 0.8);
      ctx.lineTo(cx - r + 0.8, gy + 0.8);
      ctx.closePath();
      ctx.stroke();

      // Tiny embossed center rosette dot
      ctx.fillStyle = 'rgba(255, 245, 212, 0.26)';
      ctx.beginPath();
      ctx.arc(cx, gy, 1.35, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // 5. Soft Vignette Edge Shading for Realistic Thick Foil Depth
  const edgeGrad = ctx.createRadialGradient(
    width / 2,
    height / 2,
    Math.min(width, height) * 0.22,
    width / 2,
    height / 2,
    Math.max(width, height) * 0.72
  );
  edgeGrad.addColorStop(0, 'rgba(255, 248, 224, 0.08)');
  edgeGrad.addColorStop(0.7, 'rgba(130, 86, 22, 0.04)');
  edgeGrad.addColorStop(1, 'rgba(72, 44, 10, 0.32)');
  ctx.fillStyle = edgeGrad;
  ctx.fillRect(0, 0, width, height);

  // 6. Embossed Double Ornamental Inner Border & Corner Flourishes
  const pad1 = 11;
  const pad2 = 16;
  ctx.strokeStyle = 'rgba(92, 58, 14, 0.42)';
  ctx.lineWidth = 1.25;
  ctx.strokeRect(pad1, pad1, width - pad1 * 2, height - pad1 * 2);

  ctx.strokeStyle = 'rgba(255, 247, 220, 0.46)';
  ctx.lineWidth = 1;
  ctx.strokeRect(pad2, pad2, width - pad2 * 2, height - pad2 * 2);

  // Subtle ornamental corner arcs
  const cornerSize = 14;
  const corners = [
    [pad2, pad2, 0],
    [width - pad2, pad2, Math.PI / 2],
    [width - pad2, height - pad2, Math.PI],
    [pad2, height - pad2, (Math.PI * 3) / 2],
  ];
  corners.forEach(([x, y, angle]) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = 'rgba(84, 52, 12, 0.45)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, cornerSize);
    ctx.quadraticCurveTo(cornerSize * 0.65, cornerSize * 0.65, cornerSize, 0);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 246, 214, 0.55)';
    ctx.beginPath();
    ctx.arc(cornerSize * 0.38, cornerSize * 0.38, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // 7. Small Circular Royal-Maroon Seal with Couple's Initials in Center
  const isCompact = width < 380;
  const sealRadius = isCompact ? 30 : 35;
  const sealX = width / 2;
  const sealY = height * 0.38;

  // Drop shadow under wax seal
  ctx.save();
  ctx.shadowColor = 'rgba(54, 28, 6, 0.42)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 5;

  // Outer antique-gold rim of seal
  const rimGrad = ctx.createLinearGradient(
    sealX - sealRadius,
    sealY - sealRadius,
    sealX + sealRadius,
    sealY + sealRadius
  );
  rimGrad.addColorStop(0, '#FFF2CC');
  rimGrad.addColorStop(0.5, '#C89B43');
  rimGrad.addColorStop(1, '#785216');
  ctx.fillStyle = rimGrad;
  ctx.beginPath();
  ctx.arc(sealX, sealY, sealRadius + 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Royal-maroon inner seal medallion
  const sealGrad = ctx.createRadialGradient(
    sealX - sealRadius * 0.3,
    sealY - sealRadius * 0.32,
    sealRadius * 0.1,
    sealX,
    sealY,
    sealRadius
  );
  sealGrad.addColorStop(0, '#8D2646');
  sealGrad.addColorStop(0.58, '#641B32');
  sealGrad.addColorStop(1, '#3A0C1B');
  ctx.fillStyle = sealGrad;
  ctx.beginPath();
  ctx.arc(sealX, sealY, sealRadius, 0, Math.PI * 2);
  ctx.fill();

  // Delicate inner gold ring inside royal-maroon seal
  ctx.strokeStyle = 'rgba(245, 224, 174, 0.72)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(sealX, sealY, sealRadius - 4.5, 0, Math.PI * 2);
  ctx.stroke();

  // Couple initials centered inside seal
  ctx.fillStyle = '#F7E6BE';
  ctx.font = `600 ${isCompact ? 15 : 17}px "Cinzel", Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(monogram, sealX, sealY + 1);

  // 8. Embossed Headline: "A SACRED DATE SEALED IN GOLD"
  const titleY = sealY + sealRadius + (isCompact ? 26 : 30);
  const titleFontSize = isCompact ? 11 : 13;
  const maxTextWidth = width - 48;
  const ctxWithSpacing = ctx as CanvasRenderingContext2D & { letterSpacing?: string };
  if ('letterSpacing' in ctxWithSpacing) {
    ctxWithSpacing.letterSpacing = isCompact ? '1.6px' : '2.4px';
  }
  ctx.font = `700 ${titleFontSize}px "Cinzel", Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const titleText = 'A SACRED DATE SEALED IN GOLD';
  // Subtle light bevel below-right
  ctx.fillStyle = 'rgba(255, 248, 222, 0.55)';
  ctx.fillText(titleText, width / 2, titleY + 1, maxTextWidth);
  // Crisp debossed deep antique-bronze ink
  ctx.fillStyle = '#3C2307';
  ctx.fillText(titleText, width / 2, titleY, maxTextWidth);

  // Fine ornamental divider between title and instruction
  const divY = titleY + (isCompact ? 14 : 16);
  const divHalf = Math.min(width * 0.22, 84);
  const divGrad = ctx.createLinearGradient(width / 2 - divHalf, divY, width / 2 + divHalf, divY);
  divGrad.addColorStop(0, 'rgba(92, 58, 14, 0)');
  divGrad.addColorStop(0.5, 'rgba(92, 58, 14, 0.55)');
  divGrad.addColorStop(1, 'rgba(92, 58, 14, 0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width / 2 - divHalf, divY);
  ctx.lineTo(width / 2 + divHalf, divY);
  ctx.stroke();

  // 9. Instruction Copy: "SCRATCH TO DISCOVER OUR WEDDING DATE"
  const instrY = divY + (isCompact ? 16 : 18);
  const instrFontSize = isCompact ? 9 : 10.5;
  if ('letterSpacing' in ctxWithSpacing) {
    ctxWithSpacing.letterSpacing = isCompact ? '1.2px' : '2px';
  }
  ctx.font = `600 ${instrFontSize}px "Cinzel", Georgia, serif`;
  const instrText = 'SCRATCH TO DISCOVER OUR WEDDING DATE';
  ctx.fillStyle = 'rgba(255, 248, 222, 0.45)';
  ctx.fillText(instrText, width / 2, instrY + 0.8, maxTextWidth);
  ctx.fillStyle = '#641B32';
  ctx.fillText(instrText, width / 2, instrY, maxTextWidth);

  ctx.restore();
}

/**
 * PAGE 04 – THE WEDDING DATE REVEAL
 * Warm ivory luxury stationery backdrop with an interactive HTML5 Canvas metallic antique-gold
 * scratch-to-reveal seal card. Dragging a finger or mouse physically scrapes away the gold foil
 * to uncover the royal wedding date, automatically completing the reveal with a glow, golden
 * particles, flower petals, and optional celebratory chime once ~58% is cleared.
 */
export function DateReveal() {
  const [revealed, setRevealed] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [hasScratched, setHasScratched] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [sparks, setSparks] = useState<FoilSpark[]>([]);

  const cardSurfaceRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sizeRef = useRef<{ w: number; h: number }>({ w: 0, h: 0 });
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const revealedRef = useRef(false);
  const hasScratchedRef = useRef(false);
  const sparkIdRef = useRef(0);
  const lastSparkTimeRef = useRef(0);

  // Fast O(1) grid coverage tracker (no heavy getImageData stalls on mobile)
  const coverageGridRef = useRef<Uint8Array>(new Uint8Array(GRID_COLS * GRID_ROWS));
  const scratchedCellsRef = useRef(0);

  const fullMonth = getFullWeddingMonth();

  const initializeScratchLayer = useCallback(() => {
    const container = cardSurfaceRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const rect = container.getBoundingClientRect();
    const cssWidth = Math.max(240, Math.round(rect.width));
    const cssHeight = Math.max(200, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    sizeRef.current = { w: cssWidth, h: cssHeight };
    canvas.width = Math.round(cssWidth * dpr);
    canvas.height = Math.round(cssHeight * dpr);

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintAntiqueGoldFoil(ctx, cssWidth, cssHeight, weddingConfig.couple.monogram);

    coverageGridRef.current.fill(0);
    scratchedCellsRef.current = 0;
    lastPointRef.current = null;
    isDrawingRef.current = false;
    setCanvasReady(true);
  }, []);

  // Paint initial foil on mount, re-paint cleanly once web fonts load (if untouched), and handle resizes
  useEffect(() => {
    initializeScratchLayer();

    let active = true;
    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(() => {
        if (active && !hasScratchedRef.current && !revealedRef.current) {
          initializeScratchLayer();
        }
      });
    }

    const container = cardSurfaceRef.current;
    if (!container) return () => { active = false; };

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.round(entry.contentRect.width);
      const nextH = Math.round(entry.contentRect.height);
      const prev = sizeRef.current;
      // Only re-initialize if untouched and dimensions meaningfully changed
      if (
        !hasScratchedRef.current &&
        !revealedRef.current &&
        (Math.abs(nextW - prev.w) > 4 || Math.abs(nextH - prev.h) > 4)
      ) {
        initializeScratchLayer();
      }
    });
    ro.observe(container);

    return () => {
      active = false;
      ro.disconnect();
    };
  }, [initializeScratchLayer]);

  // Prevent accidental page scrolling on touch devices ONLY while touching inside the unrevealed canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const preventTouchScroll = (e: TouchEvent) => {
      if (!revealedRef.current) {
        e.preventDefault();
      }
    };

    canvas.addEventListener('touchstart', preventTouchScroll, { passive: false });
    canvas.addEventListener('touchmove', preventTouchScroll, { passive: false });

    return () => {
      canvas.removeEventListener('touchstart', preventTouchScroll);
      canvas.removeEventListener('touchmove', preventTouchScroll);
    };
  }, []);

  const triggerCompleteReveal = useCallback(() => {
    if (revealedRef.current) return;
    revealedRef.current = true;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    setRevealed(true);
    setBurstKey((k) => k + 1);
    divineAmbientAudio.playCelebrationChime();
  }, []);

  const spawnMicroSparks = useCallback((x: number, y: number) => {
    const now = performance.now();
    if (now - lastSparkTimeRef.current < 45) return;
    lastSparkTimeRef.current = now;

    const created: FoilSpark[] = [0, 1].map(() => {
      sparkIdRef.current += 1;
      const angle = Math.random() * Math.PI * 2;
      const dist = 12 + Math.random() * 20;
      return {
        id: sparkIdRef.current,
        x,
        y,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 8,
        size: 3 + Math.random() * 3,
      };
    });

    setSparks((prev) => [...prev.slice(-14), ...created]);
  }, []);

  const eraseStamp = useCallback(
    (ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) => {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';

      // Primary smooth feathered radial brush for realistic soft-edged foil removal
      const grad = ctx.createRadialGradient(x, y, radius * 0.25, x, y, radius);
      grad.addColorStop(0, 'rgba(0, 0, 0, 1)');
      grad.addColorStop(0.68, 'rgba(0, 0, 0, 0.96)');
      grad.addColorStop(0.88, 'rgba(0, 0, 0, 0.45)');
      grad.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      // Subtle organic foil-scrape edge flecks
      for (let i = 0; i < 3; i++) {
        const angle = Math.random() * Math.PI * 2;
        const dist = radius * (0.55 + Math.random() * 0.45);
        const fx = x + Math.cos(angle) * dist;
        const fy = y + Math.sin(angle) * dist;
        const fr = 2.5 + Math.random() * 4.5;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.65)';
        ctx.beginPath();
        ctx.arc(fx, fy, fr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Update lightweight grid coverage tracker (measuring the main inner 88% foil surface)
      const { w, h } = sizeRef.current;
      if (w <= 0 || h <= 0) return;

      const padX = w * 0.06;
      const padY = h * 0.06;
      const innerW = w - padX * 2;
      const innerH = h - padY * 2;
      const effectiveR = radius * 0.86;
      const effectiveR2 = effectiveR * effectiveR;

      const minCol = Math.max(0, Math.floor(((x - effectiveR - padX) / innerW) * GRID_COLS));
      const maxCol = Math.min(GRID_COLS - 1, Math.ceil(((x + effectiveR - padX) / innerW) * GRID_COLS));
      const minRow = Math.max(0, Math.floor(((y - effectiveR - padY) / innerH) * GRID_ROWS));
      const maxRow = Math.min(GRID_ROWS - 1, Math.ceil(((y + effectiveR - padY) / innerH) * GRID_ROWS));

      const grid = coverageGridRef.current;
      for (let row = minRow; row <= maxRow; row++) {
        const cellCenterY = padY + ((row + 0.5) / GRID_ROWS) * innerH;
        const dy = cellCenterY - y;
        for (let col = minCol; col <= maxCol; col++) {
          const idx = row * GRID_COLS + col;
          if (grid[idx] === 1) continue;
          const cellCenterX = padX + ((col + 0.5) / GRID_COLS) * innerW;
          const dx = cellCenterX - x;
          if (dx * dx + dy * dy <= effectiveR2) {
            grid[idx] = 1;
            scratchedCellsRef.current += 1;
          }
        }
      }
    },
    []
  );

  const scratchSegment = useCallback(
    (clientX: number, clientY: number, isStart: boolean) => {
      if (revealedRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      if (!hasScratchedRef.current) {
        hasScratchedRef.current = true;
        setHasScratched(true);
      }

      const brushRadius = sizeRef.current.w < 400 ? 25 : 29;
      const prev = isStart ? null : lastPointRef.current;

      if (!prev) {
        eraseStamp(ctx, x, y, brushRadius);
      } else {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        const step = Math.max(4, brushRadius * 0.26);
        const steps = Math.max(1, Math.ceil(dist / step));
        for (let i = 1; i <= steps; i++) {
          const t = i / steps;
          eraseStamp(ctx, prev.x + dx * t, prev.y + dy * t, brushRadius);
        }
      }

      lastPointRef.current = { x, y };
      spawnMicroSparks(x, y);

      const ratio = scratchedCellsRef.current / (GRID_COLS * GRID_ROWS);
      if (ratio >= AUTO_REVEAL_THRESHOLD) {
        triggerCompleteReveal();
      }
    },
    [eraseStamp, spawnMicroSparks, triggerCompleteReveal]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealedRef.current) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;

    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    scratchSegment(e.clientX, e.clientY, true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealedRef.current) return;
    scratchSegment(e.clientX, e.clientY, false);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleReplay = () => {
    revealedRef.current = false;
    hasScratchedRef.current = false;
    setRevealed(false);
    setHasScratched(false);
    setSparks([]);
    window.requestAnimationFrame(() => {
      initializeScratchLayer();
    });
  };

  return (
    <section
      id="date-reveal"
      className="relative flex min-h-[88svh] w-full flex-col items-center justify-center overflow-hidden bg-ivory-damask px-4 py-20 sm:px-8 sm:py-28 text-[#101A35]"
      aria-label="The Wedding Date Reveal"
    >
      {/* Ambient & Post-Reveal Soft Golden Glow */}
      <motion.div
        aria-hidden="true"
        animate={{
          opacity: revealed ? 0.92 : hasScratched ? 0.45 : 0.25,
          scale: revealed ? 1.18 : 0.92,
        }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div
          className="h-[540px] w-[540px] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(210,174,105,0.48) 0%, rgba(217,130,50,0.16) 46%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Ambient Petals + Celebratory Shower of Gold Particles & Flower Petals on Reveal */}
      <CinematicParticles variant="petals" density={16} className="z-10" />
      <CinematicParticles variant="shower" density={0} burstKey={burstKey} className="z-30" />

      {/* Outer Ornamental Luxury Invitation Border */}
      <div className="relative z-20 mx-auto w-full max-w-4xl border border-[#A77B36]/45 bg-[#FFF3DE]/70 p-3 sm:p-5 shadow-[0_24px_64px_rgba(92,62,24,0.12)]">
        <div className="relative border border-[#D2AE69]/65 px-4 py-12 sm:px-12 sm:py-16 text-center">
          <CornerOrnament color="#A77B36" className="absolute -top-1 -left-1 h-11 w-11" />
          <CornerOrnament color="#A77B36" className="absolute -top-1 -right-1 h-11 w-11 rotate-90" />
          <CornerOrnament color="#A77B36" className="absolute -bottom-1 -right-1 h-11 w-11 rotate-180" />
          <CornerOrnament color="#A77B36" className="absolute -bottom-1 -left-1 h-11 w-11 -rotate-90" />

          {/* Section Headings */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-[family-name:var(--font-display)] text-xs sm:text-[13px] font-semibold tracking-[0.32em] text-[#8A5F20]">
              SAVE THE AUSPICIOUS DAY
            </p>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-medium tracking-[0.16em] text-[#641B32] text-balance">
              THE WEDDING DATE
            </h2>
            <LotusDivider color="#A77B36" className="mt-5 mb-9 sm:mb-10" />
          </motion.div>

          {/* Royal Golden Interactive Scratch Card Plaque */}
          <div className="relative mx-auto w-full max-w-[540px]">
            {/* Sculpted Pedestal Shadow + Post-Reveal Luminous Aura */}
            <motion.div
              aria-hidden="true"
              animate={{
                opacity: revealed ? 0.9 : 0.35,
                scale: revealed ? 1.04 : 0.98,
              }}
              transition={{ duration: 0.9 }}
              className="pointer-events-none absolute -inset-3 rounded-[22px] blur-2xl"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(218,175,92,0.52) 0%, rgba(167,123,54,0.16) 55%, transparent 78%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 inset-x-8 h-10 rounded-full bg-[#4A3211]/26 blur-xl"
            />

            {/* Outer Beveled Antique-Gold Metallic Frame */}
            <div className="relative w-full rounded-[15px] p-[3.5px] bg-gradient-to-br from-[#FAF0CE] via-[#B88B3A] to-[#634315] shadow-[0_22px_52px_rgba(74,47,13,0.3)]">
              {/* Interactive Inner Card Surface */}
              <div
                ref={cardSurfaceRef}
                className="relative flex min-h-[248px] sm:min-h-[272px] w-full flex-col items-center justify-center overflow-hidden rounded-[11.5px] bg-gradient-to-b from-[#17254A] via-[#101A35] to-[#0B1226] px-4 py-8 select-none"
              >
                {/* Golden Interior Radiance behind Revealed Date */}
                <motion.div
                  aria-hidden="true"
                  animate={{
                    opacity: revealed ? 1 : 0.35,
                    scale: revealed ? [1, 1.06, 1] : 1,
                  }}
                  transition={{
                    opacity: { duration: 0.85 },
                    scale: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                  }}
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 48%, rgba(226,186,108,0.34) 0%, rgba(167,123,54,0.08) 54%, transparent 74%)',
                  }}
                />

                {/* Inner Antique-Gold Hairline Border */}
                <div className="pointer-events-none absolute inset-2.5 rounded-[7px] border border-[#D2AE69]/50" />
                <div className="pointer-events-none absolute inset-4 rounded-[5px] border border-[#D2AE69]/20" />

                {/* HIDDEN WEDDING DATE LAYER (Strictly Covered Until Scratched) */}
                <motion.div
                  animate={{
                    scale: revealed ? [0.97, 1.02, 1] : 1,
                  }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative z-10 flex flex-col items-center transition-opacity duration-150 ${
                    canvasReady ? 'opacity-100' : 'opacity-0'
                  }`}
                  aria-hidden={!revealed}
                >
                  {/* Primary Two-Line Date Display: 27 / DECEMBER 2026 */}
                  <div className="flex flex-col items-center justify-center px-3 text-center font-[family-name:var(--font-display)] tabular-nums">
                    <span className="text-4xl min-[380px]:text-5xl sm:text-6xl font-semibold tracking-[0.08em] leading-none text-gold-foil drop-shadow-[0_2px_10px_rgba(210,174,105,0.28)]">
                      {weddingConfig.couple.weddingDay}
                    </span>

                    <span className="mt-1.5 sm:mt-2 text-[15px] min-[380px]:text-[18px] sm:text-[28px] md:text-[32px] font-semibold tracking-[0.12em] sm:tracking-[0.18em] leading-tight text-gold-foil whitespace-nowrap drop-shadow-[0_2px_10px_rgba(210,174,105,0.28)]">
                      {fullMonth} {weddingConfig.couple.weddingYear}
                    </span>
                  </div>

                  {/* Decorative Gold Hairline */}
                  <div
                    aria-hidden="true"
                    className="my-3.5 h-px w-36 sm:w-44 bg-gradient-to-r from-transparent via-[#D2AE69]/80 to-transparent"
                  />

                  {/* Subtitle: OUR WEDDING DAY */}
                  <p className="font-[family-name:var(--font-display)] text-[11px] sm:text-xs font-semibold tracking-[0.34em] text-[#F2D99B]">
                    OUR WEDDING DAY
                  </p>

                  {/* Location: KHARGONE, MADHYA PRADESH */}
                  <p className="mt-2 font-[family-name:var(--font-display)] text-[11px] sm:text-[13px] tracking-[0.26em] text-[#FFF3DE]/90">
                    {weddingConfig.couple.locationDisplay}
                  </p>
                </motion.div>

                {/* INTERACTIVE HTML5 CANVAS GOLDEN SCRATCH COATING */}
                <motion.canvas
                  ref={canvasRef}
                  aria-label="Scratch the metallic gold seal to reveal the wedding date"
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onPointerCancel={handlePointerEnd}
                  initial={false}
                  animate={
                    revealed
                      ? { opacity: 0, scale: 1.04 }
                      : { opacity: 1, scale: 1 }
                  }
                  transition={{
                    duration: revealed ? 0.78 : 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`absolute inset-0 z-20 h-full w-full touch-none select-none ${
                    revealed
                      ? 'pointer-events-none'
                      : 'cursor-grab active:cursor-grabbing'
                  }`}
                />

                {/* Subtle Metallic Gold Dust Micro-Sparks While Scratching */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
                >
                  {sparks.map((spark) => (
                    <motion.span
                      key={spark.id}
                      initial={{
                        opacity: 0.95,
                        x: spark.x,
                        y: spark.y,
                        scale: 1,
                      }}
                      animate={{
                        opacity: 0,
                        x: spark.x + spark.dx,
                        y: spark.y + spark.dy,
                        scale: 0.2,
                      }}
                      transition={{ duration: 0.45, ease: 'easeOut' }}
                      onAnimationComplete={() => {
                        setSparks((prev) => prev.filter((item) => item.id !== spark.id));
                      }}
                      className="absolute rounded-full"
                      style={{
                        width: spark.size,
                        height: spark.size,
                        background:
                          'radial-gradient(circle, #FFF8DC 0%, #DFB55B 65%, transparent 100%)',
                        boxShadow: '0 0 6px rgba(242, 212, 134, 0.85)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Interactive Footer Cue / Replay Control */}
          <div className="mt-8 sm:mt-9 flex min-h-[44px] items-center justify-center">
            {!revealed ? (
              <p className="inline-flex items-center gap-2 font-[family-name:var(--font-editorial)] italic text-base sm:text-lg text-[#6A4A22]">
                <Sparkles className="h-3.5 w-3.5 text-[#A77B36]" aria-hidden="true" />
                <span>
                  {hasScratched
                    ? 'Keep scratching gently to unveil the sacred date…'
                    : 'Rub gently across the golden seal with your finger or cursor'}
                </span>
              </p>
            ) : (
              <motion.button
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.25 }}
                onClick={handleReplay}
                className="inline-flex items-center gap-2 rounded-full border border-[#A77B36]/75 bg-[#FFF3DE] px-6 py-2.5 font-[family-name:var(--font-display)] text-xs font-semibold tracking-[0.22em] text-[#641B32] shadow-sm transition-all duration-200 hover:bg-[#641B32] hover:text-[#FFF3DE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77B36] whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>SCRATCH AGAIN</span>
              </motion.button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

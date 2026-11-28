import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Maximize2 } from 'lucide-react';
import { weddingConfig, type GallerySlot } from '../config/weddingConfig';
import { LotusDivider } from './OrnamentalFrame';

/**
 * Computes shortest signed circular distance between index and activeIndex in a ring of length total.
 * For total = 5, returns values symmetrically in [-2, -1, 0, 1, 2].
 */
function getCircularOffset(index: number, activeIndex: number, total: number): number {
  let diff = (index - activeIndex + total) % total;
  if (diff > total / 2) diff -= total;
  return diff;
}

/**
 * PAGE 06 – PRE-WEDDING PHOTO GALLERY
 * Luxury 3D overlapping layered photograph carousel in ivory, antique gold, and royal burgundy.
 * Displays the active photograph elevated in the center with overlapping preview photographs
 * receding with realistic 3D depth on both sides. Supports smooth mouse dragging, mobile touch
 * swiping, side-photo selection, keyboard arrows, full-screen lightbox, and live photo replacement
 * for all 5 editable slots.
 */
export function PhotoGallery() {
  const slots = weddingConfig.gallery.slots;
  const total = slots.length;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [stageWidth, setStageWidth] = useState(1024);

  const stageRef = useRef<HTMLDivElement | null>(null);

  // Pointer drag tracking (distinguishing horizontal swipe from vertical page scroll)
  const pointerStateRef = useRef<{
    active: boolean;
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    lockedAxis: 'none' | 'horizontal' | 'vertical';
    moved: boolean;
  }>({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lockedAxis: 'none',
    moved: false,
  });

  // Measure carousel stage width so 3D horizontal spacing scales gracefully across mobile/tablet/desktop
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateWidth = () => {
      const w = el.getBoundingClientRect().width;
      if (w > 0) setStageWidth(w);
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const goNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  // Keyboard navigation when lightbox is open or gallery arrow keys are used
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, goNext, goPrev]);

  const getPhotoUrl = (slot: GallerySlot) => slot.imageUrl || '';
  const getPhotoPosition = (slot: GallerySlot) => slot.objectPosition || 'center center';

  // --- Mouse Drag & Mobile Touch Swipe Handlers ---
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    // Ignore clicks starting directly on interactive nav buttons
    if ((e.target as HTMLElement).closest('button[data-carousel-nav="true"]')) return;

    pointerStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lockedAxis: 'none',
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = pointerStateRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;

    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;

    if (st.lockedAxis === 'none') {
      if (Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy) * 1.1) {
        st.lockedAxis = 'horizontal';
        st.moved = true;
        setIsDragging(true);
        try {
          e.currentTarget.setPointerCapture(e.pointerId);
        } catch {
          // Ignore capture errors on synthetic events
        }
      } else if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        st.lockedAxis = 'vertical';
        st.active = false;
        return;
      } else {
        return;
      }
    }

    if (st.lockedAxis === 'horizontal') {
      st.lastX = e.clientX;
      // Softly damped live horizontal preview while dragging
      const clamped = Math.max(-160, Math.min(160, dx * 0.55));
      setDragOffset(clamped);
    }
  };

  const finishPointerDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const st = pointerStateRef.current;
    if (!st.active || st.pointerId !== e.pointerId) return;

    const dx = e.clientX - st.startX;
    if (st.lockedAxis === 'horizontal') {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
      if (dx <= -42) {
        goNext();
      } else if (dx >= 42) {
        goPrev();
      }
    }

    st.active = false;
    st.pointerId = null;
    st.lockedAxis = 'none';
    setIsDragging(false);
    setDragOffset(0);
  };

  // Responsive 3D layout metrics so 2–3 overlapping photos appear cleanly on BOTH sides
  const isMobile = stageWidth < 600;
  const isTablet = stageWidth >= 600 && stageWidth < 960;

  const getLayerTransform = (rel: number) => {
    const abs = Math.abs(rel);
    const dir = Math.sign(rel);

    // Progressive overlapping horizontal offsets for layers ±1, ±2, ±3
    const xOffsets = isMobile
      ? [0, 108, 178, 224]
      : isTablet
      ? [0, 176, 294, 378]
      : [0, 218, 368, 486];

    const scales = [1, 0.84, 0.71, 0.59];
    const yOffsets = [0, 12, 24, 34];
    const rotateYs = [0, -14, -22, -28];
    const opacities = isMobile ? [1, 0.94, 0.76, 0] : [1, 0.96, 0.84, 0.62];
    const brightnesses = [1, 0.92, 0.84, 0.76];
    const zIndexes = [40, 30, 20, 10];

    if (abs >= 4) {
      return {
        x: dir * (xOffsets[3] + 50),
        y: 42,
        scale: 0.5,
        rotateY: dir * -32,
        opacity: 0,
        brightness: 0.7,
        zIndex: 1,
        visible: false,
      };
    }

    return {
      x: dir * xOffsets[abs] + dragOffset * (abs === 0 ? 1 : Math.max(0.35, 1 - abs * 0.24)),
      y: yOffsets[abs],
      scale: scales[abs],
      rotateY: dir * rotateYs[abs],
      opacity: opacities[abs],
      brightness: brightnesses[abs],
      zIndex: zIndexes[abs],
      visible: opacities[abs] > 0,
    };
  };

  const activeSlot = slots[currentIndex];
  const activePhotoUrl = getPhotoUrl(activeSlot);

  return (
    <section
      id="photo-gallery"
      className="relative w-full overflow-hidden bg-ivory-damask py-20 sm:py-28 px-3 sm:px-8 text-[#101A35]"
      aria-label="Pre-Wedding Photo Gallery"
    >
      {/* Soft Warm Golden Spotlight behind the 3D Carousel */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 54%, rgba(210,174,105,0.22) 0%, rgba(255,246,230,0.45) 38%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Editorial Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-2xl text-center mb-10 sm:mb-14 px-2"
        >
          <p className="font-[family-name:var(--font-display)] text-xs sm:text-[13px] font-semibold tracking-[0.32em] text-[#8A5F20]">
            {weddingConfig.gallery.kicker}
          </p>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-medium tracking-[0.15em] text-[#641B32] text-balance">
            {weddingConfig.gallery.heading}
          </h2>
          <p className="mt-3 font-[family-name:var(--font-editorial)] italic text-lg sm:text-xl text-[#5C4533]">
            {weddingConfig.gallery.subtitle}
          </p>
          <LotusDivider color="#A77B36" className="mt-5" />
        </motion.div>

        {/* INTERACTIVE 3D OVERLAPPING PHOTOGRAPH CAROUSEL STAGE */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
          className={`relative mx-auto flex h-[380px] sm:h-[465px] md:h-[515px] w-full max-w-[1140px] items-center justify-center select-none touch-pan-y ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ perspective: '1400px' }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Pre-wedding photographs carousel"
        >
          {/* Left Navigation Arrow */}
          <button
            type="button"
            data-carousel-nav="true"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="absolute left-1 sm:left-3 md:left-4 z-50 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#A77B36]/70 bg-[#FFF8EB]/92 text-[#641B32] shadow-[0_10px_26px_rgba(52,32,12,0.18)] backdrop-blur-sm transition-all duration-200 hover:-translate-x-0.5 hover:border-[#641B32] hover:bg-[#641B32] hover:text-[#FFF3DE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77B36] cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            type="button"
            data-carousel-nav="true"
            onClick={goNext}
            aria-label="Next photograph"
            className="absolute right-1 sm:right-3 md:right-4 z-50 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#A77B36]/70 bg-[#FFF8EB]/92 text-[#641B32] shadow-[0_10px_26px_rgba(52,32,12,0.18)] backdrop-blur-sm transition-all duration-200 hover:translate-x-0.5 hover:border-[#641B32] hover:bg-[#641B32] hover:text-[#FFF3DE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A77B36] cursor-pointer"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {/* 3D Layered Overlapping Photographs (Center + 2–3 Side Photos Each Side) */}
          {slots.map((slot, index) => {
            const rel = getCircularOffset(index, currentIndex, total);
            const isCenter = rel === 0;
            const photoUrl = getPhotoUrl(slot);
            const layer = getLayerTransform(rel);

            return (
              <motion.div
                key={slot.id}
                initial={false}
                animate={{
                  x: layer.x,
                  y: layer.y,
                  scale: layer.scale,
                  rotateY: layer.rotateY,
                  opacity: layer.opacity,
                  filter: `brightness(${layer.brightness})`,
                }}
                transition={
                  isDragging
                    ? { duration: 0.06, ease: 'linear' }
                    : { type: 'spring', stiffness: 230, damping: 26, mass: 0.9 }
                }
                style={{
                  zIndex: layer.zIndex,
                  transformStyle: 'preserve-3d',
                  pointerEvents: layer.visible ? 'auto' : 'none',
                }}
                onClick={() => {
                  if (pointerStateRef.current.moved) return;
                  if (isCenter) {
                    setLightboxOpen(true);
                  } else {
                    setCurrentIndex(index);
                  }
                }}
                className={`group absolute w-[228px] sm:w-[292px] md:w-[330px] origin-center ${
                  isCenter ? 'cursor-pointer' : 'cursor-pointer'
                }`}
                aria-hidden={!layer.visible}
              >
                {/* Archival White / Warm Ivory Photograph Print Border with Realistic 3D Shadows */}
                <div
                  className={`relative rounded-[4px] bg-[#FFFCF6] p-2 sm:p-2.5 md:p-3 transition-shadow duration-300 ${
                    isCenter
                      ? 'border border-[#C9A45C]/70 shadow-[0_32px_68px_rgba(44,24,8,0.34),0_12px_26px_rgba(44,24,8,0.2)]'
                      : 'border border-[#D8C19A]/60 shadow-[0_18px_38px_rgba(44,24,8,0.24),0_6px_14px_rgba(44,24,8,0.14)]'
                  }`}
                >
                  {/* Actual Replaceable Photograph */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#D4B475]/35 bg-[#F5EBDC]">
                    <img
                      src={photoUrl}
                      alt={`Wedding Photograph ${String(index + 1).padStart(2, '0')} — ${weddingConfig.couple.groomFirstName} & ${weddingConfig.couple.brideFirstName}`}
                      referrerPolicy="no-referrer"
                      draggable={false}
                      style={{ objectPosition: getPhotoPosition(slot) }}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />

                    {/* Subtle Warm Vignette for Archival Film Finish */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        boxShadow: 'inset 0 0 28px rgba(34, 18, 6, 0.14)',
                      }}
                    />

                    {/* Hover Full-Screen Expand Affordance on Center Photo */}
                    {isCenter && (
                      <div className="pointer-events-none absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FFF3DE]/75 bg-[#101A35]/65 text-[#FFF3DE] opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Clean Counter (01 / 05) */}
        <div className="mt-5 sm:mt-6 flex items-center justify-center">
          <span className="font-[family-name:var(--font-display)] text-xs sm:text-sm font-semibold tracking-[0.26em] text-[#641B32] tabular-nums">
            {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Full-Screen Luxury Lightbox Viewer */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1124]/94 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`Photograph ${String(currentIndex + 1).padStart(2, '0')} of ${String(total).padStart(2, '0')}`}
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close gallery lightbox"
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D2AE69]/55 bg-[#101A35]/85 text-[#FFF3DE] transition-colors hover:border-[#D2AE69] hover:bg-[#641B32] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Previous Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              aria-label="Previous photograph"
              className="absolute left-3 sm:left-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D2AE69]/50 bg-[#101A35]/80 text-[#FFF3DE] transition-colors hover:border-[#D2AE69] hover:bg-[#641B32] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next Arrow */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              aria-label="Next photograph"
              className="absolute right-3 sm:right-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#D2AE69]/50 bg-[#101A35]/80 text-[#FFF3DE] transition-colors hover:border-[#D2AE69] hover:bg-[#641B32] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Archival Ivory-Bordered Lightbox Print */}
            <motion.div
              key={activeSlot.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-lg flex-col items-center"
            >
              <div className="w-full rounded-[5px] bg-[#FFFCF6] p-3 sm:p-4 border border-[#D2AE69]/65 shadow-[0_32px_90px_rgba(0,0,0,0.72)]">
                <div className="relative aspect-[3/4] max-h-[66vh] w-full overflow-hidden border border-[#C9A35A]/45 bg-[#F5EBDC]">
                  <img
                    src={activePhotoUrl}
                    alt={`Wedding Photograph ${String(currentIndex + 1).padStart(2, '0')} — ${weddingConfig.couple.groomFirstName} & ${weddingConfig.couple.brideFirstName}`}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: getPhotoPosition(activeSlot) }}
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              {/* Lightbox Counter */}
              <div className="mt-5 flex w-full items-center justify-center px-2">
                <p className="font-[family-name:var(--font-display)] text-sm tracking-[0.24em] text-[#F5E2B8] tabular-nums">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

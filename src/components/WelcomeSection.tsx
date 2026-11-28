import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { CornerOrnament, LotusDivider } from './OrnamentalFrame';
import { CinematicParticles } from './CinematicParticles';

interface WelcomeSectionProps {
  /** Incremented only when the visitor explicitly requests to replay the cinematic intro */
  replayKey: number;
  /** True once the uploaded Mahadev video has reached its natural ending and frozen on its final frame */
  isFrozen: boolean;
  /** Callback fired once the video finishes and freezes on its exact last frame */
  onIntroFinished: () => void;
}

/**
 * CINEMATIC MAHADEV VIDEO INTRO & EXACT FINAL-FRAME WEDDING WELCOME
 *
 * 1. Plays the uploaded full-screen 9:16 Mahadev temple MP4 video cleanly without any UI overlays.
 * 2. Preserves original 9:16 composition on mobile and adapts seamlessly on desktop using a
 *    synchronized soft-blurred ambient extension of the exact same video frame (zero cropping,
 *    zero stretching, zero distortion).
 * 3. On natural video end, captures and freezes the exact last frame onto a native-resolution
 *    canvas right over the paused video element — zero black screen, zero flicker, zero reload
 *    even when scrolling through the site and returning to the top.
 * 4. Reveals the royal wedding typography in a graceful 9-step devotional sequence directly over
 *    the frozen final frame so the video and welcome screen form ONE continuous scene.
 */
export function WelcomeSection({
  replayKey,
  isFrozen,
  onIntroFinished,
}: WelcomeSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const finalFrameCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const ambientCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const hasCapturedFinalRef = useRef(false);
  const hasEndedRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  const [finalFrameReady, setFinalFrameReady] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const [videoAspectRatio, setVideoAspectRatio] = useState<string>('9 / 16');

  const { intro } = weddingConfig;

  /** Draw the current video frame into the lightweight blurred ambient backdrop canvas */
  const drawAmbientFrame = useCallback((video: HTMLVideoElement) => {
    const ambient = ambientCanvasRef.current;
    if (!ambient || video.readyState < 2 || video.videoWidth === 0 || video.videoHeight === 0) {
      return;
    }
    const targetW = 144;
    const targetH = Math.max(1, Math.round((video.videoHeight / video.videoWidth) * targetW));
    if (ambient.width !== targetW || ambient.height !== targetH) {
      ambient.width = targetW;
      ambient.height = targetH;
    }
    const ctx = ambient.getContext('2d');
    if (!ctx) return;
    try {
      ctx.drawImage(video, 0, 0, targetW, targetH);
    } catch {
      // Ignore transient decode frame errors
    }
  }, []);

  /** Capture the exact native-resolution frame from the video onto the frozen final-frame canvas */
  const captureExactFrame = useCallback((video: HTMLVideoElement, markReady: boolean) => {
    const canvas = finalFrameCanvasRef.current;
    if (!canvas || video.readyState < 2 || video.videoWidth === 0 || video.videoHeight === 0) {
      return false;
    }
    if (canvas.width !== video.videoWidth || canvas.height !== video.videoHeight) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) return false;
    try {
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      drawAmbientFrame(video);
      hasCapturedFinalRef.current = true;
      if (markReady) {
        setFinalFrameReady(true);
      }
      return true;
    } catch {
      return false;
    }
  }, [drawAmbientFrame]);

  /** Start or replay the cinematic Mahadev intro video strictly when mounted or explicitly replayed */
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    hasEndedRef.current = false;
    hasCapturedFinalRef.current = false;
    setFinalFrameReady(false);
    setAutoplayBlocked(false);

    // Ensure muted autoplay compliance on all mobile & desktop browsers
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.loop = false;

    const startPlayback = async () => {
      try {
        video.currentTime = 0;
      } catch {
        // Ignore seek error before metadata loads
      }

      try {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          await playPromise;
        }
        setAutoplayBlocked(false);
      } catch {
        // Fallback only if browser power-saving mode strictly blocks muted autoplay
        setAutoplayBlocked(true);
      }
    };

    if (video.readyState >= 1) {
      void startPlayback();
    } else {
      const handleCanPlay = () => {
        video.removeEventListener('loadedmetadata', handleCanPlay);
        void startPlayback();
      };
      video.addEventListener('loadedmetadata', handleCanPlay);
      // Also trigger play immediately in case metadata is cached
      void startPlayback();
      return () => {
        video.removeEventListener('loadedmetadata', handleCanPlay);
      };
    }
  }, [replayKey]);

  /** Keep the desktop/margin ambient backdrop canvas smoothly synced with the playing video */
  useEffect(() => {
    if (isFrozen) {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    let lastDraw = 0;
    const tick = (now: number) => {
      const video = videoRef.current;
      if (video && !video.paused && !video.ended && now - lastDraw >= 40) {
        lastDraw = now;
        drawAmbientFrame(video);

        // Pre-capture safety frame near the natural ending so there is never a blank frame
        if (
          Number.isFinite(video.duration) &&
          video.duration > 0 &&
          video.duration - video.currentTime <= 0.18
        ) {
          captureExactFrame(video, false);
        }
      }
      if (!hasEndedRef.current) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isFrozen, replayKey, drawAmbientFrame, captureExactFrame]);

  /** Freeze on the EXACT last frame seamlessly when the video reaches its natural ending */
  const handleVideoEnded = useCallback(() => {
    if (hasEndedRef.current) return;
    hasEndedRef.current = true;

    const video = videoRef.current;
    if (video) {
      // Keep the video paused directly on its exact last frame as an instant backing layer
      video.pause();
      const captured = captureExactFrame(video, true);
      if (!captured && hasCapturedFinalRef.current) {
        setFinalFrameReady(true);
      }
    }

    onIntroFinished();
  }, [captureExactFrame, onIntroFinished]);

  const handleManualStart = async () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    try {
      await video.play();
      setAutoplayBlocked(false);
    } catch {
      // Keep button visible if playback still prevented
    }
  };

  const scrollToFamily = () => {
    const el = document.getElementById('family-scrolls');
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="welcome"
      className="relative flex h-[100svh] min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden bg-[#0A1329]"
      aria-label="Mahadev Temple Wedding Welcome"
    >
      {/* LAYER 1: Synchronized Soft Ambient Extension for Desktop Widescreen & Extra-Tall Mobile Margins */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <canvas
          ref={ambientCanvasRef}
          className="h-full w-full object-cover scale-115 blur-2xl brightness-[0.42] saturate-[1.15]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 45%, rgba(16,26,53,0.18) 0%, rgba(8,14,30,0.72) 78%, rgba(6,11,24,0.92) 100%)',
          }}
        />
      </div>

      {/* LAYER 2: Primary Exact 9:16 Video & Seamless Native-Resolution Frozen Final-Frame Stage */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
        <div className="relative flex h-full w-full items-center justify-center">
          {/* Aspect-locked stage wrapper: full-bleed on 9:16 mobile, uncropped full-height cinema column on desktop */}
          <div
            style={{ aspectRatio: videoAspectRatio }}
            className="relative h-full max-h-full w-auto max-w-full flex items-center justify-center overflow-hidden sm:shadow-[0_0_90px_rgba(0,0,0,0.7)]"
          >
            {/* Actual Uploaded MP4 Video (never unmounted, stays parked on exact last frame) */}
            <video
              ref={videoRef}
              src={intro.videoSrc}
              muted
              playsInline
              autoPlay
              preload="auto"
              onLoadedMetadata={(e) => {
                const v = e.currentTarget;
                if (v.videoWidth > 0 && v.videoHeight > 0) {
                  setVideoAspectRatio(`${v.videoWidth} / ${v.videoHeight}`);
                }
              }}
              onLoadedData={(e) => drawAmbientFrame(e.currentTarget)}
              onEnded={handleVideoEnded}
              className="h-full w-full object-contain object-center select-none"
              aria-label="Cinematic Mahadev temple wedding introduction video"
            />

            {/* Exact Native-Resolution Final Frame Canvas — seamlessly freezes the last frame with zero flash */}
            <canvas
              ref={finalFrameCanvasRef}
              aria-hidden="true"
              className={`absolute inset-0 h-full w-full object-contain object-center transition-opacity duration-0 ${
                isFrozen && finalFrameReady ? 'opacity-100' : 'opacity-0'
              }`}
            />

            {/* Subtle Antique-Gold Vertical Cinema Hairlines on Wide Desktop Only (fade in gently after freeze) */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={isFrozen ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              className="hidden sm:block pointer-events-none absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[#D2AE69]/45 to-transparent"
            />
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={isFrozen ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 1.4, ease: 'easeOut' }}
              className="hidden sm:block pointer-events-none absolute inset-y-0 right-0 w-px bg-gradient-to-b from-transparent via-[#D2AE69]/45 to-transparent"
            />
          </div>
        </div>
      </div>

      {/* Fallback Play Trigger ONLY if device strictly blocks muted autoplay */}
      {autoplayBlocked && !isFrozen && (
        <div className="relative z-40 my-auto flex flex-col items-center justify-center px-6 text-center">
          <button
            type="button"
            onClick={handleManualStart}
            className="group flex flex-col items-center gap-3 rounded-full border border-[#D2AE69]/70 bg-[#101A35]/80 px-7 py-4 text-[#FFF3DE] shadow-[0_12px_36px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-all duration-200 hover:border-[#F5E2B8] hover:bg-[#101A35] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AE69] cursor-pointer"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D2AE69]/75 bg-[#641B32]/85 text-[#F5E2B8] transition-transform duration-200 group-hover:scale-105">
              <Play className="h-5 w-5 translate-x-0.5 fill-current" />
            </span>
            <span className="font-[family-name:var(--font-display)] text-xs tracking-[0.26em] text-[#F5E2B8] whitespace-nowrap">
              PLAY INVITATION FILM
            </span>
          </button>
        </div>
      )}

      {/* ANIMATION 1: Subtle Divine Golden Light, Soft Legibility Veil & Floating Petals (ONLY after video freezes) */}
      {isFrozen && (
        <>
          {/* Measured Atmospheric Contrast Veil — keeps temple, Shivling, groom & bride clearly visible */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-0 z-10"
          >
            {/* Upper sky twilight veil + lower scroll-cue readability fade; open middle showcase window */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(10,19,41,0.72) 0%, rgba(12,23,48,0.56) 24%, rgba(16,26,53,0.34) 44%, rgba(16,26,53,0.06) 62%, rgba(16,26,53,0.14) 80%, rgba(10,19,41,0.82) 100%)',
              }}
            />

            {/* Soft Divine Golden Light Radiance descending softly behind the couple's names & temple spire */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.8, ease: 'easeOut' }}
              className="absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse at 50% 28%, rgba(245,226,184,0.22) 0%, rgba(210,174,105,0.12) 34%, transparent 66%)',
              }}
            />

            {/* Gentle breathing golden halo pulsing softly behind the temple pinnacle */}
            <motion.div
              animate={{ opacity: [0.45, 0.8, 0.45] }}
              transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 top-[14%] mx-auto h-64 w-72 sm:w-96 rounded-full blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(245,226,184,0.24) 0%, rgba(210,174,105,0.08) 55%, transparent 75%)',
              }}
            />
          </motion.div>

          {/* Subtle Floating Flower Petals & Delicate Golden Light Dust */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.25 }}
            className="pointer-events-none absolute inset-0 z-20"
          >
            <CinematicParticles variant="petals" density={16} />
          </motion.div>

          {/* Delicate Antique-Gold Ornamental Screen Frame */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.2 }}
            className="pointer-events-none absolute inset-3 sm:inset-5 z-20 border border-[#D2AE69]/35"
          >
            <div className="absolute inset-1.5 border border-[#D2AE69]/18" />
            <CornerOrnament className="absolute -top-1 -left-1 h-9 w-9 sm:h-11 sm:w-11" />
            <CornerOrnament className="absolute -top-1 -right-1 h-9 w-9 sm:h-11 sm:w-11 rotate-90" />
            <CornerOrnament className="absolute -bottom-1 -right-1 h-9 w-9 sm:h-11 sm:w-11 rotate-180" />
            <CornerOrnament className="absolute -bottom-1 -left-1 h-9 w-9 sm:h-11 sm:w-11 -rotate-90" />
          </motion.div>

          {/* SEQUENTIAL ROYAL WEDDING TEXT REVEAL OVER THE EXACT FROZEN FINAL FRAME */}
          <div className="relative z-30 flex h-full w-full flex-col items-center justify-between px-6 pt-8 pb-6 sm:pt-10 sm:pb-8 text-center">
            {/* Upper Celestial Typography Cluster — gracefully framed in the Himalayan sky above the temple */}
            <div className="flex w-full max-w-xl flex-col items-center">
              {/* ANIMATION 2: Top Devotional Ganesh Mantra */}
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
                className="font-[family-name:var(--font-devanagari)] text-base sm:text-lg tracking-[0.12em] text-[#F5E2B8] drop-shadow-[0_2px_12px_rgba(6,11,24,0.85)]"
              >
                {intro.invocationSanskrit}
              </motion.p>

              {/* ANIMATION 3: Invitation Introduction */}
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 sm:mt-4 font-[family-name:var(--font-editorial)] italic text-lg sm:text-2xl text-[#FFF3DE] drop-shadow-[0_2px_14px_rgba(6,11,24,0.9)]"
              >
                {intro.welcomeLead}
              </motion.p>

              {/* Couple's Royal Names Block */}
              <div className="mt-3 sm:mt-4 flex flex-col items-center">
                {/* ANIMATION 4: Groom's Name (MADHUR) */}
                <motion.h1
                  initial={{ opacity: 0, y: 16, scale: 0.96, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 1.15, delay: 1.95, ease: [0.16, 1, 0.3, 1] }}
                  className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-medium tracking-[0.22em] text-gold-foil drop-shadow-[0_4px_22px_rgba(6,11,24,0.92)] leading-tight"
                >
                  {intro.groomFirstName}
                </motion.h1>

                {/* ANIMATION 5: Ampersand (&) with subtle golden divine glow */}
                <motion.span
                  initial={{ opacity: 0, scale: 0.82 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.9, delay: 2.75, ease: [0.16, 1, 0.3, 1] }}
                  className="relative my-0.5 sm:my-1 inline-flex items-center justify-center font-[family-name:var(--font-editorial)] italic text-2xl sm:text-3xl md:text-4xl text-[#F5E2B8] drop-shadow-[0_2px_14px_rgba(210,174,105,0.75)]"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute h-10 w-10 rounded-full bg-[#D2AE69]/25 blur-lg"
                  />
                  <span className="relative">&amp;</span>
                </motion.span>

                {/* ANIMATION 6: Bride's Name (KHUSHI) */}
                <motion.h1
                  initial={{ opacity: 0, y: 16, scale: 0.96, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 1.15, delay: 3.35, ease: [0.16, 1, 0.3, 1] }}
                  className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-medium tracking-[0.22em] text-gold-foil drop-shadow-[0_4px_22px_rgba(6,11,24,0.92)] leading-tight"
                >
                  {intro.brideFirstName}
                </motion.h1>
              </div>

              {/* ANIMATION 7: Antique-Gold Ornamental Divider */}
              <motion.div
                initial={{ opacity: 0, scaleX: 0.65 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ duration: 1.0, delay: 4.2, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3.5 sm:mt-4 drop-shadow-[0_2px_10px_rgba(6,11,24,0.8)]"
              >
                <LotusDivider color="#D2AE69" />
              </motion.div>

              {/* ANIMATION 8: Wedding Date (27 DECEMBER 2026) & Location (KHARGONE, MADHYA PRADESH) */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, delay: 4.9, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 sm:mt-3.5 font-[family-name:var(--font-display)] text-sm sm:text-lg tracking-[0.32em] text-[#FFF3DE] tabular-nums drop-shadow-[0_2px_14px_rgba(6,11,24,0.92)]"
              >
                {intro.weddingDateDisplay}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 5.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-1.5 font-[family-name:var(--font-display)] text-[11px] sm:text-xs tracking-[0.28em] text-[#F5E2B8]/95 drop-shadow-[0_2px_12px_rgba(6,11,24,0.92)]"
              >
                {intro.weddingLocationDisplay}
              </motion.p>
            </div>

            {/* Open Middle Showcase Window — preserves clear view of Mahadev Temple, Shivling, Groom & Bride */}
            <div className="flex-1" aria-hidden="true" />

            {/* ANIMATION 9: Bottom Instruction — SCROLL TO EXPLORE + Golden Downward Arrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.0, delay: 5.85, ease: [0.16, 1, 0.3, 1] }}
              className="pb-1 sm:pb-2"
            >
              <button
                type="button"
                onClick={scrollToFamily}
                className="group flex flex-col items-center gap-2 text-[#FFF3DE] transition-colors duration-200 hover:text-[#F5E2B8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D2AE69] cursor-pointer"
              >
                <span className="font-[family-name:var(--font-display)] text-[11px] sm:text-xs tracking-[0.32em] drop-shadow-[0_2px_10px_rgba(6,11,24,0.95)] whitespace-nowrap">
                  {intro.scrollLabel}
                </span>

                {/* Ornate Downward-Pointing Golden Arrow */}
                <motion.span
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex flex-col items-center text-[#E6C687] drop-shadow-[0_2px_10px_rgba(6,11,24,0.9)]"
                  aria-hidden="true"
                >
                  <svg
                    width="24"
                    height="26"
                    viewBox="0 0 24 26"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 2V20"
                      stroke="#E6C687"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M6.5 14.5L12 21L17.5 14.5"
                      stroke="#F5E2B8"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="2" r="1.4" fill="#F5E2B8" />
                  </svg>
                </motion.span>
              </button>
            </motion.div>
          </div>

          {/* Seamless bottom antique-gold hairline edge into the next wedding section */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-px bg-gradient-to-r from-transparent via-[#D2AE69]/55 to-transparent"
          />
        </>
      )}
    </section>
  );
}

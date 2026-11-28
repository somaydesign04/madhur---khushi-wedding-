import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Volume2, VolumeX, X, RotateCcw } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface FloatingControlsProps {
  isMusicPlaying: boolean;
  autoplayBlocked?: boolean;
  showNavigation: boolean;
  onToggleMusic: () => void;
  onReplayIntro: () => void;
}

const CHAPTERS = [
  { id: 'welcome', label: '01 · The Divine Welcome' },
  { id: 'family-scrolls', label: '02 · Family Scrolls' },
  { id: 'date-reveal', label: '03 · Save The Date' },
  { id: 'wedding-story', label: '04 · The Wedding Story' },
  { id: 'photo-gallery', label: '05 · Moments in Gold' },
  { id: 'wedding-functions', label: '06 · Wedding Functions' },
  { id: 'ceremonial-details', label: '07 · Baraat & Mamera' },
  { id: 'your-presence', label: '08 · Your Presence' },
  { id: 'guest-note', label: '09 · Note to Our Guests' },
  { id: 'family-compliments', label: '10 · Best Compliments' },
  { id: 'countdown', label: '11 · Countdown' },
  { id: 'rsvp-venue', label: '12 · Venue & RSVP' },
];

/**
 * Unobtrusive Floating Royal Music Toggle, Replay Intro & Collapsible Chapter Controls.
 * The music button remains available from website open and stays consistent across all sections.
 */
export function FloatingControls({
  isMusicPlaying,
  autoplayBlocked = false,
  showNavigation,
  onToggleMusic,
  onReplayIntro,
}: FloatingControlsProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const jumpTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Minimal Bottom-Right Floating Controls — Kept Clear of Invitation Text */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2"
      >
        {showNavigation && (
          <>
            <button
              type="button"
              onClick={onReplayIntro}
              aria-label="Replay cinematic Mahadev intro"
              title="Replay cinematic intro"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D2AE69]/65 bg-[#101A35]/85 text-[#F5E2B8] shadow-[0_6px_18px_rgba(0,0,0,0.4)] transition-all duration-200 hover:scale-105 hover:border-[#D2AE69] hover:bg-[#641B32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AE69] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open wedding chapter navigation"
              title="Wedding chapters"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D2AE69]/65 bg-[#101A35]/85 text-[#F5E2B8] shadow-[0_6px_18px_rgba(0,0,0,0.4)] transition-all duration-200 hover:scale-105 hover:border-[#D2AE69] hover:bg-[#641B32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AE69] cursor-pointer"
            >
              <Compass className="h-4 w-4" />
            </button>
          </>
        )}

        <button
          type="button"
          data-music-toggle="true"
          onClick={onToggleMusic}
          aria-label={isMusicPlaying ? 'Mute or pause wedding music' : 'Play wedding music'}
          title={
            isMusicPlaying
              ? `Playing: ${weddingConfig.music.title} (Click to pause)`
              : `Play: ${weddingConfig.music.title}`
          }
          className={`relative flex h-10 items-center justify-center gap-2 rounded-full border shadow-[0_6px_20px_rgba(0,0,0,0.45)] transition-all duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D2AE69] cursor-pointer ${
            autoplayBlocked && !isMusicPlaying ? 'px-3.5' : 'w-10'
          } ${
            isMusicPlaying
              ? 'border-[#F5E2B8] bg-[#641B32]/92 text-[#FFF3DE]'
              : 'border-[#D2AE69]/75 bg-[#101A35]/88 text-[#F5E2B8]'
          }`}
        >
          {isMusicPlaying ? (
            <Volume2 className="h-4 w-4 shrink-0" />
          ) : (
            <VolumeX className="h-4 w-4 shrink-0 text-[#D2AE69]" />
          )}
          {autoplayBlocked && !isMusicPlaying && (
            <span className="font-[family-name:var(--font-display)] text-[10px] tracking-[0.2em] text-[#F5E2B8] whitespace-nowrap">
              PLAY MUSIC
            </span>
          )}
        </button>
      </motion.div>

      {/* Collapsible Chapter Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-[#080E1E]/75"
            role="dialog"
            aria-modal="true"
            aria-label="Wedding Chapters"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-xs flex-col border-l border-[#D2AE69]/45 bg-[#101A35] px-6 py-7 text-[#FFF3DE] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#D2AE69]/30 pb-4">
                <div>
                  <p className="font-[family-name:var(--font-display)] text-[10px] tracking-[0.3em] text-[#D2AE69]">
                    {weddingConfig.brand.projectTitle}
                  </p>
                  <p className="mt-0.5 font-[family-name:var(--font-display)] text-sm tracking-[0.2em] text-[#FFF3DE]">
                    {weddingConfig.intro.groomFirstName} &amp; {weddingConfig.intro.brideFirstName}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close chapter menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D2AE69]/45 text-[#FFF3DE] transition-colors hover:bg-[#641B32] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="mt-5 flex-1 overflow-y-auto pr-1 space-y-1">
                {CHAPTERS.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => jumpTo(chapter.id)}
                    className="flex w-full items-center justify-between rounded-md px-3 py-2.5 text-left font-[family-name:var(--font-display)] text-xs tracking-[0.16em] text-[#FFF3DE]/85 transition-colors hover:bg-[#D2AE69]/15 hover:text-[#F5E2B8] cursor-pointer"
                  >
                    <span className="truncate">{chapter.label}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-4 border-t border-[#D2AE69]/30 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onReplayIntro();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full border border-[#D2AE69]/60 bg-[#641B32]/85 px-4 py-2.5 font-[family-name:var(--font-display)] text-[11px] tracking-[0.2em] text-[#FFF3DE] transition-colors hover:bg-[#641B32] whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-[#F5E2B8]" />
                  <span>REPLAY CINEMATIC INTRO</span>
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { useCallback, useEffect, useState } from 'react';
import { weddingConfig } from './config/weddingConfig';
import { divineAmbientAudio } from './utils/ambientAudio';
import { WelcomeSection } from './components/WelcomeSection';
import { FamilyScroll } from './components/FamilyScroll';
import { DateReveal } from './components/DateReveal';
import { StorySection } from './components/StorySection';
import { PhotoGallery } from './components/PhotoGallery';
import { FunctionsSection } from './components/FunctionCard';
import { PresenceSection } from './components/PresenceSection';
import { GuestMessage } from './components/GuestMessage';
import { FamilyCompliments } from './components/FamilyCompliments';
import { Countdown } from './components/Countdown';
import { RSVPSection } from './components/RSVPSection';
import { FloatingControls } from './components/FloatingControls';

export default function App() {
  const [introFrozen, setIntroFrozen] = useState(false);
  const [introReplayKey, setIntroReplayKey] = useState(0);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [musicAutoplayBlocked, setMusicAutoplayBlocked] = useState(false);

  useEffect(() => {
    divineAmbientAudio.configure(weddingConfig.music.src);
    const unsubscribe = divineAmbientAudio.subscribe(({ isPlaying, autoplayBlocked }) => {
      setIsMusicPlaying(isPlaying);
      setMusicAutoplayBlocked(autoplayBlocked);
    });
    divineAmbientAudio.autoStartOnLoad();

    return () => {
      unsubscribe();
      divineAmbientAudio.stop();
    };
  }, []);

  // Keep page focused solely on the full-screen video while playing; unlock scroll immediately on final frame
  useEffect(() => {
    if (!introFrozen) {
      document.body.style.overflow = 'hidden';
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [introFrozen]);

  const handleIntroFinished = useCallback(() => {
    setIntroFrozen(true);
  }, []);

  const handleToggleMusic = useCallback(async () => {
    const playing = await divineAmbientAudio.toggle();
    setIsMusicPlaying(playing);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setIntroFrozen(false);
    setIntroReplayKey((k) => k + 1);
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-clip bg-[#101A35] text-[#FFF3DE]">
      {/* MAIN CINEMATIC WEDDING EXPERIENCE */}
      <main>
        {/* OPENING – FULL-SCREEN MAHADEV VIDEO INTRO & EXACT FINAL-FRAME WEDDING WELCOME */}
        <WelcomeSection
          replayKey={introReplayKey}
          isFrozen={introFrozen}
          onIntroFinished={handleIntroFinished}
        />

        {/* Preserve all existing invitation sections smoothly below the frozen video welcome */}
        {introFrozen && (
          <div>
            {/* PAGE 03 – THE DIVINE FAMILY SCROLL REVEAL (Lord Shiva & Goddess Parvati Hands) */}
            <FamilyScroll />

            {/* PAGE 04 – THE WEDDING DATE REVEAL */}
            <DateReveal />

            {/* PAGE 05 – THE WEDDING STORY */}
            <StorySection />

            {/* PAGE 06 – PRE-WEDDING PHOTO GALLERY (8 Royal Hanging Frames) */}
            <PhotoGallery />

            {/* PAGE 07 – WEDDING FUNCTIONS (All 7 Chronological Functions + Baraat & Mamera) */}
            <FunctionsSection />

            {/* PAGE 08 – YOUR PRESENCE */}
            <PresenceSection />

            {/* PAGE 09 – A NOTE TO OUR DEAR GUESTS (Physical Unrolling Maroon Scroll) */}
            <GuestMessage />

            {/* PAGE 10 – WITH BEST COMPLIMENTS FROM & SPECIAL INVITATION */}
            <FamilyCompliments />

            {/* PAGE 11 – COUNTDOWN TO FOREVER */}
            <Countdown />

            {/* PAGE 12 – VENUE, RSVP & FINAL BLESSINGS */}
            <RSVPSection />
          </div>
        )}
      </main>

      {/* Persistent Global Music Control (available from website open; nav controls appear after intro) */}
      <FloatingControls
        isMusicPlaying={isMusicPlaying}
        autoplayBlocked={musicAutoplayBlocked}
        showNavigation={introFrozen}
        onToggleMusic={handleToggleMusic}
        onReplayIntro={handleReplayIntro}
      />
    </div>
  );
}

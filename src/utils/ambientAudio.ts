/**
 * Peaceful Indian Spiritual Ambient Soundscape & YouTube Wedding Music Engine
 * Supports:
 * 1. Auto-playing YouTube URLs (youtu.be / youtube.com) continuously from page load via the
 *    YouTube IFrame API, with seamless first-interaction audio unlock if a browser blocks
 *    unmuted autoplay initially.
 * 2. Direct audio file URLs (.mp3 / .ogg) via HTMLAudioElement.
 * 3. Built-in procedural Tanpura drone, Bansuri flute & temple bell fallback if YouTube errors.
 */

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getPlayerState?: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

export interface AudioPlaybackState {
  isPlaying: boolean;
  autoplayBlocked: boolean;
}

type AudioStateListener = (state: AudioPlaybackState) => void;

function extractYouTubeVideoId(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (host === 'youtu.be') {
      const id = parsed.pathname.split('/').filter(Boolean)[0];
      return id && /^[\w-]{11}$/.test(id) ? id : null;
    }

    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'music.youtube.com') {
      const vParam = parsed.searchParams.get('v');
      if (vParam && /^[\w-]{11}$/.test(vParam)) return vParam;

      const segments = parsed.pathname.split('/').filter(Boolean);
      if (
        (segments[0] === 'embed' || segments[0] === 'shorts' || segments[0] === 'live') &&
        segments[1] &&
        /^[\w-]{11}$/.test(segments[1])
      ) {
        return segments[1];
      }
    }
  } catch {
    const match = url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
    if (match?.[1]) return match[1];
  }
  return null;
}

class DivineAmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private melodyTimer: number | null = null;
  private bellTimer: number | null = null;
  private customAudio: HTMLAudioElement | null = null;

  // YouTube background audio player state
  private youtubeVideoId: string | null = null;
  private ytContainer: HTMLDivElement | null = null;
  private ytPlayer: YTPlayerInstance | null = null;
  private ytReady = false;
  private ytFailed = false;
  private ytPendingPlay = false;
  private ytInitializing = false;
  private ytPlaybackCheckTimer: number | null = null;

  private isPlaying = false;
  private autoplayBlocked = false;
  private userPaused = false;
  private customSrc = '';
  private unlockListenersBound = false;
  private listeners = new Set<AudioStateListener>();

  // Raag Yaman / devotional D-based frequencies (Hz)
  private readonly fluteScale = [
    293.66, // D4 (Sa)
    329.63, // E4 (Re)
    369.99, // F#4 (Ga)
    440.0,  // A4 (Pa)
    493.88, // B4 (Dha)
    554.37, // C#5 (Ni)
    587.33, // D5 (Sa')
    659.25, // E5 (Re')
  ];

  private readonly phrases: number[][] = [
    [0, 1, 2, 3, 2, 1, 0],
    [3, 4, 6, 4, 3, 2],
    [2, 3, 4, 5, 6, 4, 3],
    [6, 5, 4, 3, 2, 1, 0],
    [0, 2, 3, 6, 4, 3],
  ];

  private phraseIndex = 0;

  private notifyListeners() {
    const snapshot: AudioPlaybackState = {
      isPlaying: this.isPlaying,
      autoplayBlocked: this.autoplayBlocked,
    };
    this.listeners.forEach((listener) => {
      try {
        listener(snapshot);
      } catch {
        // Ignore subscriber errors
      }
    });
  }

  public subscribe(listener: AudioStateListener): () => void {
    this.listeners.add(listener);
    listener({ isPlaying: this.isPlaying, autoplayBlocked: this.autoplayBlocked });
    return () => {
      this.listeners.delete(listener);
    };
  }

  public configure(src?: string) {
    const trimmed = src?.trim() || '';
    if (trimmed === this.customSrc) return;

    this.customSrc = trimmed;
    const ytId = extractYouTubeVideoId(trimmed);

    if (ytId !== this.youtubeVideoId) {
      this.destroyYouTubePlayer();
      this.youtubeVideoId = ytId;
      this.ytFailed = false;

      if (ytId && typeof window !== 'undefined' && typeof document !== 'undefined') {
        this.initYouTubePlayer(ytId);
      }
    }
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  /**
   * Attempts to start background music automatically on website load.
   * If browser autoplay policy blocks initial unmuted playback, attaches a lightweight
   * first-interaction unlock listener so sound begins seamlessly on the guest's very first tap or click.
   */
  public autoStartOnLoad(): void {
    if (this.userPaused || this.isPlaying) return;
    this.bindFirstGestureUnlock();
    void this.start(false);
  }

  private readonly handleFirstUserGesture = (event: Event) => {
    if (this.userPaused) {
      this.unbindFirstGestureUnlock();
      return;
    }

    // Let the dedicated music toggle button handle its own click without double-toggling
    const target = event.target as HTMLElement | null;
    if (target?.closest?.('[data-music-toggle="true"]')) {
      this.unbindFirstGestureUnlock();
      return;
    }

    this.unbindFirstGestureUnlock();
    void this.start(true);
  };

  private bindFirstGestureUnlock() {
    if (this.unlockListenersBound || typeof window === 'undefined') return;
    this.unlockListenersBound = true;
    window.addEventListener('pointerdown', this.handleFirstUserGesture, { capture: true, passive: true });
    window.addEventListener('touchstart', this.handleFirstUserGesture, { capture: true, passive: true });
    window.addEventListener('keydown', this.handleFirstUserGesture, { capture: true, passive: true });
  }

  private unbindFirstGestureUnlock() {
    if (!this.unlockListenersBound || typeof window === 'undefined') return;
    this.unlockListenersBound = false;
    window.removeEventListener('pointerdown', this.handleFirstUserGesture, { capture: true });
    window.removeEventListener('touchstart', this.handleFirstUserGesture, { capture: true });
    window.removeEventListener('keydown', this.handleFirstUserGesture, { capture: true });
  }

  private clearYtPlaybackCheck() {
    if (this.ytPlaybackCheckTimer !== null) {
      window.clearTimeout(this.ytPlaybackCheckTimer);
      this.ytPlaybackCheckTimer = null;
    }
  }

  private scheduleYtAutoplayVerification() {
    this.clearYtPlaybackCheck();
    this.ytPlaybackCheckTimer = window.setTimeout(() => {
      this.ytPlaybackCheckTimer = null;
      if (this.userPaused || !this.ytPlayer || !this.ytReady) return;

      const state = this.ytPlayer.getPlayerState?.();
      // 1 = PLAYING, 3 = BUFFERING
      if (state === 1 || state === 3) {
        this.isPlaying = true;
        this.autoplayBlocked = false;
        this.unbindFirstGestureUnlock();
        this.notifyListeners();
      } else {
        // Browser blocked automatic unmuted playback — keep ready for instant first-tap unlock
        this.isPlaying = false;
        this.autoplayBlocked = true;
        this.bindFirstGestureUnlock();
        this.notifyListeners();
      }
    }, 1100);
  }

  private destroyYouTubePlayer() {
    this.clearYtPlaybackCheck();
    this.ytPendingPlay = false;
    this.ytReady = false;
    this.ytInitializing = false;
    if (this.ytPlayer) {
      try {
        this.ytPlayer.destroy();
      } catch {
        // Ignore teardown errors
      }
      this.ytPlayer = null;
    }
    if (this.ytContainer && this.ytContainer.parentNode) {
      this.ytContainer.parentNode.removeChild(this.ytContainer);
    }
    this.ytContainer = null;
  }

  private ensureYouTubeScript(onLoaded: () => void) {
    if (window.YT && typeof window.YT.Player === 'function') {
      onLoaded();
      return;
    }

    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevCallback === 'function') {
        try {
          prevCallback();
        } catch {
          // Ignore prior handler errors
        }
      }
      onLoaded();
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existingScript) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => {
        this.ytFailed = true;
        this.ytInitializing = false;
        if (this.ytPendingPlay && !this.userPaused) {
          this.ytPendingPlay = false;
          void this.startProceduralFallback();
        }
      };
      document.head.appendChild(tag);
    }
  }

  private initYouTubePlayer(videoId: string) {
    if (this.ytInitializing || this.ytPlayer) return;
    this.ytInitializing = true;

    const mountPlayer = () => {
      if (!window.YT || typeof window.YT.Player !== 'function') return;
      if (this.youtubeVideoId !== videoId) return;

      const host = document.createElement('div');
      host.setAttribute('aria-hidden', 'true');
      host.style.position = 'fixed';
      host.style.bottom = '0';
      host.style.right = '0';
      host.style.width = '1px';
      host.style.height = '1px';
      host.style.opacity = '0.001';
      host.style.pointerEvents = 'none';
      host.style.overflow = 'hidden';
      host.style.zIndex = '-1';

      const mountTarget = document.createElement('div');
      host.appendChild(mountTarget);
      document.body.appendChild(host);
      this.ytContainer = host;

      try {
        this.ytPlayer = new window.YT.Player(mountTarget, {
          height: '1',
          width: '1',
          videoId,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            modestbranding: 1,
            playsinline: 1,
            playlist: videoId,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              this.ytReady = true;
              this.ytInitializing = false;
              const iframe = host.querySelector('iframe');
              if (iframe) {
                iframe.setAttribute('allow', 'autoplay; encrypted-media');
                iframe.setAttribute('tabindex', '-1');
                iframe.setAttribute('title', 'Wedding background music');
              }
              event.target.setVolume(65);
              if (!this.userPaused && (this.ytPendingPlay || !this.isPlaying)) {
                this.ytPendingPlay = false;
                try {
                  event.target.unMute();
                  event.target.playVideo();
                  this.scheduleYtAutoplayVerification();
                } catch {
                  this.autoplayBlocked = true;
                  this.bindFirstGestureUnlock();
                  this.notifyListeners();
                }
              }
            },
            onStateChange: (event) => {
              if (event.data === 1) {
                // PLAYING
                this.clearYtPlaybackCheck();
                this.isPlaying = true;
                this.autoplayBlocked = false;
                this.unbindFirstGestureUnlock();
                this.notifyListeners();
              } else if (event.data === 0 && !this.userPaused) {
                // ENDED — seamless continuous loop from the beginning
                try {
                  event.target.seekTo(0, true);
                  event.target.playVideo();
                } catch {
                  // Ignore loop seek errors
                }
              } else if (event.data === 2 && this.userPaused) {
                // PAUSED intentionally by user
                this.isPlaying = false;
                this.notifyListeners();
              }
            },
            onError: () => {
              this.clearYtPlaybackCheck();
              this.ytFailed = true;
              this.ytInitializing = false;
              if (!this.userPaused) {
                void this.startProceduralFallback();
              }
            },
          },
        });
      } catch {
        this.ytFailed = true;
        this.ytInitializing = false;
      }
    };

    this.ensureYouTubeScript(mountPlayer);
  }

  public async start(fromUserGesture = true): Promise<boolean> {
    this.userPaused = false;

    // If already actively playing, never restart the song!
    if (this.isPlaying && !this.autoplayBlocked) return true;

    // 1. YouTube track playback
    if (this.youtubeVideoId && !this.ytFailed) {
      if (this.ytReady && this.ytPlayer) {
        try {
          this.ytPlayer.unMute();
          this.ytPlayer.setVolume(65);
          this.ytPlayer.playVideo();
          if (fromUserGesture) {
            this.isPlaying = true;
            this.autoplayBlocked = false;
            this.unbindFirstGestureUnlock();
            this.notifyListeners();
          } else {
            this.scheduleYtAutoplayVerification();
          }
          return true;
        } catch {
          this.isPlaying = false;
          this.autoplayBlocked = true;
          this.notifyListeners();
        }
      } else {
        this.ytPendingPlay = true;
        if (fromUserGesture) {
          this.isPlaying = true;
          this.autoplayBlocked = false;
          this.notifyListeners();
        }
        if (!this.ytInitializing && !this.ytPlayer) {
          this.initYouTubePlayer(this.youtubeVideoId);
        }
        return true;
      }
    }

    // 2. Direct MP3/OGG audio URL playback
    if (this.customSrc && !this.youtubeVideoId) {
      try {
        if (!this.customAudio) {
          this.customAudio = new Audio(this.customSrc);
          this.customAudio.loop = true;
          this.customAudio.volume = 0.35;
        }
        await this.customAudio.play();
        this.isPlaying = true;
        this.autoplayBlocked = false;
        this.unbindFirstGestureUnlock();
        this.notifyListeners();
        return true;
      } catch {
        if (!fromUserGesture) {
          this.autoplayBlocked = true;
          this.bindFirstGestureUnlock();
          this.notifyListeners();
          return false;
        }
      }
    }

    // 3. Built-in spiritual Bansuri & temple bell ambient fallback
    return this.startProceduralFallback(fromUserGesture);
  }

  private async startProceduralFallback(fromUserGesture = true): Promise<boolean> {
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }
      if (this.ctx.state === 'suspended') {
        if (!fromUserGesture) {
          this.autoplayBlocked = true;
          this.bindFirstGestureUnlock();
          this.notifyListeners();
        }
        return false;
      }

      const now = this.ctx.currentTime;
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.0001, now);
      this.masterGain.gain.exponentialRampToValueAtTime(0.22, now + 2.2);
      this.masterGain.connect(this.ctx.destination);

      this.startTanpuraDrone();
      this.scheduleFlutePhrase();
      this.scheduleTempleBell();
      this.isPlaying = true;
      this.autoplayBlocked = false;
      this.unbindFirstGestureUnlock();
      this.notifyListeners();
      return true;
    } catch {
      return false;
    }
  }

  public stop(): void {
    this.userPaused = true;
    this.ytPendingPlay = false;
    this.autoplayBlocked = false;
    this.clearYtPlaybackCheck();
    this.unbindFirstGestureUnlock();

    const wasPlaying = this.isPlaying;
    this.isPlaying = false;

    if (this.ytPlayer && this.ytReady) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // Ignore pause errors
      }
    }

    if (this.customAudio) {
      this.customAudio.pause();
    }

    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    if (this.bellTimer !== null) {
      window.clearTimeout(this.bellTimer);
      this.bellTimer = null;
    }

    if (this.ctx && this.masterGain && wasPlaying) {
      const now = this.ctx.currentTime;
      try {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(Math.max(this.masterGain.gain.value, 0.0001), now);
        this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
      } catch {
        // Ignore ramp edge cases
      }

      const oscsToStop = [...this.droneOscs];
      this.droneOscs = [];
      window.setTimeout(() => {
        oscsToStop.forEach((osc) => {
          try {
            osc.stop();
            osc.disconnect();
          } catch {
            // Already stopped
          }
        });
      }, 650);
    }

    this.notifyListeners();
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying && !this.autoplayBlocked) {
      this.stop();
      return false;
    }
    return this.start(true);
  }

  private startTanpuraDrone() {
    if (!this.ctx || !this.masterGain) return;

    const droneFilter = this.ctx.createBiquadFilter();
    droneFilter.type = 'lowpass';
    droneFilter.frequency.value = 540;
    droneFilter.Q.value = 1.2;

    const droneGain = this.ctx.createGain();
    droneGain.gain.value = 0.24;
    droneFilter.connect(droneGain);
    droneGain.connect(this.masterGain);

    const droneNotes: Array<{ freq: number; type: OscillatorType; gain: number }> = [
      { freq: 73.42, type: 'sine', gain: 0.45 },
      { freq: 110.0, type: 'triangle', gain: 0.16 },
      { freq: 146.83, type: 'sine', gain: 0.28 },
      { freq: 147.25, type: 'sine', gain: 0.14 },
    ];

    droneNotes.forEach(({ freq, type, gain }) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      g.gain.value = gain;
      osc.connect(g);
      g.connect(droneFilter);
      osc.start();
      this.droneOscs.push(osc);
    });
  }

  private playFluteNote(freq: number, startTime: number, duration: number) {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;

    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const vibrato = this.ctx.createOscillator();
    const vibratoGain = this.ctx.createGain();
    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, startTime);

    vibrato.frequency.value = 4.6;
    vibratoGain.gain.value = freq * 0.008;
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc.frequency);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1450, startTime);

    const harmonicGain = this.ctx.createGain();
    harmonicGain.gain.value = 0.08;

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.exponentialRampToValueAtTime(0.24, startTime + Math.min(0.45, duration * 0.35));
    noteGain.gain.setValueAtTime(0.22, startTime + duration * 0.7);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(this.masterGain);

    osc.start(startTime);
    harmonic.start(startTime);
    vibrato.start(startTime);

    osc.stop(startTime + duration + 0.05);
    harmonic.stop(startTime + duration + 0.05);
    vibrato.stop(startTime + duration + 0.05);
  }

  private scheduleFlutePhrase() {
    if (!this.ctx || !this.isPlaying) return;

    const phrase = this.phrases[this.phraseIndex % this.phrases.length];
    this.phraseIndex += 1;

    let offset = 0.4;
    const now = this.ctx.currentTime;

    phrase.forEach((scaleIdx, i) => {
      const freq = this.fluteScale[scaleIdx];
      const dur = i === phrase.length - 1 ? 2.4 : 1.15 + (i % 2) * 0.35;
      this.playFluteNote(freq, now + offset, dur);
      offset += dur * 0.88;
    });

    const nextWaitMs = Math.round((offset + 2.4) * 1000);
    this.melodyTimer = window.setTimeout(() => {
      if (this.isPlaying) {
        this.scheduleFlutePhrase();
      }
    }, nextWaitMs);
  }

  private playTempleBell() {
    if (!this.ctx || !this.masterGain || !this.isPlaying) return;
    const now = this.ctx.currentTime;

    const partials = [
      { freq: 1174.66, amp: 0.055, decay: 3.4 },
      { freq: 2349.32, amp: 0.025, decay: 2.2 },
      { freq: 3135.96, amp: 0.012, decay: 1.5 },
    ];

    partials.forEach(({ freq, amp, decay }) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(amp, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + decay);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + decay + 0.05);
    });
  }

  /**
   * Plays a subtle, auspicious celebratory temple-chime arpeggio ONLY when background audio is enabled.
   */
  public playCelebrationChime(): void {
    if (!this.isPlaying) return;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;

      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }

      const now = this.ctx.currentTime;
      const output = this.masterGain ?? this.ctx.destination;
      const chimeNotes = [
        { freq: 587.33, delay: 0.0, amp: 0.14, decay: 1.8 },
        { freq: 739.99, delay: 0.11, amp: 0.13, decay: 1.9 },
        { freq: 880.0, delay: 0.22, amp: 0.14, decay: 2.1 },
        { freq: 1174.66, delay: 0.34, amp: 0.16, decay: 2.6 },
        { freq: 1479.98, delay: 0.48, amp: 0.09, decay: 2.4 },
      ];

      chimeNotes.forEach(({ freq, delay, amp, decay }) => {
        if (!this.ctx) return;
        const start = now + delay;
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        const overtoneGain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);

        overtone.type = 'triangle';
        overtone.frequency.setValueAtTime(freq * 2, start);
        overtoneGain.gain.value = 0.22;

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(amp, start + 0.018);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + decay);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(output);

        osc.start(start);
        overtone.start(start);
        osc.stop(start + decay + 0.05);
        overtone.stop(start + decay + 0.05);
      });
    } catch {
      // Silently ignore audio errors
    }
  }

  private scheduleTempleBell() {
    if (!this.isPlaying) return;
    const delay = 5200 + Math.random() * 4800;
    this.bellTimer = window.setTimeout(() => {
      if (!this.isPlaying) return;
      this.playTempleBell();
      this.scheduleTempleBell();
    }, delay);
  }
}

export const divineAmbientAudio = new DivineAmbientAudio();

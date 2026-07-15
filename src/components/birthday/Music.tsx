import { useEffect, useRef, useState } from "react";
import { Music2, Pause } from "lucide-react";

const MUSIC_URL = "https://cdn.pixabay.com/download/audio/2022/10/25/audio_946bc4d2b3.mp3?filename=romantic-piano-125252.mp3";

let sharedAudio: HTMLAudioElement | null = null;

export function playMusic() {
  if (!sharedAudio) {
    sharedAudio = new Audio(MUSIC_URL);
    sharedAudio.loop = true;
    sharedAudio.volume = 0.45;
  }
  void sharedAudio.play().catch(() => {});
  window.dispatchEvent(new Event("music:changed"));
}

export function playClick() {
  try {
    const ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.frequency.value = 880;
    o.type = "sine";
    g.gain.value = 0.05;
    o.connect(g);
    g.connect(ctx.destination);
    o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.15);
    o.stop(ctx.currentTime + 0.16);
  } catch {}
}

export function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const ref = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    const sync = () => setPlaying(!!sharedAudio && !sharedAudio.paused);
    window.addEventListener("music:changed", sync);
    const id = setInterval(sync, 500);
    return () => {
      window.removeEventListener("music:changed", sync);
      clearInterval(id);
    };
  }, []);
  const toggle = () => {
    if (!sharedAudio) {
      playMusic();
    } else if (sharedAudio.paused) {
      void sharedAudio.play();
    } else {
      sharedAudio.pause();
    }
    window.dispatchEvent(new Event("music:changed"));
  };
  return (
    <button
      ref={ref as never}
      onClick={toggle}
      aria-label="Toggle music"
      className="glass fixed bottom-6 right-4 z-[65] flex h-12 w-12 items-center justify-center rounded-full text-[color:var(--rose)] transition-transform hover:scale-110 sm:bottom-6 sm:right-6 sm:h-14 sm:w-14"
      style={{ boxShadow: "var(--shadow-glow)" }}
    >
      {playing ? <Pause className="h-5 w-5 sm:h-6 sm:w-6" /> : <Music2 className="h-5 w-5 animate-heartbeat sm:h-6 sm:w-6" />}
    </button>
  );
}

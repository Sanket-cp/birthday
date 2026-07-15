import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { Heart, Gift, Sparkles, X, Lock } from "lucide-react";
import confetti from "canvas-confetti";
import { playClick, playMusic } from "./Music";

/* ---------------- HERO ---------------- */
export function Hero({ onOpen }: { onOpen: () => void }) {
  const line1 = "🎉 Happy Birthday, Pagli ❤️";
  const line2 = "Today is the birthday of the most beautiful person in my life.";
  const [t1, setT1] = useState("");
  const [t2, setT2] = useState("");
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      i++;
      setT1(line1.slice(0, i));
      if (i >= line1.length) {
        clearInterval(id);
        setTimeout(() => setPhase(1), 500);
      }
    }, 70);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (phase !== 1) return;
    let i = 0;
    const id = setInterval(() => {
      i++;
      setT2(line2.slice(0, i));
      if (i >= line2.length) {
        clearInterval(id);
        setTimeout(() => setPhase(2), 400);
      }
    }, 40);
    return () => clearInterval(id);
  }, [phase]);

  return (
    <section className="relative flex min-h-screen items-center justify-center px-4 text-center sm:px-6">
      <div className="relative z-10 w-full max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-4 font-[family-name:var(--font-script)] text-xl text-love sm:text-2xl"
        >
          for you, my darling
        </motion.p>
        <h1 className="text-3xl leading-tight text-love typewriter-caret sm:text-5xl md:text-7xl">
          {t1 || "\u00A0"}
        </h1>
        <p className="mt-6 min-h-[3rem] font-[family-name:var(--font-display)] text-base italic text-[color:var(--foreground)]/80 sm:text-lg md:text-2xl">
          {t2}
        </p>
        {phase >= 2 && (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-3 font-[family-name:var(--font-script)] text-lg text-love sm:text-xl md:text-2xl"
          >
            You make every day brighter just by being in it. ✨
          </motion.p>
        )}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.button
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                playMusic();
                playClick();
                confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 }, colors: ["#ff6b9d", "#f9c5d1", "#e0c3fc", "#ffd700"] });
                onOpen();
              }}
              className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-medium text-white glow-love animate-heartbeat sm:px-9 sm:py-4 sm:text-lg"
              style={{ background: "var(--gradient-love)" }}
            >
              <Gift className="h-5 w-5" /> Open Your Surprise 🎁
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

/* --------------- SECTION SHELL --------------- */
export function Section({ id, title, children, kicker }: { id?: string; title?: string; kicker?: string; children: React.ReactNode }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  return (
    <section id={id} ref={ref} className="relative z-10 px-4 py-16 sm:px-6 md:py-24 lg:py-32">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="mx-auto max-w-5xl"
      >
        {kicker && <p className="mb-3 text-center font-[family-name:var(--font-script)] text-lg text-love sm:text-xl">{kicker}</p>}
        {title && <h2 className="mb-8 text-center text-3xl text-love sm:text-4xl md:text-5xl">{title}</h2>}
        {children}
      </motion.div>
    </section>
  );
}

/* --------------- WISH --------------- */
export function Wish() {
  const paragraphs = [
    "From the moment you walked into my life, everything became softer, warmer, brighter. Thank you for being you.",
    "You make ordinary days feel like poetry. Every laugh with you is a memory I want to keep forever.",
    "On your birthday I wish you endless happiness, boundless success, glowing health and a life full of smiles.",
    "I promise to stand beside you through every season — through storms and sunshine, through quiet mornings and loud dreams.",
  ];
  return (
    <Section id="wish" kicker="a little letter" title="A Birthday Wish">
      <div className="glass mx-auto max-w-3xl rounded-3xl p-6 sm:p-8 md:p-12">
        {paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: i * 0.15, duration: 0.7 }}
            className="mb-5 font-[family-name:var(--font-display)] text-base leading-relaxed text-foreground/85 sm:text-lg md:text-xl"
          >
            {p}
          </motion.p>
        ))}
        <motion.p
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-6 text-center font-[family-name:var(--font-script)] text-2xl text-love sm:text-3xl md:text-4xl"
        >
          Happy Birthday, My Forever Favorite Person ❤️
        </motion.p>
      </div>
    </Section>
  );
}

/* --------------- MEMORIES --------------- */
const memoryPalette = [
  ["#ffb3c8", "#ff6b9d"],
  ["#e0c3fc", "#a78bfa"],
  ["#ffd6a5", "#ffb347"],
  ["#c3f0ca", "#7cd8a0"],
  ["#ffcad4", "#f78fb3"],
  ["#e6d9ff", "#b39cff"],
];

const memoryPhotos = [
  "/image 1.jpg",
  "/image 2.jpg",
  "/image 3.jpg",
  "/image 5.jpg",
  "/image4.jpg",
  "/image 6.jpg",
];

export function Memories() {
  const [open, setOpen] = useState<number | null>(null);
  const captions = ["My Darling 🤍", "So Beautiful 💕", "My Favorite 🌸", "Always Smiling 😊", "My World 💛", "Us, Always"];
  return (
    <Section id="memories" kicker="little frames" title="Our Memories">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
        {captions.map((c, i) => (
          <motion.button
            key={i}
            onClick={() => setOpen(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6 }}
            whileHover={{ y: -8, scale: 1.03 }}
            className="group relative aspect-[4/5] overflow-hidden rounded-3xl text-left glass"
            style={{ boxShadow: "var(--shadow-card)" }}
          >
            {memoryPhotos[i] ? (
              <img
                src={memoryPhotos[i]!}
                alt={c}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div
                className="absolute inset-0 transition-transform duration-700 group-hover:scale-110"
                style={{ background: `linear-gradient(135deg, ${memoryPalette[i][0]}, ${memoryPalette[i][1]})` }}
              />
            )}
            {/* overlay gradient for text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute inset-0 flex items-end p-5">
              <div>
                <p className="font-[family-name:var(--font-script)] text-2xl text-white drop-shadow">{c}</p>
                <p className="text-xs text-white/80">tap to remember</p>
              </div>
            </div>
            <Heart className="absolute right-4 top-4 h-6 w-6 text-white/90 drop-shadow" fill="currentColor" />
          </motion.button>
        ))}
      </div>
      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-6 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-sm overflow-hidden rounded-3xl"
              style={!memoryPhotos[open] ? { background: `linear-gradient(135deg, ${memoryPalette[open][0]}, ${memoryPalette[open][1]})`, aspectRatio: "4/5" } : {}}
            >
              <button onClick={() => setOpen(null)} className="absolute right-4 top-4 z-10 rounded-full bg-black/40 p-2 backdrop-blur">
                <X className="h-5 w-5 text-white" />
              </button>
              {memoryPhotos[open] ? (
                <>
                  <img
                    src={memoryPhotos[open]!}
                    alt={captions[open]}
                    className="w-full object-cover rounded-3xl"
                    style={{ maxHeight: "80vh" }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 rounded-b-3xl bg-gradient-to-t from-black/70 to-transparent p-6 text-center">
                    <Heart className="mx-auto mb-2 h-8 w-8 text-white animate-heartbeat" fill="currentColor" />
                    <p className="font-[family-name:var(--font-script)] text-3xl text-white drop-shadow">{captions[open]}</p>
                  </div>
                </>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                  <div>
                    <Heart className="mx-auto mb-4 h-14 w-14 text-white animate-heartbeat" fill="currentColor" />
                    <p className="font-[family-name:var(--font-script)] text-4xl text-white">{captions[open]}</p>
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* --------------- WHY I LOVE YOU --------------- */
export function WhyILove() {
  const items = [
    { emoji: "😊", title: "Your Smile", desc: "It rearranges my whole day." },
    { emoji: "🌷", title: "Your Kindness", desc: "You love the world so gently." },
    { emoji: "🤗", title: "Your Caring Nature", desc: "You notice everything." },
    { emoji: "😤", title: "Your Cute Anger", desc: "Even your pout is adorable." },
    { emoji: "😂", title: "Your Laugh", desc: "My favorite sound." },
    { emoji: "👀", title: "Your Eyes", desc: "Whole galaxies in there." },
    { emoji: "💖", title: "Everything About You", desc: "Every piece, every part." },
  ];
  return (
    <Section id="why" kicker="a small list of infinite things" title="Why I Love You">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 sm:gap-5">
        {items.map((it, i) => (
          <motion.div
            key={it.title}
            initial={{ opacity: 0, y: 40, rotate: -3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ delay: i * 0.1, type: "spring", stiffness: 120 }}
            whileHover={{ y: -6 }}
            className="glass rounded-3xl p-5 text-center sm:p-6"
          >
            <div className="mb-3 text-4xl sm:text-5xl">{it.emoji}</div>
            <h3 className="text-xl text-love sm:text-2xl">{it.title}</h3>
            <p className="mt-2 text-sm text-foreground/70">{it.desc}</p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}

/* --------------- OUR LOVE JOURNEY --------------- */
function AnimatedNumber({ value, active, live = false }: { value: number; active: boolean; live?: boolean }) {
  const [display, setDisplay] = useState(0);
  const didAnimate = useRef(false);

  // Initial count-up animation when section comes into view
  useEffect(() => {
    if (!active || didAnimate.current) return;
    didAnimate.current = true;
    const duration = 1400;
    const start = performance.now();
    const target = value;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.floor(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]); // eslint-disable-line react-hooks/exhaustive-deps

  // For live values (seconds, minutes etc) — just update directly after initial animation
  useEffect(() => {
    if (live && didAnimate.current) {
      setDisplay(value);
    }
  }, [value, live]);

  return <>{display.toLocaleString()}</>;
}

export function LoveCounter({ startDate }: { startDate: Date }) {
  const relationshipStartDate = startDate;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-120px" });

  const diff = Math.max(0, now - relationshipStartDate.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const totalDays = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const years = Math.floor(totalDays / 365.25);

  // timeline progress across the current year
  const yearMs = 365.25 * 86400 * 1000;
  const timelineProgress = ((diff % yearMs) / yearMs) * 100;

  const cells = [
    { icon: "❤️", label: "Years", val: years, live: false },
    { icon: "📅", label: "Total Days", val: totalDays, live: false },
    { icon: "🕒", label: "Hours", val: hours, live: true },
    { icon: "⏰", label: "Minutes", val: minutes, live: true },
    { icon: "⌛", label: "Seconds", val: seconds, live: true },
  ];

  return (
    <Section id="counter" kicker="our love journey" title="Our Love Journey">
      <p className="mb-8 text-center font-[family-name:var(--font-display)] text-base italic text-foreground/80 sm:mb-10 sm:text-xl md:text-2xl">
        "Every second with you has been the best part of my life."
      </p>

      <div ref={ref} className="relative">
        {/* floating hearts around counter */}
        <div className="pointer-events-none absolute inset-0 -z-0 overflow-hidden">
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 1, 0],
                y: [40, -60],
                x: [0, (i % 2 ? 1 : -1) * 20],
              }}
              transition={{ duration: 5 + (i % 4), repeat: Infinity, delay: i * 0.4, ease: "easeInOut" }}
              style={{ left: `${(i * 7 + 5) % 95}%`, bottom: 0 }}
            >
              {i % 3 === 0 ? "✨" : "💖"}
            </motion.div>
          ))}
        </div>

        <div className="relative grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-5">
          {cells.map((c, idx) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ type: "spring", stiffness: 120, damping: 14, delay: idx * 0.08 }}
              className={`glass relative rounded-3xl p-4 text-center glow-love sm:p-5 ${idx === 4 ? "col-span-2 md:col-span-1" : ""}`}
            >
              <div className="text-xl sm:text-2xl">{c.icon}</div>
              <div className="mt-1 text-2xl font-semibold text-love sm:text-3xl md:text-4xl">
                {inView ? (
                  <span className={idx === 4 ? "animate-heartbeat inline-block" : ""}>
                    <AnimatedNumber value={c.val} active={inView} live={c.live} />
                  </span>
                ) : (
                  <span>0</span>
                )}
              </div>
              <div className="mt-1 text-[10px] uppercase tracking-widest text-foreground/60 sm:text-xs">{c.label}</div>
            </motion.div>
          ))}
        </div>

        {/* glowing timeline */}
        <div className="mx-auto mt-10 max-w-3xl">
          <div className="flex items-center justify-between text-xs uppercase tracking-widest text-foreground/60">
            <span>Year {years}</span>
            <span>Year {years + 1}</span>
          </div>
          <div className="relative mt-2 h-3 overflow-hidden rounded-full bg-white/50 shadow-inner">
            <motion.div
              initial={{ width: 0 }}
              animate={inView ? { width: `${timelineProgress}%` } : { width: 0 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              className="h-full rounded-full glow-love"
              style={{ background: "var(--gradient-love)" }}
            />
            <motion.div
              className="absolute inset-y-0 -left-1/3 w-1/3"
              animate={{ x: ["0%", "400%"] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "linear" }}
              style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.7), transparent)" }}
            />
          </div>
        </div>

        <p className="mt-8 text-center font-[family-name:var(--font-display)] text-base italic text-foreground/80 sm:mt-10 sm:text-lg md:text-xl">
          {years} years of love, countless memories, endless smiles, and a lifetime still waiting for us. ❤️
        </p>
        <p className="mt-4 text-center font-[family-name:var(--font-script)] text-2xl text-love sm:text-3xl md:text-4xl">
          And this is only the beginning... ❤️
        </p>
      </div>
    </Section>
  );
}

/* --------------- FUNNY BUTTONS --------------- */
export function DoYouLoveMe() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [size, setSize] = useState(1);
  const [msg, setMsg] = useState("");
  const [done, setDone] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const runAway = () => {
    playClick();
    const messages = ["Wrong answer 😂", "Think Again 😏", "You can't escape love ❤️", "Really? 🥺", "Try again cutie 💕"];
    setMsg(messages[Math.floor(Math.random() * messages.length)]);
    // Limit movement on mobile so button stays on screen
    const maxX = containerRef.current ? Math.min(120, containerRef.current.offsetWidth * 0.3) : 120;
    const maxY = 80;
    setPos({ x: (Math.random() - 0.5) * maxX * 2, y: (Math.random() - 0.5) * maxY * 2 });
    setSize((s) => Math.max(0.6, s - 0.08));
  };
  const yes = () => {
    playClick();
    setDone(true);
    confetti({ particleCount: 200, spread: 120, origin: { y: 0.6 }, colors: ["#ff6b9d", "#ffd700", "#e0c3fc"] });
    confetti({ particleCount: 100, spread: 160, scalar: 1.4, shapes: ["circle"], origin: { y: 0.6 } });
  };
  return (
    <Section id="love-me" kicker="the only correct answer" title="Do You Love Me?">
      {!done ? (
        <div ref={containerRef} className="relative flex min-h-[280px] flex-col items-center justify-center gap-6 overflow-hidden">
          <p className="min-h-[1.5rem] text-center text-base text-love sm:text-lg">{msg}</p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <button
              onClick={yes}
              className="rounded-full px-6 py-3 text-base font-medium text-white glow-love animate-heartbeat sm:px-8 sm:py-4 sm:text-lg"
              style={{ background: "var(--gradient-love)" }}
            >
              YES ❤️
            </button>
            <button
              onMouseEnter={runAway}
              onClick={runAway}
              style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${size})` }}
              className="rounded-full border border-border bg-white/70 px-6 py-3 text-base font-medium text-foreground transition-transform duration-300 sm:px-8 sm:py-4 sm:text-lg"
            >
              NO 🙈
            </button>
          </div>
        </div>
      ) : (
        <motion.p
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring" }}
          className="text-center font-[family-name:var(--font-script)] text-4xl text-love sm:text-5xl"
        >
          I knew it ❤️
        </motion.p>
      )}
    </Section>
  );
}

/* --------------- QUIZ --------------- */
export function Quiz() {
  const [picked, setPicked] = useState<number | null>(null);
  const options = ["You ❤️", "You ❤️", "You ❤️", "Obviously You ❤️"];
  const pick = (i: number) => {
    setPicked(i);
    playClick();
    confetti({ particleCount: 80, spread: 100, origin: { y: 0.7 }, colors: ["#ff6b9d", "#ffd6e4"] });
  };
  return (
    <Section id="quiz" kicker="the easiest quiz" title="What's My Favorite Person?">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {options.map((o, i) => (
          <button
            key={i}
            onClick={() => pick(i)}
            className={`glass rounded-2xl px-6 py-5 text-lg transition ${picked === i ? "ring-2 ring-[color:var(--rose)]" : ""}`}
          >
            {o}
          </button>
        ))}
      </div>
      {picked !== null && (
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 text-center text-2xl text-love">
          Correct 💖 (all answers were you)
        </motion.p>
      )}
    </Section>
  );
}

/* --------------- LOVE METER --------------- */
export function LoveMeter() {
  const stops = ["0%", "20%", "50%", "80%", "100%", "1000%", "∞ ❤️"];
  const [i, setI] = useState(-1);
  const start = () => {
    setI(0);
    stops.forEach((_, idx) => setTimeout(() => setI(idx), idx * 700));
  };
  const current = i >= 0 ? stops[Math.min(i, stops.length - 1)] : "—";
  const width = i < 0 ? 0 : Math.min(100, (i / (stops.length - 2)) * 100);
  return (
    <Section id="meter" kicker="scientifically accurate" title="Measure Our Love">
      <div className="mx-auto max-w-2xl glass rounded-3xl p-6 text-center sm:p-8">
        <div className="mb-6 h-5 overflow-hidden rounded-full bg-white/50 sm:h-6">
          <motion.div
            animate={{ width: `${width}%` }}
            transition={{ type: "spring", stiffness: 60 }}
            className="h-full"
            style={{ background: "var(--gradient-love)" }}
          />
        </div>
        <div className="text-4xl font-semibold text-love sm:text-5xl">{current}</div>
        {i >= stops.length - 1 && <p className="mt-4 text-base italic text-foreground/80 sm:text-lg">Our love cannot be measured.</p>}
        <button
          onClick={start}
          className="mt-6 rounded-full px-6 py-3 text-sm text-white glow-love sm:text-base"
          style={{ background: "var(--gradient-love)" }}
        >
          Measure Our Love
        </button>
      </div>
    </Section>
  );
}

/* --------------- GIFT BOX --------------- */
export function VirtualGift() {
  const [open, setOpen] = useState(false);
  const items = ["💐", "🍫", "💍", "💌", "🧸"];
  return (
    <Section id="gift" kicker="a little something" title="Your Virtual Gift">
      <div className="flex flex-col items-center">
        {!open ? (
          <motion.button
            whileHover={{ scale: 1.05, rotate: -3 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setOpen(true);
              playClick();
              confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
            }}
            className="text-9xl drop-shadow-2xl animate-heartbeat"
            aria-label="Open gift"
          >
            🎁
          </motion.button>
        ) : (
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
            {items.map((emo, i) => (
              <motion.div
                key={emo}
                initial={{ opacity: 0, y: 60, scale: 0.3, rotate: -30 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                transition={{ delay: i * 0.2, type: "spring", stiffness: 150 }}
                className="glass flex h-20 w-20 items-center justify-center rounded-3xl text-5xl sm:h-28 sm:w-28 sm:text-6xl"
              >
                {emo}
              </motion.div>
            ))}
          </div>
        )}
        <p className="mt-6 text-center font-[family-name:var(--font-script)] text-xl text-love sm:mt-8 sm:text-2xl">Everything I have, wrapped in love.</p>
      </div>
    </Section>
  );
}

/* --------------- REASONS COUNTER --------------- */
export function ReasonsCounter() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const stops = ["1 Reason...", "10 Reasons...", "100 Reasons...", "1000 Reasons...", "Infinite Reasons Why I Love You ❤️"];
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView) return;
    stops.forEach((_, idx) => setTimeout(() => setI(idx), idx * 900));
  }, [inView]);
  return (
    <section ref={ref} className="relative z-10 px-4 py-16 text-center sm:px-6 md:py-24">
      <AnimatePresence mode="wait">
        <motion.h2
          key={i}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.9 }}
          transition={{ duration: 0.5 }}
          className="text-3xl text-love sm:text-4xl md:text-6xl"
        >
          {stops[i]}
        </motion.h2>
      </AnimatePresence>
    </section>
  );
}

/* --------------- SECRET MESSAGE --------------- */
export function SecretMessage({ password }: { password: string }) {
  const [val, setVal] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [shake, setShake] = useState(false);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const input = val.trim().toLowerCase().replace(/\s+/g, "");
    const pass = password.toLowerCase().replace(/\s+/g, "");
    if (input === pass) {
      setUnlocked(true);
      confetti({ particleCount: 150, spread: 120, origin: { y: 0.6 }, colors: ["#ff6b9d", "#ffd700"] });
    } else {
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };
  return (
    <Section id="secret" kicker="just for you" title="A Secret Message">
      <div className="mx-auto max-w-lg glass rounded-3xl p-6 sm:p-8">
        {!unlocked ? (
          <form onSubmit={submit} className="text-center">
            <Lock className="mx-auto mb-4 h-10 w-10 text-love" />
            <p className="mb-4 text-sm text-foreground/80 sm:text-base">Hint: <span className="italic">what does he call you? 💕</span></p>
            <motion.input
              animate={shake ? { x: [-10, 10, -8, 8, 0] } : {}}
              transition={{ duration: 0.4 }}
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder="Enter the secret word..."
              className="w-full rounded-full border border-border bg-white/70 px-5 py-3 text-center text-sm outline-none focus:ring-2 focus:ring-[color:var(--rose)] sm:text-base"
            />
            <button
              type="submit"
              className="mt-4 rounded-full px-6 py-3 text-sm text-white glow-love sm:text-base"
              style={{ background: "var(--gradient-love)" }}
            >
              Unlock
            </button>
          </form>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-[family-name:var(--font-display)] text-base leading-relaxed sm:text-lg">
            <p className="mb-4 italic">My love,</p>
            <p className="mb-4">
              If I had a thousand lifetimes, I would spend every single one of them finding you again. You are my calm and my adventure, my safe place and my whole sky.
            </p>
            <p className="mb-4">I love the little things — the way you scrunch your nose, your midnight laughs, your soft "hmm" when you're thinking.</p>
            <p className="font-[family-name:var(--font-script)] text-2xl text-love sm:text-3xl">Yours, always. ❤️</p>
          </motion.div>
        )}
      </div>
    </Section>
  );
}

/* --------------- FIREWORKS --------------- */
export function Fireworks() {
  const launch = () => {
    playClick();
    const duration = 3500;
    const end = Date.now() + duration;
    (function frame() {
      confetti({ particleCount: 5, angle: 60, spread: 55, origin: { x: 0 }, colors: ["#ff6b9d", "#ffd700", "#e0c3fc"] });
      confetti({ particleCount: 5, angle: 120, spread: 55, origin: { x: 1 }, colors: ["#ff6b9d", "#ffd700", "#e0c3fc"] });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
    // heart rain
    for (let i = 0; i < 30; i++) {
      setTimeout(() => {
        confetti({
          particleCount: 3,
          startVelocity: 25,
          spread: 360,
          ticks: 200,
          origin: { x: Math.random(), y: Math.random() * 0.3 },
          shapes: ["circle"],
          colors: ["#ff6b9d", "#ffb3c8"],
        });
      }, i * 100);
    }
  };
  return (
    <Section id="fireworks" kicker="a little celebration" title="Let's Celebrate">
      <div className="text-center">
        <button
          onClick={launch}
          className="rounded-full px-8 py-4 text-base font-medium text-white glow-love animate-heartbeat sm:px-10 sm:py-5 sm:text-xl"
          style={{ background: "var(--gradient-love)" }}
        >
          <Sparkles className="mr-2 inline h-5 w-5" /> Celebrate 🎆
        </button>
      </div>
    </Section>
  );
}

/* --------------- FINAL SURPRISE --------------- */
export function FinalSurprise() {
  const [hugged, setHugged] = useState(false);
  const hug = () => {
    setHugged(true);
    playClick();
    const end = Date.now() + 4000;
    (function frame() {
      confetti({
        particleCount: 6,
        startVelocity: 30,
        spread: 360,
        origin: { x: Math.random(), y: Math.random() },
        shapes: ["circle"],
        colors: ["#ff6b9d", "#ffd700", "#e0c3fc", "#ffb3c8"],
      });
      if (Date.now() < end) requestAnimationFrame(frame);
    })();
  };
  return (
    <Section id="final" title="One Last Thing">
      <div className="text-center">
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 1.4, repeat: Infinity }}
          className="mx-auto mb-8 flex h-28 w-28 items-center justify-center sm:h-40 sm:w-40"
        >
          <Heart className="h-28 w-28 text-[color:var(--rose)] sm:h-40 sm:w-40" fill="currentColor" style={{ filter: "drop-shadow(0 0 40px #ff6b9d)" }} />
        </motion.div>
        <div className="mx-auto max-w-2xl space-y-3 font-[family-name:var(--font-display)] text-lg italic sm:text-xl md:text-2xl">
          <p>No matter how many birthdays come,</p>
          <p>I'll always choose you,</p>
          <p>Again,</p>
          <p>Again,</p>
          <p>And Again.</p>
          <p className="pt-4 font-[family-name:var(--font-script)] text-3xl not-italic text-love sm:text-4xl">Happy Birthday My Love ❤️</p>
        </div>
        <button
          onClick={hug}
          className="mt-8 rounded-full px-6 py-3 text-base text-white glow-love animate-heartbeat sm:mt-10 sm:px-8 sm:py-4 sm:text-lg"
          style={{ background: "var(--gradient-love)" }}
        >
          One Last Hug 🤗
        </button>
        <AnimatePresence>
          {hugged && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none fixed inset-0 z-[75] overflow-hidden"
              style={{ background: "radial-gradient(circle, rgba(255,182,193,0.55), rgba(255,182,193,0) 70%)" }}
            >
              {Array.from({ length: 50 }).map((_, i) => (
                <Heart
                  key={i}
                  className="absolute animate-float-up text-[color:var(--rose)]"
                  fill="currentColor"
                  style={{
                    left: `${Math.random() * 100}%`,
                    width: 16 + Math.random() * 30,
                    height: 16 + Math.random() * 30,
                    animationDuration: `${5 + Math.random() * 8}s`,
                    animationDelay: `${Math.random() * 2}s`,
                    ["--drift" as never]: `${(Math.random() - 0.5) * 200}px`,
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}

/* --------------- SURPRISE POPUP --------------- */
export function SurprisePopup() {
  const [show, setShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    const id = setTimeout(() => setShow(true), 30000);
    return () => clearTimeout(id);
  }, []);
  return (
    <AnimatePresence>
      {show && !dismissed && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/40 p-6 backdrop-blur"
        >
          <motion.div
            initial={{ scale: 0.5, rotate: -8 }}
            animate={{ scale: 1, rotate: 0 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", stiffness: 150 }}
            className="glass relative w-full max-w-sm rounded-3xl p-8 text-center sm:max-w-md sm:p-10"
          >
            <button onClick={() => setDismissed(true)} className="absolute right-4 top-4 rounded-full bg-white/50 p-2">
              <X className="h-4 w-4" />
            </button>
            <Heart className="mx-auto mb-4 h-14 w-14 text-[color:var(--rose)] animate-heartbeat" fill="currentColor" />
            <p className="font-[family-name:var(--font-script)] text-3xl text-love">I Love You More Than Yesterday ❤️</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* --------------- LOADING SCREEN --------------- */
export function Loader({ done }: { done: boolean }) {
  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[100] flex items-center justify-center"
          style={{ background: "var(--gradient-hero)" }}
        >
          <div className="text-center">
            <Heart className="mx-auto h-24 w-24 text-[color:var(--rose)] animate-heartbeat" fill="currentColor" style={{ filter: "drop-shadow(0 0 30px #ff6b9d)" }} />
            <p className="mt-6 font-[family-name:var(--font-script)] text-3xl text-love">loading with love...</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* --------------- EASTER EGG (click heart in corner) --------------- */
export function EasterEgg() {
  const [count, setCount] = useState(0);
  const [msg, setMsg] = useState("");
  const messages = useMemo(
    () => ["you found me 💕", "keep clicking...", "psst — you're beautiful", "one more...", "🎉 you unlocked infinite love"],
    [],
  );
  return (
    <button
      onClick={() => {
        const n = count + 1;
        setCount(n);
        setMsg(messages[Math.min(n - 1, messages.length - 1)]);
        if (n >= 5) confetti({ particleCount: 80, spread: 120, origin: { x: 0.05, y: 0.9 } });
      }}
      className="fixed bottom-4 left-4 z-[65] flex items-center gap-2 rounded-full glass px-3 py-2 text-xs text-love sm:bottom-6 sm:left-6"
    >
      <Heart className="h-4 w-4 animate-heartbeat" fill="currentColor" />
      {msg || "shh..."}
    </button>
  );
}

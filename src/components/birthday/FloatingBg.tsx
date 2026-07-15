import { useEffect, useState } from "react";
import { Heart, Star, Sparkles, Flower2 } from "lucide-react";

type Particle = { id: number; left: number; delay: number; duration: number; size: number; drift: number; kind: number };

export function FloatingBg({ density = 30 }: { density?: number }) {
  const [items, setItems] = useState<Particle[]>([]);
  useEffect(() => {
    setItems(
      Array.from({ length: density }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 15,
        duration: 12 + Math.random() * 18,
        size: 12 + Math.random() * 20,
        drift: (Math.random() - 0.5) * 200,
        kind: Math.floor(Math.random() * 4),
      })),
    );
  }, [density]);

  const icons = [Heart, Star, Sparkles, Flower2];
  const colors = ["text-[color:var(--rose)]", "text-[color:var(--gold)]", "text-[color:var(--lavender)]", "text-pink-300"];

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {items.map((p) => {
        const Icon = icons[p.kind];
        return (
          <Icon
            key={p.id}
            className={`absolute animate-float-up ${colors[p.kind]} opacity-70`}
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              ["--drift" as never]: `${p.drift}px`,
              filter: "drop-shadow(0 0 6px currentColor)",
            }}
            fill={p.kind === 0 ? "currentColor" : "none"}
          />
        );
      })}
    </div>
  );
}

export function RosePetals() {
  const [petals, setPetals] = useState<Particle[]>([]);
  useEffect(() => {
    setPetals(
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 10,
        duration: 10 + Math.random() * 14,
        size: 14 + Math.random() * 12,
        drift: 0,
        kind: 0,
      })),
    );
  }, []);
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {petals.map((p) => (
        <div
          key={p.id}
          className="absolute animate-fall"
          style={{
            left: `${p.left}%`,
            top: 0,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        >
          <svg viewBox="0 0 24 24" fill="url(#petalG)" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="petalG">
                <stop offset="0%" stopColor="#ffb3c8" />
                <stop offset="100%" stopColor="#ff6b9d" />
              </radialGradient>
            </defs>
            <path d="M12 2c3 4 6 6 6 10s-3 8-6 10c-3-2-6-6-6-10s3-6 6-10z" />
          </svg>
        </div>
      ))}
    </div>
  );
}

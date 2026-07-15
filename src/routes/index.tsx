import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { FloatingBg, RosePetals } from "@/components/birthday/FloatingBg";
import { CursorFx, ScrollProgress } from "@/components/birthday/CursorFx";
import { MusicToggle } from "@/components/birthday/Music";
import {
  Hero,
  Wish,
  Memories,
  WhyILove,
  LoveCounter,
  DoYouLoveMe,
  Quiz,
  LoveMeter,
  VirtualGift,
  ReasonsCounter,
  SecretMessage,
  Fireworks,
  FinalSurprise,
  SurprisePopup,
  Loader,
  EasterEgg,
} from "@/components/birthday/Sections";

export const Route = createFileRoute("/")({
  component: BirthdayPage,
});

function BirthdayPage() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 800);
    return () => clearTimeout(t);
  }, []);

  const scrollToNext = () => {
    const el = document.getElementById("wish");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  // 💕 Change this to your real anniversary. Defaults to exactly 6 years before today.
  const relationshipStartDate = (() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() - 6);
    return d;
  })();

  return (
    <div className="relative min-h-screen">
      <Loader done={loaded} />
      <ScrollProgress />
      <FloatingBg density={28} />
      <RosePetals />
      <CursorFx />
      <MusicToggle />
      <EasterEgg />
      <SurprisePopup />

      <main className="relative">
        <Hero onOpen={scrollToNext} />
        <Wish />
        <Memories />
        <WhyILove />
        <LoveCounter startDate={relationshipStartDate} />
        <DoYouLoveMe />
        <Quiz />
        <LoveMeter />
        <VirtualGift />
        <ReasonsCounter />
        <SecretMessage password="pagli" />
        <Fireworks />
        <FinalSurprise />

        <footer className="relative z-10 py-8 text-center text-sm text-foreground/70 sm:py-10">
          Made with infinite love ❤️
        </footer>
      </main>
    </div>
  );
}

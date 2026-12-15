import Image from "next/image";
import { colors } from "@/content/wrapped";

const bands = [
  { text: "2026 WRAPPED 2026 WRAPPED", color: colors.orange, reverse: false },
  { text: "TEAM MAGIC TEAM MAGIC", color: colors.blue, reverse: true },
  { text: "SIERRA LEONE SIERRA LEONE", color: colors.yellow, reverse: false },
];

export default function Intro() {
  return (
    <section className="scene justify-center" style={{ background: colors.navy, color: colors.white }}>
      <div aria-hidden="true" className="absolute -left-[60px] -right-[60px] top-[120px] flex -rotate-[9deg] flex-col gap-1.5">
        {bands.map((band) => (
          <div key={band.text} className="overflow-hidden">
            <div
              className={`marquee display text-[84px] ${band.reverse ? "reverse" : ""}`}
              style={{ color: "transparent", WebkitTextStroke: `2px ${band.color}` }}
            >
              <span>{band.text}&nbsp;</span>
              <span>{band.text}&nbsp;</span>
            </div>
          </div>
        ))}
      </div>
      <div className="relative mt-[260px]">
        <Image src="/dsti-logo.png" alt="DSTI logo" width={92} height={88} className="slam" style={{ animationDelay: ".2s" }} priority />
        <h1 className="m-0 mt-3.5">
          <span className="display stretch block text-[92px]" style={{ color: colors.green, animationDelay: ".35s" }}>
            DSTI
          </span>
          <span className="display stretch block text-[64px]" style={{ animationDelay: ".5s" }}>
            Wrapped
          </span>
        </h1>
        <p className="fade mt-4 text-[17px] font-semibold" style={{ animationDelay: "1.2s" }}>
          Our 2026, played back. Tap to start.
        </p>
      </div>
    </section>
  );
}

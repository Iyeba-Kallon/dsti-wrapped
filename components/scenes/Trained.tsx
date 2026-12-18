import RollNumber from "../RollNumber";
import { aiTrained, aiTrainees, certified, colors, fmt, girlsShare, hubs2026, trainedTotal } from "@/content/wrapped";

const dots = Math.round(trainedTotal / certified.perDot);
const girlDots = Math.round(certified.girls / certified.perDot);
const hubDots = Math.round(certified.total / certified.perDot);
const dotColor = (k: number) => (k < girlDots ? colors.green : k < hubDots ? colors.blue : colors.orange);
const topHub = Math.max(...hubs2026.map((h) => h.certified));

export default function Trained() {
  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white }}>
      <p className="fade m-0 text-xl font-bold text-[#D4D6E8]">We trained</p>
      <div className="flex flex-wrap items-end gap-x-3">
        <RollNumber value={fmt(trainedTotal)} delay={0.3} className="text-[84px]" style={{ color: colors.green, letterSpacing: "-0.03em" }} />
        <h2 className="display stretch m-0 pb-1.5 text-[36px]" style={{ animationDelay: ".5s" }}>
          people
        </h2>
      </div>
      <p className="fade m-0 mt-1 text-base font-semibold text-[#D4D6E8]" style={{ animationDelay: ".7s" }}>
        {fmt(certified.total)} certified at our {hubs2026.length} Digital Learning Hubs, plus {aiTrained} trained in everyday AI
      </p>

      <div className="mt-3 flex items-center gap-3">
        <div aria-hidden="true" className="grid flex-1 grid-cols-[repeat(18,minmax(0,1fr))] gap-[3px]">
          {Array.from({ length: dots }, (_, k) => (
            <div
              key={k}
              className="pop aspect-square rounded-full"
              style={{ background: dotColor(k), animationDelay: `${0.9 + k * 0.012}s` }}
            />
          ))}
        </div>
        <p className="slam m-0 text-center leading-none" style={{ color: colors.yellow, animationDelay: "2s" }}>
          <span className="display block text-[52px]">{girlsShare}%</span>
          <span className="display block text-xl">girls</span>
        </p>
      </div>
      <p className="fade m-0 mt-2 flex items-center gap-2 text-[13px] font-bold" style={{ animationDelay: "2s" }}>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors.green }} />
        Girls {fmt(certified.girls)}
        <span className="opacity-60">·</span>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors.blue }} />
        Boys {fmt(certified.boys)}
        <span className="opacity-60">·</span>
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors.orange }} />
        AI {aiTrained}
        <span className="ml-auto text-[11px] font-semibold opacity-70">1 dot = {certified.perDot}</span>
      </p>

      <ul className="m-0 mt-4 flex list-none flex-col gap-2 p-0">
        {hubs2026.map((h, k) => (
          <li key={h.name}>
            <div className="fade flex justify-between text-[13px] font-bold" style={{ animationDelay: `${2.4 + k * 0.15}s` }}>
              <span>{h.name}</span>
              <span className="display">{fmt(h.certified)}</span>
            </div>
            <div
              className="grow-right mt-1 h-1.5 rounded-full"
              style={{ width: `${(h.certified / topHub) * 100}%`, background: colors.orange, animationDelay: `${2.4 + k * 0.15}s` }}
            />
          </li>
        ))}
      </ul>

      <p className="fade m-0 mt-4 text-base font-bold" style={{ animationDelay: "3.2s" }}>
        {certified.why}
      </p>
      <p className="fade m-0 mt-2 text-sm font-semibold text-[#D4D6E8]" style={{ animationDelay: "3.4s" }}>
        AI training: {aiTrainees.map((t) => `${t.count} ${t.group}`).join(", ")}.
      </p>

      <div className="mt-auto border-t-2 border-white/20 pt-3">
        <p className="fade m-0 text-lg font-bold text-[#D4D6E8]" style={{ animationDelay: "3.5s" }}>
          added to our
        </p>
        <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
          <RollNumber value={certified.allTime} delay={3.6} className="text-[56px]" style={{ color: colors.yellow, letterSpacing: "-0.03em" }} />
          <span className="display stretch pb-1 text-2xl" style={{ animationDelay: "3.9s" }}>
            learners and counting
          </span>
        </div>
      </div>
    </section>
  );
}

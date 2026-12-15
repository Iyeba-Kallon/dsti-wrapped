import RollNumber from "../RollNumber";
import { colors, health } from "@/content/wrapped";

export default function Health() {
  return (
    <section className="scene" style={{ background: colors.orange, color: colors.navy }}>
      <h2 className="display m-0 text-[42px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".1s" }}>One platform.</span>
        </span>
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".25s", color: colors.white }}>Four</span>
        </span>
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".35s", color: colors.white }}>regulators.</span>
        </span>
      </h2>
      <div className="relative mt-6">
        <svg aria-hidden="true" className="absolute bottom-8 left-0 top-3" width="22" preserveAspectRatio="none" viewBox="0 0 22 300">
          <path className="draw" d="M11 8 V292" stroke={colors.navy} strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {health.regulators.map((r, k) => (
            <li key={r.code} className="fade relative flex items-start gap-3.5" style={{ animationDelay: `${0.8 + k * 0.35}s` }}>
              <span className="pop mt-1 h-[22px] w-[22px] flex-none rounded-full border-[3px]" style={{ background: colors.white, borderColor: colors.navy, animationDelay: `${0.8 + k * 0.35}s` }} />
              <div>
                <div className="display text-[26px] leading-none">{r.code}</div>
                {r.name && <p className="m-0 mt-1 text-sm font-semibold">{r.name}</p>}
                <p className="m-0 mt-0.5 text-sm font-extrabold" style={{ color: colors.white }}>
                  {r.detail}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="drop mt-auto rounded-[18px] px-5 py-4" style={{ background: colors.navy, color: colors.white, animationDelay: "2.4s", transform: "rotate(-1.5deg)" }}>
        <div className="flex items-end gap-3">
          <RollNumber value={health.prestrackFacilities} delay={2.7} className="text-[72px]" style={{ color: colors.green }} />
          <p className="m-0 pb-1 text-[15px] font-bold leading-snug">more health facilities on PReSTrack, tracking pregnancies</p>
        </div>
      </div>
    </section>
  );
}

import RollNumber from "../RollNumber";
import { colors, prestrack } from "@/content/wrapped";

const accents = [colors.green, colors.yellow, colors.orange, colors.blue];
const stickers = [colors.orange, colors.yellow, colors.blue, colors.green];

export default function Prestrack() {
  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white }}>
      <h2 className="display m-0 text-[46px]">
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".1s", color: colors.green }}>PReSTrack</span>
        </span>
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".25s" }}>went national.</span>
        </span>
      </h2>
      <p className="fade m-0 mt-3 text-base font-semibold text-[#D4D6E8]" style={{ animationDelay: ".6s" }}>
        {prestrack.rollout}
      </p>
      <div className="mt-5 grid grid-cols-2 gap-x-4 gap-y-5">
        {prestrack.stats.map((s, k) => (
          <div key={s.label} className="border-t-2 border-white/20 pt-2.5">
            <RollNumber value={s.value} delay={0.8 + k * 0.3} className="text-[48px]" style={{ color: accents[k], letterSpacing: "-0.03em" }} />
            <p className="fade m-0 mt-1.5 text-sm font-bold leading-snug" style={{ animationDelay: `${1 + k * 0.3}s` }}>
              {s.label}
            </p>
            {s.note && (
              <p className="fade m-0 mt-0.5 text-xs font-semibold leading-snug text-[#D4D6E8]" style={{ animationDelay: `${1.1 + k * 0.3}s` }}>
                {s.note}
              </p>
            )}
          </div>
        ))}
      </div>
      <p className="fade m-0 mt-6 text-sm font-semibold text-[#D4D6E8]" style={{ animationDelay: "2.3s" }}>
        {prestrack.pilot}
      </p>
      <ul className="m-0 mt-auto flex list-none flex-wrap gap-2 p-0">
        {prestrack.stakeholders.map((name, k) => (
          <li
            key={name}
            className="drop display rounded-[18px] px-4 py-2.5 text-lg"
            style={{ background: stickers[k % stickers.length], color: colors.navy, transform: `rotate(${k % 2 === 0 ? -3 : 3}deg)`, animationDelay: `${2.6 + k * 0.15}s` }}
          >
            {name}
          </li>
        ))}
      </ul>
    </section>
  );
}

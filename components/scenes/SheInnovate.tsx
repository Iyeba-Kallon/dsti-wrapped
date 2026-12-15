import RollNumber from "../RollNumber";
import { colors, sheInnovate } from "@/content/wrapped";

const funnel = "polygon(0 0, 100% 0, 91% 100%, 9% 100%)";

export default function SheInnovate() {
  const { stages, finale } = sheInnovate;

  return (
    <section className="scene" style={{ background: colors.green, color: colors.navy }}>
      <h2 className="display m-0 text-[52px]">
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".1s" }}>{sheInnovate.name}</span>
        </span>
      </h2>
      <p className="fade m-0 mt-3 text-base font-semibold" style={{ animationDelay: ".6s" }}>
        {sheInnovate.about}
      </p>
      <div className="mt-6 flex flex-col items-center gap-2">
        {stages.map((s, k) => (
          <div
            key={s.label}
            className="flip flex items-end justify-center gap-2.5 pb-3 pt-4"
            style={{ width: `${100 - k * 22}%`, clipPath: funnel, background: k === 0 ? colors.navy : colors.blue, color: k === 0 ? colors.white : colors.navy, animationDelay: `${0.9 + k * 0.5}s` }}
          >
            <RollNumber value={s.value} delay={1.1 + k * 0.5} className="text-[64px]" style={{ color: k === 0 ? colors.yellow : colors.navy }} />
            <span className="display pb-1.5 text-xl">{s.label}</span>
          </div>
        ))}
        <div
          className="flip display flex items-center justify-center py-4 text-xl"
          style={{ width: `${100 - stages.length * 22}%`, clipPath: funnel, background: colors.orange, animationDelay: `${0.9 + stages.length * 0.5}s` }}
        >
          {finale.top}
        </div>
      </div>
      <div
        className="drop mt-auto rounded-[18px] px-5 py-4"
        style={{ background: colors.navy, color: colors.white, transform: "rotate(-1.5deg)", animationDelay: `${1.4 + stages.length * 0.5}s` }}
      >
        <p className="m-0 text-xs font-extrabold uppercase tracking-[0.08em]">{finale.label}</p>
        <p className="display m-0 mt-1.5 text-[26px] leading-none" style={{ color: colors.yellow }}>
          {finale.date}
        </p>
        <p className="m-0 mt-1.5 text-[15px] font-bold">{finale.place}</p>
      </div>
    </section>
  );
}

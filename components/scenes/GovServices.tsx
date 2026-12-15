import { colors, govServices } from "@/content/wrapped";

export default function GovServices() {
  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white }}>
      <h2 className="display m-0 text-[40px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".1s" }}>Government services</span>
        </span>
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".25s", color: colors.yellow }}>by the numbers</span>
        </span>
      </h2>
      <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0">
        {govServices.map((g, k) => (
          <li key={g.name} className="slam rounded-[16px] px-4 py-3" style={{ background: g.bg, color: g.fg, animationDelay: `${0.7 + k * 0.45}s` }}>
            <p className="m-0 text-xs font-extrabold uppercase tracking-[0.08em]">{g.name}</p>
            <div className="mt-1 flex items-end gap-2.5">
              <span className="display text-[46px] leading-none">{g.value}</span>
              <span className="pb-1 text-[15px] font-bold leading-tight">{g.label}</span>
            </div>
            <p className="m-0 mt-1 text-[13px] font-semibold">{g.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

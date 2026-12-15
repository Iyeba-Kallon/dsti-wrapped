import { colors, inHouse } from "@/content/wrapped";

export default function InHouse() {
  return (
    <section className="scene" style={{ background: colors.yellow, color: colors.navy }}>
      <h2 className="display m-0 text-[46px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".1s" }}>Built by DSTI,</span>
        </span>
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".25s", color: "transparent", WebkitTextStroke: `2px ${colors.navy}` }}>
            ready for a home.
          </span>
        </span>
      </h2>
      <ul className="m-0 mt-5 flex list-none flex-col gap-2.5 p-0">
        {inHouse.map((p, k) => (
          <li
            key={p.name}
            className="drop rounded-[14px] px-3.5 py-2.5"
            style={{ background: p.bg, transform: `rotate(${p.rot}deg)`, boxShadow: `0 4px 0 ${colors.navy}`, animationDelay: `${0.6 + k * 0.3}s` }}
          >
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="display text-[20px] leading-none">{p.name}</span>
              {p.what && <span className="text-[13px] font-semibold">{p.what}</span>}
            </div>
            <span
              className="pop mt-1.5 inline-block rounded-full px-2.5 py-1 text-xs font-bold"
              style={{ background: colors.navy, color: colors.white, animationDelay: `${0.9 + k * 0.3}s` }}
            >
              {p.status}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { colors, proposals2027 } from "@/content/wrapped";

export default function Looking2027() {
  return (
    <section className="scene" style={{ background: colors.orange, color: colors.navy }}>
      <span
        className="drop display self-start rounded-full border-[3px] px-4 py-1.5 text-sm tracking-[0.08em]"
        style={{ borderColor: colors.navy, transform: "rotate(-4deg)", animationDelay: ".1s" }}
      >
        Proposed
      </span>
      <h2 className="display m-0 mt-4 text-[48px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".2s" }}>On the</span>
        </span>
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".3s" }}>drawing board</span>
        </span>
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".4s", color: colors.white }}>for 2027.</span>
        </span>
      </h2>
      <ul className="m-0 mt-6 grid list-none grid-cols-2 gap-3 p-0">
        {proposals2027.map((p, k) => (
          <li
            key={p.name}
            className="flip flex min-h-[104px] items-end rounded-[16px] p-3.5 text-base font-extrabold leading-tight"
            style={{ background: p.bg, color: p.fg, animationDelay: `${0.8 + k * 0.35}s` }}
          >
            {p.name}
          </li>
        ))}
      </ul>
    </section>
  );
}

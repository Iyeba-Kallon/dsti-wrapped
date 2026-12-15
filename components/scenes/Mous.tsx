import RollNumber from "../RollNumber";
import { colors, mous } from "@/content/wrapped";

export default function Mous() {
  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white }}>
      <p className="fade m-0 text-xl font-bold text-[#D4D6E8]">Pens out. We signed</p>
      <div className="flex items-end gap-3.5">
        <RollNumber value={String(mous.length)} className="text-[150px]" style={{ color: colors.yellow }} />
        <h2 className="display stretch m-0 pb-3.5 text-[44px]" style={{ animationDelay: ".4s" }}>
          new
          <br />
          MoUs
        </h2>
      </div>
      <ul className="relative m-0 mt-3.5 h-[440px] list-none p-0">
        {mous.map((m, k) => (
          <li
            key={m.name}
            className="drop absolute w-[268px] rounded-[14px] px-3.5 pb-3.5 pt-3"
            style={{
              left: k % 2 === 0 ? 0 : 78,
              top: k * 46,
              background: m.bg,
              color: colors.navy,
              transform: `rotate(${(k % 2 === 0 ? -1 : 1) * (2 + (k % 3))}deg)`,
              boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
              animationDelay: `${0.8 + k * 0.32}s`,
            }}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="display text-[21px] leading-none">{m.name}</span>
              <span className="display text-xs leading-none opacity-75">{m.month}</span>
            </div>
            <p className="m-0 mt-1 text-xs font-semibold">{m.what}</p>
            <div className="mt-[22px] flex items-end justify-between">
              <svg aria-hidden="true" width="120" height="26" viewBox="0 0 120 26" fill="none">
                <path
                  className="draw"
                  d="M2 18 C 12 2, 20 24, 30 12 S 48 4, 54 16 S 70 22, 78 8 S 96 6, 118 14"
                  stroke={colors.navy}
                  strokeWidth="2"
                  strokeLinecap="round"
                  style={{ animationDelay: `${1.15 + k * 0.32}s` }}
                />
              </svg>
              <span
                className="pop flex h-[54px] w-[54px] items-center justify-center rounded-full border-[3px] font-[family-name:var(--font-display)] text-[11px] font-black tracking-[0.06em]"
                style={{ borderColor: colors.orange, color: colors.orange, transform: "rotate(-14deg)", animationDelay: `${1.6 + k * 0.32}s` }}
              >
                SIGNED
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

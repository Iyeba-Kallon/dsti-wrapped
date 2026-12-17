import RollNumber from "../RollNumber";
import { colors, mous } from "@/content/wrapped";

export default function Mous() {
  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white }}>
      <p className="fade m-0 text-xl font-bold text-[#D4D6E8]">Pens out. We signed</p>
      <div className="flex items-end gap-3.5">
        <RollNumber value={String(mous.length)} className="text-[110px]" style={{ color: colors.yellow }} />
        <h2 className="display stretch m-0 pb-2 text-[40px]" style={{ animationDelay: ".4s" }}>
          new
          <br />
          MoUs
        </h2>
      </div>
      <ul className="m-0 mt-4 grid list-none grid-cols-2 gap-x-2.5 gap-y-2 p-0">
        {mous.map((m, k) => (
          <li
            key={m.name}
            className="drop relative rounded-[14px] px-3 pb-1.5 pt-2"
            style={{
              background: m.bg,
              color: colors.navy,
              transform: `rotate(${k % 2 === 0 ? -1.5 : 1.5}deg)`,
              boxShadow: "0 6px 16px rgba(0,0,0,0.35)",
              animationDelay: `${0.8 + k * 0.25}s`,
            }}
          >
            {m.month && <span className="display block text-[11px] leading-none opacity-75">{m.month}</span>}
            <span className="display mt-1 block text-[17px] leading-none">{m.name}</span>
            {m.what && <p className="m-0 mt-1 text-[11.5px] font-semibold leading-snug">{m.what}</p>}
            <svg aria-hidden="true" className="mt-1" width="72" height="12" viewBox="0 0 120 26" fill="none">
              <path
                className="draw"
                d="M2 18 C 12 2, 20 24, 30 12 S 48 4, 54 16 S 70 22, 78 8 S 96 6, 118 14"
                stroke={colors.navy}
                strokeWidth="2.5"
                strokeLinecap="round"
                style={{ animationDelay: `${1.1 + k * 0.25}s` }}
              />
            </svg>
            <span
              className="pop absolute -bottom-2 right-1 flex h-[38px] w-[38px] items-center justify-center rounded-full border-2 font-[family-name:var(--font-display)] text-[8px] font-black tracking-[0.04em]"
              style={{ borderColor: m.bg === colors.orange ? colors.navy : colors.orange, color: m.bg === colors.orange ? colors.navy : colors.orange, transform: "rotate(-14deg)", animationDelay: `${1.4 + k * 0.25}s` }}
            >
              SIGNED
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

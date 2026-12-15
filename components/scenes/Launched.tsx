import RollNumber from "../RollNumber";
import { colors, launches } from "@/content/wrapped";

export default function Launched() {
  return (
    <section className="scene" style={{ background: colors.blue, color: colors.navy }}>
      <p className="fade m-0 text-xl font-bold">In 2026 we launched</p>
      <div className="mt-1 flex items-end gap-3.5">
        <RollNumber value={String(launches.length)} className="text-[150px]" style={{ color: colors.white, WebkitTextStroke: `2px ${colors.navy}` }} />
        <h2 className="display stretch m-0 pb-3 text-[48px]" style={{ animationDelay: ".4s" }}>
          big
          <br />
          things
        </h2>
      </div>
      <ul className="m-0 mt-4 flex list-none flex-col items-start gap-2 p-0">
        {launches.map((l, k) => (
          <li
            key={l.name}
            className="drop flex items-center gap-2.5 rounded-[14px] px-3.5 py-[9px]"
            style={{
              background: l.bg,
              color: l.fg,
              transform: `rotate(${l.rot}deg)`,
              animationDelay: `${0.7 + k * 0.2}s`,
              boxShadow: `0 4px 0 ${colors.navy}`,
            }}
          >
            {l.month && <span className="display flex-none text-[13px] leading-none opacity-85">{l.month}</span>}
            <span className="text-[15px] font-extrabold leading-tight">
              {l.name}
              {l.note && <span className="block text-xs font-semibold opacity-80">{l.note}</span>}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

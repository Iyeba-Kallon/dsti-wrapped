import { colors, events } from "@/content/wrapped";

export default function Events() {
  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white }}>
      <h2 className="display m-0 text-[46px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".1s" }}>Where Team Magic</span>
        </span>
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".25s", color: colors.yellow }}>showed up.</span>
        </span>
      </h2>

      <ul className="m-0 mt-5 grid list-none grid-cols-2 gap-x-3 gap-y-4 p-0">
        {events.list.map((e, k) => (
          <li
            key={e.name}
            className="slam flex flex-col rounded-[14px] border-[3px] p-1"
            style={{ borderColor: e.ink, color: e.ink, transform: `rotate(${e.rot}deg)`, animationDelay: `${0.7 + k * 0.35}s` }}
          >
            <div className="flex flex-1 flex-col rounded-[9px] border border-dashed px-2.5 py-2" style={{ borderColor: e.ink }}>
              <span className="display text-[20px] leading-none">{e.place}</span>
              {e.month && <span className="display mt-0.5 text-xs leading-none opacity-80">{e.month} 2026</span>}
              <span className="mt-1.5 text-[12.5px] font-bold leading-snug text-white">{e.name}</span>
            </div>
          </li>
        ))}
      </ul>

      <p className="fade m-0 mt-auto border-t-2 border-white/20 pt-3 text-lg font-bold" style={{ animationDelay: "3s" }}>
        <span className="display block text-xs tracking-[0.12em] opacity-70">Why it matters</span>
        {events.why}
      </p>
    </section>
  );
}

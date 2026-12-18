import { activities, colors } from "@/content/wrapped";

export default function Activities() {
  return (
    <section className="scene" style={{ background: colors.green, color: colors.navy }}>
      <h2 className="display m-0 text-[52px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".1s" }}>Beyond</span>
        </span>
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".25s", color: colors.white, WebkitTextStroke: `2px ${colors.navy}` }}>
            the code.
          </span>
        </span>
      </h2>

      <ul className="m-0 mt-5 flex list-none flex-col items-start gap-2.5 p-0">
        {activities.list.map((a, k) => (
          <li
            key={a.partner}
            className="drop rounded-[14px] px-3.5 py-2"
            style={{
              background: a.bg,
              color: a.bg === colors.navy ? colors.white : colors.navy,
              transform: `rotate(${a.rot}deg)`,
              boxShadow: `0 4px 0 ${colors.navy}`,
              animationDelay: `${0.7 + k * 0.25}s`,
            }}
          >
            <span className="block text-[15px] font-extrabold leading-tight">{a.partner}</span>
            <span className="block text-[13px] font-semibold leading-snug opacity-85">{a.what}</span>
          </li>
        ))}
      </ul>

      <p className="fade m-0 mt-auto border-t-2 border-[#1F2041]/25 pt-3 text-lg font-bold" style={{ animationDelay: "2.8s" }}>
        <span className="display block text-xs tracking-[0.12em] opacity-70">Why it matters</span>
        {activities.why}
      </p>
    </section>
  );
}

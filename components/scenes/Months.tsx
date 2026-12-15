import { colors, months } from "@/content/wrapped";

const nodeColors = [colors.orange, colors.green, colors.blue, colors.yellow];

export default function Months() {
  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white }}>
      <p className="fade m-0 text-lg font-bold text-[#D4D6E8]">2026, month by month</p>
      <h2 className="display m-0 mt-1 text-[44px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".1s" }}>Twelve months,</span>
        </span>
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".22s", color: colors.green }}>one line.</span>
        </span>
      </h2>
      <div className="relative mt-4 flex-1">
        <svg aria-hidden="true" className="absolute left-[46px] top-0 h-full" width="12" preserveAspectRatio="none" viewBox="0 0 12 600">
          <path className="draw" d="M6 10 V590" stroke="rgba(255,255,255,0.35)" strokeWidth="2" fill="none" />
        </svg>
        <ol className="m-0 flex h-full list-none flex-col justify-between p-0">
          {months.map((m, k) => (
            <li key={m.month} className="fade relative flex items-start gap-2.5" style={{ animationDelay: `${0.5 + k * 0.25}s` }}>
              <span className="display w-[36px] flex-none pt-0.5 text-[15px] leading-none">{m.month}</span>
              <span className="pop mt-[3px] h-3 w-3 flex-none rounded-full" style={{ background: nodeColors[k % nodeColors.length], animationDelay: `${0.5 + k * 0.25}s` }} />
              <span className="text-[13.5px] font-semibold leading-[1.25] text-[#D4D6E8]">{m.text}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

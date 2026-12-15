import { colors, regulators } from "@/content/wrapped";

const headline = [
  { text: "One platform", delay: 0.1 },
  { text: "pattern.", delay: 0.2 },
  { text: "Four health", delay: 0.3, accent: true },
  { text: "regulators.", delay: 0.4, accent: true },
];

export default function Health() {
  return (
    <section className="scene" style={{ background: colors.orange, color: colors.navy }}>
      <h2 className="display m-0 text-[42px]">
        {headline.map((line) => (
          <span key={line.text} className="mask">
            <span className={`rise ${line.accent ? "stretch" : ""}`} style={{ animationDelay: `${line.delay}s`, ...(line.accent ? { color: colors.white } : {}) }}>
              {line.text}
            </span>
          </span>
        ))}
      </h2>
      <div className="relative mt-6">
        <svg aria-hidden="true" className="absolute bottom-8 left-0 top-3" width="22" preserveAspectRatio="none" viewBox="0 0 22 300">
          <path className="draw" d="M11 8 V292" stroke={colors.navy} strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
        <ul className="m-0 flex list-none flex-col gap-4 p-0">
          {regulators.map((r, k) => (
            <li key={r.code} className="fade relative flex items-start gap-3.5" style={{ animationDelay: `${0.8 + k * 0.4}s` }}>
              <span
                className="pop mt-0.5 h-[22px] w-[22px] flex-none rounded-full border-[3px]"
                style={{ background: r.status ? colors.white : colors.orange, borderColor: colors.navy, animationDelay: `${0.8 + k * 0.4}s` }}
              />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="display text-[24px] leading-none">{r.code}</span>
                  {r.status && (
                    <span className="rounded-full px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-[0.04em]" style={{ background: colors.navy, color: colors.white }}>
                      {r.status}
                    </span>
                  )}
                </div>
                {r.details.map((d) => (
                  <p key={d} className="m-0 mt-0.5 text-sm font-semibold">
                    {d}
                  </p>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

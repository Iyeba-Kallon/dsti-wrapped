import { colors } from "@/content/wrapped";

const lines = [
  { text: "2026", delay: 0.1 },
  { text: "was a", delay: 0.22 },
  { text: "big", delay: 0.34, big: true },
  { text: "year for", delay: 0.46 },
  { text: "Team", delay: 0.58 },
  { text: "Magic.", delay: 0.7 },
];

export default function BigYear() {
  return (
    <section className="scene justify-center" style={{ background: colors.orange, color: colors.navy }}>
      <svg aria-hidden="true" className="spin-slow absolute -right-[230px] -top-[150px]" width="520" height="520" viewBox="0 0 100 100">
        <polygon points="32,4 70,1 98,46 64,96 18,82 4,30" fill="none" stroke={colors.navy} strokeWidth="1.2" />
      </svg>
      <h2 className="display m-0 text-[58px]">
        {lines.map((line) => (
          <span key={line.text} className="mask">
            <span
              className={`rise ${line.big ? "stretch" : ""}`}
              style={{ animationDelay: `${line.delay}s`, ...(line.big ? { fontSize: 120, color: colors.white } : {}) }}
            >
              {line.text}
            </span>
          </span>
        ))}
      </h2>
      <p className="fade mt-6 text-lg font-semibold" style={{ animationDelay: "1.3s" }}>
        Let&apos;s run it back.
      </p>
    </section>
  );
}

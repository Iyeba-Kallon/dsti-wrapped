import { busiestMonth as bm, colors } from "@/content/wrapped";

const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];
const CELLS = 35;

export default function BusiestMonth() {
  const max = Math.max(...bm.storiesPerMonth);
  let hitOrder = 0;

  return (
    <section className="scene" style={{ background: colors.blue, color: colors.navy }}>
      <p className="fade m-0 text-xl font-bold">Our busiest month was</p>
      <h2
        className="display stretch m-0 mt-2 text-[116px]"
        style={{ color: colors.white, WebkitTextStroke: `2px ${colors.navy}`, animationDelay: ".25s" }}
      >
        {bm.name}
      </h2>
      <p className="fade mt-2 text-[17px] font-bold" style={{ animationDelay: ".6s" }}>
        {bm.stories} of our {bm.totalStories} stories this year landed in {bm.name}.
      </p>

      <div className="mt-4" role="img" aria-label={`News stories per month, with ${bm.name} the highest at ${bm.stories}`}>
        <div className="flex h-24 items-end gap-[5px]">
          {bm.storiesPerMonth.map((count, k) => (
            <div key={k} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
              <span className="display fade text-xs leading-none" style={{ animationDelay: `${1.1 + k * 0.06}s` }}>
                {count || ""}
              </span>
              <div
                className="grow-up w-full rounded-t"
                style={{
                  height: Math.max(4, Math.round((count / max) * 76)),
                  background: k === bm.highlightIndex ? colors.white : colors.navy,
                  animationDelay: `${0.8 + k * 0.06}s`,
                }}
              />
            </div>
          ))}
        </div>
        <div className="mt-[5px] flex gap-[5px]">
          {bm.monthInitials.map((m, k) => (
            <span key={k} className="display flex-1 text-center text-xs leading-none">
              {m}
            </span>
          ))}
        </div>
      </div>

      <div className="fade mt-5 rounded-[18px] p-3.5" style={{ background: colors.navy, color: colors.white, animationDelay: "1.4s" }}>
        <div className="grid grid-cols-7 gap-1" aria-hidden="true">
          {WEEKDAYS.map((d, k) => (
            <span key={k} className="text-center text-[11px] font-bold text-[#9EA1C2]">
              {d}
            </span>
          ))}
          {Array.from({ length: CELLS }, (_, k) => {
            const day = k - bm.firstWeekday + 1;
            if (day < 1 || day > bm.days) return <span key={k} />;
            const hit = bm.storyDays[day];
            if (hit) hitOrder += 1;
            return (
              <span
                key={k}
                className={`relative flex h-[34px] items-center justify-center rounded-full font-[family-name:var(--font-display)] text-[13px] font-extrabold ${hit ? "pop" : ""}`}
                style={{
                  background: hit ?? "transparent",
                  color: hit ? colors.navy : "#6E7196",
                  animationDelay: hit ? `${1.6 + hitOrder * 0.18}s` : undefined,
                }}
              >
                {day}
                {bm.doubleDays.includes(day) && (
                  <span className="absolute -right-0.5 -top-1 h-4 w-4 rounded-full bg-white text-center text-[10px] leading-4 text-navy">2</span>
                )}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

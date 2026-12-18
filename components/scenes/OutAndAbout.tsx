import type { CSSProperties } from "react";
import { colors, outAndAbout } from "@/content/wrapped";

const TICKET_COLORS = [colors.orange, colors.green, colors.blue, colors.yellow, colors.white];

export default function OutAndAbout() {
  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white }}>
      <h2 className="display m-0 text-[40px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".1s" }}>
            Out and{" "}
            <span className="stretch" style={{ animationDelay: ".3s", color: colors.yellow }}>
              about
            </span>
          </span>
        </span>
      </h2>

      <ul className="m-0 mt-3 flex list-none flex-col gap-1.5 p-0">
        {outAndAbout.tickets.map((t, k) => {
          const left = k % 2 === 0;
          return (
            <li
              key={t.name}
              className="slide-in relative flex rounded-[10px]"
              style={
                {
                  background: TICKET_COLORS[k % TICKET_COLORS.length],
                  color: colors.navy,
                  transform: `rotate(${left ? -1.2 : 1.2}deg)`,
                  "--from": left ? "-130%" : "130%",
                  animationDelay: `${0.5 + k * 0.22}s`,
                } as CSSProperties
              }
            >
              <span
                className="display flex w-[64px] flex-none items-center justify-center border-r-2 border-dashed py-1.5 leading-none"
                style={{ borderColor: colors.navy, fontSize: t.stub.length > 3 ? 12 : 19 }}
              >
                {t.stub}
              </span>
              <span aria-hidden="true" className="absolute -top-[7px] left-[57px] h-3.5 w-3.5 rounded-full" style={{ background: colors.navy }} />
              <span aria-hidden="true" className="absolute -bottom-[7px] left-[57px] h-3.5 w-3.5 rounded-full" style={{ background: colors.navy }} />
              <span className="min-w-0 flex-1 px-2.5 py-[5px]">
                <span className="block text-[13px] font-extrabold leading-tight">{t.name}</span>
                {t.place && <span className="block text-xs font-semibold leading-tight opacity-80">{t.place}</span>}
                {t.extra && <span className="display mt-0.5 block text-[11px] leading-tight">{t.extra}</span>}
              </span>
            </li>
          );
        })}
      </ul>

      <p className="fade m-0 mt-auto border-t-2 border-white/20 pt-2.5 text-base font-bold" style={{ animationDelay: "3s" }}>
        <span className="display block text-xs tracking-[0.12em] opacity-70">Why it matters</span>
        {outAndAbout.why}
      </p>
    </section>
  );
}

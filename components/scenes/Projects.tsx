import RollNumber from "../RollNumber";
import { colors, projects, sectors } from "@/content/wrapped";

export default function Projects() {
  return (
    <section className="scene" style={{ background: colors.green, color: colors.navy }}>
      <p className="fade m-0 text-xl font-bold">Team Magic worked on</p>
      <RollNumber value={String(projects)} className="mt-2.5 text-[230px]" style={{ letterSpacing: "-0.04em" }} />
      <h2 className="display stretch m-0 text-[56px]" style={{ animationDelay: ".5s" }}>
        projects
      </h2>
      <p className="fade mt-5 text-lg font-bold" style={{ animationDelay: ".9s" }}>
        across {sectors.length} sectors
      </p>
      <ul className="m-0 mt-3.5 flex list-none flex-wrap gap-2 p-0">
        {sectors.map((s, k) => (
          <li
            key={s.label}
            className="drop rounded-[22px] px-4 py-2.5 text-[15px] font-bold"
            style={{ background: s.bg, color: s.fg, transform: `rotate(${s.rot}deg)`, animationDelay: `${1.1 + k * 0.15}s` }}
          >
            {s.label}
          </li>
        ))}
      </ul>
    </section>
  );
}

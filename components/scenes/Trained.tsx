import RollNumber from "../RollNumber";
import { colors, training } from "@/content/wrapped";

export default function Trained() {
  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white }}>
      <p className="fade m-0 text-xl font-bold text-[#D4D6E8]">We trained</p>
      <div className="flex flex-wrap items-end gap-x-3">
        <RollNumber value={training.thisYear} delay={0.3} className="text-[96px]" style={{ color: colors.green, letterSpacing: "-0.03em" }} />
        <h2 className="display stretch m-0 pb-1.5 text-[40px]" style={{ animationDelay: ".5s" }}>
          people
        </h2>
      </div>
      <p className="fade mt-2 text-base font-semibold text-[#D4D6E8]" style={{ animationDelay: ".8s" }}>
        new learners this year. Each dot is 10 of them.
      </p>
      <div aria-hidden="true" className="mt-3 grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1">
        {Array.from({ length: training.dots }, (_, k) => (
          <div key={k} className="pop aspect-square rounded-full" style={{ background: colors.green, animationDelay: `${0.9 + k * 0.01}s` }} />
        ))}
      </div>
      <p className="fade mt-3 text-sm font-semibold text-[#D4D6E8]" style={{ animationDelay: "2.2s" }}>
        {training.aiTraining}
      </p>
      <div className="mt-auto border-t-2 border-white/20 pt-3.5">
        <p className="fade m-0 text-lg font-bold text-[#D4D6E8]" style={{ animationDelay: "2.4s" }}>
          added to our
        </p>
        <div className="flex flex-wrap items-end gap-x-3 gap-y-1">
          <RollNumber value={training.allTime} delay={2.5} className="text-[64px]" style={{ color: colors.yellow, letterSpacing: "-0.03em" }} />
          <span className="display stretch pb-1 text-2xl" style={{ animationDelay: "2.8s" }}>
            learners and counting
          </span>
        </div>
        <div className="mt-3 flex items-end gap-3">
          <RollNumber value={training.learningPassport.value} delay={3.1} className="text-[44px]" style={{ color: colors.orange, letterSpacing: "-0.03em" }} />
          <span className="fade pb-0.5 text-base font-bold" style={{ animationDelay: "3.3s" }}>
            {training.learningPassport.label}
          </span>
        </div>
        <p className="fade m-0 mt-2 text-sm font-semibold text-[#D4D6E8]" style={{ animationDelay: "3.6s" }}>
          {training.hubs}
        </p>
      </div>
    </section>
  );
}

import RollNumber from "../RollNumber";
import { colors, deepfake } from "@/content/wrapped";

export default function Verify() {
  return (
    <section className="scene" style={{ background: colors.yellow, color: colors.navy }}>
      <h2 className="display m-0 text-[78px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".1s" }}>Verify</span>
        </span>
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".2s" }}>first.</span>
        </span>
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".3s", color: "transparent", WebkitTextStroke: `2px ${colors.navy}` }}>Then</span>
        </span>
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".4s" }}>share.</span>
        </span>
      </h2>
      <p className="fade mt-3 text-base font-semibold" style={{ animationDelay: ".7s" }}>
        The National AI and Deepfake Awareness Campaign
      </p>
      <RollNumber value={deepfake.reached} delay={0.9} className="mt-4 text-[80px]" style={{ letterSpacing: "-0.03em" }} />
      <p className="fade m-0 text-lg font-bold" style={{ animationDelay: "1s" }}>
        people reached
      </p>
      <div aria-hidden="true" className="mt-auto grid grid-cols-8 gap-1.5">
        {Array.from({ length: deepfake.districts }, (_, k) => (
          <div key={k} className="tile aspect-square rounded-md" style={{ background: colors.navy, animationDelay: `${1.2 + k * 0.06}s` }} />
        ))}
      </div>
      <div className="fade mt-2.5 flex justify-between text-[15px] font-bold" style={{ animationDelay: "2.2s" }}>
        <span>
          {deepfake.districts} of {deepfake.districts} districts
        </span>
        <span>Every single one.</span>
      </div>
    </section>
  );
}

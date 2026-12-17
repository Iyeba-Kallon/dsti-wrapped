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
      <p className="fade m-0 mt-1 text-sm font-semibold opacity-80" style={{ animationDelay: ".8s" }}>
        {deepfake.launched}
      </p>
      <RollNumber value={deepfake.reached} delay={0.9} className="mt-4 text-[80px]" style={{ letterSpacing: "-0.03em" }} />
      <p className="fade m-0 text-lg font-bold" style={{ animationDelay: "1s" }}>
        people reached
      </p>
      <div className="mt-3 flex items-end gap-2.5">
        <RollNumber value={deepfake.workshops} delay={1.2} className="text-[44px]" />
        <span className="fade pb-0.5 text-lg font-bold" style={{ animationDelay: "1.3s" }}>
          regional workshops
        </span>
      </div>
      <div aria-hidden="true" className="mt-auto grid grid-cols-8 gap-1.5">
        {Array.from({ length: deepfake.districtsTotal }, (_, k) => (
          <div
            key={k}
            className="tile aspect-square rounded-md"
            style={{ background: colors.navy, opacity: k < deepfake.districtsConsulted ? 1 : 0.18, animationDelay: `${1.4 + k * 0.06}s` }}
          />
        ))}
      </div>
      <div className="fade mt-2.5 flex justify-between text-[15px] font-bold" style={{ animationDelay: "2.4s" }}>
        <span>{deepfake.districtsConsulted} districts consulted</span>
        <span>across {deepfake.regions} regions</span>
      </div>
    </section>
  );
}

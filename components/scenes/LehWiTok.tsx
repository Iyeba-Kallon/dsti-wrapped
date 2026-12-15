import Image from "next/image";
import RollNumber from "../RollNumber";
import { colors, lehWiTok } from "@/content/wrapped";

export default function LehWiTok() {
  return (
    <section className="scene" style={{ background: colors.orange, color: colors.navy }}>
      <figure
        className="drop m-0 rounded-md bg-white px-2.5 pb-10 pt-2.5"
        style={{ transform: "rotate(-3deg)", boxShadow: `0 10px 0 ${colors.navy}`, animationDelay: ".1s" }}
      >
        <div className="relative h-[210px] w-full overflow-hidden">
          <Image src={lehWiTok.photo} alt={lehWiTok.photoAlt} fill sizes="350px" className="object-cover" style={{ objectPosition: "50% 35%" }} />
        </div>
        <figcaption className="mt-2.5 text-sm font-bold">{lehWiTok.caption}</figcaption>
      </figure>
      <h2 className="display stretch m-0 mt-6 text-[60px]" style={{ animationDelay: ".5s" }}>
        Leh Wi Tok
      </h2>
      <p className="fade mt-1 text-xl font-bold" style={{ animationDelay: ".8s" }}>
        Let us talk. Sign language, in every pocket.
      </p>
      <div className="mt-auto grid grid-cols-2 gap-3">
        <div>
          <RollNumber value={lehWiTok.downloads} delay={0.9} className="text-[56px]" style={{ letterSpacing: "-0.03em" }} />
          <p className="fade m-0 mt-1 text-base font-bold leading-tight" style={{ animationDelay: "1.2s" }}>
            downloads
          </p>
        </div>
        <div>
          <RollNumber value={lehWiTok.videos} delay={1.1} className="text-[56px]" style={{ color: colors.white, letterSpacing: "-0.03em" }} />
          <p className="fade m-0 mt-1 text-base font-bold leading-tight" style={{ animationDelay: "1.4s" }}>
            sign-language videos
          </p>
        </div>
      </div>
      <p className="fade m-0 mt-3 text-sm font-semibold" style={{ animationDelay: "1.7s" }}>
        {lehWiTok.platforms}
      </p>
    </section>
  );
}

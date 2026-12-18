"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { colors, scenes } from "@/content/wrapped";
import Intro from "./scenes/Intro";
import BigYear from "./scenes/BigYear";
import Projects from "./scenes/Projects";
import Launched from "./scenes/Launched";
import Events from "./scenes/Events";
import Activities from "./scenes/Activities";
import Trained from "./scenes/Trained";
import Verify from "./scenes/Verify";
import LehWiTok from "./scenes/LehWiTok";
import Mous from "./scenes/Mous";
import Prestrack from "./scenes/Prestrack";
import Health from "./scenes/Health";
import SheInnovate from "./scenes/SheInnovate";
import GovServices from "./scenes/GovServices";
import InHouse from "./scenes/InHouse";
import Looking2027 from "./scenes/Looking2027";
import Months from "./scenes/Months";
import BusiestMonth from "./scenes/BusiestMonth";
import Summary from "./scenes/Summary";

const STAGE_W = 390;
const STAGE_H = 844;
const TICK = 100;

function useStage() {
  const [stage, setStage] = useState({ scale: 1, width: STAGE_W, height: STAGE_H });
  useEffect(() => {
    const update = () => {
      const { innerWidth: w, innerHeight: h } = window;
      const scale = Math.min(w / STAGE_W, h / STAGE_H);
      const fill = w < 640;
      setStage({ scale, width: fill ? w / scale : STAGE_W, height: fill ? h / scale : STAGE_H });
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return stage;
}

export default function Story() {
  const [index, setIndex] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const { scale, width, height } = useStage();
  const scene = scenes[index];
  const last = scenes.length - 1;

  const go = useCallback(
    (next: number) => {
      setIndex(Math.max(0, Math.min(last, next)));
      setElapsed(0);
    },
    [last],
  );

  const replay = useCallback(() => {
    setIndex(0);
    setElapsed(0);
    setPaused(false);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (paused || !scene.duration) return;
    const timer = setInterval(() => setElapsed((t) => t + TICK), TICK);
    return () => clearInterval(timer);
  }, [paused, scene.duration, index]);

  useEffect(() => {
    if (scene.duration && elapsed >= scene.duration && index < last) go(index + 1);
  }, [elapsed, scene.duration, index, last, go]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(index + 1);
      else if (e.key === "ArrowLeft") go(index - 1);
      else if (e.key === " ") {
        e.preventDefault();
        setPaused((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, go]);

  const fg = scene.light ? colors.navy : colors.white;
  const track = scene.light ? "rgba(31,32,65,0.22)" : "rgba(255,255,255,0.25)";

  return (
    <div style={{ width: width * scale, height: height * scale }} className="relative">
      <div
        className="absolute left-0 top-0 overflow-hidden sm:rounded-[28px]"
        style={{
          width,
          height,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          background: scene.bg,
        }}
      >
        <div key={scene.id} className="absolute inset-0">
          {scene.id === "intro" && <Intro />}
          {scene.id === "big-year" && <BigYear />}
          {scene.id === "projects" && <Projects />}
          {scene.id === "launched" && <Launched />}
          {scene.id === "events" && <Events />}
          {scene.id === "activities" && <Activities />}
          {scene.id === "prestrack" && <Prestrack />}
          {scene.id === "health" && <Health />}
          {scene.id === "trained" && <Trained />}
          {scene.id === "verify" && <Verify />}
          {scene.id === "leh-wi-tok" && <LehWiTok />}
          {scene.id === "she-innovate" && <SheInnovate />}
          {scene.id === "gov-services" && <GovServices />}
          {scene.id === "in-house" && <InHouse />}
          {scene.id === "mous" && <Mous />}
          {scene.id === "months" && <Months />}
          {scene.id === "busiest-month" && <BusiestMonth />}
          {scene.id === "looking-2027" && <Looking2027 />}
          {scene.id === "summary" && <Summary onReplay={replay} />}
        </div>

        {index < last && (
          <>
            <button
              type="button"
              aria-label="Previous"
              onClick={() => go(index - 1)}
              className="absolute bottom-0 left-0 top-[92px] z-[5] w-[30%] cursor-pointer border-0 bg-transparent p-0"
            />
            <button
              type="button"
              aria-label="Next"
              onClick={() => go(index + 1)}
              className="absolute bottom-0 right-0 top-[92px] z-[5] w-[70%] cursor-pointer border-0 bg-transparent p-0"
            />
          </>
        )}

        <div className="absolute inset-x-0 top-0 z-10 px-[14px] pt-[14px]" style={{ color: fg }}>
          <div className="flex gap-[3px]" role="progressbar" aria-valuemin={1} aria-valuemax={scenes.length} aria-valuenow={index + 1}>
            {scenes.map((s, j) => {
              const done = j < index ? 100 : j === index ? (s.duration ? Math.min(100, (elapsed / s.duration) * 100) : 100) : 0;
              return (
                <div key={s.id} className="h-[3px] flex-1 overflow-hidden rounded-sm" style={{ background: track }}>
                  <div className="h-full" style={{ width: `${done}%`, background: fg }} />
                </div>
              );
            })}
          </div>
          <div className="mt-[10px] flex items-center gap-2">
            <Image src="/dsti-logo.png" alt="" width={28} height={27} />
            <div className="flex-1 font-[family-name:var(--font-display)] text-[13px] font-extrabold uppercase tracking-[0.08em]">
              DSTI Wrapped
            </div>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play" : "Pause"}
              className="flex h-11 w-11 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-inherit"
            >
              {paused ? (
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                  <path d="M4 2 L15 9 L4 16 Z" />
                </svg>
              ) : (
                <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="currentColor">
                  <rect x="3" y="2" width="4" height="14" rx="1" />
                  <rect x="11" y="2" width="4" height="14" rx="1" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

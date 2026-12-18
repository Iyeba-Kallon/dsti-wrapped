"use client";

import Image from "next/image";
import { useState } from "react";
import { colors, fmt, girlsShare, trainedTotal, projects, siteUrl, summaryTiles, topLaunches, topPartners } from "@/content/wrapped";

const CONFETTI_COLORS = [colors.orange, colors.green, colors.blue, colors.yellow, colors.white];

const confetti = Array.from({ length: 26 }, (_, k) => ({
  left: `${(k * 37) % 100}%`,
  size: 6 + ((k * 7) % 9),
  radius: k % 3 === 0 ? 2 : 999,
  color: CONFETTI_COLORS[k % 5],
  delay: `${((k * 0.37) % 5).toFixed(2)}s`,
  duration: `${4 + (k % 4)}s`,
}));

function RankedList({ title, items, start }: { title: string; items: string[]; start: number }) {
  return (
    <div>
      <h3 className="m-0 text-[11px] font-extrabold uppercase tracking-[0.12em]">{title}</h3>
      <ol className="m-0 list-none p-0">
        {items.map((name, k) => (
          <li key={name} className="fade mt-1 flex gap-1.5 text-[13px] font-bold" style={{ animationDelay: `${start + k * 0.1}s` }}>
            <span className="display w-3 text-[13px]">{k + 1}</span>
            <span>{name}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function Summary({ onReplay }: { onReplay: () => void }) {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const data = {
      title: "DSTI Wrapped 2026",
      text: `DSTI Wrapped 2026: ${fmt(trainedTotal)} people trained (${girlsShare}% girls at our hubs), ${projects} projects, ${summaryTiles.map((t) => `${t.value} ${t.label}`).join(", ")}. Built by Team Magic. For Sierra Leone.`,
      url: window.location.href,
    };
    if (navigator.share) {
      await navigator.share(data).catch(() => undefined);
      return;
    }
    await navigator.clipboard.writeText(`${data.text} ${data.url}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="scene" style={{ background: colors.navy, color: colors.white, paddingTop: 90 }}>
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        {confetti.map((c, k) => (
          <span
            key={k}
            className="fall absolute -top-[30px]"
            style={{
              left: c.left,
              width: c.size,
              height: c.size,
              borderRadius: c.radius,
              background: c.color,
              animationDelay: c.delay,
              animationDuration: c.duration,
            }}
          />
        ))}
      </div>

      <h2 className="display relative m-0 text-[34px]">
        <span className="mask">
          <span className="rise" style={{ animationDelay: ".1s" }}>That&apos;s a wrap,</span>
        </span>
        <span className="mask">
          <span className="rise stretch" style={{ animationDelay: ".25s", color: colors.green }}>Sierra Leone.</span>
        </span>
      </h2>

      <article
        className="flip shine relative mt-4 overflow-hidden rounded-3xl px-4 pb-3.5 pt-4"
        style={{
          background: colors.orange,
          color: colors.navy,
          boxShadow: `0 0 0 3px ${colors.navy}, 0 0 0 6px ${colors.green}`,
          animationDelay: ".5s",
        }}
      >
        <header className="flex items-center gap-2.5">
          <Image src="/dsti-logo.png" alt="DSTI logo" width={40} height={38} className="rounded-[10px] bg-white p-[3px]" />
          <span className="display flex-1 text-lg leading-none">DSTI Wrapped</span>
          <span className="display text-[34px] leading-none" style={{ color: colors.white, WebkitTextStroke: `1.5px ${colors.navy}` }}>
            2026
          </span>
        </header>

        <div className="mt-3 flex items-baseline gap-2.5 rounded-2xl px-3.5 py-3" style={{ background: colors.navy, color: colors.white }}>
          <span className="display text-[44px] leading-none" style={{ color: colors.green }}>
            {fmt(trainedTotal)}
          </span>
          <span className="text-[13px] font-bold leading-tight">people trained,<br />{girlsShare}% girls at our hubs</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3">
          <RankedList title="Top launches" items={topLaunches} start={1.0} />
          <RankedList title="Top partners" items={topPartners} start={1.2} />
        </div>

        <div className="mt-3 grid grid-cols-4 gap-1.5">
          {summaryTiles.map((t, k) => (
            <div key={t.label} className="slam rounded-xl px-1.5 py-2 text-center" style={{ background: t.bg, color: t.fg, animationDelay: `${1.3 + k * 0.12}s` }}>
              <div className="display text-xl leading-none">{t.value}</div>
              <div className="mt-[3px] text-[10px] font-bold leading-tight">{t.label}</div>
            </div>
          ))}
        </div>

        <footer className="mt-3 flex items-center justify-between border-t-2 pt-2.5" style={{ borderColor: colors.navy }}>
          <span className="font-[family-name:var(--font-display)] text-[15px] font-extrabold leading-tight">
            Built by Team Magic.
            <br />
            For Sierra Leone.
          </span>
          <span className="display text-xs">#DSTIWrapped</span>
        </footer>
      </article>

      <div className="fade relative mt-auto flex flex-col gap-1" style={{ animationDelay: "1.8s" }}>
        <button
          type="button"
          onClick={share}
          className="h-[54px] cursor-pointer rounded-full border-0 font-[family-name:var(--font-display)] text-[17px] font-extrabold uppercase tracking-[0.04em]"
          style={{ background: colors.green, color: colors.navy }}
        >
          {copied ? "Link copied" : "Share your Wrapped"}
        </button>
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onReplay}
            className="h-11 cursor-pointer border-0 bg-transparent px-2 text-[15px] font-semibold text-white underline"
          >
            Replay 2026
          </button>
          <a
            href={siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 items-center px-2 text-[15px] font-semibold text-white underline"
          >
            {new URL(siteUrl).hostname} ↗
          </a>
        </div>
      </div>
    </section>
  );
}

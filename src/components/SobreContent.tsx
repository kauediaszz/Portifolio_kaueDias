"use client";

import { useLang } from "@/lib/i18n";
import WordReveal from "./WordReveal";
import Reveal from "./Reveal";
import YouTubePlayer from "./YouTubePlayer";

// Textos desta página: src/data/i18n.ts (seção "sobre")
export default function SobreContent() {
  const { t } = useLang();
  const s = t.sobre;

  return (
    <main className="min-h-screen bg-[#07070b] text-white">
      <section className="px-6 pb-10 pt-40 md:px-14">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <p className="font-mono text-sm uppercase tracking-widest text-neutral-500">{s.eyebrow}</p>
            <h1 className="mt-3 text-6xl font-black tracking-tight md:text-9xl">
              {s.title} <span className="font-script font-normal italic text-violet">{s.titleAccent}</span>
            </h1>
          </Reveal>
        </div>
      </section>

      {/* key: recria a animação das palavras ao trocar de idioma */}
      <WordReveal key={s.intro} text={s.intro} />

      <section className="px-6 py-20 md:px-14">
        <div className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2">
          {s.interests.map((item, i) => (
            <Reveal key={i} from={i % 2 ? "right" : "left"} delay={i * 0.05}>
              <div className="rounded-2xl border border-white/10 bg-[#14141c] p-8 text-xl font-semibold">{item}</div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="px-6 pb-32 md:px-14">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-4xl font-black tracking-tight md:text-6xl">
              {s.musicBefore} <span className="font-script font-normal italic text-violet">{s.musicAccent}</span>
              {s.musicAfter && ` ${s.musicAfter}`}
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-10">
            {/* Música: troque o videoId (o código depois de "v=" no link do YouTube) e o title */}
            <div
              className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/20 bg-black"
              style={{ boxShadow: "10px 10px 0 #6d28d9" }}
            >
              <YouTubePlayer videoId="aGCdLKXNF3w" title="Tears for Fears - Everybody Wants to Rule the World" />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}

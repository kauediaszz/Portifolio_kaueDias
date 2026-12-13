"use client";

import { contacts } from "@/data/content";
import { useLang } from "@/lib/i18n";
import NeoButton from "./NeoButton";
import CopyButton from "./CopyButton";
import Reveal from "./Reveal";

export default function Contact() {
  const { t } = useLang();
  return (
    <section id="contato" className="bg-brand px-6 py-28 text-ink md:px-14">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-sm uppercase tracking-widest">{t.contact.eyebrow}</p>
          <h2 className="mt-3 text-5xl font-black tracking-tight md:text-8xl">
            {t.contact.title} <span className="font-script font-normal italic">{t.contact.titleAccent}</span>
          </h2>
          <p className="mt-6 max-w-xl text-lg">
            {t.contact.text}
          </p>
        </Reveal>

        <Reveal delay={0.15} className="mt-12 flex flex-wrap gap-5">
          {contacts.map((c) =>
            c.copy ? (
              <CopyButton key={c.label} label={c.label} text={c.copy} shadow="#05080c" />
            ) : c.href ? (
              <NeoButton key={c.label} href={c.href} shadow="#05080c">
                {c.label}
              </NeoButton>
            ) : (
              <span
                key={c.label}
                aria-disabled="true"
                className="rounded-md border border-dashed border-ink/50 px-5 py-2 text-sm font-semibold text-ink/60"
              >
                {c.label} {t.contact.pending}
              </span>
            )
          )}
        </Reveal>

        <p className="mt-24 text-sm text-ink/70">© {new Date().getFullYear()} Kauê Victor</p>
      </div>
    </section>
  );
}

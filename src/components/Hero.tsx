"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { useLang } from "@/lib/i18n";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";

const BLUE = "#6fa3c7";
const ease = [0.22, 1, 0.36, 1] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

// Progresso do scroll do hero (0 a 1) em que o azul termina de cobrir a tela.
// 0.5 = meia tela de rolagem. Tech.tsx usa -mt-[50vh] pra entrar exatamente aqui.
const FILL_END = 0.5;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);
  const { t } = useLang();
  const svgSize = useRef({ w: 1440, h: 900 });

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // Azul invadindo a partir do canto inferior direito, preso ao scroll.
  const paint = (progress: number) => {
    const c = circleRef.current;
    if (!c) return;
    const { w, h } = svgSize.current;
    const t = smooth(clamp(progress / FILL_END));
    c.setAttribute("cx", String(w));
    c.setAttribute("cy", String(h));
    c.setAttribute("r", String(t * Math.hypot(w, h) * 1.2));
  };

  useEffect(() => {
    const measure = () => {
      svgSize.current = { w: window.innerWidth, h: window.innerHeight };
      paint(p.get());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(p, "change", paint);

  // Tudo termina até FILL_END; depois disso a seção Tecnologias já sobe por cima (ver Tech.tsx).
  const bg = useTransform(p, [0, FILL_END * 0.4], ["#000000", "#06131d"]);
  const nameOpacity = useTransform(p, [0.03, FILL_END * 0.8], [1, 0]);
  const nameY = useTransform(p, [0, FILL_END], [0, -40]);
  const hintOpacity = useTransform(p, [0, 0.06], [1, 0]);

  // Eraser: apaga a foto de baixo para cima.
  const eraser = useTransform(p, (v) => {
    const s = -25 + 125 * clamp(v / (FILL_END * 0.8));
    return `linear-gradient(to top, transparent ${s}%, #000 ${s + 25}%)`;
  });

  return (
    // bg-brand no mobile: quando a barra do navegador some, a tela cresce e sobra uma faixa
    // abaixo do hero (100svh). Com o fundo azul, essa faixa some. Desktop não muda.
    <section id="inicio" ref={ref} className="relative h-[200vh] bg-brand md:bg-transparent">
      {/* 100svh: no celular ignora a barra do navegador (evita sobra embaixo) */}
      <motion.div style={{ backgroundColor: bg }} className="sticky top-0 h-[100svh] overflow-hidden">
        {/* painel azul + foto */}
        <div className="absolute inset-y-0 left-0 w-full bg-brand md:w-[40%]" />
        <motion.div
          style={{ maskImage: eraser, WebkitMaskImage: eraser }}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="absolute left-0 top-[18%] flex h-[62%] w-full items-center justify-center md:top-[12%] md:h-[76%] md:w-[40%]"
        >
          <div className="relative aspect-[4/5] h-full max-w-[80%] overflow-hidden rounded-sm">
            <Image
              src="/foto.jpeg"
              alt={t.hero.photoAlt}
              fill
              priority
              unoptimized
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* líquido azul */}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <filter id="liquid" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.006 0.01" numOctaves="2" seed="7" result="n" />
              <feDisplacementMap in="SourceGraphic" in2="n" scale="170" xChannelSelector="R" yChannelSelector="G" />
            </filter>
          </defs>
          <g filter="url(#liquid)">
            <circle ref={circleRef} r="0" fill={BLUE} />
          </g>
        </svg>

        {/* texto */}
        <motion.div
          style={{ opacity: nameOpacity, y: nameY }}
          className="relative z-10 flex h-full flex-col justify-end px-6 pb-32 md:ml-[40%] md:justify-center md:px-14 md:pb-0 nb:pt-20"
        >
          {/* nb: notebook. Nome menor (proporcional à altura) pra não bater na navbar */}
          <h1 className="text-[clamp(3.5rem,11vw,9rem)] font-black leading-[0.9] tracking-tight text-white nb:text-[clamp(3rem,15vh,7rem)]">
            {["Kauê", "Victor"].map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1.1, ease, delay: 0.3 + i * 0.15 }}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.9 }}
            className="hero-text-mobile mt-6 max-w-md text-base font-bold md:text-lg md:font-normal md:text-neutral-300 nb:mt-4 nb:text-base"
          >
            {/* textos em src/data/i18n.ts (hero.subtitleMobile / hero.subtitle) */}
            <span className="md:hidden">{t.hero.subtitleMobile}</span>
            <span className="hidden md:inline">{t.hero.subtitle}</span>
          </motion.p>
        </motion.div>

        {/* indicação de scroll */}
        <motion.div
          style={{ opacity: hintOpacity }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 md:left-auto md:right-14 md:translate-x-0"
        >
          <motion.div
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-3 whitespace-nowrap text-sm font-medium uppercase tracking-[0.2em] text-white/80 md:text-base"
          >
          {t.hero.scrollHint}
          <motion.span
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            aria-hidden
          >
            ↓
          </motion.span>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

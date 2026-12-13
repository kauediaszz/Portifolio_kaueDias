"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { useLang } from "@/lib/i18n";

const HIDE_AFTER_MS = 4000;

/** Botões somem após 4s sem clique e voltam no próximo clique em qualquer lugar. */
function useVisibleUntilIdle(enabled: boolean) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!enabled) return;
    let timer: ReturnType<typeof setTimeout>;
    const show = () => {
      setVisible(true);
      clearTimeout(timer);
      timer = setTimeout(() => setVisible(false), HIDE_AFTER_MS);
    };
    show();
    window.addEventListener("pointerdown", show);
    window.addEventListener("keydown", show);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("pointerdown", show);
      window.removeEventListener("keydown", show);
    };
  }, [enabled]);

  return visible;
}

export function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand/30 via-violet/20 to-transparent p-4 text-center font-mono text-xs text-white/50">
      {label}
    </div>
  );
}

/** Galeria da carta aberta. Com uma imagem só, não mostra navegação. */
export default function ProjectGallery({ images, name }: { images: string[]; name: string }) {
  const { t } = useLang();
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const multiple = images.length > 1;
  const controlsVisible = useVisibleUntilIdle(multiple);

  if (images.length === 0) return <ImagePlaceholder label={t.projects.imagesSoon} />;

  const go = (step: number) => {
    setDir(step);
    setIndex((i) => (i + step + images.length) % images.length);
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-black/40"
      onKeyDown={(e) => {
        if (!multiple) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      <AnimatePresence initial={false} custom={dir} mode="popLayout">
        <motion.div
          key={images[index]}
          custom={dir}
          variants={{
            enter: (d: number) => ({ x: `${d * 100}%`, opacity: 0 }),
            show: { x: 0, opacity: 1 },
            exit: (d: number) => ({ x: `${d * -100}%`, opacity: 0 }),
          }}
          initial="enter"
          animate="show"
          exit="exit"
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          drag={multiple ? "x" : false}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.4}
          onDragEnd={(_, info) => {
            if (info.offset.x < -60) go(1);
            else if (info.offset.x > 60) go(-1);
          }}
          className="absolute inset-0"
        >
          <Image
            src={images[index]}
            alt={`${name}: ${t.projects.image} ${index + 1} ${t.projects.of} ${images.length}`}
            fill
            quality={90}
            sizes="(min-width: 768px) 60vw, 100vw"
            className="pointer-events-none select-none object-contain"
            draggable={false}
          />
        </motion.div>
      </AnimatePresence>

      {multiple && (
        <>
          {[-1, 1].map((step) => (
            <motion.button
              key={step}
              type="button"
              aria-label={step < 0 ? t.projects.prevImage : t.projects.nextImage}
              onClick={(e) => {
                e.stopPropagation();
                go(step);
              }}
              animate={{ opacity: controlsVisible ? 1 : 0, x: controlsVisible ? 0 : step * 12 }}
              transition={{ duration: 0.3 }}
              style={{ pointerEvents: controlsVisible ? "auto" : "none", boxShadow: "3px 3px 0 #6d28d9" }}
              className={`absolute top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-md border border-neutral-900 bg-neutral-100 text-lg font-bold text-neutral-900 ${
                step < 0 ? "left-3" : "right-3"
              }`}
            >
              {step < 0 ? "←" : "→"}
            </motion.button>
          ))}

          <motion.div
            animate={{ opacity: controlsVisible ? 1 : 0 }}
            className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5"
            aria-hidden
          >
            {images.map((src, i) => (
              <span
                key={src}
                className={`h-1.5 rounded-full transition-all ${i === index ? "w-5 bg-white" : "w-1.5 bg-white/40"}`}
              />
            ))}
          </motion.div>
        </>
      )}
    </div>
  );
}

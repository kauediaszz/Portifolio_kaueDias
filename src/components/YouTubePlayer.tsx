"use client";

import { useState } from "react";
import { motion } from "motion/react";

type Props = {
  videoId: string;
  title: string;
};

/**
 * Mostra só a capa do vídeo com um botão de play.
 * O player do YouTube só carrega (e a música só toca) depois do clique.
 */
export default function YouTubePlayer({ videoId, title }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Tocar ${title}`}
      className="group absolute inset-0 h-full w-full outline-none"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105 group-focus-visible:scale-105"
      />
      <span className="absolute inset-0 bg-black/40 transition-colors group-hover:bg-black/25" />
      <motion.span
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-neutral-900 bg-neutral-100 text-neutral-900 group-focus-visible:ring-2 group-focus-visible:ring-violet"
        style={{ boxShadow: "5px 5px 0 #6d28d9" }}
      >
        <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8" fill="currentColor" aria-hidden>
          <path d="M8 5v14l11-7z" />
        </svg>
      </motion.span>
      <span className="absolute bottom-4 left-4 right-4 text-left text-sm font-semibold text-white md:text-base">
        {title}
      </span>
    </button>
  );
}

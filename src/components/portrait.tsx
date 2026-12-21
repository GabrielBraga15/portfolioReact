"use client";

import { useState } from "react";

const videos = ["/01-conectando.mp4", "/04-trabalhando.mp4"];

// Alterna entre os dois avatares: ao fim de um vídeo, toca o outro.
export default function Portrait({ alt }: { alt: string }) {
  const [i, setI] = useState(0);

  return (
    <div className="relative mx-auto aspect-[912/1160] w-full max-w-md overflow-hidden rounded-xl border border-line bg-card">
      <video
        key={i}
        src={videos[i]}
        aria-label={alt}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        playsInline
        onEnded={() => setI((i + 1) % videos.length)}
      />
    </div>
  );
}

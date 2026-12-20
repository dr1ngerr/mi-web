"use client";

import { useEffect, useRef } from "react";

/**
 * Fondo animado muy discreto (vídeo generado con Seedance) para bloques oscuros.
 * - Solo se descarga y reproduce cuando el bloque está en pantalla; se pausa al salir.
 * - Con "reducir movimiento" no se carga: queda el fondo liso de siempre.
 * Va como último hijo del bloque (posición absoluta detrás del contenido) para no
 * interferir con ScrollReveal, que anima los hijos del primer contenedor.
 */
export function AmbientVideo({
  src = "/media/ambient-wine.mp4",
  className = "",
}: {
  src?: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!video.src) video.src = src;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [src]);

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}>
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover opacity-20 blur-[2px] saturate-[.8] motion-reduce:hidden"
      />
      {/* Velo de tinta: mantiene el contraste del texto por encima del movimiento */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgb(23_20_15/0.65),rgb(23_20_15/0.9)_75%)]" />
    </div>
  );
}

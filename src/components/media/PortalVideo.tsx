"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import clsx from "clsx";

interface PortalVideoProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
}

function subscribeToReducedMotion(callback: () => void) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

/**
 * Hintergrund-Bewegtbild für Hero-Momente. Respektiert prefers-reduced-motion
 * (zeigt dann nur das Standbild) und pausiert außerhalb des Viewports, um
 * Daten/Energie zu sparen (siehe ux-guidelines: "Auto-Play Video").
 */
export function PortalVideo({ src, poster, alt, className }: PortalVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play();
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  if (reducedMotion) {
    return (
      <Image
        src={poster}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className={clsx("object-cover", className)}
      />
    );
  }

  return (
    <video
      ref={videoRef}
      muted
      loop
      playsInline
      preload="metadata"
      poster={poster}
      aria-label={alt}
      className={clsx("h-full w-full object-cover", className)}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

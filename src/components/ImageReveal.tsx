import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  aspectClass?: string;
  onClick?: () => void;
  hoverScale?: boolean;
}

export default function ImageReveal({
  src,
  alt,
  className = "",
  aspectClass = "aspect-[16/10]",
  onClick,
  hoverScale = true
}: ImageRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Use IntersectionObserver for 100% reliable viewport entry trigger across frames
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsRevealed(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isRevealed) return;
    const container = containerRef.current;
    const img = imageRef.current;
    const mask = maskRef.current;

    if (!container || !img || !mask) return;

    // Build the clean visual reveal timeline on intersect
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Animate mask collapsing and image resetting scale simultaneously
      tl.to(mask, {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1.2,
        ease: "power3.inOut"
      })
      .fromTo(img,
        {
          scale: 1.25,
          yPercent: 4
        },
        {
          scale: 1.0,
          yPercent: 0,
          duration: 1.4,
          ease: "power2.out"
        },
        "-=1.1" // Starts slightly after the mask animation begins
      );
    }, container);

    return () => ctx.revert();
  }, [isRevealed]);

  return (
    <div
      ref={containerRef}
      onClick={onClick}
      className={`relative overflow-hidden cursor-pointer group bg-zinc-950 ${aspectClass} ${className}`}
      id={`reveal-wrap-${alt.substring(0, 10).replace(/[^a-zA-Z0-9]/g, "-")}`}
    >
      {/* Absolute Dark Mask Cover */}
      <div
        ref={maskRef}
        className="absolute inset-0 bg-bg-dark z-20 origin-top"
        style={{ transform: "scaleY(1)" }}
      />

      {/* Actual High-Res Photograph */}
      <img
        ref={imageRef}
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover select-none transition-filter duration-700 ease-out grayscale-[20%] group-hover:grayscale-0 ${
          hoverScale ? "group-hover:scale-[1.03]" : ""
        }`}
        style={{ willChange: "transform, filter" }}
      />

      {/* Subtle overlay vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 opacity-70 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none z-10" />
    </div>
  );
}

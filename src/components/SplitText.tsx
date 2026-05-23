import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Ensure GSAP plugins are registered
gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  className?: string;
  wordClassName?: string;
  delay?: number;
  triggerHook?: string; // e.g. "top 85%"
  stagger?: number;
  type?: "words" | "lines";
  useScrollTrigger?: boolean;
}

export default function SplitText({
  text,
  className = "",
  wordClassName = "",
  delay = 0,
  triggerHook = "top 90%",
  stagger = 0.03,
  type = "words",
  useScrollTrigger = true
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Grab all inner word elements
    const wordSpans = el.querySelectorAll(".split-word-inner");
    if (wordSpans.length === 0) return;

    // Create animation context
    const ctx = gsap.context(() => {
      const scrollTriggerConfig = useScrollTrigger ? {
        trigger: el,
        start: triggerHook,
        toggleActions: "play none none none"
      } : undefined;

      gsap.fromTo(
        wordSpans,
        {
          yPercent: 105,
          opacity: 0.1
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.1,
          ease: "power4.out",
          stagger: stagger,
          delay: delay,
          scrollTrigger: scrollTriggerConfig
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay, triggerHook, stagger, useScrollTrigger]);

  // Split text into words
  const words = text.split(" ");

  return (
    <div
      ref={containerRef}
      className={`relative inline-block ${className}`}
      id={`split-text-${text.substring(0, 10).replace(/[^a-zA-Z0-9]/g, "-")}`}
    >
      {words.map((word, wordIdx) => {
        return (
          <span
            key={wordIdx}
            className="inline-block overflow-hidden mr-[0.25em] py-[0.1em] leading-normal"
          >
            <span
              className={`split-word-inner inline-block ${wordClassName}`}
              style={{ display: "inline-block" }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
}

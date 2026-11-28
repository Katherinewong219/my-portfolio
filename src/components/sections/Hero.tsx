"use client";

import Image from "next/image";
import { MousePointer2Icon } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import { withBasePath } from "@/lib/site-path";
import styles from "./Hero.module.css";

const lines = ["Hello,", "I'm Katherine!"] as const;
const heading = lines.join(" ");

export function Hero() {
  const canvasRef = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState(heading.length);

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
    let animations: Animation[] = [];
    let timer: number;
    function stop() {
      window.clearTimeout(timer);
      animations.forEach((animation) => animation.cancel());
      animations = [];
    }

    const play = () => {
      stop();
      if (!motion.matches) return;

      const bounds = canvas.getBoundingClientRect();
      const stickers = Array.from(canvas.querySelectorAll<HTMLElement>(".hero-sticker"));
      const destinations = stickers.map((sticker) => sticker.getBoundingClientRect());
      const flight = 850;
      const stagger = 35;
      stickers.forEach((sticker, index) => {
        const rect = destinations[index];
        const x = bounds.left + bounds.width / 2 - rect.left - rect.width / 2;
        const y = bounds.top + bounds.height / 2 - rect.top - rect.height / 2;
        animations.push(sticker.animate([
          { transform: `translate(${x}px, ${y}px) scale(0.25)`, opacity: 0 },
          { transform: "none", opacity: 1 },
        ], {
          duration: flight, delay: index * stagger, fill: "backwards",
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        }));
        animations.push(sticker.animate([
          { transform: "translateY(0)" },
          { transform: `translateY(${index % 2 ? 3 : -4}px)` },
        ], {
          duration: 1900 + (index % 4) * 240, direction: "alternate", iterations: Infinity,
          delay: flight + (stickers.length - 1) * stagger, easing: "ease-in-out",
        }));
      });

      let count = 0;
      const typeNext = () => {
        setTyped(count);
        if (count === heading.length) return;
        const last = heading[count - 1];
        const delay = count === 0 ? 180 : last === "," ? 300 : 55 + ((count * 37) % 70);
        count += 1;
        timer = window.setTimeout(typeNext, delay);
      };
      typeNext();
    };

    play();
    motion.addEventListener("change", play);
    return () => {
      stop();
      motion.removeEventListener("change", play);
    };
  }, []);

  return (
    <section className="portfolio-hero" aria-labelledby="portfolio-title">
      <div ref={canvasRef} className={`portfolio-hero-canvas ${styles.canvas}`}>
        <h1 id="portfolio-title" className="portfolio-title" aria-label={heading}>
          {lines.map((line, index) => {
            const start = index === 0 ? 0 : lines[0].length + 1;
            const length = Math.max(0, typed - start);
            const cursor = typed >= start && typed <= start + line.length;
            return (
              <span key={line} className={styles.line} aria-hidden="true">
                <span className={cursor ? styles.cursor : undefined}>{line.slice(0, length)}</span>
                <span className={styles.remaining}>{line.slice(length)}</span>
              </span>
            );
          })}
        </h1>
        <div className={`hero-sticker ${styles.pinkSelection}`} aria-hidden="true">
          <Sticker file="pink-selection" />
        </div>
        <div className="hero-sticker hero-spec" aria-hidden="true">
          Design Spec
        </div>
        <div className="hero-sticker hero-type" aria-hidden="true">
          Aa
        </div>
        <div className="hero-sticker hero-avatar" aria-hidden="true">
          <Sticker file="girl" />
        </div>
        <div className="hero-sticker hero-nib" aria-hidden="true">
          <Sticker file="nib" />
        </div>
        <div className="hero-sticker hero-grid" aria-hidden="true">
          <Sticker file="grid" />
          <span className={`hero-cursor-label hero-auto-layout ${styles.cursorLabel}`}><MousePointer2Icon />Auto layout</span>
        </div>
        <div className="hero-sticker hero-asterisk" aria-hidden="true">
          <Sticker file="asterisk" />
        </div>
        <div className="hero-sticker hero-folder">
          <Sticker file="folder" />
          <p>Product designer</p>
        </div>
        <div className="hero-sticker hero-flower" aria-hidden="true">
          <Sticker file="flower" />
          <span className={`hero-cursor-label hero-cell-padding ${styles.cursorLabel}`}><MousePointer2Icon />Table cell padding</span>
        </div>
        <div className="hero-sticker hero-selection" aria-hidden="true">
          <Sticker file="selection" />
        </div>
      </div>
    </section>
  );
}

const stickerSizes = {
  "pink-selection": [900, 710],
  girl: [202, 223],
  nib: [262, 305],
  asterisk: [404, 404],
  folder: [126, 106],
  flower: [312, 314],
  selection: [650, 247],
  grid: [512, 512],
} as const;

function Sticker({ file }: { file: keyof typeof stickerSizes }) {
  const [width, height] = stickerSizes[file];
  return (
    <Image
      src={withBasePath(`/images/portfolio/hero-${file}.webp`)}
      alt=""
      width={width}
      height={height}
      loading="eager"
      draggable={false}
      className="h-auto w-full select-none"
    />
  );
}

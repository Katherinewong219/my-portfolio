"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import { withBasePath } from "@/lib/site-path";
import { cn } from "@/lib/utils";

const photos = [
  { id: "cat", src: "about-charlie.avif", alt: "Charlie, an orange and white cat resting on a chair" },
  { id: "cafe", src: "about-cafe.avif", alt: "Coffee and cake on a café table" },
  { id: "portrait", src: "about-profile.avif", alt: "Portrait of Katherine Wong" },
] as const;

const decorations = {
  sardines: [380, 242],
  "flower-clip": [75, 190],
  "pointer-mascot": [181, 270],
  "blue-stars": [209, 220],
  "pink-rays": [113, 160],
  "pink-star": [230, 260],
  cursor: [112, 180],
  "gold-star": [144, 135],
} as const;

function useFirstReveal(ready = true) {
  const ref = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || !ready || revealed) return;

    const threshold = 0.6;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= threshold) {
        setRevealed(true);
        observer.disconnect();
      }
    }, { threshold });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ready, revealed]);

  return { ref, "data-revealed": revealed };
}

export function BehindTheCanvas() {
  const [frontPhoto, setFrontPhoto] = useState<(typeof photos)[number]["id"]>("portrait");
  const [settledPhotos, setSettledPhotos] = useState(0);
  const onPhotoSettled = () => setSettledPhotos((count) => count + 1);
  const collageReveal = useFirstReveal(settledPhotos >= photos.length);
  const copyReveal = useFirstReveal();

  return (
    <>
      <div className="about-collage" {...collageReveal}>
        {photos.map(({ id, src, alt }) => (
          <button
            key={id}
            type="button"
            aria-label={alt}
            aria-pressed={frontPhoto === id}
            onClick={() => setFrontPhoto(id)}
            className={`about-photo about-photo-${id}`}
          >
            <span className="about-photo-image">
              <Image
                src={withBasePath(`/images/${src}`)}
                alt=""
                fill
                loading="eager"
                onLoad={onPhotoSettled}
                onError={onPhotoSettled}
                sizes="(min-width: 768px) 300px, 55vw"
                draggable={false}
                className="object-cover"
              />
            </span>
            {id === "portrait" ? <Decoration name="flower-clip" /> : null}
            <Decoration name="gold-star" className="photo-star-first" />
            <Decoration name="gold-star" className="photo-star-second" />
          </button>
        ))}
        <Decoration name="sardines" />
        <Decoration name="pointer-mascot" />
      </div>

      <div className="about-copy" {...copyReveal}>
        <Decoration name="blue-stars" />
        <Decoration name="pink-rays" />
        <Decoration name="pink-star" />
        <Decoration name="cursor" />
        <p>
          Passionate about designing human-centred products that make complex tasks feel simple and intuitive.
          Throughout my design journey, a curiosity about human behaviour and the way people interact with
          technology has shaped my approach to creating thoughtful, meaningful experiences.
        </p>
        <p>
          Outside of design, you&apos;ll often find me discovering new cafés, exploring restaurants, or travelling
          somewhere new. A natural curiosity about the world and the people in it fuels my creativity and
          reinforces my belief that great design begins with empathy and a genuine desire to make everyday
          life a little better.
        </p>
        <a
          href="mailto:katherinewong219@gmail.com"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "min-h-11 justify-self-start rounded-[4px] border-accent bg-transparent px-5 text-accent hover:bg-accent-soft hover:text-accent",
          )}
        >
          Let&apos;s connect
        </a>
      </div>
    </>
  );
}

function Decoration({ name, className = "" }: { name: keyof typeof decorations; className?: string }) {
  const [width, height] = decorations[name];
  const [loaded, setLoaded] = useState(false);
  return (
    <Image
      src={withBasePath(`/images/portfolio/about-${name}.webp`)}
      alt=""
      width={width}
      height={height}
      loading="eager"
      onLoad={() => setLoaded(true)}
      data-loaded={loaded}
      draggable={false}
      className={`about-decoration about-decoration-${name} ${className}`}
    />
  );
}

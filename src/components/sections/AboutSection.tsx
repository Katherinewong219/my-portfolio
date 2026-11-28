"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const AboutContent = dynamic(() => import("./BehindTheCanvas").then((module) => module.BehindTheCanvas));

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || entered) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, [entered]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="portfolio-about"
      aria-labelledby="about-title"
      tabIndex={entered ? -1 : 0}
      onFocus={() => setEntered(true)}
    >
      <h2 id="about-title" className="sr-only">About Katherine</h2>
      {entered && <AboutContent />}
    </section>
  );
}

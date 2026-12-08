"use client";

import { useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import styles from "./Gallery.module.css";

const stills = [
  {
    index: "01",
    title: "The Quiet Fire",
    src: "/images/reference-bottle.jpg",
    alt: "The Mörkvik bottle, cork to base, on a black ground.",
    fit: "center center",
    crop: "cover",
  },
  {
    index: "02",
    title: "In the glass",
    src: "/images/03-glass-arc.webp",
    alt: "A warm arc of light along the curve of the bottle glass.",
    fit: "right center",
    crop: "cover",
  },
  {
    index: "03",
    title: "The cork",
    src: "/images/07-neck-detail.webp",
    alt: "Cork and glass neck of the Mörkvik bottle.",
    fit: "center 22%",
    crop: "cover",
  },
  {
    index: "04",
    title: "Toasted oak",
    src: "/images/05-oak-detail.webp",
    alt: "Charred oak with a warm highlight along the grain.",
    fit: "72% center",
    crop: "cover",
  },
  {
    index: "05",
    title: "The signature",
    src: "/images/06-label-detail.webp",
    alt: "The cream Mörkvik label, reading The Quiet Fire.",
    fit: "center top",
    crop: "contain",
  },
] as const;

export function Gallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !viewport || !track) return;

    let currentPin = false;
    let currentDistance = -1;

    const measure = () => {
      const wide = window.matchMedia("(min-width: 760px)").matches;
      const motionOk = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const pin = wide && motionOk;
      section.dataset.pinned = pin ? "true" : "false";
      const travel = Math.max(0, Math.round(track.scrollWidth - viewport.clientWidth));
      section.style.height = pin ? `${viewport.clientHeight + travel}px` : "auto";
      if (pin === currentPin && travel === currentDistance) return;
      currentPin = pin;
      currentDistance = travel;
      setPinned(pin);
      setDistance(travel);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (sectionRef.current?.dataset.pinned !== "true") return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft" && event.key !== "ArrowDown" && event.key !== "ArrowUp") {
      return;
    }
    event.preventDefault();
    const direction = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
    window.scrollBy({ top: direction * window.innerHeight * 0.7, behavior: "auto" });
  }

  return (
    <section ref={sectionRef} id="whisky" className={styles.section} data-pinned={pinned ? "true" : "false"}>
      <div
        ref={viewportRef}
        className={styles.viewport}
        tabIndex={0}
        role="region"
        aria-label="Five campaign stills. Scroll sideways, or use the arrow keys."
        onKeyDown={onKeyDown}
      >
        <motion.div ref={trackRef} className={styles.track} style={pinned ? { x } : { x: 0 }}>
          {stills.map((still) => (
            <figure key={still.index} className={styles.panel}>
              <img
                src={still.src}
                alt={still.alt}
                style={{ objectFit: still.crop, objectPosition: still.fit }}
                draggable={false}
              />
              <figcaption className={styles.caption}>
                <span className={styles.index}>{still.index}</span>
                <span className={styles.name}>{still.title}</span>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

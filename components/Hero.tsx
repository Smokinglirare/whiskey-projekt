"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import styles from "./Hero.module.css";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0.06, 0.9], [1, 0]);

  return (
    <section ref={ref} id="top" className={styles.hero}>
      <motion.div className={styles.stage} style={reduce ? undefined : { opacity }}>
        <picture className={styles.figure}>
          <source media="(max-width: 759px)" srcSet="/images/02-hero-mobile.webp" />
          <img
            src="/images/01-hero-wide.webp"
            alt="Mörkvik single malt in a dark bottle with a cream label and a cork."
            width={1600}
            height={900}
            fetchPriority="high"
          />
        </picture>
        <div className={styles.copy}>
          <p className={styles.kicker}>Mörkvik Distillery</p>
          <h1 className={styles.title}>The Quiet Fire</h1>
          <p className={styles.lede}>A single malt shaped by oak, smoke and time.</p>
          <a className={styles.more} href="#whisky">
            Explore the whisky ↓
          </a>
        </div>
      </motion.div>
    </section>
  );
}

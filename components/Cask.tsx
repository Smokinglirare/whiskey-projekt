"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import styles from "./Cask.module.css";

export function Cask() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.2"],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={ref} className={styles.cask} aria-label="The cask">
      <motion.div className={styles.stage} style={reduce ? undefined : { opacity }}>
        <img
          className={styles.media}
          src="/images/04-oak-arc.webp"
          alt="The lit rim of a toasted oak cask."
          width={1280}
          height={720}
        />
        <div className={styles.copy}>
          <p className={styles.kicker}>The cask</p>
          <h2 className={styles.title}>Held in the wood.</h2>
          <p className={styles.lede}>
            Toasted oak leads. Dried orange and dark honey follow, with a trace of peat on the finish.
          </p>
          <a className={styles.more} href="#top">
            Back to top ↑
          </a>
        </div>
      </motion.div>
    </section>
  );
}

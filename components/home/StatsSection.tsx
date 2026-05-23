"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import styles from "./StatsSection.module.css";

function useCountUp(target: number, duration: number, trigger: boolean) {
  const [count, setCount] = useState(0);
  const raf = useRef<number>(0);

  useEffect(() => {
    if (!trigger) return;
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [trigger, target, duration]);

  return count;
}

const stats = [
  { target: 1000, suffix: "+", label: "Students Guided", icon: "🎓", color: "#1E4DB7" },
  { target: 50, suffix: "+", label: "Partner Colleges", icon: "🏛️", color: "#F0A500" },
  { target: 98, suffix: "%", label: "Satisfaction Rate", icon: "⭐", color: "#6B4FBB" },
  { target: 100, suffix: "%", label: "Transparent Service", icon: "🛡️", color: "#10b981" },
];

function StatCard({ stat, inView, i }: { stat: typeof stats[0]; inView: boolean; i: number }) {
  const count = useCountUp(stat.target, 2, inView);
  return (
    <motion.div
      className={styles.stat}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: i * 0.15, duration: 0.5, type: "spring" }}
    >
      <div className={styles.statIcon} style={{ color: stat.color }}>{stat.icon}</div>
      <div className={styles.statNum} style={{ color: stat.color }}>
        {count}{stat.suffix}
      </div>
      <div className={styles.statLabel}>{stat.label}</div>
    </motion.div>
  );
}

export default function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section className={styles.section} id="stats" ref={ref}>
      <div className={styles.bgPattern} />
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="section-badge" style={{ background: "rgba(255,255,255,0.15)", color: "white", border: "1px solid rgba(255,255,255,0.3)" }}>✦ Our Numbers</span>
          <h2 className="heading-lg" style={{ color: "white" }}>Numbers That <span style={{ color: "var(--color-gold)" }}>Speak for Us</span></h2>
          <p className="section-subtitle" style={{ color: "rgba(255,255,255,0.75)" }}>Trusted by students and parents across Pune for years of genuine guidance.</p>
        </motion.div>

        <div className={styles.grid}>
          {stats.map((s, i) => (
            <StatCard key={s.label} stat={s} inView={inView} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaStar, FaChevronLeft, FaChevronRight, FaQuoteLeft } from "react-icons/fa";
import styles from "./TestimonialsSection.module.css";

const testimonials = [
  { name: "Rahul Sharma", college: "COEP Pune — Computer Engineering", type: "Student", text: "Bright Path Consultancy helped me secure admission in COEP! Their counselors guided me through the entire MHT-CET process and college selection. Without their support, I couldn't have made it. Truly the best in Pune!", rating: 5, emoji: "👨‍💻" },
  { name: "Priya Deshmukh", college: "B.J. Medical College — MBBS", type: "Student", text: "I was confused about which medical college to choose after NEET. The team at Bright Path gave me complete clarity about AIQ counseling and helped me secure a government MBBS seat. Forever grateful!", rating: 5, emoji: "👩‍⚕️" },
  { name: "Mrs. Sunita Patil", college: "Parent of Engineering Student", type: "Parent", text: "As a parent, I was very anxious about my son's admission process. Bright Path Consultancy made everything so smooth and transparent. They kept us informed at every step. Highly recommended to all parents!", rating: 5, emoji: "👩" },
  { name: "Arjun Kulkarni", college: "Symbiosis Institute of Technology — IT", type: "Student", text: "The path finder tool and counseling session helped me realize IT was the perfect branch for me. They helped me compare colleges and finalize SIT. The process was clear, honest, and very professional.", rating: 5, emoji: "👨‍🎓" },
  { name: "Mr. Suresh Jadhav", college: "Parent of MBBS Student", type: "Parent", text: "My daughter wanted to pursue MBBS and we were lost with so many options. Bright Path handled everything — from NEET counseling to final admission. They truly care about students' futures!", rating: 5, emoji: "👨" },
  { name: "Sneha Bhosale", college: "MIT College of Engineering — CS", type: "Student", text: "I had average marks but Bright Path found me the perfect college matching my score and budget. Their documentation support was excellent. No extra fees, completely transparent. 10/10 experience!", rating: 5, emoji: "👩‍💻" },
];

export default function TestimonialsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visible = [
    testimonials[current],
    testimonials[(current + 1) % testimonials.length],
    testimonials[(current + 2) % testimonials.length],
  ];

  return (
    <section className={`section ${styles.section}`} id="testimonials" ref={ref}>
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="section-badge">✦ Student Stories</span>
          <h2 className="heading-lg">What Our Students & Parents <span className="text-gradient">Say About Us</span></h2>
          <p className="section-subtitle">Real stories from real students and parents who trusted us with their futures.</p>
        </motion.div>

        <div className={styles.slider}>
          <div className={styles.cards}>
            <AnimatePresence mode="popLayout">
              {visible.map((t, i) => (
                <motion.div
                  key={`${t.name}-${current}-${i}`}
                  className={`${styles.card} ${i === 0 ? styles.cardFeatured : ""}`}
                  initial={{ opacity: 0, x: 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -60 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  <FaQuoteLeft className={styles.quoteIcon} />
                  <p className={styles.text}>&ldquo;{t.text}&rdquo;</p>
                  <div className={styles.stars}>
                    {Array(t.rating).fill(0).map((_, j) => <FaStar key={j} size={14} color="#F0A500" />)}
                  </div>
                  <div className={styles.author}>
                    <span className={styles.avatar}>{t.emoji}</span>
                    <div>
                      <div className={styles.name}>{t.name}</div>
                      <div className={styles.college}>{t.college}</div>
                    </div>
                    <span className={`${styles.typeBadge} ${t.type === "Parent" ? styles.parent : styles.student}`}>
                      {t.type}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className={styles.controls}>
            <button onClick={prev} className={styles.navBtn} aria-label="Previous">
              <FaChevronLeft />
            </button>
            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === current ? styles.dotActive : ""}`}
                  onClick={() => setCurrent(i)}
                  aria-label={`Go to ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className={styles.navBtn} aria-label="Next">
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

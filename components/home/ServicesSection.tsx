"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaUserTie, FaSearch, FaUniversity, FaHandshake, FaFileAlt } from "react-icons/fa";
import styles from "./ServicesSection.module.css";

const services = [
  {
    icon: FaUserTie,
    title: "Career Counseling",
    desc: "Discover the right career path for your future. Our expert counselors assess your interests, strengths, and goals to guide you perfectly.",
    color: "#1E4DB7",
    bg: "rgba(30, 77, 183, 0.07)",
  },
  {
    icon: FaSearch,
    title: "Exam Guidance",
    desc: "Expert guidance for NEET, JEE, MHT-CET, and other entrance exams. Strategy planning, mock tests, and score improvement tips.",
    color: "#F0A500",
    bg: "rgba(240, 165, 0, 0.07)",
  },
  {
    icon: FaUniversity,
    title: "College Selection",
    desc: "Best college options matching your score, location preference, and budget. Access our database of 50+ verified colleges across Maharashtra.",
    color: "#6B4FBB",
    bg: "rgba(107, 79, 187, 0.07)",
  },
  {
    icon: FaHandshake,
    title: "Admission Support",
    desc: "Complete end-to-end support from counseling to final admission. We guide you through every step of the admission process.",
    color: "#10b981",
    bg: "rgba(16, 185, 129, 0.07)",
  },
  {
    icon: FaFileAlt,
    title: "Documentation Help",
    desc: "Hassle-free document verification, application form filling, and submission. We ensure every document is correct and complete.",
    color: "#ef4444",
    bg: "rgba(239, 68, 68, 0.07)",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" as const },
  }),
};

export default function ServicesSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className={`section ${styles.section}`} id="services" ref={ref}>
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-badge">✦ Our Services</span>
          <h2 className="heading-lg">Everything You Need for <span className="text-gradient">Successful Admission</span></h2>
          <p className="section-subtitle">From career counseling to final admission — we support you at every step of the journey.</p>
        </motion.div>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              className={styles.card}
              custom={i}
              variants={cardVariants}
              initial="hidden"
              animate={inView ? "visible" : "hidden"}
              whileHover={{ y: -8, boxShadow: "0 20px 60px rgba(10,22,40,0.13)" }}
            >
              <div className={styles.iconWrap} style={{ background: s.bg }}>
                <s.icon style={{ color: s.color }} className={styles.icon} />
              </div>
              <h3 className={styles.title}>{s.title}</h3>
              <p className={styles.desc}>{s.desc}</p>
              <div className={styles.cardBar} style={{ background: s.color }} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

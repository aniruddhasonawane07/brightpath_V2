"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaUserCheck, FaBullseye, FaShieldAlt, FaNetworkWired, FaCheckDouble } from "react-icons/fa";
import styles from "./WhyChooseUsSection.module.css";

const features = [
  { icon: FaUserCheck, title: "Experienced Counselors", desc: "Our team has years of experience in college admissions across Maharashtra, helping thousands of students find their ideal path.", accent: "#1E4DB7" },
  { icon: FaBullseye, title: "Personalized Guidance", desc: "Every student is unique. We tailor our advice specifically to your interests, academic scores, and career goals.", accent: "#F0A500" },
  { icon: FaShieldAlt, title: "100% Transparent Process", desc: "No hidden charges, no false promises. We believe in complete transparency — what we say is exactly what we deliver.", accent: "#6B4FBB" },
  { icon: FaNetworkWired, title: "Strong College Network", desc: "Direct connections with 50+ top colleges across Maharashtra give you the best admission opportunities available.", accent: "#10b981" },
  { icon: FaCheckDouble, title: "End-to-End Support", desc: "From your first counseling session to final college admission — we are with you at every single step of the journey.", accent: "#ef4444" },
];

export default function WhyChooseUsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className={`section ${styles.section}`} id="why-us" ref={ref}>
      <div className="container">
        <div className={styles.inner}>

          {/* ── Left Panel ── */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className={styles.accentCard}>
              <div className={styles.accentIcon}>🏆</div>
              <h3>Pune&apos;s Most Trusted Consultancy</h3>
              <p>Guiding students and parents towards the right career decisions with honesty and expertise since day one.</p>
            </div>
            <div className={styles.statCards}>
              {[
                { n: "1000+", l: "Students Guided", c: "#1E4DB7" },
                { n: "50+",   l: "Partner Colleges", c: "#F0A500" },
                { n: "98%",   l: "Satisfaction Rate", c: "#6B4FBB" },
                { n: "100%",  l: "Transparent",       c: "#10b981" },
              ].map((s) => (
                <div key={s.l} className={styles.miniStat} style={{ borderColor: s.c }}>
                  <span className={styles.miniNum} style={{ color: s.c }}>{s.n}</span>
                  <span className={styles.miniLabel}>{s.l}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── Right Panel ── */}
          <div>
            <motion.div
              className="section-title"
              style={{ textAlign: "left" }}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <span className="section-badge">✦ Why Choose Us</span>
              <h2 className="heading-lg">Why Students &amp; Parents <span className="text-gradient">Trust Us</span></h2>
              <p className="section-subtitle" style={{ margin: "var(--space-4) 0 var(--space-8)", textAlign: "left" }}>
                We don&apos;t just guide admissions — we build futures with integrity and genuine care.
              </p>
            </motion.div>

            <div className={styles.featureList}>
              {features.map((f, i) => (
                <motion.div
                  key={f.title}
                  className={styles.feature}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ x: 6 }}
                >
                  <div className={styles.featureIcon} style={{ background: `${f.accent}18`, color: f.accent }}>
                    <f.icon />
                  </div>
                  <div>
                    <h4 className={styles.featureTitle}>{f.title}</h4>
                    <p className={styles.featureDesc}>{f.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import Link from "next/link";
import styles from "./AboutPage.module.css";

const timeline = [
  { year: "2020", title: "Founded", desc: "Bright Path Consultancy was established in Pune with a mission to simplify the complex college admission process for students." },
  { year: "2021", title: "First 100 Students", desc: "Within our first year, we successfully guided 100+ students into their dream colleges for Engineering and Medical courses." },
  { year: "2022", title: "Expanded Services", desc: "Added MBA, Pharmacy, and Diploma guidance. Partnered with 25+ colleges across Pune for direct admission support." },
  { year: "2023", title: "500+ Students Milestone", desc: "Crossed the 500 students milestone with a 98% satisfaction rate and expanded our team of expert counselors." },
  { year: "2024", title: "1000+ Success Stories", desc: "Reached 1000+ successfully guided students. Launched our digital Student Path Finder tool for self-assessment." },
  { year: "2025", title: "All Over Pune", desc: "Now serving students and parents all over Pune with a complete end-to-end admission support system." },
];

const values = [
  { icon: "🎯", title: "Student First", desc: "Every decision we make is guided by what is best for the student, not by commissions or partnerships." },
  { icon: "🤝", title: "Genuine Trust", desc: "We build long-term relationships with families. Honesty and transparency are at our core." },
  { icon: "💡", title: "Expert Knowledge", desc: "Deep expertise in Maharashtra's admission system, DTE, DMER, AIQ, and state counseling processes." },
  { icon: "❤️", title: "Personalized Care", desc: "We treat every student as our own child. No generic advice — every solution is tailored specifically." },
];

const counselors = [
  { name: "Senior Career Counselor", exp: "8+ Years Experience", spec: "Engineering Admissions Specialist", emoji: "👨‍💼" },
  { name: "Medical Admissions Expert", exp: "6+ Years Experience", spec: "NEET & MBBS Specialist", emoji: "👩‍⚕️" },
  { name: "Academic Counselor", exp: "5+ Years Experience", spec: "MBA & Diploma Guidance", emoji: "👩‍💼" },
];

export default function AboutPage() {
  const [heroRef, heroInView] = useInView({ triggerOnce: true });
  const [timeRef, timeInView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [valRef, valInView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div>
      {/* Hero Banner */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroBg} />
        <div className="container">
          <motion.div
            className={styles.heroContent}
            initial={{ opacity: 0, y: 40 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <Image src="/logo.png" alt="Bright Path Consultancy" width={100} height={100} className={styles.heroLogo} />
            <h1 className={styles.heroTitle}>About <span>Bright Path Consultancy</span></h1>
            <p className={styles.heroSub}>We are Pune&apos;s trusted partner in shaping successful careers through honest, personalized admission guidance.</p>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className={`section ${styles.vmSection}`}>
        <div className="container">
          <div className={styles.vmGrid}>
            <motion.div className={styles.vmCard} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
              <div className={styles.vmIcon}>🌟</div>
              <h2>Our Vision</h2>
              <p>To be Maharashtra&apos;s most trusted and student-centric educational consultancy — where every student gets the guidance they deserve to reach their full potential.</p>
            </motion.div>
            <motion.div className={styles.vmCard} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.15 }}>
              <div className={styles.vmIcon}>🎯</div>
              <h2>Our Mission</h2>
              <p>To simplify the complex admission process by providing honest, transparent, and personalized guidance — ensuring no student misses their dream college due to lack of information.</p>
            </motion.div>
            <motion.div className={styles.vmCard} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}>
              <div className={styles.vmIcon}>💫</div>
              <h2>Why We Started</h2>
              <p>We saw too many talented students missing out on great colleges due to confusing processes and misleading advice. Bright Path was born to change that — with integrity at its heart.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className={`section ${styles.valuesSection}`} ref={valRef}>
        <div className="container">
          <motion.div className="section-title" initial={{ opacity: 0, y: 20 }} animate={valInView ? { opacity: 1, y: 0 } : {}}>
            <span className="section-badge">✦ Our Philosophy</span>
            <h2 className="heading-lg">The Values That Drive <span className="text-gradient">Everything We Do</span></h2>
          </motion.div>
          <div className={styles.valuesGrid}>
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                className={styles.valueCard}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={valInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <span className={styles.valueIcon}>{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className={`section ${styles.timelineSection}`} ref={timeRef}>
        <div className="container">
          <motion.div className="section-title" initial={{ opacity: 0, y: 20 }} animate={timeInView ? { opacity: 1, y: 0 } : {}}>
            <span className="section-badge">✦ Our Journey</span>
            <h2 className="heading-lg">From Humble Beginnings to <span className="text-gradient">1000+ Success Stories</span></h2>
          </motion.div>
          <div className={styles.timeline}>
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                className={`${styles.timelineItem} ${i % 2 === 0 ? styles.left : styles.right}`}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={timeInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.12 }}
              >
                <div className={styles.timelineContent}>
                  <div className={styles.timelineYear}>{item.year}</div>
                  <h3 className={styles.timelineTitle}>{item.title}</h3>
                  <p className={styles.timelineDesc}>{item.desc}</p>
                </div>
                <div className={styles.timelineDot} />
              </motion.div>
            ))}
            <div className={styles.timelineLine} />
          </div>
        </div>
      </section>

      {/* Counselors */}
      <section className={`section ${styles.teamSection}`}>
        <div className="container">
          <div className="section-title">
            <span className="section-badge">✦ Our Team</span>
            <h2 className="heading-lg">Meet Our Expert <span className="text-gradient">Counselors</span></h2>
            <p className="section-subtitle">Experienced, dedicated professionals who are passionate about helping students succeed.</p>
          </div>
          <div className={styles.teamGrid}>
            {counselors.map((c, i) => (
              <motion.div
                key={c.name}
                className={styles.teamCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -8 }}
              >
                <div className={styles.teamAvatar}>{c.emoji}</div>
                <h3 className={styles.teamName}>{c.name}</h3>
                <div className={styles.teamExp}>{c.exp}</div>
                <div className={styles.teamSpec}>{c.spec}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className="container">
          <motion.div
            className={styles.ctaBox}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Find Your Dream College?</h2>
            <p>Let our expert counselors guide you to the perfect career path — completely personalized for you.</p>
            <div className={styles.ctaBtns}>
              <Link href="/path-finder" className="btn btn-gold">🎯 Use Path Finder</Link>
              <Link href="/contact" className="btn btn-white">📞 Book a Free Call</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

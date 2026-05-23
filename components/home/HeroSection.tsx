"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp, FaArrowRight, FaGraduationCap, FaUserMd, FaStar } from "react-icons/fa";
import { HiOutlineAcademicCap } from "react-icons/hi";
import styles from "./HeroSection.module.css";

const floatingCards = [
  { icon: "🎓", label: "1000+ Students Guided", color: "#1E4DB7" },
  { icon: "🏥", label: "NEET & Engineering", color: "#F0A500" },
  { icon: "⭐", label: "98% Satisfaction", color: "#6B4FBB" },
  { icon: "🏛️", label: "50+ Top Colleges", color: "#10b981" },
];

const MotionLink = motion(Link);

export default function HeroSection() {
  return (
    <section className={styles.hero} id="home">
      {/* Animated background */}
      <div className={styles.bg}>
        <div className={styles.bgOrb1} />
        <div className={styles.bgOrb2} />
        <div className={styles.bgOrb3} />
        <div className={styles.bgGrid} />
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Left Content */}
        <div className={styles.content}>
          {/* Badge */}
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className={styles.badgeDot} />
            <span>Trusted by 1000+ Students Across Pune</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className={styles.heading}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Your Dream College{" "}
            <span className={styles.headingAccent}>Starts Here</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            className={styles.subheading}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Expert Admission Guidance for{" "}
            <strong>Engineering &amp; MBBS Courses</strong> across Maharashtra.{" "}
            <em>Your Dream, Our Guidance.</em>
          </motion.p>

          {/* Stats row */}
          <motion.div
            className={styles.statRow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35 }}
          >
            {[
              { n: "1000+", l: "Students Guided" },
              { n: "50+", l: "Top Colleges" },
              { n: "98%", l: "Satisfaction Rate" },
            ].map((s) => (
              <div key={s.l} className={styles.statItem}>
                <span className={styles.statNum}>{s.n}</span>
                <span className={styles.statLabel}>{s.l}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <MotionLink
              href="/path-finder"
              className={`btn btn-primary ${styles.ctaPrimary}`}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <HiOutlineAcademicCap size={20} />
              Book Counseling
            </MotionLink>

            <MotionLink
              href="/courses"
              className={`btn btn-outline ${styles.ctaOutline}`}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore Courses
              <FaArrowRight size={14} />
            </MotionLink>

            <motion.a
              href="https://wa.me/918459606708?text=Hello!%20I%20need%20admission%20guidance."
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-whatsapp ${styles.ctaWA}`}
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaWhatsapp size={18} />
              WhatsApp Us
            </motion.a>
          </motion.div>

          {/* Trust row */}
          <motion.div
            className={styles.trustRow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className={styles.trustAvatars}>
              {["👨‍🎓", "👩‍⚕️", "👨‍💻", "👩‍🎓", "👨‍🔬"].map((e, i) => (
                <span key={i} className={styles.avatar}>{e}</span>
              ))}
            </div>
            <div>
              <div className={styles.stars}>
                {Array(5).fill(0).map((_, i) => <FaStar key={i} color="#F0A500" size={12} />)}
              </div>
              <span className={styles.trustText}>Trusted by students & parents all over Pune</span>
            </div>
          </motion.div>
        </div>

        {/* Right: Logo & Floating Cards */}
        <div className={styles.visual}>
          <motion.div
            className={styles.logoCard}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
          >
            <div className={styles.logoGlow} />
            <Image
              src="/logo.png"
              alt="Bright Path Consultancy"
              width={280}
              height={280}
              priority
              className={styles.logoImg}
            />
            <div className={styles.logoCardLabel}>
              <span>Your Dream, Our Guidance</span>
            </div>
          </motion.div>

          {/* Floating achievement cards */}
          {floatingCards.map((card, i) => (
            <motion.div
              key={card.label}
              className={`${styles.floatCard} ${styles[`float${i}`]}`}
              style={{ "--card-color": card.color } as React.CSSProperties}
              initial={{ opacity: 0, y: 20, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.15, type: "spring" }}
            >
              <span className={styles.floatIcon}>{card.icon}</span>
              <span className={styles.floatLabel}>{card.label}</span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className={styles.scrollHint}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className={styles.scrollLine} />
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}

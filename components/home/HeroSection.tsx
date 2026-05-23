"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { FaWhatsapp, FaStar } from "react-icons/fa";
import { LuArrowRight, LuGraduationCap, LuShieldCheck, LuUsers } from "react-icons/lu";
import styles from "./HeroSection.module.css";

const MotionLink = motion(Link);

const stats = [
  { n: "1000+", l: "Students Guided" },
  { n: "50+",   l: "Top Colleges" },
  { n: "98%",   l: "Satisfaction" },
];

const trustBadges = [
  { icon: LuGraduationCap, label: "NEET & JEE Experts" },
  { icon: LuShieldCheck, label: "100% Transparent" },
  { icon: LuUsers, label: "Parent Friendly" },
];

export default function HeroSection() {
  return (
    <section className={styles.hero} id="home">
      {/* Subtle background */}
      <div className={styles.bg}>
        <div className={styles.bgOrb1} />
        <div className={styles.bgOrb2} />
        <div className={styles.bgGrid} />
      </div>

      <div className={`container ${styles.inner}`}>
        {/* ── Left: Content ── */}
        <div className={styles.content}>
          {/* Top badge */}
          <motion.div
            className={styles.badge}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className={styles.badgeDot} />
            <span>Pune&apos;s Most Trusted Admission Consultancy</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className={styles.heading}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Your Dream College{" "}
            <span className={styles.headingAccent}>Starts Here</span>
          </motion.h1>

          {/* Sub text */}
          <motion.p
            className={styles.subheading}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Expert admission guidance for{" "}
            <strong>Engineering, MBBS, MBA &amp; Diploma</strong> courses across Maharashtra.{" "}
            <em>Personalized counseling for every student.</em>
          </motion.p>

          {/* Trust badges */}
          <motion.div
            className={styles.trustBadgesRow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            {trustBadges.map((b) => (
              <div key={b.label} className={styles.trustBadge}>
                <b.icon size={14} />
                <span>{b.label}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            className={styles.ctas}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <MotionLink
              href="/path-finder"
              className={`btn btn-primary ${styles.ctaPrimary}`}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <LuGraduationCap size={18} />
              Find My Path
            </MotionLink>

            <MotionLink
              href="/contact"
              className={`btn btn-outline ${styles.ctaOutline}`}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              Book Counseling
              <LuArrowRight size={16} />
            </MotionLink>

            <motion.a
              href="https://wa.me/918459606708?text=Hello!%20I%20need%20admission%20guidance."
              target="_blank"
              rel="noopener noreferrer"
              className={`btn btn-whatsapp ${styles.ctaWA}`}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaWhatsapp size={17} />
              WhatsApp Us
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            className={styles.statRow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {stats.map((s, i) => (
              <div key={s.l} className={styles.statItem}>
                <span className={styles.statNum}>{s.n}</span>
                <span className={styles.statLabel}>{s.l}</span>
                {i < stats.length - 1 && <div className={styles.statDivider} />}
              </div>
            ))}
          </motion.div>

          {/* Social proof */}
          <motion.div
            className={styles.trustRow}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className={styles.avatarStack}>
              {["👨‍🎓","👩‍⚕️","👨‍💻","👩‍🎓","👨"].map((e, i) => (
                <span key={i} className={styles.avatar}>{e}</span>
              ))}
            </div>
            <div className={styles.trustInfo}>
              <div className={styles.stars}>
                {Array(5).fill(0).map((_, i) => <FaStar key={i} color="#F59E0B" size={12} />)}
              </div>
              <span className={styles.trustText}>Trusted by students &amp; parents all over Pune</span>
            </div>
          </motion.div>
        </div>

        {/* ── Right: Premium Hero Image ── */}
        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Decorative shapes */}
          <div className={styles.visualDecorCircle} />
          <div className={styles.visualDecorDot1} />
          <div className={styles.visualDecorDot2} />

          {/* Image card */}
          <div className={styles.imageCard}>
            <Image
              src="/hero-image.png"
              alt="Students at Bright Path Consultancy — Engineering, MBBS and MBA guidance"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={styles.heroImage}
            />
            {/* Overlay gradient for text legibility */}
            <div className={styles.imageOverlay} />

            {/* Floating badge on image */}
            <div className={styles.imageBadge}>
              <LuShieldCheck size={18} color="#10b981" />
              <div>
                <div className={styles.imageBadgeTitle}>4.9 ★ on Google</div>
                <div className={styles.imageBadgeSub}>250+ happy families</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className={styles.scrollHint}
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className={styles.scrollLine} />
        <span>Scroll to explore</span>
      </motion.div>
    </section>
  );
}

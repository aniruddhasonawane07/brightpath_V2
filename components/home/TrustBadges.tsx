"use client";
import { motion } from "framer-motion";
import { LuStar } from "react-icons/lu";
import { FcGoogle } from "react-icons/fc";
import styles from "./TrustBadges.module.css";

const colleges = [
  "COEP Tech", "MIT Pune", "PICT Pune", "VIT Pune", "Symbiosis", 
  "BJ Medical", "AFMC Pune", "Fergusson", "Wadia College", "SP Pune Uni",
  "COEP Tech", "MIT Pune", "PICT Pune", "VIT Pune", "Symbiosis",
  "BJ Medical", "AFMC Pune", "Fergusson", "Wadia College", "SP Pune Uni",
];

export default function TrustBadges() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          {/* Google Rating Badge */}
          <motion.div
            className={styles.ratingCard}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className={styles.googleIcon}>
              <FcGoogle size={32} />
            </div>
            <div className={styles.ratingInfo}>
              <div className={styles.stars}>
                {[1,2,3,4,5].map(i => <LuStar key={i} fill="#F59E0B" color="#F59E0B" size={16} />)}
              </div>
              <div className={styles.ratingScore}>
                <strong>4.9 / 5</strong>
                <span>250+ Google Reviews</span>
              </div>
            </div>
          </motion.div>

          {/* Divider */}
          <div className={styles.divider} />

          {/* College Marquee */}
          <motion.div
            className={styles.marqueeWrap}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className={styles.marqueeLabel}>Students placed in</span>
            <div className={styles.marquee}>
              <div className={styles.marqueeTrack}>
                {colleges.map((name, i) => (
                  <div key={i} className={styles.collegePill}>
                    {name}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

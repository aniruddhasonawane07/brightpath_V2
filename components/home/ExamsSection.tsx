"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { LuStethoscope, LuSettings, LuLandmark, LuFlag, LuClipboardList } from "react-icons/lu";
import styles from "./ExamsSection.module.css";

const exams = [
  { name: "NEET", full: "National Eligibility cum Entrance Test", icon: LuStethoscope, color: "#ef4444", bg: "rgba(239,68,68,0.07)", desc: "For MBBS, BDS, BAMS & all medical courses. Most competitive entrance in India.", seats: "Medical Seats" },
  { name: "JEE", full: "Joint Entrance Examination (Main & Advanced)", icon: LuSettings, color: "#1E4DB7", bg: "rgba(30,77,183,0.07)", desc: "For NITs, IITs, and top engineering colleges across India.", seats: "Engineering Seats" },
  { name: "MHT-CET", full: "Maharashtra Common Entrance Test", icon: LuLandmark, color: "#F0A500", bg: "rgba(240,165,0,0.07)", desc: "Primary entrance for Engineering & Pharmacy admissions in Maharashtra.", seats: "State Engg Seats" },
  { name: "AIQ", full: "All India Quota Counseling", icon: LuFlag, color: "#10b981", bg: "rgba(16,185,129,0.07)", desc: "15% All India Quota seats in government medical and dental colleges.", seats: "Govt. Medical Seats" },
  { name: "State CET", full: "Maharashtra State CET (Various)", icon: LuClipboardList, color: "#6B4FBB", bg: "rgba(107,79,187,0.07)", desc: "For MBA-CET, MCA-CET, B.Ed-CET and other state-level professional courses.", seats: "Multiple Courses" },
];

export default function ExamsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className={`section ${styles.section}`} id="exams" ref={ref}>
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="section-badge">✦ Exams We Guide For</span>
          <h2 className="heading-lg">Expert Guidance for All Major <span className="text-gradient">Entrance Exams</span></h2>
          <p className="section-subtitle">We help you prepare, strategize, and qualify for every major entrance exam with confidence.</p>
        </motion.div>

        <div className={styles.grid}>
          {exams.map((exam, i) => (
            <motion.div
              key={exam.name}
              className={styles.card}
              style={{ "--exam-color": exam.color, "--exam-bg": exam.bg } as React.CSSProperties}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <div className={styles.cardTop}>
                <div className={styles.examIcon} style={{ background: exam.bg, color: exam.color }}>
                  <exam.icon size={28} strokeWidth={1.5} />
                </div>
                <div className={styles.seatsTag}>{exam.seats}</div>
              </div>
              <h3 className={styles.examName}>{exam.name}</h3>
              <p className={styles.examFull}>{exam.full}</p>
              <p className={styles.examDesc}>{exam.desc}</p>
              <div className={styles.cardFooter}>
                <span className={styles.guideBtn}>Get Guidance →</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

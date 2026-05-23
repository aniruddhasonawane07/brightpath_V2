"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import styles from "./CoursesPage.module.css";

const courses = [
  {
    id: "engineering",
    emoji: "⚙️",
    title: "Engineering Admissions",
    subtitle: "B.E. / B.Tech",
    color: "#1E4DB7",
    bg: "rgba(30,77,183,0.06)",
    overview: "Engineering offers the most diverse career options in India. With branches like CS, IT, AI/ML, Mechanical, Civil, and Electronics — there is a perfect fit for every student. Maharashtra has 350+ engineering colleges with thousands of seats.",
    eligibility: ["Passed 12th with Physics, Chemistry, Mathematics", "Minimum 45% aggregate (40% for reserved categories)", "Appeared in MHT-CET / JEE Main"],
    exams: ["MHT-CET (Primary)", "JEE Main", "JEE Advanced (for NITs/IITs)"],
    colleges: ["College of Engineering Pune (COEP)", "PICT Pune", "Symbiosis Institute of Technology", "MIT College of Engineering", "VIT Pune", "Sinhgad College of Engineering"],
    process: ["Appear for MHT-CET / JEE", "Check results & rank", "Register for DTE Maharashtra counseling", "Choose preferences & fill cap form", "Document verification", "Final admission & fee payment"],
    branches: ["Computer Science", "IT", "AI & ML", "Mechanical", "Civil", "Electronics & Telecom"],
  },
  {
    id: "mbbs",
    emoji: "🩺",
    title: "MBBS / Medical Admissions",
    subtitle: "MBBS, BDS, BAMS, BHMS",
    color: "#ef4444",
    bg: "rgba(239,68,68,0.06)",
    overview: "Medical is India's most prestigious and competitive field. NEET is the single entrance for all medical courses. Maharashtra has top government and private medical colleges. BAMS, BDS, and BHMS are excellent alternatives to MBBS.",
    eligibility: ["Passed 12th with Physics, Chemistry, Biology", "Minimum 50% aggregate (40% for reserved)", "Qualified NEET UG"],
    exams: ["NEET UG (Mandatory for all)", "AIQ Counseling", "DMER Maharashtra State Counseling"],
    colleges: ["B.J. Medical College Pune", "Dr. D.Y. Patil Medical College", "Bharati Vidyapeeth Medical College", "KIMS Karad", "Smt. Kashibai Navale Medical College"],
    process: ["Appear for NEET UG", "Check NEET result & cutoff", "Register on MCC for AIQ Counseling", "Register on DMER for State Quota", "Attend counseling rounds", "Document verification & admission"],
    branches: ["MBBS", "BDS (Dental)", "BAMS (Ayurvedic)", "BHMS (Homeopathic)", "BPT (Physiotherapy)", "B.Sc Nursing"],
  },
  {
    id: "mba",
    emoji: "📊",
    title: "MBA Admissions",
    subtitle: "MBA, PGDM",
    color: "#6B4FBB",
    bg: "rgba(107,79,187,0.06)",
    overview: "MBA opens doors to management roles across all industries. Maharashtra has some of India's best business schools. MAH-MBA CET is the primary entrance for state MBA seats. Top institutes like SIBM, PUMBA offer world-class education.",
    eligibility: ["Graduation in any discipline with 50% marks", "Appeared in MAH-MBA CET / CAT / CMAT"],
    exams: ["MAH-MBA CET (Primary for Maharashtra)", "CAT (National)", "CMAT", "XAT"],
    colleges: ["SIBM Pune (Symbiosis)", "PUMBA — University of Pune", "MIT-SOM Pune", "Balaji Institute", "Indira Institute of Management"],
    process: ["Complete graduation", "Appear for MAH-MBA CET / CAT", "Register on DTE for MBA counseling", "GD/PI rounds at colleges", "Final selection & admission"],
    branches: ["Marketing", "Finance", "HR", "Operations", "Business Analytics", "International Business"],
  },
  {
    id: "diploma",
    emoji: "🔧",
    title: "Diploma Admissions",
    subtitle: "Diploma in Engineering",
    color: "#10b981",
    bg: "rgba(16,185,129,0.06)",
    overview: "Diploma is an excellent choice for students who want to enter the technical field faster and at lower cost. After Diploma, students can pursue direct second-year B.E. through Lateral Entry — saving a year and cost.",
    eligibility: ["Passed 10th with minimum 35% marks", "No entrance exam required for most programs (merit-based)"],
    exams: ["MAH-Diploma CET (optional)", "10th merit-based for most colleges"],
    colleges: ["Government Polytechnic Pune", "Cusrow Wadia Institute", "Bhivarabai Sawant Polytechnic", "MMIT Polytechnic", "Marathwada Mitra Mandal's Polytechnic"],
    process: ["Complete 10th examination", "Apply on DTE portal", "Merit-based seat allotment", "Document verification", "Admission confirmation"],
    branches: ["Computer Engineering", "Mechanical Engineering", "Civil Engineering", "Electronics", "Electrical Engineering"],
  },
];

export default function CoursesPage() {
  const [active, setActive] = useState("engineering");
  const course = courses.find(c => c.id === active)!;

  return (
    <div>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className="container">
          <motion.div className={styles.heroContent} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1>Course Guidance & <span>Admission Support</span></h1>
            <p>Expert guidance for Engineering, MBBS, MBA, and Diploma admissions. Complete information in one place.</p>
          </motion.div>
        </div>
      </section>

      {/* Tab Selector */}
      <section className={styles.tabSection}>
        <div className="container">
          <div className={styles.tabs}>
            {courses.map(c => (
              <button
                key={c.id}
                className={`${styles.tab} ${active === c.id ? styles.tabActive : ""}`}
                style={active === c.id ? { borderColor: c.color, color: c.color, background: c.bg } : {}}
                onClick={() => setActive(c.id)}
              >
                <span>{c.emoji}</span>
                <span>{c.title}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Course Detail */}
      <section className={`section ${styles.detailSection}`}>
        <div className="container">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              className={styles.detail}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              {/* Header */}
              <div className={styles.detailHeader} style={{ borderColor: course.color }}>
                <div className={styles.detailEmoji} style={{ background: course.bg }}>{course.emoji}</div>
                <div>
                  <div className={styles.detailSubtitle} style={{ color: course.color }}>{course.subtitle}</div>
                  <h2 className={styles.detailTitle}>{course.title}</h2>
                </div>
              </div>

              {/* Overview */}
              <div className={styles.overviewCard}>
                <h3>📖 Overview</h3>
                <p>{course.overview}</p>
              </div>

              {/* Grid cards */}
              <div className={styles.detailGrid}>
                <div className={styles.detailCard}>
                  <h4>✅ Eligibility Criteria</h4>
                  <ul>
                    {course.eligibility.map(e => <li key={e}><span className={styles.bullet} style={{ background: course.color }} />{e}</li>)}
                  </ul>
                </div>
                <div className={styles.detailCard}>
                  <h4>📝 Entrance Exams</h4>
                  <div className={styles.examTags}>
                    {course.exams.map(e => <span key={e} className={styles.examTag} style={{ color: course.color, background: course.bg, borderColor: course.color }}>{e}</span>)}
                  </div>
                </div>
                <div className={styles.detailCard}>
                  <h4>🏛️ Popular Colleges</h4>
                  <ul>
                    {course.colleges.map(c => <li key={c}><span className={styles.bullet} style={{ background: course.color }} />{c}</li>)}
                  </ul>
                </div>
                <div className={styles.detailCard}>
                  <h4>🌿 Branches / Specializations</h4>
                  <div className={styles.branchTags}>
                    {course.branches.map(b => <span key={b} className={styles.branchTag}>{b}</span>)}
                  </div>
                </div>
              </div>

              {/* Process */}
              <div className={styles.processSection}>
                <h3>🗺️ Admission Process</h3>
                <div className={styles.processSteps}>
                  {course.process.map((p, i) => (
                    <div key={i} className={styles.processStep}>
                      <div className={styles.stepNum} style={{ background: course.color }}>{i + 1}</div>
                      <div className={styles.stepText}>{p}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className={styles.detailCta}>
                <Link href="/path-finder" className="btn btn-primary">🎯 Use Path Finder for {course.subtitle}</Link>
                <a href="https://wa.me/918459606708" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">💬 Ask on WhatsApp</a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}

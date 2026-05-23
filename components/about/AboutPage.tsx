"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import Link from "next/link";
import { 
  LuTarget, LuHandshake, LuLightbulb, LuHeart,
  LuStar, LuUsers, LuGraduationCap, LuBuilding2,
  LuArrowRight, LuBriefcase, LuStethoscope, LuBookOpen
} from "react-icons/lu";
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
  { icon: LuTarget, title: "Student First", desc: "Every decision we make is guided by what is best for the student, not by commissions or partnerships.", color: "#1E4DB7" },
  { icon: LuHandshake, title: "Genuine Trust", desc: "We build long-term relationships with families. Honesty and transparency are at our core.", color: "#10b981" },
  { icon: LuLightbulb, title: "Expert Knowledge", desc: "Deep expertise in Maharashtra's admission system, DTE, DMER, AIQ, and state counseling processes.", color: "#F0A500" },
  { icon: LuHeart, title: "Personalized Care", desc: "We treat every student as our own child. No generic advice — every solution is tailored specifically.", color: "#ef4444" },
];

const counselors = [
  { name: "Senior Career Counselor", exp: "8+ Years Experience", spec: "Engineering Admissions Specialist", icon: LuBriefcase, color: "#1E4DB7" },
  { name: "Medical Admissions Expert", exp: "6+ Years Experience", spec: "NEET & MBBS Specialist", icon: LuStethoscope, color: "#10b981" },
  { name: "Academic Counselor", exp: "5+ Years Experience", spec: "MBA & Diploma Guidance", icon: LuBookOpen, color: "#6B4FBB" },
];

const vmCards = [
  { icon: LuStar, color: "#F0A500", title: "Our Vision", desc: "To be Maharashtra's most trusted and student-centric educational consultancy — where every student gets the guidance they deserve to reach their full potential." },
  { icon: LuTarget, color: "#1E4DB7", title: "Our Mission", desc: "To simplify the complex admission process by providing honest, transparent, and personalized guidance — ensuring no student misses their dream college due to lack of information." },
  { icon: LuHeart, color: "#ef4444", title: "Why We Started", desc: "We saw too many talented students missing out on great colleges due to confusing processes and misleading advice. Bright Path was born to change that — with integrity at its heart." },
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
        <div className={styles.heroBgOrb} />
        <div className="container">
          <motion.div
            className={styles.heroContent}
            initial={{ opacity: 0, y: 40 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <Image src="/logo.png" alt="Bright Path Consultancy" width={90} height={90} className={styles.heroLogo} />
            <h1 className={styles.heroTitle}>About <span>Bright Path Consultancy</span></h1>
            <p className={styles.heroSub}>We are Pune&apos;s trusted partner in shaping successful careers through honest, personalized admission guidance.</p>
            <div className={styles.heroStats}>
              {[
                { icon: LuUsers, n: "1000+", l: "Students Guided" },
                { icon: LuBuilding2, n: "50+", l: "Partner Colleges" },
                { icon: LuStar, n: "98%", l: "Satisfaction Rate" },
                { icon: LuGraduationCap, n: "5+", l: "Years Experience" },
              ].map((s) => (
                <div key={s.l} className={styles.heroStat}>
                  <s.icon size={20} color="#F0A500" />
                  <span className={styles.heroStatNum}>{s.n}</span>
                  <span className={styles.heroStatLabel}>{s.l}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className={`section ${styles.vmSection}`}>
        <div className="container">
          <div className="section-title">
            <span className="section-badge">✦ Our Foundation</span>
            <h2 className="heading-lg">Built on <span className="text-gradient">Purpose & Integrity</span></h2>
          </div>
          <div className={styles.vmGrid}>
            {vmCards.map((c, i) => (
              <motion.div
                key={c.title}
                className={styles.vmCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
              >
                <div className={styles.vmIcon} style={{ background: `${c.color}14`, color: c.color }}>
                  <c.icon size={28} />
                </div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </motion.div>
            ))}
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
                initial={{ opacity: 0, y: 30 }}
                animate={valInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
              >
                <div className={styles.valueIcon} style={{ background: `${v.color}12`, color: v.color }}>
                  <v.icon size={28} />
                </div>
                <h3 className={styles.valueTitle}>{v.title}</h3>
                <p className={styles.valueDesc}>{v.desc}</p>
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
                transition={{ delay: i * 0.1 }}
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
                <div className={styles.teamAvatar} style={{ background: `${c.color}12`, borderColor: `${c.color}30` }}>
                  <c.icon size={40} color={c.color} strokeWidth={1.5} />
                </div>
                <h3 className={styles.teamName}>{c.name}</h3>
                <div className={styles.teamExp}>{c.exp}</div>
                <div className={styles.teamSpec}>{c.spec}</div>
                <div className={styles.teamRating}>
                  {[1,2,3,4,5].map(s => <LuStar key={s} fill="#F59E0B" color="#F59E0B" size={14} />)}
                </div>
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
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2>Ready to Find Your Dream College?</h2>
            <p>Let our expert counselors guide you to the perfect career path — completely personalized for you.</p>
            <div className={styles.ctaBtns}>
              <Link href="/path-finder" className="btn btn-gold">
                <LuTarget size={18} />
                Use Path Finder
              </Link>
              <Link href="/contact" className="btn btn-white">
                <LuArrowRight size={18} />
                Book a Free Call
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

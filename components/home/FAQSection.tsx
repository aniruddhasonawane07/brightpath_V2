"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { LuPlus, LuMinus, LuMessageCircle } from "react-icons/lu";
import styles from "./FAQSection.module.css";

const faqs = [
  { q: "What services does Bright Path Consultancy offer?", a: "We offer end-to-end admission guidance including career counseling, exam guidance (NEET, JEE, MHT-CET), college selection, admission support, and documentation assistance for Engineering, MBBS, MBA, Pharmacy, and Diploma courses." },
  { q: "How do I know which engineering branch is right for me?", a: "Our expert counselors assess your interests, aptitude, academic performance, and career goals. You can also use our Student Path Finder tool to get personalized branch recommendations based on your profile." },
  { q: "What is the difference between AIQ and State Quota admission?", a: "AIQ (All India Quota) consists of 15% of government medical and dental college seats filled at the national level through MCC. State Quota fills the remaining 85% of seats through state-level counseling (DMER in Maharashtra). We guide you through both processes." },
  { q: "Can I get admission with a low NEET/JEE score?", a: "Yes! Lower scores open opportunities in reputed private colleges, management quota seats, BAMS/BHMS/BPT for medical, and many excellent engineering colleges. We help you find the best fit for your score, budget, and goals — no student is turned away!" },
  { q: "Is there a fee for your counseling services?", a: "We believe in 100% transparent pricing. Our initial consultation is FREE. Fees for detailed guidance packages are discussed openly upfront, with no hidden charges. We always work in your best interest." },
  { q: "Do you help with documentation and verification?", a: "Absolutely! Documentation is one of the most confusing parts of admissions. We help with document checklist preparation, form filling, verification, and submission for all college application processes." },
  { q: "Which cities and colleges do you cover?", a: "We primarily serve students targeting colleges in Pune, Mumbai, Nashik, Nagpur, and other Maharashtra cities. We have direct connections with 50+ top colleges and can guide for colleges anywhere in Maharashtra and beyond." },
  { q: "How does the Student Path Finder work?", a: "Our Path Finder is an interactive multi-step tool where you input your career interest, academic scores, budget, and preferences. The system then generates personalized career path recommendations, suggested colleges, branches, and next steps — completely free!" },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className={`section ${styles.section}`} id="faq" ref={ref}>
      <div className="container">
        <div className={styles.inner}>
          <motion.div
            className={styles.left}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="section-badge">✦ FAQ</span>
            <h2 className="heading-lg">Frequently Asked <span className="text-gradient">Questions</span></h2>
            <p className={styles.leftDesc}>Have more questions? We&apos;re just a call or message away. Our team is always happy to help!</p>
            <a href="https://wa.me/918459606708" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" style={{ marginTop: "var(--space-5)" }}>
              <LuMessageCircle size={18} /> Ask on WhatsApp
            </a>
          </motion.div>

          <div className={styles.right} ref={ref}>
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                className={`${styles.item} ${open === i ? styles.itemOpen : ""}`}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.06 }}
              >
                <button
                  className={styles.question}
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span>{faq.q}</span>
                  <span className={styles.icon}>
                    {open === i ? <LuMinus size={18} /> : <LuPlus size={18} />}
                  </span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      className={styles.answer}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <p>{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

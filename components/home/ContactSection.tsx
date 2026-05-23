"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { submitInquiry } from "@/lib/db";
import styles from "./ContactSection.module.css";

const courses = ["Engineering Admissions", "MBBS Admissions", "MBA Guidance", "Diploma Admissions", "Career Counseling", "Other"];

export default function ContactSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", message: "", course_interest: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await submitInquiry(form);
      setStatus("success");
      setForm({ full_name: "", email: "", phone: "", message: "", course_interest: "" });
    } catch {
      setStatus("error");
    }
  };

  return (
    <section className={`section ${styles.section}`} id="contact" ref={ref}>
      <div className="container">
        <motion.div
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <span className="section-badge">✦ Get In Touch</span>
          <h2 className="heading-lg">Start Your Journey with a <span className="text-gradient">Free Consultation</span></h2>
          <p className="section-subtitle">Fill the form below and our expert counselors will contact you within 24 hours.</p>
        </motion.div>

        <div className={styles.inner}>
          {/* Info Panel */}
          <motion.div
            className={styles.infoPanel}
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h3 className={styles.infoPanelTitle}>Contact Information</h3>
            <p className={styles.infoPanelSub}>Reach out through any of these channels. We&apos;re always available for you!</p>

            <ul className={styles.contactList}>
              <li>
                <a href="tel:8459606708" className={styles.contactRow}>
                  <div className={styles.contactIcon} style={{ background: "rgba(30,77,183,0.12)", color: "var(--color-royal-blue)" }}><FaPhone /></div>
                  <div><div className={styles.contactLabel}>Phone</div><div className={styles.contactValue}>8459606708</div></div>
                </a>
              </li>
              <li>
                <a href="https://wa.me/918459606708" target="_blank" rel="noopener noreferrer" className={styles.contactRow}>
                  <div className={styles.contactIcon} style={{ background: "rgba(37,211,102,0.12)", color: "#25d366" }}><FaWhatsapp /></div>
                  <div><div className={styles.contactLabel}>WhatsApp</div><div className={styles.contactValue}>8459606708</div></div>
                </a>
              </li>
              <li>
                <a href="mailto:info@brightpathconsultancy.com" className={styles.contactRow}>
                  <div className={styles.contactIcon} style={{ background: "rgba(240,165,0,0.12)", color: "var(--color-gold-dark)" }}><FaEnvelope /></div>
                  <div><div className={styles.contactLabel}>Email</div><div className={styles.contactValue}>info@brightpathconsultancy.com</div></div>
                </a>
              </li>
              <li>
                <div className={styles.contactRow}>
                  <div className={styles.contactIcon} style={{ background: "rgba(107,79,187,0.12)", color: "var(--color-purple)" }}><FaMapMarkerAlt /></div>
                  <div><div className={styles.contactLabel}>Location</div><div className={styles.contactValue}>All Over Pune, Maharashtra</div></div>
                </div>
              </li>
            </ul>

            <div className={styles.mapWrapper}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d242197.41642781854!2d73.72152775!3d18.5245649!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bf2e67461101%3A0x828d43bf9d9ee343!2sPune%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin"
                width="100%"
                height="180"
                style={{ border: 0, borderRadius: "12px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bright Path Consultancy - Pune Location"
              />
              <a
                href="https://www.google.com/maps/place/Pune,+Maharashtra"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.mapLink}
              >
                <FaMapMarkerAlt /> Open in Google Maps →
              </a>
            </div>

            <div className={styles.waBlock}>
              <a href="https://wa.me/918459606708?text=Hello!%20I%20need%20admission%20guidance." target="_blank" rel="noopener noreferrer" className={`btn btn-whatsapp ${styles.waBtn}`}>
                <FaWhatsapp size={20} />
                Chat on WhatsApp Now
              </a>
            </div>
          </motion.div>

          {/* Form Panel */}
          <motion.div
            className={styles.formPanel}
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className={styles.formTitle}>Send Us an Inquiry</h3>

            {status === "success" ? (
              <div className={styles.successMsg}>
                <span className={styles.successIcon}>✅</span>
                <h4>Inquiry Sent Successfully!</h4>
                <p>Thank you! Our counselor will contact you within 24 hours. You can also reach us directly on WhatsApp for faster response.</p>
                <button onClick={() => setStatus("idle")} className="btn btn-primary" style={{ marginTop: "var(--space-4)" }}>
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label className="form-label" htmlFor="full_name">Full Name *</label>
                    <input id="full_name" name="full_name" className="form-input" placeholder="Your full name" value={form.full_name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="phone">Phone Number *</label>
                    <input id="phone" name="phone" type="tel" className="form-input" placeholder="Your mobile number" value={form.phone} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input id="email" name="email" type="email" className="form-input" placeholder="your@email.com" value={form.email} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="course_interest">Course Interest</label>
                  <select id="course_interest" name="course_interest" className="form-input" value={form.course_interest} onChange={handleChange}>
                    <option value="">Select a course...</option>
                    {courses.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea id="message" name="message" className="form-input form-textarea" placeholder="Tell us about your goals and requirements..." value={form.message} onChange={handleChange} />
                </div>
                {status === "error" && (
                  <div className={styles.errorMsg}>Something went wrong. Please try again or contact us on WhatsApp.</div>
                )}
                <button type="submit" className={`btn btn-primary ${styles.submitBtn}`} disabled={status === "loading"}>
                  {status === "loading" ? "Sending..." : "Send Inquiry →"}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

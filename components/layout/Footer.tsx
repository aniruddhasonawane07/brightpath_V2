"use client";
import Link from "next/link";
import Image from "next/image";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";
import { LuClock } from "react-icons/lu";
import styles from "./Footer.module.css";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/courses", label: "Courses" },
  { href: "/path-finder", label: "Path Finder" },
  { href: "/contact", label: "Contact" },
];

const services = [
  "Engineering Admissions",
  "MBBS Admissions",
  "Career Counseling",
  "MBA Guidance",
  "Exam Guidance (NEET/JEE)",
  "Documentation Help",
];

const exams = ["NEET", "JEE Main & Advanced", "MHT-CET", "AIQ", "State CET"];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      {/* Main Footer */}
      <div className={`container ${styles.main}`}>
        {/* Brand Column */}
        <div className={styles.brand}>
          <Link href="/" className={styles.logo}>
            <Image src="/logo.png" alt="Bright Path Consultancy" width={56} height={56} />
            <div>
              <span className={styles.logoName}>Bright Path</span>
              <span className={styles.logoTag}>Consultancy</span>
            </div>
          </Link>
          <p className={styles.tagline}>Your Dream, Our Guidance</p>
          <p className={styles.desc}>
            Expert admission guidance for Engineering, MBBS, MBA & Diploma courses.
            Helping students across Pune find their ideal career path.
          </p>
          <div className={styles.socials}>
            <a href={`https://wa.me/918459606708`} target="_blank" rel="noopener noreferrer" className={`${styles.social} ${styles.whatsapp}`} aria-label="WhatsApp">
              <FaWhatsapp />
            </a>
            <a href="https://www.instagram.com/brightpath_consultancy_?utm_source=qr" target="_blank" rel="noopener noreferrer" className={`${styles.social} ${styles.instagram}`} aria-label="Instagram">
              <FaInstagram />
            </a>
            <a href="#" className={`${styles.social} ${styles.facebook}`} aria-label="Facebook">
              <FaFacebook />
            </a>
            <a href="#" className={`${styles.social} ${styles.linkedin}`} aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  <span className={styles.linkArrow}>→</span> {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className={styles.col}>
          <h3 className={styles.colTitle}>Our Services</h3>
          <ul className={styles.linkList}>
            {services.map((s) => (
              <li key={s}>
                <span className={styles.serviceItem}>
                  <span className={styles.linkArrow}>✓</span> {s}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.col}>
          <h3 className={styles.colTitle}>Contact Us</h3>
          <ul className={styles.contactList}>
            <li>
              <a href="tel:8459606708" className={styles.contactItem}>
                <FaPhone className={styles.contactIcon} />
                <span>8459606708</span>
              </a>
            </li>
            <li>
              <a href={`https://wa.me/918459606708`} target="_blank" rel="noopener noreferrer" className={styles.contactItem}>
                <FaWhatsapp className={styles.contactIcon} />
                <span>WhatsApp Us</span>
              </a>
            </li>
            <li>
              <a href="mailto:info@brightpathconsultancy.com" className={styles.contactItem}>
                <FaEnvelope className={styles.contactIcon} />
                <span>info@brightpathconsultancy.com</span>
              </a>
            </li>
            <li>
              <div className={styles.contactItem}>
                <FaMapMarkerAlt className={styles.contactIcon} />
                <span>All Over Pune, Maharashtra</span>
              </div>
            </li>
            <li>
              <div className={styles.contactItem}>
                <LuClock className={styles.contactIcon} size={14} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: "var(--text-xs)", color: "rgba(255,255,255,0.9)" }}>Office Hours</div>
                  <div style={{ fontSize: "var(--text-xs)" }}>Mon–Sat: 10am – 7pm</div>
                  <div style={{ fontSize: "var(--text-xs)" }}>Sun: 11am – 4pm</div>
                </div>
              </div>
            </li>
          </ul>
          {/* Exams */}
          <h4 className={styles.examTitle}>Exams We Guide For</h4>
          <div className={styles.examTags}>
            {exams.map((e) => (
              <span key={e} className={styles.examTag}>{e}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p className={styles.copyright}>
              © {year} Bright Path Consultancy. All rights reserved.
            </p>
            <p className={styles.moto}>
              <span className={styles.heart}>✦</span> Guiding Dreams. Building Futures.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";
import { FaWhatsapp } from "react-icons/fa";
import styles from "./WhatsAppButton.module.css";

export default function WhatsAppButton() {
  const phone = "918459606708";
  const message = "Hello! I want personalized guidance for college admissions. Please help me.";
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.btn}
      aria-label="Chat on WhatsApp"
      id="whatsapp-float-btn"
    >
      <span className={styles.ring} />
      <span className={styles.ring2} />
      <FaWhatsapp className={styles.icon} />
      <span className={styles.tooltip}>Chat with Us!</span>
    </a>
  );
}

"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenu, HiX } from "react-icons/hi";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/courses", label: "Courses" },
  { href: "/path-finder", label: "Path Finder" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const isAdmin = pathname.startsWith("/admin");
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll(); // set initial state
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  if (isAdmin) return null;

  const isTransparent = isHome && !scrolled;

  return (
    <>
      <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ""} ${isTransparent ? styles.transparent : ""}`}>
        <div className={`container ${styles.inner}`}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <Image src="/logo.png" alt="Bright Path Consultancy" width={48} height={48} priority />
            <div className={styles.logoText}>
              <span className={styles.logoMain}>Bright Path</span>
              <span className={styles.logoSub}>Consultancy</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className={styles.desktopNav}>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`${styles.navLink} ${pathname === link.href ? styles.active : ""}`}
              >
                {link.label}
                {pathname === link.href && (
                  <motion.span className={styles.activeBar} layoutId="activeBar" />
                )}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className={styles.ctaGroup}>
            <Link href="/path-finder" className={`btn btn-gold ${styles.ctaBtn}`}>
              Find My Path
            </Link>
            <button
              className={styles.hamburger}
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className={styles.overlay}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className={styles.drawer}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 300 }}
            >
              <div className={styles.drawerHeader}>
                <Image src="/logo.png" alt="Logo" width={40} height={40} />
                <div className={styles.logoText}>
                  <span className={styles.logoMain}>Bright Path</span>
                  <span className={styles.logoSub}>Consultancy</span>
                </div>
                <button onClick={() => setMobileOpen(false)} className={styles.closeBtn}>
                  <HiX size={22} />
                </button>
              </div>
              <nav className={styles.drawerNav}>
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                  >
                    <Link
                      href={link.href}
                      className={`${styles.drawerLink} ${pathname === link.href ? styles.drawerActive : ""}`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>
              <div className={styles.drawerFooter}>
                <Link href="/path-finder" className="btn btn-gold" style={{ width: "100%", justifyContent: "center" }}>
                  Find My Path
                </Link>
                <a href="tel:8459606708" className="btn btn-outline" style={{ width: "100%", justifyContent: "center" }}>
                  Call: 8459606708
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

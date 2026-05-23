"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  generateRecommendation,
  BRANCH_OPTIONS,
  CITY_OPTIONS,
  BUDGET_OPTIONS,
  CATEGORY_OPTIONS,
  type PathFinderInput,
  type Recommendation,
} from "@/lib/pathfinderLogic";
import { submitPathFinder } from "@/lib/db";
import styles from "./PathFinderPage.module.css";

const TOTAL_STEPS = 6;

const CAREER_OPTIONS = [
  { value: "Engineering", emoji: "⚙️", label: "Engineering", sub: "B.E. / B.Tech" },
  { value: "MBBS", emoji: "🩺", label: "MBBS / Medical", sub: "MBBS, BDS, BAMS" },
  { value: "MBA", emoji: "📊", label: "MBA", sub: "Management" },
  { value: "Pharmacy", emoji: "💊", label: "Pharmacy", sub: "B.Pharm, D.Pharm" },
  { value: "Architecture", emoji: "🏛️", label: "Architecture", sub: "B.Arch" },
  { value: "Diploma", emoji: "🔧", label: "Diploma", sub: "Polytechnic" },
  { value: "Undecided", emoji: "🤔", label: "Undecided", sub: "Help me decide!" },
];

type FormData = {
  careerInterest: string;
  preferredCity: string;
  preferredColleges: string[];
  preferredBranch: string;
  tenth: string;
  twelfth: string;
  entranceExam: string;
  examScore: string;
  category: string;
  budgetRange: string;
  fullName: string;
  mobile: string;
  email: string;
  parentContact: string;
};

const initialForm: FormData = {
  careerInterest: "",
  preferredCity: "",
  preferredColleges: [],
  preferredBranch: "",
  tenth: "",
  twelfth: "",
  entranceExam: "",
  examScore: "",
  category: "",
  budgetRange: "",
  fullName: "",
  mobile: "",
  email: "",
  parentContact: "",
};

// ── Per-step validation ───────────────────────────────────────────
function validateStep(step: number, form: FormData): string | null {
  switch (step) {
    case 1:
      if (!form.careerInterest) return "Please select a career field to continue.";
      return null;
    case 2:
      if (!form.preferredCity) return "Please select a preferred city to continue.";
      return null;
    case 3:
      // Colleges are optional — always valid
      return null;
    case 4:
      // Branch is optional for undecided — always valid
      return null;
    case 5:
      if (!form.tenth) return "Please enter your 10th percentage.";
      if (parseFloat(form.tenth) < 0 || parseFloat(form.tenth) > 100)
        return "10th percentage must be between 0 and 100.";
      if (!form.twelfth) return "Please enter your 12th percentage.";
      if (parseFloat(form.twelfth) < 0 || parseFloat(form.twelfth) > 100)
        return "12th percentage must be between 0 and 100.";
      return null;
    case 6:
      if (!form.fullName.trim()) return "Please enter your full name.";
      if (!form.mobile.trim()) return "Please enter your mobile number.";
      if (!/^\d{10}$/.test(form.mobile.trim()))
        return "Please enter a valid 10-digit mobile number.";
      return null;
    default:
      return null;
  }
}

// ── Step Indicator ────────────────────────────────────────────────
function StepIndicator({ step }: { step: number }) {
  return (
    <div className={styles.steps}>
      {Array.from({ length: TOTAL_STEPS }, (_, i) => (
        <div key={i} className={styles.stepWrapper}>
          <div
            className={`${styles.stepDot}
              ${i < step - 1 ? styles.stepDone : ""}
              ${i === step - 1 ? styles.stepActive : ""}`}
          >
            {i < step - 1 ? "✓" : i + 1}
          </div>
          {i < TOTAL_STEPS - 1 && (
            <div className={`${styles.stepLine} ${i < step - 1 ? styles.stepLineDone : ""}`} />
          )}
        </div>
      ))}
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────
export default function PathFinderPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormData>(initialForm);
  const [result, setResult] = useState<Recommendation | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const set = (key: keyof FormData, val: string | string[]) => {
    setForm((prev) => ({ ...prev, [key]: val }));
    setValidationError(null); // clear error when user interacts
  };

  const handleNext = () => {
    const err = validateStep(step, form);
    if (err) {
      setValidationError(err);
      return;
    }
    setValidationError(null);
    setStep((s) => s + 1);
  };

  const handleSubmit = async () => {
    const err = validateStep(6, form);
    if (err) { setValidationError(err); return; }

    setSubmitting(true);
    setSaveError(false);

    const input: PathFinderInput = {
      careerInterest: form.careerInterest,
      preferredCity: form.preferredCity,
      preferredColleges: form.preferredColleges,
      preferredBranch: form.preferredBranch,
      tenth: parseFloat(form.tenth) || 0,
      twelfth: parseFloat(form.twelfth) || 0,
      entranceExam: form.entranceExam,
      examScore: parseFloat(form.examScore) || 0,
      category: form.category,
      budgetRange: form.budgetRange,
    };

    const rec = generateRecommendation(input);
    setResult(rec);

    // Map camelCase → snake_case for Supabase columns
    try {
      await submitPathFinder({
        career_interest: form.careerInterest,
        preferred_city: form.preferredCity,
        preferred_colleges: form.preferredColleges,
        preferred_branch: form.preferredBranch,
        tenth: form.tenth,
        twelfth: form.twelfth,
        entrance_exam: form.entranceExam,
        exam_score: form.examScore,
        category: form.category,
        budget_range: form.budgetRange,
        full_name: form.fullName,
        mobile: form.mobile,
        email: form.email,
        parent_contact: form.parentContact,
        recommendation: rec,
      });
    } catch {
      setSaveError(true); // silent but flag it
    }

    setSubmitting(false);
    setStep(7);
  };

  const branches = BRANCH_OPTIONS[form.careerInterest] || [];

  const pageVariants = {
    initial: { opacity: 0, x: 40 },
    enter: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -40 },
  };

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerBg} />
        <div className="container">
          <div className={styles.headerInner}>
            <Image src="/logo.png" alt="Bright Path" width={64} height={64} className={styles.headerLogo} />
            <h1 className={styles.headerTitle}>Find Your Ideal Career Path</h1>
            <p className={styles.headerSub}>
              Answer a few questions and we will guide you towards the right career and college options.
            </p>
          </div>
        </div>
      </div>

      {/* Form */}
      {step <= 6 && (
        <div className={styles.formWrapper}>
          <div className="container">
            <div className={styles.formCard}>
              {/* Step indicator */}
              <div className={styles.stepHeader}>
                <StepIndicator step={step} />
                <div className={styles.stepLabel}>
                  Step {step} of {TOTAL_STEPS}
                </div>
                <div className={styles.progressBar}>
                  <motion.div
                    className={styles.progressFill}
                    animate={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  variants={pageVariants}
                  initial="initial"
                  animate="enter"
                  exit="exit"
                  transition={{ duration: 0.35 }}
                  className={styles.stepContent}
                >
                  {/* ── STEP 1 — Career Interest ── */}
                  {step === 1 && (
                    <div>
                      <h2 className={styles.stepTitle}>What field are you interested in?</h2>
                      <p className={styles.stepDesc}>Choose the career stream that excites you most.</p>
                      <div className={styles.optionGrid}>
                        {CAREER_OPTIONS.map((opt) => (
                          <motion.button
                            key={opt.value}
                            className={`${styles.optionCard} ${form.careerInterest === opt.value ? styles.optionCardSelected : ""}`}
                            onClick={() => set("careerInterest", opt.value)}
                            whileHover={{ scale: 1.03, y: -3 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            <span className={styles.optionEmoji}>{opt.emoji}</span>
                            <span className={styles.optionLabel}>{opt.label}</span>
                            <span className={styles.optionSub}>{opt.sub}</span>
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── STEP 2 — City ── */}
                  {step === 2 && (
                    <div>
                      <h2 className={styles.stepTitle}>Which city do you prefer?</h2>
                      <p className={styles.stepDesc}>Select your preferred college location.</p>
                      <div className={styles.cityGrid}>
                        {CITY_OPTIONS.map((city) => (
                          <motion.button
                            key={city}
                            className={`${styles.cityBtn} ${form.preferredCity === city ? styles.cityBtnSelected : ""}`}
                            onClick={() => set("preferredCity", city)}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.97 }}
                          >
                            {city}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ── STEP 3 — Colleges (optional) ── */}
                  {step === 3 && (
                    <div>
                      <h2 className={styles.stepTitle}>Any college preferences?</h2>
                      <p className={styles.stepDesc}>
                        Type a college name and press <strong>Enter</strong> to add it. This step is optional.
                      </p>
                      <div className="form-group">
                        <label className="form-label">Add Preferred College(s)</label>
                        <div className={styles.collegeInput}>
                          <input
                            className="form-input"
                            placeholder="e.g. COEP Pune, PICT Pune..."
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === ",") {
                                const val = (e.target as HTMLInputElement).value.trim();
                                if (val) {
                                  set("preferredColleges", [...form.preferredColleges, val]);
                                  (e.target as HTMLInputElement).value = "";
                                }
                                e.preventDefault();
                              }
                            }}
                          />
                          <span className={styles.inputHint}>Press Enter to add each college</span>
                        </div>
                      </div>
                      {form.preferredColleges.length > 0 && (
                        <div className={styles.collegeTags}>
                          {form.preferredColleges.map((c, i) => (
                            <span key={i} className={styles.collegeTag}>
                              {c}
                              <button
                                onClick={() =>
                                  set(
                                    "preferredColleges",
                                    form.preferredColleges.filter((_, j) => j !== i)
                                  )
                                }
                              >
                                ×
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      <p className={styles.skipNote}>
                        💡 You can skip this step if you don&apos;t have preferences yet.
                      </p>
                    </div>
                  )}

                  {/* ── STEP 4 — Branch (optional for undecided) ── */}
                  {step === 4 && (
                    <div>
                      <h2 className={styles.stepTitle}>Which branch or department?</h2>
                      <p className={styles.stepDesc}>
                        {form.careerInterest === "Undecided" || !branches.length
                          ? "Our counselors will help you decide! You can proceed to the next step."
                          : "Select your preferred specialization. You can skip if undecided."}
                      </p>
                      {branches.length > 0 ? (
                        <div className={styles.branchGrid}>
                          {branches.map((b) => (
                            <motion.button
                              key={b}
                              className={`${styles.branchBtn} ${form.preferredBranch === b ? styles.branchBtnSelected : ""}`}
                              onClick={() =>
                                set("preferredBranch", form.preferredBranch === b ? "" : b)
                              }
                              whileHover={{ scale: 1.03 }}
                            >
                              {b}
                            </motion.button>
                          ))}
                        </div>
                      ) : (
                        <div className={styles.undecidedNote}>
                          <span>🎯</span>
                          <p>
                            No worries! Our counselors will assess your interests and suggest the perfect
                            branch for you during your personalized session.
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* ── STEP 5 — Academics ── */}
                  {step === 5 && (
                    <div>
                      <h2 className={styles.stepTitle}>Tell us about your academics</h2>
                      <p className={styles.stepDesc}>
                        This helps us give you accurate college recommendations.
                      </p>
                      <div className={styles.academicsGrid}>
                        <div className="form-group">
                          <label className="form-label">10th Percentage *</label>
                          <input
                            className="form-input"
                            type="number"
                            min="0"
                            max="100"
                            placeholder="e.g. 85"
                            value={form.tenth}
                            onChange={(e) => set("tenth", e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">12th Percentage *</label>
                          <input
                            className="form-input"
                            type="number"
                            min="0"
                            max="100"
                            placeholder="e.g. 78"
                            value={form.twelfth}
                            onChange={(e) => set("twelfth", e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Entrance Exam</label>
                          <select
                            className="form-input"
                            value={form.entranceExam}
                            onChange={(e) => set("entranceExam", e.target.value)}
                          >
                            <option value="">Select exam...</option>
                            {["NEET", "JEE", "MHT-CET", "MAH-MBA CET", "Not appeared yet", "Other"].map(
                              (e) => (
                                <option key={e} value={e}>
                                  {e}
                                </option>
                              )
                            )}
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Exam Score</label>
                          <input
                            className="form-input"
                            type="number"
                            placeholder="e.g. 150"
                            value={form.examScore}
                            onChange={(e) => set("examScore", e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Category</label>
                          <select
                            className="form-input"
                            value={form.category}
                            onChange={(e) => set("category", e.target.value)}
                          >
                            <option value="">Select category...</option>
                            {CATEGORY_OPTIONS.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div className="form-group">
                          <label className="form-label">Annual Budget Range</label>
                          <select
                            className="form-input"
                            value={form.budgetRange}
                            onChange={(e) => set("budgetRange", e.target.value)}
                          >
                            <option value="">Select budget...</option>
                            {BUDGET_OPTIONS.map((b) => (
                              <option key={b} value={b}>
                                {b}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* ── STEP 6 — Contact ── */}
                  {step === 6 && (
                    <div>
                      <h2 className={styles.stepTitle}>Almost there! Your contact details</h2>
                      <p className={styles.stepDesc}>
                        We&apos;ll use this to share your personalized results and connect with you.
                      </p>
                      <div className={styles.contactGrid}>
                        <div className="form-group">
                          <label className="form-label">Full Name *</label>
                          <input
                            className="form-input"
                            placeholder="Your full name"
                            value={form.fullName}
                            onChange={(e) => set("fullName", e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Mobile Number *</label>
                          <input
                            className="form-input"
                            type="tel"
                            placeholder="10-digit mobile number"
                            value={form.mobile}
                            onChange={(e) => set("mobile", e.target.value)}
                            maxLength={10}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Email Address</label>
                          <input
                            className="form-input"
                            type="email"
                            placeholder="your@email.com"
                            value={form.email}
                            onChange={(e) => set("email", e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label className="form-label">Parent&apos;s Contact Number</label>
                          <input
                            className="form-input"
                            type="tel"
                            placeholder="Parent mobile (optional)"
                            value={form.parentContact}
                            onChange={(e) => set("parentContact", e.target.value)}
                            maxLength={10}
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Validation Error Banner */}
              <AnimatePresence>
                {validationError && (
                  <motion.div
                    className={styles.validationError}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                  >
                    ⚠️ {validationError}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Navigation */}
              <div className={styles.navBtns}>
                {step > 1 && (
                  <button
                    className={`btn btn-outline ${styles.backBtn}`}
                    onClick={() => {
                      setValidationError(null);
                      setStep((s) => s - 1);
                    }}
                  >
                    ← Back
                  </button>
                )}
                {step < 6 ? (
                  <motion.button
                    className={`btn btn-primary ${styles.nextBtn}`}
                    onClick={handleNext}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    Next Step →
                  </motion.button>
                ) : (
                  <motion.button
                    className={`btn btn-gold ${styles.nextBtn}`}
                    onClick={handleSubmit}
                    disabled={submitting}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                  >
                    {submitting ? "⏳ Processing..." : "🎯 Find My Path!"}
                  </motion.button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Result Page */}
      {step === 7 && result && (
        <div className={styles.resultWrapper}>
          <div className="container">
            <motion.div
              className={styles.resultCard}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
            >
              {/* Result Header */}
              <div className={styles.resultHeader}>
                <div className={styles.resultCheck}>🎉</div>
                <h2>Your Career Path is Ready, {form.fullName || "Student"}!</h2>
                <p>Based on your responses, here are your personalized recommendations.</p>
                {saveError && (
                  <div className={styles.saveErrorNote}>
                    ⚠️ Note: There was an issue saving your data. Please screenshot your results or contact us directly.
                  </div>
                )}
              </div>

              {/* Suitability Badge */}
              <div className={`${styles.suitBadge} ${styles[`suit${result.suitability}`]}`}>
                <span>Profile Match: {result.suitability}</span>
              </div>

              {/* Career Path */}
              <div className={styles.resultSection}>
                <h3>🎯 Recommended Career Path</h3>
                <div className={styles.pathCard}>{result.careerPath}</div>
              </div>

              {/* Suggested Branches */}
              <div className={styles.resultSection}>
                <h3>🌿 Recommended Branches / Courses</h3>
                <div className={styles.tagList}>
                  {result.suggestedBranches.map((b) => (
                    <span key={b} className={styles.resultTag}>{b}</span>
                  ))}
                </div>
              </div>

              {/* Suggested Colleges */}
              <div className={styles.resultSection}>
                <h3>🏛️ Suggested Colleges</h3>
                <div className={styles.collegeList}>
                  {result.suggestedColleges.slice(0, 6).map((c, i) => (
                    <div key={c} className={styles.collegePill}>
                      <span className={styles.collegeRank}>{i + 1}</span>
                      <span>{c}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exams */}
              <div className={styles.resultSection}>
                <h3>📝 Focus on These Exams</h3>
                <div className={styles.tagList}>
                  {result.examFocus.map((e) => (
                    <span key={e} className={`${styles.resultTag} ${styles.examTag}`}>{e}</span>
                  ))}
                </div>
              </div>

              {/* Two Column */}
              <div className={styles.resultGrid}>
                <div className={styles.resultBox}>
                  <h4>💬 Counselor Note</h4>
                  <p>{result.counselingNote}</p>
                </div>
                <div className={styles.resultBox}>
                  <h4>🎓 Scholarship Info</h4>
                  <p>{result.scholarshipInfo}</p>
                </div>
              </div>

              {/* Next Steps */}
              <div className={styles.resultSection}>
                <h3>✅ Your Next Steps</h3>
                <div className={styles.nextStepsList}>
                  {result.nextSteps.map((s, i) => (
                    <div key={i} className={styles.nextStep}>
                      <div className={styles.nextStepNum}>{i + 1}</div>
                      <p>{s}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className={styles.resultCta}>
                <div className={styles.ctaBox}>
                  <h3>🌟 Get Personalized Counseling</h3>
                  <p>
                    These are rule-based recommendations. For a fully personalized session with our expert
                    counselors, book a free call today!
                  </p>
                  <div className={styles.ctaBtns}>
                    <a
                      href="https://wa.me/918459606708?text=Hello!%20I%20completed%20the%20Path%20Finder%20and%20want%20personalized%20counseling."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp"
                    >
                      💬 Book via WhatsApp
                    </a>
                    <Link href="/contact" className="btn btn-primary">
                      📞 Book a Free Call
                    </Link>
                    <button
                      className="btn btn-outline"
                      onClick={() => {
                        setStep(1);
                        setForm(initialForm);
                        setResult(null);
                        setValidationError(null);
                      }}
                    >
                      🔄 Retake Path Finder
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}

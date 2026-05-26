"use client";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { BRANCH_OPTIONS } from "@/lib/pathfinderLogic";
import styles from "./BranchSelector.module.css";

interface BranchSelectorProps {
  careerInterest: string;
  value: string[];
  onChange: (branches: string[]) => void;
}

const BRANCH_ICONS: Record<string, string> = {
  "Computer Science Engineering": "💻",
  "Information Technology": "🌐",
  "AI & Machine Learning": "🤖",
  "Electronics & Telecom": "📡",
  "Mechanical Engineering": "⚙️",
  "Civil Engineering": "🏗️",
  "Electrical Engineering": "⚡",
  "Automobile Engineering": "🚗",
  "Chemical Engineering": "🧪",
  "Data Science": "📊",
  "MBBS": "🩺",
  "BDS (Dental)": "🦷",
  "BAMS (Ayurvedic)": "🌿",
  "BHMS (Homeopathic)": "💊",
  "BPT (Physiotherapy)": "🏃",
  "B.Sc Nursing": "💉",
  "Marketing": "📣",
  "Finance": "💰",
  "Human Resources": "👥",
  "Operations": "🔧",
  "Business Analytics": "📈",
  "International Business": "🌍",
  "B.Pharm": "💊",
  "D.Pharm": "🔬",
  "M.Pharm": "🧬",
  "Pharm.D": "⚕️",
  "B.Arch": "🏛️",
  "Interior Design": "🛋️",
  "Urban Planning": "🗺️",
  "Computer Engineering": "🖥️",
  "Electronics": "📱",
};

export default function BranchSelector({
  careerInterest,
  value,
  onChange,
}: BranchSelectorProps) {
  const availableBranches: string[] = BRANCH_OPTIONS[careerInterest] || [];

  const addBranch = (branch: string) => {
    if (!value.includes(branch)) {
      onChange([...value, branch]);
    }
  };

  const removeBranch = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  // Undecided / no branches case
  if (!careerInterest || careerInterest === "Undecided" || availableBranches.length === 0) {
    return (
      <div className={styles.undecidedBox}>
        <div className={styles.undecidedIcon}>🎯</div>
        <div>
          <h4>No worries — we&apos;ll guide you!</h4>
          <p>
            Our expert counselors will assess your interests, strengths and aptitude to suggest
            the perfect branch during your personalized counseling session.
          </p>
        </div>
      </div>
    );
  }

  const encouragement =
    value.length === 0
      ? "Select your preferred branches below — pick at least 3!"
      : value.length < 3
      ? `Good start! Add ${3 - value.length} more preference${3 - value.length > 1 ? "s" : ""} for best results.`
      : "Great! You can add more or drag to change order. ✅";

  return (
    <div className={styles.root}>
      {/* Available Branch Chips */}
      <div className={styles.chipSection}>
        <div className={styles.chipHeader}>
          <span className={styles.chipTitle}>Available Branches</span>
          <span className={styles.counter}>
            {value.length} / {availableBranches.length} selected
          </span>
        </div>

        <div className={styles.chipGrid}>
          {availableBranches.map((branch) => {
            const isSelected = value.includes(branch);
            const icon = BRANCH_ICONS[branch] || "📚";
            return (
              <motion.button
                key={branch}
                className={`${styles.chip} ${isSelected ? styles.chipSelected : ""}`}
                onClick={() => {
                  if (isSelected) {
                    // Remove it from preference list
                    const idx = value.indexOf(branch);
                    removeBranch(idx);
                  } else {
                    addBranch(branch);
                  }
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.96 }}
                layout
              >
                <span className={styles.chipIcon}>{icon}</span>
                <span className={styles.chipLabel}>{branch}</span>
                {isSelected && (
                  <motion.span
                    className={styles.chipCheck}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    ✓
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Encouragement Banner */}
      <motion.div
        className={`${styles.encouragement} ${value.length >= 3 ? styles.encouragementDone : ""}`}
        layout
        animate={{ opacity: 1 }}
      >
        {encouragement}
      </motion.div>

      {/* Ordered Preference List */}
      <AnimatePresence>
        {value.length > 0 && (
          <motion.div
            className={styles.preferenceSection}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
          >
            <div className={styles.prefHeader}>
              <span className={styles.prefTitle}>🎓 Your Branch Preferences</span>
              <span className={styles.prefHint}>Drag ≡ to reorder</span>
            </div>

            <Reorder.Group
              axis="y"
              values={value}
              onReorder={onChange}
              className={styles.prefList}
              as="div"
            >
              {value.map((branch, index) => {
                const icon = BRANCH_ICONS[branch] || "📚";
                return (
                  <Reorder.Item
                    key={branch}
                    value={branch}
                    className={styles.prefCard}
                    as="div"
                    whileDrag={{
                      scale: 1.03,
                      boxShadow: "0 12px 40px rgba(240,165,0,0.25)",
                      zIndex: 50,
                      cursor: "grabbing",
                    }}
                  >
                    <span className={styles.dragHandle} title="Drag to reorder">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M9 3a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm8-18a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0zm0 9a2 2 0 1 1-4 0 2 2 0 0 1 4 0z"/>
                      </svg>
                    </span>

                    <span className={styles.rankBadge}>{index + 1}</span>

                    <span className={styles.branchIcon}>{icon}</span>

                    <div className={styles.prefInfo}>
                      <span className={styles.prefName}>{branch}</span>
                      <span className={styles.prefOrder}>
                        {index === 0 ? "1st Preference" : index === 1 ? "2nd Preference" : index === 2 ? "3rd Preference" : `${index + 1}th Preference`}
                      </span>
                    </div>

                    <button
                      className={styles.removeBtn}
                      onClick={() => removeBranch(index)}
                      title="Remove branch"
                    >
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                        <path d="M18 6L6 18M6 6l12 12"/>
                      </svg>
                    </button>
                  </Reorder.Item>
                );
              })}
            </Reorder.Group>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

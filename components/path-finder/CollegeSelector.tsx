"use client";
import { useState, useRef, useEffect, useCallback, KeyboardEvent } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { searchColleges, type CollegeEntry } from "@/lib/collegesData";
import styles from "./CollegeSelector.module.css";

interface CollegeSelectorProps {
  city: string;
  field: string;
  value: string[];
  onChange: (colleges: string[]) => void;
}

function useDebounce(value: string, delay: number) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const t = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return debounced;
}

const TYPE_BADGE: Record<CollegeEntry["type"], { label: string; color: string }> = {
  Government: { label: "Govt", color: "#10b981" },
  "Private Top": { label: "Top Private", color: "#1e4db7" },
  Private: { label: "Private", color: "#6366f1" },
  Deemed: { label: "Deemed", color: "#f0a500" },
};

export default function CollegeSelector({
  city,
  field,
  value,
  onChange,
}: CollegeSelectorProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const debouncedQuery = useDebounce(query, 250);
  const suggestions = searchColleges(debouncedQuery, city, field, 8).filter(
    (c) => !value.includes(c.name)
  );

  // Close dropdown when clicking outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const addCollege = useCallback(
    (name: string) => {
      if (!value.includes(name)) {
        onChange([...value, name]);
      }
      setQuery("");
      setIsOpen(false);
      setActiveIndex(-1);
      inputRef.current?.focus();
    },
    [value, onChange]
  );

  const removeCollege = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeIndex >= 0 && suggestions[activeIndex]) {
        addCollege(suggestions[activeIndex].name);
      }
    } else if (e.key === "Escape") {
      setIsOpen(false);
      setActiveIndex(-1);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
    setIsOpen(true);
    setActiveIndex(-1);
  };

  return (
    <div className={styles.root}>
      {/* Search Input */}
      <div className={styles.searchWrapper} ref={wrapperRef}>
        <div className={styles.inputRow}>
          <span className={styles.searchIcon}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <input
            ref={inputRef}
            className={styles.searchInput}
            type="text"
            placeholder={
              city
                ? `Search colleges in ${city}...`
                : "Select a city first, then search colleges..."
            }
            value={query}
            onChange={handleInputChange}
            onFocus={() => setIsOpen(true)}
            onKeyDown={handleKeyDown}
            disabled={!city}
            autoComplete="off"
          />
          {query && (
            <button
              className={styles.clearBtn}
              onClick={() => { setQuery(""); setIsOpen(false); inputRef.current?.focus(); }}
              tabIndex={-1}
            >
              ✕
            </button>
          )}
        </div>

        {/* Dropdown */}
        <AnimatePresence>
          {isOpen && suggestions.length > 0 && (
            <motion.ul
              className={styles.dropdown}
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.15 }}
              role="listbox"
            >
              {!query && (
                <li className={styles.dropdownHint}>
                  💡 Showing popular colleges — type to filter
                </li>
              )}
              {suggestions.map((college, idx) => {
                const badge = TYPE_BADGE[college.type];
                return (
                  <motion.li
                    key={college.name}
                    className={`${styles.dropdownItem} ${activeIndex === idx ? styles.dropdownItemActive : ""}`}
                    onClick={() => addCollege(college.name)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    role="option"
                    aria-selected={activeIndex === idx}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.03 }}
                  >
                    <span className={styles.dropdownName}>{highlightMatch(college.name, query)}</span>
                    <span
                      className={styles.typeBadge}
                      style={{ color: badge.color, borderColor: `${badge.color}30`, background: `${badge.color}10` }}
                    >
                      {badge.label}
                    </span>
                    <span className={styles.addIcon}>＋</span>
                  </motion.li>
                );
              })}
              {debouncedQuery && suggestions.length === 0 && (
                <li className={styles.noResults}>
                  No results for &ldquo;{debouncedQuery}&rdquo;. Type a custom name and press Enter to add.
                </li>
              )}
            </motion.ul>
          )}
        </AnimatePresence>

        {/* "Add custom" when typing something not in list */}
        <AnimatePresence>
          {query.trim().length > 2 && suggestions.length === 0 && !isOpen && (
            <motion.button
              className={styles.addCustomBtn}
              onClick={() => addCollege(query.trim())}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              ＋ Add &ldquo;{query.trim()}&rdquo; as custom college
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Selected Preference List */}
      <AnimatePresence>
        {value.length > 0 && (
          <motion.div
            className={styles.preferenceSection}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <div className={styles.prefHeader}>
              <span className={styles.prefTitle}>
                🏛️ Your College Preferences
              </span>
              <span className={styles.prefHint}>Drag ≡ to reorder</span>
            </div>

            <Reorder.Group
              axis="y"
              values={value}
              onReorder={onChange}
              className={styles.prefList}
              as="div"
            >
              {value.map((college, index) => (
                <Reorder.Item
                  key={college}
                  value={college}
                  className={styles.prefCard}
                  as="div"
                  whileDrag={{
                    scale: 1.03,
                    boxShadow: "0 12px 40px rgba(30,77,183,0.2)",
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

                  <div className={styles.prefInfo}>
                    <span className={styles.prefName}>{college}</span>
                    <span className={styles.prefOrder}>
                      {index === 0 ? "1st Preference" : index === 1 ? "2nd Preference" : index === 2 ? "3rd Preference" : `${index + 1}th Preference`}
                    </span>
                  </div>

                  <button
                    className={styles.removeBtn}
                    onClick={() => removeCollege(index)}
                    title="Remove college"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                      <path d="M18 6L6 18M6 6l12 12"/>
                    </svg>
                  </button>
                </Reorder.Item>
              ))}
            </Reorder.Group>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Empty state prompt */}
      {value.length === 0 && (
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>🏫</span>
          <p>Start typing to search for colleges. Select multiple in your preferred order.</p>
        </div>
      )}

      {/* Skip hint */}
      <p className={styles.skipNote}>
        💡 This step is optional — you can skip and our counselors will suggest colleges for you.
      </p>
    </div>
  );
}

/** Bold the matched portion of the college name */
function highlightMatch(text: string, query: string) {
  if (!query) return <>{text}</>;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return <>{text}</>;
  return (
    <>
      {text.slice(0, idx)}
      <mark className={styles.highlight}>{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

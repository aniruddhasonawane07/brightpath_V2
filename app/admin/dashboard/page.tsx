"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/lib/supabase";
import { getInquiries, getSubmissions, updateConsultationStatus } from "@/lib/db";
import styles from "./Dashboard.module.css";

// ── Types ──────────────────────────────────────────────────────────────────
type Submission = Record<string, unknown>;
type Inquiry = Record<string, unknown>;

// ── Helpers ────────────────────────────────────────────────────────────────

function parseArray(val: unknown): string[] {
  if (Array.isArray(val)) return val as string[];
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed;
    } catch { /* not JSON */ }
    if (val.trim()) return [val];
  }
  return [];
}

function formatDate(raw: unknown): string {
  if (!raw) return "—";
  try {
    return new Date(raw as string).toLocaleString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "2-digit", minute: "2-digit", hour12: true,
    });
  } catch { return String(raw); }
}

function formatDateShort(raw: unknown): string {
  if (!raw) return "—";
  try {
    return new Date(raw as string).toLocaleDateString("en-IN", {
      day: "2-digit", month: "short", year: "numeric",
    });
  } catch { return String(raw); }
}

function formatPreferenceCSV(arr: string[]): string {
  if (!arr.length) return "—";
  return arr.map((v, i) => `${i + 1}. ${v}`).join(" > ");
}

function csvCell(val: unknown): string {
  const str = val === null || val === undefined ? "" : String(val);
  return `"${str.replace(/"/g, '""')}"`;
}

function buildInquiriesCSV(data: Inquiry[]): string {
  const BOM = "\uFEFF";
  const headers = ["No.", "Student Name", "Mobile Number", "Email Address", "Interested Course", "Message", "Submission Date"];
  const rows = data.map((r, i) => [
    csvCell(i + 1), csvCell(r.full_name), csvCell(r.phone),
    csvCell(r.email || "—"), csvCell(r.course_interest || "—"),
    csvCell((r.message as string)?.replace(/\n/g, " ") || "—"),
    csvCell(formatDate(r.created_at)),
  ].join(","));
  return BOM + [headers.map(csvCell).join(","), ...rows].join("\r\n");
}

function buildSubmissionsCSV(data: Submission[]): string {
  const BOM = "\uFEFF";
  const headers = [
    "No.", "Student Name", "Mobile Number", "Parent Contact", "Email Address",
    "Interested Course", "Preferred City", "Preferred Colleges", "Preferred Branches",
    "10th %", "12th %", "Entrance Exam", "Exam Score", "Category",
    "Budget Range", "Consultation Status", "Submission Date",
  ];
  const rows = data.map((r, i) => {
    const colleges = parseArray(r.preferred_colleges);
    const branches = parseArray(r.preferred_branch);
    return [
      csvCell(i + 1), csvCell(r.full_name), csvCell(r.mobile),
      csvCell(r.parent_contact || "—"), csvCell(r.email || "—"),
      csvCell(r.career_interest || "—"), csvCell(r.preferred_city || "—"),
      csvCell(formatPreferenceCSV(colleges)), csvCell(formatPreferenceCSV(branches)),
      csvCell(r.tenth ? `${r.tenth}%` : "—"), csvCell(r.twelfth ? `${r.twelfth}%` : "—"),
      csvCell(r.entrance_exam || "—"), csvCell(r.exam_score || "—"),
      csvCell(r.category || "—"), csvCell(r.budget_range || "—"),
      csvCell(r.consultation_status ? "Contacted ✓" : "Not Contacted"),
      csvCell(formatDate(r.created_at)),
    ].join(",");
  });
  return BOM + [headers.map(csvCell).join(","), ...rows].join("\r\n");
}

function downloadCSV(csvString: string, filename: string) {
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
}

function generateFilename(type: "inquiries" | "pathfinder"): string {
  const now = new Date();
  const month = now.toLocaleString("en-US", { month: "long" }).toLowerCase();
  return `bright-path-${type}-${month}-${now.getFullYear()}.csv`;
}

// ── Sub-Components ─────────────────────────────────────────────────────────

/** Compact inline preference chips — shows first 2, expandable */
function PreferenceChips({ items, variant }: { items: string[]; variant: "blue" | "gold" }) {
  const [expanded, setExpanded] = useState(false);
  if (!items.length) return <span className={styles.dash}>—</span>;
  const visible = expanded ? items : items.slice(0, 2);
  const remaining = items.length - 2;
  return (
    <div className={styles.chipGroup}>
      {visible.map((item, i) => (
        <span key={i} className={`${styles.prefChip} ${variant === "gold" ? styles.prefChipGold : ""}`}>
          <span className={styles.chipNum}>{i + 1}</span>
          {item}
        </span>
      ))}
      {!expanded && remaining > 0 && (
        <button className={styles.moreBtn} onClick={() => setExpanded(true)}>
          +{remaining} more
        </button>
      )}
      {expanded && items.length > 2 && (
        <button className={styles.moreBtn} onClick={() => setExpanded(false)}>
          Show less
        </button>
      )}
    </div>
  );
}

/** Premium consultation toggle pill */
function StatusPill({
  id, contacted, onToggle, loading,
}: {
  id: string; contacted: boolean; onToggle: (id: string, s: boolean) => void; loading: boolean;
}) {
  return (
    <button
      className={`${styles.statusPill} ${contacted ? styles.pillContacted : styles.pillPending}`}
      onClick={() => onToggle(id, !contacted)}
      disabled={loading}
      title={contacted ? "Click to mark as Not Contacted" : "Click to mark as Contacted"}
    >
      <span className={styles.pillDot} />
      <span className={styles.pillLabel}>
        {loading ? "Saving…" : contacted ? "Contacted" : "Not Contacted"}
      </span>
      <span className={styles.pillIcon}>{contacted ? "✓" : "○"}</span>
    </button>
  );
}

/** Full-screen detail drawer (right slide-in) */
function DetailDrawer({
  sub, onClose, onToggle, togglingId,
}: {
  sub: Submission | null;
  onClose: () => void;
  onToggle: (id: string, s: boolean) => void;
  togglingId: string | null;
}) {
  if (!sub) return null;
  const colleges = parseArray(sub.preferred_colleges);
  const branches = parseArray(sub.preferred_branch);
  const id = sub.id as string;

  return (
    <AnimatePresence>
      {sub && (
        <>
          {/* Backdrop */}
          <motion.div
            className={styles.drawerBackdrop}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          {/* Drawer */}
          <motion.div
            className={styles.drawer}
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
          >
            {/* Drawer header */}
            <div className={styles.drawerHeader}>
              <div>
                <h2 className={styles.drawerName}>{sub.full_name as string || "Student"}</h2>
                <span className={`${styles.courseBadge}`}>{sub.career_interest as string}</span>
              </div>
              <button className={styles.drawerClose} onClick={onClose}>✕</button>
            </div>

            <div className={styles.drawerBody}>
              {/* Status toggle */}
              <div className={styles.drawerStatusRow}>
                <StatusPill
                  id={id} contacted={!!sub.consultation_status}
                  onToggle={onToggle} loading={togglingId === id}
                />
              </div>

              {/* Contact info */}
              <div className={styles.drawerSection}>
                <h3 className={styles.drawerSectionTitle}>📞 Contact Details</h3>
                <div className={styles.drawerGrid}>
                  <div className={styles.drawerField}><span>Mobile</span><a href={`tel:${sub.mobile}`}>{sub.mobile as string}</a></div>
                  {(sub.parent_contact as string) && <div className={styles.drawerField}><span>Parent Contact</span><a href={`tel:${sub.parent_contact}`}>{sub.parent_contact as string}</a></div>}
                  {(sub.email as string) && <div className={styles.drawerField}><span>Email</span><a href={`mailto:${sub.email}`}>{sub.email as string}</a></div>}
                  <div className={styles.drawerField}><span>City</span><strong>{sub.preferred_city as string || "—"}</strong></div>
                </div>
              </div>

              {/* Preferred Colleges */}
              <div className={styles.drawerSection}>
                <h3 className={styles.drawerSectionTitle}>🏛️ Preferred Colleges</h3>
                {colleges.length === 0 ? (
                  <p className={styles.drawerNone}>No preferences added</p>
                ) : (
                  <ol className={styles.drawerList}>
                    {colleges.map((c, i) => (
                      <li key={i} className={styles.drawerListItem}>
                        <span className={styles.drawerRank}>{i + 1}</span>
                        <span>{c}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              {/* Preferred Branches */}
              <div className={styles.drawerSection}>
                <h3 className={styles.drawerSectionTitle}>🎓 Preferred Branches</h3>
                {branches.length === 0 ? (
                  <p className={styles.drawerNone}>No preferences added</p>
                ) : (
                  <ol className={styles.drawerList}>
                    {branches.map((b, i) => (
                      <li key={i} className={styles.drawerListItem}>
                        <span className={`${styles.drawerRank} ${styles.drawerRankGold}`}>{i + 1}</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              {/* Academic Info */}
              <div className={styles.drawerSection}>
                <h3 className={styles.drawerSectionTitle}>📚 Academic Profile</h3>
                <div className={styles.drawerGrid}>
                  <div className={styles.drawerField}><span>10th %</span><strong>{sub.tenth ? `${sub.tenth}%` : "—"}</strong></div>
                  <div className={styles.drawerField}><span>12th %</span><strong>{sub.twelfth ? `${sub.twelfth}%` : "—"}</strong></div>
                  <div className={styles.drawerField}><span>Entrance Exam</span><strong>{sub.entrance_exam as string || "—"}</strong></div>
                  <div className={styles.drawerField}><span>Exam Score</span><strong>{sub.exam_score as string || "—"}</strong></div>
                  <div className={styles.drawerField}><span>Category</span><strong>{sub.category as string || "—"}</strong></div>
                  <div className={styles.drawerField}><span>Budget Range</span><strong>{sub.budget_range as string || "—"}</strong></div>
                </div>
              </div>

              {/* Submission Date */}
              <div className={styles.drawerFooter}>
                <span>📅 Submitted on {formatDate(sub.created_at)}</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

// ── Constants ──────────────────────────────────────────────────────────────
const CAREER_FILTERS = ["Engineering", "MBBS", "MBA", "Pharmacy", "Architecture", "Diploma", "Undecided"];
const CONTACT_FILTERS = ["All", "Contacted", "Not Contacted"] as const;

// ── Main Component ─────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [activeTab, setActiveTab] = useState<"inquiries" | "submissions">("inquiries");
  const [loading, setLoading] = useState(true);
  const [inquiryFilter, setInquiryFilter] = useState("");
  const [careerFilter, setCareerFilter] = useState("");
  const [contactFilter, setContactFilter] = useState<typeof CONTACT_FILTERS[number]>("All");
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [drawerSub, setDrawerSub] = useState<Submission | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) { router.push("/admin"); return; }
      loadData();
    };
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [inq, sub] = await Promise.all([getInquiries(), getSubmissions()]);
      setInquiries(inq || []);
      setSubmissions(sub || []);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/admin");
  };

  const handleContactToggle = useCallback(async (id: string, newStatus: boolean) => {
    setTogglingId(id);
    setSubmissions(prev => prev.map(s => s.id === id ? { ...s, consultation_status: newStatus } : s));
    // also update drawer if open
    setDrawerSub(prev => prev?.id === id ? { ...prev, consultation_status: newStatus } : prev);
    try {
      await updateConsultationStatus(id, newStatus);
    } catch {
      setSubmissions(prev => prev.map(s => s.id === id ? { ...s, consultation_status: !newStatus } : s));
      setDrawerSub(prev => prev?.id === id ? { ...prev, consultation_status: !newStatus } : prev);
    }
    setTogglingId(null);
  }, []);

  const filteredInquiries = inquiries.filter(i =>
    !inquiryFilter || (i.course_interest as string)?.includes(inquiryFilter)
  );

  const filteredSubmissions = submissions.filter(s => {
    const careerMatch = !careerFilter || (s.career_interest as string) === careerFilter;
    const contactMatch =
      contactFilter === "All" ? true
        : contactFilter === "Contacted" ? !!s.consultation_status
        : !s.consultation_status;
    return careerMatch && contactMatch;
  });

  const contactedCount = submissions.filter(s => s.consultation_status).length;
  const thisMonthCount = submissions.filter(s => {
    const d = new Date(s.created_at as string);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;

  return (
    <div className={styles.page}>
      {/* ── Sidebar ───────────────────────────────────────────────── */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <div className={styles.sidebarIcon}>🎓</div>
          <div>
            <div className={styles.sidebarTitle}>Bright Path</div>
            <div className={styles.sidebarSub}>Admin Panel</div>
          </div>
        </div>

        <nav className={styles.sidebarNav}>
          <button
            className={`${styles.navItem} ${activeTab === "inquiries" ? styles.navItemActive : ""}`}
            onClick={() => setActiveTab("inquiries")}
          >
            <span>📋 Inquiries</span>
            <span className={styles.badge}>{inquiries.length}</span>
          </button>
          <button
            className={`${styles.navItem} ${activeTab === "submissions" ? styles.navItemActive : ""}`}
            onClick={() => setActiveTab("submissions")}
          >
            <span>🎯 Path Finder</span>
            <span className={styles.badge}>{submissions.length}</span>
          </button>
        </nav>

        <div className={styles.sidebarStats}>
          <div className={styles.sidebarStat}>
            <span className={`${styles.sidebarStatNum} ${styles.statGreen}`}>{contactedCount}</span>
            <span className={styles.sidebarStatLabel}>Contacted</span>
          </div>
          <div className={styles.sidebarStat}>
            <span className={`${styles.sidebarStatNum} ${styles.statOrange}`}>{submissions.length - contactedCount}</span>
            <span className={styles.sidebarStatLabel}>Pending</span>
          </div>
        </div>

        <button className={styles.logoutBtn} onClick={logout}>🚪 Logout</button>
      </aside>

      {/* ── Main ─────────────────────────────────────────────────── */}
      <main className={styles.main}>
        {/* Header */}
        <div className={styles.mainHeader}>
          <div>
            <h1 className={styles.mainTitle}>
              {activeTab === "inquiries" ? "Contact Inquiries" : "Path Finder Submissions"}
            </h1>
            <p className={styles.mainSub}>
              {activeTab === "inquiries"
                ? `Showing ${filteredInquiries.length} of ${inquiries.length} records`
                : `Showing ${filteredSubmissions.length} of ${submissions.length} records`}
            </p>
          </div>
          <div className={styles.actions}>
            <button className="btn btn-primary" onClick={() => {
              if (activeTab === "inquiries")
                downloadCSV(buildInquiriesCSV(filteredInquiries), generateFilename("inquiries"));
              else
                downloadCSV(buildSubmissionsCSV(filteredSubmissions), generateFilename("pathfinder"));
            }}>
              ⬇ Export CSV
            </button>
            <button className="btn btn-outline" onClick={loadData}>🔄 Refresh</button>
          </div>
        </div>

        {/* Stats Row */}
        <div className={`${styles.statsRow} ${activeTab === "submissions" ? styles.statsRow4 : ""}`}>
          {activeTab === "inquiries" ? (
            <>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>📋</span>
                <div className={styles.statNum}>{inquiries.length}</div>
                <div className={styles.statLabel}>Total Inquiries</div>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>📅</span>
                <div className={styles.statNum}>
                  {inquiries.filter(i => new Date(i.created_at as string).getMonth() === new Date().getMonth()).length}
                </div>
                <div className={styles.statLabel}>This Month</div>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>🔍</span>
                <div className={styles.statNum}>{filteredInquiries.length}</div>
                <div className={styles.statLabel}>Filtered</div>
              </div>
            </>
          ) : (
            <>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>🎯</span>
                <div className={styles.statNum}>{submissions.length}</div>
                <div className={styles.statLabel}>Total Submissions</div>
              </div>
              <div className={`${styles.statCard} ${styles.statCardGreen}`}>
                <span className={styles.statIcon}>✅</span>
                <div className={styles.statNum}>{contactedCount}</div>
                <div className={styles.statLabel}>Contacted</div>
              </div>
              <div className={`${styles.statCard} ${styles.statCardOrange}`}>
                <span className={styles.statIcon}>⏳</span>
                <div className={styles.statNum}>{submissions.length - contactedCount}</div>
                <div className={styles.statLabel}>Not Contacted</div>
              </div>
              <div className={styles.statCard}>
                <span className={styles.statIcon}>📅</span>
                <div className={styles.statNum}>{thisMonthCount}</div>
                <div className={styles.statLabel}>This Month</div>
              </div>
            </>
          )}
        </div>

        {/* Filter Bar */}
        <div className={styles.filterBar}>
          {activeTab === "inquiries" ? (
            <select className={styles.filterSelect} value={inquiryFilter} onChange={e => setInquiryFilter(e.target.value)}>
              <option value="">All Courses</option>
              {["Engineering Admissions", "MBBS Admissions", "MBA Guidance", "Diploma Admissions", "Career Counseling"].map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          ) : (
            <>
              <select className={styles.filterSelect} value={careerFilter} onChange={e => setCareerFilter(e.target.value)}>
                <option value="">All Career Fields</option>
                {CAREER_FILTERS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <div className={styles.pillFilterGroup}>
                {CONTACT_FILTERS.map(f => (
                  <button
                    key={f}
                    className={`${styles.pillFilter} ${contactFilter === f ? styles.pillFilterActive : ""}`}
                    onClick={() => setContactFilter(f)}
                  >
                    {f === "Contacted" ? "✓ " : f === "Not Contacted" ? "⏳ " : ""}
                    {f}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Table Area */}
        {loading ? (
          <div className={styles.loadingState}>
            <div className={styles.spinner} />
            <p>Loading data…</p>
          </div>
        ) : (
          <div className={styles.tableCard}>
            <div className={styles.tableScroll}>
              {activeTab === "inquiries" ? (
                // ── Inquiries Table ───────────────────────────────
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th style={{ width: 48 }}>#</th>
                      <th style={{ minWidth: 160 }}>Student Name</th>
                      <th style={{ minWidth: 130 }}>Mobile</th>
                      <th style={{ minWidth: 180 }}>Email</th>
                      <th style={{ minWidth: 150 }}>Course</th>
                      <th style={{ minWidth: 220 }}>Message</th>
                      <th style={{ minWidth: 140 }}>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredInquiries.length === 0 ? (
                      <tr><td colSpan={7} className={styles.emptyCell}>No inquiries found.</td></tr>
                    ) : filteredInquiries.map((inq, i) => (
                      <tr key={inq.id as string} className={styles.tableRow}>
                        <td className={styles.rowNum}>{i + 1}</td>
                        <td><strong className={styles.studentName}>{inq.full_name as string}</strong></td>
                        <td><a href={`tel:${inq.phone}`} className={styles.phoneLink}>{inq.phone as string}</a></td>
                        <td className={styles.muted}>{inq.email as string || "—"}</td>
                        <td><span className={styles.courseBadge}>{inq.course_interest as string || "—"}</span></td>
                        <td className={styles.msgCell}>{(inq.message as string)?.slice(0, 80) || "—"}</td>
                        <td className={styles.dateCell}>{formatDateShort(inq.created_at)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                // ── Submissions Table (Compact + Drawer) ──────────
                <table className={styles.table}>
                  <thead>
                    <tr>
                      <th style={{ width: 48 }}>#</th>
                      <th style={{ minWidth: 170 }}>Student</th>
                      <th style={{ minWidth: 120 }}>Mobile</th>
                      <th style={{ minWidth: 120 }}>Course</th>
                      <th style={{ minWidth: 100 }}>City</th>
                      <th style={{ minWidth: 200 }}>Preferred Colleges</th>
                      <th style={{ minWidth: 180 }}>Preferred Branches</th>
                      <th style={{ minWidth: 80 }}>12th</th>
                      <th style={{ minWidth: 150 }}>Status</th>
                      <th style={{ minWidth: 120 }}>Date</th>
                      <th style={{ minWidth: 90 }}>Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredSubmissions.length === 0 ? (
                      <tr><td colSpan={11} className={styles.emptyCell}>No submissions match the current filters.</td></tr>
                    ) : filteredSubmissions.map((sub, i) => {
                      const colleges = parseArray(sub.preferred_colleges);
                      const branches = parseArray(sub.preferred_branch);
                      return (
                        <tr
                          key={sub.id as string}
                          className={`${styles.tableRow} ${sub.consultation_status ? styles.rowContacted : ""}`}
                        >
                          <td className={styles.rowNum}>{i + 1}</td>
                          <td>
                            <div className={styles.studentCell}>
                              <strong className={styles.studentName}>{sub.full_name as string || "—"}</strong>
                              {(sub.email as string) && <span className={styles.studentSub}>{sub.email as string}</span>}
                            </div>
                          </td>
                          <td>
                            <a href={`tel:${sub.mobile as string}`} className={styles.phoneLink}>{sub.mobile as string}</a>
                          </td>
                          <td><span className={styles.courseBadge}>{sub.career_interest as string || "—"}</span></td>
                          <td className={styles.muted}>{sub.preferred_city as string || "—"}</td>
                          <td><PreferenceChips items={colleges} variant="blue" /></td>
                          <td><PreferenceChips items={branches} variant="gold" /></td>
                          <td className={styles.muted}>{sub.twelfth ? `${sub.twelfth}%` : "—"}</td>
                          <td>
                            <StatusPill
                              id={sub.id as string}
                              contacted={!!sub.consultation_status}
                              onToggle={handleContactToggle}
                              loading={togglingId === (sub.id as string)}
                            />
                          </td>
                          <td className={styles.dateCell}>{formatDateShort(sub.created_at)}</td>
                          <td>
                            <button
                              className={styles.viewBtn}
                              onClick={() => setDrawerSub(sub)}
                            >
                              View →
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}
      </main>

      {/* ── Detail Drawer ──────────────────────────────────────── */}
      <DetailDrawer
        sub={drawerSub}
        onClose={() => setDrawerSub(null)}
        onToggle={handleContactToggle}
        togglingId={togglingId}
      />
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { getInquiries, getSubmissions } from "@/lib/db";
import styles from "./Dashboard.module.css";

export default function AdminDashboard() {
  const router = useRouter();
  const [inquiries, setInquiries] = useState<Record<string, unknown>[]>([]);
  const [submissions, setSubmissions] = useState<Record<string, unknown>[]>([]);
  const [activeTab, setActiveTab] = useState<"inquiries" | "submissions">("inquiries");
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const checkAuth = async () => {
      const { data } = await supabase.auth.getSession();
      if (!data.session) { router.push("/admin"); return; }
      loadData();
    };
    checkAuth();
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

  const exportCSV = (data: Record<string, unknown>[], filename: string) => {
    if (!data.length) return;
    const keys = Object.keys(data[0]);
    const csv = [keys.join(","), ...data.map(row => keys.map(k => JSON.stringify(row[k] ?? "")).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename; a.click();
    URL.revokeObjectURL(url);
  };

  const filtered = filter
    ? inquiries.filter(i => (i.course_interest as string)?.includes(filter))
    : inquiries;

  return (
    <div className={styles.page}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <div className={styles.sidebarIcon}>🎓</div>
          <div>
            <div className={styles.sidebarTitle}>Bright Path</div>
            <div className={styles.sidebarSub}>Admin Panel</div>
          </div>
        </div>
        <nav className={styles.sidebarNav}>
          <button className={`${styles.navItem} ${activeTab === "inquiries" ? styles.navItemActive : ""}`} onClick={() => setActiveTab("inquiries")}>
            📋 Inquiries <span className={styles.badge}>{inquiries.length}</span>
          </button>
          <button className={`${styles.navItem} ${activeTab === "submissions" ? styles.navItemActive : ""}`} onClick={() => setActiveTab("submissions")}>
            🎯 Path Finder <span className={styles.badge}>{submissions.length}</span>
          </button>
        </nav>
        <button className={styles.logoutBtn} onClick={logout}>🚪 Logout</button>
      </aside>

      {/* Main */}
      <main className={styles.main}>
        {/* Header */}
        <div className={styles.mainHeader}>
          <div>
            <h1 className={styles.mainTitle}>{activeTab === "inquiries" ? "Contact Inquiries" : "Path Finder Submissions"}</h1>
            <p className={styles.mainSub}>Total: {activeTab === "inquiries" ? filtered.length : submissions.length} records</p>
          </div>
          <div className={styles.actions}>
            {activeTab === "inquiries" && (
              <select className={styles.filterSelect} value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="">All Courses</option>
                {["Engineering Admissions", "MBBS Admissions", "MBA Guidance", "Diploma Admissions", "Career Counseling"].map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            )}
            <button
              className="btn btn-primary"
              onClick={() => activeTab === "inquiries"
                ? exportCSV(filtered, "inquiries.csv")
                : exportCSV(submissions, "path_finder.csv")}
            >
              ⬇ Export CSV
            </button>
            <button className="btn btn-outline" onClick={loadData}>🔄 Refresh</button>
          </div>
        </div>

        {/* Stats */}
        <div className={styles.statsRow}>
          {[
            { label: "Total Inquiries", value: inquiries.length, icon: "📋" },
            { label: "Path Finder Submissions", value: submissions.length, icon: "🎯" },
            { label: "This Month", value: inquiries.filter(i => new Date(i.created_at as string).getMonth() === new Date().getMonth()).length, icon: "📅" },
          ].map(s => (
            <div key={s.label} className={styles.statCard}>
              <span className={styles.statIcon}>{s.icon}</span>
              <div className={styles.statNum}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Table */}
        {loading ? (
          <div className={styles.loading}>Loading data...</div>
        ) : (
          <div className={styles.tableWrapper}>
            {activeTab === "inquiries" ? (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>#</th><th>Name</th><th>Phone</th><th>Email</th><th>Course</th><th>Message</th><th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr><td colSpan={7} className={styles.empty}>No inquiries yet.</td></tr>
                  ) : filtered.map((inq, i) => (
                    <tr key={inq.id as string}>
                      <td>{i + 1}</td>
                      <td><strong>{inq.full_name as string}</strong></td>
                      <td><a href={`tel:${inq.phone}`}>{inq.phone as string}</a></td>
                      <td>{inq.email as string || "—"}</td>
                      <td><span className={styles.courseBadge}>{inq.course_interest as string || "—"}</span></td>
                      <td className={styles.msgCell}>{(inq.message as string)?.slice(0, 60) || "—"}...</td>
                      <td className={styles.date}>{new Date(inq.created_at as string).toLocaleDateString("en-IN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>#</th><th>Name</th><th>Mobile</th><th>Career Interest</th><th>City</th><th>12th%</th><th>Exam Score</th><th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {submissions.length === 0 ? (
                    <tr><td colSpan={8} className={styles.empty}>No submissions yet.</td></tr>
                  ) : submissions.map((sub, i) => (
                    <tr key={sub.id as string}>
                      <td>{i + 1}</td>
                      <td><strong>{sub.full_name as string || sub.fullName as string}</strong></td>
                      <td><a href={`tel:${sub.mobile as string}`}>{sub.mobile as string}</a></td>
                      <td><span className={styles.courseBadge}>{sub.career_interest as string || sub.careerInterest as string}</span></td>
                      <td>{sub.preferred_city as string || sub.preferredCity as string || "—"}</td>
                      <td>{sub.twelfth_percent as number || sub.twelfth as string || "—"}%</td>
                      <td>{sub.exam_score as number || sub.examScore as string || "—"}</td>
                      <td className={styles.date}>{new Date(sub.created_at as string).toLocaleDateString("en-IN")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

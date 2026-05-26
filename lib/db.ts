import { supabase } from "./supabase";

/* ── INQUIRIES ─────────────────────────────── */
export async function submitInquiry(data: {
  full_name: string;
  email?: string;
  phone: string;
  message?: string;
  course_interest?: string;
}) {
  const { error } = await supabase.from("inquiries").insert([data]);
  if (error) {
    console.error("[Supabase] inquiries insert error:", error.message, error.code);
    throw new Error(error.message);
  }
}

/* ── PATH FINDER ───────────────────────────── */
export async function submitPathFinder(data: Record<string, unknown>) {
  const { error } = await supabase.from("path_finder_submissions").insert([data]);
  if (error) {
    console.error("[Supabase] path_finder_submissions insert error:", error.message, error.code);
    throw new Error(error.message);
  }
}

/* ── CONSULTATION STATUS ────────────────────── */
export async function updateConsultationStatus(id: string, status: boolean): Promise<void> {
  const { error } = await supabase
    .from("path_finder_submissions")
    .update({ consultation_status: status })
    .eq("id", id);
  if (error) {
    console.error("[Supabase] consultation_status update error:", error.message, error.code);
    throw new Error(error.message);
  }
}

/* ── TESTIMONIALS ──────────────────────────── */
export async function getTestimonials() {
  const { data, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[Supabase] testimonials select error:", error.message);
    throw error;
  }
  return data;
}

/* ── ADMIN — read inquiries ────────────────── */
export async function getInquiries(filter?: string) {
  let query = supabase
    .from("inquiries")
    .select("*")
    .order("created_at", { ascending: false });
  if (filter) query = query.eq("course_interest", filter);
  const { data, error } = await query;
  if (error) {
    console.error("[Supabase] inquiries read error:", error.message);
    throw error;
  }
  return data;
}

/* ── ADMIN — read path finder submissions ──── */
export async function getSubmissions() {
  const { data, error } = await supabase
    .from("path_finder_submissions")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) {
    console.error("[Supabase] path_finder read error:", error.message);
    throw error;
  }
  return data;
}

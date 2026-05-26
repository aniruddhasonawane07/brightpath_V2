/* ============================================================
   BRIGHT PATH CONSULTANCY — COLLEGE DATASET
   Structured by City × Career Field for autocomplete search.
   Add more colleges here — the UI auto-picks them up.
   ============================================================ */

export interface CollegeEntry {
  name: string;
  type: "Government" | "Private Top" | "Private" | "Deemed";
}

export type CollegesMap = Record<string, Record<string, CollegeEntry[]>>;

export const COLLEGES_BY_CITY_AND_FIELD: CollegesMap = {
  Pune: {
    Engineering: [
      { name: "College of Engineering Pune (COEP)", type: "Government" },
      { name: "PICT - Pune Institute of Computer Technology", type: "Government" },
      { name: "PCCOE - Pimpri Chinchwad College of Engineering", type: "Government" },
      { name: "VIT Pune - Vishwakarma Institute of Technology", type: "Private Top" },
      { name: "Symbiosis Institute of Technology (SIT)", type: "Private Top" },
      { name: "MIT College of Engineering (MITCOE)", type: "Private Top" },
      { name: "MIT-WPU - MIT World Peace University", type: "Private Top" },
      { name: "MAEER's MIT ADT University", type: "Private Top" },
      { name: "MMCOE - Marathwada Mitra Mandal's College of Engineering", type: "Private" },
      { name: "Modern College of Engineering", type: "Private" },
      { name: "Indira College of Engineering & Management (ICEM)", type: "Private" },
      { name: "Sinhgad College of Engineering", type: "Private" },
      { name: "JSPM NTC - Jayawantrao Sawant College", type: "Private" },
      { name: "AISSMSCOE - AISSMS College of Engineering", type: "Private" },
      { name: "Dr. D.Y. Patil Institute of Technology", type: "Private" },
      { name: "Genba Sopanrao Moze College of Engineering", type: "Private" },
      { name: "Trinity College of Engineering", type: "Private" },
      { name: "New Horizon Institute of Technology", type: "Private" },
      { name: "Bharati Vidyapeeth College of Engineering", type: "Deemed" },
      { name: "Zeal College of Engineering", type: "Private" },
      { name: "SCOE - Sinhgad College of Engineering Vadgaon", type: "Private" },
      { name: "RMD Sinhgad School of Engineering", type: "Private" },
    ],
    MBBS: [
      { name: "B.J. Medical College Pune", type: "Government" },
      { name: "Sassoon General Hospital (Affiliated)", type: "Government" },
      { name: "Dr. D.Y. Patil Medical College Pimpri", type: "Deemed" },
      { name: "Dr. D.Y. Patil Medical College Kolhapur", type: "Deemed" },
      { name: "Bharati Vidyapeeth Medical College Pune", type: "Deemed" },
      { name: "Krishna Institute of Medical Sciences (KIMS)", type: "Private" },
      { name: "Smt. Kashibai Navale Medical College", type: "Private" },
      { name: "Deenanath Mangeshkar Hospital (Affiliated)", type: "Private" },
      { name: "Padmashree Dr. D.Y. Patil Medical College Kolhapur", type: "Private" },
    ],
    MBA: [
      { name: "Symbiosis Institute of Business Management (SIBM)", type: "Deemed" },
      { name: "PUMBA - Pune University MBA", type: "Government" },
      { name: "MIT-SOM School of Management Pune", type: "Private Top" },
      { name: "Balaji Institute of Modern Management", type: "Private" },
      { name: "Indira School of Business Studies (ISBS)", type: "Private" },
      { name: "ICEM Management Institute", type: "Private" },
      { name: "Suryadatta Institute of Management", type: "Private" },
    ],
    Pharmacy: [
      { name: "Poona College of Pharmacy", type: "Government" },
      { name: "Bharati Vidyapeeth College of Pharmacy", type: "Deemed" },
      { name: "MAEER's MIT College of Pharmacy", type: "Private Top" },
      { name: "Sinhgad College of Pharmacy", type: "Private" },
      { name: "Indira College of Pharmacy", type: "Private" },
    ],
    Architecture: [
      { name: "Symbiosis School of Architecture (SSOA)", type: "Deemed" },
      { name: "MIT School of Architecture", type: "Private Top" },
      { name: "Marathwada Mitra Mandal's College of Architecture", type: "Private" },
      { name: "D.Y. Patil School of Architecture", type: "Private" },
    ],
    Diploma: [
      { name: "Government Polytechnic Pune", type: "Government" },
      { name: "Cusrow Wadia Institute of Technology", type: "Government" },
      { name: "Bhivarabai Sawant Polytechnic", type: "Government" },
      { name: "Marathwada Mitra Mandal's Polytechnic", type: "Private" },
      { name: "Nutan Maharashtra Institute of Engineering (Polytechnic)", type: "Private" },
      { name: "MIT Polytechnic Pune", type: "Private" },
    ],
    Undecided: [
      { name: "College of Engineering Pune (COEP)", type: "Government" },
      { name: "VIT Pune", type: "Private Top" },
      { name: "Symbiosis Institute of Technology (SIT)", type: "Deemed" },
      { name: "B.J. Medical College Pune", type: "Government" },
      { name: "SIBM Pune", type: "Deemed" },
    ],
  },

  Mumbai: {
    Engineering: [
      { name: "IIT Bombay", type: "Government" },
      { name: "VJTI - Veermata Jijabai Technological Institute", type: "Government" },
      { name: "ICT Mumbai - Institute of Chemical Technology", type: "Government" },
      { name: "SPIT - Sardar Patel Institute of Technology", type: "Government" },
      { name: "DJ Sanghvi College of Engineering", type: "Private Top" },
      { name: "K.J. Somaiya College of Engineering", type: "Private Top" },
      { name: "TSEC - Thadomal Shahani Engineering College", type: "Private" },
      { name: "Dwarkadas J Sanghvi - SIES", type: "Private" },
      { name: "Fr. C. Rodrigues Institute of Technology", type: "Private" },
      { name: "Atharva College of Engineering", type: "Private" },
      { name: "NMIMS School of Technology Management & Engineering", type: "Deemed" },
      { name: "Mukesh Patel School of Technology - NMIMS", type: "Deemed" },
    ],
    MBBS: [
      { name: "Grant Medical College & Sir J.J. Hospital Mumbai", type: "Government" },
      { name: "Seth G.S. Medical College & KEM Hospital", type: "Government" },
      { name: "Lokmanya Tilak Municipal Medical College (Sion)", type: "Government" },
      { name: "LTMMC Mumbai", type: "Government" },
      { name: "MGM Medical College Navi Mumbai", type: "Private" },
      { name: "D.Y. Patil Medical College Navi Mumbai", type: "Deemed" },
    ],
    MBA: [
      { name: "JBIMS - Jamnalal Bajaj Institute Mumbai", type: "Government" },
      { name: "S.P. Jain Institute of Management", type: "Private Top" },
      { name: "NMIMS - Narsee Monjee Mumbai", type: "Deemed" },
      { name: "K.J. Somaiya Institute of Management", type: "Private" },
    ],
    Pharmacy: [
      { name: "Bombay College of Pharmacy", type: "Government" },
      { name: "NMIMS School of Pharmacy", type: "Deemed" },
    ],
    Architecture: [
      { name: "Sir J.J. College of Architecture Mumbai", type: "Government" },
      { name: "CEPT University (Ahmedabad — nearby)", type: "Government" },
    ],
    Diploma: [
      { name: "Government Polytechnic Mumbai", type: "Government" },
      { name: "Vivekanand Education Society Polytechnic", type: "Private" },
    ],
    Undecided: [
      { name: "VJTI Mumbai", type: "Government" },
      { name: "DJ Sanghvi College of Engineering", type: "Private Top" },
      { name: "JBIMS Mumbai", type: "Government" },
    ],
  },

  Bangalore: {
    Engineering: [
      { name: "IISc Bangalore", type: "Government" },
      { name: "RV College of Engineering", type: "Private Top" },
      { name: "BMS College of Engineering", type: "Private Top" },
      { name: "MSRIT - M.S. Ramaiah Institute of Technology", type: "Private Top" },
      { name: "PES University", type: "Private Top" },
      { name: "Dayananda Sagar College of Engineering", type: "Private" },
      { name: "New Horizon College of Engineering", type: "Private" },
      { name: "RNSIT - RNS Institute of Technology", type: "Private" },
      { name: "BIT Bangalore - Bangalore Institute of Technology", type: "Government" },
    ],
    MBBS: [
      { name: "St. John's Medical College Bangalore", type: "Private Top" },
      { name: "MS Ramaiah Medical College", type: "Private Top" },
      { name: "Bangalore Medical College & Research Institute", type: "Government" },
      { name: "Kempegowda Institute of Medical Sciences", type: "Private" },
    ],
    MBA: [
      { name: "IIM Bangalore", type: "Government" },
      { name: "IIMB - IIM Bangalore", type: "Government" },
      { name: "XLRI Bangalore Campus", type: "Private Top" },
      { name: "Alliance University Bangalore", type: "Private" },
    ],
    Pharmacy: [
      { name: "Manipal College of Pharmaceutical Sciences", type: "Deemed" },
      { name: "JSS College of Pharmacy Mysore", type: "Deemed" },
    ],
    Architecture: [
      { name: "RV School of Architecture Bangalore", type: "Private Top" },
      { name: "BMS School of Architecture", type: "Private" },
    ],
    Diploma: [
      { name: "Government Polytechnic Bangalore", type: "Government" },
    ],
    Undecided: [
      { name: "RV College of Engineering", type: "Private Top" },
      { name: "PES University", type: "Private Top" },
      { name: "IIM Bangalore", type: "Government" },
    ],
  },

  Delhi: {
    Engineering: [
      { name: "IIT Delhi", type: "Government" },
      { name: "DTU - Delhi Technological University", type: "Government" },
      { name: "NSIT - Netaji Subhas Institute of Technology", type: "Government" },
      { name: "IGDTUW - Indira Gandhi Delhi", type: "Government" },
      { name: "Jamia Millia Islamia Engineering", type: "Government" },
      { name: "Amity School of Engineering Delhi", type: "Private" },
    ],
    MBBS: [
      { name: "AIIMS New Delhi", type: "Government" },
      { name: "Maulana Azad Medical College", type: "Government" },
      { name: "Lady Hardinge Medical College", type: "Government" },
      { name: "University College of Medical Sciences", type: "Government" },
    ],
    MBA: [
      { name: "IIM Delhi (FMS Delhi)", type: "Government" },
      { name: "MDI Gurgaon", type: "Government" },
      { name: "IIFT Delhi", type: "Government" },
      { name: "IMI New Delhi", type: "Private" },
    ],
    Pharmacy: [
      { name: "Jamia Hamdard School of Pharmacy", type: "Deemed" },
      { name: "Delhi Institute of Pharmaceutical Sciences", type: "Government" },
    ],
    Architecture: [
      { name: "SPA Delhi - School of Planning and Architecture", type: "Government" },
    ],
    Diploma: [
      { name: "Government Polytechnic New Delhi", type: "Government" },
    ],
    Undecided: [
      { name: "IIT Delhi", type: "Government" },
      { name: "AIIMS New Delhi", type: "Government" },
      { name: "DTU Delhi", type: "Government" },
    ],
  },

  Hyderabad: {
    Engineering: [
      { name: "IIT Hyderabad", type: "Government" },
      { name: "BITS Pilani Hyderabad Campus", type: "Deemed" },
      { name: "Osmania University College of Engineering", type: "Government" },
      { name: "CBIT - Chaitanya Bharathi Institute of Technology", type: "Private Top" },
      { name: "JNTU Hyderabad", type: "Government" },
      { name: "VNR VJIET - Vignana Jyothi", type: "Private" },
      { name: "CVR College of Engineering", type: "Private" },
      { name: "Sreenidhi Institute of Science & Technology", type: "Private" },
    ],
    MBBS: [
      { name: "Osmania Medical College Hyderabad", type: "Government" },
      { name: "Gandhi Medical College Secunderabad", type: "Government" },
      { name: "Nizam's Institute of Medical Sciences (NIMS)", type: "Government" },
      { name: "Apollo Institute of Medical Sciences", type: "Private" },
    ],
    MBA: [
      { name: "IIM Hyderabad", type: "Government" },
      { name: "ICFAI Business School Hyderabad", type: "Private" },
      { name: "Symbiosis Centre for Management Hyderabad", type: "Deemed" },
    ],
    Pharmacy: [
      { name: "JNTU College of Pharmacy Hyderabad", type: "Government" },
      { name: "Osmania University College of Technology (Pharmacy)", type: "Government" },
    ],
    Architecture: [
      { name: "SPA Hyderabad - School of Planning and Architecture", type: "Government" },
    ],
    Diploma: [
      { name: "Government Polytechnic Hyderabad", type: "Government" },
    ],
    Undecided: [
      { name: "IIT Hyderabad", type: "Government" },
      { name: "BITS Hyderabad", type: "Deemed" },
      { name: "CBIT Hyderabad", type: "Private Top" },
    ],
  },

  Chennai: {
    Engineering: [
      { name: "IIT Madras", type: "Government" },
      { name: "Anna University Chennai", type: "Government" },
      { name: "CEG - College of Engineering Guindy", type: "Government" },
      { name: "Sathyabama Institute of Science & Technology", type: "Deemed" },
      { name: "SRM Institute of Science & Technology", type: "Deemed" },
      { name: "VIT Chennai Campus", type: "Deemed" },
      { name: "SSN College of Engineering", type: "Private Top" },
    ],
    MBBS: [
      { name: "Madras Medical College", type: "Government" },
      { name: "Sri Ramachandra Institute Chennai", type: "Deemed" },
      { name: "Saveetha Medical College", type: "Private" },
      { name: "SRM Medical College Hospital", type: "Deemed" },
    ],
    MBA: [
      { name: "IIM Trichy (nearby)", type: "Government" },
      { name: "Great Lakes Institute of Management Chennai", type: "Private Top" },
      { name: "SSN School of Management", type: "Private" },
    ],
    Pharmacy: [
      { name: "JSS College of Pharmacy Ooty", type: "Deemed" },
      { name: "SRM College of Pharmacy", type: "Deemed" },
    ],
    Architecture: [
      { name: "SPA Chennai (Anna University Architecture)", type: "Government" },
    ],
    Diploma: [
      { name: "Government Polytechnic College Chennai", type: "Government" },
    ],
    Undecided: [
      { name: "IIT Madras", type: "Government" },
      { name: "SRM Chennai", type: "Deemed" },
      { name: "Great Lakes Chennai", type: "Private Top" },
    ],
  },

  Nashik: {
    Engineering: [
      { name: "K.K. Wagh Institute of Engineering Nashik", type: "Private Top" },
      { name: "Sandip Institute of Technology Nashik", type: "Private" },
      { name: "MET's Institute of Engineering Nashik", type: "Private" },
      { name: "YCCE - Yashwantrao Chavan College of Engineering", type: "Government" },
      { name: "SSVPS's College of Engineering Dhule", type: "Private" },
    ],
    MBBS: [
      { name: "Dr. Vasantrao Pawar Medical College Nashik", type: "Government" },
      { name: "Smt. Bhikaibai Sahakarbhai Naik College of Medicine", type: "Private" },
    ],
    MBA: [
      { name: "K.K. Wagh Institute of Engineering (MBA)", type: "Private" },
      { name: "Sandip University School of Management", type: "Private" },
    ],
    Pharmacy: [
      { name: "MET's Institute of Pharmacy Nashik", type: "Private" },
      { name: "K.K. Wagh College of Pharmacy", type: "Private" },
    ],
    Architecture: [
      { name: "Sandip University Architecture School", type: "Private" },
    ],
    Diploma: [
      { name: "Government Polytechnic Nashik", type: "Government" },
      { name: "MSBTE Approved Polytechnic Nashik", type: "Private" },
    ],
    Undecided: [
      { name: "K.K. Wagh Institute of Engineering", type: "Private Top" },
      { name: "Sandip University Nashik", type: "Private" },
    ],
  },

  Nagpur: {
    Engineering: [
      { name: "VNIT - Visvesvaraya National Institute of Technology", type: "Government" },
      { name: "RCOEM - Ramdeobaba College of Engineering", type: "Private Top" },
      { name: "KDK College of Engineering Nagpur", type: "Private" },
      { name: "Priyadarshini Institute of Engineering & Technology", type: "Private" },
      { name: "G.H. Raisoni College of Engineering Nagpur", type: "Private" },
    ],
    MBBS: [
      { name: "GMCH - Government Medical College Nagpur", type: "Government" },
      { name: "NKP Salve Institute of Medical Sciences", type: "Private Top" },
      { name: "Datta Meghe Institute of Medical Sciences", type: "Deemed" },
    ],
    MBA: [
      { name: "IIM Nagpur", type: "Government" },
      { name: "RCOEM Management Nagpur", type: "Private" },
      { name: "G.H. Raisoni Institute of Business Management", type: "Private" },
    ],
    Pharmacy: [
      { name: "S.P. Mandali's College of Pharmacy Nagpur", type: "Private" },
      { name: "Datta Meghe College of Pharmacy", type: "Deemed" },
    ],
    Architecture: [
      { name: "RTMNU School of Architecture Nagpur", type: "Government" },
    ],
    Diploma: [
      { name: "Government Polytechnic Nagpur", type: "Government" },
      { name: "K.D.K. Polytechnic Nagpur", type: "Private" },
    ],
    Undecided: [
      { name: "VNIT Nagpur", type: "Government" },
      { name: "RCOEM Nagpur", type: "Private Top" },
      { name: "IIM Nagpur", type: "Government" },
    ],
  },

  Other: {
    Engineering: [
      { name: "NIT (National Institute of Technology - nearest)", type: "Government" },
      { name: "IIT (Indian Institute of Technology - nearest)", type: "Government" },
      { name: "Private Engineering College (state)", type: "Private" },
    ],
    MBBS: [
      { name: "Government Medical College (state)", type: "Government" },
      { name: "Private Medical College (state)", type: "Private" },
    ],
    MBA: [
      { name: "State University MBA Program", type: "Government" },
      { name: "Private Business School (state)", type: "Private" },
    ],
    Pharmacy: [
      { name: "State Pharmacy College", type: "Government" },
    ],
    Architecture: [
      { name: "State Architecture College", type: "Government" },
    ],
    Diploma: [
      { name: "Government Polytechnic (state)", type: "Government" },
    ],
    Undecided: [
      { name: "State University (Engineering / Medical / Management)", type: "Government" },
    ],
  },
};

/**
 * Get colleges for a given city and career field.
 * Falls back to "Other" if city not found.
 */
export function getCollegesForCityAndField(
  city: string,
  field: string
): CollegeEntry[] {
  const cityData = COLLEGES_BY_CITY_AND_FIELD[city] ?? COLLEGES_BY_CITY_AND_FIELD["Other"];
  return cityData[field] ?? cityData["Undecided"] ?? [];
}

/**
 * Search colleges by query string within a city + field context.
 * Returns up to `limit` results, ranked by match position.
 */
export function searchColleges(
  query: string,
  city: string,
  field: string,
  limit = 8
): CollegeEntry[] {
  const all = getCollegesForCityAndField(city, field);
  if (!query.trim()) return all.slice(0, limit);

  const q = query.toLowerCase().trim();
  const results = all
    .filter((c) => c.name.toLowerCase().includes(q))
    .sort((a, b) => {
      const aIdx = a.name.toLowerCase().indexOf(q);
      const bIdx = b.name.toLowerCase().indexOf(q);
      return aIdx - bIdx;
    });

  return results.slice(0, limit);
}

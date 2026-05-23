/* ============================================
   BRIGHT PATH CONSULTANCY — PATH FINDER LOGIC
   Rule-based recommendation engine (no AI)
   ============================================ */

export interface PathFinderInput {
  careerInterest: string;
  preferredCity: string;
  preferredColleges: string[];
  preferredBranch: string;
  tenth: number;
  twelfth: number;
  entranceExam: string;
  examScore: number;
  category: string;
  budgetRange: string;
}

export interface Recommendation {
  careerPath: string;
  suitability: "Excellent" | "Good" | "Fair";
  suggestedBranches: string[];
  suggestedColleges: string[];
  examFocus: string[];
  counselingNote: string;
  scholarshipInfo: string;
  nextSteps: string[];
}

// ---- College Data ----
const ENGINEERING_COLLEGES_PUNE: Record<string, string[]> = {
  government: [
    "College of Engineering, Pune (COEP)",
    "PICT - Pune Institute of Computer Technology",
    "PCCOE - Pune",
    "JSPM NTC",
    "Dr. D.Y. Patil Institute of Technology",
  ],
  private_top: [
    "Symbiosis Institute of Technology (SIT)",
    "VIT Pune",
    "MIT College of Engineering",
    "Indira College of Engineering & Management",
    "Sinhgad College of Engineering",
  ],
  private_mid: [
    "AISSMSCOE",
    "Genba Sopanrao Moze College of Engineering",
    "MAEER's MITWPU",
    "Trinity College of Engineering",
    "New Horizon Institute of Technology",
  ],
};

const MBBS_COLLEGES_PUNE: Record<string, string[]> = {
  government: [
    "B.J. Medical College, Pune",
    "Sassoon General Hospital (Affiliated)",
    "Dr. D.Y. Patil Medical College, Pune",
  ],
  private: [
    "Dr. D.Y. Patil Medical College, Pimpri",
    "Bharati Vidyapeeth Deemed University Medical College",
    "Krishna Institute of Medical Sciences (KIMS)",
    "Smt. Kashibai Navale Medical College",
    "Deenanath Mangeshkar Hospital (Affiliated)",
  ],
};

const MBA_COLLEGES_PUNE: string[] = [
  "Symbiosis Institute of Business Management (SIBM)",
  "IIM Nagpur (nearby)",
  "PUMBA - Pune University MBA",
  "MIT-SOM School of Management",
  "Balaji Institute of Modern Management",
];

const DIPLOMA_COLLEGES_PUNE: string[] = [
  "Government Polytechnic Pune",
  "Cusrow Wadia Institute of Technology",
  "Bhivarabai Sawant Polytechnic",
  "Marathwada Mitra Mandal's Polytechnic",
  "Nutan Maharashtra Institute of Engineering",
];

// ---- Main Logic ----
export function generateRecommendation(input: PathFinderInput): Recommendation {
  const { careerInterest, twelfth, examScore, category, budgetRange, entranceExam, preferredBranch } = input;

  let suitability: "Excellent" | "Good" | "Fair" = "Fair";
  let careerPath = "";
  let suggestedBranches: string[] = [];
  let suggestedColleges: string[] = [];
  let examFocus: string[] = [];
  let counselingNote = "";
  let scholarshipInfo = "";
  let nextSteps: string[] = [];

  const isOpen = category === "Open" || category === "General";
  const isReserved = ["SC", "ST", "OBC", "NT", "SBC", "EWS"].includes(category);

  // ---- ENGINEERING ----
  if (careerInterest === "Engineering" || careerInterest === "engineering") {
    careerPath = "B.E. / B.Tech — Engineering";
    examFocus = ["JEE Main", "MHT-CET", "JEE Advanced (for NITs/IITs)"];

    if (preferredBranch) {
      suggestedBranches = [preferredBranch];
    } else if (twelfth >= 85) {
      suggestedBranches = ["Computer Science Engineering", "AI & Machine Learning", "Information Technology"];
    } else if (twelfth >= 70) {
      suggestedBranches = ["Mechanical Engineering", "Electronics & Telecom", "Civil Engineering"];
    } else {
      suggestedBranches = ["Civil Engineering", "Electrical Engineering", "Automobile Engineering"];
    }

    if ((entranceExam === "MHT-CET" && examScore >= 140) || (entranceExam === "JEE" && examScore >= 150)) {
      suitability = "Excellent";
      suggestedColleges = [...ENGINEERING_COLLEGES_PUNE.government, ...ENGINEERING_COLLEGES_PUNE.private_top.slice(0, 2)];
      counselingNote = "Excellent scores! You qualify for top government and private engineering colleges. Focus on COEP and PICT for CS/IT branches.";
    } else if ((entranceExam === "MHT-CET" && examScore >= 100) || (entranceExam === "JEE" && examScore >= 100)) {
      suitability = "Good";
      suggestedColleges = [...ENGINEERING_COLLEGES_PUNE.private_top, ...ENGINEERING_COLLEGES_PUNE.private_mid.slice(0, 2)];
      counselingNote = "Good score! You have access to many reputed private colleges. We recommend applying broadly for better options.";
    } else {
      suitability = "Fair";
      suggestedColleges = [...ENGINEERING_COLLEGES_PUNE.private_mid];
      counselingNote = "Don't worry! Many good colleges accept students with your score range. Let us help you find the best match.";
    }

    if (budgetRange === "Under 1 Lakh" || budgetRange === "1–2 Lakhs") {
      scholarshipInfo = "You may be eligible for Government EBC/Minority scholarships, MahaDBT, and college-specific fee waivers. We'll help you apply!";
    } else if (isReserved) {
      scholarshipInfo = "As a reserved category student, you qualify for government fee concessions, scholarships under DTE Maharashtra, and hostel benefits.";
    } else {
      scholarshipInfo = "Apply for merit-based scholarships through the college and government schemes. Loans from SBI, Canara Bank are also available.";
    }

    nextSteps = [
      "Register for MHT-CET / JEE (if not done)",
      "Prepare documents: 10th & 12th marksheets, category certificate",
      "Shortlist 5–8 colleges based on your CET score",
      "Book personalized counseling with Bright Path to finalize admission",
    ];
  }

  // ---- MBBS / MEDICAL ----
  else if (careerInterest === "MBBS" || careerInterest === "Medical") {
    careerPath = "MBBS / Medical — Healthcare";
    examFocus = ["NEET UG", "AIQ Counseling", "State CET (Maharashtra)"];

    if (preferredBranch) {
      suggestedBranches = [preferredBranch];
    } else if (examScore >= 600) {
      suggestedBranches = ["MBBS", "BDS (Dental)"];
    } else if (examScore >= 450) {
      suggestedBranches = ["MBBS", "BAMS (Ayurvedic)", "BHMS (Homeopathic)"];
    } else {
      suggestedBranches = ["BAMS", "BHMS", "BPT (Physiotherapy)", "B.Sc Nursing"];
    }

    if (examScore >= 600) {
      suitability = "Excellent";
      suggestedColleges = [...MBBS_COLLEGES_PUNE.government, ...MBBS_COLLEGES_PUNE.private.slice(0, 2)];
      counselingNote = "Outstanding NEET score! Government MBBS seats are within reach. Apply for AIQ and State counseling immediately.";
    } else if (examScore >= 450) {
      suitability = "Good";
      suggestedColleges = [...MBBS_COLLEGES_PUNE.private];
      counselingNote = "Good NEET score for private MBBS colleges. Explore management quota and NRI quota if needed. BAMS/BDS are great alternatives.";
    } else {
      suitability = "Fair";
      suggestedColleges = [
        "Smt. Kashibai Navale Medical College",
        "BAMS Colleges through AYUSH Counseling",
        "D.Y. Patil B.Sc Nursing College",
      ];
      counselingNote = "BAMS, BHMS, BPT, and Nursing are excellent medical careers with great job prospects. Let us explore the best options for you.";
    }

    scholarshipInfo = isReserved
      ? "Reserved category students get significant fee concessions in government medical colleges. Apply through DMER Maharashtra."
      : "Merit scholarships available in private medical colleges. Education loans up to ₹20–25 Lakhs available with loan guarantee schemes.";

    nextSteps = [
      "Verify NEET qualification and score",
      "Register for AIQ Counseling on MCC website",
      "Register for Maharashtra State CET Cell counseling",
      "Prepare: NEET scorecard, 10th/12th certificates, category certificate",
      "Book a session with Bright Path for college shortlisting",
    ];
  }

  // ---- MBA ----
  else if (careerInterest === "MBA") {
    careerPath = "MBA — Business Management";
    examFocus = ["MAH-MBA CET", "CAT", "CMAT", "XAT"];
    suggestedBranches = preferredBranch
      ? [preferredBranch]
      : ["Marketing", "Finance", "Human Resources", "Operations", "Business Analytics"];
    suggestedColleges = MBA_COLLEGES_PUNE;
    suitability = twelfth >= 60 ? "Excellent" : "Good";
    counselingNote = "MBA opens doors to management roles across industries. Focus on MAH-MBA CET for Maharashtra state seats.";
    scholarshipInfo = "Many MBA colleges offer scholarships based on entrance exam scores. Apply for government and bank loans for fees above ₹3L.";
    nextSteps = [
      "Appear for MAH-MBA CET / CAT / CMAT",
      "Shortlist colleges based on score",
      "Prepare Statement of Purpose (SOP)",
      "Book counseling to finalize college choice",
    ];
  }

  // ---- DIPLOMA ----
  else if (careerInterest === "Diploma") {
    careerPath = "Diploma in Engineering / Technology";
    examFocus = ["MAH-Diploma CET", "10th Score Based"];
    suggestedBranches = preferredBranch
      ? [preferredBranch]
      : ["Computer Engineering", "Mechanical Engineering", "Electronics", "Civil Engineering"];
    suggestedColleges = DIPLOMA_COLLEGES_PUNE;
    suitability = "Good";
    counselingNote = "Diploma is a great stepping stone into engineering at a lower cost. You can later pursue direct second-year B.E. through Lateral Entry.";
    scholarshipInfo = "Government scholarships and fee waivers are available for Diploma students. MahaDBT portal covers most government polytechnics.";
    nextSteps = [
      "Register for MAH-Diploma CET (or apply on 10th merit)",
      "Shortlist polytechnic colleges",
      "Book a counseling session for guidance",
    ];
  }

  // ---- UNDECIDED / OTHER ----
  else {
    careerPath = "Career Exploration — Let's Find Your Path!";
    examFocus = ["NEET", "JEE", "MHT-CET", "MAH-CET"];
    suggestedBranches = ["Engineering", "Medical", "MBA", "Architecture", "Pharmacy"];
    suggestedColleges = [
      ...ENGINEERING_COLLEGES_PUNE.private_top.slice(0, 2),
      ...MBBS_COLLEGES_PUNE.private.slice(0, 2),
      ...MBA_COLLEGES_PUNE.slice(0, 2),
    ];
    suitability = "Good";
    counselingNote = "No worries — it's completely okay to be undecided! Our expert counselors will assess your strengths and guide you to the perfect career.";
    scholarshipInfo = "Scholarship and financial aid options vary by course. We'll help you explore the best options once a career path is finalized.";
    nextSteps = [
      "Schedule a FREE career assessment session with Bright Path",
      "Take our interest & aptitude evaluation",
      "Explore top career options based on your strengths",
      "Finalize and prepare for the right entrance exam",
    ];
  }

  return {
    careerPath,
    suitability,
    suggestedBranches,
    suggestedColleges,
    examFocus,
    counselingNote,
    scholarshipInfo,
    nextSteps,
  };
}

// ---- Branch Options by Career ----
export const BRANCH_OPTIONS: Record<string, string[]> = {
  Engineering: [
    "Computer Science Engineering",
    "Information Technology",
    "AI & Machine Learning",
    "Electronics & Telecom",
    "Mechanical Engineering",
    "Civil Engineering",
    "Electrical Engineering",
    "Automobile Engineering",
    "Chemical Engineering",
  ],
  "MBBS": ["MBBS", "BDS (Dental)", "BAMS (Ayurvedic)", "BHMS (Homeopathic)", "BPT (Physiotherapy)", "B.Sc Nursing"],
  MBA: ["Marketing", "Finance", "Human Resources", "Operations", "Business Analytics", "International Business"],
  Pharmacy: ["B.Pharm", "D.Pharm", "M.Pharm", "Pharm.D"],
  Architecture: ["B.Arch", "Interior Design", "Urban Planning"],
  Diploma: ["Computer Engineering", "Mechanical Engineering", "Electronics", "Civil Engineering", "Electrical Engineering"],
  Undecided: [],
};

// ---- City Options ----
export const CITY_OPTIONS = ["Pune", "Mumbai", "Bangalore", "Delhi", "Hyderabad", "Chennai", "Nashik", "Nagpur", "Other"];

// ---- Budget Options ----
export const BUDGET_OPTIONS = ["Under 1 Lakh", "1–2 Lakhs", "2–5 Lakhs", "5–10 Lakhs", "10 Lakhs+", "Need Scholarship"];

// ---- Category Options ----
export const CATEGORY_OPTIONS = ["Open / General", "OBC", "SC", "ST", "NT", "SBC", "EWS", "Minority", "PH / Disabled"];

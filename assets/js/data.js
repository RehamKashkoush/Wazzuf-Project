/* ============================================================
   WAZZUF — shared data layer
   In a real product this would come from an API. Here it lives
   in one place so every page (jobs list, details, apply, saved,
   applications) reads from the same source of truth.
   ============================================================ */

const WAZZUF_JOBS = [
  {
    id: "j1",
    title: "Frontend Developer",
    company: "Google",
    badge: "google",
    badgeLabel: "G",
    location: "Cairo, Egypt",
    type: "Full Time",
    level: "Mid Level",
    category: "Development",
    posted: 1,
    salary: "EGP 25,000 – 35,000",
    description:
      "We're looking for a Frontend Developer to build fast, accessible interfaces used by millions of people across our consumer products. You'll work closely with design and backend teams to ship polished features end to end.",
    requirements: [
      "2+ years experience with HTML, CSS and JavaScript",
      "Experience with React or a similar component framework",
      "Comfortable turning Figma designs into responsive UI",
      "Strong problem-solving and debugging skills",
    ],
    skills: ["HTML", "CSS", "JavaScript", "React"],
    about:
      "Google is a global technology company focused on search, cloud computing, software and hardware that helps billions of people every day.",
  },
  {
    id: "j2",
    title: ".NET Developer",
    company: "Microsoft",
    badge: "ms",
    badgeLabel: "M",
    location: "Cairo, Egypt",
    type: "Full Time",
    level: "Mid Level",
    category: "Development",
    posted: 3,
    salary: "EGP 30,000 – 40,000",
    description:
      "Join our regional engineering team building backend services for enterprise customers across the Middle East, with a focus on reliability and clean API design.",
    requirements: [
      "3+ years experience with C# and .NET / .NET Core",
      "Solid understanding of REST APIs and SQL Server",
      "Experience with Azure is a plus",
      "Comfortable working in an agile team",
    ],
    skills: ["C#", ".NET", "SQL Server", "Azure"],
    about:
      "Microsoft builds the platforms and tools that empower people and organizations to achieve more, from Windows and Azure to Office.",
  },
  {
    id: "j3",
    title: "UI/UX Designer",
    company: "Amazon",
    badge: "amazon",
    badgeLabel: "A",
    location: "Giza, Egypt",
    type: "Full Time",
    level: "Senior",
    category: "Design",
    posted: 3,
    salary: "EGP 28,000 – 38,000",
    description:
      "Design end-to-end experiences for shopping and logistics products used by customers across the region. You'll own flows from research through to final UI.",
    requirements: [
      "4+ years of product design experience",
      "Strong portfolio showing end-to-end UX process",
      "Expert in Figma and design systems",
      "Comfortable presenting and defending design decisions",
    ],
    skills: ["Figma", "UX Research", "Prototyping", "Design Systems"],
    about:
      "Amazon is a global e-commerce and cloud computing company obsessed with building for the customer.",
  },
  {
    id: "j4",
    title: "Data Analyst",
    company: "Vodafone",
    badge: "vodafone",
    badgeLabel: "V",
    location: "Cairo, Egypt",
    type: "Full Time",
    level: "Entry",
    category: "Data",
    posted: 3,
    salary: "EGP 18,000 – 24,000",
    description:
      "Support commercial and network teams with clear, reliable reporting. You'll turn raw usage and sales data into dashboards decision makers actually use.",
    requirements: [
      "1+ years experience with SQL and Excel",
      "Familiarity with Power BI or similar BI tools",
      "Strong attention to detail",
      "Good written English and Arabic",
    ],
    skills: ["SQL", "Power BI", "Excel", "Python"],
    about:
      "Vodafone Egypt is one of the country's leading telecom operators, connecting millions of customers every day.",
  },
  {
    id: "j5",
    title: "Backend Developer",
    company: "Orange",
    badge: "orange",
    badgeLabel: "O",
    location: "Alexandria, Egypt",
    type: "Full Time",
    level: "Mid Level",
    category: "Development",
    posted: 5,
    salary: "EGP 22,000 – 30,000",
    description:
      "Build and maintain the services powering our customer self-care app, working across authentication, billing and notifications systems.",
    requirements: [
      "2+ years experience with Node.js or Laravel",
      "Understanding of relational databases",
      "Experience writing and consuming REST APIs",
      "Basic knowledge of Docker is a plus",
    ],
    skills: ["Node.js", "Laravel", "MySQL", "REST APIs"],
    about:
      "Orange Egypt provides mobile, internet and digital services to customers across the country.",
  },
  {
    id: "j6",
    title: "Product Designer",
    company: "Microsoft",
    badge: "ms",
    badgeLabel: "M",
    location: "Cairo, Egypt",
    type: "Full Time",
    level: "Senior",
    category: "Design",
    posted: 7,
    salary: "EGP 32,000 – 42,000",
    description:
      "Shape the design direction for a suite of productivity tools used by enterprise teams, partnering closely with PM and engineering.",
    requirements: [
      "5+ years of product design experience",
      "Experience shipping design systems at scale",
      "Strong communication and stakeholder management",
      "Portfolio demonstrating measurable product impact",
    ],
    skills: ["Figma", "Design Systems", "Interaction Design"],
    about:
      "Microsoft builds the platforms and tools that empower people and organizations to achieve more.",
  },
  {
    id: "j7",
    title: "Digital Marketing Specialist",
    company: "Talabat",
    badge: "talabat",
    badgeLabel: "T",
    location: "Cairo, Egypt",
    type: "Full Time",
    level: "Mid Level",
    category: "Marketing",
    posted: 2,
    salary: "EGP 16,000 – 22,000",
    description:
      "Plan and run performance campaigns across Meta, Google and TikTok to grow orders in key cities, and report on what's actually working.",
    requirements: [
      "2+ years running paid social or search campaigns",
      "Comfortable reading campaign analytics daily",
      "Experience with Meta Ads Manager and Google Ads",
      "Arabic and English copywriting skills",
    ],
    skills: ["Meta Ads", "Google Ads", "Analytics", "SEO"],
    about:
      "Talabat is one of the region's leading food and grocery delivery platforms, operating across the Middle East.",
  },
  {
    id: "j8",
    title: "QA Engineer",
    company: "Instabug",
    badge: "instabug",
    badgeLabel: "I",
    location: "Remote, Egypt",
    type: "Full Time",
    level: "Entry",
    category: "Development",
    posted: 6,
    salary: "EGP 15,000 – 20,000",
    description:
      "Own manual and automated testing for our mobile SDK dashboard, catching issues before customers do.",
    requirements: [
      "1+ years in manual or automated QA",
      "Familiarity with bug tracking and test case tools",
      "Basic scripting knowledge (JavaScript or Python)",
      "Sharp eye for detail and edge cases",
    ],
    skills: ["QA", "Test Cases", "JavaScript", "Automation"],
    about:
      "Instabug helps mobile teams monitor and fix issues in their apps, trusted by developers worldwide.",
  },
  {
    id: "j9",
    title: "Marketing Intern",
    company: "Vezeeta",
    badge: "vezeeta",
    badgeLabel: "V",
    location: "Cairo, Egypt",
    type: "Part Time",
    level: "Entry",
    category: "Marketing",
    posted: 1,
    salary: "EGP 4,000 – 6,000",
    description:
      "Support the content and social team with scheduling, copywriting and basic performance reporting across our channels.",
    requirements: [
      "Currently studying or recent graduate",
      "Strong written Arabic and English",
      "Comfortable with Canva or similar tools",
      "Eager to learn digital marketing fundamentals",
    ],
    skills: ["Content", "Social Media", "Canva"],
    about:
      "Vezeeta is a leading digital healthcare platform connecting patients with doctors across the MENA region.",
  },
  {
    id: "j10",
    title: "Mobile Developer (Flutter)",
    company: "Fawry",
    badge: "fawry",
    badgeLabel: "F",
    location: "Cairo, Egypt",
    type: "Full Time",
    level: "Mid Level",
    category: "Development",
    posted: 4,
    salary: "EGP 24,000 – 32,000",
    description:
      "Build features for our consumer payments app used by millions of Egyptians every month, with a strong focus on reliability.",
    requirements: [
      "2+ years experience with Flutter or native mobile development",
      "Understanding of secure payment flows",
      "Experience with REST APIs and state management",
      "Published app(s) on Play Store or App Store is a plus",
    ],
    skills: ["Flutter", "Dart", "REST APIs", "Mobile"],
    about:
      "Fawry is Egypt's leading electronic payments network, processing millions of transactions daily.",
  },
  {
    id: "j11",
    title: "Content Writer",
    company: "Talabat",
    badge: "talabat",
    badgeLabel: "T",
    location: "Remote, Egypt",
    type: "Contract",
    level: "Entry",
    category: "Marketing",
    posted: 8,
    salary: "EGP 8,000 – 12,000",
    description:
      "Write clear, engaging copy for app notifications, campaigns and landing pages across our markets.",
    requirements: [
      "1+ years of copywriting or content experience",
      "Excellent written Arabic and English",
      "Comfortable working to a brand voice guide",
      "Portfolio of published work",
    ],
    skills: ["Copywriting", "Arabic", "English", "SEO"],
    about:
      "Talabat is one of the region's leading food and grocery delivery platforms, operating across the Middle East.",
  },
  {
    id: "j12",
    title: "Business Analyst",
    company: "Amazon",
    badge: "amazon",
    badgeLabel: "A",
    location: "Cairo, Egypt",
    type: "Full Time",
    level: "Mid Level",
    category: "Data",
    posted: 9,
    salary: "EGP 26,000 – 34,000",
    description:
      "Analyze operational data to support decisions across our logistics network, working directly with regional operations leaders.",
    requirements: [
      "2+ years in a business or data analyst role",
      "Strong SQL and spreadsheet skills",
      "Experience presenting findings to stakeholders",
      "Bachelor's degree in a quantitative field",
    ],
    skills: ["SQL", "Excel", "Tableau", "Analytics"],
    about:
      "Amazon is a global e-commerce and cloud computing company obsessed with building for the customer.",
  },
];

const WAZZUF_CATEGORIES = [
  { key: "Development", icon: "i-code", color: "#2652E3" },
  { key: "Design", icon: "i-palette", color: "#9333EA" },
  { key: "Marketing", icon: "i-megaphone", color: "#059669" },
  { key: "Data", icon: "i-chart", color: "#DB2777" },
];

const WAZZUF_COMPANIES = [
  "Google",
  "Microsoft",
  "Amazon",
  "Vodafone",
  "Orange",
  "Talabat",
  "Instabug",
  "Vezeeta",
  "Fawry",
];

/* ---------- tiny shared utilities used by every page ---------- */

function wzTimeAgo(days) {
  if (days === 0) return "Today";
  if (days === 1) return "1 day ago";
  if (days < 30) return days + " days ago";
  return Math.floor(days / 30) + " months ago";
}

function wzJobById(id) {
  return WAZZUF_JOBS.find(function (j) {
    return j.id === id;
  });
}

function wzGetSaved() {
  try {
    return JSON.parse(localStorage.getItem("wazzuf_saved") || "[]");
  } catch (e) {
    return [];
  }
}
function wzSetSaved(arr) {
  localStorage.setItem("wazzuf_saved", JSON.stringify(arr));
}
function wzIsSaved(id) {
  return wzGetSaved().indexOf(id) !== -1;
}
function wzToggleSaved(id) {
  var saved = wzGetSaved();
  var i = saved.indexOf(id);
  if (i === -1) {
    saved.unshift(id);
  } else {
    saved.splice(i, 1);
  }
  wzSetSaved(saved);
  return wzIsSaved(id);
}

function wzGetApplications() {
  try {
    return JSON.parse(localStorage.getItem("wazzuf_applications") || "[]");
  } catch (e) {
    return [];
  }
}
function wzAddApplication(app) {
  var apps = wzGetApplications();
  apps.unshift(app);
  localStorage.setItem("wazzuf_applications", JSON.stringify(apps));
}
function wzHasApplied(jobId) {
  return wzGetApplications().some(function (a) {
    return a.jobId === jobId;
  });
}
function wzRemoveApplication(jobId) {
  var targetId = String(jobId);
  var apps = wzGetApplications().filter(function (a) {
    return String(a.jobId) !== targetId;
  });
  localStorage.setItem("wazzuf_applications", JSON.stringify(apps));
}

function wzGetUser() {
  try {
    return JSON.parse(localStorage.getItem("wazzuf_user") || "null");
  } catch (e) {
    return null;
  }
}
function wzSetUser(user) {
  localStorage.setItem("wazzuf_user", JSON.stringify(user));
}
function wzLogout() {
  localStorage.removeItem("wazzuf_user");
}

function wzInitials(name) {
  if (!name) return "AM";
  var parts = name.trim().split(/\s+/);
  var initials = parts[0][0] + (parts[1] ? parts[1][0] : "");
  return initials.toUpperCase();
}

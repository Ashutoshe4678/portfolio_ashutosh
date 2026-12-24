export const PROFILE = {
  name: "Ashutosh Keshri",
  initials: "AK",
  tagline: "AI/ML & Systems Software Engineer",
  subtitle:
    "B.Tech. Software Engineering undergraduate at Delhi Technological University (DTU). Building low-latency computer vision pipelines, RAG architectures, and concurrent C++ systems.",
  location: "New Delhi, India",
  email: "ashutoshkeshri_23mc036@dtu.ac.in",
  phone: "+91 7367893597",
  avatarUrl: "/avatar.jpg",
  availability: "Open to SWE & AI/ML Internships / Full-Time Roles",
  socials: {
    github: "https://github.com/Ashutoshe4678",
    linkedin: "https://www.linkedin.com/in/ashutosh-keshri-74281328a/",
    leetcode: "https://leetcode.com/",
  },
  highlights: [
    { label: "DSA Problems Solved", value: "600+" },
    { label: "JEE Main Percentile", value: "98.47%" },
    { label: "UAV Inference Speed", value: "45 ms/frame" },
    { label: "DTU CGPA", value: "7.93 / 10" },
  ],
};

export const EXPERIENCE = [
  {
    role: "AI/ML Intern",
    company: "VektorDynamics Private Limited",
    period: "June 2026 – July 2026",
    location: "Delhi, India",
    metrics: ["31.4% mAP@0.5", "56.2% Precision", "~45 ms/frame"],
    bullets: [
      "Developed a computer vision pipeline using YOLOv8 and OpenCV to detect objects in aerial UAV imagery.",
      "Automated image preprocessing and batch inference workflows for aerial image datasets.",
      "Evaluated model performance using precision, recall, and mAP, achieving 31.4% mAP@0.5 and 56.2% precision.",
      "Benchmarked inference performance, achieving approximately 45 ms/frame on aerial footage.",
    ],
  },
];

export const PROJECTS = [
  {
    title: "AI Multi-Document Research Assistant (RAG)",
    category: "AI / LLM",
    summary:
      "End-to-end multi-PDF question-answering pipeline with semantic search, chunk deduplication, and context-grounded citations powered by Llama 3.3.",
    tech: [
      "Python",
      "LangChain",
      "PyMuPDF",
      "SentenceTransformers",
      "ChromaDB",
      "Groq API",
      "Streamlit",
      "Pytest",
    ],
    highlights: [
      "Built a multi-PDF QA pipeline with document parsing, recursive chunking, and dense embeddings.",
      "Implemented semantic search via SentenceTransformers and ChromaDB with top-k retrieval and deduplication.",
      "Integrated Llama 3.3 via Groq API for grounded answers with document and page-level citations.",
      "Added Pytest test suites and robust error handling for ingestion and retrieval.",
    ],
    githubUrl: "https://github.com/Ashutoshe4678?tab=repositories",
    liveUrl: "",
  },
  {
    title: "Multithreaded TCP Server in C++",
    category: "Systems",
    summary:
      "High-concurrency TCP server engineered from scratch with a custom thread pool, bounded client queue, and overload protection.",
    tech: [
      "C++",
      "TCP/IP",
      "Socket Programming",
      "Multithreading",
      "Mutex",
      "Condition Variables",
      "Python",
    ],
    highlights: [
      "Built a concurrent TCP server using raw socket programming for simultaneous client connections.",
      "Designed a worker thread pool and bounded client queue synchronized with mutexes and condition variables.",
      "Added queue-capacity checks and server-busy responses to gracefully handle overload.",
      "Wrote a Python load-testing script to simulate concurrent clients and validate queue behavior.",
    ],
    githubUrl: "https://github.com/Ashutoshe4678?tab=repositories",
    liveUrl: "",
  },
  {
    title: "Customer Churn Prediction",
    category: "Machine Learning",
    summary:
      "Full-stack machine learning web app predicting telecom customer churn with a Flask REST backend deployed on Render.",
    tech: ["Python", "Flask", "Scikit-learn", "Pandas", "NumPy", "Joblib"],
    highlights: [
      "Built an end-to-end ML application predicting telecom customer churn from structured customer records.",
      "Executed preprocessing, feature engineering, one-hot encoding, and feature scaling.",
      "Trained Logistic Regression and Random Forest classifiers, achieving 78.75% accuracy with Random Forest.",
      "Served the serialized model through a Flask backend and deployed it on Render.",
    ],
    githubUrl: "https://github.com/Ashutoshe4678?tab=repositories",
    liveUrl: "",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Languages",
    items: ["C++", "C", "Python", "SQL", "JavaScript"],
  },
  {
    title: "AI / ML & Vision",
    items: [
      "Machine Learning",
      "Computer Vision",
      "YOLOv8",
      "OpenCV",
      "Scikit-learn",
      "RAG",
      "LangChain",
      "SentenceTransformers",
    ],
  },
  {
    title: "Frameworks & Data",
    items: ["Flask", "React.js", "Node.js", "Pandas", "NumPy", "Streamlit"],
  },
  {
    title: "Databases & Vector Stores",
    items: ["MongoDB", "ChromaDB", "FAISS", "MySQL"],
  },
  {
    title: "Core CS",
    items: [
      "DSA",
      "OOP",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
      "TCP/IP",
      "Multithreading",
    ],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Jupyter", "Google Colab"],
  },
];

export const EDUCATION = [
  {
    institution: "Delhi Technological University",
    degree: "B.Tech. in Software Engineering (CSE)",
    period: "Aug 2023 – May 2027",
    location: "New Delhi, India",
    score: "CGPA: 7.93 / 10",
  },
  {
    institution: "Anugrah Narayan College, Patna",
    degree: "Bihar Board Class XII",
    period: "2021 – 2022",
    location: "Bihar, India",
    score: "79.6%",
  },
  {
    institution: "Central English School, Sasaram",
    degree: "CBSE Class X",
    period: "2019 – 2020",
    location: "Bihar, India",
    score: "93.2%",
  },
];

export const ACHIEVEMENTS = [
  {
    title: "600+ Algorithmic Problems Solved",
    detail: "Across LeetCode, CodeChef, and GeeksforGeeks.",
  },
  {
    title: "JEE Main 98.47 Percentile & JEE Advanced AIR 26,654",
    detail: "2023 cohort; also qualified IMO and NSO.",
  },
  {
    title: "PM YASASVI Scholarship Recipient",
    detail: "Awarded by the Government of India (INR 2.8 lakh annually).",
  },
];

export const LEADERSHIP = [
  {
    role: "Campus Ambassador",
    org: "Physics Wallah Pvt. Ltd.",
    detail:
      "Generated INR 2 lakh+ in revenue through campus outreach and digital promotional campaigns.",
  },
  {
    role: "Corporate Executive",
    org: "E-Cell, DTU",
    detail:
      "Coordinated entrepreneurship events and supported event planning and execution with cross-functional teams.",
  },
];

// Mock data for Sandeepan Verma's Fighter Jet Portfolio

export const personalInfo = {
  name: "Sandeepan Verma",
  title: "AI & ML Researcher",
  tagline: "Research-driven undergraduate specializing in Machine Learning, Generative AI, and Agentic Systems",
  email: "sandeepanverma2310@gmail.com",
  phone: "+91 7991429447",
  location: "Bhubaneswar, Odisha, India",
  linkedin: "https://www.linkedin.com/in/sandeepan-verma-28661a336/",
  github: "https://github.com/sandeepan-verma07",
  summary: "Research-driven undergraduate specializing in Machine Learning, Generative AI, and Agentic Systems. Skilled in LLMs, RAG pipelines, and Deep Learning, with ongoing research in hallucination mitigation using retrieval-grounded optimization. Experienced in end-to-end ML workflows using Python, TensorFlow, and PyTorch. Passionate about AI safety, scalable model development, and data-driven problem solving."
};

export const researchInterests = [
  "LLMs",
  "RAG Systems",
  "Hallucination Mitigation",
  "Generative Modeling",
  "AI Agents",
  "GANs",
  "Deep Learning",
  "NLP",
  "Applied Machine Learning"
];

export const technicalSkills = {
  languages: ["Python", "Java", "C"],
  frameworks: ["NumPy", "Pandas", "Scikit-learn", "Seaborn", "Matplotlib", "PyTorch", "TensorFlow", "Keras", "MATLAB"],
  aiTechniques: ["LLM Fine-Tuning", "RAG Systems", "GANs", "Deep Learning", "NLP", "Agentic AI"],
  tools: ["LangChain", "Streamlit", "Flask", "Git", "GitHub"],
  cloud: ["Oracle Cloud Infrastructure", "Oracle Database"],
  softSkills: ["Research Writing", "Analytical Thinking", "Collaboration", "Communication"]
};

export const projects = [
  {
    id: 1,
    title: "Hallucination Mitigation in LLMs using RAG",
    status: "Ongoing Research",
    description: "Developing techniques to reduce hallucinations in LLMs using retrieval-grounded factual reinforcement. Built RAG pipelines with LangChain and vector embeddings for evidence-backed responses.",
    highlights: ["Response consistency", "Source verification", "Agentic optimization"],
    techStack: ["LangChain", "Vector Embeddings", "Python", "LLMs"]
  },
  {
    id: 2,
    title: "CropSense — AI-Powered Yield Prediction",
    status: "Smart India Hackathon",
    description: "Built a multilingual AI web app for crop yield prediction using TensorFlow, Keras, and Google Gemini API. Integrated real-time rainfall data and developed a deep learning model for accurate yield forecasting.",
    highlights: ["Multilingual support (English & Odia)", "Real-time data integration", "Personalized recommendations"],
    techStack: ["Python", "TensorFlow", "Keras", "Streamlit", "Pandas", "NumPy", "Gemini API", "Open-Meteo API"]
  }
];

export const certifications = [
  {
    id: 1,
    title: "Oracle Cloud Infrastructure 2025",
    subtitle: "AI Foundations Associate",
    issuer: "Oracle"
  },
  {
    id: 2,
    title: "Oracle Cloud Infrastructure 2025",
    subtitle: "Generative AI Professional",
    issuer: "Oracle"
  }
];

export const education = {
  degree: "B.Tech in Computer Science & Engineering (AI & ML)",
  university: "Kalinga Institute of Industrial Technology (KIIT University)",
  duration: "2024 – 2028",
  cgpa: "8.66",
  expectedGraduation: "Aug 2028",
  school: {
    name: "St. Joseph's Senior Secondary School, Kanpur",
    year: "2023",
    details: "Completed Class 12 (PCMB)"
  }
};

export const aircraft = [
  {
    id: 1,
    name: "Sukhoi Su-30MKI",
    codename: "Flanker-H",
    role: "Air Superiority Fighter",
    description: "The backbone of IAF's air superiority fleet. A twin-engine, highly maneuverable 4++ generation fighter with supermaneuverability capabilities.",
    specs: {
      maxSpeed: "2,120 km/h",
      range: "3,000 km",
      ceiling: "17,300 m",
      thrust: "25,000 lbf × 2"
    },
    image: "https://images.unsplash.com/photo-1591885544238-d93cf977230d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxTdS0zME1LSSUyMGZpZ2h0ZXIlMjBqZXR8ZW58MHx8fHwxNzY1Mzg5ODc3fDA&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 2,
    name: "Dassault Rafale",
    codename: "Omnirole",
    role: "Multirole Combat Aircraft",
    description: "IAF's cutting-edge 4.5 generation fighter. Features advanced avionics, AESA radar, and nuclear strike capability with exceptional combat versatility.",
    specs: {
      maxSpeed: "1,912 km/h",
      range: "3,700 km",
      ceiling: "15,240 m",
      thrust: "16,500 lbf × 2"
    },
    image: "https://images.unsplash.com/photo-1665504162041-b15458e47017?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxSYWZhbGUlMjBmaWdodGVyJTIwamV0fGVufDB8fHx8MTc2NTM4OTg4Mnww&ixlib=rb-4.1.0&q=85"
  },
  {
    id: 3,
    name: "MiG-21 Bison",
    codename: "Fishbed",
    role: "Interceptor / Multi-role",
    description: "The legendary supersonic fighter that has served IAF for decades. Upgraded Bison variant features modern avionics and BVR missile capability.",
    specs: {
      maxSpeed: "2,175 km/h",
      range: "1,470 km",
      ceiling: "17,800 m",
      thrust: "14,307 lbf"
    },
    image: "https://images.unsplash.com/photo-1749745862360-d369c70a47c1?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwyfHxNaUctMjElMjBmaWdodGVyfGVufDB8fHx8MTc2NTM4OTg4N3ww&ixlib=rb-4.1.0&q=85"
  }
];

export const heroImages = {
  main: "https://images.unsplash.com/photo-1591885544238-d93cf977230d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzR8MHwxfHNlYXJjaHwxfHxTdS0zME1LSSUyMGZpZ2h0ZXIlMjBqZXR8ZW58MHx8fHwxNzY1Mzg5ODc3fDA&ixlib=rb-4.1.0&q=85",
  cockpit: "https://images.unsplash.com/photo-1585836452451-3f85c51df7e0?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzh8MHwxfHNlYXJjaHwxfHxtaWxpdGFyeSUyMGNvY2twaXQlMjBIVUR8ZW58MHx8fHwxNzY1Mzg5ODk0fDA&ixlib=rb-4.1.0&q=85"
};

export interface SocialLink {
  label: string;
  href: string;
  handle?: string;
}

export interface LanguageSkill {
  name: string;
  level: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export const profile = {
  name: "Drashti Bhaveshkumar Joshi",
  shortName: "Drashti Joshi",
  initials: "DJ",
  role: "AI/ML Engineer & M.Sc. Student",
  location: "Magdeburg, Germany",
  origin: "Gujarat, India",
  email: "joshidrashti65@gmail.com",
  cvPath: "/Drashti_Joshi_CV.pdf",
  avatarPath: "/avatar.jpeg",
  headline:
    "I build AI systems, test them honestly, and explain what the numbers really mean.",
  introParagraphs: [
    "I'm a Master's student in Data and Knowledge Engineering at Otto von Guericke University Magdeburg, focusing on Machine Learning, NLP, Computer Vision, and Generative AI.",
    "Before moving to Germany, I worked as a Founding AI Engineer at The Product Works and interned at ISRO's Space Applications Centre and the National Technical Research Organisation (NTRO). Along the way, I won Smart India Hackathon 2023 and published speech recognition research for Gujarati.",
    "Right now, I'm looking for a Werkstudent or research role (remote or hybrid) where I can build, evaluate, and ship reliable ML and LLM systems.",
  ],
  currently: {
    summary:
      "Studying M.Sc. Data & Knowledge Engineering at OVGU Magdeburg, researching vision-language models for driving-scene anomaly detection, learning German, and looking for a Werkstudent role in AI/ML or data.",
    seeking: "Werkstudent / Research Assistant in AI, ML, or Data (remote or hybrid)",
  },
  social: [
    {
      label: "GitHub",
      href: "https://github.com/drash3103",
      handle: "drash3103",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/drashti-joshi-a4a241259",
      handle: "drashti-joshi-a4a241259",
    },
  ] satisfies SocialLink[],
  languages: [
    { name: "Gujarati", level: "Native" },
    { name: "English", level: "C1" },
    { name: "Hindi", level: "C1" },
    { name: "German", level: "A2 (learning)" },
  ] satisfies LanguageSkill[],
  skills: [
    {
      category: "Generative AI & LLMs",
      items: [
        "LangChain",
        "LangGraph",
        "Hugging Face Transformers",
        "RAG",
        "FastMCP / MCP",
        "Ollama",
        "Agentic AI",
        "Prompt Engineering",
        "Claude Code",
        "GitHub Copilot",
      ],
    },
    {
      category: "ML, Deep Learning & Evaluation",
      items: [
        "PyTorch",
        "Scikit-Learn",
        "XGBoost",
        "CNNs & LSTMs",
        "SHAP",
        "Grad-CAM",
        "FGSM Robustness",
        "OOD Detection & Calibration",
        "WER / ROUGE / AUROC",
      ],
    },
    {
      category: "Computer Vision & Data",
      items: [
        "OpenCV",
        "YOLOv8",
        "Pandas & NumPy",
        "DuckDB",
        "PostgreSQL & Supabase",
        "ChromaDB & FAISS",
        "Data Pipelines & EDA",
      ],
    },
    {
      category: "Engineering & Tools",
      items: [
        "Python",
        "SQL",
        "C++",
        "FastAPI & Flask",
        "Streamlit",
        "Next.js",
        "Git",
        "Docker (basics)",
        "SLURM / Linux",
        "ESP32 & Android",
      ],
    },
  ] satisfies SkillGroup[],
  footerSignOff:
    "Built with calm typography and honest numbers from Magdeburg.",
};

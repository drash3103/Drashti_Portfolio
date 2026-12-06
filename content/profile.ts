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
  email: "jdrashti8@gmail.com",
  cvPath: "/Drashti_Joshi_CV.pdf",
  avatarPath: "/avatar.jpeg",
  headline:
    "I build and stress-test AI systems, look for weaknesses first, and explain what the numbers really mean.",
  introParagraphs: [
    "I'm an M.Sc. Data & Knowledge Engineering student at Otto von Guericke University Magdeburg who builds and stress-tests AI systems. I research vision-language models for driving-scene understanding, wrote a safety case for a CARLA perception system, won 2nd place at the MedTech & More Hackathon 2026, and published on low-resource speech recognition in Springer proceedings.",
    "Before moving to Germany, I worked as a Founding AI Engineer at The Product Works and interned at ISRO's Space Applications Centre and the National Technical Research Organisation (NTRO).",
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
        "Qwen3-VL",
        "LangChain",
        "Hugging Face Transformers",
        "RAG (ChromaDB, FAISS)",
        "FastMCP / MCP",
        "Groq (Llama 3.3 70B)",
        "Ollama",
        "Pydantic",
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
        "ResNet-18",
        "SHAP",
        "Grad-CAM",
        "FGSM Robustness",
        "Calibration (ECE) & OOD",
        "STPA Hazard Analysis",
        "WER / ROUGE / ROC-AUC",
      ],
    },
    {
      category: "Data & Engineering",
      items: [
        "Python",
        "SQL",
        "DuckDB",
        "PostgreSQL",
        "pandas",
        "FastAPI",
        "Plotly & Power BI",
        "Streamlit",
        "Git & Docker (basic)",
        "SLURM / Linux & Jira",
      ],
    },
  ] satisfies SkillGroup[],
  footerSignOff:
    "Built with calm typography and honest numbers from Magdeburg.",
};

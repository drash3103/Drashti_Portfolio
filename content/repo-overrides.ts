export type RepoVisibility = "featured" | "show" | "hide";

export interface RepoOverride {
  visibility: RepoVisibility;
  theme: string;
  oneLiner: string;
  caseStudySlug?: string;
}

export const repoOverrides: Record<string, RepoOverride> = {
  CARLA_Safety_Case: {
    visibility: "featured",
    theme: "ML Safety & Computer Vision",
    oneLiner:
      "Three binary classifiers (pedestrian, vehicle, traffic light) on CARLA data with FGSM robustness, calibration, OOD detection, and Grad-CAM.",
    caseStudySlug: "carla-safety-case",
  },
  MCP_DataPilotAI: {
    visibility: "featured",
    theme: "AI Agents, LLMs & RAG",
    oneLiner:
      "AI database assistant converting CSVs into isolated SQLite DBs for natural-language analysis via an Ollama agent (qwen3:8b) and MCP tools.",
    caseStudySlug: "datapilot-ai-mcp",
  },
  ChessieBot: {
    visibility: "show",
    theme: "AI Agents, LLMs & RAG",
    oneLiner:
      "FastAPI + RAG chess assistant with strict context-only responses, voice input guides, and Docker/Railway deployment.",
  },
  RAG_Codebase_Explainer: {
    visibility: "show",
    theme: "AI Agents, LLMs & RAG",
    oneLiner:
      "End-to-end RAG system indexing GitHub repositories into ChromaDB with local Ollama inference and a Streamlit UI.",
  },
  "AI-Voice-Assistant": {
    visibility: "show",
    theme: "AI Agents, LLMs & RAG",
    oneLiner:
      "Web demo integrating ElevenLabs Text-to-Speech with a simulated SIP telephony call flow.",
  },
  InternshipAssignment: {
    visibility: "show",
    theme: "AI Agents, LLMs & RAG",
    oneLiner:
      "Reddit user persona generator using PRAW, spaCy NER, and t5-small summarization with HTML/WebP outputs.",
  },
  "Summarizer-App": {
    visibility: "show",
    theme: "AI Agents, LLMs & RAG",
    oneLiner:
      "Streamlit PDF and text summarization app built with txtai and PyPDF2.",
  },
  "Facial-Emotion-Detector": {
    visibility: "show",
    theme: "ML Safety & Computer Vision",
    oneLiner:
      "CNN-based facial emotion recognition model trained with TensorFlow/Keras and OpenCV.",
  },
  "Image-Processing-Toolkit": {
    visibility: "show",
    theme: "ML Safety & Computer Vision",
    oneLiner:
      "Interactive Streamlit and OpenCV toolkit with a built-in handbook for image enhancement and filtering.",
  },
  CV_Practicals: {
    visibility: "show",
    theme: "ML Safety & Computer Vision",
    oneLiner:
      "Jupyter notebooks covering computer vision practicals and MediaPipe implementations.",
  },
  AakashMarketing: {
    visibility: "show",
    theme: "Web & Full-Stack",
    oneLiner: "Next.js web application deployed on Vercel.",
  },
  "community-app": {
    visibility: "show",
    theme: "Web & Full-Stack",
    oneLiner: "Next.js community web application.",
  },
  "FMCG-website": {
    visibility: "show",
    theme: "Web & Full-Stack",
    oneLiner: "React web application for an FMCG storefront.",
  },
  "firebase-blog-dbms": {
    visibility: "show",
    theme: "Web & Full-Stack",
    oneLiner: "React and Firebase blog application built for a DBMS project.",
  },
  "weddin-planners-website": {
    visibility: "show",
    theme: "Web & Full-Stack",
    oneLiner:
      "Responsive multi-page HTML/CSS website built during a 2nd-semester web development internship.",
  },
  // Profile README, empty repo, and tiny early learning repos hidden from main archive by default
  drash3103: {
    visibility: "hide",
    theme: "Other",
    oneLiner: "GitHub profile README repository.",
  },
  "blog-app-using-react-and-firebase": {
    visibility: "hide",
    theme: "Other",
    oneLiner: "Empty placeholder repository.",
  },
  "simple-beginners-website-": {
    visibility: "hide",
    theme: "Other",
    oneLiner: "Early static HTML/CSS learning exercise.",
  },
  "rock-paper-scissors": {
    visibility: "hide",
    theme: "Other",
    oneLiner: "Early browser Rock-Paper-Scissors game in vanilla JS.",
  },
};

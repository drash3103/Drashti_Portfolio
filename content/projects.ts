export interface ProjectReadout {
  label: string;
  valueDisplay: string;
  fillPct?: number;
  targetPct?: number;
  targetLabel?: string;
  status?: "pass" | "fail" | "neutral";
}

export interface FeaturedProject {
  slug: string;
  title: string;
  subtitle: string;
  period: string;
  summary: string;
  metrics: { label: string; value: string }[];
  readouts?: ProjectReadout[];
  tags: string[];
  githubUrl?: string;
  demoUrl?: string;
  problem: string;
  whatIBuilt: string;
  howITested: string;
  whatIFound: string;
  whatNext: string;
}

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "cohortlens-medtech-hackathon",
    title: "CohortLens: Clinical Data Retrieval Across RIS & PACS",
    subtitle: "Privacy-preserving AI research assistant · MedTech & More Hackathon Winner",
    period: "Dec 2026 · Hackathon Winner",
    summary:
      "Built with Team FlowState for Challenge #10 at MedTech & More Hackathon Magdeburg 2026 (Research Campus STIMULATE). Turns plain-language clinical research questions into traceable datasets from RIS and PACS using local MedGemma screening, HMAC-SHA256 pseudonymisation, DICOM viewing, and a what-if patient funnel.",
    metrics: [
      { label: "Event", value: "MedTech & More 2026 (Winner)" },
      { label: "Local Screening", value: "MedGemma (Ollama)" },
      { label: "Privacy", value: "HMAC-SHA256 + scrubbing" },
      { label: "Systems", value: "RIS + PACS / DICOM" },
    ],
    readouts: [
      {
        label: "Hackathon Result",
        valueDisplay: "Challenge #10 Winner",
        fillPct: 100,
        status: "pass",
      },
      {
        label: "Local LLM Screening",
        valueDisplay: "MedGemma (Ollama)",
        fillPct: 100,
        status: "pass",
      },
      {
        label: "PHI Protection",
        valueDisplay: "P-<HMAC-SHA256>",
        fillPct: 100,
        status: "pass",
      },
      {
        label: "Data Provenance",
        valueDisplay: "Cited RIS + DICOM",
        fillPct: 100,
        status: "pass",
      },
    ],
    tags: ["Python", "MedGemma", "Ollama", "Playwright", "DICOM", "n8n", "GDPR"],
    githubUrl: "https://github.com/medtech-hck-stimulate-2026",
    demoUrl: "https://drive.google.com/file/d/1w7VLPdNLZ_k3WomDcCHFcddae_cXfC6k/view?usp=sharing",
    problem:
      "Clinical researchers spend hours manually searching Radiology Information Systems (RIS) and matching reports to PACS imaging studies. At the same time, strict GDPR rules prevent sending identifiable patient records to external cloud LLMs.",
    whatIBuilt:
      "With Team FlowState (Challenge #10, challenged by Dr. med. Maximilian Thormann and mentored by Mohammad Rezapourian), we built CohortLens. I designed the doctor-facing search screens in Lovable, connected them to the local backend, and worked on the initial direction and final pitch. The pipeline parses plain-language or dictated questions into validated eligibility criteria, pulls RIS reports (Playwright) and PACS/DICOM indexes locally, pseudonymises cohorts (HMAC-SHA256 IDs, 1–180 day date shifts, and rule-based scrubbing of names, MRNs, and titled doctors), screens scrubbed reports locally with MedGemma via Ollama, and presents cited passages, DICOM scans, a patient funnel, and a what-if threshold simulator.",
    howITested:
      "Verified the pipeline end-to-end on synthetic hospital data using pytest for the Python backend and npm test for the frontend—ensuring criteria validation halts on un-evaluable rules and pseudonymize.py aborts output if any known identifier or birth date remains after scrubbing.",
    whatIFound:
      "Keeping raw RIS/PACS files strictly local, separating question-only criteria parsing from patient data, and running MedGemma locally on pseudonymised text gives physicians full dataset traceability without exposing PHI.",
    whatNext:
      "Add a local NER pass to catch unusual free-text identifiers beyond rule-based scrubbing and run clinician usability sessions on a hospital sandbox.",
  },
  {
    slug: "carla-safety-case",
    title: "ML Safety Case: Autonomous Driving Perception",
    subtitle: "Evaluating when a perception model should not be deployed",
    period: "Apr – Aug 2026",
    summary:
      "Trained three binary classifiers (pedestrian, vehicle, traffic light) on ~7,200 CARLA driving images and ran a full safety evaluation covering FGSM robustness, calibration, OOD detection, Grad-CAM, and STPA hazard analysis.",
    metrics: [
      { label: "Dataset", value: "~7,200 CARLA images" },
      { label: "Pedestrian Recall", value: "0.296 (ResNet-18)" },
      { label: "OOD AUROC", value: "0.63–0.81 vs 0.90 target" },
      { label: "Deliverable", value: "19-page safety report" },
    ],
    readouts: [
      {
        label: "Pedestrian Recall",
        valueDisplay: "0.296",
        fillPct: 30,
        targetPct: 80,
        targetLabel: "≥ 0.80",
        status: "fail",
      },
      {
        label: "Larger Model Precision",
        valueDisplay: "0.234",
        fillPct: 23,
        targetPct: 75,
        targetLabel: "≥ 0.75",
        status: "fail",
      },
      {
        label: "OOD AUROC",
        valueDisplay: "0.63–0.81",
        fillPct: 72,
        targetPct: 90,
        targetLabel: "≥ 0.90",
        status: "fail",
      },
      {
        label: "Safety Verdict",
        valueDisplay: "Do not deploy",
        fillPct: 100,
        status: "fail",
      },
    ],
    tags: ["PyTorch", "ResNet-18", "Grad-CAM", "STPA", "OOD Detection", "LaTeX"],
    githubUrl: "https://github.com/drash3103/CARLA_Safety_Case",
    problem:
      "High overall accuracy on simulated driving data can hide dangerous failure modes—especially for safety-critical classes like pedestrians or out-of-distribution weather and lighting.",
    whatIBuilt:
      "Built three independent binary image classifiers (pedestrian, vehicle, traffic light) using PyTorch and ResNet-18, paired with Grad-CAM saliency inspection, FGSM adversarial perturbations, calibration checks, feature-space OOD detection, and an STPA hazard analysis that includes the human safety operator.",
    howITested:
      "Evaluated each classifier against predefined safety thresholds: in-distribution recall and precision, FGSM robustness, confidence calibration, feature-space OOD AUROC, and Operational Design Domain (ODD) k-projection coverage.",
    whatIFound:
      "Pedestrian recall was only 0.296. Scaling up to a larger model raised recall to 0.628 but cut precision to 0.234, showing that dataset quality—including a likely mislabeled frame—was the root bottleneck rather than model capacity. OOD AUROC (0.63–0.81) also missed the 0.90 target, leading to an explicit 'do not deploy' recommendation.",
    whatNext:
      "Audit and relabel the pedestrian training split, expand ODD coverage for rare lighting/weather conditions, and re-run calibration and OOD gating before considering any deployment.",
  },
  {
    slug: "hospital-triage-system",
    title: "OmniHealth Diagnostics: Multi-Agent Hospital Triage System",
    subtitle: "Clinical decision support with rule-based safety gates, SHAP, and RAG",
    period: "Apr – Jul 2026",
    summary:
      "Multi-agent clinical triage dashboard combining four specialized ML sub-agents (Cardiac, Sepsis, Respiratory, General) behind a rule-based critical-vitals safety layer, SHAP + ESI score fusion, and a FAISS + Groq LLaMA 3.3 symptom chatbot.",
    metrics: [
      { label: "ML Sub-Agents", value: "4 (XGBoost & RF+DNN)" },
      { label: "Safety Layer", value: "Rule-based vitals gate" },
      { label: "Explainability", value: "SHAP + ESI score" },
      { label: "RAG Chatbot", value: "FAISS + LLaMA 3.3" },
    ],
    readouts: [
      {
        label: "Specialized Agents",
        valueDisplay: "4 clinical domains",
        fillPct: 100,
        status: "pass",
      },
      {
        label: "Pre-ML Safety Gate",
        valueDisplay: "Critical vitals check",
        fillPct: 100,
        status: "pass",
      },
      {
        label: "Explainability",
        valueDisplay: "SHAP + ESI fusion",
        fillPct: 100,
        status: "pass",
      },
    ],
    tags: ["Python", "XGBoost", "SHAP", "Flask", "FAISS", "LLaMA 3.3", "React"],
    githubUrl: "https://github.com/taneeshk12/AI_based_Hospital_Triage_System_Group-25",
    problem:
      "Emergency triage tools need both domain-specific risk models and strict safeguards so critical vital signs are never masked by an ML confidence score.",
    whatIBuilt:
      "Built OmniHealth Diagnostics with a Flask backend and React + Vite telemetry dashboard. Patient vitals, labs, and history pass through a rule-based safety layer first, then route to four specialized sub-agents (Respiratory RF+DNN, Cardiac XGBoost, Sepsis XGBoost, General XGBoost), an output aggregator (confidence, SHAP, ESI score), an attestation/feedback log, and a FAISS + Groq LLaMA 3.3 symptom chatbot.",
    howITested:
      "Evaluated sub-agent risk predictions, SHAP feature attributions, and rule-based critical-vitals overrides across 87K+ clinical records and structured symptom queries.",
    whatIFound:
      "Putting deterministic vital-sign safety rules in front of ML sub-agents and pairing predictions with SHAP explanations and human-in-the-loop attestation makes triage outputs much easier for clinicians to audit.",
    whatNext:
      "Run prospective calibration checks across hospital cohorts and expand the medical knowledge base with citation-level provenance.",
  },
  {
    slug: "indian-languages-asr",
    title: "Speech-to-Text for Indian Languages",
    subtitle: "Fine-tuning Wav2Vec2-XLSR for low-resource ASR",
    period: "Aug – Dec 2023 · Published 2025",
    summary:
      "Led the development of a multilingual ASR system across Gujarati, Hindi, Bengali, and Punjabi—winning 1st place at Smart India Hackathon 2023 and later published at ICON-AI-SMT 2025 (Springer).",
    metrics: [
      { label: "Gujarati WER", value: "0.299" },
      { label: "Hindi / Bengali / Punjabi WER", value: "0.52 / 0.55 / 0.62" },
      { label: "Recognition", value: "SIH 2023 1st Place" },
      { label: "Publication", value: "Top 30 / 136 (Springer)" },
    ],
    readouts: [
      {
        label: "Gujarati WER",
        valueDisplay: "0.299",
        fillPct: 30,
        targetPct: 35,
        targetLabel: "≤ 0.35",
        status: "pass",
      },
      {
        label: "Hindi WER",
        valueDisplay: "0.52",
        fillPct: 52,
        status: "neutral",
      },
      {
        label: "Bengali WER",
        valueDisplay: "0.55",
        fillPct: 55,
        status: "neutral",
      },
      {
        label: "Punjabi WER",
        valueDisplay: "0.62",
        fillPct: 62,
        status: "neutral",
      },
    ],
    tags: ["Python", "Wav2Vec2-XLSR", "Hugging Face", "ASR", "Speech"],
    problem:
      "Low-resource Indian languages have limited clean transcribed speech, causing off-the-shelf ASR models to struggle with regional accents, scripts, and noisy audio.",
    whatIBuilt:
      "Fine-tuned Wav2Vec2-XLSR models for five Indian languages with language-specific preprocessing and CTC decoding.",
    howITested:
      "Evaluated Word Error Rate (WER) across held-out splits for Gujarati (0.299), Hindi (0.52), Bengali (0.55), and Punjabi (0.62), and compared error patterns across languages.",
    whatIFound:
      "Differences in dataset cleanliness, phonetic overlap, and script/tokenization consistency explained much of the WER gap between Gujarati and the other languages.",
    whatNext:
      "Pair acoustic fine-tuning with domain-adapted language models and noise augmentation for real-world microphone audio.",
  },
  {
    slug: "datapilot-ai-mcp",
    title: "DataPilot AI: MCP Database Assistant",
    subtitle: "Natural language data analysis with strict tool isolation",
    period: "Jul 2026",
    summary:
      "An AI database assistant that turns uploaded CSVs into isolated SQLite databases and lets a local Ollama agent (qwen3:8b) query them safely via Model Context Protocol (MCP) tools and Pydantic validation.",
    metrics: [
      { label: "Local LLM", value: "Ollama (qwen3:8b)" },
      { label: "Protocol", value: "FastMCP / MCP" },
      { label: "Validation", value: "Pydantic schemas" },
    ],
    readouts: [
      {
        label: "Local Inference",
        valueDisplay: "qwen3:8b",
        fillPct: 100,
        status: "pass",
      },
      {
        label: "Schema Guard",
        valueDisplay: "Pydantic",
        fillPct: 100,
        status: "pass",
      },
      {
        label: "DB Isolation",
        valueDisplay: "SQLite / session",
        fillPct: 100,
        status: "pass",
      },
    ],
    tags: ["Python", "FastMCP", "Ollama", "SQLAlchemy", "Pydantic", "Streamlit"],
    githubUrl: "https://github.com/drash3103/MCP_DataPilotAI",
    problem:
      "Letting an LLM write and run arbitrary SQL directly against a database is risky: malformed queries, hallucinated column names, or unsafe writes can break the workflow silently.",
    whatIBuilt:
      "Created DataPilot AI: users upload CSV files, which are converted into an isolated SQLite database. A local Ollama agent (qwen3:8b) interacts strictly through MCP tools backed by SQLAlchemy and Pydantic input/output validation.",
    howITested:
      "Tested the agent systematically on ambiguous questions, missing columns, and intentionally malformed inputs, revising tool schemas and error messages after each failure.",
    whatIFound:
      "Strict Pydantic validation combined with narrow MCP tool boundaries makes malformed requests fail loudly and safely, letting the agent recover with clear schema feedback instead of guessing.",
    whatNext:
      "Add read-only query cost limits, multi-table join benchmarks, and automated regression tests for ambiguous natural-language prompts.",
  },
  {
    slug: "ai-captioning-glasses",
    title: "AI-Powered Smart Glasses for Hearing Loss",
    subtitle: "Real-time wearable captioning with Android & ESP32",
    period: "Feb – May 2025",
    summary:
      "Wearable assistive prototype that transcribes spoken conversations with Wav2Vec2 and Whisper on Android and streams live captions to an ESP32-driven OLED display—1st place at TechXhibit 2025.",
    metrics: [
      { label: "Award", value: "1st Place, TechXhibit 2025" },
      { label: "ASR Stack", value: "Wav2Vec2 + Whisper" },
      { label: "Hardware", value: "Android + ESP32 + OLED" },
    ],
    tags: ["Wav2Vec2", "Whisper", "Android", "ESP32", "Embedded", "Accessibility"],
    problem:
      "People with hearing loss often miss fast-paced, everyday spoken conversations when there is no screen or captioning service nearby.",
    whatIBuilt:
      "Built an end-to-end wearable prototype: an Android app running offline Wav2Vec2 and multilingual Whisper ASR, streaming low-latency captions over an embedded pipeline to an ESP32 with an OLED display mounted on glasses.",
    howITested:
      "Evaluated transcription latency and accuracy under diverse acoustic conditions (quiet rooms vs. background noise) to tune chunking and display pacing.",
    whatIFound:
      "Balancing chunk size for low latency against enough acoustic context for accurate Whisper/Wav2Vec2 transcription was the key trade-off for readable live captions.",
    whatNext:
      "Reduce power draw on the ESP32 link and add speaker-turn indicators for multi-person conversations.",
  },
  {
    slug: "retailpulse",
    title: "RetailPulse: E-Commerce Retention & Repeat-Purchase ML",
    subtitle: "Leakage-free modeling on ~99K customers and ~112K order items",
    period: "2025",
    summary:
      "Cleaned ~99K customers and ~112K order items in DuckDB/SQL with CTEs and window functions, discovered 97% of customers bought only once via RFM segmentation, and compared 3 models for repeat-purchase prediction without future-information leakage.",
    metrics: [
      { label: "Customers", value: "~99K cleaned" },
      { label: "Order Items", value: "~112K rows" },
      { label: "One-Time Buyers", value: "97% (RFM)" },
      { label: "Models Compared", value: "3 (leakage-free)" },
    ],
    readouts: [
      {
        label: "One-Time Buyers",
        valueDisplay: "97%",
        fillPct: 97,
        status: "neutral",
      },
      {
        label: "KPIs Tracked",
        valueDisplay: "6 dashboards",
        fillPct: 100,
        status: "pass",
      },
    ],
    tags: ["Python", "SQL", "DuckDB", "XGBoost", "Scikit-Learn", "Streamlit"],
    problem:
      "E-commerce retention models often look great in notebooks because future order features accidentally leak into training splits.",
    whatIBuilt:
      "Built an end-to-end analytics and ML pipeline using DuckDB, SQL (CTEs and window functions), pandas, Plotly, and Streamlit—tracking 6 core KPIs and comparing 3 classifiers for repeat-purchase prediction.",
    howITested:
      "Enforced strict temporal cutoffs before feature engineering so no post-cutoff purchase signals leaked into training, then evaluated RFM segments and model performance.",
    whatIFound:
      "RFM segmentation revealed that 97% of customers purchased only once, shifting the focus from complex churn scores to early post-first-order retention.",
    whatNext:
      "Add cohort-level uplift evaluation for targeted retention campaigns.",
  },
];

/** Short name, one-liner and the one number shown for each project (homepage + /work). */
export interface ProjectHighlight {
  name: string;
  line: string;
  value: string;
  label: string;
}

export const projectHighlights: Record<string, ProjectHighlight> = {
  "carla-safety-case": {
    name: "CARLA Safety Case",
    line: "Stress-tested a driving perception model and showed why it shouldn't ship.",
    value: "0.296",
    label: "pedestrian recall",
  },
  "hospital-triage-system": {
    name: "OmniHealth",
    line: "Multi-agent hospital triage with safety gates and SHAP explanations.",
    value: "4",
    label: "ML sub-agents",
  },
  "indian-languages-asr": {
    name: "Gujarati Speech Recognition",
    line: "Speech-to-text for low-resource Indian languages, published by Springer.",
    value: "0.299",
    label: "Gujarati WER",
  },
  "datapilot-ai-mcp": {
    name: "DataPilot AI",
    line: "Ask a database questions in plain English, powered by a local LLM.",
    value: "MCP",
    label: "+ Ollama",
  },
  "ai-captioning-glasses": {
    name: "Captioning Glasses",
    line: "Real-time captions on smart glasses for people with hearing loss.",
    value: "1st",
    label: "TechXhibit 2025",
  },
  "retailpulse": {
    name: "RetailPulse",
    line: "Leakage-free repeat-purchase modelling for an e-commerce store.",
    value: "~99K",
    label: "customers",
  },
};

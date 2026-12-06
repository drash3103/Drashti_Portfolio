export interface AwardItem {
  title: string;
  year: string;
  detail: string;
  kind: "award" | "exam" | "certification" | "upcoming";
}

export const awardsAndCertifications: AwardItem[] = [
  {
    title: "Smart India Hackathon 2023 — 1st Place (National Winner)",
    year: "2023",
    detail:
      "Won 1st place nationally out of thousands of competing teams for a multilingual Indian-language speech-to-text system, awarded INR 1,00,000 cash prize.",
    kind: "award",
  },
  {
    title: "TechXhibit 2025 — 1st Place",
    year: "2025",
    detail:
      "Awarded 1st place for \"AI-Powered Smart Glasses for People with Hearing Loss,\" an Android + ESP32 live captioning prototype.",
    kind: "award",
  },
  {
    title: "GATE 2025 Qualified — Data Science & Artificial Intelligence",
    year: "2025",
    detail: "Achieved a GATE score of 374 with an All India Rank of 18,041.",
    kind: "exam",
  },
  {
    title: "Developing LLM Applications with LangChain",
    year: "2025",
    detail: "DataCamp Certification.",
    kind: "certification",
  },
  {
    title: "Introduction to LLMs in Python",
    year: "2025",
    detail: "DataCamp Certification.",
    kind: "certification",
  },
  {
    title: "MedTech & More Hackathon Magdeburg 2026 — 2nd Place (Challenge #10)",
    year: "Dec 2026",
    detail:
      "Won 2nd place for Challenge #10 (Automating Clinical Data Retrieval Across Hospital Systems) at Research Campus STIMULATE, Magdeburg with Team FlowState for CohortLens.",
    kind: "award",
  },
  {
    title: "NPTEL Cloud Computing",
    year: "2024",
    detail: "NPTEL Course Certification.",
    kind: "certification",
  },
];

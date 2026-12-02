export interface ExperienceItem {
  role: string;
  organization: string;
  location: string;
  period: string;
  type: "work" | "freelance" | "internship" | "teaching" | "leadership";
  highlights: string[];
  links?: { label: string; href: string }[];
}

export const experiences: ExperienceItem[] = [
  {
    role: "Freelance AI & Full-Stack Engineer",
    organization: "CtrlAltBuild Technologies (ctrlaltbuild.in)",
    location: "Remote",
    period: "Aug 2025 – Mar 2026",
    type: "freelance",
    highlights: [
      "Built Didpl, a real-estate CRM web application using Next.js, TypeScript, and Python.",
      "Built the SEO-optimized Next.js website for CAB Authorized (SolidWorks training & design services).",
      "Built GermanVocab (965+ A1 vocabulary words with flashcards, translation, and sentence practice) and an IELTS score prediction project.",
    ],
    links: [
      { label: "Didpl", href: "https://didpl.vercel.app" },
      { label: "GermanVocab", href: "https://german-vocab-liart.vercel.app" },
      { label: "IELTS prediction", href: "https://github.com/taneeshk12/IELTS_prediction" },
    ],
  },
  {
    role: "AI Engineer (Founding Member)",
    organization: "The Product Works",
    location: "Remote, India",
    period: "Oct 2025 – Feb 2026",
    type: "work",
    highlights: [
      "Architected an AI-powered learning platform integrating LLM-driven content generation and personalized learning workflows, deployed for a live client academy.",
      "Built a RAG pipeline using Ollama, Gemini API, and a vector database on PostgreSQL/Supabase to serve students and coaches.",
      "Onboarded the first client academy within the first few months of launch, collaborated via Jira and Confluence, and led technical mentorship of the engineering team.",
    ],
    links: [
      { label: "Coach app", href: "https://coach.chessy.in/" },
      { label: "Student app", href: "https://student.chessy.in/" },
    ],
  },
  {
    role: "Research Intern",
    organization: "ISRO – Space Applications Centre",
    location: "Ahmedabad, India",
    period: "Mar 2025 – Jun 2025",
    type: "internship",
    highlights: [
      "Processed and analyzed high-resolution DEM data of Cabeus Crater (10 m/pixel, 98 km diameter) from NASA's LRO LOLA instrument to model secondary illumination in lunar Permanently Shadowed Regions.",
      "Applied computer vision and digital image processing in Python to simulate light reflectance and visualize remote sensing data.",
    ],
  },
  {
    role: "Machine Learning Intern",
    organization: "National Technical Research Organisation (NTRO)",
    location: "New Delhi, India",
    period: "Jun 2024 – Oct 2024",
    type: "internship",
    highlights: [
      "Built end-to-end NLP pipelines covering data collection, deduplication, quality checks, feature engineering, training, and evaluation.",
      "Fine-tuned Hugging Face Transformers on large-scale text datasets, reaching ROUGE-L F1 of 0.619 and ROUGE-1 F1 of 0.535 on the held-out test set.",
    ],
  },
  {
    role: "Academic Associate",
    organization: "GSFC University",
    location: "Vadodara, India",
    period: "Jul 2023 – Feb 2025",
    type: "teaching",
    highlights: [
      "Taught Python programming and conducted practical lab sessions in Python, C++ OOP, and Web Technologies (HTML, CSS, JavaScript, PHP) for around 50 undergraduate students.",
    ],
  },
  {
    role: "Secretary",
    organization: "Ananta'24 – GSFC University",
    location: "Vadodara, India",
    period: "Nov 2023 – Oct 2024",
    type: "leadership",
    highlights: [
      "Led end-to-end planning, volunteer coordination, and documentation for the university's annual cultural and technical fest.",
    ],
  },
  {
    role: "Android App Development Intern",
    organization: "ArthTechnology",
    location: "Vadodara, India",
    period: "Feb 2023 – Mar 2023",
    type: "internship",
    highlights: [
      "Built an Android Studio application and practiced activity lifecycles, UI components, and PHP/MySQL backend connectivity.",
    ],
  },
  {
    role: "Web Development Intern",
    organization: "Redspark Technologies",
    location: "Vadodara, India",
    period: "Jul 2022 – Sep 2022",
    type: "internship",
    highlights: [
      "Designed and built a responsive, mobile-first website for a destination wedding planning service.",
    ],
  },
];

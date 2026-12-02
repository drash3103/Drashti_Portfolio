export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string[];
}

export const education: EducationItem[] = [
  {
    degree: "M.Sc. Data and Knowledge Engineering",
    institution: "Otto von Guericke University Magdeburg",
    location: "Magdeburg, Germany",
    period: "2026 – Present",
    details: [
      "Relevant coursework: Machine Learning, Data Mining, Artificial Intelligence, Statistics, Database Systems.",
      "Current research project: Vision-language models for anomaly detection in driving scenes.",
    ],
  },
  {
    degree: "B.Tech. Computer Science and Engineering",
    institution: "GSFC University",
    location: "Vadodara, India",
    period: "2021 – 2025",
    details: [
      "Grade: 1.6 (German equivalent).",
      "Class Topper for three consecutive academic years.",
    ],
  },
];

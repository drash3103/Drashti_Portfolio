export interface PublicationItem {
  title: string;
  venue: string;
  year: string;
  badge: string;
  citation: string;
  summary: string;
  links?: { label: string; href: string }[];
}

export interface TechnicalReport {
  title: string;
  period: string;
  context: string;
  summary: string;
  verdict: string;
  repoUrl?: string;
}

export interface OngoingResearch {
  title: string;
  institution: string;
  status: "In Progress";
  summary: string;
  details: string[];
}

export const publications: PublicationItem[] = [
  {
    title:
      "Optimizing ASR for Low-Resource Language: Fine-Tuning Wav2Vec2-XLSR for Gujarati",
    venue: "ICON-AI-SMT · Springer Proceedings",
    year: "2025",
    badge: "Top 30 of 136 submissions (8 countries)",
    citation:
      "Joshi, D. B. (2025). Optimizing ASR for Low-Resource Language: Fine-Tuning Wav2Vec2-XLSR for Gujarati. In Proceedings of ICON-AI-SMT 2025, Springer.",
    summary:
      "Fine-tuned Wav2Vec2-XLSR across five Indian languages (Gujarati, Hindi, Bengali, Punjabi, plus multilingual evaluation) and analyzed why word error rates differed—achieving 0.299 WER on Gujarati.",
    links: [
      {
        label: "Read on Springer",
        href: "https://link.springer.com/chapter/10.1007/978-3-032-08260-2_17",
      },
    ],
  },
];

export const technicalReports: TechnicalReport[] = [
  {
    title: "ML Safety Case: Autonomous Driving Perception (CARLA)",
    period: "Apr – Aug 2026",
    context: "19-page safety evaluation report · PyTorch, ResNet-18, Grad-CAM, STPA, LaTeX",
    summary:
      "Trained three binary classifiers (pedestrian, vehicle, traffic light) on ~7,200 CARLA images and evaluated recall, FGSM adversarial robustness, calibration, feature-space OOD detection, and ODD coverage against predefined safety thresholds.",
    verdict:
      "Recommendation: Do not deploy. Pedestrian recall was 0.296 (a larger model raised it to 0.628 but dropped precision to 0.234, pointing to a data/labeling issue including a likely mislabeled frame), and OOD AUROC (0.63–0.81) fell short of the 0.90 target.",
    repoUrl: "https://github.com/drash3103/CARLA_Safety_Case",
  },
];

export const ongoingResearch: OngoingResearch[] = [
  {
    title: "Vision-Language Models for Driving-Scene Memory",
    institution: "Otto von Guericke University Magdeburg · Oct 2026 – Present",
    status: "In Progress",
    summary:
      "Individual research project comparing 6 memory and prompt setups on 9 videos (7 CARLA anomaly clips, 2 real-world) using Qwen3-VL on the university V100 GPU cluster (SLURM).",
    details: [
      "Plain memory cut key-object recall from 74% to 65% because the model copied its earlier guesses.",
      "A \"re-check memory\" rule recovered recall to 78% overall, and 94% on a real dashcam clip (preliminary).",
      "Stack: Qwen3-VL, PyTorch, SLURM, V100 GPU cluster.",
    ],
  },
];

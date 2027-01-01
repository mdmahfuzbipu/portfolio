
import type { Research } from "@/types/portfolio";

export const research: Research[] = [
  {
    slug: "otoscopic-disease-classification",
    title:
      "Explainable Lightweight Otoscopic Disease Classification",

    category: "Conference Research",
    status: "Accepted and presented",
    venue: "5th IEEE SPICSCON 2026",
    year: 2026,

    summary:
      "Exploring lightweight deep learning models for otoscopic disease classification through knowledge distillation, adaptive channel attention, and explainable AI.",

    background:
      "Automated otoscopic image classification can support the analysis of ear conditions. However, computational efficiency and model interpretability remain important considerations.",

    methodology: [
      "Teacher-student knowledge distillation",
      "Lightweight convolutional neural networks",
      "Adaptive channel attention",
      "Grad-CAM visualization",
    ],

    findings: [
      "Investigated efficient student models for otoscopic image classification.",
      "Explored attention mechanisms for feature refinement.",
      "Used explainability techniques to visualize model attention.",
    ],

    keywords: [
      "Computer Vision",
      "Knowledge Distillation",
      "Medical Imaging",
      "Explainable AI",
    ],
  },

  {
    slug: "cross-dataset-otoscopy",
    title:
      "Cross-dataset Evaluation of Lightweight Otoscopic Image Classification",

    category: "Journal Research",
    status: "Manuscript prepared",
    year: 2026,

    summary:
      "Investigating cross-dataset generalization using attention-enhanced knowledge distillation for lightweight otoscopic image classification.",

    background:
      "Strong performance on a single medical imaging dataset does not necessarily establish reliable generalization to images collected from different sources.",

    methodology: [
      "Bidirectional cross-dataset evaluation",
      "ResNet101 teacher model",
      "Lightweight student architecture",
      "Confidence-aware knowledge distillation",
      "Adaptive channel attention",
    ],

    findings: [
      "Compared five model configurations.",
      "Achieved 96.60% and 91.57% accuracy across the two evaluated transfer directions.",
      "Reduced model parameters by 96.32% relative to the ResNet101 teacher.",
    ],

    keywords: [
      "Domain Generalization",
      "Knowledge Distillation",
      "Channel Attention",
      "Medical Imaging",
    ],

    repository:
      "https://github.com/mdmahfuzbipu/Cross-Dataset-Otoscopy-ACA-KD",

    doi: "10.5281/zenodo.25443673",
  },

  {
    slug: "cross-fitted-reliability-weighting",
    title:
      "Cross-fitted Reliability Weighting for Knowledge Distillation in Otoscopic Image Classification",

    category: "Journal Research",
    status: "Submitted",
    year: 2026,

    summary:
      "Investigating whether cross-fitted reliability estimates provide more useful supervision for lightweight student models during knowledge distillation.",

    background:
      "Reliability weights estimated from models exposed to the same training examples may provide limited differentiation between samples.",

    methodology: [
      "Cross-fitted reliability estimation",
      "Auxiliary teacher models",
      "Frozen ResNet101 distillation teacher",
      "MobileNetV3-Small student models",
      "Comparison of distillation configurations",
    ],

    findings: [
      "Separated reliability estimation from soft-target generation.",
      "Evaluated reliability weighting across two otoscopic classification tasks.",
    ],

    keywords: [
      "Knowledge Distillation",
      "Cross-fitting",
      "Reliability Estimation",
      "Medical Image Classification",
    ],
  },

  {
    slug: "multimodal-aggression-classification",
    title:
      "Multimodal Aggression Classification Using Fused-Value Attention",

    category: "Conference Research",
    status: "Submitted",
    year: 2026,

    summary:
      "Investigating image-text fusion and attention mechanisms for multimodal aggression classification.",

    background:
      "Aggressive content in memes and other multimodal media can depend on interactions between visual and textual information.",

    methodology: [
      "Image and text feature extraction",
      "Fused-value attention",
      "Image queries and text keys",
      "Concatenation, sum, product, and gated fusion",
      "Evaluation on MIMOSA and MUTE datasets",
    ],

    findings: [
      "Investigated alternative multimodal fusion strategies.",
      "Compared attention configurations for image-text classification.",
    ],

    keywords: [
      "Multimodal Learning",
      "Attention Mechanisms",
      "Natural Language Processing",
      "Computer Vision",
    ],
  },
];

export function getResearchBySlug(slug: string) {
  return research.find((item) => item.slug === slug);
}

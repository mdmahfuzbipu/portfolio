
import type { SkillCategory } from "@/types/portfolio";

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description:
      "Languages used for software development, problem-solving, and research.",
    skills: [
      { name: "Python", icon: "python" },
      { name: "C", icon: "c" },
      { name: "C++", icon: "cplusplus" },
      { name: "SQL" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Databases",
    description:
      "Server-side development, API design, and relational data management.",
    skills: [
      { name: "Django", icon: "django" },
      { name: "Django REST Framework" },
      { name: "REST APIs" },
      { name: "PostgreSQL", icon: "postgresql" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend & Web",
    description:
      "Building responsive and accessible web interfaces.",
    skills: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextdotjs" },
    ],
  },
  {
    id: "research",
    title: "Artificial Intelligence & Research",
    description:
      "Machine learning experimentation and intelligent system development.",
    skills: [
      { name: "PyTorch", icon: "pytorch" },
      { name: "NumPy", icon: "numpy" },
      { name: "Pandas", icon: "pandas" },
      { name: "Deep Learning" },
      { name: "Computer Vision" },
      { name: "Knowledge Distillation" },
      { name: "Explainable AI" },
      { name: "Multimodal Learning" },
    ],
  },
  {
    id: "tools",
    title: "Development Tools",
    description:
      "Version control, containerization, testing, and collaborative development.",
    skills: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "Docker", icon: "docker" },
      { name: "Docker Compose" },
      { name: "Postman", icon: "postman" },
      { name: "VS Code" },
      { name: "Scrum" },
    ],
  },
  {
    id: "productivity",
    title: "Productivity & Research Tools",
    description:
      "Technical documentation, scientific writing, and professional collaboration.",
    skills: [
      { name: "LaTeX", icon: "latex" },
      { name: "Overleaf", icon: "overleaf" },
      { name: "Kaggle", icon: "kaggle" },
      { name: "Jupyter", icon: "jupyter" },
      { name: "Microsoft Office" },
      { name: "Google Workspace" },
      { name: "Canva", icon: "canva" },
    ],
  },
];

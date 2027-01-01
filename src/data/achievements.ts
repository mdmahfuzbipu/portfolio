
import type { Achievement } from "@/types/portfolio";

export const achievements: Achievement[] = [
  {
    id: "vc-recognition",
    title: "Vice-Chancellor's Recognition Honor Certificate",
    organization:
      "Bangladesh Army University of Engineering and Technology",
    year: 2026,
    category: "academic",
    highlight: "Academic Excellence",
    description:
            "Received recognition for academic performance, ranking first in the Department of Information and Communication Engineering.",
    certificate: "/documents/certificates/vc-recognition.pdf",
  },
  {
    id: "icpc-regional",
    title: "ICPC Asia Dhaka Regionalist",
    organization:
      "International Collegiate Programming Contest",
    year: 2024,
    category: "programming",
    highlight: "Regionalist",
    description:
            "Participated in the ICPC Asia Dhaka Regional Contest, demonstrating algorithmic problem-solving and competitive programming skills.",
    certificate: "/documents/certificates/icpc-2024.pdf",
    },
  {
    id: "tech-fair",
    title: "BAUET Tech Fair 2025",
    organization: "BAUET",
    year: 2025,
    category: "project",
    highlight: "1st Runner-Up",
    description:
          "Secured second place among 39 teams for the Smart Hall Meal Management System, a software solution addressing university hall meal management challenges.",
    certificate: "/documents/certificates/tech-fair-2025.pdf",    
  },
  {
    id: "programming-contest",
    title: "Intra-University Programming Contest",
    organization: "BAUET",
    year: 2025,
    category: "programming",
    highlight: "3rd Place",
    description:
          "Secured third place in an intra-university programming competition focused on algorithms and problem-solving.",
    certificate: "/documents/certificates/programming-contest-2025.pdf",
  },
];

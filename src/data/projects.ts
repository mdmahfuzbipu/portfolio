
import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    slug: "smart-hall-meal-management",
    title: "Smart Hall Meal Management System",
    category: "Full-Stack Web Application",

    summary:
      "A digital solution for managing university hall meal operations, replacing conventional manual processes with a centralized web application.",

    description:
      "Developed to address practical meal management challenges within a university residential hall. The project combines backend development, database management, and web technologies to digitize administrative operations.",

    problem:
      "Traditional hall meal management relies heavily on manual record-keeping, making information management and routine administrative tasks difficult.",

    solution:
      "A centralized web application that organizes meal-related information and supports more structured digital management of hall operations.",

    features: [
      "Digital meal management workflows",
      "Centralized database management",
      "REST API integration",
      "Containerized application setup",
      "AI API integration",
    ],

    technologies: [
      "Python",
      "Django",
      "Django REST Framework",
      "PostgreSQL",
      "Docker",
      "Gemini API",
    ],

    github: "https://github.com/mdmahfuzbipu/meal_system",
    
    image: "/images/projects/meal-system.webp",

    achievement:
      "1st Runner-Up, BAUET Tech Fair 2025",

    featured: true,
  },

  {
    slug: "universe",
    title: "UniVerse",
    category: "Collaborative Software Development",

    summary:
      "A university-focused social networking platform developed during industrial training at Brain Station 23.",

    description:
      "UniVerse was developed as a collaborative full-stack software project during industrial training, combining web development with team coordination and structured development practices.",

    problem:
      "University communities benefit from digital platforms designed around student interaction and campus communication.",

    solution:
      "A university-oriented social networking application developed using a modern full-stack web architecture.",

    features: [
      "University-focused social networking",
      "Full-stack web application architecture",
      "Relational database integration",
      "Collaborative Git-based development",
      "Responsive web interface",
    ],

    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "Tailwind CSS",
      "Git",
      "Scrum",
    ],

    github:
          "https://github.com/mdmahfuzbipu/universe-social-media",
    
    image: "/images/projects/universe.webp",

    role: "Team Lead — Six-member development team",
  },

  {
    slug: "bookpedia",
    title: "BookPedia",
    category: "Full-Stack Web Application",

    summary:
      "A book-focused web application built using Django, PostgreSQL, and modern authentication tools.",

    description:
      "BookPedia demonstrates practical experience in building a database-driven web application with Django and integrating authentication functionality.",

    problem:
      "Book-related information and user interactions require a structured application with reliable data management.",

    solution:
      "A Django-based web application combining relational data management, authentication, and web interfaces.",

    features: [
      "Book-focused application functionality",
      "Database-driven content management",
      "User authentication integration",
      "Django application architecture",
    ],

    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "Django Allauth",
    ],

    github:
          "https://github.com/mdmahfuzbipu/bookpedia",
    
    image: "/images/projects/bookpedia.webp",
  },

  {
    slug: "iot-environment-monitoring",
    title: "IoT Environmental Monitoring System",
    category: "Internet of Things",

    summary:
      "A real-time environmental monitoring system integrating ESP32-based sensors with a Django backend.",

    description:
      "An IoT project connecting environmental sensors with a web-based monitoring system to collect and manage environmental measurements.",

    problem:
      "Environmental conditions require continuous measurement and accessible monitoring rather than isolated manual readings.",

    solution:
      "An ESP32-based sensing system integrated with a Django REST API and web application for environmental monitoring.",

    features: [
      "ESP32-based sensor integration",
      "Temperature and humidity monitoring",
      "Atmospheric pressure monitoring",
      "Gas sensor integration",
      "Real-time environmental data collection",
    ],

    technologies: [
      "ESP32",
      "DHT11",
      "BMP280",
      "MQ Sensors",
      "Django",
      "Django REST Framework",
    ],

    github:
          "https://github.com/mdmahfuzbipu/iot-environment-monitoring-system",
    
    image: "/images/projects/iot-monitoring.webp",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

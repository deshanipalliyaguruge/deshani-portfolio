import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { LuGraduationCap } from "react-icons/lu";
import cmsImg from "@/public/storeDashbard.png";
import pcbImg from "@/public/pcb1.jpg";
import portfolioImg from "@/public/portfolio.png";
import doodleImg from "@/public/Doodle.png";

export const links = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

export const experiencesData = [
  {
    id: "uom-degree",
    title: "BSc. (Hons) in Information Technology",
    company: "University of Moratuwa",
    date: "2022 - 2026",
    icon: React.createElement(LuGraduationCap),
    points: [
      "Graduated with Second Class Upper Division honours.",
      "CGPA: 3.67 / 4.0, with Dean's List recognition for Semesters 3, 4, and 7.",
      "Final Year Research: Sinhala-Based PII Pseudonymization System for the Banking Domain.",
    ],
  },
  {
    id: "app360-internship",
    title: "Software Engineer Intern",
    company: "App360 (PVT) Ltd",
    date: "Feb 2025 - Sept 2025",
    icon: React.createElement(CgWorkAlt),
    points: [
      "Developed RESTful APIs using ASP.NET Core, ADO.NET, and SQL Server for orders, payments, inventory, products, employees, and reporting.",
      "Optimized SQL queries, stored procedures, views, and transactions, including bulk operations for data-intensive workflows.",
      "Implemented JWT authentication, role-based access control, SMS verification, activity logging, and centralized exception handling with real-time Discord notifications.",
      "Built responsive modules using Next.js, TypeScript, Redux Toolkit, and Tailwind CSS, integrating forms, search, filtering, pagination, and report exports.",
      "Developed POS and e-commerce inventory synchronization and supported Azure deployments, UAT, Postman documentation, Bitbucket code reviews, testing, and client collaboration.",
    ],
  },
] as const;
 
export const projectsData = [
  {
    id: "cloudmart",
    title: "CloudMart - Cloud-Native E-Commerce Platform",
    description:
      "A five-service e-commerce platform deployed to Amazon EKS, with Terraform infrastructure and GitHub Actions pipelines for testing, Trivy security scanning, image publishing, and deployment.",
    tags: ["AWS", "Terraform", "Kubernetes", "Docker", "GitHub Actions", "Python/Flask", "Node.js/Express", "React", "PostgreSQL"],
  },
  {
    id: "voxstream",
    title: "VoxStream - Multilingual Speech-to-Text Application",
    description:
      "A CPU-based speech-to-text system for English, Mandarin, and Indonesian using quantized Qwen3-ASR and C++ inference. Supports asynchronous audio streaming and concurrent sessions, with approximately 7-second median first-text latency across 60 samples and 24 automated tests.",
    tags: ["Python", "FastAPI", "JavaScript", "WebSockets", "AsyncIO", "C++", "Qwen3-ASR", "GGML"],
  },
  {
    id: "plant-sales-test-automation",
    title: "Automated Testing Framework - Plant Sales Management System",
    description:
      "An end-to-end framework automating 130 UI, API, database, authentication, and access-control scenarios, with reusable Page Object Model components, MySQL validation, and Allure reporting.",
    tags: ["Cypress", "JavaScript", "Cucumber", "Gherkin", "REST APIs", "MySQL", "Allure"],
  },
  {
    id: "construction-project-management",
    title: "Construction Project Management System",
    description:
      "An LSEG-mentored full-stack system for projects, tasks, employee assignments, inventory, and client feedback, with Spring Security JWT authentication and React dashboards.",
    tags: ["React", "Spring Boot", "Spring Data JPA", "Spring Security", "MySQL", "Tailwind CSS", "Azure"],
    imageUrl: cmsImg,
  },
  {
    id: "bicycle-security-system",
    title: "Safety and Security System for Bicycle",
    description:
      "The project aims to improve bicycle rider safety, challenge negative cycling perceptions, and boost confidence in cycling as a reliable mode of transportation.",
    tags: ["Arduino"],
    imageUrl: pcbImg,
  },
  {
    id: "personal-website",
    title: "My Personal Website",
    description:
      "I worked as a full-stack developer on this project. This is my personal portfolio website.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind", "Framer Motion"],
    imageUrl: portfolioImg,
  },
  {
    id: "doodle-drawing-app",
    title: "Doodle Drawing App",
    description:
      "A custom-built doodle drawing application. I worked as a full-stack developer on this project.",
    tags: ["NextJs", "JavaScript", "RoughJs", "Docker"],
    imageUrl: doodleImg,
  },
  {
    id: "sinhala-pii-pseudonymization",
    title: "Sinhala-Based PII Pseudonymization System for the Banking Domain",
    description:
      "Final-year research using a hybrid NLP pipeline for Sinhala, Singlish, and code-mixed text. Fine-tuned XLM-RoBERTa on 118,759 BIO-annotated sentences, achieving 87% F1 for morphological detection, and integrated ByT5 for normalization across 30 suffixes.",
    tags: ["Python", "PyTorch", "HuggingFace", "ByT5", "XLM-Roberta"],
  },
  {
    id: "workflow-automation-rule-engine",
    title: "Workflow Automation & Rule Engine Platform",
    description:
      "A configurable workflow automation platform with dynamic business rules, multi-step approval pipelines, and backend-driven execution.",
    tags: ["ASP.NET Core", "ADO.NET", "MSSQL", "JWT"],
  },
  {
    id: "bagify-ecommerce-web-app",
    title: "Bagify - E-commerce Web Application for Bags",
    description:
      "A full-stack e-commerce platform with product listing, search, filtering, shopping cart, checkout, and protected routes.",
    tags: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL", "Auth"],
  },
  {
    id: "mini-ecommerce-microservices",
    title: "Mini E-commerce Microservices Platform",
    description:
      "A scalable microservices architecture with API Gateway, Eureka service discovery, Kafka-based async workflows, and JWT security.",
    tags: ["Spring Boot", "Spring Cloud", "Kafka", "Docker", "PostgreSQL"],
  },
] as const;

export const skillsData = [
  "C#", "Java", "C", "JavaScript", "TypeScript", "Python",
  "React.js", "Next.js", "Redux Toolkit", "Tailwind CSS", "HTML", "CSS",
  "ASP.NET Core", "ADO.NET", "Spring Boot", "FastAPI",
  "MySQL", "Microsoft SQL Server", "PostgreSQL",
  "AWS", "Azure", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Git", "Bitbucket",
  "Postman", "Figma", "Cypress", "Cucumber (BDD)",
  "PyTorch", "Hugging Face", "XLM-RoBERTa", "ByT5",
  "OOP", "SOLID Principles", "Design Patterns", "Microservices", "REST APIs", "WebSockets",
  "Framer Motion", "MUI", "Trello",
] as const;

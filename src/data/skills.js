// src/data/skills.js
import { Layers3, Database, BrainCircuit } from "lucide-react";

export const skills = [
  {
    title: "Full-Stack Web Applications",
    icon: Layers3,
    level: "Strong",
    items: [
      "User authentication & authorization",
      "REST API development & integration",
      "Role based access control fundamentals",
      "CRUD operations & management dashboards",
      "Responsive UI & reusable React components",
      "Application testing & debugging",
    ],
    chips: ["React.js", "Node.js", "HTML", "CSS", "PHP", "Tailwind"],
  },

  {
    title: "Databases & Data Layer",
    icon: Database,
    level: "Good",
    items: [
       "Database schema design & normalization",
      "SQL queries, joins & filtering",
      "Working with MySQL & MongoDB",
      "Backend & database integration",
      "Data validation & integrity fundamentals",
      "Database CRUD operations",
    ],
    chips: ["MySQL", "MongoDB", "Schema Design", "Query Optimization"],
  },

  {
    title: "Machine Learning (Applied)",
    icon: BrainCircuit,
    level: "Moderate",
    items: [
       "Data cleaning & preprocessing",
      "Basic feature engineering techniques",
      "Machine learning model training",
      "Model evaluation using RMSE & R²",
      "Model comparison & basic parameter tuning",
      "Basic integration of trained models into applications",
    ],
    chips: [], // as requested — no chips
  },
];

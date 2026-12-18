import type { StaticImageData } from "next/image";
import greppaHome from "@/public/assets/Greppa/Screenshot 2026-10-19 201844.png";
import greppaGraph from "@/public/assets/Greppa/Screenshot 2026-10-19 203308.png";
import greppaSearch from "@/public/assets/Greppa/Screenshot 2026-10-19 203620.png";
import omniHome from "@/public/assets/Omni/Screenshot 2026-10-19 205557.png";
import omniWorkspace from "@/public/assets/Omni/Screenshot 2026-10-19 205711.png";
import omniChat from "@/public/assets/Omni/Screenshot 2026-10-19 205732.png";
import respectroHome from "@/public/assets/images/Screenshot_2026-10-17_223843.png";
import respectroTitles from "@/public/assets/images/Screenshot_2026-10-17_223921.png";
import respectroFilm from "@/public/assets/images/image copy.png";

export type StickyProject = {
  slug: string;
  name: string;
  category: string;
  summary: string;
  stack: string[];
  year: string;
  blurb: string;
  url: string;
  linkLabel: string;
  images: { src: StaticImageData; caption: string }[];
};

export const stickyProjects: StickyProject[] = [
  {
    slug: "greppa",
    name: "Greppa",
    category: "AI / DevTools",
    summary: "A code search tool that answers questions about large repositories and points to the exact files and lines behind each answer.",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Redis", "Gemini"],
    year: "2026",
    linkLabel: "GitHub",
    blurb:
      "Large-repository code intelligence engine. Indexes codebases with tree-sitter AST parsing into a symbol graph, ranks files with PageRank centrality, and answers questions via hybrid retrieval and a multi-step agent loop with file/line citations. FastAPI, Next.js 14, PostgreSQL/pgvector, Redis, Gemini.",
    url: "https://github.com/Daksh0027",
    images: [
      { src: greppaHome, caption: "Greppa landing page" },
      { src: greppaGraph, caption: "Repository symbol graph" },
      { src: greppaSearch, caption: "Code search with source citations" },
    ],
  },
  {
    slug: "omnidocs",
    name: "OmniDocs",
    category: "AI / SaaS",
    summary: "A workspace for asking questions across PDFs and Word documents, with page citations and side-by-side comparisons.",
    stack: ["Next.js", "FastAPI", "Clerk", "PostgreSQL", "Redis"],
    year: "2026",
    linkLabel: "GitHub",
    blurb:
      "Multi-document RAG chat platform. Ingests PDFs/DOCX with OCR fallback and Gemini embeddings, combining vector and full-text search with reranking, streaming answers, and cross-document comparison tables. FastAPI, Next.js, Clerk, PostgreSQL/pgvector, Redis.",
    url: "https://github.com/Daksh0027",
    images: [
      { src: omniHome, caption: "OmniDocs landing page" },
      { src: omniWorkspace, caption: "Documents and workspaces" },
      { src: omniChat, caption: "Chat with document references" },
    ],
  },
  {
    slug: "respectro",
    name: "ReSpectro",
    category: "Client",
    summary: "A movie and TV discovery app for searching titles, filtering by genre and exploring what’s trending on TMDB.",
    stack: ["React", "Vite", "Tailwind CSS", "Clerk", "Appwrite"],
    year: "2025",
    linkLabel: "Live site",
    blurb:
      "Movie and TV discovery app on the TMDB API, built with React 19, Vite and Tailwind CSS 4. Parallel search, genre and media-type filters, infinite scroll, Clerk authentication and Appwrite-backed trending-search analytics.",
    url: "https://respectro.vercel.app/",
    images: [
      { src: respectroHome, caption: "ReSpectro movie search" },
      { src: respectroTitles, caption: "Top-rated movies and TV shows" },
      { src: respectroFilm, caption: "Film details and trailer" },
    ],
  },
];

export const email = "dakshshastri0627@gmail.com";

export const socials = [
  { label: "GitHub", href: "https://github.com/Daksh0027" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/daksh-shastri-5728b924a" },
  { label: "LeetCode", href: "https://leetcode.com/u/Daksh0027" },
  { label: "CodeChef", href: "https://www.codechef.com/users/gam_pearl_90" },
  { label: "Codeforces", href: "https://codeforces.com/profile/Daksh0027" },
];

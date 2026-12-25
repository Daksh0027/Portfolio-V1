import type { StaticImageData } from "next/image";
import klipPalette from "@/public/assets/Klip/palette.png";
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
    slug: "klip",
    name: "Klip",
    category: "Windows utility",
    summary: "A Windows clipboard manager that lets you search text, file paths, and words in screenshots, then paste the result back into your app.",
    stack: ["Rust", "Win32", "SQLite", "Windows OCR"],
    year: "2026",
    linkLabel: "GitHub",
    blurb:
      "Klip is a local clipboard history app for Windows. Press Ctrl+Shift+V to open the search palette, type the start of a word, and press Enter to paste the selected item into the app you came from. On Windows x64, local OCR makes text in screenshots searchable too. The palette follows the system theme, accent color, and contrast settings.",
    url: "https://github.com/Daksh0027/Klip",
    images: [
      { src: klipPalette, caption: "Klip’s clipboard history palette with sample entries" },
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

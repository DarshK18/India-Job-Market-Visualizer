# India Job Market Visualizer

An interactive research visualizer mapping **180+ Indian occupations** structured on **NCO-2015** job codes and calibrated to **MoSPI PLFS (2025–Oct 2026)**, **QBUSE (Nov 2026)**, **UNFPA (Nov 2026)**, **NITI Aayog**, the **17th Parliamentary Standing Committee Report on AI & Jobs (Dec 2026)**, and **FICCI-EY M&E 2026** — covering **64.33 Crore** workers across India's **147.7 Crore** population.

## Features

- **Canvas Treemap Visualizer (`src/components/CanvasTreemap.tsx`):** Area-proportional treemap across 10 NCO-2015 divisions, toggleable by AI Exposure (2027–28), Improved vs. Disrupted verdict, Hiring Outlook %, Median Pay (₹ LPA), and Education/Formality.
- **Editorial About & LLM Scoring Prompt (`src/components/EditorialAboutSection.tsx`):** Single-column research context, caveats, and expandable India-calibrated LLM scoring rubric.
- **India Job Visualizer Chatbot (`src/components/JobVisualizerChatbot.tsx` + `src/chatbot/`):**
  - **100% TypeScript RAG Corpus (`src/chatbot/knowledgeCorpus.ts`):** Indexes all 180+ `INDIA_OCCUPATIONS` plus 8 verified macro/policy reference documents (`DOC-PLFS-26`, `DOC-UNFPA-26`, `DOC-QBUSE-26`, `DOC-PARL-26`, `DOC-NITI-26`, `DOC-PIB-26`, `DOC-FICCI-26`, `DOC-NCO-15`).
  - **Hybrid BM25 + Alias Retriever (`src/chatbot/retriever.ts`):** Expands Indian colloquial/industry terms (e.g., *kisan*, *sde*, *call center*, *marathiwood*, *kirana*) to return top-3 occupation docs and top-2 policy docs.
  - **Two-Layer Query Cache (`src/chatbot/cache.ts`):** In-memory `Map` + `localStorage` persistence (24h TTL, 100-entry LRU) with query normalization and alias canonicalization.
  - **LangGraph.js Orchestration (`src/chatbot/graph.ts`):** Built with `StateGraph`, `StateSchema`, and Zod across 6 nodes (`inputGuardrail` → `cacheLookup` → `ragRetrieve` → `generateAnswer` → `verifyGroundedness` → `cacheWrite`), supporting optional Gemini (`@langchain/google-genai` via `VITE_GEMINI_API_KEY`) and deterministic grounded synthesis offline.

## Local Development

```bash
npm install
npm run dev
```

### Build & Lint

```bash
npm run build
npm run lint
```

## Environment Variables (Local & Vercel)

See [.env.example](.env.example):

- `GEMINI_API_KEY` — Server-side Gemini API key (configured in Vercel Project Settings → Environment Variables).
- `GEMINI_MODEL` — Defaults to `gemini-2.5-flash`.
- Optional `VITE_GEMINI_API_KEY` / `VITE_GEMINI_MODEL` — Enables live structured Gemini synthesis in client-side preview; without it, the chatbot runs deterministically over the verified RAG corpus.

---

[![Architecture diagram of darshk18/india-job-market-visualizer](https://gitdiagram.com/darshk18/india-job-market-visualizer/diagram.png)](https://gitdiagram.com/darshk18/india-job-market-visualizer?utm_source=readme&utm_medium=picture)

# India Job Market Visualizer

Explore India's tracked occupations through an interactive workforce treemap. Switch between AI exposure, verdict, hiring outlook, median pay and education, then select a tile to inspect its record.

[GitHub repository](https://github.com/DarshK18/India-Job-Market-Visualizer)

## LLM-powered coloring

The visualizer displays project exposure estimates using the color scales in [src/lib/colors.ts](https://github.com/DarshK18/India-Job-Market-Visualizer/blob/main/src/lib/colors.ts). Blue, green and yellow distinguish values along the exposure and pay scales. The displayed scores are stored in the [occupation dataset](https://github.com/DarshK18/India-Job-Market-Visualizer/tree/main/src/data/).

## Run locally

```bash
npm install
npm run dev
```

## Checks

```bash
npm run build
npm run lint
npm test
```

## Interface

- A first-visit guide explains each dashboard section, its purpose and available actions in English or Hindi. Reopen it from the sidebar’s Guide button.
- Compare up to three occupations side by side. Select a map tile and choose Add to Compare, or Shift+click tiles, then open Compare in the sidebar.
- Blue, green and yellow gradient styling across the dashboard, exposure map and chatbot, with a persistent light/dark preference and animated theme wipe.
- Animated numeric displays, a text decoder, layered insight cards and dismissible notifications.
- A chatbot with incremental responses, a typing indicator and a stop button. History is saved locally and can be collapsed or deleted.
- Browse a sector from the sidebar or select its heading on the map. Agriculture includes searchable crop specializations and optional in-depth views of work, digital assistance, constraints and skills.

Crop profiles are qualitative examples nested under the broader tracked occupations. They do not add workers to the dataset or provide separate crop-level forecasts.

## Chatbot and data

The dashboard includes qualitative AI agent impact scenarios for each sector and occupation, with references to Anthropic’s agent skills, Claude Code practices and Economic Index. Agent adoption varies by employer. The scenarios do not automatically change exposure scores or workforce estimates.

The chatbot matches questions to tracked occupation records and builds responses directly from their fields. It includes a link to the matching record and a citation panel. Questions without a confident match receive a request for a specific role. Explicit policy acronyms can return the corresponding project reference text.

Answers run locally without API keys or external model calls. The interface streams the grounded answer in small chunks as it is displayed. The browser stores up to 100 cached answers for 24 hours and up to 100 recent chat messages. Clearing history also clears the answer cache. Browser storage can be cleared in browser settings.

Occupation records live in `src/data/`, with reference text in `src/chatbot/knowledgeCorpus.ts`. Scores, outlooks and other figures are project estimates. Source tags identify the references used by the project and do not independently validate every estimate. Check original publications before using the figures for research or decisions.

## Stack

React, TypeScript, Vite, Tailwind CSS, Framer Motion and Canvas 2D.

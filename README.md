# LIFEBridge AI

**From Crisis to Clarity. From Information to Action.**  
*Every Report Matters. Every Action Counts.*

LIFEBridge AI is a frontend-only hackathon prototype demonstrating how AI-assisted triage can transform scattered, unstructured emergency inputs (text, images, voice recordings, and screenshots in English and Hindi) into structured crisis intelligence, prioritized action plans, fictional demo resource matches, and exportable situation reports.

> **Important Transparency Notice:** This application is a **frontend-only demonstration** using deterministic simulated AI logic, sample crisis datasets, and fictional demo organizations with reserved `+91-000-555-XXXX` phone numbers. It does **not** connect to a live Gemini API, backend server, database, or real-world emergency dispatch system.

---

## Key Features

- **Landing Experience (`/`)**: Problem statement, 5-step workflow (`Report → Understand → Prioritize → Connect → Act`), capability showcase, and illustrative demo metrics.
- **Crisis Intelligence Dashboard (`/dashboard`)**: Stat cards, 7/30/90-day Recharts trend area chart, category distribution donut chart, searchable/filterable/paginated incident table, and live response overview sidebar.
- **Multimodal Smart Reporting (`/report`)**:
  - **Text**: English & Devanagari Hindi support, character counter, sample prompts, and a one-click **Try Demo Scenario** button.
  - **Image**: Drag-and-drop & file picker with JPEG/PNG/WebP and 5 MB validation, plus local object-URL previews.
  - **Voice**: Browser `MediaRecorder` audio capture, duration timer, playback, and graceful fallback when unsupported.
  - **Screenshot**: Image preview with clearly labeled simulated text extraction (not live OCR).
  - **Optional Geolocation**: Requested only after explicit user interaction.
- **Simulated AI Analysis Engine (`/analyze/[id]`)**:
  - Deterministic classification across 7 crisis categories (`Flood`, `Road Accident`, `Medical Emergency`, `Missing Person`, `Food Shortage`, `Fire`, `Public Safety`) plus `Unknown`.
  - Urgency tiers (`Critical`, `High`, `Medium`, `Low`, `Unknown`), risk breakdown, interactive prioritized action checklist, resource matching, human verification & reviewer notes, and TXT/Print/Save report exports.
- **Incident Management (`/incidents`, `/incidents/[id]`)**: Full filtering, sorting, pagination, status updates, and urgency changes with confirmation dialog.
- **Interactive Crisis Map (`/map`)**: Dynamic Leaflet + OpenStreetMap view with color-coded simulated markers across India, category/location filters, and offline/tile-error fallback notice.
- **Resource Directory (`/resources`)**: 12 fictional demo organizations across 7 categories with suitability match scores.
- **Reports Center (`/reports`)**: Analytics charts, date filter, and live TXT/CSV/Print exports from current state.
- **Bilingual Settings (`/settings`)**: Full English (`en`) and Hindi (`हिंदी`) interface switching, high-contrast mode, reduced-motion toggle, compact table mode, and demo data reset.

---

## Screenshots

| View | Preview |
|---|---|
| Screen 1 | ![LIFEBridge AI Screenshot 1](./public/screenshots/Screenshot%202026-12-13%20115808.png) |
| Screen 2 | ![LIFEBridge AI Screenshot 2](./public/screenshots/Screenshot%202026-12-13%20115817.png) |
| Screen 3 | ![LIFEBridge AI Screenshot 3](./public/screenshots/Screenshot%202026-12-13%20115825.png) |
| Screen 4 | ![LIFEBridge AI Screenshot 4](./public/screenshots/Screenshot%202026-12-13%20115838.png) |
| Screen 5 | ![LIFEBridge AI Screenshot 5](./public/screenshots/Screenshot%202026-12-13%20115849.png) |
| Screen 6 | ![LIFEBridge AI Screenshot 6](./public/screenshots/Screenshot%202026-12-13%20115900.png) |
| Screen 7 | ![LIFEBridge AI Screenshot 7](./public/screenshots/Screenshot%202026-12-13%20115910.png) |

---

## Tech Stack

- **Framework**: Next.js (App Router, React 19)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v4, Manrope & Inter (`next/font/google`)
- **Motion & Icons**: Framer Motion, Lucide React, Sonner
- **Charts & Maps**: Recharts, React Leaflet + Leaflet
- **Forms & Validation**: React Hook Form, Zod
- **Dates & Testing**: date-fns, Vitest, React Testing Library

---

## Folder Structure

```text
src/
  app/                  # Next.js App Router pages (/, /dashboard, /report, /analyze/[id], /incidents, /incidents/[id], /map, /resources, /reports, /settings)
  components/           # Modular UI & feature components (layout, dashboard, reporting, analysis, incidents, maps, resources, charts, ui)
  config/               # App constants & centralized EN/HI translation dictionary (i18n.ts)
  data/                 # Centralized mock datasets (15 incidents, 12 resources, 10 notifications, chart series)
  hooks/                # React Context & localStorage-synced state store (use-lifebridge-store.tsx)
  lib/                  # Validation schemas (Zod), SSR-safe storage utility, TXT/CSV export helpers
  services/             # Deterministic simulated AI engine & IncidentAnalysisProvider interface (mock-ai.ts)
  types/                # Strict TypeScript domain models
tests/                  # Vitest + React Testing Library test suites
public/images/          # Local visual assets & ASSET_PROMPTS.md
public/screenshots/     # Application screenshots for documentation
```

---

## Setup & Scripts

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Verification Commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

---

## 3-Minute Hackathon Demo Flow

1. Navigate to `/report` and click **Try Demo Scenario** to load:  
   `"Children are stuck near the school, roads are blocked and water levels are rising."` (`Kurla West, Mumbai, Maharashtra`).
2. Click **Analyze Situation** to run the deterministic simulated AI pipeline.
3. Review `/analyze/[id]`: **Flood** classification, **Critical** urgency, stranded children & rising water risks, interactive action checklist, and matched fictional demo resources.
4. Click **Save Report** and return to `/dashboard` to see the updated incident list and metrics.

---

## Future Gemini API Integration Architecture

`src/services/mock-ai.ts` defines a clean `IncidentAnalysisProvider` interface:

```ts
export interface IncidentAnalysisProvider {
  analyze(input: IncidentInput): Promise<IncidentAnalysis>;
}
```

Currently, `MockIncidentAnalysisProvider` runs deterministically in the browser. To integrate a real Gemini model in production:
1. Create a server-side Next.js Route Handler (e.g. `src/app/api/analyze/route.ts`) that reads `process.env.GEMINI_API_KEY` securely on the server—never in `NEXT_PUBLIC_*` variables.
2. Implement a `GeminiIncidentAnalysisProvider` that calls the server route and validates the structured JSON response with Zod before returning `IncidentAnalysis`.

---

## Security & Accessibility

- **Security**: No API keys or secrets in client code; Zod input validation; strict JPEG/PNG/WebP & 5 MB upload checks; sanitized filenames; no `dangerouslySetInnerHTML` or `eval`; microphone and geolocation requested only on explicit user click.
- **Accessibility**: Semantic landmarks, keyboard-accessible controls, visible focus outlines, `prefers-reduced-motion` support, and urgency badges paired with icons and text labels rather than color alone.

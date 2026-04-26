# SkillMap AI

**An AI-powered skill assessment and personalised learning plan agent.**

Upload your resume + a job description → get a conversational skill interview → receive an evidence-based gap analysis and a week-by-week learning roadmap with curated, verified resources.

Built for the **Catalyst AI Hackathon by deccan.ai** (April 2026).

---

## What it does

1. **Parse** — Extracts structured data from your resume (PDF or TXT) and the job description using an LLM parser agent
2. **Assess** — A conversational AI interviewer asks adaptive questions across the role's key skills (up to 6), scoring each 1–10 with evidence-based reasoning
3. **Plan** — A learning architect agent generates a personalised roadmap: estimated weeks, weekly hours, adjacent skill shortcuts, and curated real resources

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Browser (Next.js)                        │
│                                                                 │
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────┐  │
│  │  Upload Page │    │  Assess Page     │    │  Report Page │  │
│  │  (app/page)  │    │  (app/assess)    │    │  (app/report)│  │
│  │              │    │                  │    │              │  │
│  │ • PDF parse  │    │ • Chat UI        │    │ • Readiness  │  │
│  │   (pdfjs,    │    │ • Skill sidebar  │    │   gauge      │  │
│  │   in-browser)│    │ • Progress bar   │    │ • Score cards│  │
│  │ • TXT upload │    │ • Skip button    │    │ • Roadmap    │  │
│  └──────┬───────┘    └────────┬─────────┘    └──────────────┘  │
│         │                     │                      ▲          │
│         │ sessionStorage      │ sessionStorage        │          │
└─────────┼─────────────────────┼──────────────────────┼──────────┘
          │                     │                      │
          ▼                     ▼                      │
┌─────────────────────────────────────────────────────────────────┐
│                     Next.js API Routes                          │
│                                                                 │
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────┐  │
│  │  /api/parse  │    │  /api/assess     │    │  /api/plan   │  │
│  └──────┬───────┘    └────────┬─────────┘    └──────┬───────┘  │
│         │                     │                     │          │
│         ▼                     ▼                     ▼          │
│  ┌──────────────┐    ┌──────────────────┐    ┌──────────────┐  │
│  │ Parser Agent │    │ Assessor Agent   │    │ Planner Agent│  │
│  │              │    │                  │    │              │  │
│  │ • JD parser  │    │ • Adaptive q's   │    │ • Gap anal.  │  │
│  │ • CV parser  │    │ • Early scoring  │    │ • Adjacent   │  │
│  │ • Skill      │    │   on weak ans.   │    │   skills     │  │
│  │   extraction │    │ • 1–3 questions  │    │ • Curated    │  │
│  └──────┬───────┘    └────────┬─────────┘    │   resources  │  │
│         │                     │              └──────┬───────┘  │
└─────────┼─────────────────────┼─────────────────────┼──────────┘
          │                     │                     │
          └─────────────────────┴─────────────────────┘
                                ▼
                    ┌───────────────────────┐
                    │   Groq API (Free tier) │
                    │   llama-3.3-70b        │
                    │   • Retry on 429       │
                    │   • Respects           │
                    │     retry-after header │
                    └───────────────────────┘
```

### Key design decisions

| Decision | Rationale |
|---|---|
| **Client-side PDF parsing** (pdfjs-dist) | Avoids server memory limits; no file upload to server needed |
| **Manual JSON extraction** (`extractJSON`) | Groq models sometimes prepend reasoning text before JSON even with `json` mode; first/last `{}` extraction is more robust |
| **Adaptive question count** | Scores after 1 question if answer is clearly weak (<80 chars or "I don't know" phrases); up to 3 questions for confident answers |
| **Curated resource DB** | LLMs hallucinate URLs; we maintain a verified DB for 30+ skills with search URL fallback for unknowns |
| **Adjacent skills** | Candidate's existing stack is used to shorten estimated learning time for related skills |
| **sessionStorage** | No auth/backend persistence needed; state flows page-to-page in the browser |

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 App Router (TypeScript) |
| Styling | Tailwind CSS v4 |
| LLM | Groq API — `llama-3.3-70b-versatile` (free tier) |
| PDF parsing | pdfjs-dist (runs in browser, no server) |
| Icons | Lucide React |
| Deployment | Vercel |

---

## Local setup

```bash
# 1. Clone and install
git clone https://github.com/your-username/skillmap
cd skillmap
npm install

# 2. Add your Groq API key (free at console.groq.com)
echo "GROQ_API_KEY=your_key_here" > .env.local

# 3. Run dev server
npm run dev
# Open http://localhost:3000
```

---

## Agent flow

```
User uploads JD + Resume
        │
        ▼
  Parser Agent
  ├─ Extracts: role, company, domain, required_skills (with importance levels)
  └─ Extracts: name, current_role, experience, candidate_skills (with evidence)
        │
        ▼
  Build skill list
  (critical skills first → important → max 6)
        │
        ▼
  Assessor Agent  ◄──── User answers ────┐
  ├─ Asks OPEN / DEPTH / SCENARIO /      │
  │  TRADEOFF questions adaptively       │
  ├─ Weak answer (< 80 chars / "idk")    │
  │  → score after 1 question            │
  ├─ Strong answer → up to 3 questions   │
  └─ Scores 1–10 with evidence ──────────┘
        │
        ▼
  Planner Agent
  ├─ Identifies gaps by importance + score
  ├─ Maps adjacent skills from candidate's stack
  ├─ Generates week-by-week milestones
  └─ Attaches curated/verified resources
        │
        ▼
  Report: readiness score, strengths, gaps,
          roadmap, exportable as PDF
```

---

## Project structure

```
app/
  page.tsx          — Landing: JD + resume upload
  assess/page.tsx   — Conversational assessment UI
  report/page.tsx   — Results + learning roadmap
  api/
    parse/route.ts  — Parser agent endpoint
    assess/route.ts — Assessor agent endpoint
    plan/route.ts   — Planner agent endpoint

lib/
  groq.ts           — Groq client with retry logic + JSON extraction
  types.ts          — Shared TypeScript types
  resources.ts      — Curated resource database (30+ skills)
  pdf-client.ts     — Client-side PDF text extraction
  agents/
    parser.ts       — JD + resume parser agent
    assessor.ts     — Adaptive interview agent
    planner.ts      — Learning plan generator agent
```

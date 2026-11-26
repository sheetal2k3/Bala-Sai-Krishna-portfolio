# Bala Sai Krishna - Python Backend Developer Portfolio

A modern, non-scrollable (`h-screen w-screen overflow-hidden`), AI-chatbot-inspired portfolio for **Bala Sai Krishna** (Python Backend Developer). Built strictly following the reference aesthetic with Obsidian background (`#0b0d14`), centered royal-blue radial glow (`#131b3a`), fluid docked transitions, `@` mention autocomplete, realistic token streaming, and interactive backend simulation cards.

---

## ⚡ Tech Stack

- **Framework:** Next.js 14 (App Router) + React 18 + TypeScript
- **Styling:** Tailwind CSS (Obsidian `#0b0d14`, Royal Blue `#131b3a`, Pill `#1e2028`)
- **Animations:** Framer Motion + Tailwind Transitions
- **Icons:** Lucide React

---

## 🚀 Key Features

1. **Non-Scrollable Viewport:** Strictly `h-screen w-screen overflow-hidden` with zero outer window scrolling.
2. **Initial State (Hero View):**
   - Centered headline: *"Where should we start?"*
   - Dark pill input container (`#1e2028`) with `+` attachment button, model selector (`Python 3.12 ⌄`), mic button, and send button.
   - Centered pill mode toggle: `[ Chat ]` vs `[ Architecture ]`.
   - 3 clickable prompt starter rows.
3. **Fluid Layout Transition:**
   - Smoothly docks the centered input bar to the bottom of the screen upon query submission, revealing an internal scrollable message stream.
4. **`@` Mention Autocomplete:**
   - Type `@` to open the quick-mention popover menu (`@projects`, `@experience`, `@skills`, `@architecture`, `@contact`).
5. **Conversational Engine & Thinking States:**
   - Multi-step realistic database query simulation (*"Connecting to Bala's MySQL cluster..."*).
   - Token-by-token typewriter text reveal.
6. **Rich Interactive Backend Cards:**
   - **Interactive API Endpoint Tester:** Live mock simulator for `POST /api/v1/recruitment/candidates/match-score` and `GET /api/v1/analytics/db-performance` with response latency badges and JSON payload copy.
   - **Syntax-Highlighted Python Code Snippets:** FastAPI route definitions with BackgroundTasks and RBAC security middleware.
   - **Architecture Diagram:** Visual pipeline nodes (Client → FastAPI Gateway → Async Workers → AWS S3 → MySQL 8 Connection Pool).
   - **Project Showcase Cards:** Real metrics from Bala's resume (50% faster onboarding, 60% less screening time, 1,000+ transactions).
   - **Contact & Resume Card:** Quick copy for email and phone, LinkedIn link, and direct download for `Bala Sai Krishna Resume.pdf`.

---

## 🛠️ How to Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# Visit http://localhost:3000
```


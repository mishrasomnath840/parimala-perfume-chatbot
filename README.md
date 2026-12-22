<div align="center">

<h1>PARIMALA — Storefront & Support Chatbot</h1>

<p><strong>A responsive luxury fragrance e-commerce web app with an integrated policy-trained customer support chatbot, shipping zone calculator, and interactive cart drawer.</strong></p>

<p>
  <a href="https://parimala-perfume.vercel.app"><strong>Live Demo »</strong></a>
  ·
  <a href="./docs/CHATBOT_ARCHITECTURE.md">Architecture Docs</a>
  ·
  <a href="./CONTRIBUTING.md">Contributing</a>
  ·
  <a href="./SECURITY.md">Security</a>
</p>

<p>
  <a href="https://parimala-perfume.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-Vercel-143821?style=flat-square&logo=vercel&logoColor=white" alt="Live Demo" /></a>
  <img src="https://img.shields.io/badge/React-19-20232a?style=flat-square&logo=react&logoColor=61dafb" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Oxlint-0%20warnings-10b981?style=flat-square" alt="Oxlint" />
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-cfa856?style=flat-square" alt="MIT License" /></a>
</p>

</div>

---

## Live Site

Visit the deployed application: **[https://parimala-perfume.vercel.app](https://parimala-perfume.vercel.app)**

---

## Features

- **Policy-Trained Support Chatbot (`ChatbotWidget`)**
  - Answers **18 customer support intents** grounded directly in published store policies (delivery, damaged/leaking bottles, wrong items, cancellations, exchanges, billing, missing items, payment mismatches, dispatch times, shipping rates, and couriers).
  - **Two-stage deterministic matching** combining natural-language phrase matching (`USER_QUESTIONS`) with weighted keyword scoring and topic fallbacks.
  - Safe React markdown rendering (`**bold**` / `*italic*`), quick-reply chips, clear chat control, and header search integration.
  - Dedicated tabs for **Shipping Rate Calculation** and **Mandatory Unboxing Video Checklist**.
- **Interactive Cart Drawer (`CartDrawer`)**
  - Quantity updates, item removal, live header badge counter, and free-shipping progress tracker (`₹1,499` threshold).
  - Real-time shipping calculation across Standard India and Special Shipping Zones.
  - Demo checkout confirmation with generated order ID.
- **Editorial Storefront & Policy Viewer**
  - Hero showcase, infinite CSS marquee ticker, featured cards with wishlist toggles, interactive scent category switcher, rotating decant carousel, seasonal promo banner, responsive photo gallery, and a tabbed policy modal.

---

## Quick Start

### Prerequisites
- Node.js `>= 20`
- npm

### Run Locally

```bash
git clone https://github.com/mishrasomnath840/parimala-perfume-chatbot.git
cd parimala-perfume-chatbot
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start Vite development server with HMR |
| `npm run lint` | Run Oxlint static checks |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
parimala-perfume-chatbot/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.yml          # Structured bug report form
│   │   └── feature_request.yml     # Structured feature request form
│   ├── workflows/
│   │   └── ci.yml                  # Automated lint & build CI
│   └── pull_request_template.md    # PR review checklist
├── docs/
│   └── CHATBOT_ARCHITECTURE.md     # Intent matching & shipping engine docs
├── public/
│   └── favicon.svg                 # Branded SVG monogram favicon
├── src/
│   ├── components/                 # Modular UI components
│   ├── data/
│   │   └── chatbotKnowledge.js     # Policies, 18 intents, matcher & rate logic
│   ├── App.jsx                     # Root app shell & shared state
│   ├── index.css                   # Design tokens, animations & responsive CSS
│   └── main.jsx                    # Entry point
├── .gitignore
├── .oxlintrc.json
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── index.html
├── LICENSE
├── package-lock.json
├── package.json
├── README.md
├── SECURITY.md
├── vercel.json
└── vite.config.js
```

---

## Tech Stack

| Layer | Technology |
|---|---|
| UI | React 19, `lucide-react` |
| Build & Dev | Vite 8 |
| Styling | Custom CSS with CSS variables & responsive media queries |
| Code Quality | Oxlint, GitHub Actions CI |
| Hosting | Vercel |

---

## Shipping Zone Rules

| Zone | Regions | `< ₹1,499` | `>= ₹1,499` |
|---|---|---|---|
| **Standard India** | Most states & UTs | `₹99` | **FREE** |
| **Special Zones** | Andaman & Nicobar, Arunachal Pradesh, Assam, J&K, Kerala, Ladakh, Lakshadweep, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura | `₹159` | `₹59` |

---

## Deployment

This project ships with [`vercel.json`](./vercel.json) preconfigured for Vite (`npm run build` → `dist/`). Import the repository into [Vercel](https://vercel.com/new) to deploy automatically on every push to `main`.

---

## Documentation & Community

- [Chatbot Architecture](./docs/CHATBOT_ARCHITECTURE.md) — How intent matching, phrase priority, and shipping calculation work
- [Contributing Guide](./CONTRIBUTING.md) — Local setup, branch conventions, and how to add new chatbot intents
- [Code of Conduct](./CODE_OF_CONDUCT.md) — Community standards
- [Security Policy](./SECURITY.md) — Vulnerability reporting process

---

## Roadmap

- [ ] Persist cart & wishlist in `localStorage`
- [ ] Add Vitest unit tests for intent matching and shipping rules
- [ ] Add mobile slide-out navigation menu
- [ ] Add optional backend order tracking & LLM/RAG fallback for complex queries

---

## Disclaimer

This is a portfolio demonstration project. Product catalog entries, checkout confirmation, and footer phone contact are mock/demo data.

## Author

**Somnath Mishra** — [GitHub](https://github.com/mishrasomnath840) · [Live Project](https://parimala-perfume.vercel.app)

## License

Licensed under the [MIT License](./LICENSE).

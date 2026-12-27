# Rao Qasim — AI Engineer Portfolio

<p align="center">
  <strong>Production LLM systems, agentic AI and real-time ML — built, shipped, and proven under pressure.</strong>
</p>

<p align="center">
  <a href="https://raoqasim.vercel.app"><img alt="Live site" src="https://img.shields.io/badge/Live-raoqasim.vercel.app-FF4D2E?style=for-the-badge" /></a>
  <img alt="Next.js" src="https://img.shields.io/badge/Next.js%2015-11100E?style=for-the-badge&logo=nextdotjs&logoColor=F3EEE5" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
  <img alt="Three.js" src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" />
  <img alt="GSAP" src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=white" />
</p>

---

I'm **Rao Qasim**, an AI engineer who knows the concepts end to end — from gradient descent to agent loops — and builds projects where AI lives inside real products, not demos. Four-time hackathon winner (**AIR NEXUS · AIR AI ANTHEM · GIKI MICATHON · FASTN**).

This repository is my portfolio: an ink / cream / orange editorial site with a cinematic landing loader, a 3D spatial universe of my projects, an animated tech-stack pyramid over a planet video, and a working contact form.

**Live:** [raoqasim.vercel.app](https://raoqasim.vercel.app)

## Highlights

- **Landing experience** — letter-stagger loader with progress bar that lifts away like a curtain while the hero animates in underneath
- **3D Universe** (`/UNIVERSE`) — spatial explorer built with React Three Fiber: drag to pan, scroll to zoom, click a world for its case study, constellation links and shooting stars
- **Tech Stack pyramid** — 42 tools in a six-row pyramid over a looping planet video; tiles are grayscale until hovered, then light up in brand color
- **Pillars of AI Engineering** — interactive capability accordion covering LLM systems, ML/DL, MLOps and hackathon pedigree
- **Showcase & case studies** — parallax project strip plus a dedicated page per project
- **Tactile sound design** — synthesized Web Audio UI clicks, hover ticks and focus impacts (mutable, persisted)
- **Working contact form** — validated, spam-guarded, delivered straight to my inbox

## Featured Projects

| Project | What it is | Stack |
|---|---|---|
| **SKYDIVE** | Voice-controlled Windows desktop agent — DXGI capture, UI Automation and WASAPI audio feed Whisper into a 20-tool MCP server | Tauri · Rust · React · MCP |
| **MATE** | Local-first AI companion with persistent SQLite FTS5 memory and a six-step, approval-gated action loop | Python · Ollama (Qwen3) · SQLite |
| **PromiseKeeper** | CRM copilot: HubSpot deals → Gemini extraction → human approval → Slack, Gmail, Calendar, Sheets — [live demo](https://peace-keeper.onrender.com) | Fastn · Gemini · HubSpot |
| **Insight → Action** | LangGraph pipeline (ingest → analyze → plan → act) flagging anomalies by z-score against a 90-day baseline | LangGraph · SQLite |
| **SENTINEL** | Real-time YOLOv8n monitoring across four live camera feeds with Telegram/WhatsApp alerts | YOLOv8n · MQTT · Docker |

## Tech Stack

- **Languages** — Python · TypeScript · JavaScript · SQL
- **Machine Learning** — PyTorch · TensorFlow · Scikit-learn · OpenCV · Whisper · YOLO
- **LLM Systems** — LangChain · LangGraph · Ollama · MCP · RAG · OpenAI & Gemini APIs
- **Platform** — FastAPI · React · Next.js · PostgreSQL · SQLite · Redis · Docker · AWS

## Project Structure

```
src/
  app/               Next.js routes, layout, metadata, API
  components/
    canvas/          3D universe (React Three Fiber)
    sections/        Hero, Pillars, Showcase, Tech Stack, Projects, Contact
    shared/          Navbar, preloader, cursor, footer, social rail
    ui/              Reusable motion primitives
  hooks/             Sound engine (Web Audio synthesis)
  lib/               Projects data, icons, site config, GSAP setup
public/
  Projects/          Project artwork
  video/             Tech-stack planet loop
  fonts/             Urdu name font (راؤ قاسم)
```

## Running Locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start
```

## Contact

- **Email** — raoqasim404@gmail.com
- **GitHub** — [github.com/raoqasim404](https://github.com/raoqasim404)
- **LinkedIn** — [linkedin.com/in/muhammad-ahmed-qasim404](https://www.linkedin.com/in/muhammad-ahmed-qasim404/)
- **Instagram** — [@rao_qasim_rajpoot](https://instagram.com/rao_qasim_rajpoot)

---

© 2026 Rao Qasim. All rights reserved.

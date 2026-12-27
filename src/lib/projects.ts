export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  type: string;
  role: string;
  tech: string[];
  description: string;
  overview: string;
  architecture: string;
  implementation: string;
  stats: ProjectStat[];
  myRole: string[];
  images: string[];
  hoverImage: string;
  github: string;
  liveUrl: string;
}

// Real shipped work, sourced from github.com/raoqasim404 — every entry below
// maps 1:1 to a public repository (SKYDIVE, ANOTHER_ME, Peace-Keeper,
// insight_to_action, SENTINEL_SECURITY).
const projects: Project[] = [
  {
    id: 1,
    slug: 'skydive',
    title: 'SKYDIVE — Multimodal Desktop Agent',
    type: 'Native AI Desktop Agent',
    role: 'AI Engineer · Rust / Tauri / React',
    tech: ['Rust', 'Tauri 2', 'React 19', 'TypeScript', 'Win32 COM UIAutomation', 'DXGI Capture', 'WASAPI', 'Whisper', 'MCP', 'DPAPI'],
    description:
      'A native Windows desktop agent that sees your screen, hears your voice and operates your PC. SKYDIVE fuses real-time perception — DXGI screen duplication, accessibility-tree traversal and WASAPI audio — with multimodal cloud models in a single low-latency control loop.',
    overview:
      'SKYDIVE is a native Windows desktop agent engineered for real-time voice perception, screen observation, and low-latency UI automation. Built on Tauri (Rust) and React 19, it integrates Windows COM UI Automation, DXGI graphics duplication, and WASAPI audio capture into a unified control loop driven by multimodal cloud models. A floating glass HUD pill, a studio inspector with live telemetry, and an action-review banner make every agent action visible and interruptible.',
    architecture:
      'The native Win32 core in Rust owns five subsystems. Perception uses DXGI Desktop Duplication and Windows Graphics Capture pipelines for real-time frames. UI Automation runs a dedicated COM Multithreaded Apartment traversal engine that maps structural accessibility trees without blocking the UI thread. Input synthesis performs Per-Monitor V2 DPI-aware SendInput coordinate mapping for precise clicks and modifier chords. Audio couples WASAPI loopback capture with a local, Job-Object-scoped Whisper worker for sub-second speech-to-text. Security stores every token in the Windows DPAPI vault with zero plaintext persistence, behind a global safety-hook firewall that every synthetic event must pass.',
    implementation:
      'Interop is exposed through bridges and MCP v2: a Chrome/Edge CDP client talks DOM state to a loopback WebSocket extension, and a 20-tool MCP stdio server lets external models drive the native core through one standard interface. The React 19 HUD sends IPC commands to the Rust engine, streams voice to the Whisper worker, and renders action-review banners before risky operations execute. Encrypted keys from the DPAPI vault seed the CDP client, so credentials never touch disk in readable form.',
    stats: [
      { value: '20-tool', label: 'MCP stdio server' },
      { value: 'Sub-second', label: 'Local Whisper voice loop' },
      { value: '0', label: 'Plaintext secrets stored' },
    ],
    myRole: [
      'Built the Rust/Tauri native core: DXGI/WGC screen capture, COM MTA accessibility-tree walker, and DPI-aware SendInput synthesis.',
      'Designed the perception→reasoning→action control loop that fuses screen frames, UI tree state and voice into one multimodal agent cycle.',
      'Shipped a 20-tool MCP stdio server plus a Chrome/Edge CDP bridge so external models can drive the desktop safely.',
      'Implemented the DPAPI credential vault and the global safety-hook firewall every synthetic input must pass.',
      'Built the React 19 floating HUD, telemetry inspector and action-review banner in TypeScript and Vite.',
    ],
    images: ['/Projects/skydive/cover.jpg'],
    hoverImage: '/Projects/skydive/cover.jpg',
    github: 'https://github.com/raoqasim404/SKYDIVE',
    liveUrl: '',
  },
  {
    id: 2,
    slug: 'another-me',
    title: 'MATE — Another Me',
    type: 'Local-First AI Companion',
    role: 'AI Engineer · Python / LLMs / Agents',
    tech: ['Python', 'Ollama', 'Qwen 3', 'SQLite FTS5', 'Agent Tooling', 'Web Search', 'Playwright', 'faster-whisper'],
    description:
      'A local-first personal AI companion: a private on-device model, persistent memory with full-text search, streamed browser chat, and a bounded agent loop whose risky actions are approval-gated. No cloud key, no API bill, no data leaving your machine.',
    overview:
      'MATE is the first honest, usable foundation for the “another me” idea: a private local model, a persistent memory, a browser chat, and an agent loop that can use a small set of tools — with risky actions approval-gated. It talks to Ollama on your own machine, defaulting to Qwen 3 8B for quality with a 4B lane for snappier CPU inference, and stores facts and conversation history in local SQLite with full-text search you can inspect from the UI.',
    architecture:
      'A local web app serves a responsive streamed-token chat at 127.0.0.1:8000 with per-browser conversation history. The bounded agent loop calls tools under a six-step ceiling, feeding errors back to the model instead of looping unrestricted. Memory lives in SQLite — facts plus history with FTS search — and the CLI (`mate chat`, `mate remember`) exposes the same brain from the terminal. Safe defaults bind the API to localhost only: no login surface, no tunnel, no port-forwarding.',
    implementation:
      'Starter tools cover web search and fetch (DuckDuckGo), browser page-text extraction, workspace-scoped file read/list/write, machine info, and GitHub read operations with a narrowly-scoped token. Shell commands and writes are approval-gated; filesystem tools are confined to the project workspace. Optional lanes add Playwright browser automation, faster-whisper push-to-talk voice, and GitHub access. The roadmap is explicit about what does not work yet — no WhatsApp reading, no meeting attendance, no voice cloning — rather than pretending otherwise.',
    stats: [
      { value: '100% local', label: 'No cloud key required' },
      { value: '6-step', label: 'Bounded agent loop ceiling' },
      { value: '2', label: 'Local models (Qwen 3 8B / 4B)' },
    ],
    myRole: [
      'Designed and built the local-first agent architecture: Ollama runtime, bounded tool loop with error feedback, and approval-gated risky actions.',
      'Built persistent memory on SQLite with full-text search, inspectable facts, and a `mate remember` CLI.',
      'Shipped the streamed-token browser chat UI with per-browser conversation history.',
      'Implemented the starter tool belt: web search/fetch, page extraction, workspace file ops, machine info and GitHub read ops.',
      'Hardened the safety model: localhost-only binding, workspace-scoped filesystem access, and an honest public limitations list.',
    ],
    images: ['/Projects/another-me/cover.jpg'],
    hoverImage: '/Projects/another-me/cover.jpg',
    github: 'https://github.com/raoqasim404/ANOTHER_ME',
    liveUrl: '',
  },
  {
    id: 3,
    slug: 'peace-keeper',
    title: 'PromiseKeeper',
    type: 'AI Workflow Automation',
    role: 'AI Engineer · Gemini / Integrations',
    tech: ['JavaScript', 'Google Gemini', 'HubSpot API', 'Google Sheets', 'Google Calendar', 'Slack API', 'Gmail API', 'Fastn'],
    description:
      'Every promise a salesperson makes should reach the team that has to keep it. PromiseKeeper reads Closed-Won HubSpot deals, uses Gemini to extract the commitments buried in the notes, lets a human approve them, then creates the entire handoff — Sheets tracker, Calendar kickoff, Slack announcement, Gmail to the client — automatically.',
    overview:
      'Built solo for the Fastn Online Hackathon — one of four hackathons I have won (AIR NEXUS, AIR AI ANTHEM, GIKI MICATHON, FASTN) — PromiseKeeper closes the gap between the CRM and the delivery team. When a HubSpot deal is Closed Won, the app reads the deal notes and uses AI to list the promises made to the client — type, due date and owner — ignoring internal notes such as margins or guesses. The customer reviews and approves the list, and one action creates a Google Sheets tracker row, a Google Calendar kickoff meeting, a Slack announcement to the delivery team, and a Gmail message to the client. Every promise is then tracked on a board until delivered.',
    architecture:
      'Fastn provides embedded integrations, customer organizations (tenants), identity verification and workflows: each company connects HubSpot, Slack, Gmail, Sheets and Calendar with its own accounts inside the product, and one login per company keeps tenants strictly separated. Google Gemini reads the notes and returns structured promises, resolving relative deadlines such as “within 15 days” into real dates. The four handoff steps each report their own status with retry — if one fails, the other three still complete — and duplicate protection means a handed-off deal can never run twice.',
    implementation:
      'Detection scans for Closed Won deals in the customer’s own HubSpot; extraction sends notes to Gemini for structured promise output; approval presents the list for review where anything wrong can be unticked before anything leaves the app. The handoff writes the Sheets tracker, books the Calendar kickoff, posts the Slack announcement and sends the client Gmail, each with per-step status. A promise board totals promises, delivered and overdue with due-soon highlighting, mark-delivered/undo, and CSV export.',
    stats: [
      { value: '4-step', label: 'Fully automated handoff' },
      { value: '5', label: 'Tools integrated per tenant' },
      { value: '100%', label: 'Human-approved before send' },
    ],
    myRole: [
      'Designed the Detect → Extract → Approve → Hand off → Track pipeline end-to-end, solo, for the Fastn Online Hackathon, which it won.',
      'Built the Gemini extraction layer that turns messy CRM notes into structured promises with resolved due dates and owners.',
      'Integrated five customer-owned tools (HubSpot, Sheets, Calendar, Slack, Gmail) with per-step status, retry and duplicate protection.',
      'Implemented multi-tenant onboarding and login on Fastn so companies never see each other’s data.',
      'Shipped the promise board with overdue highlighting, delivered tracking and CSV export.',
    ],
    images: ['/Projects/peace-keeper/cover.jpg'],
    hoverImage: '/Projects/peace-keeper/cover.jpg',
    github: 'https://github.com/raoqasim404/Peace-Keeper',
    liveUrl: 'https://peace-keeper.onrender.com/',
  },
  {
    id: 4,
    slug: 'insight-to-action',
    title: 'Insight → Action',
    type: 'LangGraph Agent System',
    role: 'AI Engineer · LangGraph / Agents',
    tech: ['TypeScript', 'Python', 'LangGraph', 'asyncio', 'SQLite WAL', 'PDF Ingestion', 'Web Scraping', 'Z-Score Analytics'],
    description:
      'Supply-chain monitoring agents that read PDF reports, CSV exports, web pages and live feeds, compare every signal against a 90-day baseline, and draft a mitigation plan. Built on a LangGraph state machine (ingest → analyze → plan → act) with SQLite WAL storage.',
    overview:
      'Insight → Action watches multi-channel e-commerce operations and turns messy operational data into a mitigation plan. It ingests PDF reports, web pages, CSV exports and live feeds, classifies each file automatically, and cross-references every signal against a 90-day baseline stored in SQLite (Write-Ahead Logging, so ingestion never blocks on writes). The agent loop flags anomalies with z-scores, measures time-series drift, and drafts an execution plan for a human to review.',
    architecture:
      'The core is a LangGraph state machine — ingest → analyze → plan → act — with tool-calling loops between states. SQLite in WAL mode handles concurrent signal writes without locking readers out. Asyncio gathers the ingestion tasks while executor offloading keeps slow queries from stalling the loop. A heuristic classifier scores each inbound file and routes it to the right ingestion path, so new formats plug in without rewriting the pipeline.',
    implementation:
      'The design pivoted from “Grid Sentinel” — real-time monitoring for utility telemetry — into retail operations by swapping fixed sensors for multi-channel data streams. Anomaly detection uses z-scores against the 90-day baseline; drift calculation feeds plan formulation, and every mitigation goes out as a draft plan within configurable constraints (for example budget and order limits). The TypeScript frontend shows the live operational picture over the Python agent core.',
    stats: [
      { value: '90-day', label: 'Signal baseline window' },
      { value: '4', label: 'Live ingestion streams' },
      { value: 'Auto-routed', label: 'Files classified & routed' },
    ],
    myRole: [
      'Built the LangGraph agentic state machine (ingest → analyze → plan → act) with tool-calling loops and constraint-aware dispatch.',
      'Implemented the multi-format ingestion layer: PDF parsing, live web scraping, CSV dumps and real-time feeds, auto-categorized by a heuristic classifier.',
      'Engineered the SQLite WAL data layer for high-concurrency, non-blocking signal storage against a 90-day baseline.',
      'Added async event propagation (asyncio.gather + executor offloading) so slow queries never block the loop.',
      'Shipped z-score anomaly detection and time-series drift analysis that flag anomalies and draft mitigation plans.',
    ],
    images: ['/Projects/insight-to-action/cover.jpg'],
    hoverImage: '/Projects/insight-to-action/cover.jpg',
    github: 'https://github.com/raoqasim404/insight_to_action',
    liveUrl: '',
  },
  {
    id: 5,
    slug: 'sentinel',
    title: 'SENTINEL — Smart Surveillance',
    type: 'Computer Vision System',
    role: 'AI Engineer · YOLOv8 / Python',
    tech: ['Python', 'YOLOv8', 'MQTT', 'SQLite', 'Telegram API', 'WhatsApp API', 'JavaScript Dashboard', 'Docker'],
    description:
      'A real-time AI security surveillance system: four camera and demo feeds watched by YOLOv8 detection in a live dashboard, with instant Telegram and WhatsApp alerts the moment abnormal activity is detected — and every event logged over MQTT into SQLite.',
    overview:
      'SENTINEL runs four camera/demo video feeds in a real-time dashboard, watching every frame with YOLOv8 AI detection. When abnormal activity is detected in ALERT mode, the system fires notifications across Telegram and WhatsApp, while MQTT carries the messaging and SQLite stores the event log. It is a complete smart-security pipeline — perception, detection, alerting and evidence logging — in one deployable Python system with a Dockerfile and Procfile.',
    architecture:
      'The pipeline splits into main.py (runtime orchestration), app.py (dashboard server), ai_detector.py (YOLOv8 inference, model auto-downloaded on first run), notifier.py (Telegram/WhatsApp alerting), mqtt_client.py (event messaging) and database.py (SQLite event log), with camera sources configured from camera_sources.txt. The web dashboard (templates/index.html with CSS/JS) streams the four feeds and surfaces detections live, so a human operator always sees what the model sees.',
    implementation:
      'Detection runs continuously over each feed; thresholded events escalate into ALERT mode, which dispatches notifications through the notifier while MQTT publishes structured events for logging and downstream consumers. Every detection is persisted to SQLite with timestamps for later review. Notification targets are config-driven (notification_config.example.json → notification_config.json), and the whole stack containerizes with a single Dockerfile for one-command deployment.',
    stats: [
      { value: '4', label: 'Live camera feeds watched' },
      { value: 'YOLOv8n', label: 'Real-time detection model' },
      { value: '2', label: 'Instant alert channels' },
    ],
    myRole: [
      'Built the YOLOv8 detection engine and the four-feed real-time dashboard.',
      'Tuned per-feed detection thresholds so ALERT mode fires on abnormal activity without notification floods.',
      'Implemented the ALERT-mode notifier dispatching instant Telegram and WhatsApp notifications.',
      'Wired MQTT event messaging into a SQLite evidence log for every detection.',
      'Packaged the full system with Docker and a Procfile for one-command deployment.',
    ],
    images: ['/Projects/sentinel/cover.jpg'],
    hoverImage: '/Projects/sentinel/cover.jpg',
    github: 'https://github.com/raoqasim404/SENTINEL_SECURITY',
    liveUrl: '',
  },
];

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.id - b.id);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacentProjects(slug: string): { prev: Project; next: Project } {
  const ordered = getAllProjects();
  const idx = ordered.findIndex((p) => p.slug === slug);
  const i = idx === -1 ? 0 : idx;
  return {
    prev: ordered[(i - 1 + ordered.length) % ordered.length],
    next: ordered[(i + 1) % ordered.length],
  };
}

export default projects;

/** Extra repositories shown as worlds in the 3D universe (no case-study page). */
export interface UniverseRepo {
  slug: string;
  title: string;
  description: string;
  category: string;
  repoUrl: string;
  image: string;
}

export const UNIVERSE_REPOS: UniverseRepo[] = [
  {
    slug: 'gridconv',
    title: 'GridConv',
    description: 'Distributed CNN training across multi-node CPU clusters',
    category: 'ML Infrastructure',
    repoUrl: 'https://github.com/raoqasim404/GridConv',
    image: '/Projects/gridconv/cover.jpg',
  },
  {
    slug: 'research-ai',
    title: 'research.ai',
    description: 'Persistent-memory research agent with MCP tooling and advanced retrieval',
    category: 'AI Agents',
    repoUrl: 'https://github.com/raoqasim404/research.ai',
    image: '/Projects/research-ai/cover.jpg',
  },
  {
    slug: 'choreosphere',
    title: 'ChoreoSphere',
    description: '3D geospatial visualization of temporal surface change from NISAR data',
    category: '3D / Geospatial',
    repoUrl: 'https://github.com/raoqasim404/ChoreoSphere',
    image: '/Projects/choreosphere/cover.jpg',
  },
  {
    slug: 'cyber-guard',
    title: 'CyberGuard',
    description: 'C++17 / SFML desktop console for real-time network defense',
    category: 'Systems / Security',
    repoUrl: 'https://github.com/raoqasim404/Cyber-Guard',
    image: '/Projects/cyber-guard/cover.jpg',
  },
  {
    slug: 'vintage',
    title: 'Vintage_',
    description: 'Showcase site for the CyberGuard network defense console',
    category: 'Web Showcase',
    repoUrl: 'https://github.com/raoqasim404/Vintage_',
    image: '/Projects/vintage/cover.jpg',
  },
  {
    slug: 'rocket-propulsion',
    title: 'Rocket Propulsion',
    description: 'Rocket-engine statistics rebuilt with twelve interactive 3D scenes',
    category: '3D / Web',
    repoUrl: 'https://github.com/raoqasim404/Rocket-Propulsion',
    image: '/Projects/rocket-propulsion/cover.jpg',
  },
  {
    slug: 'portfolio',
    title: 'This Portfolio',
    description: 'The site you are standing in — Next.js 15, Three.js, GSAP',
    category: 'Web / 3D',
    repoUrl: 'https://github.com/raoqasim404/PORTFOLIO',
    image: '/Projects/portfolio/cover.jpg',
  },
];

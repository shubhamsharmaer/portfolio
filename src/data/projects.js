// ─────────────────────────────────────────────────────────────────────────────
// CENTRAL PROJECT CONFIG  +  DEMO WIRING
//
// When the demos are deployed, set the URLs here (or via the matching VITE_*
// env vars in a .env file) and the site picks them up automatically.
//   - type: 'iframe'  → embedded live demo (with poster fallback until a URL exists)
//   - type: 'link'    → single outbound button only (no embed; security-sensitive)
//   - type: 'none'    → code/links only
// `poster` is an image shown before/instead of the live iframe; drop files in
// /public/posters/ and reference them as '/posters/<file>.png'.
// ─────────────────────────────────────────────────────────────────────────────

const DEMO_URLS = {
  // Show FinsageMTM as-is (full live embed)
  finsage: import.meta.env.VITE_DEMO_FINSAGE || null,
  // Client/Alpha MTM — SINGLE outbound URL only (security)
  clientMtm: import.meta.env.VITE_DEMO_CLIENT_MTM || null,
  // MCP Trade Reconciliation — LeakageFrontend v1, demo mode with pre-given matches
  leakage: import.meta.env.VITE_DEMO_LEAKAGE || null,
  // RMG / FlowX — runs against the isolated rmg_dev mock database
  rmg: import.meta.env.VITE_DEMO_RMG || null,
}

export const featuredProjects = [
  {
    id: 'finsage',
    name: 'FinSage MTM',
    kind: 'Quant data-analysis tool',
    period: '2025',
    summary:
      'A charting workbench for quantitative researchers: upload raw OHLCV CSV/JSON datasets and render interactive TradingView candlestick charts plus custom Renko bricks for strategy backtesting and market analysis.',
    highlights: [
      'CSV/JSON ingestion pipeline with batched inserts into a time-series store',
      'Event-driven cumulative PnL and MTM computation over uploaded datasets',
      'Custom Renko brick generation (percentage & fixed) from raw OHLC',
      'TradingView Charting Library integration with a custom datafeed',
    ],
    stack: ['React', 'TradingView', 'FastAPI', 'Python', 'Pandas', 'MongoDB', 'Docker'],
    accent: 'from-indigo-500 to-violet-500',
    demo: {
      type: 'iframe',
      url: DEMO_URLS.finsage,
      label: 'Open FinSage MTM',
      poster: '/posters/finsage.svg',
      note: 'Shown as-is — a fully interactive live build.',
    },
  },
  {
    id: 'client-mtm',
    name: 'Real-Time Client MTM & Live PnL',
    kind: 'Real-time fintech visualization',
    period: '2025',
    summary:
      'A real-time mark-to-market and accumulated live-PnL visualization system processing time-series trade data through FastAPI with Python threading and schedulers, rendering results on TradingView charts across multiple client accounts.',
    highlights: [
      'Sub-minute OHLC aggregation from replicated MongoDB trade snapshots',
      'APScheduler-driven background jobs with market-open/close awareness',
      'Multi-source DB failover across load-balanced instances',
      'Client, Algo, and IPAD chart modes — MTM & cumulative PnL',
    ],
    stack: ['React', 'TradingView', 'FastAPI', 'APScheduler', 'NumPy', 'MongoDB', 'Docker'],
    accent: 'from-cyan-500 to-blue-500',
    demo: {
      type: 'link',
      url: DEMO_URLS.clientMtm,
      label: 'View live demo',
      poster: '/posters/clientmtm.svg',
      // Security: this system surfaces live client data, so only a single
      // curated, sanitized URL is exposed — never embedded in-page.
      note: 'For security, a single curated demo URL is shared — not embedded.',
    },
  },
  {
    id: 'leakage-mcp',
    name: 'MCP Trade Reconciliation Server',
    kind: 'AI-native tooling / MCP server',
    period: '2025',
    summary:
      'A trade reconciliation engine exposed as a Model Context Protocol (MCP) server — letting an LLM directly invoke reconciliation tools instead of a traditional UI. It performs multi-dimensional comparisons across price, timestamp, quantity, and direction between backtested and live trades, flagging discrepancies.',
    highlights: [
      'Reconciliation exposed as MCP tools (detect_leakage, list_algos, …) for LLMs',
      'JWT-scoped bearer auth on the MCP transport',
      'Multi-dimensional matching: price tolerance, timestamp, qty, direction',
      'Companion dashboard surfacing matched / missing / extra / mismatched trades',
    ],
    stack: ['FastMCP', 'FastAPI', 'Python', 'React', 'Vite', 'Tailwind', 'MongoDB'],
    accent: 'from-emerald-500 to-teal-500',
    demo: {
      type: 'iframe',
      url: DEMO_URLS.leakage,
      label: 'Open reconciliation dashboard',
      poster: '/posters/leakage.svg',
      // First version of the dashboard, running in demo mode with pre-loaded matches.
      note: 'Dashboard v1 in demo mode with pre-given matches (no live broker data).',
      // Pre-defined query that returns results in the demo — shown as a hint on the card.
      sampleQuery: {
        backtest_algo: 'BHL_CC_SS JAN26',
        live_algo: '2BHLCC_SS',
        clientId: 'D0252100',
        broker: 'Alpha',
        start_date: '2026-01-01',
        end_date: '2026-02-02',
      },
    },
  },
  {
    id: 'rmg',
    name: 'RMG — Risk Management Group',
    kind: 'Cross-departmental ops platform',
    period: '2025',
    summary:
      'A cross-departmental operations platform consolidating SOPs, task tracking, error logging, checklists, and daily planning for Risk and Infrastructure teams into a single React interface, backed by a Flask + MongoDB API.',
    highlights: [
      'End-to-end error logging & tracking with categories, stages, and impact levels',
      'Task assignment, SOPs, ideas → improvements workflow, checklists & journals',
      'Auth, audit trails, and timeline views across 17+ data collections',
      'PWA-enabled React 19 frontend with Framer Motion transitions',
    ],
    stack: ['React 19', 'Vite', 'Flask', 'MongoDB', 'Framer Motion', 'Docker'],
    accent: 'from-amber-500 to-orange-500',
    demo: {
      type: 'iframe',
      url: DEMO_URLS.rmg,
      label: 'Open RMG demo',
      poster: '/posters/rmg.svg',
      // Isolated container pointed at the rmg_dev mock database — no real data.
      note: 'Isolated container on a seeded rmg_dev mock database — no real data.',
      // Shown as a prominent login hint on the card.
      credentials: { user: 'demo', password: 'demo123' },
    },
  },
]

export const secondaryProjects = [
  {
    id: 'bitbye',
    name: 'Bitbye',
    summary:
      'Real-time cryptocurrency price tracker with multi-currency BTC conversion via the CoinGate API, optimized React state for seamless live updates, and a fully responsive Tailwind UI.',
    stack: ['React', 'JavaScript', 'CoinGate API', 'Tailwind CSS'],
    links: {
      github: '', // add repo URL
      live: 'https://bitbye.onrender.com/',
    },
  },
  {
    id: 'dmrc',
    name: 'DMRC Card Balance Checker',
    summary:
      'Full-stack app to check Delhi Metro card balances — React frontend with Express server-side computation and zero database dependency for a serverless-style architecture.',
    stack: ['React', 'Node.js', 'Express.js'],
    links: {
      github: '',
      live: 'https://delhi-metro-card.onrender.com/',
    },
  },
]

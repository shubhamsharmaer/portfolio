// Personal info, experience, skills, education — single source of truth.

export const profile = {
  name: 'Shubham Sharma',
  role: 'Software Engineer',
  tagline: 'I build AI-native interfaces, real-time fintech systems, and MCP server integrations.',
  blurb:
    'Software Engineer with 2+ years of experience shipping production systems — full-stack with React, FastAPI and Python, with hands-on expertise in LLM tool integration, time-series data pipelines, and Docker/Nginx deployments.',
  location: 'Noida, India',
  email: 'shubhamgetmail@gmail.com',
  phone: '+91 99902 68108',
  resumeUrl: '/Shubham_Sharma_Resume.pdf', // drop the PDF in /public to enable
  socials: {
    github: 'https://github.com/shubhamsharmaer',
    linkedin: 'https://linkedin.com/in/shubhamsharmaer',
    leetcode: 'https://leetcode.com/shubhamsharmaer',
  },
}

export const stats = [
  { value: '2+', label: 'Years building production systems' },
  { value: '20+', label: 'Backend services deployed' },
  { value: '4', label: 'Real-time fintech platforms' },
]

export const skills = [
  {
    title: 'Languages',
    items: ['Python', 'JavaScript', 'HTML / CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    items: ['React.js', 'FastAPI', 'Node.js', 'Express.js', 'Tailwind CSS'],
  },
  {
    title: 'Tools & Platforms',
    items: ['Git', 'Docker', 'Nginx', 'Cloudflare', 'Figma', 'REST API', 'MCP Protocol'],
  },
  {
    title: 'Domains',
    items: ['MCP Server Development', 'LLM Tool Integration', 'Fintech & Algo Trading', 'Time-Series Data'],
  },
]

export const experience = [
  {
    role: 'Software Engineer',
    company: 'Mudraksh & McShaw Tech LLP',
    type: 'Full Time',
    location: 'Noida, India',
    period: 'Aug 2025 — Present',
    current: true,
    points: [
      'Architected and exposed the trade reconciliation service as an MCP (Model Context Protocol) server, enabling LLMs to directly invoke tools — replacing a traditional frontend with an AI-native interface.',
      'Owned end-to-end production deployment of 20+ backend services — containerized with Docker, routed via Nginx reverse proxy, and secured with SSL via Cloudflare on custom subdomains over HTTPS.',
      'Engineered a real-time client MTM and live PnL visualization system processing time-series trade data via FastAPI with Python threading and schedulers, rendering through TradingView charts across multiple client accounts.',
    ],
  },
  {
    role: 'Software Engineer Intern',
    company: 'Mudraksh & McShaw Tech LLP',
    type: 'Internship',
    location: 'Noida, India',
    period: 'Feb 2025 — July 2025',
    current: false,
    points: [
      'Designed and developed RMG (Risk Management Group), a cross-departmental platform consolidating SOPs, task tracking, checklists, and daily planning into a single React interface.',
      'Built FinSageMTM, a data-analysis tool letting quantitative researchers upload CSV/JSON datasets and render interactive candlestick and custom Renko charts from raw OHLCV data.',
      'Developed a trade reconciliation engine performing multi-dimensional comparisons across price, timestamp, quantity, and direction between backtested and live trades, flagging discrepancies for review.',
    ],
  },
]

export const education = [
  {
    school: 'Maharaja Surajmal Institute of Technology, GGSIPU',
    degree: 'B.Tech in Information Technology',
    period: 'Sept 2022 — June 2025',
  },
  {
    school: 'Rajokari Institute of Technology, DSEU',
    degree: 'Diploma in Information Technology',
    period: '2018 — 2021',
  },
]

export const achievements = [
  'Selected to design the Doc Appointment App UI for Code for GovTech Hackathon 2024 — delivered an accessible appointment-tracking interface under competition constraints.',
  'Achieved 1000+ downloads on Figma Community for original UI design work, recognized by a global design audience.',
]

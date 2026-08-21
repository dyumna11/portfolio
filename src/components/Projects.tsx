'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, CheckCircle2, ChevronRight, X, AlertCircle, Cpu, Server, Lock, ArrowRight, GitBranch } from 'lucide-react';
import { Github } from '@/components/SocialIcons';

interface ProjectCaseStudy {
  problem: string;
  solution: string;
  challenges: string;
  contributions: string[];
}

interface ProjectMetric {
  label: string;
  value: string;
}

interface Project {
  id: string;
  title: string;
  categories: string[]; // e.g. ['fullstack', 'backend']
  description: string;
  tech: string[];
  githubUrl: string;
  demoUrl?: string;
  mockup: React.ReactNode;
  flowNodes: string[];
  metrics: ProjectMetric[];
  caseStudy: ProjectCaseStudy;
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'fullstack', label: 'Full Stack' },
    { id: 'backend', label: 'Backend' },
    { id: 'ml', label: 'Machine Learning' },
    { id: 'robotics', label: 'Robotics' },
    { id: 'opensource', label: 'Open Source' },
  ];

  const projects: Project[] = [
    {
      id: 'clearhire',
      title: 'ClearHire — AI Hiring Transparency Platform',
      categories: ['fullstack', 'backend', 'opensource'],
      description: 'Built a production-ready hiring transparency platform that generates explainable candidate evaluation reports while protecting confidential assessment content.',
      tech: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker', 'Tailwind CSS'],
      githubUrl: 'https://github.com/dyumna11/clear-hire',
      mockup: (
        <div className="absolute inset-0 bg-gradient-to-br from-teal-950/40 via-emerald-950/20 to-black/60 flex flex-col justify-between p-5 font-mono text-[9px] text-zinc-400">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-zinc-500 font-bold text-[8px] uppercase tracking-wider">Recruiter Dashboard</span>
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2 py-2">
            <div>
              <div className="flex justify-between mb-1">
                <span>Access Layer Roles</span>
                <span className="text-accent font-semibold">PostgreSQL RBAC</span>
              </div>
              <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-accent h-full w-full" />
              </div>
            </div>
            <div className="bg-white/5 border border-white/5 p-2 rounded-lg text-[8px] leading-relaxed text-zinc-400">
              <span className="text-primary font-bold">SQL Schemas:</span> Recruiter metadata relation bound to candidate explainability tokens.
            </div>
          </div>
          <div className="flex items-center justify-between text-[8px] text-zinc-500 border-t border-white/5 pt-2">
            <span>Server: FastAPI REST</span>
            <span>Container: Dockerized</span>
          </div>
        </div>
      ),
      flowNodes: ['React (Client)', 'FastAPI (Gateway)', 'REST APIs', 'PostgreSQL (RBAC DB)'],
      metrics: [
        { label: 'Architecture', value: 'Production Ready' },
        { label: 'Interface Layer', value: 'REST APIs' },
        { label: 'Deployment', value: 'Dockerized' },
        { label: 'Security Schema', value: 'Authentication' },
      ],
      caseStudy: {
        problem: 'Recruitment pipelines suffer from opaque screening logs, lack candidate evaluation explainability, and risk leaking proprietary assessment questions to applicants during review.',
        solution: 'Developed an end-to-end transparent scoring mechanism using FastAPI and React. Implemented role-based credentials ensuring candidates view explanation indices while keeping backend matrices hidden.',
        challenges: 'Designing a modular backend authentication hierarchy and building database schemas that maintain absolute audit capability on candidates metadata without performance overhead.',
        contributions: [
          'Designed modular API authentication middleware separating Recruiter and Candidate layers.',
          'Engineered highly optimized relational PostgreSQL database schemas with indexing keys.',
          'Configured multi-container Docker environments to bundle backend, database, and client services.'
        ]
      }
    },
    {
      id: 'myntra-resell',
      title: 'Myntra Resell — AI-Powered Circular Fashion Marketplace',
      categories: ['fullstack', 'ml'],
      description: 'Designed an AI-powered circular fashion marketplace that streamlines resale through image-based product cataloging, intelligent pricing, and personalized product discovery.',
      tech: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Python', 'Computer Vision', 'Machine Learning'],
      githubUrl: 'https://github.com/sameeksha-87/myntra-resell',
      mockup: (
        <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-950/40 via-purple-950/20 to-black/60 flex flex-col justify-between p-5 font-mono text-[9px] text-zinc-400">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-zinc-500 font-bold text-[8px] uppercase tracking-wider">
              AI Resell Marketplace
            </span>
            <span className="text-accent text-[8px] font-semibold">
              AI CATALOG ACTIVE
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-2 py-2">
            <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white text-[10px] font-bold">
                  Snap-to-Catalog
                </span>
                <span className="text-accent text-[8px]">
                  PROCESSING
                </span>
              </div>

              <div className="space-y-1 text-[8px]">
                <div className="flex justify-between">
                  <span>Product Detection</span>
                  <span className="text-accent">✓</span>
                </div>
                <div className="flex justify-between">
                  <span>Attribute Extraction</span>
                  <span className="text-accent">✓</span>
                </div>
                <div className="flex justify-between">
                  <span>Price Recommendation</span>
                  <span className="text-accent">✓</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between bg-white/3 border border-white/5 p-2 rounded-lg">
              <div>
                <span className="text-zinc-300 text-[9px]">
                  Recommended Resale Price
                </span>
                <p className="text-white text-[11px] font-bold mt-0.5">
                  ₹1,299
                </p>
              </div>

              <span className="text-accent text-[8px] bg-accent/10 border border-accent/20 px-1.5 py-0.5 rounded uppercase font-semibold">
                AI Suggested
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center text-[8px] text-zinc-500 border-t border-white/5 pt-2">
            <span>Recommendation Engine: ACTIVE</span>
            <span>Marketplace: ONLINE</span>
          </div>
        </div>
      ),
      flowNodes: [
        'React (Client)',
        'Express (Server)',
        'MongoDB (Product DB)',
        'Computer Vision',
        'Pricing Engine',
        'Recommendation Engine'
      ],
      metrics: [
        { label: 'Product Intelligence', value: 'AI Cataloging' },
        { label: 'Pricing System', value: 'Dynamic Pricing' },
        { label: 'Discovery Engine', value: 'Personalized Recommendations' },
        { label: 'Marketplace', value: 'Circular Fashion' },
      ],
      caseStudy: {
        problem: 'Reselling pre-owned clothing often requires sellers to manually create product listings, enter product attributes, determine appropriate pricing, and find relevant buyers, creating friction throughout the resale journey.',
        solution: 'Designed an AI-powered resale marketplace that uses image-based product recognition and attribute extraction to simplify listing creation, combines product condition and market signals for intelligent pricing, and provides personalized product discovery for buyers.',
        challenges: 'Designing an end-to-end marketplace workflow that connects image processing, product catalog generation, pricing intelligence, recommendation logic, and buyer-seller interactions while maintaining a simple and intuitive user experience.',
        contributions: [
          'Designed an AI Snap-to-Catalog workflow for extracting clothing attributes from uploaded product images and generating structured marketplace listings.',
          'Developed an intelligent pricing workflow considering product attributes, condition, brand, demand, and comparable listings to recommend resale prices.',
          'Designed personalized recommendation flows based on user preferences, browsing behavior, product categories, and marketplace activity.',
          'Architected buyer and seller marketplace workflows including product discovery, listing management, wishlist interactions, and resale operations.'
        ]
      }
    },
    {
      id: 'resume-analyzer',
      title: 'AI Resume Analyzer',
      categories: ['fullstack', 'ml', 'opensource'],
      description: 'Built an intelligent resume analysis platform capable of semantic resume-job matching, ATS scoring, and AI-powered resume improvement suggestions.',
      tech: ['React', 'FastAPI', 'Gemini API', 'Sentence Transformers', 'Python'],
      githubUrl: 'https://github.com/dyumna11/resume-analyzer',
      mockup: (
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/40 via-purple-950/20 to-black/60 flex flex-col justify-between p-5 font-mono text-[9px] text-zinc-400">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-zinc-500 font-bold text-[8px] uppercase tracking-wider">ATS Score Matcher</span>
            <span className="text-accent text-[8px] font-semibold">Gemini API</span>
          </div>
          <div className="flex-1 flex items-center justify-center py-4">
            <div className="text-center relative">
              <div className="w-16 h-16 rounded-full border-2 border-primary/20 flex items-center justify-center mx-auto mb-2 relative">
                <span className="text-white text-xs font-bold">87% Similarity</span>
              </div>
              <span className="text-[8px] uppercase tracking-wider text-zinc-500 font-medium">ATS Match Score</span>
            </div>
          </div>
          <div className="space-y-1 text-[8px] border-t border-white/5 pt-2 text-zinc-500">
            <div className="flex justify-between">
              <span>Embedding Vector Latency:</span>
              <span className="text-zinc-300">120ms</span>
            </div>
          </div>
        </div>
      ),
      flowNodes: ['React (Client)', 'FastAPI REST', 'Sentence Transformers', 'Gemini API (Extraction)'],
      metrics: [
        { label: 'Parser Processing', value: 'File Upload Pipeline' },
        { label: 'Execution', value: 'Async Processing' },
        { label: 'Model Backend', value: 'Sentence Transformers' },
        { label: 'Evaluation Engine', value: 'ATS Matching' },
      ],
      caseStudy: {
        problem: 'Classic ATS systems rely on exact keyword matches, leading to screening dropouts for highly qualified candidates who use synonyms or custom phrasing.',
        solution: 'Built an intelligent resume evaluation platform using local Sentence Transformers to construct vector representations and compare resume embeddings against job descriptions semantically.',
        challenges: 'Creating a highly concurrent file upload pipeline capable of async PDF parsing and formatting unstructured outputs into structured JSON via LLM prompts.',
        contributions: [
          'Developed an async processing queue in FastAPI for parsing incoming resume files.',
          'Built semantic matching vector matrices using local sentence transformers models.',
          'Integrated Gemini API prompts for structured ATS scoring and custom interview prep guides.'
        ]
      }
    },
    {
      id: 'parkwise-ai',
      title: 'ParkWise AI — Intelligent Parking & Traffic Analytics',
      categories: ['ml', 'backend'],
      description: 'Built an AI-driven parking intelligence system that analyzes large-scale violation data to identify congestion hotspots, forecast enforcement demand, and model traffic spillover across connected junctions.',
      tech: ['Python', 'Pandas', 'LightGBM', 'HDBSCAN', 'NetworkX', 'NumPy', 'Scikit-learn'],
      githubUrl: 'https://github.com/dyumna11/parkwise-ai',
      mockup: (
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-950/40 via-blue-950/20 to-black/60 flex flex-col justify-between p-5 font-mono text-[9px] text-zinc-400">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-zinc-500 font-bold text-[8px] uppercase tracking-wider">
              Parking Intelligence
            </span>
            <span className="text-accent text-[8px] font-semibold">
              ANALYTICS ACTIVE
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-2 py-2">

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                <span className="text-zinc-500 text-[7px] uppercase">
                  Records
                </span>
                <div className="text-white text-sm font-bold mt-1">
                  25K+
                </div>
              </div>

              <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                <span className="text-zinc-500 text-[7px] uppercase">
                  Hotspots
                </span>
                <div className="text-accent text-sm font-bold mt-1">
                  77
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-zinc-300 text-[9px] font-semibold">
                  Congestion Forecast
                </span>
                <span className="text-cyan-400 text-[8px]">
                  LightGBM
                </span>
              </div>

              <div className="flex items-end gap-1 h-10">
                <div className="bg-cyan-500/30 w-2 h-3 rounded-sm" />
                <div className="bg-cyan-500/40 w-2 h-5 rounded-sm" />
                <div className="bg-cyan-500/50 w-2 h-4 rounded-sm" />
                <div className="bg-cyan-500/60 w-2 h-7 rounded-sm" />
                <div className="bg-cyan-500/70 w-2 h-6 rounded-sm" />
                <div className="bg-cyan-500/80 w-2 h-9 rounded-sm" />
                <div className="bg-accent w-2 h-8 rounded-sm" />
              </div>
            </div>

            <div className="flex items-center justify-between text-[7px] text-zinc-500">
              <span>HDBSCAN Clusters</span>
              <span className="text-zinc-300">77 detected</span>
            </div>

          </div>

          <div className="flex justify-between items-center text-[8px] text-zinc-500 border-t border-white/5 pt-2">
            <span>Graph: NetworkX</span>
            <span>Forecast: LightGBM</span>
          </div>
        </div>
      ),
      flowNodes: [
        'Traffic Data',
        'Feature Engineering',
        'HDBSCAN Clustering',
        'LightGBM Forecasting',
        'PCII Analysis',
        'NetworkX Spillover Graph'
      ],
      metrics: [
        { label: 'Dataset', value: '25K+ Records' },
        { label: 'Hotspot Detection', value: '77 Clusters' },
        { label: 'Forecasting Model', value: 'LightGBM' },
        { label: 'Spatial Analysis', value: 'NetworkX Graph' },
      ],
      caseStudy: {
        problem: 'Parking violations and congestion are often analyzed independently, making it difficult to identify recurring hotspots, forecast enforcement demand, and understand how congestion propagates between connected junctions.',
        solution: 'Built an end-to-end parking intelligence pipeline that combines geospatial clustering, congestion scoring, machine learning forecasting, trend analysis, and graph-based spillover modeling to identify high-impact parking and traffic hotspots.',
        challenges: 'Transforming raw parking violation records into meaningful spatial and temporal signals while combining clustering, forecasting, statistical trend analysis, and graph-based relationships into a unified analytics pipeline.',
        contributions: [
          'Processed and analyzed 25K+ parking violation records and engineered temporal, vehicle, and congestion-related features for downstream analytics.',
          'Applied HDBSCAN clustering to identify spatially dense parking violation hotspots, producing 77 meaningful clusters.',
          'Developed a Parking Congestion Impact Index (PCII) combining violation volume, rush-hour activity, vehicle characteristics, and growth trends to rank high-impact locations.',
          'Built a LightGBM forecasting pipeline to predict parking hotspot activity and support proactive enforcement planning.',
          'Applied Mann-Kendall trend analysis to identify statistically meaningful hotspot growth patterns over time.',
          'Constructed a NetworkX-based spillover graph to model relationships between connected junctions and analyze potential congestion propagation.'
        ]
      }
    },
    {
      id: 'medical-reminder',
      title: 'Medical Reminder System',
      categories: ['fullstack', 'backend'],
      description: 'Engineered a production-ready full-stack MERN application exposing REST APIs for medication scheduling, reminder tracking, and notification management.',
      tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Resend', 'Node-Cron'],
      githubUrl: 'https://github.com/dyumna11/medical-reminder',
      mockup: (
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 via-purple-950/20 to-black/60 flex flex-col justify-between p-5 font-mono text-[9px] text-zinc-400">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-zinc-500 font-bold text-[8px] uppercase tracking-wider">MERN scheduler</span>
            <span className="text-accent text-[8px] animate-pulse">ACTIVE CRON</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2 py-2">
            <div className="bg-white/3 border border-white/5 p-2 rounded-lg flex items-center justify-between">
              <div>
                <span className="text-white text-[10px] font-bold">Dosage Trigger</span>
                <p className="text-[8px] text-zinc-500">Alerts sent via Resend API</p>
              </div>
              <span className="text-accent text-[8px] bg-accent/10 border border-accent/20 px-1.5 py-0.5 rounded uppercase font-semibold">
                JWT Secured
              </span>
            </div>
            <div className="flex justify-between items-center text-[7px] text-zinc-500">
              <span>Next Scan: 60s Interval</span>
              <span>Mailer status: OK</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-[8px] text-zinc-500 border-t border-white/5 pt-2">
            <span>Server: Express / Node.js</span>
            <span>Database: MongoDB</span>
          </div>
        </div>
      ),
      flowNodes: ['React (Client)', 'Express (Server)', 'MongoDB (DB)', 'Node-Cron', 'Resend Mailer'],
      metrics: [
        { label: 'Stack Architecture', value: 'MERN Stack' },
        { label: 'Security Layer', value: 'Authentication' },
        { label: 'Mailing Relay', value: 'Email reminders' },
        { label: 'Job Automation', value: 'Cron jobs' },
      ],
      caseStudy: {
        problem: 'Patient medication adherence drops significantly without active scheduling alerts, especially for complex medication routines with different daily timings.',
        solution: 'Engineered a production-ready MERN application exposing REST APIs for medication scheduling, reminder tracking, and notification management, secured via JWT and bcrypt-based authentication.',
        challenges: 'Automated real-time email alerts using Node-Cron and Resend, scanning database schedules and processing reminder events every minute without causing event-loop blockage.',
        contributions: [
          'Exposed robust REST APIs for CRUD operations on patient medication routines.',
          'Built cron scheduling tasks to check active schedules at minute-by-minute intervals.',
          'Integrated role-based authentication, protected routes, and persistent sessions using JWT.'
        ]
      }
    },
    {
      id: 'synclogue',
      title: 'Synclogue — Productivity Tracking Engine',
      categories: ['fullstack', 'backend', 'ml'],
      description: 'Built an AI-assisted productivity tracking platform that analyzes GitHub activity, repository contributions, and collaboration metrics to generate productivity scores, performance insights, and engineering analytics.',
      tech: ['React', 'Node.js', 'GitHub API', 'JavaScript', 'Machine Learning'],
      githubUrl: 'https://github.com/dyumna11/SyncLogue',
      mockup: (
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950/40 via-indigo-950/20 to-black/60 flex flex-col justify-between p-5 font-mono text-[9px] text-zinc-400">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-zinc-500 font-bold text-[8px] uppercase tracking-wider">
              Productivity Analytics
            </span>
            <span className="text-accent text-[8px] font-semibold">
              LIVE TELEMETRY
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-center gap-2 py-2">

            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                <span className="text-zinc-500 text-[7px] uppercase">
                  Activity
                </span>
                <div className="text-white text-sm font-bold mt-1">
                  LIVE
                </div>
              </div>

              <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
                <span className="text-zinc-500 text-[7px] uppercase">
                  Metrics
                </span>
                <div className="text-accent text-sm font-bold mt-1">
                  10+
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/5 p-2 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-zinc-300 text-[9px] font-semibold">
                  Productivity Score
                </span>
                <span className="text-primary text-[8px]">
                  ML ENGINE
                </span>
              </div>

              <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
                <div className="bg-primary h-full w-[82%] rounded-full" />
              </div>

              <div className="flex justify-between mt-1 text-[7px] text-zinc-500">
                <span>Contribution</span>
                <span>Collaboration</span>
                <span>Activity</span>
              </div>
            </div>

            <div className="bg-white/3 border border-white/5 p-2 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-zinc-500">
                  GitHub Events
                </span>
                <span className="text-accent">
                  ● Connected
                </span>
              </div>

              <div className="text-[8px] text-zinc-400 mt-1">
                Commits · PRs · Repositories · Collaboration
              </div>
            </div>

          </div>

          <div className="flex justify-between items-center text-[8px] text-zinc-500 border-t border-white/5 pt-2">
            <span>Backend: Node.js</span>
            <span>Source: GitHub API</span>
          </div>
        </div>
      ),
      flowNodes: [
        'React (Dashboard)',
        'Node.js (Backend)',
        'GitHub API',
        'Telemetry Engine',
        'Productivity Scoring',
        'Analytics & Insights'
      ],
      metrics: [
        { label: 'Data Source', value: 'GitHub API' },
        { label: 'Analytics', value: '10+ Activity Metrics' },
        { label: 'Processing', value: 'Real-Time Telemetry' },
        { label: 'Intelligence', value: 'Productivity Scoring' },
      ],
      caseStudy: {
        problem: 'Traditional developer productivity tracking often relies on simplistic metrics such as commit counts, which fail to capture the broader picture of repository activity, collaboration, workload, and engineering contributions.',
        solution: 'Built an AI-assisted productivity tracking engine that collects GitHub activity through the GitHub API, processes repository and collaboration telemetry, extracts meaningful engineering signals, and generates productivity scores, dashboards, and automated performance insights.',
        challenges: 'Designing a reliable telemetry pipeline that transforms raw GitHub activity into meaningful productivity signals while combining multiple repository, commit, and collaboration metrics into a unified analytics model.',
        contributions: [
          'Integrated the GitHub API to collect repository, commit, and developer activity data for productivity analysis.',
          'Processed 10+ repository, commit, and collaboration metrics to create a broader representation of engineering activity.',
          'Designed a telemetry and feature-extraction pipeline for transforming raw developer activity into structured productivity signals.',
          'Implemented productivity scoring logic to aggregate engineering activity into interpretable performance indicators.',
          'Built analytics dashboards for visualizing productivity trends, contribution patterns, and automated engineering insights.',
          'Integrated ML-assisted analysis to generate higher-level insights from developer activity and contribution patterns.'
        ]
      }
    },
    {
      id: 'traffic-forecasting',
      title: 'Traffic Demand Forecasting for Smart Signal Systems',
      categories: ['backend', 'ml'],
      description: 'Designed an end-to-end traffic forecasting pipeline capable of predicting traffic demand for intelligent traffic signal optimization using gradient boosting techniques.',
      tech: ['Python', 'CatBoost', 'Pandas', 'NumPy', 'Scikit-learn'],
      githubUrl: 'https://github.com/dyumna11/traffic-forecasting',
      mockup: (
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-purple-950/20 to-black/60 flex flex-col justify-between p-5 font-mono text-[9px] text-zinc-400">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-zinc-500 font-bold text-[8px] uppercase tracking-wider">Gradient Boost Pipeline</span>
            <span className="text-accent text-[8px]">R²: 0.95</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-1.5 py-2">
            <div className="flex items-end gap-1.5 h-16 border-b border-zinc-700 px-2 pb-1">
              <div className="w-full bg-white/5 border border-white/10 h-[25%]" />
              <div className="w-full bg-[#6D5EF8]/60 h-[95%] relative">
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-[6px] text-primary">0.95 R²</span>
              </div>
              <div className="w-full bg-white/5 border border-white/10 h-[50%]" />
              <div className="w-full bg-white/5 border border-white/10 h-[30%]" />
            </div>
            <div className="flex justify-between text-[7px] text-zinc-500">
              <span>Geohash Grid 4</span>
              <span>Grid 8</span>
              <span>Grid 12</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-[8px] text-zinc-500 border-t border-white/5 pt-2">
            <span>Model: CatBoost Regressor</span>
            <span>Feature count: 15+</span>
          </div>
        </div>
      ),
      flowNodes: ['Raw Traffic Data', 'Geohash & Cyclical Encoding', 'CatBoost Regressor', 'Prediction API'],
      metrics: [
        { label: 'Model Evaluation', value: '0.95 R² Score' },
        { label: 'Data Engineering', value: '15+ Features Engineered' },
        { label: 'Time Encoding', value: 'Sine/Cosine Cyclical' },
        { label: 'Spatial Mapping', value: 'Hierarchical Geohash' },
      ],
      caseStudy: {
        problem: 'Intelligent traffic signals require real-time forecasts to dynamically adjust light intervals, but spatial-temporal data features are complex, noisy, and highly non-linear.',
        solution: 'Designed a complete data preprocessing and forecasting pipeline. Cyclical sine/cosine transforms encode hours/days, and hierarchical geohashes map geographic road points for a CatBoost model.',
        challenges: 'Managing spatial-temporal relationships without overfitting, and keeping predictions fast enough for active signal integrations.',
        contributions: [
          'Engineered 15+ geospatial, road-network, and temporal parameters from raw municipal logs.',
          'Built hierarchical geohash grids to represent grid-level road intersections.',
          'Developed a modular pipeline for preprocessing, cross-validation, and high-frequency model inference.'
        ]
      }
    },
    {
      id: 'drone-navigation',
      title: 'Autonomous Drone Waypoint Logging & Navigation',
      categories: ['backend', 'robotics'],
      description: 'Developed an autonomous waypoint logging and navigation system capable of recording GPS coordinates during manual flight and replaying them autonomously using DroneKit and MAVLink.',
      tech: ['Python', 'DroneKit', 'MAVLink', 'GPS', 'Mission Planner'],
      githubUrl: 'https://github.com/dyumna11/autonomous-drone',
      mockup: (
        <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 via-purple-950/20 to-black/60 flex flex-col justify-between p-5 font-mono text-[9px] text-zinc-400">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="text-zinc-500 font-bold text-[8px] uppercase tracking-wider">MAVLINK TELEMETRY DECK</span>
            <span className="text-accent text-[8px] animate-pulse">CONNECTED</span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-1.5 py-1 text-[8px]">
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span>GPS Satellites: 12</span>
              <span>HDOP: 0.85m</span>
            </div>
            <div className="flex justify-between border-b border-white/5 pb-1">
              <span>Yaw: 142.4 deg</span>
              <span>Pitch: 2.1 deg</span>
            </div>
            <div className="flex justify-between">
              <span>Waypoint Status:</span>
              <span className="text-accent">LOGGED (WP_04)</span>
            </div>
          </div>
          <div className="flex justify-between items-center text-[8px] text-zinc-500 border-t border-white/5 pt-2">
            <span>Protocol: MAVLink v2</span>
            <span>Interface: DroneKit Python</span>
          </div>
        </div>
      ),
      flowNodes: ['RC Controller', 'Waypoint Logger (RC Event)', 'DroneKit API Wrapper', 'MAVLink Protocol', 'Autopilot Control'],
      metrics: [
        { label: 'Protocol Connection', value: 'MAVLink Protocol' },
        { label: 'Mission State', value: 'Autonomous Navigation' },
        { label: 'Sensor Processing', value: 'GPS Telemetry' },
        { label: 'Autopilot Control', value: 'DroneKit Interface' },
      ],
      caseStudy: {
        problem: 'Autonomous survey flight paths require complex manual coordinate programming in ground stations, which is slow and unfeasible for real-time tactical waypoint recording.',
        solution: 'Developed a Python-based telemetry logging module that records exact spatial waypoints on-the-fly via RC radio switch events, then commands autopilot navigation replay.',
        challenges: 'Handling real-time telemetry fluctuations, filtering out GPS coordinate noise, and ensuring safety fail-safes trigger on loss of communication.',
        contributions: [
          'Implemented RC switch event triggers to log high-accuracy GPS coordinates.',
          'Built MAVLink command loops to send pitch, roll, and coordinate waypoints directly to the vehicle.',
          'Designed automated fail-safes including connection status monitoring and RTL (Return to Launch) procedures.'
        ]
      }
    }
  ];

  const filteredProjects = activeFilter === 'all'
    ? projects
    : projects.filter(p => p.categories.includes(activeFilter));

  const toggleExpand = (id: string) => {
    if (expandedProjectId === id) {
      setExpandedProjectId(null);
    } else {
      setExpandedProjectId(id);
    }
  };

  return (
    <section id="projects" className="py-24 relative overflow-hidden bg-black/10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-xs font-semibold text-primary uppercase tracking-widest mb-3"
            >
              Projects
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl md:text-4xl font-extrabold text-white tracking-tight"
            >
              Featured Engineering Case Studies
            </motion.h2>
          </div>

          {/* Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap items-center gap-2 px-2 py-1.5 rounded-xl border border-white/5 bg-white/5 w-fit"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setActiveFilter(f.id);
                  setExpandedProjectId(null);
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  activeFilter === f.id ? 'bg-primary text-white shadow-md' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {f.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects Grid */}
        <div className="space-y-12">
          {filteredProjects.map((project, idx) => {
            const isExpanded = expandedProjectId === project.id;
            return (
              <motion.div
                key={project.id}
                layout="position"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel rounded-2xl overflow-hidden group hover:border-[#6D5EF8]/30 card-glow transition-all duration-300 flex flex-col"
              >
                {/* Upper Content Box */}
                <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-white/5">
                  {/* Left Side: Mockup Frame */}
                  <div className="lg:col-span-5 relative aspect-video lg:aspect-auto min-h-[220px] bg-black/40 border-b lg:border-b-0 lg:border-r border-white/5 overflow-hidden">
                    {project.mockup}
                    <div className="absolute inset-0 bg-primary/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  </div>

                  {/* Right Side: Case Study Header Info */}
                  <div className="lg:col-span-7 p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      {/* Header Categories */}
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-500 px-2 py-0.5 rounded bg-white/5 border border-white/5">
                          {project.categories.filter(c => c !== 'opensource').map(c => c === 'ml' ? 'AI / Machine Learning' : c.toUpperCase()).join(' & ')}
                        </span>
                        {project.categories.includes('opensource') && (
                          <span className="flex items-center gap-1 text-[9px] font-mono text-accent font-bold">
                            <GitBranch className="h-3 w-3" /> OPEN SOURCE
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="text-xl md:text-2xl font-bold text-white tracking-tight group-hover:text-primary transition-colors mb-4">
                        {project.title}
                      </h3>

                      {/* Description */}
                      <p className="text-zinc-400 text-sm leading-relaxed mb-6 font-normal">
                        {project.description}
                      </p>
                    </div>

                    {/* Stats & Actions */}
                    <div className="space-y-6">
                      {/* Tech stack badges */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-[10px] font-semibold text-zinc-300 bg-white/5 border border-white/5"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* Stats capsule grids */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {project.metrics.map((metric, mIdx) => (
                          <div key={mIdx} className="bg-white/3 border border-white/5 p-2.5 rounded-lg text-center">
                            <div className="text-[10px] font-bold text-zinc-200 font-mono tracking-tight">
                              {metric.value}
                            </div>
                            <div className="text-[8px] uppercase tracking-wider text-zinc-500 font-bold mt-1">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Action buttons */}
                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/5 pt-4">
                        <div className="flex gap-2.5">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-semibold transition-all"
                          >
                            <Github className="h-4 w-4 text-zinc-400" />
                            <span>Repository</span>
                          </a>
                          {project.demoUrl && project.demoUrl !== '#' && (
                            <a
                              href={project.demoUrl}
                              className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-semibold transition-all"
                            >
                              <span>Launch Demo</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </div>

                        <button
                          onClick={() => toggleExpand(project.id)}
                          className="flex items-center gap-1 text-primary hover:text-white text-xs font-extrabold font-mono tracking-wide py-2 px-3 rounded-lg hover:bg-primary/10 transition-all cursor-pointer"
                        >
                          <span>{isExpanded ? 'Hide Case Study' : 'View Case Study'}</span>
                          <ChevronRight className={`h-3.5 w-3.5 transition-transform duration-300 ${isExpanded ? 'rotate-90' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* System Architecture Node Flow section */}
                <div className="px-6 md:px-8 py-4 bg-black/25 flex flex-col sm:flex-row sm:items-center gap-3 border-b border-white/5">
                  <div className="text-[9px] font-bold uppercase tracking-wider text-zinc-500 sm:w-28 flex-shrink-0">
                    System Architecture:
                  </div>
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[9px]">
                    {project.flowNodes.map((node, nodeIdx) => (
                      <React.Fragment key={nodeIdx}>
                        {nodeIdx > 0 && <ArrowRight className="h-3.5 w-3.5 text-zinc-600 flex-shrink-0" />}
                        <span className="px-2 py-1 rounded bg-[#09090B] border border-white/5 text-zinc-300 font-medium">
                          {node}
                        </span>
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Animated Drawer Expansion */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: 'easeInOut' }}
                      className="overflow-hidden bg-[#0A0A0D]/70"
                    >
                      <div className="p-6 md:p-8 space-y-6 border-t border-white/5">
                        {/* Problems & Solutions grids */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-white/3 border border-white/5 p-5 rounded-xl relative">
                            <div className="flex items-center gap-2.5 mb-3 text-red-400/90 font-bold text-xs uppercase tracking-wider">
                              <AlertCircle className="h-4.5 w-4.5" />
                              <span>Problem Statement</span>
                            </div>
                            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                              {project.caseStudy.problem}
                            </p>
                          </div>
                          <div className="bg-white/3 border border-white/5 p-5 rounded-xl relative">
                            <div className="flex items-center gap-2.5 mb-3 text-accent font-bold text-xs uppercase tracking-wider">
                              <CheckCircle2 className="h-4.5 w-4.5" />
                              <span>Solution</span>
                            </div>
                            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                              {project.caseStudy.solution}
                            </p>
                          </div>
                        </div>

                        {/* Challenges & Contributions */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="bg-white/3 border border-white/5 p-5 rounded-xl">
                            <div className="flex items-center gap-2.5 mb-3 text-yellow-500 font-bold text-xs uppercase tracking-wider">
                              <Lock className="h-4.5 w-4.5" />
                              <span>Engineering Challenges & Decisions</span>
                            </div>
                            <p className="text-xs text-zinc-400 leading-relaxed font-normal">
                              {project.caseStudy.challenges}
                            </p>
                          </div>
                          <div className="bg-white/3 border border-white/5 p-5 rounded-xl">
                            <div className="flex items-center gap-2.5 mb-3 text-primary font-bold text-xs uppercase tracking-wider">
                              <Cpu className="h-4.5 w-4.5" />
                              <span>Engineering Contributions</span>
                            </div>
                            <ul className="space-y-2 text-xs text-zinc-400 font-normal">
                              {project.caseStudy.contributions.map((contribution, cIdx) => (
                                <li key={cIdx} className="flex items-start gap-2">
                                  <span className="text-primary font-bold mt-0.5">•</span>
                                  <span>{contribution}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

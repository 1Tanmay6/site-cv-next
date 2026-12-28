import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { HiChevronLeft, HiChevronRight, HiXMark } from "react-icons/hi2";
import { RiGithubLine } from "react-icons/ri";

const featuredWork = [
  {
    id: "ace",
    groupId: "genpact-data-scientist",
    meta: "Genpact · Research → Production · ICLR 2026",
    title: "Agentic Context Engineering (ACE)",
    outcome: "~80% lower adaptation cost · live in 2 production environments",
    description:
      "Self-improving agent context engine that learns from feedback without retraining, now live in two production environments.",
    tags: ["Agentic AI", "ICLR 2026", "Production"],
  },
  {
    id: "reconciliation",
    groupId: "genpact-data-scientist",
    meta: "Genpact · Global equipment manufacturer",
    title: "3-Way Invoice, PO & Ledger Reconciliation",
    outcome: "~90% of reconciliations automated · top ~10% anomalies surfaced",
    description:
      "Finance reconciliation across statements, invoices, and POs; surfaces only true anomalies for human review.",
    tags: ["Finance", "HITL", "Document AI"],
  },
  {
    id: "forecasting",
    groupId: "genpact-data-scientist",
    meta: "Genpact · Global CPG client",
    title: "Demand Forecasting Agent",
    outcome: "~40% lower planner workload",
    description:
      "Supply-chain demand planning with multimodal RAG and per-SKU model selection.",
    tags: ["Supply Chain", "RAG", "Multi-agent"],
  },
];

const projectDetails = {
  "Agentic Context Engineering (ACE)":
    "Built a self-improving context engine that lets agents learn from human feedback without retraining. Validated across 4 use cases and deployed in 2 production environments.",
  "LLM Invoice–PO Matching":
    "Fine-tuned an LLM on Azure ML to match invoices with purchase orders, improving accuracy on real-world vendor data.",
  "Demand Forecasting Agent":
    "Multimodal RAG and multi-agent workflows enrich baseline forecasts with market intelligence and auto-select the best statistical model per SKU.",
  "Inventory Configuration":
    "Hybrid rule-based and agentic replenishment using lead time, demand variability, safety stock, and EOQ/RLQ, with HITL exceptions for auditability.",
  "3-Way Invoice, PO & Ledger Reconciliation":
    "Reconciliation platform that matches bank statements, invoices, and POs, isolating true anomalies into a targeted human-review queue.",
  "Supply Chain E2E Control Room":
    "Agentic command center centralizing logistics, inventory, revenue, and product performance, with conversational analytics and cross-team dispatch.",
  "Autonomous Shipment Tracking":
    "Real-time disruption model processing weather, news, and vessel-damage alerts to recommend re-routing, holding, or modality switches before SLAs slip.",
  "Field Dispatch Agent":
    "Multi-agent technician allocation balancing roster updates, workload, SLA, cost, and task priority in production.",
  "SCCR 2.0 — Risk Mitigation Agent":
    "Second-generation control room that classifies market events into strategic, external, and tactical risks, then forecasts their KPI impact.",
  "Data Marketplace":
    "Enterprise synthetic data product combining CTGAN, CopulaGAN, and LLM pipelines to remove data-availability bottlenecks for client POCs.",
  "Auto Insurance Form Parser":
    "Hybrid OCR + VLM extraction pipeline with LLM-driven root-cause diagnostics and a human correction loop.",
  "Synthetic Data Generation Research":
    "Benchmarked autoencoders against transformers for tabular and time-series synthesis, with fidelity and differential-privacy checks.",
  "Education Content Creator":
    "Multi-agent curriculum platform that researches topics and generates PPTX, Excel, Word, and PDF teaching kits plus aligned assessments.",
  "Tax Auditing Software":
    "Shipped a production prompt-engineering patch for a live tax-document pipeline, handling dense financial layouts and variable OCR formats.",
  "Document Extractor":
    "Parallelized microservices pipeline for extraction, key-value mapping, and JSON conversion, cutting processing from 8 minutes to 1 minute.",
  "Data Retrieval Pipeline":
    "Hierarchical parent-child RAG pipeline over PDFs, Word, images, tables, and text, preserving full context for generation.",
  "Tabular Data Conversation (SQL Agent)":
    "Graph-driven multi-pass SQL agent on Llama 2 that self-corrects and handles complex multi-table queries with natural-language input.",
  "Hybrid Recommendation System":
    "CNN-enhanced Neural Collaborative Filtering combined with TF-IDF content filtering, tuned through an 11-point ablation study to solve cold-start and sparsity.",
  "Multi-Generator SRGAN (MG-SRGAN)":
    "Two-phase multi-generator GAN that stabilizes training on constrained hardware while preserving perceptual quality.",
  "Automated HR Support Platform":
    "Hybrid ATS + LLM screening engine with structured scoring, transparent reasoning, and a configurable top-K threshold.",
  "VLM-Based Security Monitoring":
    "ESP32-CAM paired with a Vision-Language Model, triggering inference only on presence detection to cut unnecessary compute and passive alerts.",
  "Personal Finance Agent":
    "Privacy-first local finance assistant built with Ollama, LangGraph, SQLite, Streamlit, and pandas — imports and categorizes transactions, summarizes spending, detects leaks, tracks an emergency fund goal, and answers natural-language questions with narrow tools.",
  "Automated Preprocessing Toolkit":
    "Modular Python toolkit for numerical, categorical, and NLP preprocessing with missing-value handling, scaling, encoding, text cleaning, vectorization, and automated exploratory visualizations.",
  "Stock Market Forecasting":
    "Time-series modeling notebooks exploring ARIMA, linear regression, RNN, LSTM, and ANN approaches for stock market prediction.",
};

const experienceGroups = [
  {
    id: "genpact-data-scientist",
    eyebrow: "Full-time · Jun 2025 – Present · Bangalore",
    title: "Genpact — Data Scientist",
    summary: "9 projects · ACE, LLM matching, forecasting, and control rooms",
    metric: "ACE · ~80% lower adaptation cost",
    projects: [
      {
        title: "Agentic Context Engineering (ACE)",
        meta: "Genpact · Research → Production",
        impact: "~80% lower adaptation cost · live in 2 environments",
        description:
          "Self-improving agent context engine that learns from feedback without retraining.",
        tags: ["Agentic AI", "Context Engineering", "ICLR 2026"],
      },
      {
        title: "LLM Invoice–PO Matching",
        meta: "Genpact · Finance",
        impact: "~40% higher accuracy on noisy vendor data",
        description:
          "Fine-tuned LLM for invoice-to-PO matching on noisy vendor data.",
        tags: ["LLM Fine-tuning", "Azure ML"],
      },
      {
        title: "Demand Forecasting Agent",
        meta: "Genpact · Supply Chain",
        impact: "~40% lower planner workload",
        description: "Multimodal RAG and multi-agent model selection per SKU.",
        tags: ["RAG", "Multi-agent", "Forecasting"],
      },
      {
        title: "Inventory Configuration",
        meta: "Genpact · Supply Chain",
        impact: "~80% of planning decisions automated",
        description:
          "Rule-based + agentic replenishment with HITL exceptions.",
        tags: ["Supply Chain", "Optimization", "HITL"],
      },
      {
        title: "3-Way Invoice, PO & Ledger Reconciliation",
        meta: "Genpact · Finance",
        impact: "~90% automated · ~90% less manual review",
        description:
          "Matches statements, invoices, and POs; surfaces true anomalies.",
        tags: ["Reconciliation", "Document AI", "HITL"],
      },
      {
        title: "Supply Chain E2E Control Room",
        meta: "Genpact · Supply Chain",
        impact: "Unified cross-domain KPIs and task routing",
        description:
          "Agentic command center for logistics, inventory, and revenue KPIs.",
        tags: ["Multi-agent", "Analytics", "Command Center"],
      },
      {
        title: "Autonomous Shipment Tracking",
        meta: "Genpact · Logistics",
        impact: "~85% accuracy · ~12s decision latency",
        description:
          "Real-time disruption alerts with re-routing recommendations.",
        tags: ["Logistics", "Decision Support", "Real-time"],
      },
      {
        title: "Field Dispatch Agent",
        meta: "Genpact · Supply Chain",
        impact: "Under 10s per work order · ~90% decision accuracy",
        description:
          "Multi-agent technician allocation under 10s per work order.",
        tags: ["Multi-agent", "Scheduling", "In Progress"],
        status: "In progress",
      },
      {
        title: "SCCR 2.0 — Risk Mitigation Agent",
        meta: "Genpact · Supply Chain",
        impact: "Event-driven risk visibility and risk-adjusted forecasts",
        description:
          "Classifies market events and produces risk-adjusted forecasts.",
        tags: ["Risk", "Forecasting", "In Progress"],
        status: "In progress",
      },
    ],
  },
  {
    id: "genpact-internship",
    eyebrow: "Internship · Jan 2025 – Jun 2025 · Bangalore",
    title: "Genpact — Data Science Intern",
    summary: "3 projects · synthetic data, document AI, and Data Marketplace",
    metric: "Data Marketplace · ~40% faster POCs",
    projects: [
      {
        title: "Data Marketplace",
        meta: "Genpact · Synthetic Data Product",
        impact: "~40% faster POCs · still in production",
        description:
          "CTGAN, CopulaGAN, and LLM synthetic data for faster client POCs.",
        tags: ["CTGAN", "Synthetic Data", "LLM"],
      },
      {
        title: "Auto Insurance Form Parser",
        meta: "Genpact · Insurance",
        impact: "~30% higher field accuracy · ~60% less manual effort",
        description: "OCR + VLM extraction with a human correction loop.",
        tags: ["OCR", "VLM", "Document AI"],
      },
      {
        title: "Synthetic Data Generation Research",
        meta: "Genpact · Research",
        impact: "Privacy-safe synthetic data with zero PII leakage",
        description:
          "Autoencoders vs. transformers for privacy-safe synthesis.",
        tags: ["Synthetic Data", "Differential Privacy", "Benchmarking"],
      },
    ],
  },
  {
    id: "vanquisher-internship",
    eyebrow: "Internship · Jun 2024 – Nov 2024 · Remote",
    title: "Vanquisher Software Services — Data Science Intern",
    summary: "4 projects · curriculum generation, tax auditing, and document AI",
    metric: "Education Content · ~80% less prep time",
    projects: [
      {
        title: "Education Content Creator",
        meta: "Vanquisher · National education client",
        impact: "~80% less educator prep time",
        description: "Multi-agent curriculum and assessment generation.",
        tags: ["Multi-agent", "EdTech", "Document Generation"],
      },
      {
        title: "Tax Auditing Software",
        meta: "Vanquisher · Big-4 client",
        impact: "~30% higher extraction accuracy",
        description:
          "Prompt-engineering patch for live tax-document extraction.",
        tags: ["Prompt Engineering", "Document AI", "Guardrails"],
      },
      {
        title: "Document Extractor",
        meta: "Vanquisher · Internal Platform",
        impact: "~87.5% faster document processing",
        description:
          "Parallelized extraction, key-value mapping, and JSON output.",
        tags: ["Microservices", "Async", "Document AI"],
      },
      {
        title: "Data Retrieval Pipeline",
        meta: "Vanquisher · Internal Platform",
        impact: "~50% faster vector search · fewer hallucinations",
        description:
          "Parent-child RAG over PDFs, images, tables, and text.",
        tags: ["RAG", "Vector Search", "Multimodal"],
      },
    ],
  },
  {
    id: "personal-projects",
    eyebrow: "Personal · Open Source & Research",
    title: "Personal Projects & Research",
    summary:
      "8 projects · finance agent, SQL agent, recommenders, GANs, HR, VLM, toolkit, and forecasting",
    metric: "SQL Agent · ~60% higher accuracy",
    href: "https://github.com/1Tanmay6",
    hrefLabel: "Explore more on GitHub",
    projects: [
      {
        title: "Tabular Data Conversation (SQL Agent)",
        meta: "Open Source · GenAI",
        impact: "~60% higher SQL accuracy",
        description: "Graph-driven multi-pass SQL generation on Llama 2.",
        tags: ["Llama 2", "SQL Agent", "Graph Orchestration"],
        repoUrl: "https://github.com/1Tanmay6/sql-langchain",
      },
      {
        title: "Hybrid Recommendation System",
        meta: "Research · Recommenders",
        impact: "22% lower RMSE on MovieLens 1M",
        description: "CNN-NCF + TF-IDF content filtering for cold-start.",
        tags: ["NCF", "TF-IDF", "PyTorch"],
        repoUrl:
          "https://github.com/1Tanmay6/hybrid-recommendation-system",
      },
      {
        title: "Multi-Generator SRGAN (MG-SRGAN)",
        meta: "Research · Generative Models",
        impact: "+26.3% PSNR · ~30% faster training",
        description:
          "Two-phase, multi-generator GAN for stable super-resolution.",
        tags: ["GAN", "Super-Resolution", "PyTorch"],
        repoUrl: "https://github.com/1Tanmay6/Multi-Generator-SRGAN",
      },
      {
        title: "Automated HR Support Platform",
        meta: "Open Source · GenAI",
        impact: "Top-K shortlists from high-volume applicant pools",
        description: "ATS rules + LLM scoring with top-K shortlisting.",
        tags: ["ATS", "LLM Evaluation", "Hiring"],
        repoUrl: "https://github.com/1Tanmay6/peoplegpt-100x",
      },
      {
        title: "VLM-Based Security Monitoring",
        meta: "Open Source · Edge AI",
        impact: "Context-aware alerts every 10s",
        description:
          "ESP32-CAM + VLM alerts triggered by presence detection.",
        tags: ["VLM", "ESP32", "Edge AI"],
        repoUrl:
          "https://github.com/1Tanmay6/espcam-firebase-storage-image-fetcher-next",
        relatedRepo: {
          label: "ESP32-CAM uploader",
          href: "https://github.com/1Tanmay6/espcam-multiple-images-upload-firebase",
        },
      },
      {
        title: "Personal Finance Agent",
        meta: "Open Source · Local AI",
        impact: "Runs fully local · Ollama + LangGraph",
        description:
          "Privacy-first finance assistant with local agents for insights, alerts, and natural-language queries.",
        tags: ["Ollama", "LangGraph", "Local AI"],
        status: "In progress",
        repoUrl:
          "https://github.com/1Tanmay6/personal-finance-copilot",
      },
      {
        title: "Automated Preprocessing Toolkit",
        meta: "Open Source · Data Toolkit",
        impact: "Automated EDA · numerical, categorical & NLP prep",
        description:
          "Modular Python toolkit for automated preprocessing and exploratory visualizations.",
        tags: ["Python", "EDA", "NLP", "Toolkit"],
        repoUrl:
          "https://github.com/1Tanmay6/Automated-preprocessing-toolkit",
        visual: "generative",
      },
      {
        title: "Stock Market Forecasting",
        meta: "Open Source · Time-Series ML",
        impact: "ARIMA, regression, RNN, LSTM & ANN experiments",
        description:
          "Notebook-based experiments comparing statistical, linear, and deep learning models.",
        tags: ["Time Series", "LSTM", "ARIMA", "Python"],
        repoUrl:
          "https://github.com/1Tanmay6/stock-market-prediction",
      },
    ],
  },
];

const visualPalette = {
  agent: { color: "#4DE4DD", glow: "rgba(77, 228, 221, 0.16)" },
  document: { color: "#60A5FA", glow: "rgba(96, 165, 250, 0.16)" },
  forecast: { color: "#FBBF24", glow: "rgba(251, 191, 36, 0.14)" },
  generative: { color: "#F472B6", glow: "rgba(244, 114, 182, 0.15)" },
  query: { color: "#38BDF8", glow: "rgba(56, 189, 248, 0.15)" },
  retrieval: { color: "#818CF8", glow: "rgba(129, 140, 248, 0.16)" },
  recommend: { color: "#FB7185", glow: "rgba(251, 113, 133, 0.15)" },
  ranking: { color: "#F59E0B", glow: "rgba(245, 158, 11, 0.14)" },
  vision: { color: "#34D399", glow: "rgba(52, 211, 153, 0.14)" },
  route: { color: "#2DD4BF", glow: "rgba(45, 212, 191, 0.15)" },
  content: { color: "#C084FC", glow: "rgba(192, 132, 252, 0.15)" },
};

const getVisualKind = (project) => {
  const searchable = `${project.title} ${project.tags.join(" ")}`.toLowerCase();

  if (/security|vlm|edge ai|esp32/.test(searchable)) return "vision";
  if (/shipment|logistics|dispatch|tracking/.test(searchable)) return "route";
  if (/invoice.*matching|matching.*invoice/.test(searchable)) return "recommend";
  if (/reconcil|invoice|tax|parser|extractor|document|ocr/.test(searchable)) {
    return "document";
  }
  if (/forecast|demand|risk|inventory|replenishment/.test(searchable)) {
    return "forecast";
  }
  if (/marketplace|synthetic|gan|super-resolution/.test(searchable)) {
    return "generative";
  }
  if (/recommend|ncf|collaborative/.test(searchable)) return "recommend";
  if (/sql|tabular/.test(searchable)) return "query";
  if (/retrieval|rag|vector/.test(searchable)) return "retrieval";
  if (/hr|ats|hiring|screening/.test(searchable)) return "ranking";
  if (/education|curriculum|edtech/.test(searchable)) return "content";
  return "agent";
};

const featuredTitles = new Set(featuredWork.map((item) => item.title));

const allProjects = experienceGroups.flatMap((group) =>
  group.projects.map((project) => ({
    ...project,
    groupId: group.id,
    visual: project.visual || getVisualKind(project),
  })),
);

const orderedProjects = [
  ...allProjects.filter((project) => project.status),
  ...featuredWork
    .map((item) => allProjects.find((project) => project.title === item.title))
    .filter((project) => project && !project.status),
  ...allProjects.filter(
    (project) => !project.status && !featuredTitles.has(project.title),
  ),
];

const filters = [
  { id: "all", label: "All", test: () => true },
  {
    id: "genpact",
    label: "Genpact",
    test: (project) => project.groupId.startsWith("genpact"),
  },
  {
    id: "vanquisher",
    label: "Vanquisher",
    test: (project) => project.groupId === "vanquisher-internship",
  },
  {
    id: "personal",
    label: "Personal",
    test: (project) => project.groupId === "personal-projects",
  },
];

const filterContent = {
  all: {
    eyebrow: "Complete portfolio",
    title: "Production AI across finance, supply chain, and research",
    summary:
      "24 projects spanning Genpact, Vanquisher Software Services, and personal open-source work — production LLM systems, document AI, forecasting, synthetic data, and edge vision.",
    href: "https://github.com/1Tanmay6",
    linkLabel: "GitHub profile",
  },
  genpact: {
    eyebrow: "Genpact · Data Scientist & Data Science Intern",
    title: "Building production AI for finance and supply chain",
    summary:
      "12 projects across my full-time and internship work at Genpact — ACE (ICLR 2026), 3-way reconciliation, demand forecasting, supply-chain control rooms, document AI, and a synthetic data marketplace.",
  },
  vanquisher: {
    eyebrow: "Vanquisher Software Services · Data Science Intern",
    title: "Document AI and multi-agent systems from my internship",
    summary:
      "4 projects from my time at Vanquisher — multi-agent education content generation, tax-document auditing, a parallel document extraction pipeline, and multimodal RAG retrieval.",
  },
  personal: {
    eyebrow: "Personal · Open Source & Research",
    title: "Projects I genuinely like building for myself",
    summary:
      "8 personal builds I enjoy making — a local finance agent, SQL agent, hybrid recommender, SRGAN, HR screening platform, edge VLM monitor, preprocessing toolkit, and stock forecasting experiments.",
    href: "https://github.com/1Tanmay6",
    linkLabel: "More on GitHub",
  },
};

const dataCells = Array.from({ length: 40 }, (_, index) => {
  const row = Math.floor(index / 10);
  const col = index % 10;
  return {
    x: 25 + col * 17,
    y: 22 + row * 18,
    highlight: (row + col) % 4 === 0 || (row * 3 + col) % 7 === 0,
    delay: ((row + col) % 6) * 0.18,
  };
});

const AgentVisual = ({ color, animate }) => {
  const nodes = [
    { x: 28, y: 56, label: "INPUT", labelY: 82 },
    { x: 96, y: 56, label: "AGENT", labelY: 82 },
    { x: 166, y: 34, label: "TOOLS", labelY: 17 },
    { x: 166, y: 78, label: "OUTPUT", labelY: 101 },
  ];
  const edges = [
    "M40 56 H84",
    "M108 50 C 132 46, 140 38, 154 35",
    "M108 62 C 132 66, 140 74, 154 77",
  ];

  return (
    <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
      <motion.circle
        cx="96"
        cy="56"
        r="38"
        fill="none"
        stroke={color}
        strokeOpacity="0.14"
        strokeWidth="1"
        strokeDasharray="2 7"
        animate={animate ? { strokeDashoffset: [0, -36] } : undefined}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
      {edges.map((edge, index) => (
        <motion.path
          key={edge}
          d={edge}
          fill="none"
          stroke={color}
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeDasharray="3 5"
          animate={animate ? { strokeDashoffset: [0, -16] } : undefined}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "linear",
            delay: index * 0.2,
          }}
        />
      ))}
      {nodes.map((node, index) => (
        <g key={node.label}>
          <circle
            cx={node.x}
            cy={node.y}
            r="11"
            fill={color}
            fillOpacity="0.08"
            stroke={color}
            strokeOpacity="0.55"
          />
          {animate ? (
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="11"
              fill="none"
              stroke={color}
              strokeOpacity="0.35"
              animate={{ r: [11, 16], opacity: [0.6, 0] }}
              transition={{
                duration: 2.2,
                repeat: Infinity,
                delay: index * 0.35,
                ease: "easeOut",
              }}
            />
          ) : null}
          <circle cx={node.x} cy={node.y} r="3.5" fill={color} />
          <text
            x={node.x}
            y={node.labelY}
            textAnchor="middle"
            fill="#ffffff"
            fillOpacity="0.5"
            fontSize="6"
            letterSpacing="0.08em"
          >
            {node.label}
          </text>
        </g>
      ))}
    </svg>
  );
};

const DocumentVisual = ({ color, animate }) => {
  const checks = [32, 56, 80];
  const paths = [
    "M112 44 C 132 44, 140 32, 162 32",
    "M112 56 C 132 56, 140 56, 162 56",
    "M112 68 C 132 68, 140 80, 162 80",
  ];

  return (
    <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
      <rect
        x="22"
        y="16"
        width="88"
        height="80"
        rx="8"
        fill="#ffffff"
        fillOpacity="0.03"
        stroke="#ffffff"
        strokeOpacity="0.12"
      />
      <rect x="32" y="30" width="36" height="4" rx="2" fill={color} fillOpacity="0.6" />
      <rect x="32" y="44" width="64" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.16" />
      <rect x="32" y="56" width="52" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.16" />
      <rect x="32" y="68" width="60" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.16" />
      <rect x="32" y="80" width="40" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.16" />
      {animate ? (
        <motion.rect
          x="28"
          y="22"
          width="76"
          height="2"
          rx="1"
          fill={color}
          fillOpacity="0.8"
          animate={{ y: [22, 88, 22] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : (
        <rect x="28" y="22" width="76" height="2" rx="1" fill={color} fillOpacity="0.4" />
      )}
      {paths.map((path, index) => (
        <motion.path
          key={path}
          d={path}
          fill="none"
          stroke={color}
          strokeOpacity="0.4"
          strokeWidth="1"
          strokeDasharray="3 4"
          animate={animate ? { strokeDashoffset: [0, -14] } : undefined}
          transition={{
            duration: 1.3,
            repeat: Infinity,
            ease: "linear",
            delay: index * 0.18,
          }}
        />
      ))}
      {checks.map((y, index) => (
        <g key={y}>
          <circle
            cx="172"
            cy={y}
            r="10"
            fill={color}
            fillOpacity="0.1"
            stroke={color}
            strokeOpacity="0.55"
          />
          <motion.path
            d={`M167 ${y} l3.5 3.5 l6.5 -7`}
            fill="none"
            stroke={color}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={animate ? { opacity: [0.35, 1, 0.35] } : undefined}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              delay: index * 0.4,
            }}
          />
        </g>
      ))}
    </svg>
  );
};

const ForecastVisual = ({ color, animate }) => {
  const linePath =
    "M24 86 C 50 78, 62 80, 82 63 C 102 46, 116 68, 138 49 C 156 34, 174 38, 196 22";
  const areaPath = `${linePath} L196 100 L24 100 Z`;
  const bars = [24, 34, 28, 48, 40, 58, 70];

  return (
    <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
      <defs>
        <linearGradient id="forecast-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.24" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {[28, 52, 76, 100].map((y) => (
        <line
          key={y}
          x1="22"
          x2="198"
          y1={y}
          y2={y}
          stroke="#ffffff"
          strokeOpacity="0.07"
        />
      ))}
      {bars.map((height, index) => (
        <motion.rect
          key={height + index}
          x={32 + index * 26}
          y={100 - height}
          width="12"
          height={height}
          rx="3"
          fill={color}
          fillOpacity="0.12"
          style={{ transformBox: "fill-box", transformOrigin: "bottom" }}
          animate={animate ? { scaleY: [0.55, 1, 0.55] } : undefined}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: index * 0.18,
            ease: "easeInOut",
          }}
        />
      ))}
      <path d={areaPath} fill="url(#forecast-area)" />
      <motion.path
        d={linePath}
        fill="none"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        animate={animate ? { pathLength: [0, 1] } : undefined}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          repeatDelay: 0.4,
          ease: "easeInOut",
        }}
      />
      {animate ? (
        <>
          <motion.circle
            r="3"
            fill={color}
            animate={{
              cx: [24, 82, 138, 196, 24],
              cy: [86, 63, 49, 22, 86],
              opacity: [0, 1, 1, 1, 0],
            }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="138"
            cy="49"
            r="6"
            fill="none"
            stroke={color}
            strokeWidth="1"
            animate={{ r: [5, 11], opacity: [0.55, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
        </>
      ) : (
        <circle cx="196" cy="22" r="3" fill={color} />
      )}
    </svg>
  );
};

const DataVisual = ({ color, animate }) => (
  <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
    {dataCells.map((cell, index) =>
      cell.highlight ? (
        <motion.rect
          key={index}
          x={cell.x}
          y={cell.y}
          width="13"
          height="13"
          rx="3"
          fill={color}
          stroke={color}
          strokeOpacity="0.35"
          animate={animate ? { opacity: [0.18, 0.7, 0.18] } : undefined}
          transition={{
            duration: 2.4,
            repeat: Infinity,
            delay: cell.delay,
            ease: "easeInOut",
          }}
          opacity={animate ? undefined : 0.5}
        />
      ) : (
        <rect
          key={index}
          x={cell.x}
          y={cell.y}
          width="13"
          height="13"
          rx="3"
          fill="#ffffff"
          fillOpacity="0.06"
        />
      ),
    )}
  </svg>
);

const VisionVisual = ({ color, animate }) => (
  <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
    <path
      d="M24 36 V24 H36 M184 24 H196 V36 M196 76 V88 H184 M36 88 H24 V76"
      fill="none"
      stroke={color}
      strokeOpacity="0.35"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {animate ? (
      <motion.rect
        x="26"
        y="28"
        width="168"
        height="2"
        rx="1"
        fill={color}
        fillOpacity="0.75"
        animate={{ y: [28, 86, 28] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
      />
    ) : (
      <rect x="26" y="28" width="168" height="2" rx="1" fill={color} fillOpacity="0.35" />
    )}
    <motion.rect
      x="138"
      y="34"
      width="38"
      height="44"
      rx="6"
      fill={color}
      fillOpacity="0.06"
      stroke={color}
      strokeOpacity="0.7"
      strokeDasharray="3 3"
      animate={animate ? { opacity: [0.55, 1, 0.55] } : undefined}
      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
    />
    <circle cx="157" cy="50" r="5" fill={color} fillOpacity="0.55" />
    <path
      d="M146 73 C 148 62, 166 62, 168 73"
      fill="none"
      stroke={color}
      strokeOpacity="0.55"
      strokeWidth="2"
      strokeLinecap="round"
    />
    {animate ? (
      <motion.circle
        cx="157"
        cy="50"
        r="5"
        fill="none"
        stroke={color}
        animate={{ r: [5, 14], opacity: [0.5, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
      />
    ) : null}
  </svg>
);

const QueryVisual = ({ color, animate }) => (
  <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
    <rect
      x="24"
      y="14"
      width="172"
      height="84"
      rx="8"
      fill="#ffffff"
      fillOpacity="0.03"
      stroke="#ffffff"
      strokeOpacity="0.12"
    />
    <circle cx="35" cy="24" r="2" fill={color} fillOpacity="0.75" />
    <circle cx="43" cy="24" r="2" fill="#ffffff" fillOpacity="0.2" />
    <circle cx="51" cy="24" r="2" fill="#ffffff" fillOpacity="0.2" />
    <text
      x="34"
      y="43"
      fill={color}
      fillOpacity="0.85"
      fontSize="6.5"
      fontFamily="monospace"
    >
      SELECT * FROM work
    </text>
    <line
      x1="32"
      x2="188"
      y1="49"
      y2="49"
      stroke="#ffffff"
      strokeOpacity="0.08"
    />
    {[0, 1, 2, 3].map((row) => (
      <g key={row}>
        <line
          x1="32"
          x2="188"
          y1={60 + row * 10}
          y2={60 + row * 10}
          stroke="#ffffff"
          strokeOpacity="0.06"
        />
        <rect
          x="36"
          y={52 + row * 10}
          width={row % 2 === 0 ? 38 : 52}
          height="2.5"
          rx="1.25"
          fill="#ffffff"
          fillOpacity="0.16"
        />
        <rect
          x="96"
          y={52 + row * 10}
          width={row % 2 === 0 ? 28 : 18}
          height="2.5"
          rx="1.25"
          fill={color}
          fillOpacity="0.24"
        />
      </g>
    ))}
    {animate ? (
      <motion.rect
        x="30"
        y="49"
        width="160"
        height="11"
        rx="3"
        fill={color}
        fillOpacity="0.12"
        animate={{ y: [49, 79, 49] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    ) : (
      <rect
        x="30"
        y="49"
        width="160"
        height="11"
        rx="3"
        fill={color}
        fillOpacity="0.08"
      />
    )}
    {animate ? (
      <motion.circle
        cx="188"
        cy="28"
        r="3"
        fill={color}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      />
    ) : (
      <circle cx="188" cy="28" r="3" fill={color} fillOpacity="0.7" />
    )}
  </svg>
);

const RetrievalVisual = ({ color, animate }) => {
  const nodes = [
    { x: 160, y: 30 },
    { x: 184, y: 54 },
    { x: 158, y: 80 },
  ];
  const paths = [
    "M82 56 C 112 56, 122 30, 150 30",
    "M82 56 C 116 56, 130 54, 170 54",
    "M82 56 C 112 56, 122 80, 148 80",
  ];

  return (
    <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
      {[0, 1, 2].map((card) => (
        <rect
          key={card}
          x={26 + card * 6}
          y={42 - card * 6}
          width="44"
          height="52"
          rx="5"
          fill="#ffffff"
          fillOpacity={0.025 + card * 0.012}
          stroke="#ffffff"
          strokeOpacity="0.12"
        />
      ))}
      <rect x="44" y="42" width="30" height="4" rx="2" fill={color} fillOpacity="0.6" />
      <rect x="48" y="52" width="22" height="2.5" rx="1.25" fill="#ffffff" fillOpacity="0.18" />
      <rect x="48" y="60" width="26" height="2.5" rx="1.25" fill="#ffffff" fillOpacity="0.18" />
      <rect x="48" y="68" width="18" height="2.5" rx="1.25" fill="#ffffff" fillOpacity="0.18" />
      {paths.map((path, index) => (
        <motion.path
          key={path}
          d={path}
          fill="none"
          stroke={color}
          strokeOpacity="0.38"
          strokeWidth="1"
          strokeDasharray="3 4"
          animate={animate ? { strokeDashoffset: [0, -14] } : undefined}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: "linear",
            delay: index * 0.2,
          }}
        />
      ))}
      {nodes.map((node, index) => (
        <g key={node.x + node.y}>
          <circle
            cx={node.x}
            cy={node.y}
            r="7"
            fill={color}
            fillOpacity={index === 1 ? 0.2 : 0.08}
            stroke={color}
            strokeOpacity="0.55"
          />
          <circle cx={node.x} cy={node.y} r="2.4" fill={color} />
          {index === 1 && animate ? (
            <motion.circle
              cx={node.x}
              cy={node.y}
              r="7"
              fill="none"
              stroke={color}
              animate={{ r: [7, 13], opacity: [0.55, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
            />
          ) : null}
        </g>
      ))}
    </svg>
  );
};

const RecommendVisual = ({ color, animate }) => {
  const cards = [
    { x: 18, y: 22, rotate: -3 },
    { x: 152, y: 16, rotate: 3 },
    { x: 148, y: 70, rotate: -2 },
  ];

  return (
    <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
      {cards.map((card, index) => (
        <g key={card.x + card.y}>
          <path
            d={`M110 56 C 94 56, ${card.x < 100 ? 88 : 120} ${card.y + 12}, ${card.x < 100 ? 70 : 150} ${card.y + 12}`}
            fill="none"
            stroke={color}
            strokeOpacity="0.3"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <motion.g
            animate={
              animate
                ? { y: [0, index % 2 === 0 ? -4 : 4, 0] }
                : undefined
            }
            transition={{
              duration: 2.8,
              repeat: Infinity,
              delay: index * 0.3,
              ease: "easeInOut",
            }}
          >
            <rect
              x={card.x}
              y={card.y}
              width="50"
              height="26"
              rx="6"
              fill="#ffffff"
              fillOpacity="0.04"
              stroke={color}
              strokeOpacity="0.35"
            />
            <circle cx={card.x + 10} cy={card.y + 10} r="3" fill={color} fillOpacity="0.55" />
            <rect
              x={card.x + 17}
              y={card.y + 8}
              width="24"
              height="2.5"
              rx="1.25"
              fill="#ffffff"
              fillOpacity="0.2"
            />
            <rect
              x={card.x + 10}
              y={card.y + 17}
              width="30"
              height="2.5"
              rx="1.25"
              fill={color}
              fillOpacity="0.24"
            />
          </motion.g>
        </g>
      ))}
      <circle
        cx="110"
        cy="56"
        r="17"
        fill={color}
        fillOpacity="0.1"
        stroke={color}
        strokeOpacity="0.55"
      />
      <circle cx="110" cy="51" r="4" fill={color} fillOpacity="0.65" />
      <path
        d="M101 66 C 103 58, 117 58, 119 66"
        fill="none"
        stroke={color}
        strokeOpacity="0.65"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {animate ? (
        <motion.circle
          cx="110"
          cy="56"
          r="17"
          fill="none"
          stroke={color}
          animate={{ r: [17, 23], opacity: [0.4, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeOut" }}
        />
      ) : null}
    </svg>
  );
};

const RankingVisual = ({ color, animate }) => {
  const rows = [
    { y: 18, width: 24 },
    { y: 40, width: 52 },
    { y: 62, width: 38 },
    { y: 84, width: 30 },
  ];

  return (
    <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
      {rows.map((row, index) => (
        <g key={row.y}>
          <rect
            x="24"
            y={row.y}
            width="172"
            height="16"
            rx="4"
            fill={index === 1 ? color : "#ffffff"}
            fillOpacity={index === 1 ? 0.1 : 0.03}
            stroke={index === 1 ? color : "#ffffff"}
            strokeOpacity={index === 1 ? 0.35 : 0.1}
          />
          <circle cx="35" cy={row.y + 8} r="3" fill={color} fillOpacity={index === 1 ? 0.9 : 0.4} />
          <rect
            x="45"
            y={row.y + 6.5}
            width={index % 2 === 0 ? 38 : 48}
            height="3"
            rx="1.5"
            fill="#ffffff"
            fillOpacity="0.18"
          />
          <rect
            x="105"
            y={row.y + 5.5}
            width="62"
            height="5"
            rx="2.5"
            fill="#ffffff"
            fillOpacity="0.07"
          />
          <motion.rect
            x="105"
            y={row.y + 5.5}
            width={row.width * 1.15}
            height="5"
            rx="2.5"
            fill={color}
            fillOpacity={index === 1 ? 0.75 : 0.28}
            animate={
              animate && index === 1
                ? { opacity: [0.45, 0.9, 0.45] }
                : undefined
            }
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
          {index === 1 ? (
            <motion.path
              d={`M180 ${row.y + 8} l2.5 2.5 l5 -5`}
              fill="none"
              stroke={color}
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              animate={animate ? { opacity: [0.4, 1, 0.4] } : undefined}
              transition={{ duration: 1.8, repeat: Infinity }}
            />
          ) : null}
        </g>
      ))}
    </svg>
  );
};

const RouteVisual = ({ color, animate }) => (
  <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
    <path
      d="M22 88 C 58 78, 68 40, 108 44 S 168 76, 198 24"
      fill="none"
      stroke="#ffffff"
      strokeOpacity="0.07"
      strokeWidth="8"
      strokeLinecap="round"
    />
    <path
      d="M28 82 C 56 60, 64 90, 96 62 S 142 38, 186 30"
      fill="none"
      stroke={color}
      strokeOpacity="0.2"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <motion.path
      d="M28 82 C 56 60, 64 90, 96 62 S 142 38, 186 30"
      fill="none"
      stroke={color}
      strokeOpacity="0.8"
      strokeWidth="1.6"
      strokeDasharray="4 6"
      strokeLinecap="round"
      animate={animate ? { strokeDashoffset: [0, -20] } : undefined}
      transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
    />
    {animate ? (
      <motion.circle
        r="3.2"
        fill={color}
        animate={{
          cx: [28, 58, 84, 116, 150, 186],
          cy: [82, 68, 76, 58, 42, 30],
        }}
        transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
      />
    ) : (
      <circle cx="186" cy="30" r="3" fill={color} />
    )}
    <circle
      cx="186"
      cy="30"
      r="7"
      fill={color}
      fillOpacity="0.14"
      stroke={color}
      strokeOpacity="0.65"
    />
    <path
      d="M186 33 V40"
      stroke={color}
      strokeOpacity="0.55"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    {animate ? (
      <motion.circle
        cx="186"
        cy="30"
        r="7"
        fill="none"
        stroke={color}
        animate={{ r: [7, 14], opacity: [0.5, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
      />
    ) : null}
    <path
      d="M88 44 l6 -8 l6 8 l-6 8 z"
      fill={color}
      fillOpacity="0.12"
      stroke={color}
      strokeOpacity="0.5"
    />
  </svg>
);

const ContentVisual = ({ color, animate }) => (
  <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
    <motion.g
      animate={animate ? { y: [0, -2, 0] } : undefined}
      transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
    >
      <rect
        x="44"
        y="16"
        width="116"
        height="78"
        rx="8"
        fill="#ffffff"
        fillOpacity="0.03"
        stroke="#ffffff"
        strokeOpacity="0.12"
      />
      <rect x="54" y="27" width="34" height="4" rx="2" fill={color} fillOpacity="0.65" />
      <rect x="54" y="40" width="86" height="28" rx="5" fill="#ffffff" fillOpacity="0.04" />
      <circle cx="68" cy="54" r="7" fill={color} fillOpacity="0.18" stroke={color} strokeOpacity="0.4" />
      <path d="M68 50 V58 M64 54 H72" stroke={color} strokeOpacity="0.7" strokeWidth="1.2" />
      <rect x="82" y="46" width="44" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.2" />
      <rect x="82" y="55" width="34" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.14" />
      <rect x="54" y="76" width="74" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.12" />
      <rect x="54" y="84" width="52" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.1" />
    </motion.g>
    {[0, 1].map((card) => (
      <motion.g
        key={card}
        animate={
          animate
            ? { x: [0, 3, 0], opacity: [0.65, 1, 0.65] }
            : undefined
        }
        transition={{
          duration: 2.6,
          repeat: Infinity,
          delay: card * 0.5,
          ease: "easeInOut",
        }}
      >
        <rect
          x="170"
          y={28 + card * 34}
          width="28"
          height="24"
          rx="5"
          fill={color}
          fillOpacity="0.06"
          stroke={color}
          strokeOpacity="0.35"
        />
        <path
          d={`M177 ${40 + card * 34} l4 4 l7 -8`}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </motion.g>
    ))}
  </svg>
);

const SummaryIllustration = ({ filterId }) => {
  const animate = !useReducedMotion();
  const colors = {
    all: "#4DE4DD",
    genpact: "#60A5FA",
    vanquisher: "#FBBF24",
    personal: "#F472B6",
  };
  const color = colors[filterId];

  return (
    <svg viewBox="0 0 220 112" className="h-full w-full" aria-hidden="true">
      {filterId === "all" ? (
        <>
          {[38, 24].map((radius) => (
            <circle
              key={radius}
              cx="110"
              cy="56"
              r={radius}
              fill="none"
              stroke={color}
              strokeOpacity="0.16"
              strokeDasharray="3 6"
            />
          ))}
          {[
            [110, 18],
            [154, 40],
            [148, 78],
            [72, 78],
            [66, 40],
          ].map(([cx, cy], index) => (
            <g key={`${cx}-${cy}`}>
              <circle
                cx={cx}
                cy={cy}
                r="8"
                fill={color}
                fillOpacity="0.1"
                stroke={color}
                strokeOpacity="0.55"
              />
              {animate ? (
                <motion.circle
                  cx={cx}
                  cy={cy}
                  r="8"
                  fill="none"
                  stroke={color}
                  animate={{ r: [8, 15], opacity: [0.5, 0] }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: index * 0.28,
                    ease: "easeOut",
                  }}
                />
              ) : null}
            </g>
          ))}
          <circle cx="110" cy="56" r="10" fill={color} fillOpacity="0.2" stroke={color} />
        </>
      ) : null}
      {filterId === "genpact" ? (
        <>
          <path
            d="M24 90 H196"
            stroke={color}
            strokeOpacity="0.25"
            strokeLinecap="round"
          />
          {[
            { x: 42, y: 50, w: 32, h: 40 },
            { x: 82, y: 34, w: 38, h: 56 },
            { x: 128, y: 58, w: 28, h: 32 },
          ].map((building, index) => (
            <g key={building.x}>
              <rect
                x={building.x}
                y={building.y}
                width={building.w}
                height={building.h}
                rx="4"
                fill="#ffffff"
                fillOpacity="0.04"
                stroke={color}
                strokeOpacity="0.4"
              />
              {[0, 1, 2].map((row) => (
                <motion.rect
                  key={row}
                  x={building.x + 8}
                  y={building.y + 10 + row * 10}
                  width={building.w - 16}
                  height="3"
                  rx="1.5"
                  fill={color}
                  animate={
                    animate
                      ? { opacity: [0.25, 0.8, 0.25] }
                      : undefined
                  }
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    delay: index * 0.25 + row * 0.2,
                  }}
                />
              ))}
            </g>
          ))}
          <motion.path
            d="M42 42 L96 24 L138 32 L184 14"
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={animate ? { pathLength: [0, 1] } : undefined}
            transition={{
              duration: 2.6,
              repeat: Infinity,
              repeatDelay: 0.4,
              ease: "easeInOut",
            }}
          />
          <circle cx="184" cy="14" r="4" fill={color} />
        </>
      ) : null}
      {filterId === "vanquisher" ? (
        <>
          {[0, 1, 2].map((card) => (
            <rect
              key={card}
              x={38 + card * 8}
              y={48 - card * 7}
              width="54"
              height="52"
              rx="6"
              fill="#ffffff"
              fillOpacity={0.025 + card * 0.012}
              stroke={color}
              strokeOpacity="0.35"
            />
          ))}
          <rect x="72" y="30" width="36" height="4" rx="2" fill={color} fillOpacity="0.65" />
          <rect x="78" y="42" width="26" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.2" />
          <rect x="78" y="51" width="30" height="3" rx="1.5" fill="#ffffff" fillOpacity="0.14" />
          {[32, 56, 80].map((y, index) => (
            <g key={y}>
              <motion.path
                d={`M132 56 C 142 56, 146 ${y}, 160 ${y}`}
                fill="none"
                stroke={color}
                strokeOpacity="0.35"
                strokeDasharray="3 4"
                animate={animate ? { strokeDashoffset: [0, -14] } : undefined}
                transition={{ duration: 1.4, repeat: Infinity, ease: "linear", delay: index * 0.2 }}
              />
              <circle cx="170" cy={y} r="8" fill={color} fillOpacity="0.1" stroke={color} strokeOpacity="0.5" />
              <motion.path
                d={`M166 ${y} l3 3 l5 -5`}
                fill="none"
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                animate={animate ? { opacity: [0.4, 1, 0.4] } : undefined}
                transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
              />
            </g>
          ))}
        </>
      ) : null}
      {filterId === "personal" ? (
        <>
          <rect
            x="32"
            y="24"
            width="132"
            height="74"
            rx="8"
            fill="#ffffff"
            fillOpacity="0.03"
            stroke={color}
            strokeOpacity="0.35"
          />
          <rect x="42" y="34" width="50" height="4" rx="2" fill={color} fillOpacity="0.6" />
          {[0, 1, 2].map((line) => (
            <motion.rect
              key={line}
              x={44 + line * 8}
              y={48 + line * 10}
              width={line === 0 ? 54 : line === 1 ? 36 : 46}
              height="3"
              rx="1.5"
              fill={color}
              fillOpacity="0.45"
              animate={
                animate
                  ? { opacity: [0.3, 0.9, 0.3] }
                  : undefined
              }
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: line * 0.35,
              }}
            />
          ))}
          <motion.path
            d="M176 18 L180 30 L192 34 L180 38 L176 50 L172 38 L160 34 L172 30 Z"
            fill={color}
            fillOpacity="0.18"
            stroke={color}
            strokeOpacity="0.65"
            animate={animate ? { rotate: [0, 12, 0], scale: [1, 1.08, 1] } : undefined}
            style={{ transformOrigin: "176px 34px" }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle cx="162" cy="72" r="5" fill={color} fillOpacity="0.2" stroke={color} strokeOpacity="0.4" />
          <circle cx="182" cy="74" r="3" fill={color} fillOpacity="0.45" />
        </>
      ) : null}
    </svg>
  );
};

const ProjectVisual = ({ kind, large = false }) => {
  const animate = !useReducedMotion();
  const palette = visualPalette[kind];

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 28% 24%, ${palette.glow}, transparent 58%), linear-gradient(135deg, rgba(255,255,255,0.04), rgba(4,14,29,0.72))`,
      }}
    >
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div
        className={`relative flex h-full w-full items-center justify-center ${
          large ? "p-6 sm:p-10" : "p-3"
        }`}
      >
        {kind === "agent" ? (
          <AgentVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "document" ? (
          <DocumentVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "forecast" ? (
          <ForecastVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "generative" ? (
          <DataVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "query" ? (
          <QueryVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "retrieval" ? (
          <RetrievalVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "recommend" ? (
          <RecommendVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "ranking" ? (
          <RankingVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "vision" ? (
          <VisionVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "route" ? (
          <RouteVisual color={palette.color} animate={animate} />
        ) : null}
        {kind === "content" ? (
          <ContentVisual color={palette.color} animate={animate} />
        ) : null}
      </div>
    </div>
  );
};

const RecentWork = () => {
  const [filterId, setFilterId] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);
  const [scrollState, setScrollState] = useState({
    canPrev: false,
    canNext: true,
    progress: 0,
  });
  const trackRef = useRef(null);
  const closeButtonRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const activeFilter = filters.find((filter) => filter.id === filterId) || filters[0];
  const visibleProjects = orderedProjects.filter(activeFilter.test);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    const left = track.scrollLeft;
    setScrollState({
      canPrev: left > 4,
      canNext: left < maxScroll - 4,
      progress:
        maxScroll > 0 ? Math.min(1, Math.max(0, left / maxScroll)) : 1,
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = 0;
    handleScroll();
    window.addEventListener("resize", handleScroll);
    return () => window.removeEventListener("resize", handleScroll);
  }, [filterId, handleScroll]);

  useEffect(() => {
    if (!selectedProject) return;
    const previousFocus = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    document.addEventListener("keydown", handleKeyDown);
    const frame = requestAnimationFrame(() => closeButtonRef.current?.focus());
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      cancelAnimationFrame(frame);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [selectedProject]);

  const scrollByCard = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("[data-project-card]");
    const step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth * 0.8;
    track.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const handleTrackKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollByCard(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollByCard(-1);
    }
  };

  const currentProject =
    visibleProjects.length > 1
      ? Math.round(scrollState.progress * (visibleProjects.length - 1)) + 1
      : 1;

  const modalPalette = selectedProject
    ? visualPalette[selectedProject.visual]
    : visualPalette.agent;

  return (
    <div className="flex flex-col gap-y-3">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter projects by experience"
          className="flex flex-wrap gap-2"
        >
          {filters.map((filter) => {
            const count = orderedProjects.filter(filter.test).length;
            const active = filter.id === filterId;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilterId(filter.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 sm:text-sm ${
                  active
                    ? "border-accent/50 bg-accent/15 text-accent"
                    : "border-white/10 bg-white/[0.02] text-white/60 hover:border-white/25 hover:text-white"
                }`}
              >
                {filter.label}
                <span className="text-[10px]">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-3 lg:justify-end">
          <span className="text-xs text-white/50">
            Click a project to explore
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous projects"
              onClick={() => scrollByCard(-1)}
              disabled={!scrollState.canPrev}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:bg-transparent disabled:hover:text-white/70"
            >
              <HiChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Next projects"
              onClick={() => scrollByCard(1)}
              disabled={!scrollState.canNext}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-300 hover:border-accent/60 hover:bg-accent/10 hover:text-accent disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-white/15 disabled:hover:bg-transparent disabled:hover:text-white/70"
            >
              <HiChevronRight aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <div className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-accent/10 blur-3xl" />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-4xl">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={filterId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                    {filterContent[filterId].eyebrow}
                  </span>
                  {filterContent[filterId].href ? (
                    <a
                      href={filterContent[filterId].href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-medium text-accent/80 transition-all duration-300 hover:gap-1.5 hover:text-accent"
                    >
                      <RiGithubLine aria-hidden="true" className="text-sm" />
                      {filterContent[filterId].linkLabel}
                      <BsArrowRight
                        aria-hidden="true"
                        className="text-[10px]"
                      />
                    </a>
                  ) : null}
                </div>
                <h3 className="mt-1.5 text-xl font-semibold leading-tight text-white sm:text-2xl">
                  {filterContent[filterId].title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65 sm:text-base">
                  {filterContent[filterId].summary}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="hidden h-20 w-40 shrink-0 sm:block lg:h-24 lg:w-48">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={filterId}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
                className="h-full w-full"
              >
                <SummaryIllustration filterId={filterId} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="relative">
        <ul
          ref={trackRef}
          tabIndex={0}
          aria-label="Project carousel"
          onScroll={handleScroll}
          onKeyDown={handleTrackKeyDown}
          className="-mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 pt-4 cursor-grab active:cursor-grabbing focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {visibleProjects.map((project, index) => (
            <motion.li
              key={project.title}
              data-project-card
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.35,
                delay: Math.min(index, 5) * 0.04,
                ease: "easeOut",
              }}
              className="w-[86%] shrink-0 snap-start sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] xl:w-[calc(25%-12px)]"
            >
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => setSelectedProject(project)}
                className="group relative flex h-full w-full flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/50 hover:bg-white/[0.05] hover:shadow-[0_24px_60px_-24px_rgba(77,228,221,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
              >
                <div className="relative h-[144px] overflow-hidden rounded-xl border border-white/5 bg-primary/60">
                  <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]">
                    <ProjectVisual kind={project.visual} />
                  </div>
                  {project.repoUrl ? (
                    <span
                      title="Public GitHub repository"
                      className="absolute left-3 top-3 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-primary/70 text-white/75 backdrop-blur-sm"
                    >
                      <RiGithubLine
                        aria-hidden="true"
                        className="text-sm text-accent"
                      />
                    </span>
                  ) : null}
                  {project.status ? (
                    <span className="absolute right-3 top-3 rounded-full border border-accent/30 bg-primary/70 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-accent backdrop-blur-sm">
                      {project.status}
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                  <span className="truncate text-[10px] uppercase tracking-[0.16em] text-accent/80">
                    {project.meta}
                  </span>
                  <h4 className="mt-2 line-clamp-2 text-base font-semibold leading-snug text-white xl:text-lg">
                    {project.title}
                  </h4>
                  <p className="mt-2 line-clamp-2 text-xs font-medium leading-relaxed text-white/60">
                    {project.impact}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2.5 pt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/70 transition-colors duration-300 group-hover:text-white">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-accent/40 bg-accent/10 text-accent transition-all duration-300 group-hover:bg-accent group-hover:text-primary">
                      <BsArrowRight
                        aria-hidden="true"
                        className="text-xs transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </span>
                    Click to view
                  </span>
                </div>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <div className="flex items-center gap-4">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-accent transition-all duration-300"
            style={{ width: `${Math.max(6, scrollState.progress * 100)}%` }}
          />
        </div>
        <span className="shrink-0 text-xs tabular-nums uppercase tracking-[0.18em] text-white/50">
          {String(currentProject).padStart(2, "0")} /{" "}
          {String(visibleProjects.length).padStart(2, "0")}
        </span>
      </div>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {selectedProject ? (
              <motion.div
                key="project-dialog"
                className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <div
                  aria-hidden="true"
                  onClick={() => setSelectedProject(null)}
                  className="absolute inset-0 bg-primary/80 backdrop-blur-md"
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="project-dialog-title"
                  initial={{ opacity: 0, scale: 0.95, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.97, y: 10 }}
                  transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
                  className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border bg-primary shadow-2xl shadow-black/60"
                  style={{ borderColor: `${modalPalette.color}55` }}
                >
                  <button
                    ref={closeButtonRef}
                    type="button"
                    aria-label="Close project details"
                    onClick={() => setSelectedProject(null)}
                    className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-primary/70 text-white/70 backdrop-blur-sm transition-all duration-300 hover:border-accent/60 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                  >
                    <HiXMark aria-hidden="true" className="text-lg" />
                  </button>
                  <div className="h-44 border-b border-white/10 sm:h-48">
                    <ProjectVisual kind={selectedProject.visual} large />
                  </div>
                  <div className="p-5 sm:p-7">
                    <div className="flex flex-wrap items-center gap-2 pr-10">
                      <span className="text-[10px] uppercase tracking-[0.18em] text-accent/80">
                        {selectedProject.meta}
                      </span>
                      {selectedProject.status ? (
                        <span className="rounded-full border border-accent/30 bg-accent/10 px-2 py-0.5 text-[9px] uppercase tracking-[0.14em] text-accent">
                          {selectedProject.status}
                        </span>
                      ) : null}
                    </div>
                    <h3
                      id="project-dialog-title"
                      className="mt-2 text-2xl font-semibold leading-tight text-white sm:text-3xl"
                    >
                      {selectedProject.title}
                    </h3>
                    <p className="mt-3 text-sm font-medium text-accent sm:text-base">
                      {selectedProject.impact}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-white/65">
                      {projectDetails[selectedProject.title] ||
                        selectedProject.description}
                    </p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag) => (
                        <li
                          key={tag}
                          className="rounded-full border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-white/60"
                        >
                          {tag}
                        </li>
                      ))}
                    </ul>
                    {selectedProject.repoUrl ? (
                      <div className="mt-5 flex flex-wrap items-center gap-2">
                        <a
                          href={selectedProject.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent transition-all duration-300 hover:gap-2.5 hover:border-accent/60 hover:bg-accent/15"
                        >
                          <RiGithubLine
                            aria-hidden="true"
                            className="text-sm"
                          />
                          View on GitHub
                          <BsArrowRight aria-hidden="true" className="text-xs" />
                        </a>
                        {selectedProject.relatedRepo ? (
                          <a
                            href={selectedProject.relatedRepo.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-2 text-[11px] font-medium text-white/70 transition-all duration-300 hover:border-accent/40 hover:text-accent"
                          >
                            <RiGithubLine
                              aria-hidden="true"
                              className="text-sm"
                            />
                            {selectedProject.relatedRepo.label}
                          </a>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </motion.div>
              </motion.div>
            ) : null}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
};

export default RecentWork;

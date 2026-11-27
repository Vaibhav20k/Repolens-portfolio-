// src/data/portfolioData.js
// Single source of truth for portfolio contents (Domain 2 grounding data).
// Can be updated directly by Vaibhav or replaced by automated scripts.

export const portfolioData = {
  name: "Vaibhav",
  fullName: "Vaibhav Kandpal",
  handle: "Vaibhav20k",
  siteUrl: "https://vaibhavos.indevs.in",
  title: "B.Tech CS Undergraduate | Machine Learning Engineer | AI Engineer",
  roles: ["Machine Learning Engineer", "AI Engineer", "Full-Stack AI Builder"],
  summary: "Vaibhav Kandpal is a machine learning engineer and B.Tech Computer Science undergraduate from New Delhi, India (ADGIPS, 2024–2028). He takes models from data to production across classical ML, deep learning and computer vision, graph neural networks and LLM agents, plus the MLOps around them. He is an AI Engineering Intern at Magppie and Sunrooof, built real-time fraud detection at 0.982 AUC-ROC with sub-50 ms p95 inference, and won first place at the Paytm Agent{A}thon and the Elastic × Google Cloud Hacknight.",
  heroLine: "B.Tech CSE at ADGIPS Delhi. AI Engineering Intern at Magppie and Sunrooof. 1st place at Paytm Agent{A}thon and Elastic × Google Cloud Hacknight, top 5 in India at NASA Space Apps.",
  education: [
    {
      degree: "B.Tech, Computer Science & Engineering",
      school: "Dr. Akhilesh Das Gupta Institute of Professional Studies (ADGIPS), Delhi",
      short: "ADGIPS Delhi",
      years: "2024 — 2028"
    },
    {
      degree: "Professional Certificate in Data Science and AI (6-month program, remote)",
      school: "IIT Roorkee",
      short: "IIT Roorkee",
      years: "Feb 2026 — Sep 2026"
    }
  ],
  institute: "Dr. Akhilesh Das Gupta Institute of Professional Studies, Delhi",
  batch: "2024–2028",
  github: "https://github.com/Vaibhav20k",
  tagline: "Building intelligent systems at the intersection of AI & Full Stack",

  about: {
    heading: "I build ML that ships, not ML that demos.",
    paragraph: "B.Tech CSE at ADGIPS, Delhi. I train the model, then build everything around it: fraud detection, voice agents, RAG over messy data. Right now I'm an AI Engineering Intern at Magppie and Sunrooof. I treat hackathons as a side quest, and I've won a few. Stack: PyTorch, FastAPI, XGBoost, plus whatever the problem needs."
  },

  // Four short groups ("Tools I use"). The first group is longer on purpose: the ML tools are the focus.
  skills: {
    dataScienceML: ["Python","Pandas","NumPy","scikit-learn","PyTorch","TensorFlow","PySpark","Jupyter","XGBoost","Transformers","Graph Neural Networks","Feature engineering","Model evaluation","Anomaly detection"],
    aiEngineering: ["Hugging Face","Anthropic and OpenAI APIs","FastAPI","OpenCV"],
    systemsWeb: ["C++","C","TypeScript","React","Next.js","Node.js"],
    dataInfra: ["PostgreSQL","MySQL","MongoDB","Redis","Docker","AWS","Linux","Git"]
  },
  skillLabels: {
    dataScienceML: "Data science and ML",
    aiEngineering: "AI engineering",
    systemsWeb: "Systems and web",
    dataInfra: "Data and infrastructure"
  },

  projects: [
    {
      id: "DualSentry",
      name: "DualSentry",
      image: "/projects/DualSentry.webp",
      thumb: "/projects/DualSentry-sm.webp",
      type: "Real-Time Financial Anomaly Detection",
      overview: "An enterprise-grade financial transaction anomaly detection platform leveraging event-driven streaming, behavioral feature pipelines, and low-latency ML inference.",
      description: "DualSentry is a production-oriented financial transaction fraud detection system with leakage-free stateful behavioral features, XGBoost inference, model lifecycle management, and real-time decisioning. The system leverages an event-driven architecture using Kafka, Redis caching, and FastAPI to score transaction streams with sub-50 ms p95 inference.",
      problemSolves: "Identifies sophisticated financial fraud and payment anomalies in real-time while minimizing false positives using hybrid rule and ML risk scoring.",
      architecture: "Distributed event-driven pipeline: Kafka message broker -> stateful behavioral feature engine -> XGBoost inference -> Redis cache -> PostgreSQL audit log -> FastAPI REST APIs & Prometheus monitoring.",
      techStack: {
        languages: ["Python", "Go", "SQL"],
        frameworks: ["FastAPI", "Uvicorn"],
        mlAi: ["XGBoost", "Scikit-Learn", "Behavioral Feature Engineering", "Statistical Baselines"],
        databases: ["PostgreSQL", "Redis"],
        tools: ["Apache Kafka", "Docker Compose", "Prometheus", "Grafana", "GitHub Actions"]
      },
      tech: ["Python", "Go", "FastAPI", "XGBoost", "PostgreSQL", "Redis", "Apache Kafka", "Docker"],
      github: "https://github.com/Vaibhav20k/DualSentry-model.git",
      highlights: [
        "Trained an XGBoost classifier on the IBM AML transactions dataset with 20+ leakage-free behavioral features, reaching 0.982 AUC-ROC and 0.899 F1 (91.4% precision, 88.6% recall) against a 0.764 F1 Isolation Forest baseline, with sub-50 ms p95 inference for real-time allow, review and block decisions.",
        "Built the MLOps layer: versioned model registry with zero-downtime hot-swapping, drift monitoring and an automated retraining pipeline, streaming events from gRPC through Kafka to PostgreSQL.",
        "Architected the event-driven backend on Apache Kafka to decouple transaction ingestion, inference, and alerts.",
        "Hybrid ML-based fraud detection with configurable risk thresholds and rule-based validation minimizing false positives."
      ]
    },
    {
      id: "jarvis",
      name: "JARVIS",
      image: "/projects/Jarvis.webp",
      thumb: "/projects/Jarvis-sm.webp",
      type: "Cross-Platform Multimodal AI Assistant",
      overview: "A cross-platform multimodal AI assistant providing real-time voice interaction, desktop automation, visual understanding, and persistent contextual memory.",
      description: "JARVIS is an intelligent desktop assistant integrating large language models, speech recognition, computer vision, web intelligence, and system telemetry across Windows, macOS, and Linux to execute natural language workflows and monitor hardware vitals through an adaptive HUD interface.",
      problemSolves: "Consolidates desktop automation, multi-step system workflows, research retrieval, and hardware telemetry into a unified voice-driven AI interface.",
      architecture: "Asynchronous Python engine orchestrating Gemini API multimodal reasoning, SpeechRecognition voice pipelines, OpenCV visual processing, PyAutoGUI automation, and SQLite contextual memory.",
      techStack: {
        languages: ["Python", "SQL"],
        frameworks: ["AsyncIO", "Playwright"],
        mlAi: ["Gemini API", "Computer Vision (OpenCV)", "SpeechRecognition", "Multimodal Perception"],
        databases: ["SQLite (Context Memory)"],
        tools: ["PyAutoGUI", "psutil (Telemetry)", "Docker"]
      },
      tech: ["Python", "Gemini API", "OpenCV", "SpeechRecognition", "Playwright", "SQLite", "AsyncIO"],
      github: "https://github.com/Vaibhav20k/Personalized-Jarvis-",
      highlights: [
        "Low-latency multimodal AI pipeline combining voice recognition, LLM reasoning, visual processing, and desktop automation.",
        "Cross-platform system control launching applications, executing shell commands, and controlling browsers via natural language.",
        "Persistent contextual memory retaining user preferences, projects, and conversation history across sessions.",
        "Real-time hardware telemetry engine tracking CPU, GPU, memory, and thermals with proactive voice alerts."
      ]
    },
    {
      id: "orbitair",
      name: "OrbitAir",
      image: "/projects/Orbitair.webp",
      thumb: "/projects/Orbitair-sm.webp",
      type: "Aviation Telemetry & Spatial Intelligence",
      overview: "An automated real-time aviation telemetry tracker analyzing flight routes, mapping density grids, and predicting airspace occupancy patterns.",
      description: "OrbitAir is an automated spatial telemetry platform developed for analyzing flight routes and density grids. The system schedules data ingestion scripts to pull transponder feeds, parses high-frequency JSON packets into an optimized PostgreSQL spatial database, and streams live route projections to a responsive React Mapbox dashboard.",
      problemSolves: "Parses and visualizes dense transponder flight feeds in real time, delivering high-performance spatial queries under 50ms.",
      architecture: "Python telemetry ingestion pipeline -> normalized spatial PostgreSQL store -> FastAPI REST services -> Mapbox GL vector map renderer.",
      techStack: {
        languages: ["Python", "TypeScript", "JavaScript", "SQL"],
        frameworks: ["FastAPI", "React", "Tailwind CSS"],
        mlAi: ["Spatial Route Prediction", "Density Grid Modeling"],
        databases: ["PostgreSQL (Spatial Indexing)"],
        tools: ["Mapbox GL", "Docker", "Vercel"]
      },
      tech: ["Python", "FastAPI", "React", "PostgreSQL", "Mapbox GL", "Tailwind CSS", "Docker"],
      github: "https://github.com/Vaibhav20k/OrbitAir",
      live: "https://orbitair-telemetry.vercel.app",
      highlights: [
        "NASA Space Apps Challenge 2025: Top 5 in India (823 teams).",
        "Python telemetry parser handling high-frequency JSON packets without dropping frames.",
        "Optimized PostgreSQL spatial indexing filters to query thousands of active flights under 50ms.",
        "Interactive Mapbox flight trail renderer computing live route projections on user interaction."
      ]
    },
    {
      id: "leomeo",
      name: "Leo-Meo",
      image: "/projects/leomeo.webp",
      thumb: "/projects/leomeo-sm.webp",
      type: "AI & Satellite Data Intelligence",
      overview: "An automated satellite data scraping, processing, and RAG intelligence platform designed to ingest earth observation datasets and extract context-aware insights.",
      description: "Leo-Meo automates the ingestion, normalization, and machine-learning analysis of large-scale satellite telemetry feeds (e.g., NASA data). It bridges raw geospatial data streams with context-aware Retrieval-Augmented Generation (RAG), allowing researchers to query spatial patterns and environmental observations in natural language.",
      problemSolves: "Eliminates manual satellite data scraping and fragmented processing pipelines through an end-to-end automated async ingestion and vector search architecture.",
      architecture: "Automated Selenium & BeautifulSoup scrapers feed an asynchronous FastAPI processing pipeline that extracts spatial features, generates vector embeddings, and serves RAG context lookups.",
      techStack: {
        languages: ["Python", "SQL"],
        frameworks: ["FastAPI", "Uvicorn"],
        mlAi: ["Scikit-Learn", "RAG Pipeline", "Pandas", "NumPy", "Vector Embeddings"],
        databases: ["SQLite", "Vector Store"],
        tools: ["Selenium", "BeautifulSoup4", "Requests", "Docker"]
      },
      tech: ["Python", "FastAPI", "RAG", "Scikit-Learn", "Selenium", "Pandas", "SQLite"],
      github: "https://github.com/Vaibhav20k/Leo-Meo",
      highlights: [
        "Automated scraping and pipeline ingestion of NASA and public satellite observation datasets.",
        "Built context-aware RAG pipeline for natural-language querying over processed spatial observations.",
        "High-performance FastAPI asynchronous backend with lightweight database persistence.",
        "Integrated ML-based spatial data transformation and numerical computing with Pandas & NumPy."
      ]
    },
    {
      id: "communityos",
      name: "CommunityOS",
      image: "/projects/Communeos.webp",
      thumb: "/projects/Communeos-sm.webp",
      type: "Adaptive Multi-Agent Community Platform",
      overview: "An AI-powered community operations platform deploying specialized agent swarms to personalize member onboarding, match mentors, and deliver real-time operational intelligence.",
      description: "CommunityOS transforms static community servers into adaptive, intelligent environments. By observing member interactions, code queries, and engagement signals, specialized AI agents dynamically tailor welcome roadmaps, match mentors using semantic embeddings, and alert community leaders to churn risks.",
      problemSolves: "Solves low member retention and generic onboarding in developer communities through automated, hyper-personalized AI workflows.",
      architecture: "Next.js 15 App Router frontend paired with a modular FastAPI backend orchestrating multi-agent LLM workflows and vector search matching.",
      techStack: {
        languages: ["Python", "TypeScript", "JavaScript"],
        frameworks: ["Next.js 15", "React", "FastAPI", "Tailwind CSS"],
        mlAi: ["Multi-Agent Swarms", "OpenAI API", "OpenRouter", "LangChain", "Vector Embeddings"],
        databases: ["SQLite", "PostgreSQL", "ChromaDB"],
        tools: ["Docker", "Node.js", "Uvicorn", "Vercel"]
      },
      tech: ["Next.js 15", "FastAPI", "Multi-Agent AI", "Python", "TypeScript", "Tailwind CSS", "LangChain"],
      github: "https://github.com/Vaibhav20k/CommuneOS",
      highlights: [
        "PAYTM AGENT{A}THON WINNER — Grabbed 1st place in Paytm office for autonomous community operations.",
        "Engineered multi-agent orchestration for dynamic welcome roadmaps and mentor-mentee pairing.",
        "Real-time operational dashboard with member engagement radar charts and churn risk telemetry.",
        "Context-aware resource discovery using semantic vector embeddings."
      ]
    },
    {
      id: "behaviour-iq",
      name: "BehaviourIQ",
      image: "/projects/BehaviouralIQ.webp",
      thumb: "/projects/BehaviouralIQ-sm.webp",
      type: "Local-First Graph AI Behavioral Intelligence",
      overview: "A local-first behavioral intelligence platform that constructs temporal behavior graphs from system audit logs and uses Graph Neural Networks and AI agents for explainable anomaly detection.",
      description: "BehaviourIQ is a local-first security platform that transforms Linux auth logs, macOS syslogs, Docker event streams, and CloudTrail into universal Entity-Event-Context-Time temporal behavior graphs. It runs Graph Neural Networks (PyTorch Geometric) and local LangGraph investigation agents to identify multi-hop lateral movement and behavioral drift without leaking sensitive logs to cloud vendors.",
      problemSolves: "Replaces noisy cloud SIEMs and privacy-compromising log uploads with 100% offline, explainable graph anomaly detection.",
      architecture: "Multi-source log ingestion into an offline SQLite graph store, processed by GNN topological encoders, multi-horizon statistical baselines, and LangGraph agents.",
      techStack: {
        languages: ["Python", "Rust", "SQL"],
        frameworks: ["PyTorch", "PyTorch Geometric", "FastAPI"],
        mlAi: ["Graph Neural Networks (GNNs)", "LangGraph", "FAISS", "NetworkX", "Scikit-Learn"],
        databases: ["SQLite (Local-First Engine)", "FAISS Vector Store"],
        tools: ["Docker", "Pydantic", "AsyncIO", "Pytest"]
      },
      tech: ["PyTorch Geometric", "GNNs", "LangGraph", "Python", "Rust", "FAISS", "SQLite", "FastAPI"],
      github: "https://github.com/Vaibhav20k/BehaviourIQ",
      highlights: [
        "100% local-first and offline-capable architecture preserving complete audit log privacy.",
        "Universal Behavior Graph transforming heterogeneous OS, container, and cloud audit logs.",
        "GNN topological embeddings detecting complex multi-hop lateral movement across entities.",
        "Multi-layer temporal statistical baselines across short, medium, and long-term activity windows."
      ]
    },
    {
      id: "race",
      name: "RACE",
      image: "/projects/RACE.webp",
      thumb: "/projects/RACE-sm.webp",
      type: "Autonomous Closed-Loop Revenue Recovery Engine",
      overview: "An intelligent, closed-loop revenue recovery decision engine that predicts payment failure recoverability, selects optimal intervention strategies via Expected Recovery Value, and enforces financial safety gates.",
      description: "RACE (Revenue Adaptive Control Engine) is an autonomous revenue recovery engine that detects failed payment transactions, diagnoses root causes from failure telemetry, evaluates competing interventions using Expected Recovery Value (ERV) models, enforces deterministic financial safety constraints, and verifies real payment settlement.",
      problemSolves: "Eliminates naive fixed-interval retry loops and aggressive dunning that spike gateway costs and customer churn, maximizing net incremental recovered revenue.",
      architecture: "Event-driven decision pipeline combining ML classification, ERV optimization, deterministic safety policy gates, and reinforcement feedback loops with full CI test validation.",
      techStack: {
        languages: ["Python", "SQL"],
        frameworks: ["FastAPI", "Pydantic v2", "Uvicorn"],
        mlAi: ["Scikit-Learn", "XGBoost", "Expected Recovery Value (ERV) Models", "Bandit Policies"],
        databases: ["PostgreSQL", "SQLite", "Redis"],
        tools: ["Docker", "GitHub Actions CI/CD", "Pytest (63/63 Passing Tests)", "Cloudflare"]
      },
      tech: ["Python", "FastAPI", "XGBoost", "ERV Optimization", "PostgreSQL", "Redis", "Docker", "Pytest"],
      github: "https://github.com/Vaibhav20k/RACE--Revenue-Adaptive-Control-Engine",
      highlights: [
        "Production-ready engine with 63/63 passing test suite across recovery decision tracks.",
        "Dynamic Expected Recovery Value (ERV) ranking balancing recovery probability against gateway costs.",
        "Deterministic financial safety gates enforcing velocity limits, cooldowns, and fee caps.",
        "Closed-loop feedback updating decision policies upon authoritative payment settlement."
      ]
    },
    {
      id: "rcai",
      name: "RCAI",
      image: "/projects/RCAI.webp",
      thumb: "/projects/RCAI-sm.webp",
      type: "Evidence-Driven Autonomous Root Cause Analysis",
      overview: "An autonomous AI system that investigates software incidents by evaluating competing hypotheses, gathering diagnostic evidence with cryptographic provenance, and executing bounded remediations.",
      description: "RCAI (Root Cause Analysis Intelligence) automates production incident investigation and SRE triage. It actively generates competing failure hypotheses from metric anomalies, executes targeted diagnostic tools to collect evidence, cryptographically signs evidence provenance, gates remediations with deterministic policies, and independently verifies live system recovery.",
      problemSolves: "Eliminates high MTTR (Mean Time to Resolution) and human guesswork during complex distributed systems outages.",
      architecture: "Modular autonomous investigation loop featuring hypothesis generation, information-gain evidence selection, cryptographic audit trails, policy gates, and verification probes.",
      techStack: {
        languages: ["Python", "TypeScript", "SQL"],
        frameworks: ["FastAPI", "Next.js / React", "Pydantic", "Uvicorn"],
        mlAi: ["Hypothesis Evaluation Engines", "Bayesian Confidence Scoring", "LLM Reasoning"],
        databases: ["PostgreSQL", "SQLite", "Redis"],
        tools: ["Docker", "Pytest (160 passing tests)", "OpenTelemetry", "Render", "Vercel", "Prometheus"]
      },
      tech: ["Python", "FastAPI", "Bayesian Inference", "Docker", "Next.js", "PostgreSQL", "Pytest"],
      github: "https://github.com/Vaibhav20k/RCAI",
      highlights: [
        "LLM agent that diagnoses microservice incidents by testing competing hypotheses and choosing diagnostic tools by expected information gain.",
        "Benchmarked LLM backends on a 47-scenario evaluation suite: the GPT-4o backend diagnosed 86.7% of core scenarios against 40.0% for a static-rules baseline.",
        "Every piece of evidence is tagged with SHA-256 provenance, so each diagnosis can be audited.",
        "5-tier tool-calling safety policy gating bounded remediation, validated by 160 passing tests."
      ]
    },
    {
      id: "roomform",
      name: "Roomform",
      // no cover image or public repository yet: both are optional everywhere they are used
      type: "Cross-Platform 3D Room Intelligence",
      overview: "A cross-platform room capture and 3D reconstruction app using Apple's RoomPlan and Google's ARCore, with native scanning, dimensioned floorplans and editable 3D models.",
      description: "Roomform captures rooms with native scanning on iOS and Android and turns the result into dimensioned floorplans and editable 3D models. Python post-processing pipelines handle LiDAR depth maps, wall detection, electrical fixture placement and ceiling geometry reconstruction, and rooms are stored behind authenticated REST APIs with revision conflict protection.",
      problemSolves: "Turns a phone scan of a room into structured, editable geometry and floorplans without manual measuring or redrawing.",
      architecture: "Native scanning (Swift with ARKit/RoomPlan, ARCore) -> Python geometry post-processing -> authenticated REST API with SQLite persistence -> React and TypeScript editor, with exports in JSON, GLB, SVG and USDZ.",
      techStack: {
        languages: ["Swift", "Python", "TypeScript"],
        frameworks: ["ARKit / RoomPlan", "ARCore", "React"],
        mlAi: ["LiDAR depth-map processing", "Wall and fixture detection", "Ceiling geometry reconstruction"],
        databases: ["SQLite"],
        tools: ["Automated unit, integration and end-to-end tests"]
      },
      tech: ["Swift", "ARKit/RoomPlan", "ARCore", "Python", "TypeScript", "React", "SQLite"],
      highlights: [
        "Built a cross-platform room capture and 3D reconstruction app using Apple's RoomPlan and Google's ARCore.",
        "Python post-processing pipelines for LiDAR depth maps, wall detection, electrical fixture placement and ceiling geometry reconstruction; exports in JSON, GLB, SVG and USDZ.",
        "Persistent room storage, authenticated REST APIs and revision conflict protection.",
        "Automated unit, integration and end-to-end tests for geometry processing, API security and cross-platform workflows."
      ]
    }
  ],

  experience: [
    {
      role: "AI Engineering Intern",
      org: "Magppie and Sunrooof",
      orgLinks: [
        { label: "Magppie", url: "https://magppie.com/" },
        { label: "Sunrooof", url: "https://sunrooof.com/" }
      ],
      duration: "Sep 2026 — Present",
      description: "Developing Python data pipelines and machine learning models (data cleaning, feature engineering, training and evaluation) on business and customer data, serving predictive and classification models to internal teams through REST APIs. Built a live analytics platform (React, Node.js, Express, Zoho CRM API) with 9 dashboards tracking orders from lead to installation, used by 6 teams in daily stand-ups. Designed a shared bulk-read cache for the CRM data layer: 10 concurrent cold users trigger 1 bulk job (26,500+ records in 5 s), with warm responses under 150 ms."
    },
    {
      role: "AI/ML Engineer Intern",
      org: "Cimplifie",
      orgLinks: [{ label: "Cimplifie", url: "https://cimplifie.com/" }],
      duration: "Jun 2026 — Jul 2026",
      description: "As an AI/ML engineer intern, delivered 4 client-facing dashboards on internal REST APIs that replaced manual Excel exports with live data views, cutting client reporting turnaround from 3 days to same-day. Set up GitHub Actions CI/CD (lint, test and preview deploy on every pull request), cutting QA review time by 50%, and wrote Python browser-automation tests that caught 11 regressions before production."
    },
    {
      role: "Lead Software Architect",
      org: "SpaceOPS Hackathon Group",
      duration: "Oct 2024 — Present",
      description: "Spearheaded the backend routing layout and real-time data ingestion scripts for space apps telemetry trackers. Managed PostgreSQL database configuration and map integrations."
    },
    {
      role: "AI Developer / Contributor",
      org: "Open Source Projects",
      duration: "Jun 2024 — Present",
      description: "Contributing python scraper extensions, API hooks, and local LLM fine-tuning scripts to developer tool chains and RAG frameworks."
    }
    
  ],

  achievements: [
    "Paytm Agent{A}thon Winner - First place at the GenAI Hackathon (Paytm Agent{A}thon), 2026, as part of the team behind CommunityOS, an AI-native community OS on a multi-agent FastAPI backend.",
    "Elastic × Google Cloud Hacknight Winner - Part of the winning team in Delhi, 2026, behind Vayu Watch, a real-time Delhi air-quality and public-health platform with Gemini-generated alerts and a live history searchable in Elasticsearch.",
    "NASA Space Apps Challenge, Top 5 in India - Finished top 5 in India out of 823 teams in 2025 with OrbitAir.",
    "Smart India Hackathon 2025 - Selected to represent ADGIPS, Delhi.",
    "Deloitte Australia Data Analytics Job Simulation - Forage certified (Jul 2025).",
  ],

  faq: [
    {
      q: "Who is Vaibhav Kandpal?",
      a: "Vaibhav Kandpal is a machine learning engineer from New Delhi, India. He studies B.Tech Computer Science at ADGIPS (2024–2028), is an AI Engineering Intern at Magppie and Sunrooof, and builds real-time machine learning, MLOps, RAG and multi-agent AI systems."
    },
    {
      q: "What has Vaibhav Kandpal won?",
      a: "As part of winning teams, he took first place at the Paytm Agent{A}thon (CommunityOS) and won the Elastic × Google Cloud Hacknight in Delhi (Vayu Watch). He finished in the top 5 in India, out of 823 teams, at the NASA Space Apps Challenge 2025 with OrbitAir, and was selected for Smart India Hackathon 2025."
    },
    {
      q: "What are Vaibhav Kandpal's main skills?",
      a: "Data science and ML with Python, Pandas, NumPy, scikit-learn, PyTorch, TensorFlow, PySpark and XGBoost; AI engineering with Hugging Face, the Anthropic and OpenAI APIs, FastAPI and OpenCV; systems and web with C++, C, TypeScript, React, Next.js and Node.js; and data infrastructure with PostgreSQL, MySQL, MongoDB, Redis, Docker, AWS, Linux and Git."
    },
    {
      q: "Where has Vaibhav Kandpal worked?",
      a: "He is an AI Engineering Intern at Magppie and Sunrooof (since September 2026), building machine learning models and a live analytics platform used by six teams. Before that he was an AI/ML engineer intern at Cimplifie (June–July 2026), where he delivered four client-facing dashboards that cut reporting turnaround from three days to same-day."
    },
    {
      q: "How can I contact Vaibhav Kandpal?",
      a: "Email vkpal2006@gmail.com, or reach him on LinkedIn (linkedin.com/in/vaibhav-kandpal) or GitHub (github.com/Vaibhav20k)."
    }
  ],

  // Numbers for the "Profile analysis" card in About. Hackathon wins and project count are computed from the arrays above.
  profile: {
    note: "Open to: AI / ML roles",
    // the three numbers on the back of the profile card (short forms of the face-analysis lines)
    cardStats: [
      { label: "Canthal tilt", value: "+4.2°" },
      { label: "Jaw mog ratio", value: "9.1/10" },
      { label: "Sigma score", value: "TOP 3%" }
    ],
    chips: ["PyTorch", "FastAPI", "XGBoost"],
    stats: [
      { id: "auc", label: "Fraud model AUC-ROC", value: "0.982" },
      { id: "p95", label: "p95 inference", value: "< 50 ms" },
      { id: "nasa", label: "NASA Space Apps", value: "Top 5 in India" },
      { id: "tests", label: "RCAI tests", value: "160 passing" }
    ]
  },

  contact: {
    email: "vkpal2006@gmail.com",
    phone: "+91 8800870653",
    linkedin: "https://www.linkedin.com/in/vaibhav-kandpal/",
    github: "https://github.com/Vaibhav20k",
    instagram: "https://www.instagram.com/vaibhavv.o_o/",
    location: "Delhi, India"
  }
}

/**
 * Structured Portfolio Project Catalog
 * Separates content from presentation across Homepage and Projects page.
 */
window.PORTFOLIO_PROJECTS = [
    {
        id: 'medco-data-management',
        title: 'Medco Data Management',
        category: 'Enterprise Data Engineering',
        type: 'professional',
        origin: 'office',
        description: 'Implemented enterprise data governance, multi-source data integration, data lineage mapping, and ETL pipeline automation using IBM Cloud Pak for Data and IBM DataStage, including migrating legacy stored procedures into maintainable DataStage jobs.',
        status: 'Completed',
        technologies: ['IBM Cloud Pak for Data', 'IBM DataStage', 'Data Lineage', 'Enterprise ETL'],
        featured: true,
        visibility: 'public'
    },
    {
        id: 'data-warehouse-bi',
        title: 'Data Warehouse & Business Intelligence System',
        category: 'Enterprise Data Engineering',
        type: 'professional',
        origin: 'office',
        description: 'Designed centralized data warehouse schemas and automated daily batch ETL pipelines (10,000–50,000 records per batch) from CSV/Excel, MySQL, and PostgreSQL sources into analytics-ready PostgreSQL tables connected to Power BI executive dashboards.',
        status: 'Completed',
        technologies: ['Talend', 'PostgreSQL', 'Power BI', 'Java'],
        featured: true,
        links: [
            { label: 'Public Portfolio Case', url: 'https://portfolio.solecode.id/portfolio/data-warehouse-and-business-intelligence-system' }
        ],
        visibility: 'public'
    },
    {
        id: 'mkbd-reporting',
        title: 'MKBD Reporting System',
        category: 'Backend Engineering',
        type: 'professional',
        origin: 'office',
        description: 'Developed enterprise RESTful API services in Java Spring Boot for Adjusted Net Working Capital (MKBD) regulatory compliance calculations, automated validation workflows, and financial ratio reporting.',
        status: 'Completed',
        technologies: ['Java', 'Spring Boot', 'REST APIs', 'Financial Analytics'],
        featured: true,
        links: [
            { label: 'Public Portfolio Case', url: 'https://portfolio.solecode.id/portfolio/mkbd-reporting-system' }
        ],
        visibility: 'public'
    },
    {
        id: 'ev-charging-management',
        title: 'EV Charging Management System',
        category: 'Backend Engineering',
        type: 'professional',
        origin: 'office',
        description: 'Led backend service and interface integration for managing electric vehicle charging stations, session authorization, and real-time power consumption telemetry.',
        status: 'In Development',
        technologies: ['NestJS', 'Node.js', 'Docker', 'Red Hat OpenShift', 'CI/CD'],
        featured: false,
        visibility: 'public'
    },
    {
        id: 'fleet-fuel-monitoring',
        title: 'Heavy Equipment Fuel Monitoring System',
        category: 'Backend Engineering',
        type: 'professional',
        origin: 'office',
        description: 'Built backend services for heavy fleet fuel distribution tracking, anomaly detection on daily consumption audits, and operational efficiency reporting.',
        status: 'In Development',
        technologies: ['NestJS', 'Node.js', 'PostgreSQL', 'Docker'],
        featured: false,
        visibility: 'public'
    },
    {
        id: 'acquisition-data-entry',
        title: 'Screening 3: Acquisition Data Entry Module',
        category: 'Backend Engineering',
        type: 'professional',
        origin: 'office',
        description: 'Supported re-engineering of customer acquisition data entry forms and backend validation workflows to reduce verification latency and manual input errors.',
        status: 'Completed',
        technologies: ['WaveMaker', 'REST APIs'],
        featured: false,
        links: [
            { label: 'Public Portfolio Case', url: 'https://portfolio.solecode.id/portfolio/screening-3-re-engineering-acquisition-full-data-entry-module' }
        ],
        visibility: 'public'
    },
    {
        id: 'oyon-platform',
        title: 'Oyon — Data Change Detection & Difference Checking Platform',
        category: 'Independent Projects',
        type: 'independent',
        origin: 'self',
        description: 'A .NET 8 Modular Monolith and React + TypeScript + Vite platform for detecting data changes and checking dataset differences, designed with production-oriented credential security.',
        idea: 'Comparing datasets across environments or time windows often requires ad-hoc scripts or exposing database credentials in plaintext configs. Oyon was created to provide a dedicated, self-hostable difference checking workflow with strict credential isolation.',
        howItWorks: 'Built as a .NET 8 Modular Monolith (Api, Application, Domain, Infrastructure, ComparisonEngine) backed by PostgreSQL and a React + TypeScript + Vite UI behind an unprivileged Nginx reverse proxy. Credentials use AES-256-GCM envelope encryption where per-credential DEKs are wrapped by an isolated Local KEK mounted read-only outside PostgreSQL and Git, with an IKeyManagementProvider boundary ready for Cloud KMS, HashiCorp Vault, or OpenBao.',
        status: 'In Development',
        technologies: ['.NET 8', 'React', 'TypeScript', 'Vite', 'PostgreSQL', 'Docker Compose', 'AES-256-GCM', 'Nginx'],
        featured: true,
        progress: null,
        milestones: [
            { name: 'Architecture & Docker Setup', weight: 15, completed: null },
            { name: 'PostgreSQL & Domain Model', weight: 15, completed: null },
            { name: 'Envelope Encryption & KEK Isolation', weight: 25, completed: null },
            { name: 'Comparison Engine', weight: 25, completed: null },
            { name: 'Frontend UI & API Workflows', weight: 10, completed: null },
            { name: 'Security & Integration Tests', weight: 10, completed: null }
        ],
        links: [
            { label: 'GitHub Repository', url: 'https://github.com/dodhyk/oyon' }
        ],
        visibility: 'public'
    },
    {
        id: 'dirty-dataset-generator',
        title: 'Dirty Dataset Generator',
        category: 'Independent Projects',
        type: 'independent',
        origin: 'self',
        description: 'Modular synthetic dataset generator with a FastAPI REST backend and Streamlit client that injects configurable row-based anomalies for testing data cleaning pipelines.',
        idea: 'Data pipelines and validation rules are often tested on clean sample datasets that fail to surface real-world ingestion bugs. This project provides reproducible synthetic datasets with controlled corruption.',
        howItWorks: 'Separates a Core Generator engine from a FastAPI REST API (dataset generation, preset management, health checks, secure file downloads) and a Streamlit web interface. Automated pytest suites verify schema validation, reproducibility, HTTP behavior, and path traversal protection.',
        status: 'Completed',
        technologies: ['Python', 'FastAPI', 'Streamlit', 'REST APIs', 'pytest'],
        featured: false,
        links: [
            { label: 'Live Streamlit App', url: 'https://dirty-dataset-generator.streamlit.app/' }
        ],
        visibility: 'public'
    },
    {
        id: 'haskell-data-quality',
        title: 'Haskell Data Quality Analyzer',
        category: 'Independent Projects',
        type: 'independent',
        origin: 'self',
        description: 'Streaming-oriented CLI data quality analyzer built in Haskell using Conduit and Megaparsec to validate completeness, uniqueness, validity, accuracy, and consistency.',
        idea: 'Exploring how pure functional programming and strong static types can enforce deterministic data quality checks on streaming datasets without loading entire files into memory.',
        howItWorks: 'Implements a streaming processing pipeline covering parsing (Megaparsec), type inference, schema construction, rule execution, stateful uniqueness tracking, auditing, and quality metric reporting over Conduit streams.',
        status: 'Completed',
        technologies: ['Haskell', 'Conduit', 'Megaparsec', 'CLI', 'Streaming Data Processing'],
        featured: false,
        links: [
            { label: 'GitHub Repository', url: 'https://github.com/dodhyk/haskell-data-quality' }
        ],
        visibility: 'public'
    },
    {
        id: 'analytics-cup-2',
        title: 'Analytics Cup 2: From First Pressure to Defensive Response',
        category: 'Research & Analytics',
        type: 'research',
        origin: 'research',
        description: 'Collaborative football analytics research examining how an initial pressing trigger leads to a chain of defensive formation responses using event and spatial tracking data.',
        researchDetails: {
            question: 'How does an initial pressing action (first pressure) trigger coordinated defensive shape shifts and spatial responses in the opposing team?',
            dataset: 'Competition event stream and high-precision spatial tracking data from Analytics Cup 2.',
            methodology: 'Spatial-temporal sequence alignment, defensive line compactness metrics, and predictive modeling in Python (collaborated with dkruma).',
            findings: 'Documented reproducible pressing-to-response patterns and defensive transition indicators in the public analysis repository.'
        },
        status: 'Completed',
        technologies: ['Python', 'Spatial Analytics', 'Predictive Modeling', 'Tracking Data'],
        featured: false,
        links: [
            { label: 'GitHub Repository', url: 'https://github.com/dodhyk/from-first-pressure-to-defensive-response' }
        ],
        visibility: 'public'
    },
    {
        id: 'tableau-visualizations',
        title: 'Interactive Data Visualizations (Tableau Public)',
        category: 'Research & Analytics',
        type: 'research',
        origin: 'research',
        description: 'Four public Tableau dashboards exploring Indonesian demographic indicators, Covid-19 epidemiological trends, global PlayStation game sales, and FIFA 19 club squad metrics.',
        status: 'Completed',
        technologies: ['Tableau Public', 'Data Visualization', 'Exploratory Analysis'],
        featured: false,
        links: [
            { label: 'Indonesia Daily', url: 'https://public.tableau.com/app/profile/dodhyk/viz/IndonesiaDailyDashboard/Dashboard1' },
            { label: 'Covid-19 Analytics', url: 'https://public.tableau.com/app/profile/dodhyk/viz/Covid-19Case_16403500115720/Dashboard1' },
            { label: 'PlayStation Global Sales', url: 'https://public.tableau.com/app/profile/dodhyk/viz/PlaystationGamesStatisticGlobalSales/Dashboard1' },
            { label: 'MUFC Stats (FIFA 19)', url: 'https://public.tableau.com/app/profile/dodhyk/viz/ManchesterUnitedStatisticDashboardFifa19/Dashboard2' }
        ],
        visibility: 'public'
    },
    {
        id: 'scrimmate-suite',
        title: 'ScrimMate — Esports Analytics & Drafting Suite (R&D)',
        category: 'R&D / Archive',
        type: 'independent',
        origin: 'self',
        description: 'Personal esports analytics R&D suite separating competitive match drafting simulation, manual draft collection, and scoreboard OCR extraction from the core professional engineering portfolio.',
        idea: 'Investigating structured draft decision workflows and automated post-match scoreboard extraction without relying on manual spreadsheet entry.',
        howItWorks: 'Completed Phase 1 (local interactive pick/ban drafting app), Phase 2 (Draft Data Collector), and Phase 3 (OCR Pipeline combining cv2 template/contour matching, Otsu thresholding, EasyOCR, and Ratcliff-Obershelp fuzzy entity matching). Phases 4–5 (Match Winner Prediction and Player Recruitment Matrix) remain planned.',
        status: 'Further Development',
        technologies: ['Python', 'FastAPI', 'Node.js', 'OpenCV', 'EasyOCR'],
        featured: false,
        progress: 60,
        milestones: [
            { name: 'Phase 1: ScrimMate App (Local)', weight: 20, completed: true },
            { name: 'Phase 2: Draft Data Collector', weight: 20, completed: true },
            { name: 'Phase 3: Scoreboard OCR Pipeline', weight: 20, completed: true },
            { name: 'Phase 4: Match Winner Prediction', weight: 20, completed: false },
            { name: 'Phase 5: Recruitment Matrix', weight: 20, completed: false }
        ],
        visibility: 'public'
    }
];

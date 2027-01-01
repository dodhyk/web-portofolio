/**
 * BioShock Dual-Pane Project Inspector (Master-Detail)
 * Strictly factual project breakdowns for Office, Self-work, and Research work.
 */
document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.getElementById('vending-project-list');
    const detailPanel = document.getElementById('vending-detail-panel');
    const tabsContainer = document.getElementById('vox-filter-tabs');
    const prevTabBtn = document.getElementById('vox-prev-tab');
    const nextTabBtn = document.getElementById('vox-next-tab');
    if (!listContainer || !detailPanel) return;

    const PROJECTS = [
        {
            num: '01',
            title: 'Enterprise Data Management & Governance',
            shortTitle: 'Enterprise Data Management',
            origin: 'office',
            originLabel: 'Office Project',
            status: 'Completed',
            context: 'Enterprise data governance and integration initiative aimed at unifying fragmented operational databases into a centralized, traceable analytics source.',
            details: [
                'Designed and built enterprise ETL jobs using IBM DataStage on IBM Cloud Pak for Data.',
                'Mapped end-to-end data lineage across enterprise source and target tables to support data governance.',
                'Connected multiple enterprise databases for centralized querying and reporting.',
                'Translated and migrated legacy stored procedures into maintainable DataStage ETL workflows.'
            ],
            stack: ['IBM Cloud Pak for Data', 'IBM DataStage', 'Data Lineage', 'Stored Procedure Migration', 'Enterprise ETL'],
            links: []
        },
        {
            num: '02',
            title: 'Data Warehouse & BI System',
            shortTitle: 'Data Warehouse & BI System',
            origin: 'office',
            originLabel: 'Office Project',
            status: 'Completed',
            context: 'Centralized data warehouse and reporting pipeline built to consolidate multi-source operational data and eliminate manual spreadsheet aggregation.',
            details: [
                'Engineered Talend Data Studio batch ETL pipelines processing 10,000–50,000 records per batch from CSV/Excel, MySQL, and PostgreSQL sources into PostgreSQL.',
                'Automated ingestion and transformation schedules on Linux servers, cutting manual data preparation time by ~60%.',
                'Implemented data quality rules including deduplication, null handling, type casting, and custom business formulas.',
                'Optimized analytical SQL queries (window functions, CTEs, indexing) and built executive Power BI dashboards.'
            ],
            stack: ['Talend Data Studio', 'PostgreSQL', 'Power BI', 'Java', 'Linux'],
            links: [
                { label: 'Public Portfolio Case', url: 'https://portfolio.solecode.id/portfolio/data-warehouse-and-business-intelligence-system' }
            ]
        },
        {
            num: '03',
            title: 'MKBD Reporting System',
            shortTitle: 'MKBD Reporting System',
            origin: 'office',
            originLabel: 'Office Project',
            status: 'Completed',
            context: 'Regulatory financial compliance system for calculating and reporting Adjusted Net Working Capital (Modal Kerja Bersih Disesuaikan / MKBD) under capital market standards.',
            details: [
                'Developed enterprise RESTful API services using Java and Spring Boot.',
                'Implemented strict validation logic and complex financial formula calculations for periodic regulatory reporting.',
                'Containerized and delivered services via Docker and CI/CD pipelines (GitLab CI / GitHub Actions).'
            ],
            stack: ['Java', 'Spring Boot', 'REST APIs', 'Docker', 'Financial Analytics'],
            links: [
                { label: 'Public Portfolio Case', url: 'https://portfolio.solecode.id/portfolio/mkbd-reporting-system' }
            ]
        },
        {
            num: '04',
            title: 'EV Charging & Heavy Fleet Monitoring',
            shortTitle: 'EV Charging & Fleet Monitoring',
            origin: 'office',
            originLabel: 'Office Project',
            status: 'In Development',
            context: 'Industrial IoT and mobility platforms supporting electric vehicle charging station operations and heavy equipment fuel distribution monitoring.',
            details: [
                'Built backend services and integrated interfaces using NestJS and Node.js for EV charging session authorization and real-time power telemetry.',
                'Developed heavy equipment fuel distribution tracking and daily consumption audit workflows backed by PostgreSQL to surface usage anomalies.',
                'Containerized workloads with Docker and deployed on Red Hat OpenShift through automated CI/CD pipelines.'
            ],
            stack: ['NestJS', 'Node.js', 'PostgreSQL', 'Docker', 'Red Hat OpenShift', 'CI/CD'],
            links: []
        },
        {
            num: '05',
            title: 'Oyon — Data Change Detection Platform',
            shortTitle: 'Oyon — Data Change Detection',
            origin: 'self',
            originLabel: 'Self-work Project',
            status: 'In Development',
            context: 'Built to solve ad-hoc dataset comparison workflows and avoid storing external database credentials in plaintext configs, following the principle "Design for Production, Implement for MVP."',
            details: [
                'Architected as a .NET 8 Modular Monolith (Api, Application, Domain, Infrastructure, ComparisonEngine) with a React + TypeScript + Vite UI behind an unprivileged Nginx reverse proxy.',
                'Implemented AES-256-GCM envelope encryption: each credential generates a unique 256-bit DEK and 96-bit nonce, wrapped by a Local KEK mounted read-only outside PostgreSQL and Git.',
                'Designed an IKeyManagementProvider abstraction so key wrapping can evolve to Google Cloud KMS, HashiCorp Vault, or OpenBao without altering Domain or ComparisonEngine contracts.',
                'Backed by Docker Compose orchestration and unit/integration security tests verifying encryption and zero secret leakage.'
            ],
            stack: ['.NET 8', 'React', 'TypeScript', 'Vite', 'PostgreSQL', 'Docker Compose', 'AES-256-GCM', 'Nginx'],
            links: [
                { label: 'GitHub Repository', url: 'https://github.com/dodhyk/oyon' }
            ]
        },
        {
            num: '06',
            title: 'Dirty Dataset Generator',
            shortTitle: 'Dirty Dataset Generator',
            origin: 'self',
            originLabel: 'Self-work Project',
            status: 'Completed',
            context: 'Data cleaning pipelines are often validated on overly clean sample data that misses real-world ingestion bugs. This tool generates reproducible, controlled corrupted datasets.',
            details: [
                'Separated the architecture into a Core Generator engine, FastAPI REST backend (generation, preset management, health checks, secure downloads), and a Streamlit web client.',
                'Supports configurable classification and regression datasets with controlled row-based anomalies (missing values, typos, type inconsistencies, outliers).',
                'Verified with automated pytest suites covering schema validation, seed reproducibility, HTTP status codes, and path traversal protection.'
            ],
            stack: ['Python', 'FastAPI', 'Streamlit', 'REST APIs', 'pytest'],
            links: [
                { label: 'Live Streamlit App', url: 'https://dirty-dataset-generator.streamlit.app/' }
            ]
        },
        {
            num: '07',
            title: 'Haskell Data Quality Analyzer',
            shortTitle: 'Haskell Data Quality Analyzer',
            origin: 'self',
            originLabel: 'Self-work Project',
            status: 'Completed',
            context: 'Explores how pure functional programming and strong static types can enforce deterministic, memory-bounded data quality checks on streaming datasets.',
            details: [
                'Engineered a streaming-oriented CLI pipeline in Haskell using Conduit for constant-memory streaming and Megaparsec for structured parsing.',
                'Implemented type inference, schema construction, rule execution, auditing, metrics aggregation, and quality reporting.',
                'Supports completeness, uniqueness (with stateful streaming checks), validity, accuracy, and consistency validations.'
            ],
            stack: ['Haskell', 'Conduit', 'Megaparsec', 'CLI', 'Streaming Data Processing'],
            links: [
                { label: 'GitHub Repository', url: 'https://github.com/dodhyk/haskell-data-quality' }
            ]
        },
        {
            num: '08',
            title: 'Analytics Cup 2: First Pressure to Defensive Response',
            shortTitle: 'Analytics Cup 2 (Football)',
            origin: 'research',
            originLabel: 'Research',
            status: 'Completed',
            context: 'Collaborative football analytics research investigating how an initial pressing action triggers coordinated defensive shape shifts and spatial responses.',
            details: [
                'Analyzed competition event streams paired with high-precision spatial tracking data in Python (in collaboration with dkruma).',
                'Built spatial-temporal sequence alignment and defensive line compactness metrics to model pressing-to-response transitions.',
                'Published reproducible analysis notebooks and tactical visualizations in the public repository.'
            ],
            stack: ['Python', 'Spatial Analytics', 'Tracking Data', 'Predictive Modeling'],
            links: [
                { label: 'GitHub Repository', url: 'https://github.com/dodhyk/from-first-pressure-to-defensive-response' }
            ]
        },
        {
            num: '09',
            title: 'Esports Data & Performance Research (ScrimMate R&D)',
            shortTitle: 'ScrimMate Esports R&D',
            origin: 'research',
            originLabel: 'Research',
            status: 'Further Development',
            context: 'Personal R&D suite studying competitive gaming draft workflows, automated post-match scoreboard extraction, and role-based scouting without manual spreadsheet entry.',
            details: [
                'Built local interactive pick/ban drafting simulation and a companion Draft Data Collector for structured tournament match logging.',
                'Engineered an OCR extraction pipeline combining OpenCV template/contour matching, Otsu thresholding, and EasyOCR, paired with leetspeak normalization, Ratcliff-Obershelp fuzzy matching, and draft anchoring.',
                'Separated from the core professional engineering portfolio; Phases 4–5 (Match Winner Prediction and Player Recruitment Matrix) remain planned.'
            ],
            stack: ['Python', 'FastAPI', 'Node.js', 'OpenCV', 'EasyOCR', 'Game Analytics'],
            links: [
                { label: 'Live Drafting App', url: 'https://hok-drafters.vercel.app/drafting' }
            ]
        }
    ];

    function getTechIcon(name) {
        const key = name.toLowerCase();
        // Database / SQL
        if (key.includes('postgres') || key.includes('sql')) {
            return `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5"/><path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3"/></svg>`;
        }
        // Security / Encryption
        if (key.includes('aes') || key.includes('encrypt') || key.includes('security')) {
            return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9" y="10" width="6" height="5" rx="1"/><path d="M10 10V8a2 2 0 1 1 4 0v2"/></svg>`;
        }
        // Docker / Containers / OpenShift / Nginx / CI-CD
        if (key.includes('docker') || key.includes('openshift') || key.includes('nginx') || key.includes('ci/cd')) {
            return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`;
        }
        // ETL / DataStage / Talend / Lineage / Conduit / Streaming
        if (key.includes('etl') || key.includes('datastage') || key.includes('talend') || key.includes('lineage') || key.includes('cloud pak') || key.includes('migration') || key.includes('conduit') || key.includes('streaming')) {
            return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="2.5"/><circle cx="19" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M7.5 12H12l4.5-5M12 12l4.5 5"/></svg>`;
        }
        // BI / Charts / Analytics
        if (key.includes('power bi') || key.includes('analytics') || key.includes('predictive') || key.includes('tracking') || key.includes('spatial')) {
            return `<svg viewBox="0 0 24 24" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`;
        }
        // Computer Vision / OCR
        if (key.includes('opencv') || key.includes('ocr')) {
            return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>`;
        }
        // Terminal / CLI / Linux
        if (key.includes('linux') || key.includes('cli')) {
            return `<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>`;
        }
        // React / Vite / Frontend
        if (key.includes('react') || key.includes('vite')) {
            return `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="3.5"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)"/></svg>`;
        }
        // API / REST / Backend
        if (key.includes('api') || key.includes('fastapi') || key.includes('spring') || key.includes('nestjs') || key.includes('node')) {
            return `<svg viewBox="0 0 24 24" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
        }
        // Default Code / Language (Python, Java, .NET, TypeScript, Haskell, pytest)
        return `<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`;
    }

    function originClass(origin) {
        if (origin === 'office') return 'origin-office';
        if (origin === 'self') return 'origin-self';
        return 'origin-research';
    }

    function statusClass(status) {
        return 'status-' + status.toLowerCase().replace(/\s+/g, '-');
    }

    let activeIndex = 0;

    function buildDetailInnerHtml(p, includeHeader) {
        const total = String(PROJECTS.length).padStart(2, '0');
        const bulletsHtml = p.details.map((d) => `<li>${d}</li>`).join('');
        const stackHtml = p.stack.map((s) => `
            <li class="plasmid-badge">
                <span class="plasmid-medallion">${getTechIcon(s)}</span>
                <span class="plasmid-label">${s}</span>
            </li>
        `).join('');
        const linksHtml = p.links.length
            ? `<div class="project-links">${p.links.map((l) => `<a class="project-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} &rarr;</a>`).join('')}</div>`
            : '';

        const headerHtml = includeHeader ? `
            <div class="vending-detail-header">
                <div class="badge-group">
                    <span class="origin-badge ${originClass(p.origin)}">${p.originLabel}</span>
                    <span class="status-badge ${statusClass(p.status)}">${p.status}</span>
                </div>
                <span class="vending-counter">ITEM ${p.num} / ${total}</span>
            </div>
        ` : `
            <div class="badge-group">
                <span class="origin-badge ${originClass(p.origin)}">${p.originLabel}</span>
                <span class="status-badge ${statusClass(p.status)}">${p.status}</span>
            </div>
        `;

        return { headerHtml, bulletsHtml, stackHtml, linksHtml };
    }

    const FILTER_TABS = [
        { key: 'all', label: 'All', icon: '<circle cx="12" cy="12" r="9"/><path d="M8 12h8M12 8v8"/>' },
        { key: 'office', label: 'Office Project', icon: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>' },
        { key: 'self', label: 'Self-work Project', icon: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' },
        { key: 'research', label: 'Research', icon: '<circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>' }
    ];

    let activeFilter = 'all';

    function getFilteredProjects() {
        if (activeFilter === 'all') return PROJECTS;
        return PROJECTS.filter((p) => p.origin === activeFilter);
    }

    function renderFilterTabs() {
        if (!tabsContainer) return;
        tabsContainer.innerHTML = FILTER_TABS.map((tab) => {
            const isActive = tab.key === activeFilter;
            return `
                <button
                    type="button"
                    class="vox-tab-btn${isActive ? ' is-active' : ''}"
                    data-vox-filter="${tab.key}"
                    role="tab"
                    aria-selected="${isActive ? 'true' : 'false'}"
                >
                    <span class="vox-tab-medal"><svg viewBox="0 0 24 24" aria-hidden="true">${tab.icon}</svg></span>
                    <span>${tab.label}</span>
                </button>
            `;
        }).join('');

        tabsContainer.querySelectorAll('.vox-tab-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                activeFilter = btn.getAttribute('data-vox-filter');
                activeIndex = 0;
                renderFilterTabs();
                buildListDom();
                renderDetail();
            });
        });
    }

    function buildListDom() {
        const items = getFilteredProjects();
        listContainer.innerHTML = items.map((p, idx) => {
            const isActive = idx === activeIndex;
            const { headerHtml, bulletsHtml, stackHtml, linksHtml } = buildDetailInnerHtml(p, false);

            return `
                <li>
                    <button
                        type="button"
                        class="vending-item${isActive ? ' is-active' : ''}"
                        data-project-idx="${idx}"
                        role="tab"
                        aria-selected="${isActive ? 'true' : 'false'}"
                    >
                        <span class="vending-item-main">
                            <span class="vending-item-sub">${p.originLabel}</span>
                            <span class="vending-item-title">${p.shortTitle}</span>
                        </span>
                        <span class="vending-item-num">${p.num}</span>
                    </button>
                    <div class="vending-mobile-wrap${isActive ? ' is-open' : ''}" data-mobile-wrap="${idx}">
                        <div class="vending-mobile-inner">
                            <div class="vending-mobile-detail" role="region" aria-label="${p.title} details">
                                ${headerHtml}
                                <h3 class="vending-detail-title">${p.title}</h3>
                                <div class="vending-detail-section">
                                    <h4>Context &amp; Objective</h4>
                                    <p>${p.context}</p>
                                </div>
                                <div class="vending-detail-section">
                                    <h4>What Was Built &amp; Technical Details</h4>
                                    <ul class="vending-detail-bullets">${bulletsHtml}</ul>
                                </div>
                                <div class="vending-detail-footer">
                                    <ul class="tag-list">${stackHtml}</ul>
                                    ${linksHtml}
                                </div>
                            </div>
                        </div>
                    </div>
                </li>
            `;
        }).join('');

        listContainer.querySelectorAll('.vending-item').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-project-idx'), 10);
                const isMobile = window.matchMedia('(max-width: 1024px)').matches;

                if (isMobile && activeIndex === idx) {
                    activeIndex = -1;
                } else {
                    activeIndex = idx;
                }

                updateActiveStates();
                if (activeIndex >= 0) {
                    renderDetail();
                }
            });
        });
    }

    function updateActiveStates() {
        listContainer.querySelectorAll('.vending-item').forEach((btn) => {
            const idx = parseInt(btn.getAttribute('data-project-idx'), 10);
            const isActive = idx === activeIndex;
            btn.classList.toggle('is-active', isActive);
            btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
        });
        listContainer.querySelectorAll('.vending-mobile-wrap').forEach((wrap) => {
            const idx = parseInt(wrap.getAttribute('data-mobile-wrap'), 10);
            wrap.classList.toggle('is-open', idx === activeIndex);
        });
    }

    function renderDetail() {
        const items = getFilteredProjects();
        if (activeIndex < 0 || !items[activeIndex]) return;
        const p = items[activeIndex];
        const { headerHtml, bulletsHtml, stackHtml, linksHtml } = buildDetailInnerHtml(p, true);

        detailPanel.innerHTML = `
            ${headerHtml}

            <div class="vending-detail-screen">
                <h3 class="vending-detail-title">${p.title}</h3>

                <div class="vending-detail-section">
                    <h4>Context &amp; Objective</h4>
                    <p>${p.context}</p>
                </div>

                <div class="vending-detail-section">
                    <h4>What Was Built &amp; Technical Details</h4>
                    <ul class="vending-detail-bullets">${bulletsHtml}</ul>
                </div>

                <div class="vending-detail-footer">
                    <ul class="tag-list">${stackHtml}</ul>
                    ${linksHtml}
                </div>
            </div>
        `;
    }

    if (prevTabBtn) {
        prevTabBtn.addEventListener('click', () => {
            const curIdx = FILTER_TABS.findIndex((t) => t.key === activeFilter);
            const nextIdx = (curIdx - 1 + FILTER_TABS.length) % FILTER_TABS.length;
            activeFilter = FILTER_TABS[nextIdx].key;
            activeIndex = 0;
            renderFilterTabs();
            buildListDom();
            renderDetail();
        });
    }

    if (nextTabBtn) {
        nextTabBtn.addEventListener('click', () => {
            const curIdx = FILTER_TABS.findIndex((t) => t.key === activeFilter);
            const nextIdx = (curIdx + 1) % FILTER_TABS.length;
            activeFilter = FILTER_TABS[nextIdx].key;
            activeIndex = 0;
            renderFilterTabs();
            buildListDom();
            renderDetail();
        });
    }

    renderFilterTabs();
    buildListDom();
    renderDetail();
});

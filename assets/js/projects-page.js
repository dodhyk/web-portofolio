/**
 * Projects Catalog Renderer & Interactive Filter/Search
 */
(function () {
    const ORIGIN_META = {
        office: { label: 'Office Project', cls: 'origin-office' },
        self: { label: 'Self-work Project', cls: 'origin-self' },
        research: { label: 'Research', cls: 'origin-research' }
    };

    const CATEGORIES = [
        'All',
        'Office Project',
        'Self-work Project',
        'Research',
        'Enterprise Data Engineering',
        'Backend Engineering',
        'Independent Projects',
        'Research & Analytics',
        'R&D / Archive'
    ];

    function statusClass(status) {
        return 'status-' + status.toLowerCase().replace(/\s+/g, '-');
    }

    function renderOriginBadge(origin) {
        const meta = ORIGIN_META[origin];
        if (!meta) return '';
        return `<span class="origin-badge ${meta.cls}">${meta.label}</span>`;
    }

    function renderProjectCard(project) {
        const isWide = project.type === 'independent' || Boolean(project.researchDetails);
        const techHtml = (project.technologies || [])
            .map((t) => `<li class="tech-tag">${t}</li>`)
            .join('');

        let structuredHtml = '';
        if (project.type === 'independent' && (project.idea || project.howItWorks)) {
            structuredHtml = `
                <div class="project-structured-blocks">
                    <div class="structured-block">
                        <h4>Idea</h4>
                        <p>${project.idea || ''}</p>
                    </div>
                    <div class="structured-block">
                        <h4>How It Works</h4>
                        <p>${project.howItWorks || ''}</p>
                    </div>
                </div>
            `;
        } else if (project.type === 'research' && project.researchDetails) {
            const r = project.researchDetails;
            structuredHtml = `
                <div class="project-structured-blocks">
                    <div class="structured-block">
                        <h4>Research Question &amp; Dataset</h4>
                        <p>${r.question} (${r.dataset})</p>
                    </div>
                    <div class="structured-block">
                        <h4>Methodology &amp; Findings</h4>
                        <p>${r.methodology} ${r.findings}</p>
                    </div>
                </div>
            `;
        }

        const linksHtml = Array.isArray(project.links) && project.links.length > 0
            ? `<div class="project-links">
                ${project.links.map((l) => `<a class="project-link" href="${l.url}" target="_blank" rel="noopener noreferrer">${l.label} &rarr;</a>`).join('')}
               </div>`
            : '';

        return `
            <article class="project-card${isWide ? ' is-wide' : ''}">
                <div class="project-card-top">
                    <div class="badge-group">
                        ${renderOriginBadge(project.origin)}
                        <span class="project-cat-label">${project.category}</span>
                    </div>
                    <span class="status-badge ${statusClass(project.status)}">${project.status}</span>
                </div>
                <h3 class="project-title">${project.title}</h3>
                <p class="project-desc">${project.description}</p>
                ${structuredHtml}
                <ul class="tag-list">${techHtml}</ul>
                ${linksHtml}
            </article>
        `;
    }

    document.addEventListener('DOMContentLoaded', () => {
        const tabsContainer = document.getElementById('project-filter-tabs');
        const searchInput = document.getElementById('project-search-input');
        const grid = document.getElementById('projects-catalog-grid');
        if (!tabsContainer || !grid || !Array.isArray(window.PORTFOLIO_PROJECTS)) return;

        let activeFilter = 'All';
        let searchQuery = '';

        function renderTabs() {
            tabsContainer.innerHTML = CATEGORIES.map((cat) => `
                <button
                    type="button"
                    class="filter-tab"
                    data-cat="${cat}"
                    aria-pressed="${cat === activeFilter ? 'true' : 'false'}"
                >${cat}</button>
            `).join('');

            tabsContainer.querySelectorAll('.filter-tab').forEach((btn) => {
                btn.addEventListener('click', () => {
                    activeFilter = btn.getAttribute('data-cat');
                    renderTabs();
                    renderGrid();
                });
            });
        }

        function matchesFilter(p) {
            if (activeFilter === 'All') return true;
            if (activeFilter === 'Office Project') return p.origin === 'office';
            if (activeFilter === 'Self-work Project') return p.origin === 'self';
            if (activeFilter === 'Research') return p.origin === 'research';
            return p.category === activeFilter;
        }

        function renderGrid() {
            const q = searchQuery.trim().toLowerCase();
            const filtered = window.PORTFOLIO_PROJECTS.filter((p) => {
                if (!matchesFilter(p)) return false;
                if (!q) return true;
                const originLabel = ORIGIN_META[p.origin] ? ORIGIN_META[p.origin].label : '';
                const haystack = [
                    p.title,
                    p.category,
                    originLabel,
                    p.description,
                    p.idea || '',
                    p.howItWorks || '',
                    ...(p.technologies || [])
                ].join(' ').toLowerCase();
                return haystack.includes(q);
            });

            if (!filtered.length) {
                grid.innerHTML = `<div class="empty-state">No projects match the current filter or search query.</div>`;
                return;
            }

            grid.innerHTML = filtered.map(renderProjectCard).join('');
        }

        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                searchQuery = e.target.value || '';
                renderGrid();
            });
        }

        renderTabs();
        renderGrid();
    });
})();

/**
 * Pixel-Art Cat Progress Tracker ("Currently Building")
 * Consistent 16x16 pixel-art sprite across states: walking, sitting, sleeping, happy.
 * Calculates progress only when reliable milestone completion data exists.
 */
(function () {
    function getCatState(status) {
        switch (status) {
            case 'In Development':
                return 'walking';
            case 'Further Development':
                return 'sitting';
            case 'On Hold':
                return 'sleeping';
            case 'Completed':
                return 'happy';
            default:
                return 'sitting';
        }
    }

    function renderPixelCatSvg(state) {
        // Consistent 16x16 grid using CSS custom properties (--cat-outline, --cat-fur, --cat-belly, --cat-eye, --cat-ear)
        const baseHead = `
            <rect x="4" y="2" width="2" height="2" fill="var(--cat-outline)"/>
            <rect x="10" y="2" width="2" height="2" fill="var(--cat-outline)"/>
            <rect x="5" y="3" width="1" height="1" fill="var(--cat-ear)"/>
            <rect x="10" y="3" width="1" height="1" fill="var(--cat-ear)"/>
            <rect x="4" y="4" width="8" height="4" fill="var(--cat-fur)"/>
            <rect x="3" y="4" width="1" height="4" fill="var(--cat-outline)"/>
            <rect x="12" y="4" width="1" height="4" fill="var(--cat-outline)"/>
            <rect x="6" y="4" width="4" height="1" fill="var(--cat-outline)"/>
        `;

        if (state === 'sleeping') {
            return `
                <svg class="pixel-cat-svg" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
                    <rect x="12" y="2" width="2" height="1" fill="var(--accent)"/>
                    <rect x="13" y="3" width="1" height="1" fill="var(--accent)"/>
                    <rect x="12" y="4" width="2" height="1" fill="var(--accent)"/>
                    <rect x="3" y="9" width="10" height="4" fill="var(--cat-fur)"/>
                    <rect x="2" y="10" width="1" height="3" fill="var(--cat-outline)"/>
                    <rect x="13" y="10" width="1" height="3" fill="var(--cat-outline)"/>
                    <rect x="3" y="8" width="9" height="1" fill="var(--cat-outline)"/>
                    <rect x="3" y="13" width="10" height="1" fill="var(--cat-outline)"/>
                    <rect x="4" y="7" width="1" height="1" fill="var(--cat-outline)"/>
                    <rect x="7" y="7" width="1" height="1" fill="var(--cat-outline)"/>
                    <rect x="4" y="10" width="2" height="1" fill="var(--cat-outline)"/>
                    <rect x="8" y="11" width="4" height="2" fill="var(--cat-belly)"/>
                </svg>
            `;
        }

        if (state === 'sitting') {
            return `
                <svg class="pixel-cat-svg" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
                    ${baseHead}
                    <rect x="5" y="5" width="1" height="1" fill="var(--cat-eye)"/>
                    <rect x="10" y="5" width="1" height="1" fill="var(--cat-eye)"/>
                    <rect x="7" y="6" width="2" height="1" fill="var(--cat-ear)"/>
                    <rect x="4" y="8" width="8" height="5" fill="var(--cat-fur)"/>
                    <rect x="6" y="9" width="4" height="4" fill="var(--cat-belly)"/>
                    <rect x="3" y="8" width="1" height="5" fill="var(--cat-outline)"/>
                    <rect x="12" y="8" width="1" height="5" fill="var(--cat-outline)"/>
                    <rect x="13" y="10" width="2" height="2" fill="var(--cat-fur)"/>
                    <rect x="4" y="13" width="8" height="1" fill="var(--cat-outline)"/>
                </svg>
            `;
        }

        if (state === 'happy') {
            return `
                <svg class="pixel-cat-svg" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
                    <rect x="13" y="2" width="1" height="1" fill="var(--accent)"/>
                    <rect x="14" y="3" width="1" height="1" fill="var(--accent)"/>
                    <rect x="13" y="4" width="1" height="1" fill="var(--accent)"/>
                    ${baseHead}
                    <rect x="5" y="5" width="1" height="1" fill="var(--cat-eye)"/>
                    <rect x="10" y="5" width="1" height="1" fill="var(--cat-eye)"/>
                    <rect x="7" y="6" width="2" height="1" fill="var(--cat-ear)"/>
                    <rect x="4" y="8" width="8" height="4" fill="var(--cat-fur)"/>
                    <rect x="6" y="9" width="4" height="3" fill="var(--cat-belly)"/>
                    <rect x="3" y="8" width="1" height="4" fill="var(--cat-outline)"/>
                    <rect x="12" y="8" width="1" height="4" fill="var(--cat-outline)"/>
                    <rect x="13" y="6" width="1" height="5" fill="var(--cat-fur)"/>
                    <rect x="4" y="12" width="2" height="2" fill="var(--cat-outline)"/>
                    <rect x="10" y="12" width="2" height="2" fill="var(--cat-outline)"/>
                </svg>
            `;
        }

        // Default: walking (In Development)
        return `
            <svg class="pixel-cat-svg" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
                ${baseHead}
                <rect x="5" y="5" width="1" height="1" fill="var(--cat-eye)"/>
                <rect x="10" y="5" width="1" height="1" fill="var(--cat-eye)"/>
                <rect x="7" y="6" width="2" height="1" fill="var(--cat-ear)"/>
                <rect x="3" y="8" width="9" height="4" fill="var(--cat-fur)"/>
                <rect x="6" y="9" width="4" height="2" fill="var(--cat-belly)"/>
                <rect x="2" y="9" width="1" height="3" fill="var(--cat-outline)"/>
                <rect x="12" y="8" width="1" height="4" fill="var(--cat-outline)"/>
                <rect x="1" y="7" width="2" height="2" fill="var(--cat-fur)"/>
                <rect x="4" y="12" width="2" height="2" fill="var(--cat-outline)"/>
                <rect x="9" y="12" width="2" height="2" fill="var(--cat-outline)"/>
            </svg>
        `;
    }

    function calculateProgress(project) {
        if (Array.isArray(project.milestones) && project.milestones.length > 0) {
            const hasReliableFlags = project.milestones.every((m) => typeof m.completed === 'boolean');
            if (hasReliableFlags) {
                const totalWeight = project.milestones.reduce((sum, m) => sum + (m.weight || 0), 0);
                if (totalWeight > 0) {
                    const doneWeight = project.milestones
                        .filter((m) => m.completed)
                        .reduce((sum, m) => sum + (m.weight || 0), 0);
                    return Math.round((doneWeight / totalWeight) * 100);
                }
            }
        }
        return typeof project.progress === 'number' ? project.progress : null;
    }

    function statusClass(status) {
        return 'status-' + status.toLowerCase().replace(/\s+/g, '-');
    }

    function renderTrackerCard(project) {
        const pct = calculateProgress(project);
        const catState = getCatState(project.status);
        const catLeft = pct !== null ? Math.min(96, Math.max(6, pct)) : 42;
        const progressText = pct !== null ? `${pct}% complete` : `Status: ${project.status}`;

        const milestonesHtml = Array.isArray(project.milestones) && project.milestones.length > 0
            ? `<ul class="milestone-list">
                ${project.milestones.map((m) => {
                    const isDone = m.completed === true;
                    const stateLabel = m.completed === true ? 'Done' : (m.completed === false ? 'Planned' : 'Active');
                    return `<li class="milestone-item${isDone ? ' is-done' : ''}">
                        <span><span class="milestone-dot" aria-hidden="true"></span>${m.name}</span>
                        <span>${m.weight}% · ${stateLabel}</span>
                    </li>`;
                }).join('')}
               </ul>`
            : '';

        return `
            <article class="tracker-card">
                <div class="tracker-top">
                    <h3 class="tracker-project-name">${project.title}</h3>
                    <span class="status-badge ${statusClass(project.status)}">${project.status}</span>
                </div>
                <div class="tracker-progress-meta">${progressText}</div>
                <div class="cat-track-stage cat-state-${catState}">
                    <div class="cat-sprite-holder" style="left: ${catLeft}%;" title="Pixel cat status: ${catState}">
                        ${renderPixelCatSvg(catState)}
                    </div>
                    <div class="progress-rail" role="progressbar" aria-label="${project.title} development status" ${pct !== null ? `aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100"` : 'aria-valuetext="' + project.status + '"'}>
                        <div class="progress-fill${pct === null ? ' is-indeterminate' : ''}" ${pct !== null ? `style="width: ${pct}%;"` : ''}></div>
                    </div>
                </div>
                ${milestonesHtml}
            </article>
        `;
    }

    document.addEventListener('DOMContentLoaded', () => {
        const containers = document.querySelectorAll('[data-currently-building]');
        if (!containers.length || !Array.isArray(window.PORTFOLIO_PROJECTS)) return;

        // Display active independent project(s) only (never employer/client projects)
        const activeIds = ['oyon-platform', 'scrimmate-suite'];
        const activeProjects = window.PORTFOLIO_PROJECTS.filter(
            (p) => p.type === 'independent' && activeIds.includes(p.id)
        );

        containers.forEach((container) => {
            const limit = parseInt(container.getAttribute('data-limit') || '2', 10);
            const list = activeProjects.slice(0, limit);
            container.innerHTML = list.map(renderTrackerCard).join('');
        });
    });
})();

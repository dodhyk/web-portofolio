/**
 * Theme System (Light / Dark / System), Mobile Navigation, and CV Modal
 */
(function () {
    const STORAGE_KEY = 'portfolio_theme_mode';
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    function resolveTheme(mode) {
        if (mode === 'light' || mode === 'dark') return mode;
        return mediaQuery.matches ? 'dark' : 'light';
    }

    function applyTheme(mode) {
        const resolved = resolveTheme(mode);
        document.documentElement.setAttribute('data-theme', resolved);
        document.documentElement.setAttribute('data-theme-mode', mode);

        document.querySelectorAll('[data-theme-option]').forEach((btn) => {
            const isSelected = btn.getAttribute('data-theme-option') === mode;
            btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        });
    }

    function getSavedMode() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === 'light' || saved === 'dark' || saved === 'system') return saved;
        } catch (e) {
            // Ignore storage errors
        }
        return 'system';
    }

    // Apply immediately to minimize flash
    applyTheme(getSavedMode());

    document.addEventListener('DOMContentLoaded', () => {
        applyTheme(getSavedMode());

        document.querySelectorAll('[data-theme-option]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.getAttribute('data-theme-option');
                try {
                    localStorage.setItem(STORAGE_KEY, mode);
                } catch (e) {
                    // Ignore storage errors
                }
                applyTheme(mode);
            });
        });

        mediaQuery.addEventListener('change', () => {
            if (getSavedMode() === 'system') {
                applyTheme('system');
            }
        });

        // Mobile Navigation Toggle
        const menuBtn = document.getElementById('mobile-menu-toggle');
        const navWrapper = document.getElementById('primary-nav-wrapper');
        if (menuBtn && navWrapper) {
            menuBtn.addEventListener('click', () => {
                const isOpen = navWrapper.classList.toggle('is-open');
                menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });
        }

        // CV Download Modal
        const cvModal = document.getElementById('cv-modal');
        const openCvButtons = document.querySelectorAll('[data-open-cv-modal]');
        const closeCvBtn = document.getElementById('cv-modal-close');

        function openModal() {
            if (!cvModal) return;
            cvModal.hidden = false;
            if (closeCvBtn) closeCvBtn.focus();
        }

        function closeModal() {
            if (!cvModal) return;
            cvModal.hidden = true;
        }

        openCvButtons.forEach((btn) => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openModal();
            });
        });

        if (closeCvBtn) {
            closeCvBtn.addEventListener('click', closeModal);
        }

        if (cvModal) {
            cvModal.addEventListener('click', (e) => {
                if (e.target === cvModal) closeModal();
            });
        }

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && cvModal && !cvModal.hidden) {
                closeModal();
            }
        });
    });
})();

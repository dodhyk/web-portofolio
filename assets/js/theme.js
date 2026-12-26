/**
 * BioShock Menu Selector & CV Download Modal
 */
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = Array.from(document.querySelectorAll('.rapture-menu a, .rapture-menu button'));
    if (menuItems.length > 0) {
        menuItems[0].classList.add('is-selected');
        menuItems.forEach((item) => {
            const activate = () => {
                menuItems.forEach((el) => el.classList.remove('is-selected'));
                item.classList.add('is-selected');
            };
            item.addEventListener('mouseenter', activate);
            item.addEventListener('focus', activate);
        });
    }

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

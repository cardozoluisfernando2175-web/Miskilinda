// Abrir modal al hacer clic o presionar Enter/Space en casilla
document.querySelectorAll('.casilla').forEach(casilla => {
    const modalId = casilla.dataset.modal;
    const modal = document.getElementById(modalId);

    const openModal = () => {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden'; // evitar scroll detrás del modal
        }
    };

    casilla.addEventListener('click', openModal);
    casilla.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openModal();
        }
    });
});

// Cerrar modal al hacer clic en overlay, botón o Escape
document.querySelectorAll('.modal').forEach(modal => {
    const closeButtons = modal.querySelectorAll('.modal-close');
    const overlay = modal.querySelector('.modal-overlay');

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeButtons.forEach(btn => {
        btn.addEventListener('click', closeModal);
    });

    overlay?.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });
});
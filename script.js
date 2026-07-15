// ============================================================
// Onde estão os africanos no futuro? — comportamento das janelas
// ============================================================
(function () {
  const overlay = document.getElementById('overlay');
  const clips = document.querySelectorAll('.clip[data-modal]');
  let activeModal = null;

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (activeModal) closeModal();
    modal.classList.add('active');
    overlay.classList.add('active');
    activeModal = modal;
    document.body.style.overflow = 'hidden';
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!activeModal) return;
    activeModal.classList.remove('active');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    activeModal = null;
  }

  clips.forEach(function (clip) {
    const id = clip.getAttribute('data-modal');

    clip.addEventListener('click', function () {
      openModal(id);
    });

    clip.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(id);
      }
    });
  });

  document.querySelectorAll('.modal-close').forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  overlay.addEventListener('click', closeModal);

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });
})();

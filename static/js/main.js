/* =============================================
   EventPro Admin — main.js
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  // ── Sidebar Toggle (mobile) ──────────────────
  const sidebar = document.getElementById('sidebar');
  const toggleBtn = document.getElementById('sidebarToggle');

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
      if (
        window.innerWidth <= 768 &&
        sidebar.classList.contains('open') &&
        !sidebar.contains(e.target) &&
        !toggleBtn.contains(e.target)
      ) {
        sidebar.classList.remove('open');
      }
    });
  }

  // ── Active nav item highlight ─────────────────
  const currentPath = window.location.pathname;
  document.querySelectorAll('.nav-item').forEach(link => {
    if (link.getAttribute('href') === currentPath) {
      link.classList.add('active');
    }
  });

  // ── Alert Auto-dismiss ────────────────────────
  document.querySelectorAll('.alert').forEach(alert => {
    setTimeout(() => {
      alert.style.transition = 'opacity .4s ease, transform .4s ease';
      alert.style.opacity = '0';
      alert.style.transform = 'translateY(-8px)';
      setTimeout(() => alert.remove(), 400);
    }, 4000);
  });

  // ── Stat card count-up animation ─────────────
  const countEls = document.querySelectorAll('.stat-value');
  countEls.forEach(el => {
    const target = parseInt(el.textContent.replace(/\D/g, ''), 10);
    if (isNaN(target) || target === 0) return;
    let start = 0;
    const duration = 900;
    const step = Math.ceil(target / (duration / 16));

    const counter = setInterval(() => {
      start += step;
      if (start >= target) {
        el.textContent = target.toLocaleString();
        clearInterval(counter);
      } else {
        el.textContent = start.toLocaleString();
      }
    }, 16);
  });

});

// ── Delete Modal ─────────────────────────────────
function confirmDelete(url, name) {
  const modal = document.getElementById('deleteModal');
  const targetEl = document.getElementById('deleteTarget');
  const confirmBtn = document.getElementById('deleteConfirmBtn');
  if (!modal) return;
  targetEl.textContent = name;
  confirmBtn.href = url;
  modal.classList.add('open');
}

function closeModal() {
  const modal = document.getElementById('deleteModal');
  if (modal) modal.classList.remove('open');
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
  const modal = document.getElementById('deleteModal');
  if (modal && e.target === modal) closeModal();
});

// Close modal on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});
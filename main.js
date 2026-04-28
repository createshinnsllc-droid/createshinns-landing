// ========== SAMPLE TAB SWITCHING ==========
window.switchTab = function(tab) {
  // Hide all content
  document.querySelectorAll('.sample-content').forEach(el => el.classList.add('hidden'));
  // Deactivate all tabs
  document.querySelectorAll('.sample-tab').forEach(el => el.classList.remove('active'));

  // Show selected
  const content = document.getElementById('sample-' + tab);
  if (content) content.classList.remove('hidden');

  // Activate clicked tab
  event.target.classList.add('active');
};

// ========== FAQ TOGGLE ==========
window.toggleFaq = function(id) {
  const item = document.getElementById(id);
  if (!item) return;
  document.querySelectorAll('.faq-item.open').forEach(el => {
    if (el.id !== id) el.classList.remove('open');
  });
  item.classList.toggle('open');
};

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // navbar height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ========== NAVBAR SCROLL ==========
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(5,5,7,0.95)';
    navbar.style.borderBottomColor = 'rgba(255,255,255,0.08)';
  } else {
    navbar.style.background = 'rgba(5,5,7,0.7)';
    navbar.style.borderBottomColor = 'rgba(255,255,255,0.05)';
  }
});

// ========== REVEAL ON SCROLL ==========
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.step-card, .deliverable-card, .pricing-card, .sample-container').forEach((el, i) => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = `all 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.06}s`;
  revealObserver.observe(el);
});

// ========== TYPING EFFECT ON PRODUCT PREVIEW ==========
const previewBody = document.querySelector('.preview-body');
if (previewBody) {
  const lines = previewBody.querySelectorAll('.preview-line');
  lines.forEach((line, i) => {
    line.style.opacity = '0';
    line.style.transform = 'translateX(-8px)';
    line.style.transition = `all 0.4s ease ${0.3 + i * 0.12}s`;
  });

  const previewObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        lines.forEach(line => {
          line.style.opacity = '1';
          line.style.transform = 'translateX(0)';
        });
        previewObserver.disconnect();
      }
    });
  }, { threshold: 0.3 });

  previewObserver.observe(previewBody);
}

console.log('CreateShinns — Ready');

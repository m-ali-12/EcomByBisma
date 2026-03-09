// =================== NAVIGATION ===================
const navItems = document.querySelectorAll('.nav-item[data-page]');
const pageSections = document.querySelectorAll('.page-section');
const sidebar = document.querySelector('.sidebar');
const overlay = document.querySelector('.overlay');
const hamburger = document.querySelector('.hamburger');

function navigateTo(pageId) {
  pageSections.forEach(s => s.classList.remove('active'));
  navItems.forEach(n => n.classList.remove('active'));
  const target = document.getElementById(pageId);
  const navItem = document.querySelector(`.nav-item[data-page="${pageId}"]`);
  if (target) target.classList.add('active');
  if (navItem) navItem.classList.add('active');
  // close mobile sidebar
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
  hamburger.classList.remove('open');
  // scroll top
  window.scrollTo(0, 0);
  // trigger progress bars if skills page
  if (pageId === 'skills') animateProgressBars();
  // trigger counters if home
  if (pageId === 'home') animateCounters();
}

navItems.forEach(item => {
  item.addEventListener('click', () => navigateTo(item.dataset.page));
});

// Hamburger
hamburger && hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  sidebar.classList.toggle('open');
  overlay.classList.toggle('active');
});

overlay && overlay.addEventListener('click', () => {
  hamburger.classList.remove('open');
  sidebar.classList.remove('open');
  overlay.classList.remove('active');
});

// =================== PROGRESS BARS ===================
function animateProgressBars() {
  const fills = document.querySelectorAll('.progress-fill[data-width]');
  setTimeout(() => {
    fills.forEach(fill => {
      fill.style.width = fill.dataset.width + '%';
    });
  }, 100);
}

// =================== COUNTERS ===================
function animateCounters() {
  const counters = document.querySelectorAll('[data-count]');
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.count);
    const duration = 1500;
    const step = target / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        counter.textContent = target + (counter.dataset.suffix || '');
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current) + (counter.dataset.suffix || '');
      }
    }, 16);
  });
}

// =================== CONTACT FORM ===================
const contactForm = document.getElementById('contactForm');
contactForm && contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const btn = contactForm.querySelector('button[type="submit"]');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✓ Message Sent!';
    btn.style.background = 'linear-gradient(135deg, #16a34a, #15803d)';
    contactForm.reset();
    setTimeout(() => {
      btn.textContent = 'Send Message';
      btn.style.background = '';
      btn.disabled = false;
    }, 3000);
  }, 1500);
});

// =================== INIT ===================
document.addEventListener('DOMContentLoaded', () => {
  navigateTo('home');
  animateCounters();
});

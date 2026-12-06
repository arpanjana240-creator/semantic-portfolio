const root = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const menuToggle = document.getElementById('menuToggle');
const mobileDrawer = document.getElementById('mobileDrawer');
const toast = document.getElementById('toast');
const emailAddress = 'Arpanjana240@gmail.com';

// Theme Management
function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('arpan-portfolio-theme', theme);
}

const savedTheme = localStorage.getItem('arpan-portfolio-theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

themeToggle.addEventListener('click', () => {
  const current = root.getAttribute('data-theme');
  applyTheme(current === 'dark' ? 'light' : 'dark');
});

// Mobile Navigation Drawer
menuToggle.addEventListener('click', () => {
  const isOpen = mobileDrawer.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.textContent = isOpen ? '✕' : '☰';
});

mobileDrawer.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileDrawer.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.textContent = '☰';
  });
});

// Project Filtering
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const match = category === 'all' || card.getAttribute('data-category') === category;
      card.classList.toggle('hidden', !match);
    });
  });
});

// Copy Email Helper
function copyEmail() {
  navigator.clipboard.writeText(emailAddress).then(() => {
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
  });
}

document.getElementById('copyEmailHero').addEventListener('click', copyEmail);
document.getElementById('copyEmailCard').addEventListener('click', copyEmail);

// Interactive Contact Form Payload Preview
const contactForm = document.getElementById('contactForm');
const payloadPreview = document.getElementById('payloadPreview');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const payload = {
    to: emailAddress,
    fromName: document.getElementById('senderName').value.trim(),
    fromEmail: document.getElementById('senderEmail').value.trim(),
    message: document.getElementById('senderMsg').value.trim(),
    timestamp: new Date().toISOString()
  };
  payloadPreview.textContent = JSON.stringify(payload, null, 2);
});

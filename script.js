
const profilePhoto = document.querySelector('.profile-photo');
const portraitFallback = document.querySelector('.portrait-fallback');
if (profilePhoto) {
  const showPhoto = () => {
    if (portraitFallback) portraitFallback.style.display = 'none';
  };
  const showFallback = () => {
    profilePhoto.style.display = 'none';
    if (portraitFallback) portraitFallback.style.display = 'flex';
  };
  if (profilePhoto.complete) {
    if (profilePhoto.naturalWidth > 0) showPhoto();
    else showFallback();
  } else {
    profilePhoto.addEventListener('load', showPhoto);
    profilePhoto.addEventListener('error', showFallback);
  }
}

const body = document.body;
const themeToggle = document.getElementById('themeToggle');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const progress = document.getElementById('scrollProgress');
const toast = document.getElementById('toast');

themeToggle.addEventListener('click', () => {
  body.classList.toggle('light');
  const light = body.classList.contains('light');
  themeToggle.textContent = light ? '◐' : '☼';
  themeToggle.setAttribute('aria-pressed', String(light));
  document.querySelector('meta[name="theme-color"]').content = light ? '#f7f7fc' : '#080812';
});
menuToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const filters = document.querySelectorAll('.filter');
const projects = document.querySelectorAll('.project');
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(item => item.classList.toggle('active', item === button));
  const filter = button.dataset.filter;
  projects.forEach(project => {
    project.hidden = filter !== 'all' && project.dataset.category !== filter;
  });
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
}, { passive: true });

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}
document.getElementById('copyEmail').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('ziadsabry311@gmail.com');
    showToast('Email copied to clipboard');
  } catch {
    showToast('Email: ziadsabry311@gmail.com');
  }
});
document.getElementById('year').textContent = new Date().getFullYear();

/* Smooth page transitions, sidebar controls, and theme persistence */

// helper
const q = (s, root=document) => root.querySelector(s);
const qa = (s, root=document) => Array.from(root.querySelectorAll(s));

document.addEventListener('DOMContentLoaded', () => {
  const navButtons = qa('.nav-btn');
  const pages = qa('.page');
  const sidebar = q('#sidebar');
  const mobileToggle = q('#mobileToggle');
  const themeToggle = q('#themeToggle');
  const YEAR = q('#year');

  // set footer year
  if (YEAR) YEAR.textContent = new Date().getFullYear();

  // restore theme from localStorage (default: dark)
  const saved = localStorage.getItem('staff_theme');
  if (saved === 'light') document.documentElement.classList.add('light-theme');

  // mark the default active button
  const setActiveButton = (targetId) => {
    navButtons.forEach(b => {
      if (b.dataset.target === targetId) b.classList.add('active');
      else b.classList.remove('active');
    });
  };

  // transition helper
  const showPage = (id) => {
    const current = qa('.page.is-active')[0];
    const target = q(`#${id}`);
    if (!target || current === target) return;

    // exit current
    current.classList.add('is-exiting');
    current.classList.remove('is-active');

    // after exit animation (match CSS timings)
    setTimeout(() => {
      current.classList.remove('is-exiting');
      current.classList.add('hidden');
      // show target
      target.classList.remove('hidden');
      target.classList.add('is-entering');
      setTimeout(() => {
        target.classList.add('show');
        target.classList.remove('is-entering');
        target.classList.add('is-active');
      }, 20);
    }, 220);

    setActiveButton(id);

    // if mobile, collapse sidebar
    if (window.innerWidth <= 900) sidebar.classList.remove('open');

    // focus main content for accessibility
    q('.content').focus();
  };

  // attach nav button clicks
  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.target;
      showPage(target);
    });
  });

  // mobile sidebar toggle
  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
    });
  }

  // theme toggle (persist)
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = document.documentElement.classList.toggle('light-theme');
      localStorage.setItem('staff_theme', isLight ? 'light' : 'dark');
    });
  }

  // Start with the main page active
  setActiveButton('main');
});


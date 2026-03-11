const body = document.body;

const trapFocus = (container, e) => {
  if (e.key !== 'Tab') return;
  const focusable = [...container.querySelectorAll('a,button,input,summary,[tabindex]:not([tabindex="-1"])')].filter(el => !el.disabled);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
};

document.querySelectorAll('[data-lang]').forEach((el) => {
  const btn = el.querySelector('.lang-btn');
  btn?.addEventListener('click', () => {
    const open = el.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (ev) => {
    if (!el.contains(ev.target)) {
      el.classList.remove('open');
      btn?.setAttribute('aria-expanded', 'false');
    }
  });
});

const drawer = document.getElementById('drawer');
const burger = document.querySelector('.burger');
const drawerPanel = drawer?.querySelector('.drawer-panel');
const closeDrawerBtn = drawer?.querySelector('.drawer-close');

const closeDrawer = () => {
  drawer?.classList.remove('open');
  burger?.setAttribute('aria-expanded', 'false');
  drawer?.setAttribute('aria-hidden', 'true');
  body.classList.remove('lock');
};
const openDrawer = () => {
  drawer?.classList.add('open');
  drawer?.setAttribute('aria-hidden', 'false');
  burger?.setAttribute('aria-expanded', 'true');
  body.classList.add('lock');
  closeDrawerBtn?.focus();
};

burger?.addEventListener('click', openDrawer);
closeDrawerBtn?.addEventListener('click', closeDrawer);
drawer?.addEventListener('click', (e) => { if (e.target === drawer) closeDrawer(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    closePrivacy();
  }
  if (drawer?.classList.contains('open')) trapFocus(drawerPanel, e);
  if (modal?.classList.contains('open')) trapFocus(modalPanel, e);
});

drawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));

const modal = document.getElementById('privacy');
const modalPanel = modal?.querySelector('.modal-panel');
const openers = document.querySelectorAll('[data-open-privacy]');
const closeBtns = document.querySelectorAll('[data-close-privacy], .modal-x');
const openPrivacy = () => {
  modal?.classList.add('open');
  modal?.setAttribute('aria-hidden', 'false');
  body.classList.add('lock');
  modal?.querySelector('.modal-x')?.focus();
};
const closePrivacy = () => {
  modal?.classList.remove('open');
  modal?.setAttribute('aria-hidden', 'true');
  body.classList.remove('lock');
};
openers.forEach(b => b.addEventListener('click', (e) => { e.preventDefault(); openPrivacy(); }));
closeBtns.forEach(b => b.addEventListener('click', closePrivacy));
modal?.addEventListener('click', (e) => { if (e.target === modal) closePrivacy(); });

document.querySelectorAll('.faq-list details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.faq-list details').forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

document.querySelectorAll('form').forEach((f) => f.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thanks. Registration received.');
}));

const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.transform = 'translateY(0)';
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.card,.viz-card,.timeline-card,.compare-card,.risk-matrix,.form-card').forEach((el) => {
  el.style.transform = 'translateY(14px)';
  el.style.transition = 'transform .45s ease';
  io.observe(el);
});

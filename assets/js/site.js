(() => {
  'use strict';
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const body = document.body;

  // Sticky mobile navigation.
  const toggle = $('.menu-toggle');
  const mobile = $('.mobile-nav');
  const closeMenu = () => {
    if (!toggle || !mobile) return;
    toggle.setAttribute('aria-expanded','false');
    toggle.setAttribute('aria-label','Open navigation');
    mobile.classList.remove('open');
    mobile.setAttribute('aria-hidden','true');
  };
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    mobile.classList.toggle('open', open);
    mobile.setAttribute('aria-hidden', String(!open));
  });
  $$('.mobile-link').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  // Reverse-on-scroll reveal: elements animate in on entering the viewport and return to
  // their individual starting pose when leaving it. They can replay in either scroll direction.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = $$('[data-reveal]');
  revealItems.forEach(el => {
    const delay = Number(el.dataset.delay);
    if (Number.isFinite(delay) && el.dataset.delay !== undefined) el.style.setProperty('--delay', `${Math.min(delay, 500)}ms`);
  });
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const el = entry.target;
        if (entry.isIntersecting) {
          el.classList.add('is-visible');
          el.dataset.revealState = 'visible';
        } else {
          el.classList.remove('is-visible');
          el.dataset.revealState = 'hidden';
        }
      });
    }, {threshold: 0.13, rootMargin: '0px 0px -8% 0px'});
    revealItems.forEach(el => io.observe(el));
  } else {
    revealItems.forEach(el => el.classList.add('is-visible'));
  }

  // Stagger the first-time children of marked groups without requiring a framework.
  $$('[data-stagger]').forEach(group => {
    const children = [...group.children];
    children.forEach((child, index) => {
      if (!child.hasAttribute('data-reveal')) child.setAttribute('data-reveal','rise');
      child.style.setProperty('--delay', `${Math.min(index * 90, 450)}ms`);
    });
  });

  // Scroll progress and back-to-top control.
  const progress = $('.scroll-progress span');
  const backTop = $('.back-top');
  let ticking = false;
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    if (progress) progress.style.width = `${pct}%`;
    backTop?.classList.toggle('visible', window.scrollY > 500);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(updateScroll); ticking = true; }
  }, {passive:true});
  updateScroll();
  backTop?.addEventListener('click', () => window.scrollTo({top:0, behavior: reduceMotion ? 'auto' : 'smooth'}));
  $$('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

  // Friendly demo feedback; no form data is sent or stored.
  const toast = $('.toast');
  let toastTimer;
  const showToast = message => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 3200);
  };
  $$('[data-demo-play]').forEach(btn => btn.addEventListener('click', () => showToast('Video preview slot — approved introduction video will be added after approval.')));
  $$('[data-demo-form]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    showToast('Demo only: your message has not been sent or stored.');
    form.reset();
  }));
  $$('[data-placeholder-link]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); showToast('The official referral URL will be added after it is supplied and verified.'); }));

  // Demo assistant: FAQ content only, no external service or personalised financial guidance.
  const chat = $('.chat-panel');
  const openChat = () => { chat?.classList.add('open'); chat?.setAttribute('aria-hidden','false'); };
  const closeChat = () => { chat?.classList.remove('open'); chat?.setAttribute('aria-hidden','true'); };
  $$('[data-chat-open]').forEach(btn => btn.addEventListener('click', openChat));
  $('[data-chat-close]')?.addEventListener('click', closeChat);
  const answers = [
    [/official|information/i, 'Visit the official XAB Club website and review its latest terms, policies and platform documentation.'],
    [/register|registration/i, 'Use the referral URL or QR code on the Join My Team page only after confirming that it opens the official registration destination.'],
    [/profit|guarantee|income|return/i, 'No. Trading and affiliate rewards involve risks and are not guaranteed. Review the official terms and make independent decisions.'],
    [/contact|support|question/i, 'Use the contact form or the verified WhatsApp and email details listed on the Contact & Support page.'],
  ];
  $$('[data-chat-question]').forEach(btn => btn.addEventListener('click', () => {
    const question = btn.dataset.chatQuestion || '';
    const match = answers.find(([pattern]) => pattern.test(question));
    const output = $('.chat-answer');
    if (output) output.textContent = match ? match[1] : 'Please review the official XAB Club documentation or contact the team for current information.';
  }));

  // Referral copy control remains disabled until the owner supplies the real link.
  $('[data-copy-referral]')?.addEventListener('click', async () => {
    showToast('Referral URL is not configured yet.');
  });

  // FAQ plus marker state is handled by native details/summary; keep only one open at once.
  const details = $$('details');
  details.forEach(item => item.addEventListener('toggle', () => {
    if (item.open) details.filter(other => other !== item).forEach(other => { other.open = false; });
  }));
})();

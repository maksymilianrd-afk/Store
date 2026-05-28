/* ============================================================
   DeskPaws — theme.js
   ============================================================ */

'use strict';

/* === SCROLL ANIMATIONS === */
function initScrollAnimations() {
  const els = document.querySelectorAll('.fade-up, .fade-in, .fade-left, .fade-right');
  if (!els.length || !('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
  );
  els.forEach(el => io.observe(el));
}

/* === STICKY HEADER SHADOW === */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', update, { passive: true });
}

/* === STICKY MOBILE BAR === */
function initStickyBar() {
  const bar = document.querySelector('.sticky-bar');
  if (!bar) return;
  const trigger = (document.querySelector('.hero')?.offsetHeight ?? 400) * 0.65;
  const update = () => bar.classList.toggle('is-visible', window.scrollY > trigger);
  window.addEventListener('scroll', update, { passive: true });
}

/* === FAQ ACCORDION === */
function initAccordion() {
  document.querySelectorAll('.faq__item').forEach(item => {
    const btn = item.querySelector('.faq__q');
    if (!btn) return;
    btn.setAttribute('aria-expanded', 'false');
    btn.addEventListener('click', () => {
      const open = item.classList.contains('is-open');
      // Close all
      document.querySelectorAll('.faq__item.is-open').forEach(i => {
        i.classList.remove('is-open');
        i.querySelector('.faq__q')?.setAttribute('aria-expanded', 'false');
      });
      if (!open) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* === SMOOTH SCROLL FOR ANCHOR LINKS === */
function initSmoothScroll() {
  document.addEventListener('click', e => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const id = link.getAttribute('href');
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    const headerH = document.querySelector('.site-header')?.offsetHeight ?? 0;
    const y = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
    window.scrollTo({ top: y, behavior: 'smooth' });
  });
}

/* === INIT === */
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initStickyHeader();
  initStickyBar();
  initAccordion();
  initSmoothScroll();
});

(() => {
  'use strict';
  const nodes = [...document.querySelectorAll('[data-vi]')];
  const labels = [...document.querySelectorAll('[data-vi-label]')];
  const english = new Map(nodes.map(node => [node, node.innerHTML]));
  const englishLabels = new Map(labels.map(node => [node, node.getAttribute('aria-label')]));
  const descriptions = {
    en: 'Nguyen Dinh Nhat Truong — backend systems, full-stack applications and applied AI. Projects, experience and contact information.',
    vi: 'Nguyễn Đình Nhật Trường — phát triển backend, ứng dụng web và AI. Khám phá dự án, kinh nghiệm, học vấn và thông tin liên hệ.'
  };
  function setLanguage(language) {
    const lang = language === 'vi' ? 'vi' : 'en';
    document.documentElement.lang = lang;
    nodes.forEach(node => {
      if (lang === 'en') node.innerHTML = english.get(node);
      else node.textContent = node.dataset.vi.replace(/\\n/g, '\n');
    });
    labels.forEach(node => node.setAttribute('aria-label', lang === 'vi' ? node.dataset.viLabel : englishLabels.get(node)));
    document.querySelectorAll('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === lang)));
    document.title = lang === 'vi' ? 'Nhật Trường — Phát triển phần mềm' : 'Nhat Truong — Software Developer';
    document.querySelector('meta[name="description"]').content = descriptions[lang];
    try { localStorage.setItem('portfolio-language', lang); } catch { /* Switching works even if storage is blocked. */ }
  }
  document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  let saved = 'en';
  try { saved = localStorage.getItem('portfolio-language') || 'en'; } catch { /* Use English by default. */ }
  setLanguage(saved);
  document.getElementById('year').textContent = new Date().getFullYear();
})();

document.addEventListener('DOMContentLoaded', function () {
  var root = document.querySelector('[data-guide-root]');
  if (!root) return;

  var input = root.querySelector('[data-guide-search-input]');
  var status = root.querySelector('[data-guide-search-status]');
  var empty = root.querySelector('[data-guide-empty]');
  var sections = Array.prototype.slice.call(root.querySelectorAll('[data-guide-section]'));
  var links = Array.prototype.slice.call(root.querySelectorAll('[data-guide-link]'));
  var toc = root.querySelector('[data-guide-toc]');
  var tocButton = root.querySelector('[data-guide-toc-button]');
  var topButton = root.querySelector('[data-guide-top]');
  var lightbox = root.querySelector('[data-guide-lightbox-dialog]');
  var lightboxImage = lightbox ? lightbox.querySelector('img') : null;
  var lightboxClose = lightbox ? lightbox.querySelector('[data-guide-lightbox-close]') : null;
  var lastLightboxTrigger = null;

  function normalize(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .trim();
  }

  function setActiveLink(id) {
    links.forEach(function (link) {
      var active = link.getAttribute('href') === '#' + id;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function searchGuide() {
    var query = normalize(input.value);
    var visible = 0;
    sections.forEach(function (section) {
      var matches = !query || normalize(section.textContent).indexOf(query) !== -1;
      section.hidden = !matches;
      if (matches) visible += 1;
    });
    links.forEach(function (link) {
      var section = document.getElementById(link.getAttribute('href').slice(1));
      link.parentElement.hidden = Boolean(section && section.hidden);
    });
    empty.hidden = visible !== 0;
    status.textContent = query ? visible + ' mục phù hợp' : '';
  }

  if (input) input.addEventListener('input', searchGuide);

  if (tocButton && toc) {
    tocButton.addEventListener('click', function () {
      var open = toc.classList.toggle('is-open');
      tocButton.setAttribute('aria-expanded', String(open));
    });
    links.forEach(function (link) {
      link.addEventListener('click', function () {
        toc.classList.remove('is-open');
        tocButton.setAttribute('aria-expanded', 'false');
      });
    });
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    }, { rootMargin: '-18% 0px -68% 0px', threshold: 0 });
    sections.forEach(function (section) { observer.observe(section); });
  }

  function updateTopButton() {
    if (topButton) topButton.classList.toggle('is-visible', window.scrollY > 700);
  }

  if (topButton) {
    window.addEventListener('scroll', updateTopButton, { passive: true });
    updateTopButton();
    topButton.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    lightboxImage.removeAttribute('src');
    if (lastLightboxTrigger) lastLightboxTrigger.focus();
  }

  root.querySelectorAll('[data-guide-lightbox]').forEach(function (button) {
    button.addEventListener('click', function () {
      if (!lightbox || !lightboxImage) return;
      var image = button.querySelector('img');
      lastLightboxTrigger = button;
      lightboxImage.src = image.currentSrc || image.src;
      lightboxImage.alt = image.alt;
      lightbox.hidden = false;
      lightboxClose.focus();
    });
  });

  if (lightbox) {
    lightbox.addEventListener('click', function (event) {
      if (event.target === lightbox) closeLightbox();
    });
    lightboxClose.addEventListener('click', closeLightbox);
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeLightbox();
    });
  }
});
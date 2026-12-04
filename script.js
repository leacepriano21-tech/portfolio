// Mobile navigation and the screenshot lightbox. The page works without this
// script; it only adds the menu toggle and the enlarged image viewer.

(() => {
  // ----- Mobile navigation -----
  // Without this class styles.css keeps the links visible on small screens;
  // with it they collapse behind the menu button.
  document.documentElement.classList.add('js');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
  }

  // ----- Lightbox -----
  const dialog = document.getElementById('lightbox');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const img = dialog.querySelector('.lightbox-img');
  const caption = dialog.querySelector('.lightbox-caption');
  const count = dialog.querySelector('.lightbox-count');
  let items = [];
  let index = 0;
  let opener = null;

  function show(i) {
    index = (i + items.length) % items.length;
    const shot = items[index];
    const source = shot.querySelector('img');
    img.src = source.currentSrc || source.src;
    img.alt = source.alt;
    caption.textContent = shot.dataset.caption || source.alt;
    count.textContent = `${index + 1} / ${items.length}`;
  }

  document.querySelectorAll('.gallery').forEach((gallery) => {
    const shots = Array.from(gallery.querySelectorAll('.shot'));
    shots.forEach((shot, i) => {
      shot.setAttribute('aria-label', `Enlarge: ${shot.dataset.caption || ''}`);
      shot.addEventListener('click', () => {
        items = shots;
        opener = shot;
        show(i);
        dialog.showModal();
      });
    });
  });

  // A click anywhere except the image, its caption and the controls closes the
  // viewer, including the dark area beside a narrow (phone) screenshot.
  dialog.addEventListener('click', (e) => {
    const action = e.target.closest('[data-lb]')?.dataset.lb;
    if (action === 'prev') show(index - 1);
    else if (action === 'next') show(index + 1);
    else if (action === 'close' || !e.target.closest('.lightbox-img, .lightbox-caption, .lightbox-controls')) dialog.close();
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(index - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(index + 1); }
  });

  dialog.addEventListener('close', () => { if (opener) opener.focus(); });
})();

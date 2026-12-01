// Leave every screen available when JavaScript is disabled or the page is printed.
for (const gallery of document.querySelectorAll('[data-gallery-preview]')) {
  const cards = [...gallery.children].filter(card => card.matches('.screen-wrap, .screen-card'));
  const selected = new Set(gallery.dataset.galleryPreview.split(',').map(Number));
  if (cards.length <= selected.size) continue;
  const kind = gallery.dataset.galleryKind;
  gallery.id = kind + '-screen-gallery';
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'gallery-preview-toggle';
  button.setAttribute('aria-controls', gallery.id);
  function expand(showAll) {
    cards.forEach((card, index) => card.classList.toggle('outside-gallery-preview', !showAll && !selected.has(index)));
    button.setAttribute('aria-expanded', String(showAll));
    button.textContent = showAll ? 'Show selected screens' : 'View all ' + cards.length + ' ' + kind + ' screens';
  }
  button.addEventListener('click', () => expand(button.getAttribute('aria-expanded') === 'false'));
  gallery.before(button);
  expand(false);
}

// Galleries: pictures open large, with arrow keys, swipes and Esc. Without this script they are plain links.
(() => {
  const links = [...document.querySelectorAll('a[data-gallery]')];
  if (!links.length) return;

  const box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Picture');
  box.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="close" aria-label="Close">×</button>' +
    '<button class="prev" aria-label="Previous">‹</button>' +
    '<button class="next" aria-label="Next">›</button>';
  document.body.appendChild(box);
  const img = box.querySelector('img'), caption = box.querySelector('figcaption');
  let group = [], index = 0, opener = null;

  const show = i => {
    index = (i + group.length) % group.length;
    const a = group[index];
    img.src = a.href;
    img.alt = a.dataset.caption || '';
    caption.textContent = a.dataset.caption || '';
    box.querySelector('.prev').hidden = box.querySelector('.next').hidden = group.length < 2;
  };
  const close = () => {
    box.classList.remove('open');
    document.body.style.overflow = '';
    if (opener) opener.focus();
  };

  links.forEach(a => a.addEventListener('click', ev => {
    ev.preventDefault();
    group = links.filter(l => l.dataset.gallery === a.dataset.gallery);
    opener = a;
    show(group.indexOf(a));
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    box.querySelector('.close').focus();
  }));
  box.querySelector('.close').onclick = close;
  box.querySelector('.prev').onclick = () => show(index - 1);
  box.querySelector('.next').onclick = () => show(index + 1);
  box.addEventListener('click', ev => { if (ev.target === box) close(); });
  document.addEventListener('keydown', ev => {
    if (!box.classList.contains('open')) return;
    if (ev.key === 'Escape') close();
    if (ev.key === 'ArrowLeft') show(index - 1);
    if (ev.key === 'ArrowRight') show(index + 1);
  });
  let startX = null;
  box.addEventListener('touchstart', ev => { startX = ev.touches[0].clientX; }, {passive: true});
  box.addEventListener('touchend', ev => {
    if (startX === null) return;
    const dx = ev.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) show(index + (dx < 0 ? 1 : -1));
    startX = null;
  });
})();

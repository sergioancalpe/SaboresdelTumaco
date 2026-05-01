export function initCursor() {
  const out = document.getElementById('cursor-outer');
  const inn = document.getElementById('cursor-inner');
  const anc = document.getElementById('cursor-anchor');

  let mx = window.innerWidth / 2;
  let my = window.innerHeight / 2;
  let ox = mx;
  let oy = my;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    inn.style.left = mx + 'px';
    inn.style.top  = my + 'px';
    anc.style.left = mx + 'px';
    anc.style.top  = (my - 2) + 'px';

    const hero = document.getElementById('ocean-scene');
    if (hero) {
      const r = hero.getBoundingClientRect();
      document.body.classList.toggle('c-hero',
        my >= r.top && my <= r.bottom && mx >= r.left && mx <= r.right
      );
    }
  });

  (function loop() {
    ox += (mx - ox) * .11;
    oy += (my - oy) * .11;
    out.style.left = ox + 'px';
    out.style.top  = oy + 'px';
    requestAnimationFrame(loop);
  })();

  document.addEventListener('mouseover', e => {
    if (e.target.closest('a,button,.producto-card'))
      document.body.classList.add('c-hover');
  });

  document.addEventListener('mouseout', e => {
    if (e.target.closest('a,button,.producto-card'))
      document.body.classList.remove('c-hover');
  });
}

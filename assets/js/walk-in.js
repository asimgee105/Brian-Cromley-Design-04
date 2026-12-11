(() => {
  'use strict';
  const canvas = document.querySelector('.walkin-canvas');
  const stage = document.querySelector('[data-walk-stage]');
  const loader = document.querySelector('[data-experience-loader]');
  const label = document.querySelector('[data-walk-label]');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const atlas = new Image();
  atlas.src = 'assets/images/brian-walk-atlas.png';

  let alreadyPlayed = false;
  try { alreadyPlayed = sessionStorage.getItem('brian-walk-intro-v1') === 'done'; } catch (_) {}
  if (loader && !alreadyPlayed && !prefersReduced) loader.classList.add('is-active');

  const hideLoader = () => {
    if (!loader) return;
    loader.classList.add('is-leaving');
    window.setTimeout(() => loader.remove(), 1000);
  };

  const drawFrame = (index) => {
    if (!canvas || !atlas.complete || !atlas.naturalWidth) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    const cols = 4, rows = 2;
    const frameW = atlas.naturalWidth / cols;
    const frameH = atlas.naturalHeight / rows;
    const col = index % cols, row = Math.floor(index / cols);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Draw each square frame without stretching; keep the feet on the reflective stage.
    const target = Math.min(canvas.width * 0.97, canvas.height * 0.91);
    const dx = (canvas.width - target) / 2;
    const dy = canvas.height - target - 8;
    ctx.drawImage(atlas, col * frameW, row * frameH, frameW, frameH, dx, dy, target, target);
  };

  const finishWalk = () => {
    drawFrame(7);
    stage?.classList.remove('walk-moving');
    stage?.classList.add('walk-settled');
    if (label) label.textContent = 'WELCOME';
    try { sessionStorage.setItem('brian-walk-intro-v1', 'done'); } catch (_) {}
  };

  const playWalk = () => {
    if (!canvas || !stage) return;
    stage.classList.add('walk-ready');
    if (prefersReduced || alreadyPlayed) {
      finishWalk();
      return;
    }
    stage.classList.add('walk-moving');
    if (label) label.textContent = 'APPROACHING';
    const frames = [0, 1, 2, 3, 4, 5, 6, 7];
    const durations = [300, 290, 300, 310, 320, 330, 420, 520];
    let frame = 0;
    let start = null;
    let lastChange = 0;
    drawFrame(0);
    const animate = (time) => {
      if (start === null) start = time;
      const elapsed = time - start;
      if (frame < frames.length - 1 && elapsed - lastChange >= durations[frame]) {
        lastChange = elapsed;
        frame += 1;
        drawFrame(frames[frame]);
        if (frame === 6 && label) label.textContent = 'ARRIVING';
      }
      if (frame < frames.length - 1) {
        requestAnimationFrame(animate);
      } else {
        // Keep the last, upright frame visible; do not loop the walk.
        finishWalk();
      }
    };
    requestAnimationFrame(animate);
  };

  if (!canvas || !stage) {
    hideLoader();
    return;
  }

  atlas.addEventListener('load', () => {
    if (prefersReduced || alreadyPlayed) {
      drawFrame(7);
      stage.classList.add('walk-ready', 'walk-settled');
      if (label) label.textContent = 'WELCOME';
      hideLoader();
      return;
    }
    drawFrame(0);
    // Short brand-first loading moment, then the businessman makes his approach.
    window.setTimeout(() => {
      hideLoader();
      window.setTimeout(playWalk, 460);
    }, 1450);
  }, { once: true });

  atlas.addEventListener('error', () => {
    const fallback = document.querySelector('.walkin-fallback');
    if (fallback) fallback.style.display = 'block';
    stage.classList.add('walk-ready', 'walk-settled');
    hideLoader();
  }, { once: true });
})();

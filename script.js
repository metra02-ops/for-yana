// === Снежинки ===
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
let W, H, flakes = [];

function resize() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function initFlakes() {
  flakes = [];
  const count = Math.min(110, Math.floor((W * H) / 11000));
  for (let i = 0; i < count; i++) {
    flakes.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2.6 + 0.6,
      speed: Math.random() * 0.7 + 0.3,
      drift: Math.random() * 0.5 - 0.25,
      alpha: Math.random() * 0.45 + 0.3,
      phase: Math.random() * Math.PI * 2,
      tint: Math.random() < 0.5 ? 'pink' : 'white'
    });
  }
}

resize();
initFlakes();
window.addEventListener('resize', () => {
  resize();
  initFlakes();
});

let t = 0;
function animate() {
  ctx.clearRect(0, 0, W, H);
  t += 0.01;

  for (const f of flakes) {
    f.y += f.speed;
    f.x += f.drift + Math.sin(t + f.phase) * 0.35;

    if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
    if (f.x > W + 10) f.x = -10;
    if (f.x < -10) f.x = W + 10;

    const twinkle = 0.75 + 0.25 * Math.sin(t * 2 + f.phase);

    if (f.tint === 'pink') {
      ctx.shadowColor = 'rgba(231, 90, 141, 0.55)';
      ctx.shadowBlur = f.r * 4;
      ctx.fillStyle = `rgba(255, 158, 196, ${f.alpha * twinkle})`;
    } else {
      ctx.shadowColor = 'rgba(255, 255, 255, 0.9)';
      ctx.shadowBlur = f.r * 3;
      ctx.fillStyle = `rgba(255, 255, 255, ${f.alpha * twinkle})`;
    }

    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.shadowBlur = 0;
  requestAnimationFrame(animate);
}
animate();

// === Конверт и письмо ===
const envelopeWrap = document.getElementById('envelopeWrap');
const letter = document.getElementById('letter');

let opened = false;

function openEnvelope() {
  if (opened) return;
  opened = true;

  envelopeWrap.classList.add('opened');

  // Показываем письмо после того, как конверт раскрылся и письмо «выдвинулось»
  setTimeout(() => {
    letter.classList.add('visible');
    setTimeout(() => {
      letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 200);
  }, 1100);
}

envelopeWrap.addEventListener('click', openEnvelope);
envelopeWrap.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    openEnvelope();
  }
});
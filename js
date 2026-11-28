import './style.css';

const noBtn = document.getElementById('no-btn');
if (!noBtn) throw new Error('Добавь id="no-btn" к кнопке Нет');

let homeX = 0, homeY = 0;
let x = 0, y = 0, vx = 0, vy = 0;
let mx = -9999, my = -9999;
let angle = 0;

const R = 55;

let ph = null;

function updateHome() {
  if (ph) {
    const r = ph.getBoundingClientRect();
    homeX = r.left;
    homeY = r.top;
  }
}

function init() {
  const r = noBtn.getBoundingClientRect();
  homeX = x = r.left;
  homeY = y = r.top;

  ph = document.createElement('div');
  ph.style.cssText = `width:${noBtn.offsetWidth}px;height:${noBtn.offsetHeight}px;flex-shrink:0;display:${getComputedStyle(noBtn).display};margin:${getComputedStyle(noBtn).margin};`;
  noBtn.parentNode.insertBefore(ph, noBtn);

  noBtn.style.cssText = `position:fixed;left:${x}px;top:${y}px;margin:0;transition:none;z-index:9999;`;
}

function isOverHome(cx, cy) {
  return cx >= homeX && cx <= homeX + noBtn.offsetWidth &&
         cy >= homeY && cy <= homeY + noBtn.offsetHeight;
}

function loop() {
  updateHome();
  
  const hovering = isOverHome(mx, my);
  let tx, ty;

  if (hovering) {
    angle += 0.18;
    tx = mx + Math.cos(angle) * R - noBtn.offsetWidth / 2;
    ty = my + Math.sin(angle) * R - noBtn.offsetHeight / 2;
  } else {
    angle = 0;
    tx = homeX;
    ty = homeY;
  }

  vx += (tx - x) * 0.18;
  vy += (ty - y) * 0.18;
  vx *= 0.72;
  vy *= 0.72;
  x += vx;
  y += vy;

  noBtn.style.left = x + 'px';
  noBtn.style.top = y + 'px';

  requestAnimationFrame(loop);
}

function updateTouchPos(e) {
  if (e.touches && e.touches.length > 0) {
    mx = e.touches[0].clientX;
    my = e.touches[0].clientY;
  }
}

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
document.addEventListener('touchmove', updateTouchPos, { passive: true });
document.addEventListener('touchstart', updateTouchPos, { passive: true });
document.addEventListener('touchend', () => { mx = -9999; my = -9999; });

window.addEventListener('resize', () => {
  updateHome();
});

init();
loop();

// Hero Section Animated Background (Particles)
const canvas = document.createElement('canvas');
canvas.id = 'particles-canvas';
document.getElementById('hero-bg').appendChild(canvas);

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = document.querySelector('.hero-section').offsetHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Particle System
const particles = [];
const colors = ['#00eaff', '#a259ff', '#00ffb2'];
const numParticles = 60;
for (let i = 0; i < numParticles; i++) {
  particles.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 2.5 + 1.5,
    dx: (Math.random() - 0.5) * 0.7,
    dy: (Math.random() - 0.5) * 0.7,
    color: colors[Math.floor(Math.random() * colors.length)]
  });
}
function drawParticles() {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const p of particles) {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, 2 * Math.PI);
    ctx.fillStyle = p.color;
    ctx.shadowColor = p.color;
    ctx.shadowBlur = 16;
    ctx.fill();
  }
}
function updateParticles() {
  for (const p of particles) {
    p.x += p.dx;
    p.y += p.dy;
    if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.dy *= -1;
  }
}
function animateParticles() {
  drawParticles();
  updateParticles();
  requestAnimationFrame(animateParticles);
}
animateParticles();

// Glitch Text Animation (already handled by CSS)
// Add more JS for interactivity as sections are built

 
const cursor = document.getElementById('cursor');
document.addEventListener('mousemove', (e) => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
});

 
const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

for (let i = 0; i < 150; i++) {
  stars.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5,
    d: Math.random() * 0.5
  });
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    ctx.moveTo(s.x, s.y);
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2, true);
  }
  ctx.fill();
  moveStars();
}

let angle = 0;
function moveStars() {
  angle += 0.001;
  for (let i = 0; i < stars.length; i++) {
    const s = stars[i];
    s.y += Math.cos(angle + s.d) + 0.1;
    s.x += Math.sin(angle) * 0.2;

    if (s.x > canvas.width + 2 || s.x < -2 || s.y > canvas.height) {
      stars[i] = {
        x: Math.random() * canvas.width,
        y: -10,
        r: s.r,
        d: s.d
      };
    }
  }
}

function animateStars() {
  drawStars();
  requestAnimationFrame(animateStars);
}
animateStars();

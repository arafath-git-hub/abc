
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let petals = [];
let stars = [];
let hearts = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Stars
for (let i = 0; i < 120; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random()
    });
}

// Rose petals
function createPetal() {
    return {
        x: Math.random() * canvas.width,
        y: -30,
        size: Math.random() * 12 + 8,
        speed: Math.random() * 1.5 + 0.8,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 3 - 1.5,
        drift: Math.random() * 1.5 - 0.75
    };
}

for (let i = 0; i < 30; i++) {
    let p = createPetal();
    p.y = Math.random() * canvas.height;
    petals.push(p);
}

// Floating hearts
function createHeart() {
    return {
        x: Math.random() * canvas.width,
        y: canvas.height + 30,
        size: Math.random() * 15 + 12,
        speed: Math.random() * 1.2 + 0.5,
        rotation: Math.random() * 40 - 20,
        drift: Math.random() * 1.5 - 0.75,
        opacity: Math.random() * 0.5 + 0.4
    };
}

for (let i = 0; i < 18; i++) {
    hearts.push(createHeart());
}

// Draw 3D-style heart
function drawHeart(h) {
    ctx.save();

    ctx.translate(h.x, h.y);
    ctx.rotate(h.rotation * Math.PI / 180);
    ctx.scale(h.size / 25, h.size / 25);

    ctx.globalAlpha = h.opacity;

    let gradient = ctx.createLinearGradient(-20, -20, 20, 25);
    gradient.addColorStop(0, "#fff0f7");
    gradient.addColorStop(0.35, "#ff8fbd");
    gradient.addColorStop(0.7, "#ff3d8c");
    gradient.addColorStop(1, "#a90050");

    ctx.fillStyle = gradient;
    ctx.shadowBlur = 25;
    ctx.shadowColor = "#ff4d9b";

    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.bezierCurveTo(-45, -5, -25, -30, 0, -12);
    ctx.bezierCurveTo(25, -30, 45, -5, 0, 22);
    ctx.fill();

    // Glossy highlight
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.beginPath();
    ctx.ellipse(-9, -10, 5, 9, -0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);

    let gradient = ctx.createLinearGradient(-10, -10, 10, 10);
    gradient.addColorStop(0, "#ffe2ef");
    gradient.addColorStop(0.5, "#ff78ad");
    gradient.addColorStop(1, "#bd245d");

    ctx.fillStyle = gradient;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff4d91";

    ctx.beginPath();
    ctx.ellipse(0, 0, p.size / 2, p.size, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Glowing stars
    stars.forEach(s => {
        s.alpha += (Math.random() - 0.5) * 0.04;
        s.alpha = Math.max(0.2, Math.min(1, s.alpha));

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,220,240,${s.alpha})`;
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ff91c4";
        ctx.fill();
    });

    // Falling petals
    petals.forEach((p, i) => {
        p.y += p.speed;
        p.x += p.drift + Math.sin(p.y * 0.015) * 0.5;
        p.rotation += p.rotationSpeed;

        drawPetal(p);

        if (p.y > canvas.height + 40) {
            petals[i] = createPetal();
        }
    });

    // Floating hearts
    hearts.forEach((h, i) => {
        h.y -= h.speed;
        h.x += h.drift + Math.sin(h.y * 0.02) * 0.6;
        h.rotation += 0.3;

        drawHeart(h);

        if (h.y < -50) {
            hearts[i] = createHeart();
        }
    });

    requestAnimationFrame(animate);
}

animate();

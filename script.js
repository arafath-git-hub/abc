
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let stars = [];
let petals = [];
let hearts = [];
let fireworks = [];
let frame = 0;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// STARS
for (let i = 0; i < 120; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random()
    });
}

// PETALS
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
    const p = createPetal();
    p.y = Math.random() * canvas.height;
    petals.push(p);
}

// HEARTS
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

// FIREWORK COLORS
const colors = [
    "#ff5ca8",
    "#ffb6d5",
    "#ffffff",
    "#ffd166",
    "#ff79c6",
    "#dba6ff"
];

// CREATE FIREWORK
function createFirework() {
    const x = Math.random() * canvas.width * 0.8
        + canvas.width * 0.1;

    const y = Math.random() * canvas.height * 0.45
        + canvas.height * 0.08;

    const color = colors[
        Math.floor(Math.random() * colors.length)
    ];

    const particles = [];

    for (let i = 0; i < 90; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1.5;

        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            radius: Math.random() * 2.5 + 1
        });
    }

    fireworks.push({
        particles,
        color
    });
}

// DRAW HEART
function drawHeart(h) {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.rotate(h.rotation * Math.PI / 180);
    ctx.scale(h.size / 25, h.size / 25);

    ctx.globalAlpha = h.opacity;

    const gradient = ctx.createLinearGradient(
        -20, -20, 20, 25
    );

    gradient.addColorStop(0, "#fff0f7");
    gradient.addColorStop(0.4, "#ff8fbd");
    gradient.addColorStop(1, "#a90050");

    ctx.fillStyle = gradient;
    ctx.shadowBlur = 20;
    ctx.shadowColor = "#ff4d9b";

    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.bezierCurveTo(-45, -5, -25, -30, 0, -12);
    ctx.bezierCurveTo(25, -30, 45, -5, 0, 22);
    ctx.fill();

    ctx.restore();
}

// DRAW PETAL
function drawPetal(p) {
    ctx.save();

    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);

    const gradient = ctx.createLinearGradient(-10, -10, 10, 10);

    gradient.addColorStop(0, "#ffe2ef");
    gradient.addColorStop(0.5, "#ff78ad");
    gradient.addColorStop(1, "#bd245d");

    ctx.fillStyle = gradient;
    ctx.shadowBlur = 12;
    ctx.shadowColor = "#ff4d91";

    ctx.beginPath();
    ctx.ellipse(0, 0, p.size / 2, p.size, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

// FIREWORK ANIMATION
function drawFireworks() {
    fireworks.forEach((firework, index) => {
        firework.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            p.vy += 0.035;
            p.vx *= 0.992;
            p.vy *= 0.992;
            p.alpha -= 0.009;

            if (p.alpha > 0) {
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = firework.color;
                ctx.shadowBlur = 15;
                ctx.shadowColor = firework.color;

                ctx.beginPath();
                ctx.arc(
                    p.x,
                    p.y,
                    p.radius,
                    0,
                    Math.PI * 2
                );

                ctx.fill();
            }
        });

        if (firework.particles.every(p => p.alpha <= 0)) {
            fireworks.splice(index, 1);
        }
    });

    ctx.globalAlpha = 1;
}

// NEW YEAR TITLE
const title = document.createElement("div");

title.innerHTML = "HAPPY NEW YEAR 2027";

Object.assign(title.style, {
    position: "fixed",
    top: "12%",
    left: "0",
    width: "100%",
    textAlign: "center",
    fontFamily: "Georgia, serif",
    fontSize: "clamp(20px, 4vw, 48px)",
    letterSpacing: "5px",
    color: "#ffe3f0",
    textShadow: "0 0 15px #ff5ca8, 0 0 35px #ff2784",
    opacity: "0",
    transition: "opacity 2s ease",
    zIndex: "5",
    pointerEvents: "none"
});

document.body.appendChild(title);

setTimeout(() => {
    title.style.opacity = "1";
}, 3000);

// MAIN ANIMATION
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    frame++;

    // STARS
    stars.forEach(s => {
        s.alpha += (Math.random() - 0.5) * 0.04;
        s.alpha = Math.max(0.2, Math.min(1, s.alpha));

        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = "#ffe0f0";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ff91c4";

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;

    // PETALS
    petals.forEach((p, i) => {
        p.y += p.speed;
        p.x += p.drift + Math.sin(p.y * 0.015) * 0.5;
        p.rotation += p.rotationSpeed;

        drawPetal(p);

        if (p.y > canvas.height + 40) {
            petals[i] = createPetal();
        }
    });

    // FLOATING HEARTS
    hearts.forEach((h, i) => {
        h.y -= h.speed;
        h.x += h.drift + Math.sin(h.y * 0.02) * 0.6;
        h.rotation += 0.3;

        drawHeart(h);

        if (h.y < -50) {
            hearts[i] = createHeart();
        }
    });

    // FIREWORKS EVERY 55 FRAMES
    if (frame % 55 === 0) {
        createFirework();
    }

    drawFireworks();

    requestAnimationFrame(animate);
}

animate();

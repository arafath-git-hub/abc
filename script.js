
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

let petals = [];
let stars = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Create rose petals
function createPetal() {
    return {
        x: Math.random() * canvas.width,
        y: -30,
        size: Math.random() * 12 + 8,
        speed: Math.random() * 1.5 + 0.8,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 3 - 1.5,
        drift: Math.random() * 1.5 - 0.75,
        opacity: Math.random() * 0.5 + 0.5
    };
}

// Create glowing stars
for (let i = 0; i < 100; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random()
    });
}

for (let i = 0; i < 30; i++) {
    petals.push(createPetal());
}

function drawPetal(p) {
    ctx.save();

    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);
    ctx.globalAlpha = p.opacity;

    const gradient = ctx.createLinearGradient(
        -p.size, -p.size,
        p.size, p.size
    );

    gradient.addColorStop(0, "#ffd4e5");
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

    // Stars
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

    // Petals
    petals.forEach((p, index) => {
        p.y += p.speed;
        p.x += p.drift + Math.sin(p.y * 0.015) * 0.5;
        p.rotation += p.rotationSpeed;

        drawPetal(p);

        if (p.y > canvas.height + 40) {
            petals[index] = createPetal();
        }
    });

    requestAnimationFrame(animate);
}

animate();

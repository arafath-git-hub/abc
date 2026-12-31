
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
const scene = document.getElementById("sceneContent");

let width, height;
let hearts = [];
let petals = [];
let stars = [];
let fireworks = [];
let currentScene = 0;
let frame = 0;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

const scenes = [
    {
        label: "A SPECIAL SURPRISE FOR",
        title: "ANTU",
        message: "You make my world beautiful.",
        duration: 7000
    },
    {
        label: "SOMEONE VERY SPECIAL",
        title: "It's You",
        message: "Among billions of people, you became someone special to me.",
        duration: 9000
    },
    {
        label: "A BRAND NEW BEGINNING",
        title: "2027",
        message: "May this year bring you endless happiness, beautiful moments and countless reasons to smile.",
        duration: 10000
    },
    {
        label: "A MESSAGE FROM MY HEART",
        title: "Dear Antu",
        message: "I may not always find the perfect words, but I hope you always know how special you are.",
        duration: 12000
    },
    {
        label: "YOU ARE MY SPECIAL PERSON",
        title: "Beautiful Soul",
        message: "Your smile, your presence and the little things about you make life feel more beautiful.",
        duration: 10000
    },
    {
        label: "THERE IS SOMETHING I WANT TO ASK",
        title: "Antu...",
        message: "Can I make a little promise with you?",
        duration: 9000
    },
    {
        label: "ONE QUESTION. ONE HEART.",
        title: "Will You Be Mine?",
        message: "I would love to make more beautiful memories with you. ❤️",
        duration: 15000
    }
];

// Create stars
for (let i = 0; i < 120; i++) {
    stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.5,
        alpha: Math.random()
    });
}

// Create heart
function createHeart() {
    return {
        x: Math.random() * width,
        y: height + 30,
        size: Math.random() * 20 + 12,
        speed: Math.random() * 1.2 + 0.5,
        drift: Math.random() * 1.5 - 0.75,
        rotation: Math.random() * 30 - 15,
        opacity: Math.random() * 0.5 + 0.4
    };
}

// Create petal
function createPetal() {
    return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 12 + 8,
        speed: Math.random() * 1.5 + 0.5,
        rotation: Math.random() * 360
    };
}

for (let i = 0; i < 25; i++) {
    hearts.push(createHeart());
    petals.push(createPetal());
}

// Draw heart
function drawHeart(h) {
    ctx.save();
    ctx.translate(h.x, h.y);
    ctx.rotate(h.rotation * Math.PI / 180);
    ctx.scale(h.size / 25, h.size / 25);
    ctx.globalAlpha = h.opacity;

    const gradient = ctx.createLinearGradient(-20, -20, 20, 25);
    gradient.addColorStop(0, "#fff0f7");
    gradient.addColorStop(0.5, "#ff8fbd");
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

// Draw petal
function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);

    ctx.fillStyle = "#ff8fbd";
    ctx.shadowBlur = 12;
    ctx.shadowColor = "#ff4d91";

    ctx.beginPath();
    ctx.ellipse(0, 0, p.size / 2, p.size, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

// Fireworks
function createFirework() {
    const x = Math.random() * width;
    const y = Math.random() * height * 0.45;
    const color = ["#ff72b6", "#ffffff", "#ffd166", "#ffb6d5"][
        Math.floor(Math.random() * 4)
    ];

    const particles = [];

    for (let i = 0; i < 65; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 4 + 1;

        particles.push({
            x, y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1
        });
    }

    fireworks.push({ particles, color });
}

function drawFireworks() {
    fireworks.forEach((f, index) => {
        f.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.025;
            p.alpha -= 0.012;

            if (p.alpha > 0) {
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = f.color;
                ctx.shadowBlur = 12;
                ctx.shadowColor = f.color;

                ctx.beginPath();
                ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        if (f.particles.every(p => p.alpha <= 0)) {
            fireworks.splice(index, 1);
        }
    });

    ctx.globalAlpha = 1;
}

// Change scene
function showScene(index) {
    currentScene = index;
    const data = scenes[index];

    scene.classList.remove("show");
    scene.classList.add("hide");

    setTimeout(() => {
        scene.innerHTML = `
            <div class="scene-label">${data.label}</div>
            <div class="scene-title">${data.title}</div>
            <div class="scene-message">${data.message}</div>
        `;

        scene.classList.remove("hide");
        scene.classList.add("show");

        if (index === 2) {
            for (let i = 0; i < 4; i++) {
                setTimeout(createFirework, i * 500);
            }
        }

        if (index === 6) {
            for (let i = 0; i < 6; i++) {
                setTimeout(createFirework, i * 400);
            }
        }

        if (index < scenes.length - 1) {
            setTimeout(() => {
                showScene(index + 1);
            }, data.duration);
        }
    }, 1200);
}

// Main animation
function animate() {
    frame++;

    ctx.clearRect(0, 0, width, height);

    stars.forEach(s => {
        s.alpha += (Math.random() - 0.5) * 0.03;
        s.alpha = Math.max(0.2, Math.min(1, s.alpha));

        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = "#ffe4f1";
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;

    hearts.forEach((h, i) => {
        h.y -= h.speed;
        h.x += h.drift;
        h.rotation += 0.3;

        drawHeart(h);

        if (h.y < -50) hearts[i] = createHeart();
    });

    petals.forEach((p, i) => {
        p.y += p.speed;
        p.x += Math.sin(p.y * 0.015) * 0.5;
        p.rotation += 2;

        drawPetal(p);

        if (p.y > height + 30) petals[i] = createPetal();
    });

    if (frame % 65 === 0) {
        createFirework();
    }

    drawFireworks();

    requestAnimationFrame(animate);
}

animate();

// Start story
setTimeout(() => showScene(0), 1000);

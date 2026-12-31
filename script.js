
/* ======================================
   ANTU - A NEW YEAR LOVE STORY 2027
   COMPLETE ANIMATION ENGINE
====================================== */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
const scene = document.getElementById("sceneContent");

let width, height;
let hearts = [];
let petals = [];
let stars = [];
let fireworks = [];
let frame = 0;
let currentScene = 0;
let sceneTimer = null;
let transitionTimer = null;
let animationRunning = true;

/* ======================================
   CANVAS SETUP
====================================== */

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

resize();
window.addEventListener("resize", resize);

/* ======================================
   SCENE DATA
====================================== */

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
        message: "I would love to make more beautiful memories with you.",
        duration: 18000
    }
];

/* ======================================
   CREATE STARS
====================================== */

for (let i = 0; i < 150; i++) {
    stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 0.4,
        alpha: Math.random(),
        speed: Math.random() * 0.025
    });
}

/* ======================================
   CREATE HEARTS
====================================== */

function createHeart() {
    return {
        x: Math.random() * width,
        y: height + 50,
        size: Math.random() * 22 + 10,
        speed: Math.random() * 1.1 + 0.4,
        drift: Math.random() * 1.5 - 0.75,
        rotation: Math.random() * 40 - 20,
        opacity: Math.random() * 0.5 + 0.4
    };
}

for (let i = 0; i < 25; i++) {
    const h = createHeart();
    h.y = Math.random() * height;
    hearts.push(h);
}

/* ======================================
   CREATE ROSE PETALS
====================================== */

function createPetal() {
    return {
        x: Math.random() * width,
        y: -40,
        size: Math.random() * 13 + 7,
        speed: Math.random() * 1.5 + 0.5,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 3 - 1.5,
        drift: Math.random() * 1.5 - 0.75
    };
}

for (let i = 0; i < 30; i++) {
    const p = createPetal();
    p.y = Math.random() * height;
    petals.push(p);
}

/* ======================================
   DRAW HEART
====================================== */

function drawHeart(h) {
    ctx.save();

    ctx.translate(h.x, h.y);
    ctx.rotate(h.rotation * Math.PI / 180);
    ctx.scale(h.size / 25, h.size / 25);

    ctx.globalAlpha = h.opacity;

    const gradient = ctx.createLinearGradient(
        -20, -20, 20, 25
    );

    gradient.addColorStop(0, "#fff5fa");
    gradient.addColorStop(0.35, "#ffafd0");
    gradient.addColorStop(0.7, "#ff4c96");
    gradient.addColorStop(1, "#a90050");

    ctx.fillStyle = gradient;
    ctx.shadowBlur = 22;
    ctx.shadowColor = "#ff4d9b";

    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.bezierCurveTo(-45, -5, -25, -30, 0, -12);
    ctx.bezierCurveTo(25, -30, 45, -5, 0, 22);
    ctx.fill();

    // Highlight
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.beginPath();
    ctx.ellipse(-9, -10, 5, 9, -0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
}

/* ======================================
   DRAW ROSE PETAL
====================================== */

function drawPetal(p) {
    ctx.save();

    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation * Math.PI / 180);

    const gradient = ctx.createLinearGradient(
        -10, -10, 10, 10
    );

    gradient.addColorStop(0, "#ffe6f1");
    gradient.addColorStop(0.5, "#ff80b5");
    gradient.addColorStop(1, "#c32162");

    ctx.fillStyle = gradient;
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff4d91";

    ctx.beginPath();
    ctx.ellipse(
        0, 0,
        p.size / 2,
        p.size,
        0, 0,
        Math.PI * 2
    );

    ctx.fill();
    ctx.restore();
}

/* ======================================
   FIREWORKS
====================================== */

const fireworkColors = [
    "#ff5ca8",
    "#ffb6d5",
    "#ffffff",
    "#ffd166",
    "#ff79c6",
    "#dba6ff"
];

function createFirework() {
    const x = Math.random() * width * 0.8 + width * 0.1;
    const y = Math.random() * height * 0.4 + height * 0.08;

    const color = fireworkColors[
        Math.floor(Math.random() * fireworkColors.length)
    ];

    const particles = [];

    for (let i = 0; i < 85; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 5 + 1.5;

        particles.push({
            x,
            y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            size: Math.random() * 2 + 1
        });
    }

    fireworks.push({
        particles,
        color
    });
}

function drawFireworks() {
    fireworks.forEach((firework, index) => {
        firework.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;

            p.vy += 0.035;
            p.vx *= 0.99;
            p.vy *= 0.99;
            p.alpha -= 0.009;

            if (p.alpha > 0) {
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = firework.color;
                ctx.shadowBlur = 15;
                ctx.shadowColor = firework.color;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
            }
        });

        if (firework.particles.every(p => p.alpha <= 0)) {
            fireworks.splice(index, 1);
        }
    });

    ctx.globalAlpha = 1;
}

/* ======================================
   PROPOSAL RING
====================================== */

function proposalHTML() {
    return `
        <div class="scene-label">
            ONE QUESTION. ONE HEART.
        </div>

        <div class="proposal-ring">
            <div class="ring-circle"></div>
            <div class="ring-diamond"></div>
        </div>

        <div class="proposal-question">
            Will You Be Mine?
        </div>

        <div class="proposal-subtitle">
            ANTU, YOU ARE SOMEONE SPECIAL TO ME.
        </div>
    `;
}

/* ======================================
   FINAL ENDING
====================================== */

function finalEndingHTML() {
    return `
        <div class="scene-label">
            WITH LOVE, ALWAYS
        </div>

        <div class="scene-title">
            Forever
        </div>

        <div class="scene-message">
            Here's to more beautiful memories,
            more smiles and a wonderful year ahead.
        </div>

        <div style="
            font-size:45px;
            margin-top:30px;
            color:#ff8dbb;
            text-shadow:0 0 25px #ff3d91;
            animation: heartbeat 1.5s infinite;
        ">
            ♥
        </div>
    `;
}

/* ======================================
   SCENE TRANSITION
====================================== */

function showScene(index) {
    clearTimeout(sceneTimer);
    clearTimeout(transitionTimer);

    if (index >= scenes.length) {
        showFinalEnding();
        return;
    }

    currentScene = index;

    const data = scenes[index];

    scene.classList.remove("show");
    scene.classList.add("hide");

    transitionTimer = setTimeout(() => {

        if (index === 6) {
            scene.innerHTML = proposalHTML();
        } else {
            scene.innerHTML = `
                <div class="scene-label">${data.label}</div>
                <div class="scene-title">${data.title}</div>
                <div class="scene-message">${data.message}</div>
            `;
        }

        scene.classList.remove("hide");
        scene.classList.add("show");

        if (index === 2 || index === 6) {
            for (let i = 0; i < 8; i++) {
                setTimeout(createFirework, i * 450);
            }
        }

        sceneTimer = setTimeout(() => {
            showScene(index + 1);
        }, data.duration);

    }, 1200);
}

/* ======================================
   FINAL ENDING SCENE
====================================== */

function showFinalEnding() {
    clearTimeout(sceneTimer);

    scene.classList.remove("show");
    scene.classList.add("hide");

    transitionTimer = setTimeout(() => {
        scene.innerHTML = finalEndingHTML();

        scene.classList.remove("hide");
        scene.classList.add("show");

        for (let i = 0; i < 12; i++) {
            setTimeout(createFirework, i * 400);
        }
    }, 1200);
}

/* ======================================
   MAIN ANIMATION LOOP
====================================== */

function animate() {
    if (!animationRunning) return;

    frame++;

    ctx.clearRect(0, 0, width, height);

    // STARS
    stars.forEach(s => {
        s.alpha += (Math.random() - 0.5) * 0.025;

        s.alpha = Math.max(
            0.15,
            Math.min(1, s.alpha)
        );

        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = "#ffe4f1";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#ff91c4";

        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
    });

    ctx.globalAlpha = 1;

    // FLOATING HEARTS
    hearts.forEach((h, i) => {
        h.y -= h.speed;

        h.x += h.drift +
            Math.sin(h.y * 0.02) * 0.5;

        h.rotation += 0.3;

        drawHeart(h);

        if (h.y < -60) {
            hearts[i] = createHeart();
        }
    });

    // ROSE PETALS
    petals.forEach((p, i) => {
        p.y += p.speed;

        p.x += p.drift +
            Math.sin(p.y * 0.015) * 0.5;

        p.rotation += p.rotationSpeed;

        drawPetal(p);

        if (p.y > height + 40) {
            petals[i] = createPetal();
        }
    });

    // RANDOM FIREWORKS
    if (frame % 85 === 0) {
        createFirework();
    }

    drawFireworks();

    requestAnimationFrame(animate);
}

/* ======================================
   START PROJECT
====================================== */

animate();

setTimeout(() => {
    showScene(0);
}, 1000);

/* ======================================
   END
====================================== */

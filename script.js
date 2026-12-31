
document.addEventListener("DOMContentLoaded", () => {
    const scene = document.getElementById("sceneContent");
    const canvas = document.getElementById("particles");

    if (!scene) {
        console.error("Scene container not found.");
        return;
    }

    let currentPage = 0;
    let animationFrame;
    let particles = [];

    const pages = [
        {
            type: "normal",
            eyebrow: "A LITTLE STORY FOR YOU",
            title: "A New Year,<br><span>A Special Story</span>",
            description: "Some stories are too beautiful to be ordinary. This one is for someone very special.",
            button: "BEGIN OUR STORY"
        },
        {
            type: "normal",
            eyebrow: "TO SOMEONE SPECIAL",
            title: "Dear <span>Antu</span>",
            description: "If I could choose one person to make my days brighter, I would choose you. Every single time.",
            button: "CONTINUE"
        },
        {
            type: "normal",
            eyebrow: "A NEW CHAPTER",
            title: "Hello, <span>2027</span>",
            description: "A new year, new memories, new dreams, and hopefully many more beautiful moments together.",
            button: "TURN THE PAGE"
        },
        {
            type: "letter"
        },
        {
            type: "normal",
            eyebrow: "ONE OF MY FAVOURITE THINGS",
            title: "Your <span>Smile</span>",
            description: "Your smile has a way of making even an ordinary day feel extraordinary. I hope you never stop smiling.",
            button: "NEXT"
        },
        {
            type: "normal",
            eyebrow: "A LITTLE WISH",
            title: "More <span>Memories</span>",
            description: "More laughter, more conversations, more silly moments, and more memories that we will look back on someday.",
            button: "ONE MORE THING"
        },
        {
            type: "ring"
        },
        {
            type: "normal",
            eyebrow: "FROM THE BOTTOM OF MY HEART",
            title: "Will You Be <span>Mine?</span>",
            description: "I don't need a perfect world. I just want a beautiful story, with you in it.",
            button: "CONTINUE"
        },
        {
            type: "normal",
            eyebrow: "HAPPY NEW YEAR, ANTU",
            title: "To Us, <span>Always.</span>",
            description: "May this year bring us countless reasons to smile. Here's to every beautiful moment still waiting for us.",
            button: "FOREVER ♡"
        }
    ];

    // --------------------------------
    // ANIMATION STYLES
    // --------------------------------

    const style = document.createElement("style");

    style.textContent = `
        #sceneContent .story-page {
            animation: pageEnter 1s ease both;
        }

        @keyframes pageEnter {
            from {
                opacity: 0;
                transform: translateY(25px) scale(.97);
            }
            to {
                opacity: 1;
                transform: translateY(0) scale(1);
            }
        }

        #sceneContent .story-heading {
            animation: headingEnter 1.2s ease both;
        }

        @keyframes headingEnter {
            from {
                opacity: 0;
                transform: translateY(20px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        #sceneContent .letter-stage {
            flex-direction: column;
        }

        #sceneContent .letter-paper {
            z-index: 2;
            overflow: hidden;
        }

        #sceneContent .letter-copy {
            text-align: left;
            font-size: 13px;
            line-height: 1.7;
        }

        #sceneContent .letter-copy h2 {
            text-align: center;
            font-family: 'Great Vibes', cursive;
            color: #b83f6b;
            font-size: 32px;
            margin-bottom: 10px;
        }

        #sceneContent .letter-copy p {
            margin-bottom: 9px;
        }

        #sceneContent .letter-next {
            position: absolute;
            top: calc(100% - 10px);
            left: 50%;
            transform: translateX(-50%);
            opacity: 0;
            visibility: hidden;
            z-index: 10;
            transition: opacity .6s ease;
        }

        #sceneContent .letter-stage.opened .letter-next {
            opacity: 1;
            visibility: visible;
        }

        #sceneContent .letter-instruction {
            position: absolute;
            bottom: -38px;
            left: 0;
            right: 0;
            text-align: center;
            color: #a34b6c;
            font-size: 11px;
            letter-spacing: 2px;
        }

        #sceneContent .letter-stage.opened .letter-instruction {
            display: none;
        }

        #sceneContent .ring-stage {
            flex-direction: column;
        }

        #sceneContent .proposal-reveal {
            position: absolute;
            top: 10px;
            left: 0;
            right: 0;
            text-align: center;
            z-index: 9;
        }

        #sceneContent .proposal-reveal h2 {
            font-family: 'Great Vibes', cursive;
            font-size: clamp(38px, 7vw, 60px);
            color: #b83f6b;
            text-shadow: 0 0 25px white;
        }

        #sceneContent .proposal-reveal p {
            color: #87425e;
            font-size: 14px;
            margin-top: 8px;
        }

        #sceneContent .proposal-next {
            margin-top: 14px;
        }

        #sceneContent .ring-stage .ring-box-base,
        #sceneContent .ring-stage .ring-box-lid,
        #sceneContent .ring-stage .ring {
            cursor: pointer;
        }

        #sceneContent .ring-instruction {
            position: absolute;
            bottom: 10px;
            font-size: 11px;
            letter-spacing: 2px;
            color: #a34b6c;
            text-align: center;
        }

        #sceneContent .ring-stage.opened .ring-instruction {
            display: none;
        }

        @media(max-width: 600px) {
            #sceneContent .letter-paper {
                padding: 15px;
            }

            #sceneContent .letter-copy {
                font-size: 10px;
                line-height: 1.55;
            }

            #sceneContent .letter-copy h2 {
                font-size: 27px;
            }

            #sceneContent .letter-stage {
                transform: scale(.85);
            }

            #sceneContent .letter-next {
                top: calc(100% + 8px);
            }
        }
    `;

    document.head.appendChild(style);

    // --------------------------------
    // BACKGROUND PARTICLES
    // --------------------------------

    const ctx = canvas ? canvas.getContext("2d") : null;

    function resizeCanvas() {
        if (!canvas || !ctx) return;

        canvas.width = window.innerWidth * devicePixelRatio;
        canvas.height = window.innerHeight * devicePixelRatio;

        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    }

    function createParticles() {
        particles = [];

        for (let i = 0; i < 65; i++) {
            particles.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                size: Math.random() * 3 + 1,
                speed: Math.random() * 0.7 + 0.2,
                alpha: Math.random() * 0.6 + 0.2,
                type: Math.random() > 0.5 ? "heart" : "star"
            });
        }
    }

    function drawHeart(x, y, size, alpha) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = "#e75d91";
        ctx.font = `${size * 8}px Arial`;
        ctx.fillText("♥", x, y);
        ctx.restore();
    }

    function animateParticles() {
        if (!ctx || !canvas) return;

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        particles.forEach(p => {
            p.y -= p.speed;

            if (p.y < -20) {
                p.y = window.innerHeight + 20;
                p.x = Math.random() * window.innerWidth;
            }

            if (p.type === "heart") {
                drawHeart(p.x, p.y, p.size, p.alpha);
            } else {
                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = "#d6ad70";
                ctx.shadowBlur = 12;
                ctx.shadowColor = "#ffffff";
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        });

        animationFrame = requestAnimationFrame(animateParticles);
    }

    window.addEventListener("resize", () => {
        resizeCanvas();
        createParticles();
    });

    resizeCanvas();
    createParticles();
    animateParticles();

    // --------------------------------
    // RENDER PAGES
    // --------------------------------

    function renderPage() {
        const page = pages[currentPage];

        if (!page) return;

        if (page.type === "letter") {
            renderLetter();
            return;
        }

        if (page.type === "ring") {
            renderRing();
            return;
        }

        scene.innerHTML = `
            <div class="story-page">
                <div class="story-eyebrow">${page.eyebrow}</div>

                <h1 class="story-heading">
                    ${page.title}
                </h1>

                <p class="story-description">
                    ${page.description}
                </p>

                <button class="story-next" data-action="next">
                    ${page.button}
                </button>
            </div>
        `;
    }

    // --------------------------------
    // REAL LOVE LETTER
    // --------------------------------

    function renderLetter() {
        scene.innerHTML = `
            <div class="story-page">

                <div class="story-eyebrow">
                    A LETTER FROM MY HEART
                </div>

                <h1 class="story-heading">
                    Just for <span>you</span>
                </h1>

                <p class="story-description">
                    There are some things I have always wanted to tell you.
                </p>

                <div class="letter-stage" id="letterStage">

                    <div class="envelope">

                        <div class="letter-paper">

                            <div class="letter-copy">

                                <h2>My Dearest Antu,</h2>

                                <p>
                                    I don't know if words will ever be enough
                                    to describe what you mean to me.
                                </p>

                                <p>
                                    Somehow, you have become one of the most
                                    beautiful parts of my life. Your smile
                                    makes ordinary days feel special, and
                                    even the smallest moments with you
                                    become memories I want to keep forever.
                                </p>

                                <p>
                                    I may not always know how to express
                                    my feelings perfectly, but I hope you
                                    never doubt how special you are to me.
                                </p>

                                <p>
                                    As we welcome a new year, I don't wish
                                    for a perfect story. I wish for a story
                                    where we keep choosing each other,
                                    keep smiling together, and create
                                    countless beautiful memories.
                                </p>

                                <p>
                                    Thank you for being you.
                                </p>

                                <p>
                                    <strong>With all my love,</strong><br>
                                    <strong>Yours, always. ♡</strong>
                                </p>

                            </div>

                        </div>

                        <div class="letter-flap"></div>

                        <div class="letter-seal">♡</div>

                    </div>

                    <div class="letter-instruction">
                        TAP THE ENVELOPE TO OPEN YOUR LETTER
                    </div>

                    <button
                        class="story-next letter-next"
                        id="letterNext"
                        data-action="next"
                    >
                        NEXT PAGE →
                    </button>

                </div>

            </div>
        `;

        const letter = document.getElementById("letterStage");

        letter.addEventListener("click", event => {
            if (event.target.closest("button")) return;

            if (!letter.classList.contains("opened")) {
                letter.classList.add("opened");
            }
        });
    }

    // --------------------------------
    // PROPOSAL RING SCENE
    // --------------------------------

    function renderRing() {
        scene.innerHTML = `
            <div class="story-page">

                <div class="story-eyebrow">
                    ONE LAST QUESTION
                </div>

                <h1 class="story-heading">
                    A little <span>surprise</span>
                </h1>

                <p class="story-description">
                    I have something special to show you.
                </p>

                <div class="ring-stage" id="ringStage">

                    <div class="ring-box-base"></div>

                    <div class="ring-box-lid"></div>

                    <div class="ring">
                        <div class="ring-stone"></div>
                        <div class="ring-band"></div>
                    </div>

                    <div class="ring-instruction">
                        TAP THE RING BOX
                    </div>

                    <div class="proposal-reveal hidden-proposal"
                         id="proposalReveal">

                        <h2>Will You Be Mine?</h2>

                        <p>
                            I would love to make more beautiful memories
                            with you, Antu.
                        </p>

                        <button class="story-next proposal-next"
                                data-action="next">
                            CONTINUE →
                        </button>

                    </div>

                </div>

            </div>
        `;

        const ringStage = document.getElementById("ringStage");
        const proposal = document.getElementById("proposalReveal");

        ringStage.addEventListener("click", event => {
            if (event.target.closest("button")) return;

            if (!ringStage.classList.contains("opened")) {
                ringStage.classList.add("opened");

                setTimeout(() => {
                    proposal.classList.add("visible");
                }, 1800);
            }
        });
    }

    // --------------------------------
    // BUTTON NAVIGATION
    // --------------------------------

    scene.addEventListener("click", event => {
        const button = event.target.closest('[data-action="next"]');

        if (!button) return;

        if (button.disabled) return;

        button.disabled = true;

        setTimeout(() => {
            currentPage++;

            if (currentPage >= pages.length) {
                currentPage = pages.length - 1;
            }

            renderPage();
        }, 250);
    });

    // START
    renderPage();
});

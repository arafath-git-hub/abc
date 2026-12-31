
document.addEventListener("DOMContentLoaded", () => {

    const scene = document.getElementById("sceneContent");
    const canvas = document.getElementById("particles");

    if (!scene) {
        console.error("Scene container not found.");
        return;
    }

    let currentPage = 0;
    let particles = [];
    let animationFrame;

    // =====================================
    // STORY PAGES
    // =====================================

    const pages = [

        {
            type: "normal",
            eyebrow: "A LITTLE STORY FOR YOU",
            title: "A New Year,<br><span>A Special Story</span>",
            description:
                "Some stories are too beautiful to be ordinary. This one is for someone very special.",
            button: "BEGIN OUR STORY"
        },

        {
            type: "normal",
            eyebrow: "TO SOMEONE SPECIAL",
            title: "Dear <span>Antu</span>",
            description:
                "If I could choose one person to make my days brighter, I would choose you. Every single time.",
            button: "CONTINUE"
        },

        {
            type: "normal",
            eyebrow: "A NEW CHAPTER",
            title: "Hello, <span>2027</span>",
            description:
                "A new year, new memories, new dreams, and hopefully many more beautiful moments together.",
            button: "TURN THE PAGE"
        },

        {
            type: "letter"
        },

        {
            type: "normal",
            eyebrow: "ONE OF MY FAVOURITE THINGS",
            title: "Your <span>Smile</span>",
            description:
                "Your smile has a way of making even an ordinary day feel extraordinary. I hope you never stop smiling.",
            button: "NEXT"
        },

        {
            type: "normal",
            eyebrow: "A LITTLE WISH",
            title: "More <span>Memories</span>",
            description:
                "More laughter, more conversations, more silly moments, and more memories that we will look back on someday.",
            button: "ONE MORE THING"
        },

        {
            type: "ring"
        },

        {
            type: "normal",
            eyebrow: "FROM THE BOTTOM OF MY HEART",
            title: "Will You Be <span>Mine?</span>",
            description:
                "I don't need a perfect world. I just want a beautiful story, with you in it.",
            button: "CONTINUE"
        },

        {
            type: "final",
            eyebrow: "HAPPY NEW YEAR, ANTU",
            title: "To Us, <span>Always.</span>",
            description:
                "May this year bring us countless reasons to smile. Here's to every beautiful moment still waiting for us.",
            button: "REPLAY OUR STORY"
        }

    ];


    // =====================================
    // PARTICLE BACKGROUND
    // =====================================

    const ctx = canvas ? canvas.getContext("2d") : null;

    function resizeCanvas() {

        if (!canvas || !ctx) return;

        const dpr = window.devicePixelRatio || 1;

        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;

        canvas.style.width = window.innerWidth + "px";
        canvas.style.height = window.innerHeight + "px";

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    }


    function createParticles() {

        particles = [];

        for (let i = 0; i < 75; i++) {

            particles.push({

                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,

                size: Math.random() * 2.5 + 1,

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
        ctx.font = `${size * 9}px Arial`;

        ctx.fillText("♥", x, y);

        ctx.restore();

    }


    function animateParticles() {

        if (!ctx || !canvas) return;

        ctx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        particles.forEach(p => {

            p.y -= p.speed;

            if (p.y < -25) {

                p.y = window.innerHeight + 25;

                p.x = Math.random() * window.innerWidth;

            }

            if (p.type === "heart") {

                drawHeart(
                    p.x,
                    p.y,
                    p.size,
                    p.alpha
                );

            } else {

                ctx.save();

                ctx.globalAlpha = p.alpha;
                ctx.fillStyle = "#d6ad70";

                ctx.shadowBlur = 12;
                ctx.shadowColor = "#ffffff";

                ctx.beginPath();

                ctx.arc(
                    p.x,
                    p.y,
                    p.size,
                    0,
                    Math.PI * 2
                );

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


    // =====================================
    // NORMAL STORY PAGE
    // =====================================

    function renderNormalPage(page) {

        scene.innerHTML = `

            <div class="story-page">

                <div class="story-eyebrow">
                    ${page.eyebrow}
                </div>

                <h1 class="story-heading">
                    ${page.title}
                </h1>

                <p class="story-description">
                    ${page.description}
                </p>

                <button
                    class="story-next"
                    data-action="next"
                >
                    ${page.button}
                </button>

            </div>

        `;

    }


    // =====================================
    // BIG REAL LOVE LETTER
    // =====================================

    function renderLetter() {

        scene.innerHTML = `

            <div class="story-page letter-page">

                <div class="story-eyebrow">
                    A LETTER FROM MY HEART
                </div>

                <h1 class="story-heading">
                    Just for <span>you</span>
                </h1>

                <div class="letter-stage" id="letterStage">

                    <!-- ENVELOPE -->

                    <div class="envelope" id="envelope">

                        <div class="letter-flap"></div>

                        <div class="letter-seal">
                            ♡
                        </div>

                        <div class="envelope-label">
                            FOR ANTU, WITH LOVE
                        </div>

                    </div>


                    <!-- LARGE LETTER -->

                    <div
                        class="big-love-letter"
                        id="bigLoveLetter"
                    >

                        <div class="letter-top">

                            <span>♡</span>

                            <span>
                                31 DECEMBER 2026
                            </span>

                            <span>♡</span>

                        </div>


                        <div class="letter-content">

                            <h2>My Dearest Antu,</h2>

                            <p>
                                I don't know if words will ever be enough
                                to describe what you mean to me.
                            </p>

                            <p>
                                Somehow, you have become one of the most
                                beautiful parts of my life. Your smile makes
                                ordinary days feel special, and even the
                                smallest moments with you become memories
                                I want to keep forever.
                            </p>

                            <p>
                                I may not always know how to express my
                                feelings perfectly, but I hope you never
                                doubt how special you are to me.
                            </p>

                            <p>
                                As we welcome a new year, I don't wish for
                                a perfect story. I wish for a story where
                                we keep choosing each other, keep smiling
                                together, and create countless beautiful
                                memories.
                            </p>

                            <p>
                                Thank you for being you.
                            </p>

                            <div class="letter-signature">

                                <strong>With all my love,</strong><br>

                                <strong>Yours, always. ♡</strong>

                            </div>

                        </div>


                        <div class="letter-bottom">
                            FOREVER IN MY HEART
                        </div>

                    </div>


                    <!-- INSTRUCTION -->

                    <div
                        class="letter-instruction"
                        id="letterInstruction"
                    >
                        CLICK THE ENVELOPE TO OPEN YOUR LETTER
                    </div>


                    <!-- NEXT BUTTON -->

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


        const letterStage = document.getElementById("letterStage");

        const envelope = document.getElementById("envelope");

        const instruction = document.getElementById("letterInstruction");


        envelope.addEventListener("click", () => {

            if (letterStage.classList.contains("opened")) {
                return;
            }

            letterStage.classList.add("opened");

            instruction.style.opacity = "0";

            setTimeout(() => {

                letterStage.classList.add("letter-visible");

            }, 650);

        });

    }


    // =====================================
    // LUXURY RING PROPOSAL
    // =====================================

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


                    <!-- RING BOX -->

                    <div class="ring-box-base"></div>

                    <div class="ring-box-lid"></div>


                    <!-- DIAMOND RING -->

                    <div class="ring">

                        <div class="ring-stone"></div>

                        <div class="ring-band"></div>

                    </div>


                    <!-- INSTRUCTION -->

                    <div
                        class="ring-instruction"
                        id="ringInstruction"
                    >
                        TAP THE RING BOX
                    </div>


                    <!-- PROPOSAL MESSAGE -->

                    <div
                        class="proposal-reveal hidden-proposal"
                        id="proposalReveal"
                    >

                        <h2>Will You Be Mine?</h2>

                        <p>
                            I would love to make more beautiful memories
                            with you, Antu.
                        </p>

                        <button
                            class="story-next proposal-next"
                            data-action="next"
                        >
                            CONTINUE →
                        </button>

                    </div>

                </div>

            </div>

        `;


        const ringStage = document.getElementById("ringStage");

        const proposal = document.getElementById("proposalReveal");

        const instruction = document.getElementById("ringInstruction");


        ringStage.addEventListener("click", event => {

            if (event.target.closest("button")) {
                return;
            }

            if (ringStage.classList.contains("opened")) {
                return;
            }

            ringStage.classList.add("opened");

            instruction.style.opacity = "0";


            // Reveal proposal after ring animation

            setTimeout(() => {

                proposal.classList.add("visible");

            }, 1800);

        });

    }


    // =====================================
    // PAGE RENDER CONTROLLER
    // =====================================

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


        renderNormalPage(page);

    }


    // =====================================
    // NEXT PAGE NAVIGATION
    // =====================================

    scene.addEventListener("click", event => {

        const button = event.target.closest('[data-action="next"]');

        if (!button) return;

        if (button.disabled) return;

        button.disabled = true;


        if (currentPage === pages.length - 1) {

            currentPage = 0;

        } else {

            currentPage++;

        }


        setTimeout(() => {

            renderPage();

        }, 250);

    });


    // =====================================
    // START EXPERIENCE
    // =====================================

    renderPage();


    // Avoid unused animation variable warning
    window.addEventListener("pagehide", () => {

        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }

    });

});

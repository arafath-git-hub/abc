
/* ============================================
   ANTU — NEW YEAR 2027
   LOVE LOADED — MATCHED TO YOUR SCRIPT.JS
============================================ */

@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&family=Great+Vibes&display=swap');

:root {
    --pink: #e879a5;
    --deep-pink: #d34f83;
    --rose: #a83e68;
    --gold: #d6ad70;
    --cream: #fffaf5;
    --text: #87546b;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    min-height: 100%;
    scroll-behavior: smooth;
}

body {
    min-height: 100vh;
    overflow-x: hidden;
    font-family: 'DM Sans', sans-serif;
    color: var(--text);

    background:
        radial-gradient(circle at 15% 15%, #fff9fc, transparent 35%),
        radial-gradient(circle at 85% 85%, #ffc9dd, transparent 35%),
        linear-gradient(135deg, #fff0f6, #ffd9e8, #f9c4d9);

    background-attachment: fixed;
}

/* Background decorations */
body::before,
body::after {
    content: "♡";
    position: fixed;
    z-index: 0;
    color: rgba(255,255,255,.45);
    font-size: 150px;
    pointer-events: none;
    animation: floating 7s ease-in-out infinite;
}

body::before {
    top: 8%;
    left: 4%;
}

body::after {
    bottom: 8%;
    right: 5%;
    animation-delay: 2s;
}

@keyframes floating {
    0%, 100% { transform: translateY(0) rotate(-8deg); }
    50% { transform: translateY(-25px) rotate(8deg); }
}

/* Particle canvas */
#particles {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 1;
    pointer-events: none;
}

/* Main scene */
#sceneContent {
    position: relative;
    z-index: 2;
    width: 100%;
    min-height: 100vh;
    padding: 25px 15px;
    display: flex;
    align-items: center;
    justify-content: center;
}

/* ============================================
   STORY PAGES
============================================ */

.story-page {
    width: min(900px, 100%);
    min-height: 480px;
    padding: 55px 35px;

    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;

    position: relative;
    text-align: center;

    border: 1px solid rgba(255,255,255,.9);
    border-radius: 30px;

    background: rgba(255,250,252,.85);

    box-shadow:
        0 20px 65px rgba(172,75,116,.14),
        inset 0 0 0 1px rgba(214,173,101,.2);

    backdrop-filter: blur(12px);

    animation: pageEnter .8s ease both;
}

@keyframes pageEnter {
    from {
        opacity: 0;
        transform: translateY(25px) scale(.98);
    }
    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

.story-eyebrow {
    color: #bd6385;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 5px;
    text-transform: uppercase;
    margin-bottom: 18px;
}

.story-heading {
    font-family: 'Playfair Display', serif;
    color: var(--rose);
    font-size: clamp(38px, 7vw, 68px);
    line-height: 1.2;
    margin: 10px 0 22px;
}

.story-heading span {
    color: #df78a1;
}

.story-description {
    max-width: 650px;
    color: #a56b81;
    font-size: 16px;
    line-height: 1.85;
    margin: 5px auto;
}

/* Buttons */
.story-next {
    display: inline-flex;
    justify-content: center;
    align-items: center;

    padding: 15px 35px;
    margin-top: 28px;

    border: 1px solid var(--gold);
    border-radius: 50px;

    background: linear-gradient(135deg, #cf5485, #f19abd);
    color: white;

    font-family: 'DM Sans', sans-serif;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 2px;

    cursor: pointer;

    box-shadow: 0 8px 25px rgba(201,79,128,.2);
    transition: .35s ease;
}

.story-next:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 30px rgba(201,79,128,.3);
}

/* ============================================
   LETTER PAGE
============================================ */

#sceneContent .letter-page {
    width: min(900px, 100%);
    min-height: 620px;
    padding: 40px 25px 50px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;

    overflow: visible;
}

.letter-page .story-heading {
    font-size: clamp(38px, 6vw, 55px);
    margin: 5px 0 20px;
}

/* Letter stage */
#sceneContent .letter-stage {
    position: relative;
    width: min(650px, 100%);
    min-height: 520px;
    margin: 10px auto;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;

    overflow: visible;
}

/* Envelope */
.letter-stage .envelope {
    position: relative;
    flex: 0 0 auto;

    width: 270px;
    height: 180px;
    margin: 55px auto 20px;

    border-radius: 8px;
    background: linear-gradient(145deg, #f5a8c4, #d96f9b);

    box-shadow: 0 15px 35px rgba(150,55,95,.2);

    cursor: pointer;
    transition: opacity .65s ease, transform .65s ease;
}

.letter-flap {
    position: absolute;
    top: 0;
    left: 0;

    width: 0;
    height: 0;

    border-left: 135px solid transparent;
    border-right: 135px solid transparent;
    border-top: 105px solid #f9c0d4;

    transform-origin: top center;
    transition: transform .7s ease;
    z-index: 3;
}

.letter-seal {
    position: absolute;
    top: 48%;
    left: 50%;

    width: 42px;
    height: 42px;

    display: flex;
    justify-content: center;
    align-items: center;

    transform: translate(-50%,-50%);
    border-radius: 50%;

    background: linear-gradient(135deg, #f8df9b, #c89b4c);
    color: #a34d70;
    font-size: 22px;

    box-shadow: 0 3px 12px rgba(80,30,50,.2);
    z-index: 4;
}

.envelope-label {
    position: absolute;
    bottom: 18px;
    left: 0;
    right: 0;

    color: #fff8fb;
    font-family: 'Playfair Display', serif;
    font-size: 14px;
    letter-spacing: 2px;
    text-align: center;
    z-index: 2;
}

/* Envelope opening */
.letter-stage.opened .letter-flap {
    transform: rotateX(180deg);
}

.letter-stage.opened .envelope {
    opacity: 0;
    visibility: hidden;
    transform: translateY(-30px) scale(.85);
    pointer-events: none;
}

/* Letter instruction */
.letter-instruction {
    margin: 12px auto 20px;
    color: #a85c7b;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 2px;
    text-align: center;
    transition: opacity .4s ease;
}

.letter-stage.opened .letter-instruction {
    opacity: 0;
    visibility: hidden;
}

/* Letter paper */
.big-love-letter {
    position: relative;

    width: min(560px, 94%);
    min-height: 440px;
    height: auto;

    margin: 15px auto;
    padding: 30px 42px;

    border: 1px solid rgba(214,173,101,.55);
    border-radius: 12px;

    background: linear-gradient(145deg, #fffdf8, #fff0f4);

    box-shadow:
        0 18px 55px rgba(132,57,88,.15),
        inset 0 0 0 5px rgba(255,255,255,.65);

    color: #86546a;
    text-align: left;

    opacity: 0;
    visibility: hidden;
    transform: translateY(30px) scale(.96);

    transition: opacity .8s ease, transform .8s ease,
                visibility .8s ease;
}

.letter-stage.letter-visible .big-love-letter {
    opacity: 1;
    visibility: visible;
    transform: translateY(0) scale(1);
}

/* Letter top decoration */
.letter-top {
    display: flex;
    justify-content: space-between;
    align-items: center;

    padding-bottom: 15px;
    margin-bottom: 20px;

    border-bottom: 1px solid rgba(214,173,101,.4);

    color: #bd7891;
    font-size: 10px;
    letter-spacing: 2px;
}

/* Letter content */
.letter-content h2 {
    font-family: 'Great Vibes', cursive;
    color: #a83e68;
    font-size: 38px;
    font-weight: 400;
    text-align: left;
    margin-bottom: 20px;
}

.letter-content p {
    font-family: 'DM Sans', sans-serif;
    color: #805367;
    font-size: 13px;
    line-height: 1.85;
    text-align: left;
    margin-bottom: 14px;
}

.letter-signature {
    margin-top: 22px;
    color: #a3426b;
    font-size: 13px;
    line-height: 1.9;
}

.letter-bottom {
    margin-top: 25px;
    padding-top: 15px;

    border-top: 1px solid rgba(214,173,101,.4);

    color: #bd7891;
    font-size: 9px;
    letter-spacing: 4px;
    text-align: center;
}

/* Letter next button */
.letter-stage .letter-next {
    opacity: 0;
    visibility: hidden;
    pointer-events: none;
    transform: translateY(15px);

    margin: 22px auto 15px;
    position: relative;
    z-index: 20;

    transition: all .5s ease;
}

.letter-stage.letter-visible .letter-next {
    opacity: 1;
    visibility: visible;
    pointer-events: auto;
    transform: translateY(0);
}

/* ============================================
   RING PROPOSAL PAGE
   Matches your actual renderRing() HTML
============================================ */

#sceneContent .story-page:has(.ring-stage) {
    min-height: 650px;
}

.ring-stage {
    position: relative;
    width: min(550px, 100%);
    min-height: 390px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;

    margin: 20px auto;
    padding: 15px;

    cursor: pointer;
}

/* Box base */
.ring-box-base {
    position: absolute;
    top: 105px;
    left: 50%;

    width: 190px;
    height: 105px;

    transform: translateX(-50%);

    border-radius: 10px 10px 22px 22px;
    background: linear-gradient(135deg, #c94f80, #8e315c);

    box-shadow: 0 20px 35px rgba(110,30,65,.25);
    z-index: 2;
}

/* Box lid */
.ring-box-lid {
    position: absolute;
    top: 75px;
    left: 50%;

    width: 190px;
    height: 65px;

    transform: translateX(-50%);
    transform-origin: bottom center;

    border-radius: 12px;
    background: linear-gradient(135deg, #f0a5c0, #c94f80);

    transition: transform 1s ease;
    z-index: 4;
}

/* Diamond ring */
.ring {
    position: absolute;
    top: 110px;
    left: 50%;

    width: 75px;
    height: 75px;

    transform: translate(-50%, 30px);
    opacity: 0;

    transition: all 1s ease;
    z-index: 5;
}

.ring-band {
    position: absolute;
    top: 18px;
    left: 10px;

    width: 55px;
    height: 55px;

    border: 8px solid #e6bd65;
    border-radius: 50%;
}

.ring-stone {
    position: absolute;
    top: -8px;
    left: 27px;

    width: 23px;
    height: 23px;

    transform: rotate(45deg);

    border: 2px solid #fff;
    background: linear-gradient(135deg, #fff, #bceaff);

    box-shadow: 0 0 20px rgba(255,255,255,.95);
    z-index: 3;
}

/* Open box */
.ring-stage.opened .ring-box-lid {
    transform: translateX(-50%) rotateX(115deg) translateY(-15px);
}

.ring-stage.opened .ring {
    opacity: 1;
    transform: translate(-50%, -35px);
}

/* Ring instruction */
.ring-instruction {
    position: absolute;
    top: 235px;
    left: 0;
    right: 0;

    text-align: center;
    color: #a85c7b;

    font-size: 11px;
    font-weight: 600;
    letter-spacing: 3px;

    transition: opacity .5s ease;
}

/* Proposal reveal */
.proposal-reveal {
    position: relative;
    width: 100%;

    margin: 275px auto 20px;
    text-align: center;

    opacity: 0;
    visibility: hidden;
    transform: translateY(25px);

    transition: all .8s ease;
}

.proposal-reveal.visible {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.proposal-reveal h2 {
    font-family: 'Great Vibes', cursive;
    font-size: clamp(38px, 6vw, 52px);
    font-weight: 400;
    color: #a83e68;
    margin-bottom: 12px;
}

.proposal-reveal p {
    color: #87546b;
    font-size: 14px;
    line-height: 1.8;
}

.proposal-next {
    margin-top: 18px;
}

/* ============================================
   MOBILE RESPONSIVE
============================================ */

@media (max-width: 600px) {

    #sceneContent {
        padding: 15px 10px;
    }

    .story-page {
        min-height: 450px;
        padding: 38px 18px;
        border-radius: 22px;
    }

    .story-eyebrow {
        font-size: 9px;
        letter-spacing: 3px;
    }

    .story-heading {
        font-size: clamp(35px, 10vw, 48px);
    }

    .story-description {
        font-size: 14px;
    }

    #sceneContent .letter-page {
        padding: 30px 10px;
    }

    #sceneContent .letter-stage {
        width: 100%;
        min-height: 480px;
    }

    .letter-stage .envelope {
        transform: scale(.9);
    }

    .letter-stage.opened .envelope {
        transform: translateY(-30px) scale(.8);
    }

    .big-love-letter {
        width: 96%;
        min-height: 400px;
        padding: 25px 20px;
    }

    .letter-content h2 {
        font-size: 33px;
    }

    .letter-content p {
        font-size: 12px;
        line-height: 1.8;
    }

    .letter-top {
        font-size: 8px;
        letter-spacing: 1px;
    }

    .letter-bottom {
        font-size: 8px;
        letter-spacing: 2px;
    }

    .ring-stage {
        min-height: 420px;
    }

    .proposal-reveal {
        margin-top: 275px;
    }

    .story-next {
        padding: 14px 25px;
        font-size: 11px;
    }
}

@media (max-width: 380px) {
    .big-love-letter {
        padding: 22px 16px;
    }

    .letter-content p {
        font-size: 11px;
    }

    .letter-content h2 {
        font-size: 29px;
    }
}
/* LETTER SCROLL FIX */
.letter-page {
    min-height: 100vh;
    overflow-y: auto;
    padding-bottom: 60px;
}

.letter-stage {
    height: auto;
    min-height: 500px;
    overflow: visible;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding: 30px 15px 60px;
}

.big-love-letter {
    position: relative;
    width: min(92%, 650px);
    height: auto;
    max-height: none;
    overflow: visible;
    margin: 25px auto;
}

.letter-content {
    max-height: none;
    overflow: visible;
}

.letter-next {
    position: relative;
    margin: 25px auto;
}

@media (max-width: 600px) {
    .letter-page {
        padding: 25px 12px 50px;
    }

    .letter-stage {
        padding: 20px 8px 45px;
    }

    .big-love-letter {
        width: 100%;
    }
}

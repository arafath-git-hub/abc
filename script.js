
/* ==========================================
   ANTU — A NEW YEAR LOVE STORY 2027
   CINEMATIC INTERACTIVE STORY ENGINE
========================================== */

const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
const scene = document.getElementById("sceneContent");

let width, height;
let frame = 0;
let currentPage = 0;
let hearts = [];
let petals = [];
let stars = [];
let fireworks = [];
let openedLetter = false;
let openedRing = false;
let transitioning = false;

/* ---------- CINEMATIC STYLES ---------- */

const cinematicCSS = document.createElement("style");

cinematicCSS.textContent = `
#sceneContent {
  transition: opacity 1s ease, transform 1s ease;
}

#sceneContent.page-exit {
  opacity: 0;
  transform: scale(1.06);
}

.story-page {
  position: relative;
  z-index: 5;
  width: 100%;
  min-height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  animation: pageEntrance 1.3s cubic-bezier(.2,.8,.2,1) both;
}

.story-eyebrow {
  color: #f8dba7;
  font: 700 12px Manrope, Arial, sans-serif;
  letter-spacing: 6px;
  margin-bottom: 22px;
  text-shadow: 0 0 18px #f8dba7;
}

.story-heading {
  font: 600 clamp(65px, 13vw, 155px)/.95 'Cormorant Garamond', Georgia, serif;
  color: #fff1f7;
  text-shadow: 0 0 25px #ff8fc8, 0 0 70px #ed579e;
  margin: 10px 0;
}

.story-description {
  max-width: 720px;
  margin: 22px auto;
  color: #ffe7f1;
  font: 500 clamp(15px, 2vw, 22px)/1.8 Manrope, Arial, sans-serif;
  text-shadow: 0 2px 10px #000;
}

.story-next {
  margin-top: 35px;
  border: 1px solid #f8dba7;
  border-radius: 50px;
  padding: 15px 38px;
  color: #fff4f8;
  background: linear-gradient(135deg,#a92b69,#ed579e,#a92b69);
  font: 800 12px Manrope, Arial, sans-serif;
  letter-spacing: 3px;
  cursor: pointer;
  box-shadow: 0 0 25px #ed579e70;
  transition: .3s;
}

.story-next:hover {
  transform: translateY(-5px) scale(1.06);
  box-shadow: 0 0 40px #ff8fc8;
}

.story-hint {
  color: #f8dba7;
  font: 600 11px Manrope, Arial, sans-serif;
  letter-spacing: 3px;
  margin-top: 25px;
  animation: hintPulse 1.8s infinite;
}

/* LETTER SCENE */

.letter-stage {
  position: relative;
  width: min(85vw, 440px);
  height: 300px;
  perspective: 1000px;
  cursor: pointer;
  margin: 30px auto;
}

.envelope {
  position: absolute;
  inset: 55px 0 0;
  height: 210px;
  background: linear-gradient(145deg,#f5c4d8,#c66b96);
  border-radius: 7px;
  box-shadow: 0 20px 70px #0008, 0 0 35px #ff8fc855;
  overflow: visible;
}

.envelope::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg,#f9d9e7,#d78aaa);
  clip-path: polygon(0 0,50% 58%,100% 0);
  z-index: 4;
}

.envelope::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg,#b44d7d,#f0b5ce);
  clip-path: polygon(0 100%,50% 43%,100% 100%);
  z-index: 5;
}

.envelope-flap {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 115px;
  background: linear-gradient(145deg,#fce4ed,#d98eae);
  clip-path: polygon(0 0,100% 0,50% 100%);
  transform-origin: top;
  transition: transform 1.2s ease;
  z-index: 7;
}

.letter-paper {
  position: absolute;
  left: 7%;
  width: 86%;
  height: 190px;
  top: 10px;
  background: linear-gradient(135deg,#fff9ed,#f7e5d8);
  color: #78354f;
  padding: 20px;
  border-radius: 4px;
  z-index: 2;
  transform: translateY(75px);
  transition: transform 1.5s cubic-bezier(.2,.8,.2,1);
  overflow: hidden;
}

.letter-paper::before {
  content: "✦";
  display: block;
  color: #b8793d;
  font-size: 23px;
  margin-bottom: 10px;
}

.letter-seal {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%,-50%);
  width: 55px;
  height: 55px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #ffe5ed;
  background: radial-gradient(circle,#d96a92,#8e254f);
  box-shadow: 0 0 20px #8e254f;
  font-size: 25px;
  z-index: 9;
  transition: opacity .5s, transform .5s;
}

.letter-stage.opened .envelope-flap {
  transform: rotateX(180deg);
  z-index: 1;
}

.letter-stage.opened .letter-paper {
  transform: translateY(-35px);
  z-index: 8;
}

.letter-stage.opened .letter-seal {
  opacity: 0;
  transform: translate(-50%,-50%) scale(.2);
}

.letter-copy {
  opacity: 0;
  transform: translateY(15px);
  transition: opacity 1.2s ease .9s, transform 1.2s ease .9s;
  font: 600 14px/1.6 'Cormorant Garamond', Georgia, serif;
}

.letter-stage.opened .letter-copy {
  opacity: 1;
  transform: translateY(0);
}

/* RING BOX SCENE */

.ring-stage {
  width: 270px;
  height: 260px;
  position: relative;
  margin: 25px auto;
  cursor: pointer;
  perspective: 900px;
}

.ring-box-base {
  position: absolute;
  bottom: 20px;
  left: 30px;
  width: 210px;
  height: 115px;
  border-radius: 12px 12px 24px 24px;
  background: linear-gradient(135deg,#ffb3d2,#b52f70 55%,#7b164c);
  box-shadow: 0 25px 55px #0009, 0 0 35px #ff5ca855;
}

.ring-box-base::after {
  content: "";
  position: absolute;
  inset: 12px;
  border: 1px solid #ffd8e8aa;
  border-radius: 8px;
}

.ring-box-lid {
  position: absolute;
  bottom: 125px;
  left: 25px;
  width: 220px;
  height: 85px;
  border-radius: 13px;
  transform-origin: bottom;
  transform: rotateX(0);
  background: linear-gradient(145deg,#ffcee1,#d65b92 60%,#941c58);
  box-shadow: 0 8px 25px #0006;
  transition: transform 1.4s cubic-bezier(.2,.8,.2,1);
  z-index: 5;
}

.ring-box-lid::after {
  content: "";
  position: absolute;
  inset: 10px;
  border: 1px solid #ffe4ef99;
  border-radius: 8px;
}

.ring-stage.opened .ring-box-lid {
  transform: rotateX(115deg) translateY(-8px);
}

.ring {
  position: absolute;
  bottom: 115px;
  left: 50%;
  width: 90px;
  height: 90px;
  transform: translateX(-50%) translateY(50px) scale(.3);
  opacity: 0;
  z-index: 4;
  transition: all 1.6s cubic-bezier(.2,.8,.2,1) .7s;
}

.ring-band {
  position: absolute;
  left: 18px;
  top: 28px;
  width: 55px;
  height: 55px;
  border: 8px solid #f6dba1;
  border-radius: 50%;
  box-shadow: 0 0 15px #f8dba7;
}

.ring-stone {
  position: absolute;
  top: 0;
  left: 35px;
  width: 25px;
  height: 25px;
  background: linear-gradient(135deg,#fff,#a9e5ff,#fff);
  transform: rotate(45deg);
  border: 2px solid white;
  box-shadow: 0 0 20px white, 0 0 45px #ff8fc8;
}

.ring-stage.opened .ring {
  opacity: 1;
  transform: translateX(-50%) translateY(-35px) scale(1.15);
}

.ring-stage.opened .ring-stone {
  animation: diamondFlash 1.2s infinite alternate;
}

.hidden-proposal {
  opacity: 0;
  transform: translateY(25px);
  transition: opacity 1.3s ease, transform 1.3s ease;
}

.hidden-proposal.visible {
  opacity: 1;
  transform: translateY(0);
}

@keyframes pageEntrance {
  from { opacity: 0; transform: translateY(25px) scale(.97); filter: blur(8px); }
  to { opacity: 1; transform: translateY(0) scale(1); filter: blur(0); }
}

@keyframes hintPulse {
  0%,100% { opacity: .5; }
  50% { opacity: 1; }
}

@keyframes diamondFlash {
  from { filter: brightness(1); }
  to { filter: brightness(2); }
}

@media(max-width:600px) {
  .story-eyebrow { letter-spacing: 3px; }
  .letter-stage { transform: scale(.85); margin: 0 auto; }
}
`;

document.head.appendChild(cinematicCSS);

/* ---------- CANVAS ---------- */

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

/* ---------- PARTICLES ---------- */

const colors = ["#ff8fc8","#f8dba7","#ffffff","#ffb6d5","#dba6ff"];

function createHeart() {
  return {
    x: Math.random() * width,
    y: height + 30,
    size: Math.random() * 15 + 8,
    speed: Math.random() * .8 + .3,
    drift: Math.random() * .8 - .4,
    alpha: Math.random() * .5 + .2
  };
}

function createPetal() {
  return {
    x: Math.random() * width,
    y: -20,
    size: Math.random() * 12 + 7,
    speed: Math.random() * 1.1 + .4,
    rotation: Math.random() * 360,
    drift: Math.random() * 1.2 - .6
  };
}

for (let i = 0; i < 110; i++) {
  stars.push({
    x: Math.random() * width,
    y: Math.random() * height,
    size: Math.random() * 1.8 + .4,
    alpha: Math.random()
  });
}

for (let i = 0; i < 22; i++) hearts.push(createHeart());
for (let i = 0; i < 30; i++) petals.push(createPetal());

function drawHeart(h) {
  ctx.save();
  ctx.translate(h.x,h.y);
  ctx.scale(h.size/25,h.size/25);
  ctx.globalAlpha = h.alpha;
  ctx.fillStyle = "#ff77b6";
  ctx.shadowBlur = 18;
  ctx.shadowColor = "#ff4d9b";
  ctx.beginPath();
  ctx.moveTo(0,22);
  ctx.bezierCurveTo(-45,-5,-25,-30,0,-12);
  ctx.bezierCurveTo(25,-30,45,-5,0,22);
  ctx.fill();
  ctx.restore();
}

function drawPetal(p) {
  ctx.save();
  ctx.translate(p.x,p.y);
  ctx.rotate(p.rotation*Math.PI/180);
  const g = ctx.createLinearGradient(-10,-10,10,10);
  g.addColorStop(0,"#ffe6f1");
  g.addColorStop(.5,"#ff80b5");
  g.addColorStop(1,"#c32162");
  ctx.fillStyle = g;
  ctx.shadowBlur = 12;
  ctx.shadowColor = "#ff4d91";
  ctx.beginPath();
  ctx.ellipse(0,0,p.size/2,p.size,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();
}

function createFirework() {
  const x = Math.random()*width*.8 + width*.1;
  const y = Math.random()*height*.45 + height*.08;
  const color = colors[Math.floor(Math.random()*colors.length)];
  const particles = [];

  for (let i=0;i<90;i++) {
    const angle = Math.random()*Math.PI*2;
    const speed = Math.random()*5+1;
    particles.push({
      x,y,
      vx:Math.cos(angle)*speed,
      vy:Math.sin(angle)*speed,
      alpha:1,
      size:Math.random()*2+1
    });
  }
  fireworks.push({particles,color});
}

function drawFireworks() {
  fireworks.forEach((f,index)=>{
    f.particles.forEach(p=>{
      p.x += p.vx;
      p.y += p.vy;
      p.vy += .025;
      p.vx *= .99;
      p.vy *= .99;
      p.alpha -= .012;

      if(p.alpha>0) {
        ctx.globalAlpha=p.alpha;
        ctx.fillStyle=f.color;
        ctx.shadowBlur=15;
        ctx.shadowColor=f.color;
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();
      }
    });
    if(f.particles.every(p=>p.alpha<=0)) fireworks.splice(index,1);
  });
  ctx.globalAlpha=1;
}

/* ---------- STORY PAGES ---------- */

const pages = [
  {
    type:"normal",
    eyebrow:"A LITTLE SURPRISE FOR SOMEONE SPECIAL",
    title:"A New Beginning",
    message:"Some moments deserve to be remembered forever."
  },
  {
    type:"normal",
    eyebrow:"THIS STORY IS FOR",
    title:"ANTU",
    message:"Today, I made something special just for you."
  },
  {
    type:"normal",
    eyebrow:"A NEW CHAPTER BEGINS",
    title:"2027",
    message:"May your days be filled with happiness, love and beautiful surprises."
  },
  {
    type:"letter",
    eyebrow:"SOMETHING FROM MY HEART",
    title:"A Little Letter"
  },
  {
    type:"normal",
    eyebrow:"THERE IS SOMETHING BEAUTIFUL ABOUT YOU",
    title:"Your Smile",
    message:"Your presence makes ordinary moments feel a little more magical."
  },
  {
    type:"normal",
    eyebrow:"BEFORE THE FINAL SURPRISE",
    title:"One More Thing",
    message:"I have something special I want to ask you..."
  },
  {
    type:"ring"
  },
  {
    type:"normal",
    eyebrow:"A QUESTION FROM MY HEART",
    title:"Will You Be Mine?",
    message:"Antu, I would love to create more beautiful memories with you."
  },
  {
    type:"normal",
    eyebrow:"WITH LOVE, ALWAYS",
    title:"Forever",
    message:"Here's to more smiles, more memories and a wonderful year ahead. ♥"
  }
];

/* ---------- PAGE HTML ---------- */

function nextButton() {
  return `<button class="story-next" data-action="next">NEXT PAGE →</button>`;
}

function normalPage(p,index) {
  return `
    <div class="story-page">
      <div class="story-eyebrow">${p.eyebrow}</div>
      <div class="story-heading">${p.title}</div>
      <div class="story-description">${p.message}</div>
      ${index===2 ? '<div class="heart">♥</div>' : ''}
      ${index===8 ? '<div class="heart">♥</div>' : ''}
      ${nextButton()}
    </div>`;
}

function letterPage() {
  return `
    <div class="story-page">
      <div class="story-eyebrow">A MESSAGE JUST FOR YOU</div>
      <div class="story-heading" style="font-size:clamp(48px,8vw,85px)">A Little Letter</div>

      <div class="letter-stage" data-action="letter">
        <div class="envelope">
          <div class="letter-paper">
            <div class="letter-copy">
              Dear Antu,<br><br>
              I may not always find the perfect words,
              but I hope you know how special you are.
              You deserve all the happiness in the world.
              <br><br>
              With love, always. ♥
            </div>
          </div>
          <div class="envelope-flap"></div>
          <div class="letter-seal">♥</div>
        </div>
      </div>

      <div class="story-hint" id="letterHint">TAP THE LETTER TO OPEN</div>
      <div id="letterNext" style="display:none">${nextButton()}</div>
    </div>`;
}

function ringPage() {
  return `
    <div class="story-page">
      <div class="ring-stage" data-action="ring">
        <div class="ring-box-base"></div>
        <div class="ring-box-lid"></div>
        <div class="ring">
          <div class="ring-band"></div>
          <div class="ring-stone"></div>
        </div>
      </div>

      <div class="story-hint" id="ringHint">TAP TO OPEN</div>

      <div class="hidden-proposal" id="proposalText">
        <div class="story-eyebrow">ONE QUESTION. ONE HEART.</div>
        <div class="proposal-question">Antu...</div>
        <div class="story-description">Will You Be Mine?</div>
        <div class="story-description" style="font-size:14px">I would love to make more beautiful memories with you. ♥</div>
        ${nextButton()}
      </div>
    </div>`;
}

function renderPage(index) {
  const p = pages[index];
  if (!p) return;

  openedLetter = false;
  openedRing = false;

  if (p.type === "letter") {
    scene.innerHTML = letterPage();
  } else if (p.type === "ring") {
    scene.innerHTML = ringPage();
  } else {
    scene.innerHTML = normalPage(p,index);
  }

  scene.classList.remove("page-exit");

  if(index===2) {
    for(let i=0;i<8;i++) setTimeout(createFirework,i*400);
  }

  if(index===8) {
    for(let i=0;i<14;i++) setTimeout(createFirework,i*350);
  }
}

/* ---------- NAVIGATION ---------- */

function goNext() {
  if(transitioning) return;
  transitioning = true;

  scene.classList.add("page-exit");

  setTimeout(()=>{
    currentPage++;
    if(currentPage>=pages.length) currentPage=pages.length-1;
    renderPage(currentPage);
    transitioning=false;
  },850);
}

/* ---------- INTERACTIONS ---------- */

scene.addEventListener("click",function(event) {
  const next = event.target.closest('[data-action="next"]');
  if(next) {
    event.stopPropagation();
    goNext();
    return;
  }

  const letter = event.target.closest('[data-action="letter"]');
  if(letter && !openedLetter) {
    openedLetter=true;
    letter.classList.add("opened");

    const hint=document.getElementById("letterHint");
    if(hint) hint.textContent="YOUR LETTER IS OPEN";

    setTimeout(()=>{
      const button=document.getElementById("letterNext");
      if(button) button.style.display="block";
    },2400);

    return;
  }

  const ring = event.target.closest('[data-action="ring"]');
  if(ring && !openedRing) {
    openedRing=true;
    ring.classList.add("opened");

    const hint=document.getElementById("ringHint");
    if(hint) hint.style.display="none";

    setTimeout(()=>{
      const proposal=document.getElementById("proposalText");
      if(proposal) proposal.classList.add("visible");
      for(let i=0;i<6;i++) setTimeout(createFirework,i*350);
    },1900);
  }
});

/* ---------- MAIN ANIMATION ---------- */

function animate() {
  frame++;
  ctx.clearRect(0,0,width,height);

  stars.forEach(s=>{
    s.alpha += (Math.random()-.5)*.025;
    s.alpha=Math.max(.15,Math.min(1,s.alpha));
    ctx.globalAlpha=s.alpha;
    ctx.fillStyle="#ffe4f1";
    ctx.shadowBlur=12;
    ctx.shadowColor="#ff91c4";
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.size,0,Math.PI*2);
    ctx.fill();
  });

  ctx.globalAlpha=1;

  hearts.forEach((h,i)=>{
    h.y-=h.speed;
    h.x+=h.drift;
    drawHeart(h);
    if(h.y<-50) hearts[i]=createHeart();
  });

  petals.forEach((p,i)=>{
    p.y+=p.speed;
    p.x+=p.drift+Math.sin(p.y*.015)*.5;
    p.rotation+=1;
    drawPetal(p);
    if(p.y>height+30) petals[i]=createPetal();
  });

  if(frame%130===0) createFirework();

  drawFireworks();
  requestAnimationFrame(animate);
}

/* ---------- START ---------- */

renderPage(0);
animate();

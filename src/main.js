import "./style.css";

/* ==========================================
            STORY SCENES
========================================== */

const scenes = {
    walk: "assets/images/walk.png",
    slip: "assets/images/slip.png",
    bounce: "assets/images/bounce.png",
    click: "assets/images/click.png",
    celebrate: "assets/images/celebrate.png",
    letter: "assets/images/letter.png"
};

/* ==========================================
            AUDIO
========================================== */

const BASE = import.meta.env.BASE_URL;

const fireworksAudio = new Audio(BASE + "assets/music/fireworks.mp3");
const meiBhagaAudio = new Audio(BASE + "assets/music/mei_bhaga.wav");

fireworksAudio.volume = 0.8;
meiBhagaAudio.volume = 0.45;
meiBhagaAudio.loop = true;


/* ==========================================
            APP
========================================== */

const app = document.querySelector("#app");

/* ---------- Background Image ---------- */

const scene = document.createElement("img");
scene.id = "scene";
scene.src = scenes.walk;
app.appendChild(scene);

/* ---------- Overlay ---------- */

const overlay = document.createElement("div");
overlay.id = "overlay";
app.appendChild(overlay);

const title = document.createElement("h1");
title.id = "title";
title.innerText = "A Little Surprise...";
overlay.appendChild(title);

const subtitle = document.createElement("p");
subtitle.id = "subtitle";
subtitle.innerText = "Delievery for you";
overlay.appendChild(subtitle);

/* ---------- Magic Ball ---------- */

const ball = document.createElement("div");
ball.id = "magicBall";
ball.style.display = "none";
app.appendChild(ball);

/* ---------- White Flash ---------- */

const flash = document.createElement("div");

flash.id = "flash";

app.appendChild(flash);

/* ---------- Letter Glow ---------- */

const letterGlow = document.createElement("div");

letterGlow.id = "letterGlow";

letterGlow.style.display = "none";

app.appendChild(letterGlow);

/* ==========================================
            VARIABLES
========================================== */

let sceneState = "walk";

let clickCount = 0;

let ballVisible = false;

// Center point where the ball hovers
const centerX = window.innerWidth * 0.72;
const centerY = window.innerHeight * 0.68;

// Current position
let x = centerX;
let y = centerY;

// Animation values
let angle = 0;
let pulse = 0;

// Hover size
let radiusX = 140;
let radiusY = 90;

/* ==========================================
            CHANGE SCENE
========================================== */

function showScene(src){

    scene.style.opacity = 0;

    setTimeout(()=>{

        scene.src = src;

        scene.onload = ()=>{

            scene.style.opacity = 1;

        }

    },500);

}

/* ==========================================
            STORY
========================================== */

setTimeout(() => {

    sceneState = "slip";
    showScene(scenes.slip);

}, 4500);

setTimeout(() => {

    sceneState = "bounce";
    showScene(scenes.bounce);

}, 9000);

setTimeout(() => {

    sceneState = "click";

    showScene(scenes.click);

    title.innerHTML = "";

    subtitle.innerHTML = "✨ Charge the Magic Birthday Ball ✨";

    ballVisible = true;

    ball.style.display = "block";

    animateBall();

}, 12500);



/* ==========================================
            FLOATING BALL
========================================== */

function animateBall() {

    function loop() {

        if (!ballVisible) return;

        angle += 0.02;
        pulse += 0.03;

        x = centerX + Math.cos(angle) * radiusX;
        y = centerY + Math.sin(angle * 1.4) * radiusY;

        const scale = 1 + Math.sin(pulse) * 0.08;

        ball.style.left = x + "px";
        ball.style.top = y + "px";

        ball.style.transform = `
            translate(-50%, -50%)
            scale(${scale})
            rotate(${Math.sin(angle) * 10}deg)
        `;

        requestAnimationFrame(loop);

    }

    loop();

}

/* ==========================================
            CLICK BALL
========================================== */

ball.addEventListener("click",()=>{

    clickCount++;

    chargeBall();

});

/* ==========================================
            CHARGE BALL
========================================== */

function chargeBall(){
    
    if(clickCount > 5) return;

    ball.animate([

        {transform:"translate(-50%,-50%) scale(1)"},

        {transform:"translate(-50%,-50%) scale(1.25)"},

        {transform:"translate(-50%,-50%) scale(1)"}

    ],{

        duration:180

    });

    ball.style.filter=
    `brightness(${1+clickCount*0.35})`;

    ball.style.boxShadow=
    `
    0 0 ${25+clickCount*15}px gold,
    0 0 ${70+clickCount*25}px hotpink,
    0 0 ${120+clickCount*35}px orange
    `;

    subtitle.innerHTML=
    `✨ Magic Energy : ${clickCount}/5 ✨`;

    for(let i=0;i<20;i++){

        createSpark();

    }

    if(clickCount>=5){

    beginCelebration();



    }

}

/* ==========================================
            MAGIC SPARK
========================================== */

function createSpark(){

    const s=document.createElement("div");

    s.className="spark";

    app.appendChild(s);

    const sx=x+(Math.random()*80-40);

    const sy=y+(Math.random()*80-40);

    s.style.left=sx+"px";

    s.style.top=sy+"px";

    const dx=Math.random()*80-40;

    const dy=Math.random()*80-40;

    s.animate([

        {

            transform:"translate(0,0) scale(1)",

            opacity:1

        },

        {

            transform:`translate(${dx}px,${dy}px) scale(0)`,

            opacity:0

        }

    ],{

        duration:700

    });

    setTimeout(()=>{

        s.remove();

    },700);

}

/* ==========================================
        BEGIN CELEBRATION
========================================== */

function beginCelebration(){

    ballVisible = false;

    ball.style.pointerEvents = "none";

    flashScreen();

    setTimeout(()=>{

        explodeBall();

    },220);

}

/* ==========================================
        BALL EXPLOSION
========================================== */

function explodeBall(){

    ball.style.display="none";

    for(let i=0;i<350;i++){

        createParticle(x,y);

    }

    cameraShake();

    setTimeout(()=>{

        showCelebration();

    },1400);

    setTimeout(()=>{

    fireworksAudio.currentTime = 0;
    fireworksAudio.play();

    launchFireworks();

    },600);

}

function flashScreen(){

    flash.animate(

    [

        {opacity:0},

        {opacity:1},

        {opacity:0}

    ],

    {

        duration:500,

        easing:"ease-out"

    });

}

/* ==========================================
        EXPLOSION PARTICLES
========================================== */

function createParticle(px,py){

    const p=document.createElement("div");

    p.className="particle";

    app.appendChild(p);

    let angle=Math.random()*Math.PI*2;

    let speed=Math.random()*14+4;

    let vx=Math.cos(angle)*speed;

    let vy=Math.sin(angle)*speed;

    let life=100;

    function update(){

        px+=vx;

        py+=vy;

        vy+=0.12;

        vx*=0.99;

        life--;

        p.style.left=px+"px";

        p.style.top=py+"px";

        p.style.opacity=life/100;

        if(life<=0){

            p.remove();

            return;

        }

        requestAnimationFrame(update);

    }

    update();

}

/* ==========================================
        FIREWORKS
========================================== */

function launchFireworks(){

    for(let i=0;i<8;i++){

        setTimeout(()=>{

            let fx=Math.random()*window.innerWidth;

            let fy=Math.random()*window.innerHeight*0.5;

            for(let j=0;j<90;j++){

                createFirework(fx,fy);

            }

        },i*300);

    }

}

function createFirework(x,y){

    const f=document.createElement("div");

    f.className="firework";

    app.appendChild(f);

    let angle=Math.random()*Math.PI*2;

    let speed=Math.random()*8+3;

    let vx=Math.cos(angle)*speed;

    let vy=Math.sin(angle)*speed;

    let life=80;

    function animate(){

        x+=vx;

        y+=vy;

        vy+=0.05;

        life--;

        f.style.left=x+"px";

        f.style.top=y+"px";

        f.style.opacity=life/80;

        if(life<=0){

            f.remove();

            return;

        }

        requestAnimationFrame(animate);

    }

    animate();

}

/* ==========================================
        CAMERA SHAKE
========================================== */

function cameraShake(){

    app.animate([

        {transform:"translate(0px,0px)"},

        {transform:"translate(-8px,5px)"},

        {transform:"translate(8px,-5px)"},

        {transform:"translate(-5px,8px)"},

        {transform:"translate(0px,0px)"}

    ],{

        duration:500

    });

}

/* ==========================================
        CELEBRATION SCENE
========================================== */

function showCelebration(){

    showScene(scenes.celebrate);

    title.innerHTML="🎉 HAPPY BIRTHDAY 🎉";

    subtitle.innerHTML="Always stay heathy";

    scene.animate(

    [

        {

            transform:"scale(1.18)"

        },

        {

            transform:"scale(1)"

        }

    ],

    {

        duration:4500,

        fill:"forwards"

    });

    startConfetti();
    setTimeout(() => {

    document.querySelectorAll(".confetti").forEach(c => c.remove());

     }, 7000);

    startBalloons();

    setTimeout(showLetterScene,9000);

    setTimeout(()=>{

    showLetterScene();

    },8000);

}

/* ==========================================
        CONFETTI
========================================== */

function startConfetti(){

    for(let i=0;i<250;i++){

        const c=document.createElement("div");

        c.className="confetti";

        c.style.left=Math.random()*100+"vw";

        c.style.animationDelay=Math.random()*4+"s";

        c.style.background=
        `hsl(${Math.random()*360},100%,60%)`;

        app.appendChild(c);

    }

}

setTimeout(() => {

    document.querySelectorAll(".confetti").forEach(c => c.remove());

},10000);

function startBalloons(){

    for(let i=0;i<18;i++){

        const b=document.createElement("div");

        b.className="balloon";

        b.innerHTML="🎈";

        b.style.left=Math.random()*100+"vw";

        b.style.bottom="-80px";

        b.style.fontSize=(40+Math.random()*35)+"px";

        b.style.animationDuration=(8+Math.random()*5)+"s";

        app.appendChild(b);

    }

}

/* ==========================================
        LETTER SPARK
========================================== */

function createLetterSpark(){

    const s = document.createElement("div");

    s.className = "spark";

    s.style.left = (window.innerWidth * 0.49 + Math.random()*180 - 90) + "px";

    s.style.top = (window.innerHeight * 0.77 + Math.random()*100 - 50) + "px";

    app.appendChild(s);

    s.animate(
    [
        {
            opacity:0,
            transform:"scale(0)"
        },
        {
            opacity:1,
            transform:"scale(1)"
        },
        {
            opacity:0,
            transform:"scale(0)"
        }
    ],
    {
        duration:900
    });

    setTimeout(()=>{
        s.remove();
    },900);

}


/* ==========================================
        LETTER SCENE
========================================== */

function showLetterScene(){
 
    fireworksAudio.pause();
    fireworksAudio.currentTime = 0;
    
    sceneState = "letter";

    showScene(scenes.letter);

    title.innerHTML = "";

    subtitle.innerHTML = "✨ Click the glowing letter ✨";

    // make image glow softly
    scene.classList.add("letterScene");

}


/* ==========================================
        LETTER MAGIC
========================================== */

const sparkleInterval = setInterval(()=>{

    if(sceneState !== "letter") return;

    createLetterSpark();

},250);


/* ==========================================
        LETTER CLICK
========================================== */

scene.addEventListener("click",(e)=>{

    if(sceneState !== "letter") return;

    const rect = scene.getBoundingClientRect();

    const mouseX = (e.clientX - rect.left) / rect.width;

    const mouseY = (e.clientY - rect.top) / rect.height;

    // CHANGE THESE VALUES AFTER TESTING
    if(
        mouseX > 0.38 &&
        mouseX < 0.62 &&
        mouseY > 0.62 &&
        mouseY < 0.87
    ){

        scene.classList.remove("letterScene");

        openLetter();

}
});


/* ==========================================
        OPEN LETTER
========================================== */

function openLetter(){

    meiBhagaAudio.currentTime = 0;
    meiBhagaAudio.play()
    .then(() => {
    console.log("✅ Fireworks started");
    })
    .catch(err => {
    console.error("❌ Fireworks failed:", err);
    });

launchFireworks();

    // Prevent opening twice
    if(document.getElementById("openLetter")) return;

    // Play opening sound
    const audio = document.getElementById("letterAudio");

    if(audio){
        audio.currentTime = 0;
        audio.play();
    }

    const letter = document.createElement("div");

    letter.id = "openLetter";

    letter.innerHTML = `

        <div id="paper">

            <h2> Greetings Madame!!! </h2>
            <h4> Though miles may stretch both far and wide,<br>
             Love walks forever by our side.<br>
             For home is more than walls or land,<br>
             It's every heart, it's every hand.<br>

             The roads may lead where dreams begin,<br>
             Yet home still softly lives within.<br>
             In every smile, in every prayer,<br>
             The ones we love are always there.<br>

             So if your heart feels drawn today <br>
             To familiar voices far away,<br>
             Don't hide the tears that gently start—<br>
             They're simply echoes of the heart.<br><br>
             
             Thank you for always being such a wonderful friend to our little idiot.<br>
             I truly hope she isn't giving you too much trouble! Your friendship means a lot, and <br> 
             I hope you'll continue to stand by each other through every laugh, every challenge, <br> 
             and every new chapter that life brings. <br>

             On your special day, I wish you endless happiness, good health, unforgettable memories, <br>
             and the strength to achieve every dream you hold close to your heart. May every step you take <br>
             lead you to something even more beautiful than you imagined. <br>

             Wishing you the happiest birthday and a year filled with countless reasons to smile. <br>
             Happy Birthday! 🎉✨<br>
             Ab status dekha toh socha nhi wish karoonga toh bolenge kaisa sa hai ye 
             so thoda kar diya.<br>
             Once a coder always a coder 😎</h4>


            <div id="poem"></div>

        </div>
        <div id="signature">

        <img src="${BASE}assets/images/Wolf boy.jpg" id="wolfImg">

</div>

    `;

    app.appendChild(letter);

    typePoem();

}


/* ==========================================
            POEM
========================================== */

const poem = [

"",

""

];


/* ==========================================
        TYPEWRITER EFFECT
========================================== */

function typePoem(){

    const area = document.getElementById("poem");

    area.innerHTML = "";

    let line = 0;

    function next(){

        if(line >= poem.length) return;

        area.innerHTML += poem[line] + "<br>";

        line++;

        setTimeout(next,800);

    }

    next();

}
import "./style.css";

/* ==========================================
            STORY SCENES
========================================== */

const scenes = {

walk:"assets/images/scene1_walk.png",

bench:"assets/images/scene2_bench.png",

firefly:"assets/images/scene3_firefly.png",

coverEyes:"assets/images/scene4_covereyes.png",

foxReveal:"assets/images/scene5_fox.png",

letter:"assets/images/scene6_letter.png",

hilltop:"assets/images/scene7_hilltop.png"

};

/* ==========================================
            AUDIO
========================================== */

const BASE = import.meta.env.BASE_URL;

/* ---------- Story Music (Scene 1 → Scene 6) ---------- */

const storyMusic = new Audio(
    BASE + "assets/music/we_have_come_a_long_way.wav"
);

storyMusic.volume = 0.45;
storyMusic.loop = false;

/* ---------- Ending Piano (Scene 7) ---------- */

const endingMusic = new Audio(
    BASE + "assets/music/silent_voice_piano.wav"
);

endingMusic.volume = 0;
endingMusic.loop = true;


/* ==========================================
        PLAY STORY MUSIC
========================================== */

function playStoryMusic(){

    storyMusic.currentTime = 0;

    storyMusic.play().catch(err=>{

        console.log("Story music blocked until user interaction.");

    });

}


/* ==========================================
        FADE TO ENDING MUSIC
========================================== */

function fadeToEndingMusic(){

    endingMusic.currentTime = 0;
    endingMusic.volume = 0;

    endingMusic.play();

    const fade = setInterval(()=>{

        if(storyMusic.volume > 0.02){

            storyMusic.volume -= 0.02;

        }

        if(endingMusic.volume < 0.45){

            endingMusic.volume += 0.02;

        }

        if(storyMusic.volume <= 0.02){

            storyMusic.pause();
            storyMusic.currentTime = 0;

            storyMusic.volume = 0.45;
            endingMusic.volume = 0.45;

            clearInterval(fade);

        }

    },100);

}

/* ==========================================
            APP
========================================== */

const app = document.querySelector("#app");

/* ---------- Background Image ---------- */

const scene = document.createElement("img");
scene.id = "scene";
scene.src = scenes.walk;
scene.style.opacity = "0"; // Hide until story begins
app.appendChild(scene);


/* ==========================================
        INTRO SCREEN
========================================== */

const intro = document.createElement("div");
intro.id = "introScreen";

intro.innerHTML = `
    <div id="introContent">

        <h1>A Little Surprise...</h1>

        <p>
            Someone asked me to deliver
            something very special.
        </p>

        <div id="startButton">
            ✨ Click to Begin ✨
        </div>

    </div>
`;

app.appendChild(intro);


/* ==========================================
            OVERLAY
========================================== */

const overlay = document.createElement("div");
overlay.id = "overlay";
overlay.style.display = "none";     // Don't show yet
app.appendChild(overlay);

const title = document.createElement("h1");
title.id = "title";
title.innerText = "A Little Surprise...";
overlay.appendChild(title);

const subtitle = document.createElement("p");
subtitle.id = "subtitle";
subtitle.innerText = "Someone sent a little bit of magic ✨";
overlay.appendChild(subtitle);


/* ==========================================
            MAGIC FIREFLY
========================================== */

const firefly = document.createElement("div");
firefly.id = "firefly";
firefly.style.display = "none";
app.appendChild(firefly);


/* ==========================================
            WHITE FLASH
========================================== */

const flash = document.createElement("div");
flash.id = "flash";
app.appendChild(flash);


/* ==========================================
            LETTER GLOW
========================================== */

const letterGlow = document.createElement("div");
letterGlow.id = "letterGlow";
letterGlow.style.display = "none";
app.appendChild(letterGlow);

/* ==========================================
            VARIABLES
========================================== */

let sceneState = "walk";

// Firefly interaction
let fireflyClicks = 0;

let fireflyVisible = false;

// Firefly floating position
const centerX = window.innerWidth * 0.52;
const centerY = window.innerHeight * 0.50;

let fireflyX = centerX;
let fireflyY = centerY;

let fireflyAngle = 0;
let fireflyPulse = 0;

// Hover movement
const radiusX = 90;
const radiusY = 50;

/* ==========================================
        START STORY
========================================== */

document
.getElementById("startButton")
.addEventListener("click", startStory);

function startStory(){

    playStoryMusic();

    intro.animate(
    [
        {opacity:1},
        {opacity:0}
    ],
    {
        duration:800,
        fill:"forwards"
    });

    setTimeout(()=>{

        intro.remove();

        overlay.style.display = "flex";

        scene.style.opacity = "1";

        startTimeline();

    },800);

}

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

function startTimeline(){

    // Scene 1 is already visible.

    title.innerHTML = "";
    subtitle.innerHTML = "Someone sent a little bit of magic ✨";


    /* ---------- Scene 2 ---------- */

    setTimeout(()=>{

        sceneState = "bench";

        showScene(scenes.bench);

        subtitle.innerHTML =
        "A new place... a new beginning.";

    },4000);


    /* ---------- Scene 3 ---------- */

    setTimeout(()=>{

        sceneState = "firefly";

        showScene(scenes.firefly);

        subtitle.innerHTML =
        "✨ Something magical catches your eye...";

        fireflyVisible = true;

        firefly.style.display = "block";

        animateFirefly();

    },8000);

}


// Scene 4 and onward will NOT happen automatically.
// They will happen after the player interacts with the firefly.


/* ==========================================
            FLOATING FIREFLY
========================================== */

function animateFirefly() {

    function loop() {

        if (!fireflyVisible) return;

        fireflyAngle += 0.02;
        fireflyPulse += 0.04;

        fireflyX = centerX + Math.cos(fireflyAngle) * radiusX;
        fireflyY = centerY + Math.sin(fireflyAngle * 1.4) * radiusY;

        const scale = 1 + Math.sin(fireflyPulse) * 0.12;

        firefly.style.left = fireflyX + "px";
        firefly.style.top = fireflyY + "px";

        firefly.style.transform = `
            translate(-50%, -50%)
            scale(${scale})
        `;

        requestAnimationFrame(loop);

    }

    loop();

}

/* ==========================================
            CLICK FIREFLY
========================================== */

firefly.addEventListener("click", () => {

    fireflyClicks++;

    interactFirefly();

});


/* ==========================================
        FIREFLY INTERACTION
========================================== */

function interactFirefly(){

    if(fireflyClicks > 3) return;

    firefly.animate([

        {transform:"translate(-50%,-50%) scale(1)"},

        {transform:"translate(-50%,-50%) scale(1.35)"},

        {transform:"translate(-50%,-50%) scale(1)"}

    ],{

        duration:220

    });

    firefly.style.filter =
        `brightness(${1 + fireflyClicks * 0.4})`;

    firefly.style.boxShadow = `
        0 0 ${20 + fireflyClicks * 12}px gold,
        0 0 ${45 + fireflyClicks * 18}px #ffd84d,
        0 0 ${75 + fireflyClicks * 22}px rgba(255,230,120,.8)
    `;

    const messages = [

    "✨ The little light seems curious...",

    "✨ It's beginning to trust you...",

    "✨ Something wonderful is about to happen..."

    ];

    subtitle.innerHTML = messages[fireflyClicks - 1];

    for(let i=0;i<12;i++){

        createSpark();

    }

    if(fireflyClicks >= 3){

        revealFox();

    }

}


/* ==========================================
            MAGIC SPARK
========================================== */

function createSpark(){

    const s = document.createElement("div");

    s.className = "spark";

    app.appendChild(s);

    // Sparkles appear around the firefly
    const sx = fireflyX + (Math.random() * 60 - 30);
    const sy = fireflyY + (Math.random() * 60 - 30);

    s.style.left = sx + "px";
    s.style.top = sy + "px";

    const dx = Math.random() * 80 - 40;
    const dy = Math.random() * 80 - 40;

    s.animate([

        {
            transform: "translate(0,0) scale(1)",
            opacity: 1
        },

        {
            transform: `translate(${dx}px,${dy}px) scale(0)`,
            opacity: 0
        }

    ],{

        duration:700,
        easing:"ease-out"

    });

    setTimeout(()=>{

        s.remove();

    },700);

}
/* ==========================================
        FOX REVEAL
========================================== */

function revealFox(){

    fireflyVisible = false;

    firefly.style.display = "none";

    subtitle.innerHTML = "";



    /* ---------- Scene 4 ---------- */

    sceneState = "coverEyes";

    showScene(scenes.coverEyes);

    title.innerHTML = "";

    subtitle.innerHTML =
    "🙈 Guess who's here...";



    /* ---------- Scene 5 ---------- */

    setTimeout(()=>{

        sceneState = "foxReveal";

        showScene(scenes.foxReveal);

        subtitle.innerHTML =
        "🦊 Even from far away... someone still cares.";

        scene.animate(

        [

            {transform:"scale(1.08)"},

            {transform:"scale(1.00)"}

        ],

        {

            duration:6000,

            fill:"forwards"

        });

    },4000);



    /* ---------- Scene 6 ---------- */

    setTimeout(()=>{

        subtitle.innerHTML =
        "✨ There's something waiting for you...";

        showLetterScene();

    },16000);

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

    sceneState = "letter";

    showScene(scenes.letter);

    title.innerHTML = "";

    subtitle.innerHTML = "💌 Someone left you a little message...";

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

        subtitle.innerHTML = "";

        scene.animate([

        {transform:"scale(1)"},

        {transform:"scale(1.04)"},

        {transform:"scale(1)"}
 
        ],{

        duration:600

        });

        setTimeout(()=>{

        openLetter();

        },500);

        }
});


/* ==========================================
        OPEN LETTER
========================================== */

function openLetter(){

    // Prevent opening twice
    if(document.getElementById("openLetter")) return;

    // Play background music
    meiBhagaAudio.currentTime = 0;

    meiBhagaAudio.play().catch(() => {});

    // Optional paper opening sound
    const audio = document.getElementById("letterAudio");

    if(audio){

        audio.currentTime = 0;

        audio.play().catch(() => {});

    }

    const letter = document.createElement("div");

    letter.id = "openLetter";

    letter.innerHTML = `

        <div id="paper">

            <h2>A Little Letter For You </h2>

            <h4>

                Dear Friend,

                <br><br>

                Maybe today felt a little lonely.

                <br><br>

                Maybe everyone around you already seemed to know each other.

                <br><br>

                Maybe home suddenly felt much farther away than you expected.

                <br><br>

                But every new place feels unfamiliar before it becomes home.

                <br><br>

                Every friendship begins with one smile...

                one hello...

                one random conversation.

                <br><br>

                The people you'll laugh with tomorrow

                are strangers today.

                <br><br>

                So don't rush.

                Don't lose hope.

                Keep being yourself.

                <br><br>

                You're stronger than you think,

                kinder than you realize,

                and braver than you give yourself credit for.

                <br><br>

                I simply wanted to remind you...

                you're never truly walking alone.

                <br><br>

                Keep smiling.

                Keep believing.

                Keep going.

                <br><br>

                ❤️

            </h4>

            <div id="poem"></div>

        </div>

        <div id="signature">

            <img src="${BASE}assets/images/fox.png" id="wolfImg">

        </div>

    `;

    app.appendChild(letter);

    typePoem();

    // Move to final hilltop scene after the letter

    // When the story soundtrack ends,
// smoothly transition to the piano scene.

storyMusic.onended = () => {

    fadeToEndingMusic();

    letter.animate(

    [

        {

            opacity:1,

            transform:"scale(1)"

        },

        {

            opacity:0,

            transform:"scale(0.96)"

        }

    ],

    {

        duration:1500,

        fill:"forwards",

        easing:"ease"

    });

    setTimeout(()=>{

        letter.remove();

        showHilltopScene();

    },1500);

    };

}


/* ==========================================
        HILLTOP SCENE
========================================== */

function showHilltopScene(){

    fadeToEndingMusic();

    sceneState = "hilltop";

    showScene(scenes.hilltop);
    scene.animate(

 [
    { transform:"scale(1.08)" },
    { transform:"scale(1.00)" }
 ],

 {
    duration:90000,
    fill:"forwards",
    easing:"linear"
 });

    title.innerHTML = "";

    subtitle.innerHTML = "";

    typeSkyMessage();

}

/* ==========================================
        SKY POEM
========================================== */

const skyPoem = [

"The road may seem so long tonight,",
"But dawn will bring a warmer light.",

"",

"Though home feels many miles away,",
"New hearts will brighten every day.",

"",

"A stranger's smile, a gentle hello,",
"May bloom into a friendship's glow.",

"",

"So lift your head and trust the skies,",
"For hope is where tomorrow lies.",

"",

"Each little step, though slow it seems,",
"Is leading you toward brighter dreams.",

"",

"And if the world feels cold somehow,",
"Just take one breath, be here, be now.",

"",

"The stars above may drift apart,",
"But they'll still shine inside your heart.",

"",

"So laugh again...",
"Dream once more...",
"Open every hidden door.",

"",

"For every ending you can see,",
"Becomes tomorrow's memory.",

"",

"And through each joy...",
"And through each storm...",

"",

"May your heart stay forever warm.",

"",

"🌙",
"I will always be there for you,",
"No matter what happens.",

];


/* ==========================================
        SKY MESSAGE
========================================== */

function typeSkyMessage(){

    const sky = document.createElement("div");

    sky.id = "skyMessage";

    app.appendChild(sky);

    let line = 0;

    function next(){

        if(line >= skyPoem.length) return;

        const p = document.createElement("div");

        p.className = "skyLine";

        p.innerHTML = skyPoem[line];

        sky.appendChild(p);

        p.animate([

            {
                opacity:0,
                transform:"translateY(20px)"
            },

            {
                opacity:1,
                transform:"translateY(0px)"
            }

        ],{

            duration:1800,
            fill:"forwards",
            easing:"ease"

        });

        line++;

        setTimeout(next,2400);

    }

    next();

}
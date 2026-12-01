const GAMES = [
  {
    id: "rdr2",
    title: "Red Dead Redemption 2",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/1174180/library_hero.jpg"
  },
  {
    id: "gta5",
    title: "Grand Theft Auto V",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/271590/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/271590/library_hero.jpg"
  },
  {
    id: "tlou1",
    title: "The Last of Us Part I",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/1888930/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/1888930/library_hero.jpg"
  },
  {
    id: "gow",
    title: "God of War",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/1593500/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/1593500/library_hero.jpg"
  },
  {
    id: "cyberpunk",
    title: "Cyberpunk 2077",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/1091500/library_hero.jpg"
  },
  {
    id: "eldenring",
    title: "Elden Ring",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/1245620/library_hero.jpg"
  },
  {
    id: "witcher3",
    title: "The Witcher 3: Wild Hunt",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/292030/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/292030/library_hero.jpg"
  },
  {
    id: "horizon",
    title: "Horizon Zero Dawn",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/1151640/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/1151640/library_hero.jpg"
  },
  {
    id: "spiderman",
    title: "Marvel's Spider-Man Remastered",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/1817070/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/1817070/library_hero.jpg"
  },
  {
    id: "gowr",
    title: "God of War Ragnarök",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/2322010/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/2322010/library_hero.jpg"
  },
  {
    id: "hogwarts",
    title: "Hogwarts Legacy",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/990080/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/990080/library_hero.jpg"
  },
  {
    id: "bg3",
    title: "Baldur's Gate 3",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/1086940/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/1086940/library_hero.jpg"
  },
  {
    id: "acvalhalla",
    title: "Assassin's Creed Valhalla",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/2208920/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/2208920/library_hero.jpg"
  },
  {
    id: "re4",
    title: "Resident Evil 4",
    poster: "https://cdn.akamai.steamstatic.com/steam/apps/2050650/library_600x900.jpg",
    banner: "https://cdn.akamai.steamstatic.com/steam/apps/2050650/library_hero.jpg"
  }
];

const bg = document.getElementById("bg-banner");
const row = document.getElementById("poster-row");

let activeIndex = 0;
const posters = [];

function setBanner(url) {
  bg.style.backgroundImage = `url("${url}")`;
}

const gameTitle = document.getElementById("game-title");

function setActive(i, animate = true) {
  const newIndex = (i + GAMES.length) % GAMES.length;
  if (newIndex === activeIndex && posters.length) {
    // still ensure banner/text consistent
    setBanner(GAMES[activeIndex].banner);
    if (gameTitle && !animate) gameTitle.textContent = GAMES[activeIndex].title;
    return;
  }
  // infer slide direction
  const n = GAMES.length;
  const forwardDist = (newIndex - activeIndex + n) % n;
  const backwardDist = (activeIndex - newIndex + n) % n;
  const forward = forwardDist <= backwardDist;

  activeIndex = newIndex;
  posters.forEach((p, idx) => p.classList.toggle("active", idx === activeIndex));
  setBanner(GAMES[activeIndex].banner);

  if (gameTitle) {
    if (!animate) {
      gameTitle.textContent = GAMES[activeIndex].title;
    } else {
      gameTitle.classList.remove("exit-left", "exit-right");
      void gameTitle.offsetWidth; // reflow
      gameTitle.classList.add(forward ? "exit-left" : "exit-right");
      setTimeout(() => {
        gameTitle.textContent = GAMES[activeIndex].title;
        gameTitle.classList.remove("exit-left", "exit-right");
      }, 180);
    }
  }
  // keep active poster in view
  if (posters[activeIndex]) posters[activeIndex].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
}

GAMES.forEach((g, i) => {
  const el = document.createElement("div");
  el.className = "poster" + (i === 0 ? " active" : "");
  el.innerHTML = `<img src="${g.poster}" alt="${g.title}" loading="lazy" />`;
  el.addEventListener("mouseenter", () => setActive(i));
  el.addEventListener("click", () => setActive(i));
  posters.push(el);
  row.appendChild(el);
});

// initial background banner
setActive(0, false);

// --- Clock ---
const clockEl = document.getElementById("clock");
function updateClock() {
  if (!clockEl) return;
  const now = new Date();
  clockEl.textContent = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
updateClock();
setInterval(updateClock, 1000);

// --- Background tuner ---
const tuner = document.getElementById("tuner");
const tuneBtn = document.getElementById("tune-btn");
tuneBtn.addEventListener("click", () => tuner.classList.toggle("hidden"));
document.getElementById("tuner-close").addEventListener("click", () => tuner.classList.add("hidden"));

const sOpacity = document.getElementById("s-opacity");
const sStart = document.getElementById("s-start");
const sEnd = document.getElementById("s-end");
const sBlur = document.getElementById("s-blur");
const sSat = document.getElementById("s-sat");

function applyTuner() {
  const opacity = parseFloat(sOpacity.value);
  const start = parseInt(sStart.value, 10);
  const end = parseInt(sEnd.value, 10);
  const blur = parseInt(sBlur.value, 10);
  const sat = parseInt(sSat.value, 10);

  document.getElementById("v-opacity").textContent = opacity.toFixed(2);
  document.getElementById("v-start").textContent = start;
  document.getElementById("v-end").textContent = end;
  document.getElementById("v-blur").textContent = blur;
  document.getElementById("v-sat").textContent = sat;

  bg.style.opacity = opacity;
  bg.style.filter = `blur(${blur}px) saturate(${sat}%)`;
  bg.style.maskImage = `radial-gradient(ellipse 110% 95% at 100% 10%, rgba(0,0,0,1) ${start}%, rgba(0,0,0,0) ${end}%)`;
  bg.style.webkitMaskImage = bg.style.maskImage;

  const css = `opacity: ${opacity};\nfilter: blur(${blur}px) saturate(${sat}%);\nmask-image: radial-gradient(ellipse 110% 95% at 100% 10%, rgba(0,0,0,1) ${start}%, rgba(0,0,0,0) ${end}%);`;
  document.getElementById("tuner-css").textContent = css;
}

[sOpacity, sStart, sEnd, sBlur, sSat].forEach(el => el.addEventListener("input", applyTuner));
applyTuner();

// keyboard: left/right
window.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") setActive(activeIndex + 1);
  if (e.key === "ArrowLeft") setActive(activeIndex - 1);
});

// gamepad support
let gpState = { left: { pressed: false, held: false, timer: null }, right: { pressed: false, held: false, timer: null } };
function pollGamepad() {
  const pads = navigator.getGamepads ? navigator.getGamepads() : [];
  const pad = [...pads].find(Boolean);
  if (pad) {
    const btn = (i) => !!(pad.buttons[i] && pad.buttons[i].pressed);
    const axis = pad.axes[0] || 0;
    const left = btn(14) || btn(4) || axis < -0.5;   // D-pad left / LB / stick left
    const right = btn(15) || btn(5) || axis > 0.5;   // D-pad right / RB / stick right

    // --- left ---
    if (left) {
      if (!gpState.left.pressed) {
        // just pressed
        gpState.left.pressed = true;
        gpState.left.held = false;
        setActive(activeIndex - 1);
        // start repeat timer after 400ms, then every 120ms
        clearTimeout(gpState.left.timer);
        gpState.left.timer = setTimeout(() => {
          gpState.left.held = true;
          gpState.left.timer = setInterval(() => setActive(activeIndex - 1), 120);
        }, 400);
      }
    } else {
      // released: stop timers
      clearTimeout(gpState.left.timer);
      clearInterval(gpState.left.timer);
      gpState.left.pressed = false;
      gpState.left.held = false;
    }

    // --- right ---
    if (right) {
      if (!gpState.right.pressed) {
        gpState.right.pressed = true;
        gpState.right.held = false;
        setActive(activeIndex + 1);
        clearTimeout(gpState.right.timer);
        gpState.right.timer = setTimeout(() => {
          gpState.right.held = true;
          gpState.right.timer = setInterval(() => setActive(activeIndex + 1), 120);
        }, 400);
      }
    } else {
      clearTimeout(gpState.right.timer);
      clearInterval(gpState.right.timer);
      gpState.right.pressed = false;
      gpState.right.held = false;
    }
  }
  requestAnimationFrame(pollGamepad);
}
pollGamepad();

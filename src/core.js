// Shared visitor state, interface, audio and offline asset resolution.
"use strict";
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s)),
  each = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join(""),
  clamp = (x, a, b) => Math.max(a, Math.min(b, x)),
  pad = (n) => String(n).padStart(2, "0"),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
    ),
  asset = (n) => window.embedded?.[n] || "assets/" + n;
const hallNames = [
    "Pakistani Heritage",
    "Islamic Art and Calligraphy",
    "Mughal Art",
    "Science and Inventions",
    "Grand Hall",
    "Secret Archive",
  ],
  shortNames = [
    "Pakistani Heritage",
    "Islamic Art",
    "Mughal Art",
    "Science",
    "Grand Hall",
    "Secret Archive",
  ],
  symbols = ["star", "pen", "arch", "atom"],
  outfits = ["#204c45", "#61272c", "#222b40", "#8d6435"];
const paths = {
  arch: "M2 21H22M4 21V11Q4 7 12 2Q20 7 20 11V21M7 21V12Q7 9 12 6Q17 9 17 12V21M9 18H15M12 11L13 13L12 15L11 13Z",
  right: "M4 12H20M13 5L20 12L13 19",
  left: "M20 12H4M11 5L4 12L11 19",
  close: "M5 5L19 19M19 5L5 19",
  compass: "M22 12a10 10 0 1 1-20 0a10 10 0 1 1 20 0M8 16L10 10L16 8L14 14Z",
  sound: "M3 9H7L12 5V19L7 15H3ZM16 8Q20 12 16 16M19 5Q25 12 19 19",
  mute: "M3 9H7L12 5V19L7 15H3ZM16 9L22 15M16 15L22 9",
  full: "M3 9V3H9M15 3H21V9M3 15V21H9M15 21H21V15",
  passport:
    "M5 2H19V22H5Q3 22 3 20V4Q3 2 5 2M7 18H15M15 10a4 4 0 1 1-8 0a4 4 0 1 1 8 0M7 10H15M11 6Q8 10 11 14Q14 10 11 6",
  map: "M2 5L9 2L15 5L22 2V19L15 22L9 19L2 22ZM9 2V19M15 5V22",
  book: "M12 6Q7 3 2 4V19Q7 18 12 21Q17 18 22 19V4Q17 3 12 6V21",
  menu: "M3 6H21M3 12H21M3 18H21",
  star: "M12 2L15 9L22 10L17 15L18 22L12 18L6 22L7 15L2 10L9 9Z",
  pen: "M3 21L6 10L16 3L21 8L14 18ZM3 21L11 13M13 11a2 2 0 1 1-4 0a2 2 0 1 1 4 0M13 5L19 11",
  atom: "M4 4C10 -2 26 15 20 20S-2 10 4 4M4 20C-2 14 15 -2 20 4S10 26 4 20M13 12a1 1 0 1 1-2 0a1 1 0 1 1 2 0",
  quiz: "M1 9L12 4L23 9L12 14ZM5 11V17Q12 22 19 17V11M22 10V17",
  camera: "M2 7H7L9 4H15L17 7H22V20H2ZM16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0",
  play: "M7 4L20 12L7 20Z",
  pause: "M8 4V20M16 4V20",
  check: "M3 13L9 19L21 5",
  pin: "M6 3H18V22L12 17L6 22Z",
};
const icon = (n) =>
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round" stroke-linecap="round"><path d="' +
    paths[n] +
    '"/></svg>',
  button = (n, title, cb, cl = "") =>
    '<button class="round ' +
    cl +
    '" title="' +
    title +
    '" aria-label="' +
    title +
    '" onclick="' +
    cb +
    '">' +
    icon(n) +
    "</button>";
all("[data-i]").forEach((e) => (e.innerHTML = icon(e.dataset.i)));
const key = "tvm2026v1",
  fresh = () => ({
    name: "Guest",
    id: Math.floor(100000 + Math.random() * 900000),
    date: new Date().toLocaleDateString("en-GB"),
    registered: false,
    coat: 0,
    seen: [],
    rooms: [],
    tokens: [],
    games: [],
    liked: [],
    notes: {},
    answers: [],
    heard: [],
    best: 0,
    final: null,
    room: 4,
    x: 800,
    y: 796,
    lang: 0,
    sound: true,
    vol: 0.72,
    speed: 1,
    motion: !matchMedia("(prefers-reduced-motion: reduce)").matches,
  });
function validate(o) {
  if (
    !o ||
    !Number.isInteger(o.id) ||
    typeof o.name !== "string" ||
    !Number.isInteger(o.room) ||
    o.room < 0 ||
    o.room > 5
  )
    throw Error("Invalid visit");
  const a = fresh();
  for (const k of Object.keys(a)) {
    if (a[k] === null) {
      if (Number.isInteger(o[k]) && o[k] >= 0 && o[k] <= 8) a[k] = o[k];
    } else if (Array.isArray(a[k])) {
      if (!Array.isArray(o[k])) throw Error();
      a[k] = Array.from(
        new Set(
          o[k].filter(
            (x) =>
              Number.isInteger(x) &&
              x >= 0 &&
              x < ({ rooms: 4, tokens: 4, games: 8, answers: 80 }[k] || 40),
          ),
        ),
      );
    } else if (k === "notes") {
      for (let i = 0; i < 40; i++)
        if (typeof o.notes?.[i] === "string") a.notes[i] = o.notes[i].slice(0, 500);
    } else if (typeof a[k] === typeof o[k]) a[k] = o[k];
  }
  a.coat = clamp(Math.round(a.coat), 0, 3);
  a.vol = clamp(a.vol, 0, 1);
  a.speed = clamp(a.speed, 0.75, 1.5);
  a.name = a.name.slice(0, 28);
  return a;
}
let v = fresh(),
  storage = true;
try {
  const data = localStorage.getItem(key);
  if (data) v = validate(JSON.parse(data));
} catch {
  storage = false;
}
let room = 4,
  playing = false,
  transition = false,
  route = null,
  step = 0,
  hero = { x: 800, y: 796, face: 0, dy: -1, walk: 0, moving: false },
  goal = null,
  scene,
  game,
  keys = {},
  stick = { x: 0, y: 0 },
  lastSave = 0;
const modal = $("#panel"),
  add = (a, n) => {
    if (a.includes(n)) return false;
    a.push(n);
    return true;
  },
  xp = () =>
    v.seen.length * 10 +
    v.rooms.length * 100 +
    v.games.length * 50 +
    v.tokens.length * 75 +
    v.answers.length * 25 +
    v.heard.length * 10 +
    (v.final !== null ? 500 : 0);
function save() {
  if (playing) {
    v.room = room;
    v.x = hero.x;
    v.y = hero.y;
  }
  try {
    localStorage.setItem(key, JSON.stringify(v));
    storage = true;
  } catch {
    storage = false;
  }
}
window.addEventListener("pagehide", save);
function download(url, name) {
  let a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
}
function exportVisit() {
  save();
  download(
    "data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(v)),
    "Museum-Visit-" + v.id + ".json",
  );
}
$("#restore").onchange = async (e) => {
  try {
    let file = e.target.files[0];
    if (!file) return;
    if (file.size > 200000) throw Error();
    let a = validate(JSON.parse(await file.text()));
    if (!confirm("Replace this visit with the saved passport for " + a.name + "?")) return;
    playing = false;
    v = a;
    save();
    goHome();
  } catch {
    alert("Please select an exported museum visit.");
  } finally {
    e.target.value = "";
  }
};
let clearToast,
  narr = null,
  voiceFrame,
  amb = null;
function toast(s) {
  $("#toast").textContent = s;
  $("#toast").className = "show";
  clearTimeout(clearToast);
  clearToast = setTimeout(() => ($("#toast").className = ""), 3200);
}
function tone(f, d = 0.25, a = 0.08, wait = 0) {
  if (!v.sound || !window.Howler?.ctx) return;
  const c = Howler.ctx,
    t = c.currentTime + wait,
    o = c.createOscillator(),
    g = c.createGain();
  o.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0001, a * v.vol), t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + d);
}
function chime() {
  [392, 587, 784].forEach((f, i) => tone(f, 0.85, 0.075, i * 0.12));
}
function ambience() {
  if (!amb)
    amb = new Howl({ src: [asset("atmos.mp3")], format: ["mp3"], loop: true, volume: 0.22 });
  Howler.volume(v.vol);
  Howler.mute(!v.sound);
  if (v.sound && !amb.playing()) amb.play();
}
function silence() {
  cancelAnimationFrame(voiceFrame);
  if (narr) {
    narr.unload();
    narr = null;
  }
  amb?.volume(0.22);
  window.speechSynthesis?.cancel();
}
function listen(i) {
  if (!v.sound) toggleSound();
  if (!narr) {
    narr = new Howl({
      src: [asset("n" + i + ".mp3")],
      format: ["mp3"],
      rate: v.speed,
      onend() {
        add(v.heard, i);
        save();
        amb?.volume(0.22);
        $("#listen").innerHTML = icon("play") + " Replay";
        $("#progress").value = 100;
        cancelAnimationFrame(voiceFrame);
      },
      onloaderror() {
        if ($("#listen")) $("#listen").textContent = "Audio unavailable";
      },
    });
  }
  if (narr.playing()) {
    narr.pause();
    amb?.volume(0.22);
    $("#listen").innerHTML = icon("play") + " Resume";
    cancelAnimationFrame(voiceFrame);
    return;
  }
  narr.play();
  amb?.volume(0.06);
  $("#listen").innerHTML = icon("pause") + " Pause";
  function track() {
    if (!narr || !$("#progress")) return;
    $("#progress").value = (100 * (narr.seek() || 0)) / (narr.duration() || 1);
    voiceFrame = requestAnimationFrame(track);
  }
  track();
}
function toggleSound() {
  v.sound = !v.sound;
  ambience();
  toolbar();
  save();
}
function fullscreen() {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (document.documentElement.requestFullscreen)
    document.documentElement
      .requestFullscreen()
      .catch(() => toast("Use the browser fullscreen control."));
  else toast("Use your browser’s fullscreen control.");
}
function toolbar() {
  let tools =
    button(v.sound ? "sound" : "mute", v.sound ? "Mute" : "Unmute", "toggleSound()") +
    button("full", "Fullscreen", "fullscreen()", "extra");
  $("#topTools").innerHTML = tools;
  $("#bar").innerHTML =
    button("map", "Museum map (M)", "mapView()") +
    button("book", "Journal (J)", "journal()", "extra") +
    button("passport", "Passport (P)", "passport()") +
    button("quiz", "Curator quiz", "quizMenu()", "opt") +
    button("camera", "Photo mode", "photo()", "opt") +
    tools +
    button("menu", "Menu", "menu()");
  $("#enterLabel").textContent = v.registered ? "Continue Visit" : "Enter Museum";
}
function show(title, kicker, body, type = "") {
  silence();
  keys = {};
  goal = null;
  stick.x = stick.y = 0;
  hero.moving = false;
  modal.className = type;
  modal.innerHTML =
    '<div class="head"><div><div class="eyebrow">' +
    kicker +
    '</div><h2 id="heading">' +
    title +
    "</h2></div>" +
    button("close", "Close", "closePanel()") +
    "</div>" +
    body;
  if (!modal.open) {
    modal.showModal();
    if (v.motion)
      gsap.fromTo(
        modal,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.25, clearProps: "transform,opacity" },
      );
  }
  modal.scrollTop = 0;
  modal.focus({ preventScroll: true });
}
function closePanel() {
  silence();
  modal.querySelector("video")?.remove();
  modal.close();
  toolbar();
  if (playing) updateHud();
  save();
}
modal.addEventListener("cancel", (e) => {
  e.preventDefault();
  closePanel();
});
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    let b = modal.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom)
      closePanel();
  }
});
function swipe(fn, doors = false) {
  if (transition) return;
  transition = true;
  $("#curtain").style.pointerEvents = "auto";
  keys = {};
  goal = null;
  let t = v.motion ? 0.32 : 0.01;
  if (doors && v.motion) {
    const el = $("#curtain");
    el.innerHTML = '<div class="gatePanel"></div><div class="gatePanel"></div>';
    el.style.background = "transparent";
    gsap.set(el, { opacity: 1 });
    gsap.fromTo(
      ".gatePanel",
      { xPercent: (i) => (i ? 101 : -101) },
      {
        xPercent: 0,
        duration: 0.43,
        onComplete() {
          fn();
          gsap.to(".gatePanel", {
            delay: 0.15,
            xPercent: (i) => (i ? 101 : -101),
            ease: "power2.inOut",
            duration: 0.84,
            onComplete() {
              el.innerHTML = "";
              el.style.background = "";
              el.style.opacity = 0;
              el.style.pointerEvents = "none";
              transition = false;
            },
          });
        },
      },
    );
    return;
  }
  gsap.to("#curtain", {
    opacity: 1,
    duration: t,
    onComplete() {
      fn();
      gsap.to("#curtain", {
        opacity: 0,
        duration: t * 1.6,
        onComplete() {
          transition = false;
          $("#curtain").style.pointerEvents = "none";
        },
      });
    },
  });
}
toolbar();

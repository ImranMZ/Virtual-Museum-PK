// Navigation and accessible HTML controls over the museum scene.
let coat = 0,
  photoMode = false,
  lastArt = -1;
const coarsePointer = matchMedia("(pointer: coarse)").matches,
  releaseUrl = "https://github.com/ImranMZ/Virtual-Museum-PK/releases/latest";
function pickCoat(i) {
  coat = i;
  all(".choice").forEach((x, j) => {
    x.classList.toggle("active", j === i);
    x.setAttribute("aria-pressed", String(j === i));
  });
}
function start(guided) {
  ambience();
  chime();
  if (v.registered) {
    launch(guided);
    return;
  }
  coat = v.coat;
  show(
    "Your museum passport",
    "Reception · Guest entry",
    `<p>Choose a name for your passport or walk in as a guest. Your visit stays on this device.</p><form onsubmit="event.preventDefault();register(${guided})"><label for="name">Visitor name</label><input id="name" maxlength="28" placeholder="Guest" autocomplete="off"><label>Choose your coat</label><div class="row">${outfits.map((c, i) => `<button type="button" class="choice ${i === coat ? "active" : ""}" style="background:${c}" onclick="pickCoat(${i})" aria-pressed="${i === coat}" aria-label="${["Green", "Red", "Blue", "Amber"][i]} coat"></button>`).join("")}</div><div class="actions"><button class="gold">${guided ? "Choose tour" : "Enter Grand Hall"} ${icon("right")}</button></div></form><p style="margin:15px 0 0" class="muted">${coarsePointer ? "Drag the lower-left stick or tap a destination to move. Tap an exhibit or prompt to examine." : "Move with WASD, arrow keys or a tap. Press E to examine."}</p>`,
    "narrow",
  );
}
function register(g) {
  v.name = $("#name").value.trim() || "Guest";
  v.registered = true;
  v.coat = coat;
  launch(g);
}
function launch(g) {
  const where = v.room,
    x = v.x,
    y = v.y;
  closePanel();
  swipe(() => {
    $("#home").hidden = true;
    $("#hud").hidden = false;
    playing = true;
    setRoom(where, x, y);
    if (g) setTimeout(tours, v.motion ? 1020 : 80);
    else toast(coarsePointer ? "Drag the lower-left stick or tap a destination to walk" : "Walk with WASD or tap a destination · E to explore");
  }, true);
}
function goHome() {
  closePanel();
  save();
  route = null;
  playing = false;
  room = 4;
  hero.x = 800;
  cam = (1600 - viewW) / 2;
  decorate();
  $("#hud").hidden = true;
  $("#home").hidden = false;
  toolbar();
  if (amb) amb.stop();
}
function setRoom(n, x = undefined, y = undefined) {
  room = n;
  goal = null;
  hero.x = clamp(x ?? (n < 4 ? 588 : 800), 54, n < 4 ? 4746 : 1546);
  hero.y = clamp(y ?? 805, floorY(), 862);
  hero.face = 0;
  hero.dy = -1;
  hero.moving = false;
  cam = clamp(hero.x - viewW / 2, 0, worldWFor(n) - viewW);
  decorate();
  updateHud();
  save();
  if (n < 4 && add(v.rooms, n)) {
    chime();
    save();
    updateHud();
    toast("Passport stamped · " + hallNames[n] + " · +100 XP");
  }
}
const worldWFor = (n) => (n < 4 ? 4800 : 1600);
function enterRoom(n, x, y, after) {
  if (transition) return;
  closePanel();
  tone(220, 0.6);
  swipe(() => {
    setRoom(n, x, y);
    if (after) after();
  });
}
function promptNear() {
  const key = coarsePointer ? "" : "<kbd>E</kbd> ";
  $("#near").innerHTML =
    '<button onclick="nearAction()">' +
    (closest
      ? key +
        (closest.kind === "door" ? "Enter " : closest.kind === "art" ? "Examine " : "Collect ") +
        closest.label
      : key + (room === 4 ? "Nearest gallery" : "Nearest exhibit")) +
    "</button>";
}
function updateHud() {
  toolbar();
  if (!playing) return;
  $("#place").innerHTML =
    `<button class="bare" onclick="${room === 4 ? "menu()" : "enterRoom(4)"}">${icon(room === 4 ? "arch" : "left")}<span><span class="eyebrow">${room < 4 ? "Gallery " + pad(room + 1) + " · Back to hall" : "The Virtual Museum"}</span>${hallNames[room]}</span></button>`;
  $("#dock").innerHTML =
    '<button onclick="tours()">' +
    icon("compass") +
    '<span class="text">' +
    (route ? "Tour stops" : "Tours") +
    "</span></button>";
  $("#status").innerHTML =
    '<button onclick="passport()">' + icon("passport") + v.rooms.length + " / 4</button>";
  $("#way").innerHTML = route
    ? `<button onclick="tourGo()">${icon("compass")} ${step + 1}/${route.length} · ${items[route[step]][0]} →</button>`
    : "";
  $("#nav").innerHTML =
    room < 4 || viewW < 1550
      ? button("left", "Walk left", "stride(-1)", "left") +
        button("right", "Walk right", "stride(1)", "right")
      : "";
  if (room < 4)
    $("#status").innerHTML +=
      '<div class="mini">' +
      each(10, (i) => '<i class="' + (v.seen.includes(room * 10 + i) ? "done" : "") + '"></i>') +
      '<strong id="needle"></strong></div>';
  buildTags();
  promptNear();
}
function stride(d) {
  goal = { x: clamp(hero.x + d * viewW * 0.69, 90, worldW - 90), y: hero.y };
}
function mapView() {
  show(
    "Museum map",
    "Select a destination",
    `<div class="grid">${each(4, (i) => `<button class="tile" onclick="enterRoom(${i})"><div class="row"><img style="width:26%;margin:0" src="${art[i * 10].url}"><div><small>${pad(i + 1)} · ${v.rooms.includes(i) ? "Stamped" : "Unvisited"}</small><b>${hallNames[i]}</b><small>${v.seen.filter((k) => Math.floor(k / 10) === i).length}/10 discoveries ${room === i ? "· You are here" : ""}</small></div></div></button>`)}</div><div class="actions"><button onclick="enterRoom(4)">${icon("arch")} Grand Hall</button><button onclick="enterRoom(5)" ${v.tokens.length < 4 ? "disabled" : ""}>✦ Secret Archive · ${v.tokens.length}/4 seals</button></div><p class="muted" style="margin-top:16px">Search the floor of each gallery for one shining seal. Collect all four to open the archive.</p>`,
  );
}
const toursList = [
  ["Expo express", "A signature work in each gallery", [0, 10, 22, 31]],
  ["Museum highlights", "Two stops in each gallery", [0, 4, 10, 16, 21, 25, 30, 34]],
  [
    "Pakistani heritage",
    "All ten works in the first gallery",
    Array.from({ length: 10 }, (_, i) => i),
  ],
  [
    "Art and architecture",
    "Script, ornament and the Mughal court",
    [11, 12, 14, 16, 17, 20, 22, 24, 28],
  ],
  ["Science discovery", "Instruments and machines", Array.from({ length: 10 }, (_, i) => 30 + i)],
  [
    "Complete museum",
    "Every exhibit in all four galleries",
    Array.from({ length: 40 }, (_, i) => i),
  ],
];
function tours() {
  show(
    "Guided tours",
    "Choose your route",
    `${route ? '<div class="row wrap" style="margin-bottom:18px"><button class="gold" onclick="tourGo()">Resume stop ' + (step + 1) + '</button><button onclick="route=null;closePanel()">End tour</button></div>' : ""}<div class="grid">${toursList.map(([n, desc, r], i) => `<button class="tile" style="padding:15px" onclick="route=toursList[${i}][2];step=0;tourGo()"><span class="eyebrow">${r.length} stops</span><h3>${n}</h3><small>${desc}</small></button>`).join("")}</div><p class="muted" style="margin-top:14px">Your guide walks to each stop automatically. Use movement keys to interrupt and the compass prompt to resume.</p>`,
  );
}
function tourGo() {
  if (!route || transition) return;
  let n = route[step],
    g = Math.floor(n / 10),
    x = rows[n % 10];
  closePanel();
  let fn = () => travel(targets.findIndex((a) => a.i === n && a.kind === "art"));
  if (room === g && Math.abs(hero.x - x) < 1150) fn();
  else enterRoom(g, clamp(x + 320, 80, 4700), 815, fn);
}
function tourStep(d) {
  step += d;
  if (step >= route.length) {
    route = null;
    chime();
    show(
      "Tour complete",
      "Your visit",
      `<p>You have collected ${v.rooms.length} of 4 gallery stamps and discovered ${v.seen.length} works. Your passport records the journey.</p><div class="actions"><button onclick="passport()">Passport</button><button class="gold" onclick="quizMenu()">Curator quiz</button></div>`,
      "narrow",
    );
    return;
  }
  tourGo();
}
function menu() {
  let actions = [
    ["map", "Museum map", "mapView()"],
    ["compass", "Guided tours", "tours()"],
    ["passport", "Passport", "passport()"],
    ["book", "Journal", "journal()"],
    ["quiz", "Curator quiz", "quizMenu()"],
    ["star", "Activities", "activities()"],
    ["pin", "Collections", "catalogue(room%4)"],
    ["camera", "Photo mode", "photo()"],
    ["arch", "Visitor guide", "about()"],
    ["menu", "Settings", "options()"],
  ];
  show(
    "Your visit",
    "Museum menu",
    `<div class="grid">${actions.map(([i, n, fn]) => `<button onclick="${fn}">${icon(i)} ${n}</button>`).join("")}</div><div class="bottom"><button onclick="goHome()">Save & exit</button><button class="gold" onclick="closePanel()">Resume</button></div>`,
  );
}
function about() {
  show(
    "Visitor guide",
    "The Virtual Museum",
    `<p>A self-guided, browser-based heritage experience created at Multan University of Science and Technology. Explore four galleries, examine 40 objects and collect stamps for your passport.</p><div class="grid split"><div><h3>Walk through time</h3><p>Move with WASD or the arrow keys. Hold Shift to walk faster. Approach a frame or doorway and press E, or click it to walk there. On a phone, drag the lower-left stick or tap a destination.</p><p>Walk right to see all ten exhibits in a gallery. Select the gallery name to return to the Grand Hall.</p></div><div><h3>Make it your own</h3><p>Find four golden seals on the gallery floors, collect passport stamps and sit the final curator challenge. Completing the challenge unlocks your certificate.</p><p><kbd>M</kbd> Map &nbsp; <kbd>J</kbd> Journal &nbsp; <kbd>P</kbd> Passport<br><kbd>G</kbd> Tours &nbsp; <kbd>F</kbd> Fullscreen &nbsp; <kbd>Esc</kbd> Menu</p></div><div><h3>Stays on this device</h3><p>Your name, notes and progress are saved only in this browser’s local storage, in plain text. There are no accounts, analytics or uploads. Use Settings → Export save to keep a portable copy before switching devices.</p></div><div><h3>Interpretive artwork</h3><p>Illustrations are AI-generated interpretations, not archival photographs. Inscriptions and coins are illustrative, narration is synthesized and the curator is scripted.</p></div></div><p class="muted">Prefer to play without a connection? <a href="${releaseUrl}" target="_blank" rel="noopener noreferrer">Download the standalone offline edition</a> from the GitHub release.</p><div class="bottom"><button onclick="credits()">Credits & reading</button><button onclick="trailer()">Watch trailer</button><button class="gold" onclick="closePanel()">Close</button></div>`,
  );
}
function credits() {
  const refs = [
    [
      "UNESCO World Heritage Centre",
      [
        ["Archaeological Ruins at Moenjodaro", "https://whc.unesco.org/en/list/138/"],
        ["Fort and Shalamar Gardens in Lahore", "https://whc.unesco.org/en/list/171/"],
        ["Taj Mahal", "https://whc.unesco.org/en/list/252/"],
      ],
    ],
    [
      "The Metropolitan Museum of Art",
      [
        ["Geometric Patterns in Islamic Art", "https://www.metmuseum.org/essays/geometric-patterns-in-islamic-art"],
        ["Vegetal Patterns in Islamic Art", "https://www.metmuseum.org/essays/vegetal-patterns-in-islamic-art"],
      ],
    ],
    [
      "Science Museum Group Collection",
      [["Astrolabe", "https://collection.sciencemuseumgroup.org.uk/objects/co8558060/astrolabe"]],
    ],
  ];
  const link = (url, text) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
  show(
    "Credits & reading",
    "About this collection",
    `<p>The Virtual Museum · Multan University of Science and Technology · BS Computer Science, Semester 5, Section A.</p><p>Project team as listed on the standee: Muhammad Imran (2024CSF056) and Abdul Hanan (2024CSF004). Presented to Professor Taimoor.</p><p>The galleries use AI-generated illustrations and original diagrams. These interpretive images are not archival photographs. Decorative inscriptions and coins are illustrative. English audio uses a synthesized Piper voice.</p><h3>Further reading</h3><ul class="refs">${refs.map(([org, list]) => `<li><b>${org}</b><br>${list.map(([text, url]) => link(url, text)).join(" · ")}</li>`).join("")}</ul><p class="muted">Research links open external websites in a new tab.</p><small>Built with Phaser 3, GSAP, Howler, jsPDF, Cormorant Garamond, DM Sans and Noto Naskh Arabic. Third-party notices are preserved in the licenses folder of the project repository.</small>`,
  );
}
function trailer() {
  if (location.protocol === "file:") {
    show(
      "Museum trailer",
      "Optional preview · 40 seconds",
      `<p>The 40-second trailer is an online preview and is not included in the standalone offline edition. When you are connected to the internet, open the hosted museum to watch it.</p><p class="muted">The galleries, narration and activities in this file work fully offline.</p><div class="bottom"><small>Offline edition</small><button class="gold" onclick="closePanel()">Close</button></div>`,
    );
    return;
  }
  show(
    "Museum trailer",
    "Optional preview · 40 seconds",
    `<div id="trailerBox" class="trailer"><button type="button" class="poster" onclick="playTrailer()" aria-label="Play the 40-second museum trailer"><img src="media/trailer-poster.jpg" alt="A visitor in the Grand Hall beneath a glowing chandelier"><span class="playbadge">${icon("play")} Watch the 40-second trailer</span></button></div><p class="muted trailer-note">An optional look at the galleries and activities. The video loads only when you press play. Going offline? <a href="${releaseUrl}" target="_blank" rel="noopener noreferrer">Download the standalone edition</a>.</p>`,
  );
}
function playTrailer() {
  const box = $("#trailerBox");
  if (!box) return;
  const fail = () => {
    if (box.isConnected)
      box.innerHTML =
        '<p>The trailer could not be loaded right now. <a href="media/museum-trailer.mp4" target="_blank" rel="noopener">Open the trailer file</a> instead.</p>';
  };
  box.innerHTML =
    '<video controls autoplay playsinline preload="auto" poster="media/trailer-poster.jpg" aria-label="Museum trailer"><source src="media/museum-trailer.mp4" type="video/mp4"></video>';
  const vid = box.querySelector("video");
  vid.addEventListener("error", fail);
  vid.querySelector("source").addEventListener("error", fail);
}
function options() {
  show(
    "Settings",
    "Visitor preferences",
    `<div class="spread lineitem">Museum sound<button onclick="toggleSound();options()">${v.sound ? "On" : "Off"}</button></div><div class="spread lineitem">Volume<input type="range" aria-label="Volume" step=".01" min="0" max="1" value="${v.vol}" oninput="v.vol=+this.value;Howler.volume(v.vol)"></div><div class="spread lineitem">Exhibit text<button onclick="v.lang=1-v.lang;options()">${v.lang ? "اردو" : "English"}</button></div><div class="spread lineitem">Motion effects<button onclick="v.motion=!v.motion;options()">${v.motion ? "Full" : "Reduced"}</button></div><div class="spread lineitem">Narration speed<select style="width:110px" onchange="v.speed=+this.value">${[0.75, 1, 1.25, 1.5].map((n) => "<option " + (v.speed === n ? "selected" : "") + ' value="' + n + '">' + n + "×</option>").join("")}</select></div><div class="actions"><button onclick="exportVisit()">Export save</button><button onclick="$('#restore').click()">Import save</button></div><p class="muted" style="margin:16px 0">${storage ? "Saved in this browser. Export to keep a portable copy." : "This browser blocks storage. Export your save before closing."}</p><div class="bottom"><button onclick="newVisit()">New visit</button><button class="gold" onclick="closePanel()">Done</button></div>`,
    "narrow",
  );
}
function newVisit() {
  show(
    "Start a new visit?",
    "Reset passport",
    '<p>Your current local discoveries, notes and stamps will be removed. Export a copy first to keep them.</p><div class="actions"><button onclick="exportVisit()">Export save</button><button onclick="playing=false;v=fresh();goHome();start(false)">Reset & start</button></div>',
    "narrow",
  );
}
function photo() {
  closePanel();
  photoMode = true;
  $("#hud").hidden = true;
  $("#game").style.pointerEvents = "none";
  let p = document.createElement("div");
  p.id = "snapshot";
  p.className = "row";
  p.style = "position:fixed;bottom:24px;left:50%;transform:translateX(-50%)";
  p.innerHTML =
    '<button class="gold" onclick="capture()">Save photo</button><button onclick="endPhoto()">Back</button>';
  document.body.append(p);
}
function capture() {
  let a = canvas(viewW, viewH),
    c = a.getContext("2d");
  c.drawImage(worldTexture.canvas, 0, 0);
  c.fillStyle = "#0d0906d9";
  c.fillRect(0, viewH - 60, viewW, 60);
  c.fillStyle = "#ffe3b2";
  c.font = "30px Corm";
  c.fillText("The Virtual Museum   •   " + hallNames[room], 20, viewH - 20, viewW - 40);
  download(a.toDataURL("image/jpeg", 0.95), "Museum-photo.jpg");
}
function endPhoto() {
  photoMode = false;
  $("#snapshot")?.remove();
  $("#game").style.pointerEvents = "";
  $("#hud").hidden = false;
}
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.open) {
    e.preventDefault();
    closePanel();
    return;
  }
  if (e.key === "Escape" && photoMode) {
    endPhoto();
    return;
  }
  if (!playing || modal.open || transition || photoMode || e.altKey || e.ctrlKey || e.metaKey)
    return;
  let k = e.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(k)) e.preventDefault();
  keys[k] = true;
  if (e.repeat) return;
  if (k === "escape") e.preventDefault();
  ({ e: nearAction, m: mapView, g: tours, p: passport, j: journal, f: fullscreen, escape: menu })[
    k
  ]?.();
});
window.addEventListener("keyup", (e) => delete keys[e.key.toLowerCase()]);
const joy = $("#stick");
joy.onpointerdown = (e) => {
  joy.setPointerCapture(e.pointerId);
  joy.onpointermove(e);
};
joy.onpointermove = (e) => {
  if (!joy.hasPointerCapture(e.pointerId)) return;
  let r = joy.getBoundingClientRect(),
    x = e.clientX - r.left - r.width / 2,
    y = e.clientY - r.top - r.height / 2,
    m = Math.max(26, Math.hypot(x, y));
  stick = { x: x / m, y: y / m };
  $("#stick i").style.transform = "translate(" + stick.x * 24 + "px," + stick.y * 24 + "px)";
};
joy.onlostpointercapture = () => {
  stick = { x: 0, y: 0 };
  $("#stick i").style.transform = "";
};

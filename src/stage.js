// The Phaser scene uses a canvas texture, with all world positions in 1600 × 900 design units.
const art = [],
  pics = {},
  doorX = [282, 596, 1005, 1320],
  rows = [190, 586, 1014, 1410, 1850, 2400, 2950, 3450, 4000, 4550];
let worldW = 1600,
  viewW = 1600,
  viewH = 900,
  cam = 0,
  topY = 0,
  ctx,
  worldTexture,
  targets = [],
  closest = null,
  back = [],
  lastStep = 0;
const floorY = () => (room === 4 ? 626 : 666);
function canvas(w, h) {
  const a = document.createElement("canvas");
  a.width = w;
  a.height = h;
  return a;
}
function starPath(c, x, y, r, n, angle = -1.571, inner = 0.44) {
  c.beginPath();
  for (let j = 0; j < n * 2; j++) {
    let a = angle + (j * Math.PI) / n,
      s = j % 2 ? r * inner : r;
    c.lineTo(x + s * Math.cos(a), y + s * Math.sin(a));
  }
  c.closePath();
}
function diagram(c, i, t = 0) {
  c.save();
  c.fillStyle = ["#133f2d", "#112638", "#49301f", "#17202b"][i];
  c.fillRect(0, 0, 420, 420);
  c.translate(210, 210);
  c.strokeStyle = "#f3c572";
  c.lineWidth = 3;
  c.fillStyle = "#ffe8b5";
  if (!i) {
    c.fillStyle = "#075332";
    c.fillRect(-190, -126, 380, 252);
    c.fillStyle = "white";
    c.fillRect(-190, -126, 95, 252);
    c.beginPath();
    c.arc(44, 3, 79, 0, 7);
    c.fill();
    c.fillStyle = "#075332";
    c.beginPath();
    c.arc(65, -14, 71, 0, 7);
    c.fill();
    c.fillStyle = "white";
    starPath(c, 92, -34, 31, 5);
    c.fill();
  }
  if (i === 1) {
    c.rotate(t * 0.0001);
    for (let j = 0; j < 12; j++) {
      c.rotate(Math.PI / 6);
      c.beginPath();
      c.arc(90, 0, 90, 0, Math.PI * 2);
      c.stroke();
    }
    c.beginPath();
    c.arc(0, 0, 193, 0, Math.PI * 2);
    c.stroke();
  }
  if (i === 2) {
    c.fillStyle = "#48949b";
    c.fillRect(-174, -174, 348, 348);
    for (let j = 0; j < 4; j++) {
      c.rotate(Math.PI / 2);
      c.fillStyle = "#214737";
      c.fillRect(13, 13, 160, 160);
      c.strokeRect(13, 13, 160, 160);
      for (let k = 0; k < 9; k++) {
        c.fillStyle = "#7f974b";
        c.beginPath();
        c.arc(44 + (k % 3) * 49, 44 + Math.floor(k / 3) * 49, 15, 0, 7);
        c.fill();
      }
    }
    c.fillStyle = "#3c8084";
    c.beginPath();
    c.arc(0, 0, 42, 0, 7);
    c.fill();
    c.stroke();
  }
  if (i === 3)
    for (let j of [-1, 1]) {
      c.save();
      c.translate(95 * j, 0);
      c.rotate(j * 0.0005 * t + (j === 1 ? Math.PI / 28 : 0));
      starPath(c, 0, 0, 101, 14, 0, 0.873);
      c.stroke();
      for (let r of [67, 21]) {
        c.beginPath();
        c.arc(0, 0, r, 0, 7);
        c.stroke();
      }
      c.fillRect(-5, -85, 10, 10);
      c.restore();
    }
  c.restore();
}
// Keep each work's original URL. Never export a canvas containing a file:// image.
// The four diagrams are drawn entirely with local primitives.
function makeArt() {
  for (let i = 0; i < 40; i++) {
    if (i % 10 !== 9) {
      const img = pics["work" + i];
      img.url = img.src;
      art.push(img);
      continue;
    }
    const a = canvas(420, 420);
    diagram(a.getContext("2d"), Math.floor(i / 10));
    Object.defineProperty(a, "url", {
      configurable: true,
      get() {
        const url = a.toDataURL("image/png");
        Object.defineProperty(a, "url", { value: url });
        return url;
      },
    });
    art.push(a);
  }
}
function frame(c, x, y, w, image) {
  c.save();
  c.shadowColor = "#000b";
  c.shadowBlur = 22;
  c.shadowOffsetY = 13;
  c.fillStyle = "#120901";
  c.fillRect(x - w / 2 - 19, y - w / 2 - 19, w + 38, w + 38);
  c.shadowBlur = 0;
  c.shadowOffsetY = 0;
  let a = c.createLinearGradient(x - w / 2, y - w / 2, x + w / 2, y + w / 2);
  ["#ae7135", "#ffdd8a", "#91531b", "#e7b660", "#734017", "#ffc976"].forEach((s, i) =>
    a.addColorStop(i / 5, s),
  );
  for (let j = 0; j < 6; j++) {
    const d = [18, 14, 11, 7, 4, 2][j];
    c.fillStyle = j % 2 ? "#4e2b0b" : a;
    c.fillRect(x - w / 2 - d, y - w / 2 - d, w + 2 * d, w + 2 * d);
  }
  c.drawImage(image, x - w / 2, y - w / 2, w, w);
  c.restore();
}
function decorate() {
  targets = [];
  back = [];
  worldW = room < 4 ? 4800 : 1600;
  if (room === 4) {
    back.push(pics.hall);
    targets = doorX.map((x, i) => ({
      x,
      i,
      y: 662,
      top: 465,
      base: 605,
      label: shortNames[i],
      kind: "door",
    }));
  } else {
    for (let b = 0; b < worldW / 1600; b++) {
      let a = canvas(1600, 900),
        c = a.getContext("2d");
      c.drawImage(pics.gallery, 0, 0, 1600, 900);
      c.globalCompositeOperation = "color";
      c.globalAlpha = 0.52;
      c.fillStyle = ["#29644f", "#274995", "#a03920", "#476878", "", "#5c3676"][room];
      c.fillRect(0, 0, 1600, 900);
      c.globalCompositeOperation = "source-over";
      c.globalAlpha = 1;
      let ids = room === 5 ? [9, 19, 29, 39] : Array.from({ length: 10 }, (_, i) => room * 10 + i);
      for (let i of ids) {
        let x = rows[room === 5 ? Math.floor(i / 10) : i % 10];
        if (Math.floor(x / 1600) !== b) continue;
        let w = b === 0 ? 266 : 314;
        frame(c, x % 1600, 383, w, art[i]);
        targets.push({ i, x, y: 710, top: 383, base: 590, w, label: items[i][0], kind: "art" });
      }
      back.push(a);
    }
    if (room < 4 && !v.tokens.includes(room))
      targets.push({
        kind: "coin",
        x: [1270, 2720, 3780, 710][room],
        y: 800,
        i: room,
        base: 780,
        label: "Hidden seal",
      });
  }
  buildTags();
  closest = null;
}
function buildTags() {
  $("#tags").innerHTML = targets
    .map(
      (a, j) =>
        '<button id="tag' +
        j +
        '" onclick="travel(' +
        j +
        ')" aria-label="' +
        esc(a.label) +
        '" class="' +
        (a.kind === "coin" ? "token" : a.kind === "art" ? "tiny" : "") +
        '">' +
        (a.kind === "coin"
          ? "✦"
          : ((a.kind === "door" ? v.rooms : v.seen).includes(a.i)
              ? "✓ "
              : a.kind === "door"
                ? pad(a.i + 1) + " · "
                : "") + esc(a.label)) +
        "</button>",
    )
    .join("");
  targets.forEach((a, j) => (a.el = $("#tag" + j)));
}
function travel(j) {
  if (modal.open) return;
  const a = targets[j];
  if (a) goal = { x: a.x, y: a.y, a };
}
function activate(a) {
  goal = null;
  if (!a) return;
  if (a.kind === "door") enterRoom(a.i);
  if (a.kind === "art") inspect(a.i);
  if (a.kind === "coin") {
    add(v.tokens, a.i);
    save();
    decorate();
    updateHud();
    chime();
    toast(
      v.tokens.length === 4
        ? "Secret Archive unlocked in the map!"
        : "Hidden seal found · " + v.tokens.length + " / 4",
    );
  }
}
function nearAction() {
  if (closest) activate(closest);
  else {
    let a = targets
      .filter((a) => a.kind !== "coin")
      .sort((a, b) => Math.abs(a.x - hero.x) - Math.abs(b.x - hero.x))[0];
    if (a) travel(targets.indexOf(a));
  }
}
function move(dt, t) {
  const h = hero;
  let dx = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0) + stick.x,
    dy = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0) + stick.y;
  if (dx || dy) goal = null;
  if (goal) {
    dx = goal.x - h.x;
    dy = (goal.y - h.y) * 1.75;
  }
  let mag = Math.hypot(dx, dy),
    d = Math.min(mag && goal ? mag : 1e5, (keys.shift ? 655 : 402) * dt);
  h.moving = mag > 0.02;
  if (h.moving) {
    dx /= mag;
    dy /= mag;
    h.x = clamp(h.x + dx * d, 54, worldW - 54);
    h.y = clamp(h.y + dy * d * 0.57, floorY(), 862);
    h.walk += d * 0.035;
    h.face = dx;
    h.dy = dy;
    if (t - lastStep > 330) {
      tone(95, 0.12, 0.052);
      lastStep = t;
    }
    if (t - lastSave > 650) {
      lastSave = t;
      save();
    }
  }
  if (goal && mag <= d + 1) {
    const a = goal.a;
    goal = null;
    h.moving = false;
    h.dy = -1;
    h.face = 0;
    if (a) activate(a);
  }
  let nearest = null,
    dist = Infinity;
  for (let a of targets) {
    const dd = Math.hypot(a.x - h.x, (a.y - h.y) * 1.25);
    if (dd < dist && dd < (a.kind === "coin" ? 93 : 168)) {
      nearest = a;
      dist = dd;
    }
  }
  if (closest !== nearest) {
    closest = nearest;
    promptNear();
  }
}
// Articulated 2D figure. Feet are the pivot for depth, stride, shadow and reflection.
function person(c, h, t, npc = false) {
  let x = h.x,
    y = h.y,
    k = (0.73 + (y - 625) * 0.0017) * (npc ? 0.88 : 1),
    walk = h.moving ? Math.sin(h.walk) : 0,
    side = Math.abs(h.face) > 0.42,
    front = h.dy > 0.36,
    coat = npc ? "#493d36" : outfits[v.coat];
  c.save();
  c.translate(x, y);
  c.scale((h.face < -0.1 ? -1 : 1) * k, k);
  c.fillStyle = "#100a07a6";
  c.beginPath();
  c.ellipse(0, -1, 45, 8, 0, 0, 7);
  c.fill();
  for (let ref = 1; ref >= 0; ref--) {
    c.save();
    if (ref) {
      c.scale(1, -0.52);
      c.globalAlpha = 0.17;
    }
    c.translate(0, -Math.abs(walk) * 4 + (h.moving ? 0 : Math.sin(t * 0.002) * 1.2));
    function limb(x, y, X, Y, w, s) {
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(X, Y);
      c.strokeStyle = s;
      c.lineWidth = w;
      c.stroke();
    }
    function oval(x, y, rx, ry, s) {
      c.fillStyle = s;
      c.beginPath();
      c.ellipse(x, y, rx, ry, 0, 0, 7);
      c.fill();
    }
    for (let j of [-1, 1]) {
      let dx = j * (side ? walk * 31 : 12),
        u = side ? 4 : 11,
        yy = -9 - (h.moving ? Math.max(0, j * Math.cos(h.walk)) * 13 : 0),
        z = j < 0 ? "#151313" : "#262321";
      limb(j * u, -93, dx * 0.5 + (side ? 5 : 0), -53, 19, z);
      limb(dx * 0.5 + (side ? 5 : 0), -53, dx, yy, 15, z);
      oval(dx + (side ? 5 : 0), yy + 3, side ? 14 : 10, 6, "#0b0908");
    }
    c.scale(side ? 0.76 : 1, 1);
    limb(0, -167, 0, -144, 20, "#ae6843");
    const g = c.createLinearGradient(-29, 0, 28, 0);
    g.addColorStop(0, "#110e0e");
    g.addColorStop(0.38, coat);
    g.addColorStop(0.9, "#171515");
    g.addColorStop(1, "#bb8c51");
    c.fillStyle = g;
    c.beginPath();
    c.moveTo(-27, -86);
    c.lineTo(-24, -148);
    c.quadraticCurveTo(0, -166, 24, -148);
    c.lineTo(27, -86);
    c.quadraticCurveTo(0, -81, -27, -86);
    c.fill();
    if (!front && !side) {
      limb(-16, -151, 0, -145, 3, "#161815");
      limb(0, -145, 16, -151, 3, "#161815");
      limb(0, -140, 0, -89, 1, "#17181588");
      limb(-21, -96, -14, -102, 2, "#17181588");
      limb(21, -96, 14, -102, 2, "#17181588");
    }
    if (front) {
      c.fillStyle = "#ffe5ba";
      c.beginPath();
      c.moveTo(-10, -154);
      c.lineTo(0, -126);
      c.lineTo(10, -154);
      c.fill();
      for (let a = 0; a < 3; a++) oval(0, -120 + a * 12, 1.5, 1.5, "#dda954");
    }
    for (let j of [-1, 1]) {
      if (side && j === -1) continue;
      let xx = side ? 5 - walk * 33 : j * (31 + walk * 3),
        a = side ? 2 : j * 23;
      limb(a, -143, (a + xx) / 2, -117, 16, coat);
      limb((a + xx) / 2, -117, xx, -90, 14, coat);
      limb(xx - 5, -91, xx + 5, -91, 2, "#997c49");
      oval(xx, -82, 6, 9, "#ae714c");
    }
    oval(0, -178, 18, 22, "#211713");
    if (front || side) {
      oval(side ? 8 : 0, -174, 16, 18, "#c98a5f");
      oval(side ? 22 : 0, -173, side ? 4 : 2, 3, "#ad6744");
      oval(side ? 16 : -7, -176, 2, 1.7, "#181210");
      if (!side) oval(7, -176, 2, 1.7, "#181210");
      limb(side ? 13 : -4, -165, side ? 19 : 4, -165, 1, "#773a29");
    }
    oval(-2, -191, 19, 11, "#211714");
    oval(-12, -183, 8, 14, "#211714");
    if (!front && !side) oval(0, -177, 17, 18, "#211714");
    oval(-7, -200, 9, 2, "#69492b");
    c.restore();
  }
  c.restore();
}
let drawn = false;
function resize() {
  drawn = false;
  let ratio = innerWidth / innerHeight;
  viewW = Math.min(1600, Math.max(430, Math.round(ratio * 900)));
  viewH = clamp(Math.round(viewW / ratio), 695, 960);
  topY = 900 - viewH - (900 - viewH) * 0.08;
  cam = clamp(hero.x - viewW / 2, 0, worldW - viewW);
  game.scale.resize(viewW, viewH);
  worldTexture.setSize(viewW, viewH);
  worldTexture.canvas.width = viewW;
  worldTexture.canvas.height = viewH;
  ctx = worldTexture.context;
  game.canvas.style.width = "100%";
  game.canvas.style.height = "100%";
  game.scale.updateBounds();
}
function draw(t, dt) {
  if (!worldTexture) return;
  if (
    modal.open &&
    !transition &&
    worldTexture.canvas.width === viewW &&
    worldTexture.canvas.height === viewH &&
    playing &&
    drawn
  )
    return;
  drawn = true;
  if (playing && !modal.open && !transition) move(dt, t);
  else hero.moving = false;
  const c = ctx,
    focus = playing
      ? hero.x
      : 800 + (viewW < 1250 && v.motion ? Math.sin(t * 0.00017) * (1600 - viewW) * 0.32 : 0);
  cam = Phaser.Math.Linear(
    cam,
    clamp(focus - viewW / 2, 0, worldW - viewW),
    v.motion ? 1 - Math.exp(-dt * 9) : 1,
  );
  const offset = Math.round(cam);
  c.save();
  c.translate(-offset, -topY);
  back.forEach((a, j) => {
    if (j * 1600 > offset + viewW || (j + 1) * 1600 < offset) return;
    c.drawImage(a, j * 1600, 0, 1600, 900);
  });
  if (v.motion && room === 4) {
    for (let j = 0; j < 5; j++) {
      let x = [45, 449, 800, 1153, 1555][j],
        y = j === 2 ? 149 : 463;
      const light = c.createRadialGradient(x, y, 0, x, y, 130);
      light.addColorStop(0, "rgba(255,193,73," + (0.13 + 0.06 * Math.sin(t / 1150 + j)) + ")");
      light.addColorStop(1, "rgba(255,163,53,0)");
      c.fillStyle = light;
      c.fillRect(x - 130, y - 130, 260, 260);
    }
  }
  if (playing) {
    for (const a of targets) {
      let left = (a.x - offset) / viewW;
      a.el.hidden = left < 0.02 || left > 0.98 || photoMode;
      if (a.el.hidden) continue;
      a.el.style.left =
        clamp(left, Math.min(0.22, 90 / innerWidth), 1 - Math.min(0.22, 90 / innerWidth)) * 100 +
        "%";
      const atPlayer = Math.abs(a.x - hero.x) < 95 && a.kind !== "coin";
      const tagLevel = atPlayer ? (a.kind === "door" ? 376 : 180) : a.base;
      a.el.style.top = clamp(((tagLevel - topY) / viewH) * 100, 19, 91) + "%";
      a.el.classList.toggle("lit", a === closest);
      if (a === closest && a.kind !== "coin") {
        c.save();
        c.shadowColor = "#ffb83c";
        c.shadowBlur = 26;
        c.lineWidth = 4;
        c.strokeStyle = "#ffdc8d";
        if (a.kind === "art") {
          let w = a.w + 40;
          c.strokeRect(a.x - w / 2, a.top - w / 2, w, w);
        } else {
          c.beginPath();
          c.moveTo(a.x - 125, 605);
          c.lineTo(a.x + 125, 605);
          c.stroke();
        }
        c.restore();
      }
    }
    if (goal) {
      let a = goal;
      c.strokeStyle = "#ffdf89";
      c.beginPath();
      c.ellipse(a.x, a.y, 23 + Math.sin(t * 0.006) * 3, 7, 0, 0, 7);
      c.stroke();
      c.setLineDash([4, 15]);
      c.beginPath();
      c.moveTo(hero.x, hero.y);
      c.lineTo(a.x, a.y);
      c.stroke();
      c.setLineDash([]);
    }
    if (room !== 5) {
      let u = v.motion ? Math.sin(t * 0.00018) : 0.25;
      person(
        c,
        {
          x: worldW * 0.5 + u * (worldW * 0.5 - 115),
          y: floorY() + 13,
          face: Math.cos(t * 0.00018) > 0 ? 1 : -1,
          dy: 0,
          walk: u * (worldW * 0.5 - 115) * 0.035,
          moving: v.motion,
        },
        t,
        true,
      );
    }
    person(c, hero, t);
    if ($("#needle")) $("#needle").style.left = (100 * hero.x) / worldW + "%";
  }
  if (v.motion)
    for (let i = 1; i < 83; i++) {
      c.fillStyle = "rgba(255,209,116," + (0.37 + 0.3 * Math.sin(i + t * 0.001)) + ")";
      c.beginPath();
      c.arc(
        (i * 271.61 + t * 0.008) % worldW,
        850 - ((i * 181.12 + t * 0.014) % 780),
        (i % 3) * 0.8 + 0.55,
        0,
        7,
      );
      c.fill();
    }
  c.restore();
}
function clickScene(e) {
  if (!playing || modal.open || transition || photoMode) return;
  let x = cam + e.x,
    y = e.y + topY;
  for (let [j, a] of targets.entries()) {
    if (a.kind === "coin") continue;
    if (
      Math.abs(a.x - x) < (a.w || 285) * 0.56 &&
      y > a.top - (a.w || 316) * 0.6 &&
      y <= a.base + 13
    ) {
      travel(j);
      return;
    }
  }
  goal = { x: clamp(x, 54, worldW - 54), y: clamp(y, floorY(), 862) };
}
class MuseumScene extends Phaser.Scene {
  create() {
    scene = this;
    game = this.game;
    worldTexture = this.textures.createCanvas("worldTexture", 1600, 900);
    this.add.image(0, 0, "worldTexture").setOrigin(0);
    decorate();
    resize();
    this.input.on("pointerdown", clickScene);
    window.addEventListener("resize", resize);
    window.addEventListener("blur", () => {
      keys = {};
      stick.x = stick.y = 0;
    });
    gsap.to("#load", { opacity: 0, duration: 0.35, onComplete: () => ($("#load").hidden = true) });
    if (v.motion) {
      gsap.from("#title", { opacity: 0, y: 12, duration: 1.25 });
      gsap.from("#entrance", { opacity: 0, duration: 0.85, delay: 0.35 });
    }
  }
  update(t, ms) {
    draw(t, Math.min(ms, 50) / 1000);
  }
}
// onload is supported in browser previews that do not implement Image.decode.
function loadWork(n) {
  return new Promise((resolve, reject) => {
    const photo = new Image();
    const filename = n + ".webp";
    photo.onload = () => {
      pics[n] = photo;
      $("progress").value++;
      resolve();
    };
    photo.onerror = () => reject(new Error("Could not read " + filename));
    photo.src = asset(filename);
  });
}
async function boot() {
  const works = ["hall", "gallery"];
  for (let i=0; i<40; i++) if (i % 10 !== 9) works.push("work"+i);
  $("progress").max = works.length;
  await Promise.all(works.map(loadWork));
  makeArt();
  game = new Phaser.Game({
    type: Phaser.CANVAS,
    width: 1600,
    height: 900,
    parent: "game",
    scene: MuseumScene,
    backgroundColor: "#100b04",
    audio: { noAudio: true },
    banner: false,
    render: { antialias: true },
    fps: { target: 60 },
    input: { keyboard: false },
  });
}

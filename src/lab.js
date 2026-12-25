// Hands-on studies. Sliders affect a diagram, rather than modifying the catalogue record.
const studies = {
  4: [
    "Paint a truck panel",
    "Tap squares to paint a pair of mirrored marks. Change the pigment to build up a border.",
  ],
  6: [
    "Print an Ajrak repeat",
    "Create a motif in the upper-left quarter. Each mark is mirrored across both axes.",
  ],
  7: [
    "Pluck a string",
    "Play the five strings and let the quieter overtones ring. This is a synthesized listening example.",
  ],
  9: [
    "Raise the flag",
    "Move the slider to raise the flag. Look for the white stripe on the hoist side.",
    "Height",
    0,
    100,
    45,
  ],
  10: [
    "Construct an eight-point star",
    "Turn the inner square to 45 degrees. Both squares share a centre.",
    "Rotation",
    0,
    90,
    12,
  ],
  13: [
    "Try a reed nib",
    "Draw on the page. Try the same stroke with a different nib angle.",
    "Nib angle",
    5,
    85,
    35,
  ],
  16: [
    "Move the sun",
    "Change the angle of the light to see a pierced screen cast a moving pattern.",
    "Light angle",
    -45,
    45,
    0,
  ],
  19: [
    "Draw a compass rosette",
    "Repeat equal arcs around the centre. Compare a sixfold motif with a twelvefold one.",
    "Petals",
    3,
    16,
    6,
  ],
  21: [
    "Set the fountains",
    "Adjust the jets in this garden section. Look at how the rhythm of the arches changes.",
    "Jet height",
    10,
    100,
    55,
  ],
  25: [
    "Design an inlay",
    "Place coloured pieces on a marble field. Each move repeats across four axes.",
  ],
  28: [
    "Light the mirrors",
    "Move a lamp across this diagram of mirror facets and follow the brightest reflections.",
    "Lamp position",
    0,
    100,
    50,
  ],
  29: [
    "Plan a garden",
    "Click to plant trees in four matching quarters. Leave the water channels clear.",
  ],
  33: [
    "Wind the clock",
    "Advance the minute hand and watch how little the hour hand moves.",
    "Minutes",
    0,
    720,
    95,
  ],
  36: [
    "Dial a digit",
    "Select a digit to see and hear the return pulses. Zero produces ten pulses.",
  ],
  37: [
    "Find the frequency",
    "Tune the illustrative radio. Try 92, 99 or 104 MHz to hear three different signals.",
    "MHz",
    88,
    108,
    96,
  ],
  39: [
    "Turn the gears",
    "Turn the left wheel and watch the marked tooth on the other wheel reverse direction.",
    "Degrees",
    0,
    360,
    0,
  ],
};
function study(i, previewOnly) {
  const [title, desc, name, min, max, initial] = studies[i];
  show(
    title,
    "Interactive study · " + items[i][0],
    `<div class="view"><canvas style="width:100%;border:1px solid #926531;touch-action:none;border-radius:6px" width="420" height="420" id="lab"></canvas><div><p>${desc}</p>${name ? `<label class="spread" for="amount">${name}<b id="reading"></b></label><input style="max-width:none" id="amount" type="range" min="${min}" max="${max}" value="${initial}">` : ""}<div id="labButtons" class="row wrap compact"></div><p id="observation" class="accent" style="margin:14px 0"></p><div class="actions compact"><button id="resetLab">Reset</button><button class="gold" onclick="inspect(${i},${previewOnly})">Back to exhibit</button></div></div></div>`,
    "wide",
  );
  const can = $("#lab"),
    c = can.getContext("2d"),
    msg = $("#observation"),
    s = $("#amount"),
    btns = $("#labButtons"),
    gold = "#f2ca7d";
  let ink = gold;
  const box = (x, y, w, h, col) => {
      c.fillStyle = col;
      c.fillRect(x, y, w, h);
    },
    circle = (x, y, r, col, fill = false) => {
      c.beginPath();
      c.arc(x, y, r, 0, Math.PI * 2);
      if (fill) {
        c.fillStyle = col;
        c.fill();
      } else {
        c.strokeStyle = col;
        c.stroke();
      }
    },
    line = (x, y, u, v, col, w = 3) => {
      c.lineWidth = w;
      c.strokeStyle = col;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(u, v);
      c.stroke();
    };
  function control(str, fn) {
    let b = document.createElement("button");
    b.textContent = str;
    b.onclick = fn;
    btns.append(b);
    return b;
  }
  function render() {
    const k = s ? +s.value : 0;
    if (s) $("#reading").textContent = k;
    box(0, 0, 420, 420, "#112729");
    c.lineWidth = 2;
    if ([4, 6, 25, 29].includes(i)) {
      box(
        0,
        0,
        420,
        420,
        i === 25 ? "#fcf0d8" : i === 29 ? "#1d4b3e" : i === 6 ? "#142041" : "#0a5057",
      );
      for (let j = 0; j < 420; j += 21) {
        line(j, 0, j, 420, "#ba985480", 1);
        line(0, j, 420, j, "#ba985480", 1);
      }
      if (i === 29) {
        box(190, 0, 40, 420, "#448292");
        box(0, 190, 420, 40, "#448292");
        circle(210, 210, 44, "#8ec8cb", true);
      }
    }
    if (i === 7) {
      for (let j = 0; j < 5; j++) {
        let x = 70 + j * 70;
        line(x, 40, x, 380, gold, 6 - j);
        circle(x, 39, 9, gold, true);
        circle(x, 381, 9, gold, true);
      }
    }
    if (i === 9) {
      box(0, 0, 420, 420, "#1a2833");
      line(54, 22, 54, 401, gold, 6);
      circle(54, 20, 9, gold, true);
      c.drawImage(art[i], 19, 84, 382, 252, 55, 236 - 2 * k, 260, 172);
    }
    if (i === 10) {
      c.translate(210, 210);
      for (let j = 0; j < 2; j++) {
        c.strokeStyle = j ? "#74d8d8" : gold;
        c.lineWidth = 5;
        c.strokeRect(-128, -128, 256, 256);
        c.rotate((k * Math.PI) / 180);
      }
      c.setTransform(1, 0, 0, 1, 0, 0);
      msg.textContent =
        k === 45 ? "Eight evenly spaced points." : "The angle between the squares is " + k + "°.";
    }
    if (i === 13) {
      box(0, 0, 420, 420, "#ffedca");
      for (let j = 1; j < 7; j++) line(0, 60 * j, 420, 60 * j, "#c6ac74", 1);
    }
    if (i === 16) {
      box(0, 0, 420, 420, "#685542");
      for (let j = 0; j < 42; j++) {
        let x = (j % 6) * 65 + 45,
          y = Math.floor(j / 6) * 60 + 20;
        starPath(c, x + k * 1.9, y + 15, 30, 8, 0, 0.69);
        c.fillStyle = "#ffe6ad";
        c.fill();
      }
      box(0, 0, 420, 420, "#0000001c");
    }
    if (i === 19) {
      for (let j = 0; j < k; j++) {
        let a = (j * 6.283) / k;
        circle(210 + 92 * Math.cos(a), 210 + 92 * Math.sin(a), 92, gold);
      }
      circle(210, 210, 190, gold);
    }
    if (i === 21) {
      box(0, 340, 420, 80, "#327d84");
      for (let j = 0; j < 4; j++) {
        let x = j * 105 + 52;
        for (let m = -2; m <= 2; m++) {
          c.strokeStyle = "#ade9ed";
          c.beginPath();
          c.moveTo(x, 340);
          c.quadraticCurveTo(x + m * 10, 335 - 5.5 * k, x + m * 22, 340);
          c.stroke();
        }
        circle(x, 341, 8, gold, true);
      }
    }
    if (i === 28) {
      for (let j = 0; j < 144; j++) {
        let x = (j % 12) * 35 + 17,
          y = Math.floor(j / 12) * 35 + 17,
          r = Math.max(0, 1 - Math.abs(x - k * 4.2 + Math.sin(j * 9) * 70) / 160);
        starPath(c, x, y, 20, 4, 0, 0.58);
        c.fillStyle = "rgba(255,217,146," + (0.13 + 0.86 * r * r) + ")";
        c.fill();
      }
    }
    if (i === 33) {
      circle(210, 210, 173, gold);
      for (let j = 0; j < 60; j++)
        circle(
          210 + 155 * Math.sin((j * Math.PI) / 30),
          210 - 155 * Math.cos((j * Math.PI) / 30),
          j % 5 ? 2 : 5,
          gold,
          true,
        );
      [k / 60, k / 720].forEach((val, j) =>
        line(
          210,
          210,
          210 + (j ? 83 : 140) * Math.sin(val * 2 * Math.PI),
          210 - (j ? 83 : 140) * Math.cos(val * 2 * Math.PI),
          j ? gold : "#b7dddb",
          j ? 8 : 4,
        ),
      );
      msg.textContent = pad(Math.floor(k / 60) % 12 || 12) + ":" + pad(k % 60);
    }
    if (i === 36) {
      for (let j = 0; j < 10; j++) {
        let a = -0.48 - j * 0.51,
          x = 210 + 145 * Math.cos(a),
          y = 210 + 145 * Math.sin(a);
        circle(x, y, 27, gold);
        c.textAlign = "center";
        c.font = "24px DM";
        c.fillStyle = gold;
        c.fillText((j + 1) % 10, x, y + 9);
      }
    }
    if (i === 37) {
      for (let j = 0; j < 21; j++) line(30 + j * 18, 155, 30 + j * 18, j % 2 ? 175 : 195, gold);
      line(30 + 18 * (k - 88), 130, 30 + 18 * (k - 88), 255, "#e7694d", 4);
      let f = { 92: 330, 99: 440, 104: 554 }[k];
      msg.textContent = f ? "Signal found · " + f + " Hz tone" : "Between stations";
      if (f) tone(f, 1.3, 0.15);
      for (let x = 0; x < 360; x++)
        box(
          30 + x,
          300 + (f ? Math.sin((x * f) / 3000) * 28 : Math.random() * 12),
          2,
          2,
          "#ffdc8b",
        );
    }
    if (i === 39) diagram(c, 3, (-k * Math.PI) / 180 / 0.0005);
  }
  if ([4, 6, 25, 29].includes(i))
    ["#ebae43", "#d15841", "#56a2b8", "#558157", "#552949"].forEach((col, j) => {
      let b = control("●", () => {
        ink = col;
        Array.from(btns.children).forEach((e) => (e.style.outline = ""));
        b.style.outline = "2px solid #fff";
      });
      b.style.color = col;
      b.setAttribute("aria-label", ["Gold", "Red", "Blue", "Green", "Purple"][j]);
    });
  if (i === 7) for (let j = 0; j < 5; j++) control("" + (j + 1), () => pluck(j));
  function pluck(j) {
    let f = [196, 220, 261.63, 293.66, 329.63][j];
    tone(f, 1.7, 0.17);
    tone(f * 2, 1, 0.052);
    tone(f * 3, 0.6, 0.027);
    let st = performance.now();
    function ring(now) {
      if (!can.isConnected) return;
      let p = (now - st) / 1000,
        x = 70 + j * 70;
      render();
      let a = x + 22 * Math.sin(p * 100) * Math.exp(-4 * p);
      line(x, 40, a, 205, "white", 2);
      line(a, 205, x, 380, "white", 2);
      if (p < 1) requestAnimationFrame(ring);
    }
    requestAnimationFrame(ring);
  }
  if (i === 36)
    for (let j = 1; j <= 10; j++)
      control(String(j % 10), () => {
        Array.from(btns.children).forEach((b) => (b.disabled = true));
        for (let n = 1; n <= j; n++)
          setTimeout(() => {
            if (!can.isConnected) return;
            render();
            circle(210, 210, 53, "#d89e47", true);
            c.fillStyle = "#111";
            c.fillText(n, 210, 217);
            tone(530, 0.08);
            msg.textContent = n + " / " + j + " pulses";
            if (n === j) Array.from(btns.children).forEach((b) => (b.disabled = false));
          }, n * 155);
      });
  let last;
  function mark(e) {
    let b = can.getBoundingClientRect(),
      x = clamp(((e.clientX - b.left) / b.width) * 420, 0, 419),
      y = clamp(((e.clientY - b.top) / b.height) * 420, 0, 419);
    if (i === 7) pluck(clamp(Math.round((x - 70) / 70), 0, 4));
    if (i === 13) {
      let a = (+s.value * Math.PI) / 180,
        dx = 11 * Math.cos(a),
        dy = 11 * Math.sin(a);
      if (last) {
        c.fillStyle = "#211c13";
        c.beginPath();
        for (let [u, v] of [
          [last[0] + dx, last[1] + dy],
          [x + dx, y + dy],
          [x - dx, y - dy],
          [last[0] - dx, last[1] - dy],
        ])
          c.lineTo(u, v);
        c.fill();
      }
      line(x - dx, y - dy, x + dx, y + dy, "#211c13", 2);
      last = [x, y];
    }
    if ([4, 6, 25, 29].includes(i)) {
      x = Math.floor(x / 21) * 21 + 10.5;
      y = Math.floor(y / 21) * 21 + 10.5;
      for (let u of [x, 420 - x])
        for (let w of i === 4 ? [y] : [y, 420 - y]) {
          if (i === 29) {
            if (
              Math.abs(u - 210) > 21 &&
              Math.abs(w - 210) > 21 &&
              Math.hypot(u - 210, w - 210) > 53
            )
              circle(u, w, 9, ink, true);
          } else if (i === 25) {
            circle(u, w, 9, ink, true);
            circle(w, u, 9, ink, true);
          } else {
            starPath(c, u, w, 11, i === 4 ? 5 : 8);
            c.fillStyle = ink;
            c.fill();
          }
        }
    }
  }
  can.onpointerdown = (e) => {
    can.setPointerCapture(e.pointerId);
    last = null;
    mark(e);
  };
  can.onpointermove = (e) => {
    if (i !== 7 && can.hasPointerCapture(e.pointerId)) mark(e);
  };
  if (s)
    s.oninput = () => {
      if (i === 13) $("#reading").textContent = s.value;
      else render();
    };
  $("#resetLab").onclick = () => {
    if (s) s.value = initial;
    render();
  };
  render();
}

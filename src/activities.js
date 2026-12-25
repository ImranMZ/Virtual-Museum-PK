// Exhibit labels, collection, passport and activities.
const tile = (i) =>
  `<button class="tile" onclick="${playing ? "visitArt" : "preview"}(${i})"><img src="${art[i].url}" alt=""><b>${items[i][0]}</b><small>${(studies[i] ? "✦ Try it · " : "") + (v.seen.includes(i) ? "✓ Seen" : items[i][1])}</small></button>`;
function catalogue(g) {
  show(
    "Collections",
    "Forty objects · Four worlds",
    `<div class="scroll compact">${each(4, (i) => '<button class="' + (g === i ? "active" : "") + '" onclick="catalogue(' + i + ')">' + shortNames[i] + "</button>")}</div><div class="grid shelf">${each(10, (i) => tile(g * 10 + i))}</div><p class="muted" style="margin-top:16px">${playing ? "Select any object to walk to it." : "Preview the collection. Enter the museum to record discoveries."}</p>`,
    "wide",
  );
}
function preview(i) {
  inspect(i, true);
}
function visitArt(i) {
  const g = Math.floor(i / 10),
    x = rows[i % 10];
  closePanel();
  const fn = () => travel(targets.findIndex((a) => a.i === i && a.kind === "art"));
  if (room === g && Math.abs(x - hero.x) < 1250) fn();
  else enterRoom(g, x + 200, 765, fn);
}
function journal() {
  let ids = v.seen
    .slice()
    .reverse()
    .sort((a, b) => Number(v.liked.includes(b)) - Number(v.liked.includes(a)));
  show(
    "Discovery journal",
    ids.length + " works · " + v.liked.length + " saved",
    ids.length
      ? `<p class="muted">Saved works appear first. Select any work to read or change your notes.</p>` +
          ids
            .map(
              (i) =>
                `<button class="tile" style="width:100%;margin:7px 0" onclick="inspect(${i},true)"><div class="row"><img src="${art[i].url}" style="width:68px;margin:0" alt=""><div><b>${v.liked.includes(i) ? "★ " : ""}${items[i][0]}</b><small style="overflow-wrap:anywhere">${esc(v.notes[i] || items[i][1])}</small></div></div></button>`,
            )
            .join("")
      : "<p>Examine a work in a gallery to begin your journal. Use the bookmark button to pin a favourite.</p>",
  );
}
function bookmark(i) {
  if (v.liked.includes(i)) v.liked = v.liked.filter((x) => x !== i);
  else add(v.liked, i);
  $("#fav").innerHTML = icon("pin") + (v.liked.includes(i) ? "Saved" : "Save");
  save();
}
function inspect(i, previewOnly = false) {
  const [name, place, en, ur] = items[i],
    g = Math.floor(i / 10),
    guided = !previewOnly && route && route[step] === i;
  lastArt = i;
  if (!previewOnly) {
    if (add(v.seen, i)) tone(660);
    save();
    updateHud();
  }
  show(
    name,
    shortNames[g] + " · " + pad(i + 1) + " / 40",
    `<div class="view"><div><div class="zoom" id="lens" role="button" tabindex="0" aria-label="Toggle magnifier"><img id="object" alt="${name}" src="${art[i].url}"></div>
 <div class="spread compact zoomline"><button onclick="$('#lens').click()">＋ Magnify</button><button onclick="story(${i})">Story view</button>${v.seen.includes(i) ? '<button id="fav" onclick="bookmark(' + i + ')">' + icon("pin") + (v.liked.includes(i) ? "Saved" : "Save") + "</button>" : ""}</div></div>
 <div><div class="spread compact"><span class="eyebrow">${place}</span><button onclick="v.lang=1-v.lang;setRead(${i})" id="lang"></button></div>
 <p class="read" id="desc" style="margin:15px 0"></p><div class="small">English narration</div>
 <div class="row headset"><button id="listen" onclick="listen(${i})">${icon("play")} Listen</button><input id="progress" type="range" min="0" max="100" value="0" step=".1" aria-label="Narration position" oninput="if(narr)narr.seek(+this.value*narr.duration()/100)"></div>
 ${v.seen.includes(i) ? `<label for="note">Journal note</label><textarea id="note" maxlength="500" placeholder="What caught your attention?" oninput="v.notes[${i}]=this.value;save()">${esc(v.notes[i] || "")}</textarea>` : ""}
 <div class="actions compact">${studies[i] ? '<button class="gold" onclick="study(' + i + "," + previewOnly + ')">Try it</button>' : ""}${playing ? `<button onclick="puzzle(${g * 2})">Restore image</button><button onclick="challenge(${g})">Gallery challenge</button>` : ""}</div></div></div>
 <div class="bottom">${previewOnly ? `<button onclick="catalogue(${g})">Collection</button><button onclick="closePanel()">Close</button>` : guided ? `<button onclick="tourStep(-1)" ${step ? "" : "disabled"}>Previous</button><button onclick="closePanel()">Pause tour</button><button class="gold" onclick="tourStep(1)">${step + 1 === route.length ? "Finish tour" : "Next stop"} ${icon("right")}</button>` : `<button onclick="closePanel()">Back to gallery</button><button onclick="visitArt(${g * 10 + ((i + 1) % 10)})" class="gold">Next exhibit ${icon("right")}</button>`}</div>`,
    "wide",
  );
  setRead(i);
  const z = $("#lens");
  z.onclick = () => z.classList.toggle("in");
  z.onkeydown = (e) => {
    if (e.key === "Enter") z.click();
  };
  z.onpointermove = (e) => {
    const b = z.getBoundingClientRect();
    $("#object").style.transformOrigin =
      ((e.clientX - b.left) / b.width) * 100 + "% " + ((e.clientY - b.top) / b.height) * 100 + "%";
  };
  if (guided && v.sound) listen(i);
}
function setRead(i) {
  $("#desc").dir = v.lang ? "rtl" : "ltr";
  $("#desc").lang = v.lang ? "ur" : "en";
  $("#desc").textContent = items[i][v.lang ? 3 : 2];
  $("#lang").textContent = v.lang ? "English" : "اردو";
}
function story(i) {
  const img = $("#object"),
    z = $("#lens");
  if (!img) return;
  z.classList.remove("in");
  gsap.killTweensOf(img);
  img.style.transformOrigin = "center";
  if (v.motion)
    gsap.fromTo(
      img,
      { scale: 1, xPercent: 0, yPercent: 0 },
      {
        keyframes: [
          { scale: 1.5, xPercent: 10, duration: 3 },
          { scale: 1.65, xPercent: -11, yPercent: 6, duration: 4 },
          { scale: 1, xPercent: 0, yPercent: 0, duration: 3 },
        ],
        clearProps: "transform",
      },
    );
  if (!narr?.playing()) listen(i);
}
function passport() {
  let badges = [
    [v.seen.length, "First steps"],
    [v.rooms.length === 4, "Four worlds"],
    [v.games.length, "First repair"],
    [v.tokens.length === 4, "Seal hunter"],
    [v.seen.length === 40, "Archivist"],
    [v.heard.length >= 4, "Listener"],
    [v.best === 100, "Perfect round"],
    [v.final !== null, "Grand curator"],
    [v.games.length === 8, "Puzzle master"],
    [v.liked.length, "Collector"],
    [v.answers.length >= 10, "Scholar"],
    ...[0, 1, 2, 3].map((i) => [
      v.seen.filter((x) => Math.floor(x / 10) === i).length === 10,
      shortNames[i] + " expert",
    ]),
  ];
  show(
    "Museum passport",
    "No. " + v.id + " · " + esc(v.date),
    `<div class="spread wrap"><h3>${esc(v.name)}</h3><span class="small">${xp()} XP · ${["Visitor", "Explorer", "Scholar", "Historian", "Curator"][[100, 350, 700, 1200].filter((a) => xp() >= a).length]}</span></div><div class="grid four">${each(4, (i) => `<div align="center"><div class="seal ${v.rooms.includes(i) ? "earned" : ""}">${icon(symbols[i])}${v.rooms.includes(i) ? "Stamped" : pad(i + 1)}</div><small>${shortNames[i]}</small></div>`)}</div>
 <div class="spread wrap lineitem" style="margin:16px 0">${[
   [v.seen.length + "/40", "Objects"],
   [v.games.length + "/8", "Activities"],
   [v.tokens.length + "/4", "Seals"],
   [v.best + "%", "Best quiz"],
 ]
   .map(([n, l]) => '<div><b class="stat">' + n + "</b><small>" + l + "</small></div>")
   .join("")}</div>
 <div class="small">Badges · ${badges.filter((b) => b[0]).length}/15</div><p style="margin-top:8px">${
   badges
     .filter((b) => b[0])
     .map((b) => b[1])
     .join(" · ") || "Walk into a gallery to collect your first stamp."
 }</p>
 <div class="actions compact"><button onclick="journal()">Journal</button><button onclick="exportVisit()">Export save</button>${v.final !== null ? '<button class="gold" onclick="certificate()">Certificate PDF</button>' : playing ? '<button class="gold" onclick="quizMenu()">Curator quiz</button>' : ""}</div>`,
  );
  if (v.motion) gsap.from(".earned", { opacity: 0, scale: 1.4, duration: 0.4, stagger: 0.08 });
}
function certificate() {
  if (v.final === null) return;
  const a = canvas(1680, 1188),
    c = a.getContext("2d");
  c.fillStyle = "#10110f";
  c.fillRect(0, 0, a.width, a.height);
  c.strokeStyle = "#dfb96f";
  for (let m of [40, 49, 72]) c.strokeRect(m, m, a.width - 2 * m, a.height - 2 * m);
  c.textAlign = "center";
  function line(y, txt, font, col = "#ffdc91") {
    c.fillStyle = col;
    c.font = font;
    c.fillText(txt, 840, y, 1360);
  }
  line(192, "T H E   V I R T U A L   M U S E U M", "32px DM");
  line(355, "Certificate of Exploration", "108px Corm", "#fcf1db");
  line(462, "Presented to", "italic 50px Corm");
  line(588, v.name, "82px Corm,Naskh", "#fff4df");
  line(706, "For visiting all four galleries and completing the Curator Challenge", "32px DM");
  line(797, "Heritage    ✦    Islamic Art    ✦    Mughal Art    ✦    Science", "italic 44px Corm");
  line(
    951,
    "Curator score  " +
      v.final +
      " / 8      ·      " +
      v.seen.length +
      " discoveries      ·      " +
      xp() +
      " XP",
    "28px DM",
    "#fcf1db",
  );
  line(1047, "Passport " + v.id + "   /   " + new Date().toLocaleDateString("en-GB"), "23px DM");
  let pdf = new window.jspdf.jsPDF("landscape", "mm", "a4");
  pdf.addImage(a.toDataURL("image/jpeg", 0.94), "JPEG", 0, 0, 297, 210);
  pdf.save("Museum-Certificate.pdf");
}
// Two prompts per object. Text clues and visual identification share the same catalogue.
let test = null;
const shuffled = (arr) => Phaser.Utils.Array.Shuffle(arr.slice());
function quizMenu() {
  show(
    "Curator quiz",
    "80 questions · Two formats",
    `<div class="grid"><button onclick="beginQuiz(-1)">Quick quiz · 5</button><button onclick="beginQuiz(-2)">Timed · 15s each</button>${each(4, (g) => '<button onclick="beginQuiz(' + g + ')">' + shortNames[g] + " · 5</button>")}</div><div class="actions"><button class="gold" ${v.rooms.length < 4 ? "disabled" : ""} onclick="beginQuiz(-3)">Final challenge · 8 questions</button></div><p class="muted" style="margin-top:14px">Collect all four gallery stamps to unlock the final challenge and certificate. You have ${v.rooms.length} stamps.</p>`,
  );
}
function beginQuiz(mode) {
  let pool = (g) =>
    shuffled(Array.from({ length: 10 }, (_, j) => g * 10 + j)).map(
      (n) => n + 40 * Math.floor(Math.random() * 2),
    );
  let pools = [0, 1, 2, 3].map(pool);
  test = {
    mode,
    ids:
      mode === -3
        ? shuffled(pools.flatMap((a) => a.slice(0, 2)))
        : mode >= 0
          ? pools[mode].slice(0, 5)
          : shuffled(pools.flat()).slice(0, 5),
    at: 0,
    score: 0,
    review: [],
  };
  question();
}
function question() {
  let q = test.ids[test.at],
    i = q % 40,
    group = Math.floor(i / 10),
    opts = shuffled([
      i,
      ...shuffled(
        Array.from({ length: 10 }, (_, j) => group * 10 + j).filter((n) => n !== i),
      ).slice(0, 3),
    ]);
  show(
    "Curator quiz",
    "Question " + (test.at + 1) + " / " + test.ids.length + " · " + test.score + " correct",
    `<div id="clock" class="small"></div>${q >= 40 ? '<img style="display:block;width:min(220px,40vw);margin:auto" alt="Identify this exhibit" src="' + art[i].url + '">' : ""}<h3>${q >= 40 ? "Which exhibit is pictured?" : items[i][4]}</h3><div class="grid">${opts.map((n) => '<button class="answer" data-n="' + n + '" onclick="answer(' + n + ')">' + items[n][0] + "</button>").join("")}</div><div id="result"></div>`,
  );
  test.locked = false;
  if (test.mode === -2) {
    let node = $("#clock"),
      left = 15;
    node.textContent = "15 seconds";
    let tick = setInterval(() => {
      if (!node.isConnected || !modal.open || test.locked) {
        clearInterval(tick);
        return;
      }
      node.textContent = --left + " seconds";
      if (left === 0) {
        clearInterval(tick);
        answer(-1);
      }
    }, 1000);
  }
}
function answer(n) {
  if (test.locked) return;
  test.locked = true;
  let q = test.ids[test.at],
    i = q % 40,
    ok = n === i;
  if (ok) {
    test.score++;
    add(v.answers, q);
    tone(740);
  } else {
    test.review.push(i);
    tone(150);
  }
  all(".answer").forEach((b) => {
    b.disabled = true;
    if (+b.dataset.n === i) b.classList.add("correct");
    else if (+b.dataset.n === n) b.classList.add("wrong");
  });
  save();
  $("#result").innerHTML =
    `<h3>${ok ? "Correct" : n === -1 ? "Time’s up" : "Look again"} · ${items[i][0]}</h3><p>${items[i][2]}</p><button class="gold" onclick="nextQuestion()">${test.at + 1 === test.ids.length ? "See results" : "Next question"}</button>`;
  $("#result button").scrollIntoView({ block: "nearest" });
}
function nextQuestion() {
  if (++test.at < test.ids.length) {
    question();
    return;
  }
  let pct = Math.round((test.score * 100) / test.ids.length);
  v.best = Math.max(v.best, pct);
  if (test.mode === -3) v.final = Math.max(v.final || 0, test.score);
  save();
  chime();
  show(
    test.mode === -3 ? "Journey complete" : "Quiz complete",
    "Curator results",
    `<h3>${test.score} / ${test.ids.length} · ${pct}%</h3><p>${test.review.length ? "Revisit " + test.review.map((i) => items[i][0]).join(", ") + "." : "A perfect round. Well done!"}</p><div class="actions">${test.mode === -3 ? '<button class="gold" onclick="certificate()">Download certificate</button>' : ""}<button onclick="quizMenu()">Play again</button><button onclick="passport()">Passport</button></div>`,
    "narrow",
  );
}
const games = [
  "Restore the landmark",
  "Find the paired prints",
  "Repair the mosaic",
  "Repeat the star sequence",
  "Rebuild the garden",
  "Balance the water channels",
  "Repair the instrument",
  "Set the gear ratios",
];
let puz;
function activities() {
  show(
    "Activity studio",
    "Eight challenges · 50 XP each",
    '<div class="grid">' +
      games
        .map(
          (n, i) =>
            '<button class="tile" onclick="' +
            (i % 2 ? "challenge(" + Math.floor(i / 2) + ")" : "puzzle(" + i + ")") +
            '"><small>' +
            shortNames[Math.floor(i / 2)] +
            "</small><b>" +
            (v.games.includes(i) ? "✓ " : "") +
            n +
            "</b></button>",
        )
        .join("") +
      "</div>",
  );
}
function win(n) {
  let first = add(v.games, n);
  save();
  chime();
  show(
    "Challenge complete",
    games[n],
    "<p>" +
      (first ? "You earned 50 XP." : "You solved it again.") +
      " You have completed " +
      v.games.length +
      ' of eight studio activities.</p><div class="actions"><button onclick="activities()">More activities</button><button class="gold" onclick="closePanel()">Keep exploring</button></div>',
    "narrow",
  );
}
function puzzle(n) {
  let pic = [0, 10, 21, 30][n / 2];
  if (lastArt >= 0 && Math.floor(lastArt / 10) === n / 2) pic = lastArt;
  puz = { n, pic, tiles: shuffled([0, 1, 2, 3, 4, 5, 6, 7, 8]), sel: -1 };
  show(
    games[n],
    items[pic][0],
    '<p>Choose two pieces to swap them. Restore the full illustration in its frame.</p><div class="puzzle" id="puz"></div><div class="spread"><button onclick="puzzle(' +
      n +
      ')">Shuffle</button><button onclick="hint()">Hint</button></div>',
    "narrow",
  );
  paintPuzzle();
}
function paintPuzzle() {
  $("#puz").innerHTML = puz.tiles
    .map(
      (k, j) =>
        '<button aria-label="Piece ' +
        (k + 1) +
        '" onclick="swap(' +
        j +
        ')" style="background-image:url(' +
        art[puz.pic].url +
        ");background-position:" +
        (k % 3) * 50 +
        "% " +
        Math.floor(k / 3) * 50 +
        '%"></button>',
    )
    .join("");
}
function hint() {
  all("#puz button").forEach((a, i) => {
    a.innerHTML = '<b style="background:#000c;padding:6px">' + (puz.tiles[i] + 1) + "</b>";
  });
  setTimeout(() => {
    if ($("#puz")) paintPuzzle();
    puz.sel = -1;
  }, 1700);
}
function swap(j) {
  let a = puz.tiles,
    k = puz.sel;
  if (k < 0) {
    puz.sel = j;
    all("#puz button")[j].classList.add("marked");
    return;
  }
  a[k] = a.splice(j, 1, a[k])[0];
  puz.sel = -1;
  paintPuzzle();
  if (a.every((x, i) => x === i)) win(puz.n);
}
function challenge(g) {
  puz = {
    n: g * 2 + 1,
    arr: shuffled([0, 0, 1, 1, 2, 2, 3, 3]),
    sel: -1,
    matched: [],
    seq: Array.from({ length: 5 }, () => Math.floor(Math.random() * 4)),
    at: 0,
    lock: false,
  };
  let descriptions = [
    "Find four matching pairs. Select a tile to reveal its print.",
    "Watch the five illuminated stars, then select them in the same order.",
    "Each terrace needs 10 units of water. Set three gates so the total is 30 and every terrace receives an equal share.",
    "A 12-tooth driver turns four times. Which driven gear will make exactly two turns? Each pair of meshed teeth travels the same distance.",
  ];
  let controls = [
    () =>
      '<div class="grid four">' +
      each(
        8,
        (i) =>
          '<button class="flip" onclick="flip(' +
          i +
          ')" style="aspect-ratio:1;padding:0" aria-label="Tile ' +
          (i + 1) +
          '">✦</button>',
      ) +
      "</div>",
    () =>
      '<div class="grid four">' +
      each(
        4,
        (i) =>
          '<button class="light" style="font-size:35px" onclick="repeatStar(' + i + ')">✧</button>',
      ) +
      '</div><div class="actions"><button onclick="lights()">Play sequence</button></div>',
    () =>
      each(
        3,
        (i) =>
          '<div class="spread lineitem">Terrace ' +
          (i + 1) +
          '<input type="range" class="gate" aria-label="Terrace ' +
          (i + 1) +
          '" min="0" max="20" value="' +
          (i * 4 + 2) +
          '" oninput="this.nextSibling.textContent=this.value"><b>' +
          (i * 4 + 2) +
          "</b></div>",
      ) + '<div class="actions"><button onclick="checkGates()">Test flow</button></div>',
    () =>
      '<div class="grid">' +
      [6, 12, 24, 48]
        .map((n) => '<button onclick="gearTest(' + n + ')">' + n + " teeth</button>")
        .join("") +
      "</div>",
  ];
  show(
    games[puz.n],
    shortNames[g],
    "<p>" +
      descriptions[g] +
      "</p>" +
      controls[g]() +
      '<p id="feedback" style="margin-top:18px"></p>',
    "narrow",
  );
  if (g === 1) lights();
}
function flip(i) {
  let p = puz;
  if (p.lock || p.matched.includes(i) || p.sel === i) return;
  let btn = all(".flip");
  btn[i].style.background = "url(" + art[[4, 5, 6, 7][p.arr[i]]].url + ") center/cover";
  btn[i].textContent = "";
  if (p.sel === -1) {
    p.sel = i;
    return;
  }
  let j = p.sel;
  p.sel = -1;
  if (p.arr[i] === p.arr[j]) {
    p.matched.push(i, j);
    tone(554);
    if (p.matched.length === 8) win(1);
  } else {
    p.lock = true;
    setTimeout(() => {
      for (let a of [i, j]) {
        btn[a].style.background = "";
        btn[a].textContent = "✦";
      }
      p.lock = false;
    }, 740);
  }
}
function lights() {
  let p = puz;
  if (p.lock) return;
  p.at = 0;
  p.lock = true;
  let btn = all(".light"),
    msg = $("#feedback");
  msg.textContent = "Watch…";
  p.seq.forEach((j, i) =>
    setTimeout(
      () => {
        if (!msg.isConnected) return;
        btn[j].classList.add("gold");
        tone(330 + j * 110);
        setTimeout(() => btn[j].classList.remove("gold"), 430);
        if (i === 4)
          setTimeout(() => {
            p.lock = false;
            msg.textContent = "Your turn";
          }, 540);
      },
      500 + i * 700,
    ),
  );
}
function repeatStar(i) {
  let p = puz;
  if (p.lock) return;
  tone(330 + i * 110);
  if (p.seq[p.at] === i) {
    p.at++;
    $("#feedback").textContent = p.at + " / 5";
    if (p.at === 5) win(3);
  } else {
    p.at = 0;
    $("#feedback").textContent = "Try again from the beginning.";
  }
}
function checkGates() {
  let a = all(".gate").map((e) => +e.value);
  if (a.every((x) => x === 10)) win(5);
  else
    $("#feedback").textContent =
      "Total flow is " + a.reduce((x, y) => x + y) + ". Check the share for each terrace.";
}
function gearTest(n) {
  if (n === 24) win(7);
  else
    $("#feedback").textContent =
      "That gear makes " +
      48 / n +
      " turns. Divide the 48 passing teeth by the size of the driven gear.";
}
boot().catch((e) => {
  console.error(e);
  const msg = document.createElement('p');
  msg.textContent = 'The museum could not finish loading. ' + e.message;
  const reload = document.createElement('button');
  reload.textContent = 'Try again';
  reload.onclick = () => location.reload();
  const help = document.createElement('p');
  if (location.protocol === 'file:') {
    help.textContent = 'For offline play, open the standalone Museum_Offline.html file.';
  } else {
    const a = document.createElement('a');
    a.href = releaseUrl;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'Or download the standalone offline edition';
    help.append('Check your connection, then reload the museum. ', a, '.');
  }
  document.querySelector('#load').replaceChildren(msg,help,reload);
});

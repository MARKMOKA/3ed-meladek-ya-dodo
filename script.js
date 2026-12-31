// ===== عدّل من هنا =====
const CONFIG = {
  name: "دودو",
  from: "موكتك",
  openAt: "2027-01-01T01:30:00",
  letter: "​حبيبة قلبي ودنيتي وبنتي يا أغلى بداية في كل سنة 🤍 ​الساعة ١٢ جت ومعاها سنة جديدة وعمر جديد ليكي.. وكنت عايز أول حاجة تلمس قلبك في اللحظة دي تكون كلام مني أنا ​كل سنة وإنتي بخير وكل سنة وإنتي الأجمل والأحن والأقرب لقلبي يمكن الدنيا بتضغط عليكي أحياناً ويمكن أفكارك بتحاول تشككك في نفسك أو تحسسك إنك لوحدك بس الحقيقة اللي مش هتتغير أبداً إنك تستاهلي كل خير وإن وجودك في حياتي فرق وغير حاجات كتير للأحسن ​السنة اللي فاتت عدينا فيها بأيام تقيلة وأيام حلوة واتعلمت فيها أكتر إنك مش محتاجة تثبتي لحد قيمتك كفاية إنك إنتي وكفاية إن في حد شايف تعبك وحنيتك ومقدرهم من غير ما تقولي ​في السنة الجديدة دي بوعدك أفضل نفس الشخص اللي تعرفيه السند اللي مش بيمل والمكان اللي ترجعيله لما الدنيا تدوشك واللي هيفضل ماسك إيدك مهما حصل مش هسيبك ومش هبعد وهفضل دايماً في ضهرك ​اضحكي وافرحي وابدئي سنتك وإنتي مطمنة إن في قلب كامل متعلق بيكي وبيحبك أكتر من أي وقت فات ​بحبك أوي يا دنيا.. سنة سعيدة وعمر طويل مليان راحة بال واحنا مع بعض 🌚🥹🫂🎀🎉",
  reasons: ["طفولتك", "حنية قلبك", "وجودك بيطمني", "اهتمامك بيا", "ذكريتنا مع بعض", "إنك انتي"],
  wish: "أمنيتي في السنة الجديدة إن ضحكتك الحلوة ما تفارقش وشك ابدا وتفضل دايما منورة حياتك (HappyBirthday Ya DONYTY)",
  candles: 5
};
// =======================
const $ = s => document.querySelector(s);
const el = (tag, parent, cls, text = "") => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  e.textContent = text;
  parent.appendChild(e);
  return e;
};
document.querySelectorAll(".name").forEach(e => e.textContent = CONFIG.name);
$("#letter").textContent = CONFIG.letter;
$("#from").textContent = CONFIG.from;
const target = new Date(CONFIG.openAt);
$("#year").textContent = target.getFullYear();
$("#question").textContent = `نكمّل ${target.getFullYear()} سوا؟`;

// النجوم والألعاب النارية
const cv = $("#sky"), ctx = cv.getContext("2d");
const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
resize(); addEventListener("resize", resize);
const stars = Array.from({length: 80}, () => ({x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + .4}));
let sparks = [];
function boom() {
  const x = cv.width * (.2 + Math.random() * .6), y = cv.height * (.15 + Math.random() * .3);
  for (let i = 0; i < 70; i++) {
    const a = Math.random() * 6.28, v = Math.random() * 3 + .5;
    sparks.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 90, c: i % 2 ? "#e8cc85" : "#fff"});
  }
}
const fireworks = n => { for (let i = 0; i < n; i++) setTimeout(boom, i * 500); };
(function draw() {
  ctx.clearRect(0, 0, cv.width, cv.height);
  ctx.fillStyle = "#fff8";
  stars.forEach(s => { s.y = (s.y + .0003) % 1; ctx.fillRect(s.x * cv.width, s.y * cv.height, s.s, s.s); });
  sparks = sparks.filter(p => p.life-- > 0);
  sparks.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .02; ctx.fillStyle = p.c; ctx.fillRect(p.x, p.y, 3, 3); });
  requestAnimationFrame(draw);
})();

// العد التنازلي (للتجربة افتح index.html?preview)
let timer, done = false;
function tick() {
  const left = location.search.includes("preview") ? 0 : Math.max(0, Math.ceil((target - Date.now()) / 1000));
  const parts = [[left / 86400, "يوم"], [left / 3600 % 24, "ساعة"], [left / 60 % 60, "دقيقة"], [left % 60, "ثانية"]];
  $("#timer").innerHTML = parts.map(([n, t]) => `<div class="unit"><b>${String(Math.floor(n)).padStart(2, "0")}</b><small>${t}</small></div>`).join("");
  if (left === 0 && !done) {
    done = true; clearInterval(timer);
    $("#countdown").hidden = true; $("#hello").hidden = false; fireworks(8);
    setTimeout(() => { $("#hello").hidden = true; $("#mail").hidden = false; }, 5000);
  }
}
timer = setInterval(tick, 500); tick();

$("#envelope").onclick = () => {
  $("#envelope").classList.add("open");
  setTimeout(() => { $("#mail").hidden = true; $("#gift").hidden = false; scrollTo(0, 0); }, 1300);
};

// الصور: photos/1.jpg لحد photos/12.jpg
["January","February","March","April","May","June","July","August","September","October","November","December"].forEach((m, i) => {
  const f = el("figure", $("#photos")), box = el("div", f, "", `${i + 1}.jpg`);
  el("figcaption", f, "", m);
  const img = new Image();
  img.onload = () => { box.textContent = ""; box.style.backgroundImage = `url(${img.src})`; };
  img.src = `photos/${i + 1}.jpg`;
  const v = document.createElement("video");
  v.muted = v.loop = v.autoplay = v.playsInline = true;
  v.preload = "metadata";
  v.style.cssText = "width:100%;height:100%;object-fit:cover";
  v.onloadedmetadata = () => { box.textContent = ""; box.style.overflow = "hidden"; box.style.minHeight = "0"; box.appendChild(v); v.play().catch(() => {}); };
  v.onclick = () => { v.muted = !v.muted; v.play(); };
  v.src = `photos/${i + 1}.mp4`;
});
CONFIG.reasons.forEach(r => {
  const c = el("button", $("#reasons"), "card", "💌");
  c.onclick = () => {
    c.classList.add("turn");
    setTimeout(() => { c.textContent = c.classList.toggle("open") ? r : "💌"; c.classList.remove("turn"); }, 250);
  };
});

let lit = CONFIG.candles;
for (let i = 0; i < CONFIG.candles; i++) {
  const b = el("button", $("#candles"), "candle");
  b.setAttribute("aria-label", "اطفي الشمعة");
  b.onclick = () => {
    if (b.classList.contains("off")) return;
    b.classList.add("off");
    if (--lit === 0) { $("#wish").textContent = CONFIG.wish; $("#wish").hidden = false; fireworks(3); }
  };
}

$("#maybe").onclick = e => {
  e.target.style.transform = `translate(${Math.random() * 120 - 60}px, ${Math.random() * 160 - 80}px)`;
};
$("#yes").onclick = () => { $("#answer").textContent = "وأنا كمان. بحبك ❤️"; fireworks(6); };

const song = new Audio("song.mp3");
song.loop = true;
song.volume = 0.6;

$("#envelope").addEventListener("click", () => song.play().catch(() => {}));

// الأغنية تقف لما صوت فيديو يفتح، وترجع لما يتقفل
document.addEventListener("volumechange", () => {
  const videoOn = [...document.querySelectorAll("video")].some(v => !v.muted);
  videoOn ? song.pause() : song.play().catch(() => {});
}, true);

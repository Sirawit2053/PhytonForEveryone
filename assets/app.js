{
const D = window.TBS;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const icon = (n, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;

const LINES = {
  "acc-th":   { code: "AC", c: "var(--l1)", nm: "บัญชีบัณฑิต", ic: "calc" },
  "bba-th":   { code: "BA", c: "var(--l2)", nm: "บริหารธุรกิจบัณฑิต", ic: "case" },
  "ibmp-acc": { code: "IA", c: "var(--l3)", nm: "ควบตรี-โท บัญชี (IBMP)", ic: "cap" },
  "ibmp-mgt": { code: "IM", c: "var(--l4)", nm: "ควบตรี-โท บริหาร (IBMP)", ic: "target" },
  "bba-intl": { code: "BI", c: "var(--l5)", nm: "BBA International", ic: "globe" },
  "bbm-intl": { code: "BM", c: "var(--l6)", nm: "BBM International", ic: "spark" }
};
const SHORT = {
  "acc-th": "การบัญชี", "fin-th": "การเงิน", "mkt-th": "การตลาด", "mgt-th": "องค์การ ประกอบการ HR",
  "ops-th": "ปฏิบัติการ (Operations)", "ib-th": "ธุรกิจระหว่างประเทศ โลจิสติกส์", "mis-th": "ระบบสารสนเทศ (MIS)",
  "re-th": "อสังหาริมทรัพย์", "ibmp-acc": "บัญชีบูรณาการ", "ibmp-mgt": "บริหารบูรณาการ",
  "bba-acc": "Accounting", "bba-fin": "Finance", "bba-mkt": "Marketing", "bbm-intl": "BBM (ไม่มีเอก)"
};
const TKN = { "ops-th": "ปฏิบัติการ", "mis-th": "ระบบสารสนเทศ", "ib-th": "ธุรกิจระหว่างประเทศ", "mgt-th": "บริหารองค์การ & HR" };
const CAMPUS = { rs: "รังสิต", tp: "ท่าพระจันทร์" };
const LANG = { th: "ภาษาไทย", en: "ภาษาอังกฤษ" };
const P = Object.fromEntries(D.programs.map(p => [p.id, p]));
const T = Object.fromEntries(D.tracks.map(t => [t.id, t]));
const DK = Object.keys(D.dims);
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const yrs = y => (y % 1 ? y.toFixed(1) : y) + " ปี";
const line = t => LINES[t.prog];
const words = s => esc(s).split(" ").map(w => `<span class="w">${w}</span>`).join(" ");
const vfy = t => t.verify || P[t.prog].verify;
const vb = v => v === "ok" ? '<span class="vb ok">ยืนยันจากแหล่งทางการ</span>' : '<span class="vb check">ต้องเช็กเพิ่ม</span>';

/* ---------- state ---------- */
const KEY = "tbs-major-match-v1";
let S = { ans: {}, vals: [], step: 0, cmp: [], f: "all" };
const FILTERS = [["all", "ทั้งหมด"], ["th", "ภาคไทย"], ["en", "อินเตอร์"], ["rs", "รังสิต"], ["tp", "ท่าพระจันทร์"]];
/* คำตอบที่รับได้ของแต่ละข้อ ใช้กรองข้อมูลเก่าหรือเสียใน localStorage ไม่ให้ทำคะแนนเพี้ยน */
const OK_ANS = Object.fromEntries([
  ...D.reality.map(q => [q.id, q.opts.map(o => o.v)]),
  ...D.interests.map(q => [q.id, D.scale.map((_, i) => i)]),
  ...D.scenarios.map(q => [q.id, q.opts.map((_, i) => i)]),
  ...D.skills.map(q => [q.id, D.skillScale.map((_, i) => i)])
]);
const load = d => {
  if (!d || typeof d !== "object" || Array.isArray(d)) return;
  const ans = {}, src = d.ans && typeof d.ans === "object" ? d.ans : {};
  for (const k in OK_ANS) if (OK_ANS[k].includes(src[k])) ans[k] = src[k];
  const list = (a, ok) => Array.isArray(a) ? [...new Set(a.filter(ok))].slice(0, 3) : [];
  S = {
    ans,
    vals: list(d.vals, v => D.values.some(x => x.id === v)),
    step: Number.isInteger(d.step) && d.step >= 0 && d.step < 5 ? d.step : 0,
    cmp: list(d.cmp, id => typeof id === "string" && has(T, id)),
    f: FILTERS.some(([v]) => v === d.f) || (typeof d.f === "string" && has(P, d.f)) ? d.f : "all"
  };
};
try { load(JSON.parse(localStorage.getItem(KEY) || "null")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const STEPS = [
  { id: "reality", nm: "ชีวิตจริง", title: "เริ่มจากชีวิตจริงก่อน", sub: "ภาษา งบ ระยะเวลา และศูนย์ที่เรียน มีผลกับการเลือกมากกว่าที่คิด ส่วนนี้ไม่ได้ตัดตัวเลือกไหนทิ้ง แค่ปรับน้ำหนักให้ตรงกับชีวิตจริงของคุณ", items: D.reality },
  { id: "interests", nm: "สิ่งที่ชอบ", title: "คุณชอบทำอะไร", sub: "ตอบตามความรู้สึก ไม่ต้องคิดว่าทำได้หรือไม่ได้ เพราะความชอบบอกได้ดีกว่าทักษะว่าเรียนไปแล้วคุณจะมีความสุขไหม", items: D.interests },
  { id: "scenarios", nm: "สถานการณ์", sn: "โจทย์", title: "ถ้าเจอแบบนี้ คุณจะทำอะไร", sub: "เลือกข้อที่ใกล้ตัวคุณที่สุด ไม่มีข้อไหนถูกหรือผิด", items: D.scenarios },
  { id: "skills", nm: "ทักษะ", title: "ตอนนี้คุณถนัดอะไร", sub: "ประเมินตามจริง ส่วนนี้มีน้ำหนักน้อยกว่าความชอบ เพราะทักษะฝึกเพิ่มกันได้", items: D.skills },
  { id: "values", nm: "คุณค่า", title: "อะไรสำคัญกับคุณที่สุด", sub: "เลือกได้ไม่เกิน 3 ข้อ คะแนนของสาขาที่ตอบโจทย์สิ่งที่คุณให้ค่าจะได้เพิ่ม", items: D.values }
];
const stepDone = st => st.id === "values" ? Math.min(S.vals.length, 3) : st.items.filter(q => S.ans[q.id] != null).length;
const stepTotal = st => st.id === "values" ? 3 : st.items.length;
const totalQ = STEPS.reduce((a, st) => a + stepTotal(st), 0);
const totalDone = () => STEPS.reduce((a, st) => a + stepDone(st), 0);

/* ---------- scoring ---------- */
function profile() {
  const raw = {}, mx = {};
  DK.forEach(k => { raw[k] = 0; mx[k] = 0; });
  let n = 0;
  D.interests.forEach(q => {
    const v = S.ans[q.id]; if (v == null) return; n++;
    for (const k in q.d) { raw[k] += v * q.d[k]; mx[k] += 4 * q.d[k]; }
  });
  D.scenarios.forEach(q => {
    const v = S.ans[q.id]; if (v == null || !q.opts[v]) return; n++;
    const best = {};
    q.opts.forEach(o => { for (const k in o.d) best[k] = Math.max(best[k] || 0, o.d[k]); });
    for (const k in best) mx[k] += best[k];
    for (const k in q.opts[v].d) raw[k] += q.opts[v].d[k];
  });
  D.skills.forEach(q => {
    const v = S.ans[q.id]; if (v == null) return; n++;
    for (const k in q.d) { raw[k] += v * q.d[k] * 0.6; mx[k] += 4 * q.d[k] * 0.6; }
  });
  const u = {};
  DK.forEach(k => { u[k] = mx[k] ? raw[k] / mx[k] : 0; });
  return { u, mx, n };
}

function scoreAll() {
  const pr = profile(), { u, mx } = pr, a = S.ans;
  const un = Math.sqrt(DK.reduce((s, k) => s + u[k] * u[k], 0));
  const mu = Math.max(...DK.map(k => u[k])) || 1;
  const list = D.tracks.map(t => {
    const p = P[t.prog];
    let dot = 0, sw = 0, wn = 0;
    for (const k in t.w) { dot += t.w[k] * u[k]; sw += t.w[k]; wn += t.w[k] ** 2; }
    const cos = un ? dot / (Math.sqrt(wn) * un) : 0;
    const base = 100 * (0.6 * cos + 0.4 * (dot / sw) / mu);
    const mods = [], m = (v, txt) => mods.push({ v, txt });
    if (p.lang === "en") {
      if (a.lang === "th") m(-30, "คุณอยากเรียนภาษาไทย แต่หลักสูตรนี้สอนเป็นภาษาอังกฤษทั้งหมด");
      else if (a.lang === "mid") m(-8, "ต้องเตรียมภาษาอังกฤษเพิ่มก่อนเข้าเรียน");
      else if (a.lang === "en") m(3, "คุณพร้อมเรียนเป็นภาษาอังกฤษ");
      if (a.k2 != null && a.k2 <= 1) m(-6, "ทักษะภาษาอังกฤษที่ประเมินไว้ยังต่ำสำหรับหลักสูตรอินเตอร์");
    }
    if (p.feeLevel === "high") {
      if (a.budget === "low") m(-30, "เกินงบที่ตั้งไว้ ค่าเรียนรวมราวล้านบาท");
      else if (a.budget === "mid") m(-6, "ค่าเรียนราวล้านบาท ต้องคิดเรื่องความคุ้มหรือหาทุน");
    }
    if (a.years === "fast") {
      if (p.years < 4) m(6, "จบใน 3.5 ปี ตรงกับที่อยากจบเร็ว");
      if (p.years > 4) m(-12, "ต้องเรียน 5 ปี นานกว่าที่อยากได้");
    }
    if (a.years === "four" && p.years > 4) m(-7, "ต้องเรียน 5 ปี มากกว่า 4 ปีที่ตั้งใจ");
    if (a.years === "master" && p.master) m(10, "ได้ปริญญาโทในหลักสูตรเดียว");
    if (a.campus && a.campus !== "any" && p.campus !== a.campus) m(-5, "เรียนที่" + CAMPUS[p.campus] + " ไม่ใช่ศูนย์ที่อยากได้");
    if (a.sure === "no") {
      if (t.gen) m(7, "ไม่ต้องล็อกเอกตั้งแต่แรก");
      else if (t.later) m(4, "ได้เรียนพื้นฐานก่อน แล้วค่อยเลือกเอก");
      else if (t.spec) m(-4, "ต้องเลือกสายนี้ตั้งแต่ตอนสมัคร");
    }
    if (a.sure === "some" && t.later) m(2, "ยังมีเวลาเลือกเอกหลังเข้าเรียน");
    if (a.sure === "sure") {
      if (t.spec) m(3, "ได้ลงลึกสายที่ชัดตั้งแต่ปีแรก");
      if (t.gen) m(-3, "หลักสูตรกว้าง อาจไม่ลึกพอสำหรับคนที่รู้ทางแล้ว");
    }
    D.values.forEach(v => { if (S.vals.includes(v.id) && v.tracks.includes(t.id)) m(4, "ตรงกับสิ่งที่คุณให้ค่า: " + v.t); });
    const score = Math.max(1, Math.min(99, Math.round(base + mods.reduce((s, x) => s + x.v, 0))));
    const match = Object.keys(t.w).filter(k => t.w[k] >= 1 && u[k] > 0.35).sort((x, y) => t.w[y] * u[y] - t.w[x] * u[x]).slice(0, 3);
    const gaps = Object.keys(t.w).filter(k => t.w[k] >= 2 && mx[k] > 0 && u[k] < 0.4);
    return { t, p, score, mods, match, gaps };
  }).sort((x, y) => y.score - x.score);
  return { pr, list };
}

/* ---------- shared bits ---------- */
const pct = v => Math.round(v * 100);
let toastT;
function toast(msg) {
  let el = $("#toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 2200);
}
const resultReady = () => profile().n >= 10;
const fitMap = () => resultReady() ? Object.fromEntries(scoreAll().list.map(x => [x.t.id, x.score])) : null;
const sh = (kick, title, sub, extra = "", h = "h2") => `<div class="sh"><div><small>${kick}</small><${h}>${title}</${h}>${sub ? `<p>${sub}</p>` : ""}</div>${extra}</div>`;

function confetti() {
  if (reduce) return;
  const cv = document.createElement("canvas"); cv.className = "confetti"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);
  const ctx = cv.getContext("2d"), dpr = Math.min(2, devicePixelRatio || 1);
  const W = innerWidth, H = innerHeight; cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
  const cols = ["#ff6b4a", "#ffd23f", "#6b95ff", "#ff85bb", "#41d98a", "#ab8dff", "#33d6c2", "#ffa24a"];
  const ps = Array.from({ length: 140 }, (_, i) => ({
    x: W / 2 + (Math.random() - .5) * 120, y: H * .32, vx: (Math.random() - .5) * 15, vy: -Math.random() * 15 - 5,
    s: 7 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - .5) * .35, c: cols[i % cols.length], sh: i % 3
  }));
  let t0 = null;
  const tick = ts => {
    if (!t0) t0 = ts;
    const el = ts - t0;
    ctx.clearRect(0, 0, W, H);
    ps.forEach(p => {
      p.vy += .42; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.strokeStyle = "#2a1d16"; ctx.lineWidth = 1.5;
      ctx.globalAlpha = Math.max(0, 1 - el / 2600);
      ctx.beginPath();
      if (p.sh === 0) ctx.rect(-p.s / 2, -p.s / 3, p.s, p.s / 1.5); else if (p.sh === 1) ctx.arc(0, 0, p.s / 2.4, 0, 7); else { ctx.moveTo(0, -p.s / 2); ctx.lineTo(p.s / 2, p.s / 2); ctx.lineTo(-p.s / 2, p.s / 2); ctx.closePath(); }
      ctx.fill(); ctx.stroke(); ctx.restore();
    });
    if (el < 2600 && cv.isConnected) requestAnimationFrame(tick); else cv.remove();
  };
  requestAnimationFrame(tick);
}

/* ---------- views ---------- */
function ticket(x, sample) {
  return `<div class="tk" style="--c:${line(x.t).c}"><div class="tk-stub">${line(x.t).code}</div>
    <div class="tk-body"><small>${sample ? "ตัวอย่างปลายทาง" : "ปลายทางของคุณ"}</small><strong>${esc(TKN[x.t.id] || SHORT[x.t.id])}</strong><span>${esc(line(x.t).nm)}<i class="tk-c"> · ${CAMPUS[x.p.campus]}</i></span></div>
    <div class="tk-fit">${x.score}%</div></div>`;
}
function metro(fit, top) {
  return `<div class="paper mapc">${D.programs.map(p => {
    const L = LINES[p.id], ts = D.tracks.filter(t => t.prog === p.id), solo = ts.length === 1;
    return `<div class="mrow" style="--c:${L.c}">
      <div class="mhead"><span class="badge">${L.code}</span><div>
        <div class="mname">${esc(L.nm)}${p.isNew ? '<span class="new">ใหม่</span>' : ""}</div>
        <div class="mmeta">${LANG[p.lang]} · ${CAMPUS[p.campus]} · ${yrs(p.years)}</div></div></div>
      <div class="stops${solo ? " solo" : ""}" style="--n:${ts.length}">${ts.map(t => `<button type="button" class="stop${t.id === top ? " you" : ""}" data-open="${t.id}">
        <span class="dot"></span><span class="lab">${words(SHORT[t.id])}${solo ? `<small>${esc(t.tag)}</small>` : ""}</span>
        ${fit ? `<span class="fit">${t.id === top ? '<b class="tagyou">คุณอยู่ที่นี่</b><br>' : ""}${fit[t.id]}%</span>` : ""}</button>`).join("")}</div>
    </div>`;
  }).join("")}</div>`;
}

function home() {
  const done = totalDone(), ready = resultReady();
  const res = ready ? scoreAll().list : null;
  const fit = res ? Object.fromEntries(res.map(x => [x.t.id, x.score])) : null;
  const top = res ? res[0].t.id : null;
  const fan = res ? res.slice(0, 3) : [
    { t: T["bbm-intl"], p: P["bbm-intl"], score: 71 }, { t: T["mkt-th"], p: P["bba-th"], score: 78 }, { t: T["fin-th"], p: P["bba-th"], score: 86 }];
  const fanOrder = res ? [fan[2], fan[1], fan[0]] : fan;
  const cta = ready ? `<a class="btn on-c pri" href="#result">${icon("ticket")}ดูผลของฉัน</a><a class="btn on-c" href="#quiz">${icon("edit")}แก้คำตอบ</a>`
    : done ? `<a class="btn on-c pri" href="#quiz">${icon("arrow")}ทำต่อ (${done}/${totalQ})</a><a class="btn on-c" href="#explore">ดูทุกสาขาก่อน</a>`
    : `<a class="btn on-c pri" href="#quiz">${icon("arrow")}เริ่มสำรวจตัวเอง</a><a class="btn on-c" href="#explore">ดูทุกสาขาก่อน</a>`;
  const tape = D.tracks.map(t => `<span>${esc(SHORT[t.id])}</span><i>✦</i>`).join("");
  const stats = [
    ["6", "หลักสูตรปริญญาตรี ภาคไทยและอินเตอร์", "case", "var(--blue)"],
    ["14", "ทางเลือก ทั้งสาขาและเอกให้สำรวจ", "layers", "var(--pink)"],
    [done ? `${done}<small>/${totalQ}</small>` : "8'", done ? "ข้อที่คุณตอบไปแล้ว" : "นาทีโดยประมาณ ตอบ 40 ข้อ", "clock", "var(--yel)"],
    ["10", "มิติที่ใช้วัดว่าคุณเข้ากับสาขาไหน", "target", "var(--green)"]
  ];
  return `<section class="band" style="padding-bottom:0"><div class="wrap">
    <div class="hero">
      <div>
        <span class="stk cream">แบบสำรวจสาขา ป.ตรี · คณะพาณิชยศาสตร์และการบัญชี มธ.</span>
        <h1>หาทางที่ใช่<br>ใน <span class="bagel">TBS</span></h1>
        <p>6 หลักสูตร 14 ทางเลือก ตอบ 40 ข้อราว 8 นาที แล้วรู้เลยว่าทางไหนเข้ากับคุณ เพราะอะไร และควรลองทำอะไรก่อนเลือกจริง</p>
        <div class="row">${cta}</div>
      </div>
      <figure class="hart" aria-hidden="true" style="margin:0">${fanOrder.map(x => ticket(x, !res)).join("")}
        <figcaption>${res ? "3 อันดับแรกของคุณ" : "ตัวอย่างตั๋วที่คุณจะได้"}</figcaption></figure>
    </div>
  </div></section>
  <div class="tapebox" aria-hidden="true"><div class="tape"><div class="tape-in">${tape}${tape}</div></div></div>
  <section class="band" style="padding-top:8px"><div class="wrap">
    <div class="stats">${stats.map(([n, l, ic, c]) => `<div class="stat"><span class="tile" style="--c:${c}">${icon(ic)}</span><b>${n}</b><span class="sl">${l}</span></div>`).join("")}</div>
  </div></section>
  <section class="band"><div class="wrap">
    ${sh("ภาพรวมทั้งคณะ", "แผนที่สาย TBS", "หลักสูตรคือสายรถไฟ สาขาคือสถานี แตะสถานีไหนก็ได้เพื่อดูว่าเรียนอะไร เหมาะกับใคร และความจริงที่ควรรู้", ready ? '<span class="stk">สถานีสีเหลือง = เข้ากับคุณที่สุด</span>' : "")}
    ${metro(fit, top)}
  </div></section>
  <section class="band"><div class="wrap">
    ${sh("เลือกดูตามหลักสูตร", "6 หลักสูตร ป.ตรี", "ค่าเรียน ระยะเวลา ศูนย์ที่เรียน และทางเลือกในแต่ละหลักสูตร", `<a class="btn sm" href="#explore">ดูทั้งหมด${icon("arrow")}</a>`)}
    <div class="pgrid">${D.programs.map(p => {
      const L = LINES[p.id], ts = D.tracks.filter(t => t.prog === p.id);
      return `<article class="pc" style="--c:${L.c}">
        <header class="pc-h"><span class="tile">${icon(L.ic)}</span><div><h3>${esc(L.nm)}</h3><p>${LANG[p.lang]} · ${CAMPUS[p.campus]} · ${yrs(p.years)}</p></div><span class="code">${L.code}</span></header>
        <div class="pc-b"><div class="tchips">${ts.map(t => `<span class="tchip">${esc(SHORT[t.id])}</span>`).join("")}</div>
          <p class="pc-fee">ค่าเรียน <b>${esc(p.feeTerm)}</b><span>รวม ${esc(p.feeTotal)}</span></p></div>
        <footer class="pc-f">${vb(p.verify)}<button type="button" class="lnk" data-prog="${p.id}">ดูรายละเอียด${icon("arrow")}</button></footer>
      </article>`;
    }).join("")}</div>
  </div></section>
  <section class="band"><div class="wrap">
    ${sh("ไม่ใช่ควิซทายนิสัย", "ผลลัพธ์มาจาก 4 ชั้นข้อมูล", "และบอกเหตุผลทุกข้อ ทั้งจุดที่เข้ากับคุณและจุดที่ไม่เข้า")}
    <div class="how">
      <div class="hw"><span class="tile" style="--c:var(--coral)">${icon("flag")}</span><b>ข้อจำกัดชีวิตจริง</b><span>ภาษา งบ ระยะเวลา และศูนย์ที่เรียน ปรับคะแนนแบบโปร่งใส</span></div>
      <div class="hw"><span class="tile" style="--c:var(--yel)">${icon("heart")}</span><b>ความชอบและสถานการณ์</b><span>26 ข้อ วัด 10 มิติที่แต่ละสาขาต้องใช้จริง</span></div>
      <div class="hw"><span class="tile" style="--c:var(--blue)">${icon("target")}</span><b>ทักษะและคุณค่า</b><span>สิ่งที่ถนัดตอนนี้ และสิ่งที่อยากได้จากชีวิตการทำงาน</span></div>
      <div class="hw"><span class="tile" style="--c:var(--green)">${icon("ticket")}</span><b>ตั๋วของคุณ</b><span>อันดับครบ 14 ทาง พร้อมภารกิจทดลอง 7 วันก่อนตัดสินใจ</span></div>
    </div>
    <div class="row" style="margin-top:40px;justify-content:center"><a class="btn yel" href="#quiz">${icon("arrow")}${done ? "ทำต่อจากเดิม" : "เริ่มสำรวจเลย"}</a></div>
  </div></section>`;
}

/* quiz */
const press = (cls, q, v, html) => `<button type="button" class="${cls}" data-q="${q}" data-v="${v}" aria-pressed="${S.ans[q] != null && String(S.ans[q]) === String(v)}">${html}</button>`;
function stepper() {
  return `<div class="steps" id="stepper">${STEPS.map((st, i) => {
    const d = stepDone(st), t = stepTotal(st);
    return `<button type="button" class="step${i === S.step ? " on" : ""}" data-step="${i}" aria-current="${i === S.step ? "step" : "false"}">
      <span class="nm"${st.sn ? ` data-s="${esc(st.sn)}"` : ""}><span>${esc(st.nm)}</span></span><span class="ct">${d}/${t}</span><span class="bar"><i style="width:${Math.round(d / t * 100)}%"></i></span></button>`;
  }).join("")}</div>`;
}
function quizBody(st) {
  if (st.id === "reality") return st.items.map(q => `<div class="qblock"><p class="qtext">${esc(q.q)}</p>
    <div class="opts" role="group" aria-label="${esc(q.q)}">${q.opts.map(o => press("opt", q.id, o.v, `<span>${esc(o.t)}</span>`)).join("")}</div></div>`).join("");
  if (st.id === "interests" || st.id === "skills") {
    const sc = st.id === "skills" ? D.skillScale : D.scale;
    return st.items.map(q => `<div class="irow"><p class="qtext">${esc(q.q)}</p>
      <div class="scale" role="group" aria-label="${esc(q.q)}">${sc.map((l, i) => press("sc", q.id, i, esc(l))).join("")}</div></div>`).join("");
  }
  if (st.id === "scenarios") return st.items.map(q => `<div class="qblock"><p class="qtext">${esc(q.q)}</p>
    <div class="opts two" role="group" aria-label="${esc(q.q)}">${q.opts.map((o, i) => press("opt", q.id, i, `<span class="k">${"ABCD"[i]}</span><span>${esc(o.t)}</span>`)).join("")}</div></div>`).join("");
  return `<div class="qblock"><span class="stk flat vcount" id="vcount">เลือกแล้ว ${S.vals.length}/3</span><div class="opts">${st.items.map(v =>
    `<button type="button" class="opt vchip" data-val="${v.id}" aria-pressed="${S.vals.includes(v.id)}"><span class="k"></span><span>${esc(v.t)}</span></button>`).join("")}</div></div>`;
}
function quizMain() {
  const st = STEPS[S.step], last = S.step === STEPS.length - 1;
  return `${stepper()}
    <div class="qhead"><span class="stk">ส่วนที่ ${S.step + 1} จาก ${STEPS.length}</span><h1>${esc(st.title)}</h1><p>${esc(st.sub)}</p></div>
    <div class="paper qcard">${quizBody(st)}</div>
    <div class="qnav">
      <button type="button" class="btn" data-nav="-1"${S.step === 0 ? " disabled" : ""}>ย้อนกลับ</button>
      ${last ? `<a class="btn yel" href="#result">${icon("ticket")}ดูผลลัพธ์</a>` : `<button type="button" class="btn pri" data-nav="1">ถัดไป${icon("arrow")}</button>`}
    </div>
    <div class="qfoot"><span id="qcount">ตอบแล้ว ${totalDone()} จาก ${totalQ} ข้อ</span><span>ข้ามข้อได้ แต่ยิ่งตอบครบ ผลยิ่งแม่น</span>
      <button type="button" class="lnk" data-reset>ล้างคำตอบทั้งหมด</button></div>`;
}
function quiz() {
  return `<section class="band"><div class="wrap quiz">
    <div id="qmain">${quizMain()}</div>
    <aside class="paper board" aria-live="polite">
      <div class="bh"><h2>อันดับสดของคุณ</h2><span class="live">LIVE</span></div><p id="bhint"></p>
      <div class="blist idle" id="blist">${D.tracks.map(t => `<div class="brow" data-k="${t.id}" style="--c:${line(t).c}">
        <span class="bdot"></span><span class="bnm">${esc(SHORT[t.id])}<small>${esc(line(t).nm)}</small></span>
        <b class="bpct">–</b><span class="bbar"><i></i></span></div>`).join("")}</div>
      <a class="btn sm" href="#result">${icon("ticket")}ดูผลแบบละเอียด</a>
    </aside></div></section>
    <a class="mbar" id="mbar" href="#result"></a>`;
}
function updateLive() {
  const list = $("#blist"); if (!list) return;
  const n = profile().n, hint = $("#bhint"), mbar = $("#mbar");
  if (n < 5) {
    const msg = `ตอบอีก ${5 - n} ข้อในส่วนความชอบ สถานการณ์ หรือทักษะ แล้วอันดับจะเริ่มขยับ`;
    hint.textContent = msg; list.classList.add("idle");
    if (mbar) mbar.innerHTML = `<span class="bdot" style="--c:var(--soft)"></span><span><small>อันดับสด</small><b>ตอบอีก ${5 - n} ข้อเพื่อเริ่มเห็นผล</b></span>`;
    return;
  }
  const r = scoreAll().list;
  hint.textContent = n < 10 ? "เริ่มเห็นแนวโน้มแล้ว ยิ่งตอบมาก อันดับยิ่งนิ่ง" : "อัปเดตทุกครั้งที่คุณตอบ";
  list.classList.remove("idle");
  const first = new Map($$(".brow", list).map(el => [el.dataset.k, el.offsetParent ? el.getBoundingClientRect().top : null]));
  r.forEach((x, i) => {
    const el = list.querySelector(`[data-k="${x.t.id}"]`);
    el.querySelector(".bpct").textContent = x.score + "%";
    el.querySelector(".bbar i").style.width = x.score + "%";
    el.classList.toggle("lead", i === 0);
    list.appendChild(el);
  });
  if (!reduce) $$(".brow", list).forEach(el => {
    const f = first.get(el.dataset.k);
    if (f == null || !el.offsetParent) return;
    const d = f - el.getBoundingClientRect().top;
    if (!d) return;
    el.style.transition = "none"; el.style.transform = `translateY(${d}px)`;
    void el.offsetWidth;
    el.style.transition = ""; el.style.transform = "";
  });
  if (mbar) {
    const x = r[0];
    mbar.innerHTML = `<span class="bdot" style="--c:var(--yel)"></span>
      <span><small>ใกล้ที่สุดตอนนี้ · ${esc(line(x.t).nm)}</small><b>${esc(SHORT[x.t.id])}</b></span><b class="bpct">${x.score}%</b>`;
  }
}
function refreshQuizMeta() {
  const sp = $("#stepper"); if (sp) sp.outerHTML = stepper();
  const qc = $("#qcount"); if (qc) qc.textContent = `ตอบแล้ว ${totalDone()} จาก ${totalQ} ข้อ`;
  const vc = $("#vcount"); if (vc) vc.textContent = `เลือกแล้ว ${S.vals.length}/3`;
}

/* result */
function card(x, i, u) {
  const L = line(x.t);
  return `<article class="rc" style="--c:${L.c}">
    <header class="rc-h"><span class="rk">${i + 1}</span><div><h3>${esc(x.t.name)}</h3><p>${esc(L.nm)}</p></div><b class="cfit">${x.score}%</b></header>
    <div class="rc-b"><p>${esc(x.t.tag)}</p>
    ${x.match.length ? `<h4>ทำไมถึงเข้ากับคุณ</h4><ul class="pl">${x.match.map(k => `<li>คุณได้คะแนนด้าน${esc(D.dims[k].th)}สูง (${pct(u[k])})</li>`).join("")}</ul>` : ""}
    ${x.gaps.length ? `<h4>สิ่งที่ต้องพิสูจน์ตัวเอง</h4><ul class="mi">${x.gaps.map(k => `<li>สาขานี้ใช้${esc(D.dims[k].th)}เยอะ แต่คะแนนคุณยังต่ำ (${pct(u[k])})</li>`).join("")}</ul>` : ""}
    ${x.mods.length ? `<h4>ปัจจัยที่ปรับคะแนน</h4><ul class="mods">${x.mods.map(m => `<li class="${m.v > 0 ? "up" : "down"}"><b>${m.v > 0 ? "+" : "−"}${Math.abs(m.v)}</b>${esc(m.txt)}</li>`).join("")}</ul>` : ""}
    <h4>ความจริงที่ควรรู้</h4><p class="small">${esc(x.t.truth)}</p>
    <div class="try"><h4>ภารกิจทดลอง 7 วัน</h4><p>${esc(x.t.tryIt)}</p></div>
    <div class="cact"><button type="button" class="btn sm" data-open="${x.t.id}">ดูรายละเอียดเต็ม${icon("arrow")}</button></div></div>
  </article>`;
}
let lastCelebrated = null;
function result() {
  const { pr, list } = scoreAll();
  if (pr.n < 10) return `<section class="band"><div class="wrap"><div class="paper" style="padding:clamp(24px,4vw,48px)">
    <span class="stk">ยังไม่มีผลลัพธ์</span>
    <h1 style="margin-top:14px">ตอบอีกนิดก่อนนะ</h1>
    <p class="muted" style="margin-top:8px;max-width:60ch">ต้องตอบส่วนความชอบ สถานการณ์ หรือทักษะอย่างน้อย 10 ข้อ ตอนนี้ตอบไปแล้ว ${pr.n} ข้อ</p>
    <div class="row" style="margin-top:22px"><a class="btn pri" href="#quiz">${icon("arrow")}${pr.n ? "ทำต่อ" : "เริ่มสำรวจ"}</a><a class="btn" href="#explore">ดูทุกสาขาก่อน</a></div>
  </div></div></section>`;
  const u = pr.u, top = list[0], L = line(top.t), p = top.p;
  const dimsSorted = DK.slice().sort((a, b) => u[b] - u[a]);
  const close = list[0].score - list[1].score < 5;
  const partial = totalDone() < totalQ;
  return `<section class="band"><div class="wrap">
    <div class="ticket" style="--c:${L.c}">
      <div class="stub"><b>${L.code}</b><span>${esc(L.nm)}</span></div>
      <div class="tmain"><span class="stk">ปลายทางที่เข้ากับคุณที่สุด</span>
        <h1>${esc(top.t.name)}</h1><p>${esc(top.t.tag)}</p>
        <div class="tmeta"><span>${LANG[p.lang]}</span><span>${CAMPUS[p.campus]}</span><span>${yrs(p.years)}</span>${p.isNew ? "<span>หลักสูตรใหม่</span>" : ""}</div></div>
      <div class="tfit"><div class="big">${top.score}<small>%</small></div><p>ความเข้ากัน</p></div>
    </div>
    ${close ? `<p class="note">อันดับ 1 กับ 2 ห่างกันไม่ถึง 5% ถือว่าสูสีมาก ให้ดูเหตุผลและลองทำภารกิจทดลองของทั้งสองทางก่อนตัดสินใจ</p>` : ""}
    ${partial ? `<p class="note">คุณตอบไป ${totalDone()} จาก ${totalQ} ข้อ ถ้า<a href="#quiz">ตอบให้ครบ</a> ผลจะแม่นขึ้น</p>` : ""}
    <div class="row" style="margin-top:22px">
      <button type="button" class="btn pri" data-copy>${icon("copy")}คัดลอกสรุปผล</button>
      <button type="button" class="btn" data-cmptop>${icon("cols")}เทียบ 3 อันดับแรก</button>
      <a class="btn" href="#quiz">${icon("edit")}แก้คำตอบ</a>
    </div>

    <div class="sec">${sh("Top 3", "3 ทางที่เข้ากับคุณที่สุด", "แต่ละใบบอกทั้งเหตุผลที่เข้ากัน จุดที่ต้องพิสูจน์ และสิ่งที่ปรับคะแนนขึ้นหรือลง")}
      <div class="cards">${list.slice(0, 3).map((x, i) => card(x, i, u)).join("")}</div></div>

    <div class="sec">${sh("ตัวตนของคุณ", "โปรไฟล์ 10 มิติ", `จุดเด่นที่สุดคือด้าน${esc(D.dims[dimsSorted[0]].th)} ${esc(D.dims[dimsSorted[1]].th)} และ${esc(D.dims[dimsSorted[2]].th)} (ค่า 0–100 เทียบกับคะแนนเต็มของข้อที่คุณตอบ)`)}
      <div class="paper prof">${dimsSorted.map((k, i) => `<div class="prow${i < 3 ? " hi" : ""}"><span>${esc(D.dims[k].th)}</span><span class="pbar"><i style="--w:${pct(u[k])}%"></i></span><b>${pct(u[k])}</b></div>`).join("")}</div></div>

    <div class="sec">${sh("ครบทุกทาง", "อันดับทั้ง 14 ทาง", "แตะแต่ละแถวเพื่อดูรายละเอียดของสาขา")}
      <div class="paper rank">${list.map((x, i) => `<button type="button" class="rrow" data-open="${x.t.id}" style="--c:${line(x.t).c}">
        <span class="ri">${i + 1}</span><span class="rn"><span class="sdot" style="margin:0"></span><span><b>${esc(SHORT[x.t.id])}</b><small>${esc(line(x.t).nm)}</small></span></span>
        <span class="rbar"><i style="--w:${x.score}%"></i></span><b>${x.score}%</b></button>`).join("")}</div></div>

    <div class="sec">${sh("ก่อนตัดสินใจ", "อ่านผลให้ถูก", "")}
      <div class="how">
        <div class="hw"><span class="tile" style="--c:var(--yel)">${icon("info")}</span><b>เป็นจุดเริ่มต้น</b><span>ไม่ใช่คำตัดสิน คะแนนที่ห่างกันไม่ถึง 5% ให้ถือว่าพอๆ กัน</span></div>
        <div class="hw"><span class="tile" style="--c:var(--green)">${icon("flag")}</span><b>ลงมือลองจริง</b><span>ทำภารกิจทดลอง 7 วันของ 2–3 อันดับแรก ความรู้สึกตอนทำจริงบอกได้มากกว่า</span></div>
        <div class="hw"><span class="tile" style="--c:var(--pink)">${icon("heart")}</span><b>คุยกับรุ่นพี่</b><span>ถามคนที่เรียนสาขานั้นอยู่จริง ว่าชีวิตประจำวันเป็นยังไง</span></div>
        <div class="hw"><span class="tile" style="--c:var(--blue)">${icon("map")}</span><b>เช็กข้อมูลล่าสุด</b><span>ดูหลักสูตรและค่าเรียนล่าสุดจากเว็บของคณะ วิธีคิดคะแนนดูได้ที่หน้า <a href="#about">ที่มา</a></span></div>
      </div></div>
  </div></section>`;
}

/* explore */
function explore() {
  const extra = P[S.f] ? [[S.f, LINES[S.f].nm]] : [];
  return `<section class="band"><div class="wrap">
    ${sh("สำรวจทุกสาขา", "6 หลักสูตร 14 ทางเลือก", "สิ่งที่เรียน คนที่เหมาะและไม่เหมาะ อาชีพ และความจริงที่ไม่ค่อยมีใครพูดถึง", "", "h1")}
    <div class="filters">${[...FILTERS, ...extra].map(([v, l]) => `<button type="button" class="chip" data-f="${v}" aria-pressed="${S.f === v}">${esc(l)}</button>`).join("")}
      <input class="search" id="q" type="search" placeholder="ค้นหา เช่น Data, CPA, ลงทุน" aria-label="ค้นหาสาขา"></div>
    <div id="exlist">${exList("")}</div>
  </div></section>`;
}
function exList(q) {
  const fit = fitMap(), top = fit ? scoreAll().list[0].t.id : null;
  const ql = q.trim().toLowerCase();
  const progs = D.programs.filter(p => S.f === "all" || p.lang === S.f || p.campus === S.f || p.id === S.f);
  const html = progs.map(p => {
    const L = LINES[p.id];
    const ts = D.tracks.filter(t => t.prog === p.id && (!ql || [t.name, t.en, t.tag, ...t.careers, ...t.study, ...t.fit].join(" ").toLowerCase().includes(ql)));
    if (!ts.length) return "";
    return `<section class="prog" style="--c:${L.c}">
      <header class="ph"><span class="badge">${L.code}</span><div><h2>${esc(p.name)}${p.isNew ? '<span class="new">ใหม่</span>' : ""}</h2><p>${esc(p.en)}</p></div>${vb(p.verify)}</header>
      <dl class="facts"><div><dt>ภาษา · ศูนย์</dt><dd>${LANG[p.lang]} · ${CAMPUS[p.campus]}</dd></div><div><dt>ระยะเวลา</dt><dd>${yrs(p.years)}${p.credits ? ` · ${p.credits} หน่วยกิต` : ""}</dd></div>
        <div class="fee"><dt>ค่าเรียนต่อเทอม</dt><dd>${esc(p.feeTerm)}</dd></div><div class="fee"><dt>รวมทั้งหลักสูตร</dt><dd>${esc(p.feeTotal)}</dd></div></dl>
      <p class="pnote">${esc(p.note)}</p>
      <details class="feed"><summary>${icon("info")}รายละเอียดค่าเรียนและที่มา <span>${esc(p.seats)} · ใช้กับ${esc(p.feeFor)}</span></summary>
        <p>${esc(p.fee)}</p><ul>${p.src.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("")}</ul></details>
      <div class="tgrid">${ts.map(t => `<article class="tcard">
        <div class="tc-top"><span class="sdot"></span><h3>${esc(t.name)}</h3>${fit ? `<b class="pill${t.id === top ? " y" : ""}">${fit[t.id]}%</b>` : ""}</div>
        <p>${esc(t.tag)}</p>
        <div class="chips">${t.careers.slice(0, 3).map(c => `<span>${esc(c)}</span>`).join("")}</div>
        <div class="tc-act"><button type="button" class="lnk" data-open="${t.id}">รายละเอียด${icon("arrow")}</button>
          <button type="button" class="tog" data-cmp="${t.id}" aria-pressed="${S.cmp.includes(t.id)}">${S.cmp.includes(t.id) ? "อยู่ในรายการเทียบ" : "+ เปรียบเทียบ"}</button></div>
      </article>`).join("")}</div></section>`;
  }).join("");
  return html || `<p class="empty">ไม่พบสาขาที่ตรงกับ “${esc(q)}” ลองคำอื่นหรือเปลี่ยนตัวกรอง</p>`;
}

/* compare */
function compare() {
  /* ยังไม่ได้เลือกเอง: แสดงตัวอย่าง 3 ทาง แต่ไม่บันทึกลงรายการเทียบ จนกว่าผู้ใช้จะเปลี่ยนตัวเลือกเอง */
  const ids = S.cmp.length ? S.cmp : resultReady() ? scoreAll().list.slice(0, 3).map(x => x.t.id) : ["acc-th", "fin-th", "bbm-intl"];
  const opt = sel => `<option value="">ไม่เลือก</option>${D.programs.map(p => `<optgroup label="${esc(LINES[p.id].nm)}">${D.tracks.filter(t => t.prog === p.id).map(t =>
    `<option value="${t.id}"${t.id === sel ? " selected" : ""}>${esc(SHORT[t.id])}</option>`).join("")}</optgroup>`).join("")}`;
  return `<section class="band"><div class="wrap">
    ${sh("เคียงกันชัดๆ", "เปรียบเทียบได้ 3 ทาง", "ทุกเรื่องอยู่ในแถวเดียวกัน ตั้งแต่ค่าเรียน ไปจนถึงความจริงที่ควรรู้", "", "h1")}
    <div class="pickers">${[0, 1, 2].map(i => `<div><label for="c${i}">ทางเลือกที่ ${i + 1}</label><select id="c${i}" data-pick="${i}">${opt(ids[i])}</select></div>`).join("")}</div>
    <div class="paper ctable" id="ctable">${cTable(ids)}</div>
  </div></section>`;
}
function cTable(list = S.cmp) {
  const ids = list.filter(id => T[id]);
  if (!ids.length) return `<p class="empty">เลือกอย่างน้อย 1 ทางเพื่อเริ่มเปรียบเทียบ</p>`;
  const fit = fitMap();
  const ul = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const when = t => t.later ? "เลือกเอกหลังเข้าเรียน ตามเกณฑ์ของคณะ" : t.gen ? "ไม่มีเอก เรียนกว้างทั้งหลักสูตร" : t.prog === "bba-intl" ? "เลือกเอกภายใน BBA ได้แบบเอกเดียว เอก+โท หรือเอกคู่" : "ล็อกสายตั้งแต่ตอนสมัคร";
  const dims = t => `<div class="dims">${Object.keys(t.w).sort((a, b) => t.w[b] - t.w[a]).slice(0, 4).map(k =>
    `<div><span>${esc(D.dims[k].th)}</span><span class="m"><i style="width:${t.w[k] / 3 * 100}%"></i></span></div>`).join("")}</div>`;
  const rows = [
    ["หลักสูตร", t => esc(P[t.prog].name)],
    ["ภาษา / ศูนย์ / ระยะเวลา", t => `${LANG[P[t.prog].lang]} · ${CAMPUS[P[t.prog].campus]} · ${yrs(P[t.prog].years)}`],
    ["ค่าเรียน", t => `<b>${esc(P[t.prog].feeTerm)}</b><br><span class="muted small">รวม ${esc(P[t.prog].feeTotal)} · ใช้กับ${esc(P[t.prog].feeFor)}</span>`],
    ["รับต่อปี", t => esc(P[t.prog].seats)],
    ["เลือกสายเมื่อไหร่", t => esc(when(t))],
    ["ความเข้ากันกับคุณ", t => fit ? `<span class="big2">${fit[t.id]}%</span>` : '<a href="#quiz">ทำแบบสำรวจก่อน</a>'],
    ["มิติที่สาขานี้ใช้มาก", dims],
    ["เรียนอะไร", t => ul(t.study)],
    ["เหมาะกับ", t => ul(t.fit)],
    ["อาจไม่เหมาะกับ", t => ul(t.notFit)],
    ["อาชีพ", t => `<div class="chips">${t.careers.map(c => `<span>${esc(c)}</span>`).join("")}</div>`],
    ["ความจริงที่ควรรู้", t => esc(t.truth)],
    ["ภารกิจทดลอง", t => esc(t.tryIt)],
    ["สถานะข้อมูล", t => vb(vfy(t))]
  ];
  const ts = ids.map(id => T[id]);
  return `<table>
    <thead><tr><td class="crit"></td>${ts.map(t => `<th scope="col" style="--c:${line(t).c}"><span class="th"><span class="badge sm">${line(t).code}</span>${esc(SHORT[t.id])}</span></th>`).join("")}</tr></thead>
    <tbody>${rows.map(([h, f]) => `<tr><th class="crit" scope="row">${h}</th>${ts.map(t => `<td style="--c:${line(t).c}" data-l="${esc(SHORT[t.id])}">${f(t)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table>`;
}

/* about */
function about() {
  return `<section class="band"><div class="wrap">
    ${sh("โปร่งใสทุกตัวเลข", "ข้อมูลและที่มา", "เว็บนี้ทำขึ้นเพื่อช่วยคนที่สนใจคณะพาณิชยศาสตร์และการบัญชี มธ. ได้สำรวจตัวเองก่อนเลือก ไม่ใช่เว็บทางการของคณะหรือมหาวิทยาลัย", "", "h1")}
    <div class="paper prose">
    <h2>สถานะของข้อมูล</h2>
    <p>${vb("ok")} หมายถึงยืนยันได้จากเว็บไซต์หรือเอกสารของคณะ ส่วน ${vb("check")} หมายถึงมาจากแหล่งรอง เช่น เว็บแนะแนว หรือแหล่งข้อมูลยังขัดกันอยู่ ควรตรวจสอบกับคณะก่อนใช้ตัดสินใจ</p>
    <p>รอบอัปเดต ${esc(D.updated)} ตรวจรายชื่อหลักสูตร วิชาเอก ศูนย์ที่เรียน และค่าเรียนของทั้ง 6 หลักสูตรกับเว็บไซต์ เอกสารหลักสูตร และประกาศของ มธ. และคณะโดยตรงแล้ว สิ่งที่ยังต้องรู้ไว้คือค่าเรียนเปลี่ยนตามปีที่เข้าเรียน ตัวเลขในเว็บนี้จึงระบุรุ่นที่ใช้ไว้ทุกครั้ง</p>
    <h2>ค่าเรียนล่าสุด</h2>
    <div class="feetab"><table><colgroup><col class="c1"><col class="c2"><col class="c3"><col class="c4"></colgroup><thead><tr><th scope="col">หลักสูตร</th><th scope="col">ต่อเทอม</th><th scope="col">รวมโดยประมาณ</th><th scope="col">ใช้กับ</th></tr></thead><tbody>${D.programs.map(p => `<tr style="--c:${LINES[p.id].c}"><th scope="row"><span class="badge sm">${LINES[p.id].code}</span>${esc(LINES[p.id].nm)}</th><td data-l="ต่อเทอม"><b>${words(p.feeTerm)}</b></td><td data-l="รวม">${esc(p.feeTotal)}</td><td data-l="ใช้กับ">${esc(p.feeFor)}</td></tr>`).join("")}</tbody></table></div>
    <p class="small muted">ภาคปกติ (บช.บ., บธ.บ. และช่วง ป.ตรี ของ IBMP) จ่ายอัตราเหมาจ่ายของคณะตามประกาศ มธ. ส่วน BBA และ BBM ใช้อัตราของหลักสูตรนานาชาติแต่ละหลักสูตร ผู้ที่ไม่ใช่สัญชาติไทยในภาคปกติจ่ายค่าบำรุงเพิ่ม 9,913 บาท/เทอม ยังไม่รวมค่าหอ ค่าเดินทาง และค่าใช้จ่ายส่วนตัว</p>
    <h2>คำนวณผลยังไง</h2>
    <p>ทุกคำตอบในส่วนความชอบ สถานการณ์ และทักษะ จะถูกแปลงเป็นคะแนนใน 10 มิติ ได้แก่ ${DK.map(k => esc(D.dims[k].th)).join(" · ")} แต่ละมิติคิดเป็นสัดส่วนของคะแนนเต็มในข้อที่คุณตอบ ส่วนทักษะมีน้ำหนัก 0.6 เท่าของความชอบ</p>
    <p>แต่ละสาขามีน้ำหนักมิติของตัวเอง (ดูได้ในหน้าเปรียบเทียบ) คะแนนพื้นฐานคือ 60% ของความคล้ายของรูปทรงโปรไฟล์ (cosine similarity) บวก 40% ของคะแนนเฉลี่ยถ่วงน้ำหนักในมิติที่สาขานั้นใช้ จากนั้นปรับด้วยข้อจำกัดชีวิตจริงและคุณค่าที่คุณเลือก:</p>
    <ul>
      <li>ภาษา: อยากเรียนไทยแต่หลักสูตรเป็นอินเตอร์ −30 · ยังไม่มั่นใจภาษาอังกฤษ −8 · พร้อมเรียนภาษาอังกฤษ +3 · ทักษะอังกฤษต่ำ −6</li>
      <li>งบ: ภาคไทยเท่านั้นกับหลักสูตรราวล้านบาท −30 · งบระดับกลาง −6</li>
      <li>ระยะเวลา: อยากจบเร็วกับ 3.5 ปี +6 · กับ 5 ปี −12 · ตั้งใจ 4 ปีกับ 5 ปี −7 · อยากได้โทกับหลักสูตรควบ +10</li>
      <li>ศูนย์ที่ไม่ตรงกับที่อยากเรียน −5</li>
      <li>ความชัดเจน: ยังไม่รู้เลยกับหลักสูตรที่ไม่มีเอก +7 · เลือกเอกทีหลังได้ +4 · ต้องล็อกสายตอนสมัคร −4 (และปรับกลับกันเล็กน้อยสำหรับคนที่รู้ทางแล้ว)</li>
      <li>คุณค่าที่เลือก: สาขาที่ตอบโจทย์ +4 ต่อข้อ</li>
    </ul>
    <h2>ข้อจำกัด</h2>
    <p>แบบสำรวจนี้ไม่ใช่แบบทดสอบทางจิตวิทยาที่ผ่านการรับรอง น้ำหนักของแต่ละสาขามาจากการวิเคราะห์เนื้อหาที่เรียนและลักษณะงาน ไม่ได้มาจากข้อมูลนักศึกษาจริง ให้ใช้เป็นจุดเริ่มต้นในการคิดและหาข้อมูลต่อ</p>
    <p>คำตอบทั้งหมดเก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น ไม่มีการส่งไปที่ไหน</p>
    <h2>แหล่งข้อมูล</h2>
    <ul>${D.sources.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("")}</ul>
    <p class="muted small">อัปเดตข้อมูลล่าสุด ${esc(D.updated)}</p>
    </div>
  </div></section>`;
}

/* ---------- dialog ---------- */
const dlg = $("#dlg");
function openTrack(id) {
  const t = T[id]; if (!t) return;
  const p = P[t.prog], L = line(t), fit = fitMap();
  const ul = a => `<ul>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  $("#dlgBody").innerHTML = `<div style="--c:${L.c}">
    <div class="dtop"><div class="dh"><span class="badge lg">${L.code}</span><div><p>${esc(p.name)}</p><p>${LANG[p.lang]} · ${CAMPUS[p.campus]} · ${yrs(p.years)}</p></div></div>
      <h2 id="dlgTitle">${esc(t.name)}</h2><p class="en">${esc(t.en)}</p></div>
    <div class="dbody">
      <div class="row" style="justify-content:space-between">${vb(vfy(t))}${fit ? `<span class="stk flat">ความเข้ากันกับคุณ ${fit[id]}%</span>` : ""}</div>
      <p class="lead2" style="margin-top:12px">${esc(t.tag)}</p>
      <h3 class="sub">เรียนอะไรบ้าง</h3>${ul(t.study)}
      <div class="dgrid"><div><h3 class="sub">เหมาะกับคนที่</h3>${ul(t.fit)}</div><div><h3 class="sub">อาจไม่เหมาะกับคนที่</h3>${ul(t.notFit)}</div></div>
      <h3 class="sub">อาชีพหลังจบ</h3><div class="chips">${t.careers.map(c => `<span>${esc(c)}</span>`).join("")}</div>
      <div class="callout"><h3 class="sub">ความจริงที่ควรรู้</h3><p>${esc(t.truth)}</p></div>
      <div class="callout y"><h3 class="sub">ภารกิจทดลอง 7 วัน</h3><p>${esc(t.tryIt)}</p></div>
      <div class="callout"><h3 class="sub">เกี่ยวกับหลักสูตร</h3><p>${esc(p.note)}</p></div>
      <div class="callout"><h3 class="sub">ค่าเรียน: ${esc(p.feeTerm)} · รวม ${esc(p.feeTotal)}</h3><p>${esc(p.fee)}</p><p class="small muted" style="margin-top:6px">ที่มา: ${p.src.slice(0, 2).map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(" · ")}</p></div>
      <div class="dact"><button type="button" class="btn pri" data-cmp="${id}" aria-pressed="${S.cmp.includes(id)}">${S.cmp.includes(id) ? "เอาออกจากรายการเทียบ" : "เพิ่มเข้ารายการเทียบ"}</button>
        <a class="btn" href="#compare" data-close>${icon("cols")}ไปหน้าเปรียบเทียบ</a></div>
    </div></div>`;
  if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
  dlg.scrollTop = 0;
}
const closeDlg = () => { if (dlg.open) dlg.close ? dlg.close() : dlg.removeAttribute("open"); };
$("#dlgClose").addEventListener("click", closeDlg);
dlg.addEventListener("click", e => { if (e.target === dlg) closeDlg(); });

/* ---------- actions ---------- */
function toggleCmp(id) {
  if (S.cmp.includes(id)) S.cmp = S.cmp.filter(x => x !== id);
  else if (S.cmp.length >= 3) { toast("เทียบได้สูงสุด 3 ทาง เอาบางอันออกก่อน"); return; }
  else S.cmp = [...S.cmp, id];
  save();
  $$(`[data-cmp="${id}"]`).forEach(b => {
    const on = S.cmp.includes(id);
    b.setAttribute("aria-pressed", on);
    b.textContent = b.classList.contains("tog") ? (on ? "อยู่ในรายการเทียบ" : "+ เปรียบเทียบ") : (on ? "เอาออกจากรายการเทียบ" : "เพิ่มเข้ารายการเทียบ");
  });
  toast(S.cmp.includes(id) ? `เพิ่มแล้ว (${S.cmp.length}/3)` : "เอาออกแล้ว");
}
function summary() {
  const { pr, list } = scoreAll(), u = pr.u;
  const ds = DK.slice().sort((a, b) => u[b] - u[a]).slice(0, 3).map(k => D.dims[k].th);
  return `ผลสำรวจ TBS Major Match\n\nทางที่เข้ากับฉันที่สุด\n${list.slice(0, 5).map((x, i) => `${i + 1}. ${x.t.name} (${line(x.t).nm}) ${x.score}%`).join("\n")}\n\nจุดเด่นของฉัน: ${ds.join(", ")}\n\nภารกิจทดลองที่จะลองทำ: ${list[0].t.tryIt}\n\n(เว็บไม่เป็นทางการ ผลใช้เป็นจุดเริ่มต้นในการคิด)`;
}
function copySummary() {
  const text = summary();
  const fallback = () => {
    $("#dlgBody").innerHTML = `<div class="dbody" style="padding-top:28px"><h2 id="dlgTitle">คัดลอกสรุปผล</h2><p class="muted" style="margin-top:6px;padding-right:50px">เบราว์เซอร์ไม่อนุญาตให้คัดลอกอัตโนมัติ เลือกข้อความด้านล่างแล้วคัดลอกเองได้เลย</p><textarea class="copy" readonly>${esc(text)}</textarea></div>`;
    if (!dlg.open && dlg.showModal) dlg.showModal();
    const ta = $("textarea.copy"); ta.focus(); ta.select();
  };
  try { navigator.clipboard.writeText(text).then(() => toast("คัดลอกสรุปผลแล้ว"), fallback); } catch (e) { fallback(); }
}
let resetArm = 0, resetT;
function resetAll(btn) {
  if (Date.now() - resetArm > 4000) {
    resetArm = Date.now(); btn.textContent = "แน่ใจไหม? กดอีกครั้งเพื่อล้าง";
    clearTimeout(resetT); resetT = setTimeout(() => { if (btn.isConnected) btn.textContent = "ล้างคำตอบทั้งหมด"; resetArm = 0; }, 4000);
    return;
  }
  clearTimeout(resetT);
  S.ans = {}; S.vals = []; S.step = 0; save(); resetArm = 0; lastCelebrated = null;
  toast("ล้างคำตอบแล้ว"); render();
}

const app = $("#app");
app.addEventListener("click", e => {
  const b = e.target.closest("[data-q],[data-val],[data-nav],[data-step],[data-open],[data-cmp],[data-copy],[data-cmptop],[data-reset],[data-f],[data-prog]");
  if (!b) return;
  if (b.dataset.q) {
    const q = b.dataset.q, raw = b.dataset.v;
    S.ans[q] = /^\d+$/.test(raw) ? +raw : raw;
    $$(`[data-q="${q}"]`).forEach(x => x.setAttribute("aria-pressed", String(x.dataset.v === raw)));
    save(); updateLive(); refreshQuizMeta(); return;
  }
  if (b.dataset.val) {
    const v = b.dataset.val;
    if (S.vals.includes(v)) S.vals = S.vals.filter(x => x !== v);
    else if (S.vals.length >= 3) { toast("เลือกได้ไม่เกิน 3 ข้อ"); return; }
    else S.vals = [...S.vals, v];
    b.setAttribute("aria-pressed", S.vals.includes(v));
    save(); updateLive(); refreshQuizMeta(); return;
  }
  if (b.dataset.nav || b.dataset.step) {
    S.step = b.dataset.step != null ? +b.dataset.step : Math.max(0, Math.min(STEPS.length - 1, S.step + +b.dataset.nav));
    save(); $("#qmain").innerHTML = quizMain();
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); return;
  }
  if (b.dataset.open) { openTrack(b.dataset.open); return; }
  if (b.dataset.cmp) { toggleCmp(b.dataset.cmp); return; }
  if (b.dataset.prog) { S.f = b.dataset.prog; save(); location.hash = "explore"; return; }
  if (b.hasAttribute("data-copy")) { copySummary(); return; }
  if (b.hasAttribute("data-cmptop")) { S.cmp = scoreAll().list.slice(0, 3).map(x => x.t.id); save(); location.hash = "compare"; return; }
  if (b.hasAttribute("data-reset")) { resetAll(b); return; }
  if (b.dataset.f) {
    S.f = b.dataset.f; save();
    $$("[data-f]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.f === S.f)));
    $("#exlist").innerHTML = exList($("#q").value); return;
  }
});
$("#dlgBody").addEventListener("click", e => {
  const b = e.target.closest("[data-cmp],[data-close]"); if (!b) return;
  if (b.dataset.cmp) toggleCmp(b.dataset.cmp);
  if (b.hasAttribute("data-close")) closeDlg();
});
app.addEventListener("input", e => { if (e.target.id === "q") $("#exlist").innerHTML = exList(e.target.value); });
app.addEventListener("change", e => {
  if (e.target.dataset.pick == null) return;
  const v = e.target.value;
  if (v) [0, 1, 2].forEach(i => { const s = $("#c" + i); if (s !== e.target && s.value === v) s.value = ""; });
  S.cmp = [0, 1, 2].map(i => $("#c" + i).value).filter(Boolean); save();
  $("#ctable").innerHTML = cTable();
});

/* ---------- router ---------- */
const VIEWS = { home, quiz, result, explore, compare, about };
const TITLES = { home: "TBS Major Match", quiz: "ค้นหาตัวเอง · TBS Major Match", result: "ผลของฉัน · TBS Major Match", explore: "สำรวจสาขา · TBS Major Match", compare: "เปรียบเทียบ · TBS Major Match", about: "ข้อมูลและที่มา · TBS Major Match" };
function render() {
  const h = location.hash.slice(1);
  const r = VIEWS[h] && h !== "home" ? h : "home";
  document.body.dataset.route = r;
  $$("#tabs a, #dock a").forEach(a => a.classList.toggle("on", a.dataset.r === r));
  closeDlg();
  $$(".confetti").forEach(c => c.remove());
  app.innerHTML = VIEWS[r]();
  app.classList.remove("in"); void app.offsetWidth; app.classList.add("in");
  if (r === "quiz") updateLive();
  if (r === "result" && resultReady()) {
    const top = scoreAll().list[0].t.id;
    if (lastCelebrated !== top) { lastCelebrated = top; setTimeout(confetti, 250); }
  }
  document.title = TITLES[r];
}
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); app.focus({ preventScroll: true }); });

function start(data) { load(data); render(); }
window.claude?.hot?.snapshot?.(() => S);
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? null);
}

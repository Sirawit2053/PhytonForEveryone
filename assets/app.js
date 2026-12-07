{
const D = window.TBS;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const icon = (n, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

const LINES = {
  "acc-th":   { code: "AC", nm: "บัญชีบัณฑิต" },
  "bba-th":   { code: "BA", nm: "บริหารธุรกิจบัณฑิต" },
  "ibmp-acc": { code: "IA", nm: "ควบตรี-โท บัญชี (IBMP)" },
  "ibmp-mgt": { code: "IM", nm: "ควบตรี-โท บริหาร (IBMP)" },
  "bba-intl": { code: "BI", nm: "BBA International" },
  "bbm-intl": { code: "BM", nm: "BBM International" }
};
const SHORT = {
  "acc-th": "การบัญชี", "fin-th": "การเงิน", "mkt-th": "การตลาด", "mgt-th": "องค์การ ประกอบการ HR",
  "ops-th": "ปฏิบัติการ (Operations)", "ib-th": "ธุรกิจระหว่างประเทศ โลจิสติกส์", "mis-th": "ระบบสารสนเทศ (MIS)",
  "re-th": "อสังหาริมทรัพย์", "ibmp-acc": "บัญชีบูรณาการ", "ibmp-mgt": "บริหารบูรณาการ",
  "bba-acc": "Accounting", "bba-fin": "Finance", "bba-mkt": "Marketing", "bbm-intl": "BBM (ไม่มีเอก)"
};
const CAMPUS = { rs: "รังสิต", tp: "ท่าพระจันทร์" };
const LANG = { th: "ภาษาไทย", en: "ภาษาอังกฤษ" };
const P = Object.fromEntries(D.programs.map(p => [p.id, p]));
const T = Object.fromEntries(D.tracks.map(t => [t.id, t]));
const DK = Object.keys(D.dims);
const FK = Object.keys(D.fields);
const yrs = y => (y % 1 ? y.toFixed(1) : y) + " ปี";
const line = t => LINES[t.prog];
const vfy = t => t.verify || P[t.prog].verify;
const vb = v => v === "ok" ? `<span class="vb ok">${icon("check", "ic xs")}ยืนยันจากแหล่งทางการ</span>` : `<span class="vb check">${icon("info", "ic xs")}ต้องเช็กเพิ่ม</span>`;
const pct = v => Math.round(v * 100);
const mainField = t => Object.keys(t.fw).sort((a, b) => t.fw[b] - t.fw[a])[0];
const ext = (u, label) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(label)}${icon("ext", "ic xs")}</a>`;
const ytUrl = q => "https://www.youtube.com/results?search_query=" + encodeURIComponent(q);
const csUrl = q => "https://www.coursera.org/search?query=" + encodeURIComponent(q);

/* งานจริงสลับด้านกัน (บัญชี การเงิน การตลาด ... วนไป) ไม่ให้เดาได้ว่าข้อไหนเป็นของสาขาไหน */
const TASKS = [0, 1, 2].flatMap(i => FK.map(f => D.tasks.filter(q => q.f === f)[i]).filter(Boolean));

const STEPS = [
  { id: "reality", nm: "ชีวิตจริง", kind: "choice", items: D.reality, title: "เริ่มจากชีวิตจริงก่อน",
    sub: "ภาษา งบ ระยะเวลา และศูนย์ที่เรียน ส่วนนี้ไม่ตัดตัวเลือกไหนทิ้ง แค่ปรับคะแนนให้ตรงกับชีวิตจริงของคุณ" },
  { id: "work1", nm: "งานจริง 1", kind: "scale", items: TASKS.slice(0, 14), title: "งานแบบไหนที่คุณอยากทำ",
    sub: "ทุกข้อคืองานที่คนจบแต่ละสาขาทำจริงในที่ทำงาน ตอบตามความรู้สึกว่าอยากลองทำแค่ไหน ไม่ต้องคิดว่าทำเป็นหรือยัง" },
  { id: "work2", nm: "งานจริง 2", kind: "scale", items: TASKS.slice(14), title: "อีกครึ่งหนึ่งของงานจริง",
    sub: "ให้คะแนนต่างกันตามที่รู้สึกจริง ถ้าชอบทุกอย่างเท่ากัน ระบบจะแยกไม่ออกและจะบอกคุณตรงๆ ว่าผลยังไม่ชัด" },
  { id: "scen", nm: "โจทย์", kind: "pick", items: D.scenarios, title: "ถ้าเจอแบบนี้ คุณจะเลือกทางไหน",
    sub: "เลือกข้อที่ใกล้ตัวคุณที่สุด ไม่มีข้อไหนถูกหรือผิด" },
  { id: "skills", nm: "ทักษะ", kind: "scale", skill: true, items: D.skills, title: "ตอนนี้คุณถนัดอะไร",
    sub: "ประเมินตามจริง ส่วนนี้มีน้ำหนักน้อยกว่าความชอบ เพราะทักษะฝึกเพิ่มได้" },
  { id: "values", nm: "คุณค่า", kind: "values", items: D.values, title: "อะไรสำคัญกับคุณที่สุด",
    sub: "เลือกได้ไม่เกิน 3 ข้อ สาขาที่ตอบโจทย์สิ่งที่คุณให้ค่าจะได้คะแนนเพิ่มข้อละ 3" }
];

/* ---------- state ---------- */
const KEY = "tbs-major-match-v1";
const blank = () => ({ ans: {}, vals: [], step: 0, cmp: [], f: "all", done: {} });
let S = blank();
const FILTERS = [["all", "ทั้งหมด"], ["th", "ภาคไทย"], ["en", "อินเตอร์"], ["rs", "รังสิต"], ["tp", "ท่าพระจันทร์"]];
/* คำตอบที่รับได้ของแต่ละข้อ ใช้กรองข้อมูลเก่าหรือเสียใน localStorage ไม่ให้ทำคะแนนเพี้ยน */
const OK_ANS = Object.fromEntries([
  ...D.reality.map(q => [q.id, q.opts.map(o => o.v)]),
  ...D.tasks.map(q => [q.id, D.scale.map((_, i) => i)]),
  ...D.scenarios.map(q => [q.id, q.opts.map((_, i) => i)]),
  ...D.skills.map(q => [q.id, D.skillScale.map((_, i) => i)])
]);
const load = d => {
  if (!d || typeof d !== "object" || Array.isArray(d)) return;
  const ans = {}, src = d.ans && typeof d.ans === "object" ? d.ans : {};
  for (const k in OK_ANS) if (OK_ANS[k].includes(src[k])) ans[k] = src[k];
  const list = (a, ok) => Array.isArray(a) ? [...new Set(a.filter(ok))].slice(0, 3) : [];
  const done = {};
  if (d.done && typeof d.done === "object") Object.keys(d.done).slice(0, 80).forEach(k => { if (d.done[k] === true && k.length < 60) done[k] = true; });
  S = {
    ans, done,
    vals: list(d.vals, v => D.values.some(x => x.id === v)),
    step: Number.isInteger(d.step) && d.step >= 0 && d.step < STEPS.length ? d.step : 0,
    cmp: list(d.cmp, id => typeof id === "string" && has(T, id)),
    f: FILTERS.some(([v]) => v === d.f) || (typeof d.f === "string" && has(P, d.f)) ? d.f : "all"
  };
};
try { load(JSON.parse(localStorage.getItem(KEY) || "null")); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const stepDone = st => st.kind === "values" ? Math.min(S.vals.length, 3) : st.items.filter(q => S.ans[q.id] != null).length;
const stepTotal = st => st.kind === "values" ? 3 : st.items.length;
const totalQ = STEPS.reduce((a, st) => a + stepTotal(st), 0);
const totalDone = () => STEPS.reduce((a, st) => a + stepDone(st), 0);
const MINUTES = Math.round(totalQ * 12 / 60);
const SCORED = D.tasks.length + D.scenarios.length + D.skills.length;
const tasksDone = () => D.tasks.filter(q => S.ans[q.id] != null).length;

/* ---------- scoring ---------- */
/* โปรไฟล์ 10 มิติ: จากงานจริง โจทย์ และทักษะ (ทักษะคูณ 0.6) แต่ละมิติคือสัดส่วนของคะแนนเต็มในข้อที่ตอบ */
function profile() {
  const raw = {}, mx = {};
  DK.forEach(k => { raw[k] = 0; mx[k] = 0; });
  let n = 0;
  D.tasks.forEach(q => {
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

/* ความชอบรายด้าน (0-1): 80% จากคะแนนงานจริงของด้านนั้น + 20% จากตัวเลือกในโจทย์ */
function fieldScores() {
  const sum = {}, cnt = {}, vote = {};
  FK.forEach(f => { sum[f] = 0; cnt[f] = 0; vote[f] = 0; });
  D.tasks.forEach(q => { const v = S.ans[q.id]; if (v == null) return; sum[q.f] += v / 4; cnt[q.f]++; });
  let ns = 0;
  D.scenarios.forEach(q => { const v = S.ans[q.id]; if (v == null || !q.opts[v]) return; ns++; const f = q.opts[v].f || {}; for (const k in f) vote[k] += f[k]; });
  const vmax = Math.max(...FK.map(f => vote[f])) || 1;
  const F = {};
  FK.forEach(f => {
    const ti = cnt[f] ? sum[f] / cnt[f] : null, vi = ns ? vote[f] / vmax : null;
    F[f] = ti == null ? vi : vi == null ? ti : 0.8 * ti + 0.2 * vi;
  });
  return { F, cnt, vote, ns };
}

function scoreAll() {
  const pr = profile(), fs = fieldScores(), { u, mx } = pr, a = S.ans;
  const fv = FK.map(f => fs.F[f]).filter(x => x != null);
  const fmin = fv.length ? Math.min(...fv) : 0, frange = fv.length ? Math.max(...fv) - fmin : 0;
  const um = DK.reduce((s, k) => s + u[k], 0) / DK.length;
  const uc = Object.fromEntries(DK.map(k => [k, u[k] - um]));
  const un = Math.sqrt(DK.reduce((s, k) => s + uc[k] ** 2, 0));
  const list = D.tracks.map(t => {
    const p = P[t.prog];
    let ts = 0, tw = 0;
    for (const f in t.fw) if (fs.F[f] != null) { ts += t.fw[f] * fs.F[f]; tw += t.fw[f]; }
    const tfit = tw ? ts / tw : 0.5;
    const rel = tw && frange > 0.05 ? Math.max(0, Math.min(1, (tfit - fmin) / frange)) : 0.5;
    const wm = DK.reduce((s, k) => s + (t.w[k] || 0), 0) / DK.length;
    let dot = 0, wn = 0;
    DK.forEach(k => { const wc = (t.w[k] || 0) - wm; dot += wc * uc[k]; wn += wc * wc; });
    const style = un > 0.02 ? (dot / (Math.sqrt(wn) * un) + 1) / 2 : 0.5;
    const parts = { task: 35 * tfit, rel: 35 * rel, style: 30 * style };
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
    D.values.forEach(v => { if (S.vals.includes(v.id) && v.tracks.includes(t.id)) m(3, "ตรงกับสิ่งที่คุณให้ค่า: " + v.t); });
    const modSum = mods.reduce((s, x) => s + x.v, 0);
    const score = Math.max(1, Math.min(99, Math.round(parts.task + parts.rel + parts.style + modSum)));
    const inField = q => (t.fw[q.f] || 0) >= 0.5;
    const likes = D.tasks.filter(q => inField(q) && a[q.id] >= 3).sort((x, y) => a[y.id] - a[x.id]);
    const dislikes = D.tasks.filter(q => inField(q) && a[q.id] != null && a[q.id] <= 1);
    const gaps = Object.keys(t.w).filter(k => t.w[k] >= 2 && mx[k] > 0 && u[k] < 0.4);
    return { t, p, score, parts, mods, modSum, likes, dislikes, gaps };
  }).sort((x, y) => y.score - x.score);
  return { pr, fs, list };
}

/* ความมั่นใจของผล: ตอบครบแค่ไหน ความชอบแยกกันชัดไหม และอันดับ 1 นำห่างแค่ไหน */
function confidence(R) {
  const cov = R.pr.n / SCORED;
  const fv = FK.map(f => R.fs.F[f]).filter(x => x != null);
  const mean = fv.reduce((s, x) => s + x, 0) / (fv.length || 1);
  const sd = Math.sqrt(fv.reduce((s, x) => s + (x - mean) ** 2, 0) / (fv.length || 1));
  /* ถ้าอันดับต้นๆ เป็นงานด้านเดียวกัน (เช่น การเงินภาคไทยกับ BBA Finance) ให้วัดระยะห่างกับทางแรกที่เป็นงานคนละด้านแทน */
  const top = R.list[0], fa = mainField(top.t);
  const other = R.list.find(x => mainField(x.t) !== fa) || R.list[1];
  const margin = top.score - R.list[1].score, gap = top.score - other.score;
  const same = margin < 4 && mainField(R.list[1].t) === fa;
  const eff = same ? gap : margin;
  const level = cov >= 0.85 && sd >= 0.15 && eff >= 4 ? "hi" : cov < 0.5 || sd < 0.07 ? "lo" : "mid";
  const items = [
    { ok: cov >= 0.85, t: `ตอบข้อที่ใช้คำนวณไป ${R.pr.n} จาก ${SCORED} ข้อ` + (cov >= 0.85 ? "" : " ตอบเพิ่มแล้วผลจะนิ่งขึ้น") },
    { ok: sd >= 0.15, t: sd >= 0.15 ? "คุณชอบงานแต่ละด้านต่างกันชัด ระบบเลยแยกได้ง่าย" : "คุณให้คะแนนงานหลายด้านใกล้กัน ระบบเลยแยกได้ยาก" },
    same
      ? { ok: gap >= 4, t: `อันดับ 1 กับ 2 เป็นงานด้าน${D.fields[fa].th}เหมือนกัน ต่างกันที่หลักสูตร` + (gap >= 4 ? ` และนำงานด้านอื่นอยู่ ${gap}%` : ` แต่ห่างจากงานด้านอื่นแค่ ${gap}%`) }
      : { ok: margin >= 4, t: margin >= 4 ? `อันดับ 1 นำอันดับ 2 อยู่ ${margin}%` : `อันดับ 1 กับ 2 ห่างกันแค่ ${margin}% ถือว่าสูสี` }
  ];
  const label = { hi: "สูง", mid: "ปานกลาง", lo: "ต่ำ" }[level];
  const advice = level === "hi" ? "ผลค่อนข้างนิ่ง ขั้นต่อไปคือพิสูจน์ด้วยการลงมือทำตามแผน 4 สัปดาห์ด้านล่าง"
    : level === "mid" ? "ใช้ผลนี้เป็นตัวเลือกตั้งต้น 2-3 ทาง แล้วตัดสินจากความรู้สึกตอนลองทำภารกิจจริง"
    : "ยังไม่ควรเชื่อผลนี้มาก ตอบส่วนงานจริงให้ครบ และลองให้คะแนนตามความรู้สึกจริงให้ต่างกันมากขึ้น";
  return { level, label, items, advice };
}

/* ---------- shared bits ---------- */
let toastT;
function toast(msg) {
  let el = $("#toast");
  if (!el) { el = document.createElement("div"); el.id = "toast"; el.className = "toast"; el.setAttribute("role", "status"); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove("on"), 2400);
}
const resultReady = () => tasksDone() >= 9 && profile().n >= 15;
const fitOf = list => Object.fromEntries(list.map(x => [x.t.id, x.score]));
const fitMap = () => resultReady() ? fitOf(scoreAll().list) : null;
const sh = (title, sub = "", extra = "", h = "h2") => `<div class="sh"><div><${h}>${title}</${h}>${sub ? `<p>${sub}</p>` : ""}</div>${extra}</div>`;
const ul = (a, cls = "") => `<ul${cls ? ` class="${cls}"` : ""}>${a.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
const cmpBtn = (id, cls = "btn sm") => `<button type="button" class="${cls}" data-cmp="${id}" aria-pressed="${S.cmp.includes(id)}">${S.cmp.includes(id) ? "อยู่ในรายการเทียบ" : "+ เปรียบเทียบ"}</button>`;
const rate = v => D.scale[v];

/* ---------- views ---------- */
function board(fit, top) {
  return `<div class="board">${D.programs.map(p => {
    const L = LINES[p.id], ts = D.tracks.filter(t => t.prog === p.id);
    return `<div class="floor">
      <span class="code" aria-hidden="true">${L.code}</span>
      <div class="fl-name"><h3>${esc(L.nm)}${p.isNew ? '<span class="new">ใหม่</span>' : ""}</h3>
        <p><span>${LANG[p.lang]}</span><span>${CAMPUS[p.campus]}</span><span>${yrs(p.years)}</span><span>${esc(p.feeTerm.replace(/ \(.*\)$/, ""))}</span></p></div>
      <div class="rooms">${ts.map(t => `<a class="room${t.id === top ? " you" : ""}" href="#m/${t.id}">${t.id === top ? `<i>${icon("pin", "ic xs")}คุณอยู่ที่นี่</i>` : ""}<span class="rn">${esc(SHORT[t.id])}</span>${fit ? `<b>${fit[t.id]}%</b>` : icon("arrow", "ic xs")}</a>`).join("")}</div>
    </div>`;
  }).join("")}</div>`;
}

function home() {
  const done = totalDone(), ready = resultReady();
  const R = ready ? scoreAll() : null;
  const fit = R ? fitOf(R.list) : null, top = R ? R.list[0].t.id : null;
  const cta = ready ? `<a class="btn wh" href="#result">${icon("flag")}ดูผลของฉัน</a><a class="btn line-w" href="#quiz">${icon("edit")}แก้คำตอบ</a>`
    : done ? `<a class="btn wh" href="#quiz">${icon("arrow")}ทำต่อ (${done}/${totalQ})</a><a class="btn line-w" href="#explore">ดูทุกสาขาก่อน</a>`
    : `<a class="btn wh" href="#quiz">${icon("arrow")}เริ่มแบบสำรวจ</a><a class="btn line-w" href="#explore">ดูทุกสาขาก่อน</a>`;
  const thFee = P["acc-th"].feeTerm.split(" ")[0];
  return `<section class="hero"><div class="wrap hero-in">
      <div class="sign">
        <p class="unof">${icon("info", "ic xs")}เว็บไม่เป็นทางการ สำหรับคนที่สนใจ ป.ตรี คณะพาณิชยศาสตร์และการบัญชี มธ.</p>
        <h1>หาสาขาที่ใช่ ก่อนเลือกจริง</h1>
        <p class="lead">ตอบ ${totalQ} ข้อ ราว ${MINUTES} นาที จากงานจริงที่คนจบแต่ละสาขาทำ แล้วดูว่า 14 ทางเลือกใน 6 หลักสูตรทางไหนเข้ากับคุณ พร้อมเหตุผลที่ไล่ดูได้ทุกคะแนน ระดับความมั่นใจของผล และแผน 4 สัปดาห์ว่าต้องทำอะไรต่อ</p>
        <div class="row">${cta}</div>
      </div>
      <figure class="photo"><img src="assets/tbs-building-600.jpg" srcset="assets/tbs-building-600.jpg 600w, assets/tbs-building.jpg 960w" sizes="(max-width: 860px) 100vw, 420px" width="960" height="1200" alt="อาคารคณะพาณิชยศาสตร์และการบัญชี มหาวิทยาลัยธรรมศาสตร์ ด้านหน้ามีป้าย Thammasat Business School สีน้ำเงิน">
        <figcaption>อาคารคณะพาณิชยศาสตร์และการบัญชี มธ.</figcaption></figure>
    </div></section>
    <section class="band tight"><div class="wrap"><dl class="figs">
      <div><dt>หลักสูตรปริญญาตรี</dt><dd>${D.programs.length}</dd></div>
      <div><dt>ทางเลือกทั้งสาขาและเอก</dt><dd>${D.tracks.length}</dd></div>
      <div><dt>งานจริงให้ลองเลือก</dt><dd>${D.tasks.length}</dd></div>
      <div><dt>ค่าเรียนภาคไทย ต่อเทอม</dt><dd>${esc(thFee)}<small>บาท</small></dd></div>
    </dl></div></section>
    <section class="band"><div class="wrap">
      ${sh(ready ? "ผังสาขา พร้อมคะแนนของคุณ" : "ผังสาขาทั้งคณะ", ready ? "ตัวเลขในแต่ละห้องคือความเข้ากันกับคุณ ห้องสีแดงคือทางที่เข้ากับคุณที่สุด แตะห้องไหนก็ได้เพื่อดูรายละเอียด" : "6 หลักสูตรเหมือน 6 ชั้นของตึก แต่ละห้องคือสาขาหรือเอก แตะห้องไหนก็ได้เพื่อดูว่าเรียนอะไร ทำงานอะไร และค่าเรียนเท่าไร")}
      ${board(fit, top)}
    </div></section>
    <section class="band alt"><div class="wrap">
      ${sh("ผลที่ได้ ไม่ใช่การสุ่ม", "ทุกคะแนนไล่กลับไปหาคำตอบของคุณได้ และระบบจะบอกเองถ้าข้อมูลยังไม่พอ")}
      <div class="how">
        <div><span class="tile">${icon("case")}</span><h3>วัดจากงานจริง</h3><p>${D.tasks.length} งานที่คนจบแต่ละด้านทำจริงในที่ทำงาน ด้านละ 3 งาน สลับลำดับไม่ให้เดาได้ว่าเป็นของสาขาไหน</p></div>
        <div><span class="tile">${icon("scale")}</span><h3>เทียบกับตัวคุณเอง</h3><p>ดูทั้งว่าคุณชอบงานของสาขานั้นแค่ไหน และชอบมากกว่างานด้านอื่นของคุณเองแค่ไหน คนที่ชอบทุกอย่างจะไม่ได้ผลสูงหลอกๆ ทุกสาขา</p></div>
        <div><span class="tile">${icon("gauge")}</span><h3>บอกความมั่นใจของผล</h3><p>ถ้าตอบน้อยหรือคะแนนสูสี ระบบจะบอกตรงๆ ว่าผลยังไม่ชัด และบอกว่าต้องทำอะไรเพิ่ม</p></div>
        <div><span class="tile">${icon("route")}</span><h3>มีแผนให้ทำต่อ</h3><p>แผน 4 สัปดาห์ ลองงานจริง ดูคลิปคนทำงาน ลองเรียนฟรี คุยกับรุ่นพี่ และเช็กเกณฑ์รับของหลักสูตร</p></div>
      </div>
    </div></section>
    <section class="band cta"><div class="wrap cta-in">
      <div><h2>${ready ? "ผลของคุณพร้อมแล้ว" : done ? "ทำต่อจากที่ค้างไว้" : "เริ่มได้เลย ไม่ต้องสมัคร"}</h2><p>คำตอบทั้งหมดเก็บไว้ในเครื่องของคุณเท่านั้น ลบได้ทุกเมื่อด้วยปุ่มรีเซ็ตด้านบน</p></div>
      <div class="row">${cta}</div>
    </div></section>`;
}

/* quiz */
const press = (cls, q, v, html) => `<button type="button" class="${cls}" data-q="${q}" data-v="${v}" aria-pressed="${S.ans[q] != null && String(S.ans[q]) === String(v)}">${html}</button>`;
function stepper() {
  return `<div class="steps" id="stepper">${STEPS.map((st, i) => {
    const d = stepDone(st), t = stepTotal(st);
    return `<button type="button" class="step${i === S.step ? " on" : ""}${d >= t ? " full" : ""}" data-step="${i}" aria-current="${i === S.step ? "step" : "false"}" aria-label="ส่วนที่ ${i + 1} ${esc(st.nm)} ตอบแล้ว ${d} จาก ${t}">
      <span class="sn">${d >= t ? icon("check", "ic xs") : i + 1}</span><span class="nm">${esc(st.nm)}</span><span class="ct">${d}/${t}</span><span class="bar"><i style="width:${Math.round(d / t * 100)}%"></i></span></button>`;
  }).join("")}</div>`;
}
function quizBody(st) {
  if (st.kind === "choice") return st.items.map(q => `<div class="qblock"><p class="qtext">${esc(q.q)}</p>
    <div class="opts" role="group" aria-label="${esc(q.q)}">${q.opts.map(o => press("opt", q.id, o.v, `<span>${esc(o.t)}</span>`)).join("")}</div></div>`).join("");
  if (st.kind === "scale") {
    const sc = st.skill ? D.skillScale : D.scale;
    return st.items.map((q, i) => `<div class="irow"><p class="qtext"><span class="qn">${i + 1}</span>${esc(q.t || q.q)}</p>
      <div class="scale" role="group" aria-label="${esc(q.t || q.q)}">${sc.map((l, v) => press("sc", q.id, v, esc(l))).join("")}</div></div>`).join("");
  }
  if (st.kind === "pick") return st.items.map(q => `<div class="qblock"><p class="qtext">${esc(q.q)}</p>
    <div class="opts two" role="group" aria-label="${esc(q.q)}">${q.opts.map((o, i) => press("opt", q.id, i, `<span class="k">${"ABCD"[i]}</span><span>${esc(o.t)}</span>`)).join("")}</div></div>`).join("");
  return `<div class="qblock"><p class="vcount" id="vcount">เลือกแล้ว ${S.vals.length}/3</p><div class="opts">${st.items.map(v =>
    `<button type="button" class="opt vchip" data-val="${v.id}" aria-pressed="${S.vals.includes(v.id)}"><span class="k">${icon("check", "ic xs")}</span><span>${esc(v.t)}</span></button>`).join("")}</div></div>`;
}
function quizMain() {
  const st = STEPS[S.step], last = S.step === STEPS.length - 1;
  return `${stepper()}
    <div class="qhead"><p class="qpos">ส่วนที่ ${S.step + 1} จาก ${STEPS.length} · ${esc(st.nm)}</p><h1>${esc(st.title)}</h1><p>${esc(st.sub)}</p></div>
    <div class="qcard">${quizBody(st)}</div>
    <div class="qnav">
      <button type="button" class="btn" data-nav="-1"${S.step === 0 ? " disabled" : ""}>${icon("back")}ย้อนกลับ</button>
      ${last ? `<a class="btn pri" href="#result">${icon("flag")}ดูผลลัพธ์</a>` : `<button type="button" class="btn pri" data-nav="1">ถัดไป${icon("arrow")}</button>`}
    </div>
    <div class="qfoot"><span id="qcount">ตอบแล้ว ${totalDone()} จาก ${totalQ} ข้อ</span><span>ข้ามข้อได้ แต่ยิ่งตอบครบ ผลยิ่งแม่น</span></div>`;
}
function quiz() {
  return `<section class="band"><div class="wrap quiz">
    <div id="qmain">${quizMain()}</div>
    <aside class="live" aria-label="อันดับสดของคุณ">
      <div class="lh"><h2>อันดับสดของคุณ</h2><span class="dot-live">อัปเดตทันที</span></div><p id="bhint"></p>
      <div class="blist idle" id="blist">${D.tracks.map(t => `<div class="brow" data-k="${t.id}">
        <span class="bcode">${line(t).code}</span><span class="bnm">${esc(SHORT[t.id])}</span>
        <b class="bpct">–</b><span class="bbar"><i></i></span></div>`).join("")}</div>
      <div class="row"><a class="btn sm" href="#result">${icon("flag")}ดูผลแบบละเอียด</a><button type="button" class="btn sm ghost" data-reset-open>${icon("reset")}รีเซ็ต</button></div>
    </aside></div></section>
    <a class="mbar" id="mbar" href="#result"></a>`;
}
function updateLive() {
  const list = $("#blist"); if (!list) return;
  const hint = $("#bhint"), mbar = $("#mbar"), td = tasksDone();
  if (td < 5) {
    hint.textContent = `ตอบส่วนงานจริงอีก ${5 - td} ข้อ แล้วอันดับจะเริ่มขยับ`;
    list.classList.add("idle");
    $$(".bpct", list).forEach(b => { b.textContent = "–"; });
    $$(".bbar i", list).forEach(b => { b.style.width = "0"; });
    $$(".brow", list).forEach(b => b.classList.remove("lead"));
    if (mbar) mbar.innerHTML = `<span><small>อันดับสด</small><b>ตอบงานจริงอีก ${5 - td} ข้อเพื่อเริ่มเห็นผล</b></span>${icon("arrow")}`;
    return;
  }
  const r = scoreAll().list;
  hint.textContent = resultReady() ? "อัปเดตทุกครั้งที่คุณตอบ" : "เริ่มเห็นแนวโน้มแล้ว ยิ่งตอบมาก อันดับยิ่งนิ่ง";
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
  if (mbar) mbar.innerHTML = `<span><small>ใกล้ที่สุดตอนนี้ · ${esc(line(r[0].t).nm)}</small><b>${esc(SHORT[r[0].t.id])} ${r[0].score}%</b></span>${icon("arrow")}`;
}
function refreshQuizMeta() {
  const sp = $("#stepper"); if (sp) sp.outerHTML = stepper();
  const qc = $("#qcount"); if (qc) qc.textContent = `ตอบแล้ว ${totalDone()} จาก ${totalQ} ข้อ`;
  const vc = $("#vcount"); if (vc) vc.textContent = `เลือกแล้ว ${S.vals.length}/3`;
}

/* result */
function planWeeks(list) {
  const a = list[0].t, fa = mainField(a);
  const b = (list.find(x => mainField(x.t) !== fa) || list[1]).t;
  const F = D.fields[fa], pa = P[a.prog];
  return [
    { w: "สัปดาห์ที่ 1", h: `ลองงานของ${SHORT[a.id]}`, items: [[`${a.id}:try`, a.tryIt]] },
    { w: "สัปดาห์ที่ 2", h: `ลองงานของ${SHORT[b.id]} เพื่อเทียบ`, items: [[`${b.id}:try`, b.tryIt]] },
    { w: "สัปดาห์ที่ 3", h: "ดูของจริง แล้วลองเรียน", items: [
      [`${fa}:yt`, "ดูคลิปชีวิตการทำงานจริงของสายนี้ 2-3 คลิป แล้วจดว่าส่วนไหนอยากทำ ส่วนไหนไม่ไหว", ytUrl(F.yt), "ค้นคลิปใน YouTube"],
      [`${fa}:cs`, `ลองเรียนคอร์สหัวข้อ “${F.cs}” สัก 1 บท (หลายคอร์สเรียนฟรีได้ แต่ใบรับรองต้องจ่ายเงิน)`, csUrl(F.cs), "ค้นคอร์สใน Coursera"]] },
    { w: "สัปดาห์ที่ 4", h: "คุยกับคนจริง และเช็กทางเข้า", items: [
      [`${a.id}:ask`, `คุยกับรุ่นพี่สาย${SHORT[a.id]}อย่างน้อย 1 คน ถามว่า “${a.ask[0]}”`],
      [`${a.prog}:admit`, `เปิดดูเกณฑ์รับและรอบสมัครล่าสุดของ${LINES[a.prog].nm}`, pa.admit[0][1], pa.admit[0][0]]] }
  ];
}
function planHtml(list) {
  return `<div class="plan">${planWeeks(list).map(w => `<div class="week"><p class="wk">${w.w}</p><h3>${esc(w.h)}</h3>
    ${w.items.map(([k, txt, url, lab]) => `<div class="chk"><label><input type="checkbox" data-chk="${esc(k)}"${S.done[k] ? " checked" : ""}><span>${esc(txt)}</span></label>${url ? ext(url, lab) : ""}</div>`).join("")}</div>`).join("")}</div>`;
}
function breakdown(x) {
  const row = (lab, v, max) => `<div class="bd-row"><span>${lab}</span><span class="bd-bar"><i style="width:${v / max * 100}%"></i></span><b>${Math.round(v)}<small>/${max}</small></b></div>`;
  return `<div class="bd">${row("ความชอบงานจริงของสาขานี้", x.parts.task, 35)}${row("ชอบมากกว่างานด้านอื่นของคุณแค่ไหน", x.parts.rel, 35)}${row("สไตล์และทักษะเข้ากัน", x.parts.style, 30)}
    <div class="bd-row mods"><span>ปรับตามชีวิตจริงและคุณค่า</span><span></span><b class="${x.modSum > 0 ? "up" : x.modSum < 0 ? "down" : ""}">${x.modSum > 0 ? "+" : x.modSum < 0 ? "−" : "±"}${Math.abs(x.modSum)}</b></div>
    <div class="bd-total"><span>รวม (ปัดเศษ และจำกัดไว้ที่ 1–99)</span><b>${x.score}%</b></div></div>`;
}
function evidence(x) {
  const a = S.ans;
  return `<div class="ev">
    <div class="panel"><h3>${icon("up")}งานของสาขานี้ที่คุณให้คะแนนสูง</h3>${x.likes.length ? `<ul class="evl">${x.likes.map(q => `<li><span>${esc(q.t)}</span><em>${esc(rate(a[q.id]))}</em></li>`).join("")}</ul>` : `<p class="muted">ยังไม่มีงานของสาขานี้ที่คุณให้ “น่าสนใจ” ขึ้นไป คะแนนมาจากสไตล์ ทักษะ และการที่งานด้านอื่นคุณชอบน้อยกว่า</p>`}</div>
    <div class="panel"><h3>${icon("down")}งานที่ต้องเจอ แต่คุณไม่ค่อยอยากทำ</h3>${x.dislikes.length ? `<ul class="evl">${x.dislikes.map(q => `<li><span>${esc(q.t)}</span><em>${esc(rate(a[q.id]))}</em></li>`).join("")}</ul>` : `<p class="muted">ไม่มีงานของสาขานี้ที่คุณให้ “ไม่ค่อย” หรือ “ไม่เอาเลย”</p>`}</div>
    <div class="panel"><h3>${icon("sliders")}ปัจจัยที่ปรับคะแนน</h3>${x.mods.length ? `<ul class="mods">${x.mods.map(m => `<li class="${m.v > 0 ? "up" : "down"}"><b>${m.v > 0 ? "+" : "−"}${Math.abs(m.v)}</b><span>${esc(m.txt)}</span></li>`).join("")}</ul>` : `<p class="muted">ไม่มี ข้อจำกัดชีวิตจริงที่คุณตอบไม่กระทบสาขานี้</p>`}</div>
  </div>`;
}
function result() {
  if (!resultReady()) {
    const td = tasksDone(), n = profile().n;
    return `<section class="band"><div class="wrap"><div class="panel empty-state">
      <h1>ยังไม่มีผลลัพธ์</h1>
      <p>ต้องตอบส่วนงานจริงอย่างน้อย 9 ข้อ และข้อที่ใช้คำนวณรวมอย่างน้อย 15 ข้อ ตอนนี้ตอบงานจริงไป ${td} ข้อ รวม ${n} ข้อ</p>
      <div class="meter" role="img" aria-label="ความคืบหน้า"><i style="width:${Math.min(100, Math.round(Math.min(td / 9, n / 15) * 100))}%"></i></div>
      <div class="row"><a class="btn pri" href="#quiz">${icon("arrow")}${totalDone() ? "ทำต่อ" : "เริ่มแบบสำรวจ"}</a><a class="btn" href="#explore">ดูทุกสาขาก่อน</a></div>
    </div></div></section>`;
  }
  const R = scoreAll(), { pr, fs, list } = R, top = list[0], L = line(top.t), p = top.p, C = confidence(R), u = pr.u;
  const dimsSorted = DK.slice().sort((a, b) => u[b] - u[a]);
  const fRows = FK.filter(f => fs.F[f] != null).sort((a, b) => fs.F[b] - fs.F[a]);
  return `<section class="rsign"><div class="wrap rs-in">
      <div class="rs-main"><p class="rank1"><span class="code">${L.code}</span>อันดับ 1 จาก ${list.length} ทาง</p>
        <h1>${esc(top.t.name)}</h1>
        <p class="rs-sub">${esc(p.name)}</p>
        <p class="chips"><span>${LANG[p.lang]}</span><span>${CAMPUS[p.campus]}</span><span>${yrs(p.years)}</span><span>${esc(p.feeTerm)}</span>${p.isNew ? "<span>หลักสูตรใหม่</span>" : ""}</p></div>
      <div class="rs-fit"><div class="big">${top.score}<small>%</small></div><p>ความเข้ากัน</p><span class="conf ${C.level}">ความมั่นใจของผล: ${C.label}</span></div>
      <div class="row rs-act"><a class="btn wh" href="#m/${top.t.id}">${icon("book")}ดูรายละเอียดสาขา</a><button type="button" class="btn line-w" data-cmptop>${icon("cols")}เทียบ 3 อันดับแรก</button><button type="button" class="btn line-w" data-copy>${icon("copy")}คัดลอกสรุป</button><button type="button" class="btn line-w" data-print>${icon("print")}บันทึก PDF</button><a class="btn line-w" href="#quiz">${icon("edit")}แก้คำตอบ</a></div>
    </div></section>

    <section class="band"><div class="wrap two">
      <div class="panel conf-card ${C.level}"><h2>${icon("gauge")}ความมั่นใจของผล: ${C.label}</h2>
        <ul class="cl">${C.items.map(i => `<li class="${i.ok ? "ok" : "no"}">${icon(i.ok ? "check" : "info", "ic xs")}<span>${esc(i.t)}</span></li>`).join("")}</ul>
        <p class="adv">${esc(C.advice)}</p>
        ${totalDone() < totalQ ? `<a class="btn sm" href="#quiz">${icon("arrow")}ตอบเพิ่ม (${totalDone()}/${totalQ})</a>` : ""}</div>
      <div class="panel"><h2>${icon("calc")}คะแนน ${top.score}% มาจากไหน</h2>${breakdown(top)}</div>
    </div></section>

    <section class="band tight"><div class="wrap">
      ${sh(`ทำไม${esc(SHORT[top.t.id])}ถึงขึ้นมาอันดับ 1`, "ทุกข้อด้านล่างมาจากคำตอบของคุณเอง")}
      ${evidence(top)}
    </div></section>

    <section class="band alt"><div class="wrap two">
      <div>${sh("คุณชอบงานด้านไหน", "ค่าเฉลี่ยจากงานจริงด้านละ 3 งาน รวมกับตัวเลือกในโจทย์ (0–100)")}
        <div class="panel frows">${fRows.map((f, i) => `<div class="fr${i < 2 ? " hi" : ""}"><span>${esc(D.fields[f].th)}</span><span class="fbar"><i style="width:${pct(fs.F[f])}%"></i></span><b>${pct(fs.F[f])}</b></div>`).join("")}</div></div>
      <div>${sh("จุดเด่นของคุณ 10 มิติ", "สัดส่วนจากคะแนนเต็มในข้อที่คุณตอบ (0–100)")}
        <div class="panel frows">${dimsSorted.map((k, i) => `<div class="fr${i < 3 ? " hi" : ""}"><span>${esc(D.dims[k].th)}</span><span class="fbar"><i style="width:${pct(u[k])}%"></i></span><b>${pct(u[k])}</b></div>`).join("")}</div></div>
    </div></section>

    <section class="band"><div class="wrap">
      ${sh("3 ทางที่เข้ากับคุณที่สุด", "อันดับ 2 และ 3 ก็ควรลองดู โดยเฉพาะถ้าคะแนนห่างกันไม่ถึง 5%")}
      <div class="cards3">${list.slice(0, 3).map((x, i) => `<article class="rc${i === 0 ? " first" : ""}"><header><span class="rk">${i + 1}</span><div><h3><a href="#m/${x.t.id}">${esc(x.t.name)}</a></h3><p>${esc(line(x.t).nm)}</p></div><b>${x.score}%</b></header>
        <p>${esc(x.t.tag)}</p>
        ${x.likes.length ? `<p class="small"><b>งานที่คุณชอบ:</b> ${esc(x.likes.slice(0, 2).map(q => q.t).join(" / "))}</p>` : ""}
        ${x.gaps.length ? `<p class="small"><b>ต้องพิสูจน์ตัวเอง:</b> สาขานี้ใช้ด้าน${esc(x.gaps.map(k => D.dims[k].short).join(" "))}เยอะ แต่คะแนนคุณยังต่ำ</p>` : ""}
        <div class="row"><a class="btn sm" href="#m/${x.t.id}">รายละเอียด${icon("arrow")}</a>${cmpBtn(x.t.id, "btn sm ghost")}</div></article>`).join("")}</div>
    </div></section>

    <section class="band tight"><div class="wrap">
      ${sh("อันดับทั้ง 14 ทาง", "แตะแต่ละแถวเพื่อดูรายละเอียดของสาขา")}
      <div class="panel rank">${list.map((x, i) => `<a class="rrow${i === 0 ? " top" : ""}" href="#m/${x.t.id}"><span class="ri">${i + 1}</span><span class="rn"><b>${esc(SHORT[x.t.id])}</b><small>${esc(line(x.t).nm)}</small></span><span class="rbar"><i style="width:${x.score}%"></i></span><b class="rv">${x.score}%</b></a>`).join("")}</div>
    </div></section>

    <section class="band alt" id="plan"><div class="wrap">
      ${sh("ทำอะไรต่อ: แผน 4 สัปดาห์", "ผลจากแบบสำรวจเป็นแค่จุดเริ่ม ความรู้สึกตอนลงมือทำจริงบอกได้มากกว่า ติ๊กเมื่อทำเสร็จ ระบบจำไว้ในเครื่องของคุณ")}
      ${planHtml(list)}
      <p class="note">ถ้าสัปดาห์ที่ 1 ไม่สนุกเลย ไม่ได้แปลว่าคุณผิด ให้กลับไปดูอันดับ 2–3 หรือแก้คำตอบใหม่ได้ตลอด</p>
    </div></section>

    <section class="band tight"><div class="wrap endbar">
      <p>อยากเริ่มใหม่ทั้งหมด หรือจะให้คนอื่นใช้เครื่องนี้ต่อ</p><button type="button" class="btn danger-line" data-reset-open>${icon("reset")}รีเซ็ต ลบข้อมูลทั้งหมด</button>
    </div></section>`;
}

/* track page */
function similar(t) {
  const vec = x => DK.map(k => x.w[k] || 0);
  const a = vec(t), na = Math.hypot(...a);
  return D.tracks.filter(x => x.id !== t.id).map(x => {
    const b = vec(x), cos = a.reduce((s, v, i) => s + v * b[i], 0) / (na * Math.hypot(...b));
    const share = Object.keys(t.fw).reduce((s, f) => s + Math.min(t.fw[f], x.fw[f] || 0), 0);
    return { x, s: cos + share };
  }).sort((p, q) => q.s - p.s).slice(0, 3).map(o => o.x);
}
function tpage(id) {
  const t = T[id], p = P[t.prog], L = line(t), fit = fitMap(), F = D.fields[mainField(t)];
  const daily = D.tasks.filter(q => q.f === mainField(t));
  return `<section class="tsign"><div class="wrap ts-in">
      <nav class="crumb" aria-label="ตำแหน่ง"><a href="#explore">สำรวจสาขา</a>${icon("chev", "ic xs")}<span>${esc(L.nm)}</span></nav>
      <div class="ts-head"><span class="code lg" aria-hidden="true">${L.code}</span><div><h1>${esc(t.name)}</h1><p class="en">${esc(t.en)}</p></div>
        ${fit ? `<div class="ts-fit"><b>${fit[id]}%</b><span>เข้ากับคุณ</span></div>` : ""}</div>
      <p class="chips"><span>${esc(p.name)}</span><span>${LANG[p.lang]}</span><span>${CAMPUS[p.campus]}</span><span>${yrs(p.years)}${p.credits ? ` · ${p.credits} หน่วยกิต` : ""}</span><span>${esc(p.feeTerm)}</span>${p.isNew ? "<span>หลักสูตรใหม่</span>" : ""}</p>
      <p class="ts-tag">${esc(t.tag)}</p>
      <div class="row">${cmpBtn(id, "btn wh")}${fit ? `<a class="btn line-w" href="#result">${icon("flag")}กลับไปที่ผลของฉัน</a>` : `<a class="btn line-w" href="#quiz">${icon("arrow")}ทำแบบสำรวจเพื่อดูว่าเข้ากับคุณไหม</a>`}</div>
    </div></section>
    <section class="band"><div class="wrap tgrid2">
      <div class="panel"><h2>${icon("book")}เรียนอะไรบ้าง</h2>${ul(t.study, "dl")}</div>
      <div class="panel"><h2>${icon("case")}งานจริงที่คนสายนี้ทำ</h2><ul class="dl daily">${daily.map(q => `<li><span>${esc(q.t)}</span>${S.ans[q.id] != null ? `<em>คุณตอบ: ${esc(rate(S.ans[q.id]))}</em>` : ""}</li>`).join("")}</ul></div>
      <div class="panel"><h2>${icon("up")}เหมาะกับคนที่</h2>${ul(t.fit, "dl")}<h2 class="mt">${icon("down")}อาจไม่เหมาะกับคนที่</h2>${ul(t.notFit, "dl")}</div>
      <div class="panel"><h2>${icon("route")}อาชีพและเส้นทางเติบโต</h2><div class="tags">${t.careers.map(c => `<span>${esc(c)}</span>`).join("")}</div><p class="path">${esc(t.path)}</p></div>
      <div class="panel"><h2>${icon("award")}ใบรับรองที่คนสายนี้นิยมสอบ</h2>${ul(t.certs, "dl")}<p class="small muted">ส่วนใหญ่สอบได้หลังเรียนจบ หรือเมื่อมีประสบการณ์ตามเกณฑ์ของแต่ละสถาบัน</p></div>
      <div class="panel hl"><h2>${icon("info")}ความจริงที่ควรรู้</h2><p>${esc(t.truth)}</p></div>
      <div class="panel"><h2>${icon("flag")}ภารกิจทดลอง 7 วัน</h2><p>${esc(t.tryIt)}</p><p class="links">${ext(ytUrl(F.yt), "ดูคลิปชีวิตการทำงานจริง")}${ext(csUrl(F.cs), "ลองเรียนคอร์สออนไลน์")}</p></div>
      <div class="panel"><h2>${icon("chat")}คำถามที่ควรถามรุ่นพี่</h2>${ul(t.ask, "dl")}</div>
    </div></section>
    <section class="band alt"><div class="wrap">
      ${sh("ข้อมูลหลักสูตรและค่าเรียน", "", vb(vfy(t)))}
      <div class="panel prog-facts">
        <dl class="facts"><div><dt>หลักสูตร</dt><dd>${esc(p.name)}</dd></div><div><dt>ภาษา · ศูนย์</dt><dd>${LANG[p.lang]} · ${CAMPUS[p.campus]}</dd></div>
          <div class="fee"><dt>ค่าเรียนต่อเทอม</dt><dd>${esc(p.feeTerm)}</dd></div><div class="fee"><dt>รวมทั้งหลักสูตร</dt><dd>${esc(p.feeTotal)}</dd></div>
          <div><dt>รับต่อปี</dt><dd>${esc(p.seats)}</dd></div><div><dt>ตัวเลขค่าเรียนใช้กับ</dt><dd>${esc(p.feeFor)}</dd></div></dl>
        <p>${esc(p.note)}</p><p class="small muted">${esc(p.fee)}</p>
        <div class="srcs"><div><h3>เกณฑ์รับและรอบสมัคร</h3><ul>${p.admit.map(([n, u]) => `<li>${ext(u, n)}</li>`).join("")}</ul></div>
          <div><h3>ที่มาของข้อมูล</h3><ul>${p.src.map(([n, u]) => `<li>${ext(u, n)}</li>`).join("")}</ul></div></div>
      </div>
    </div></section>
    <section class="band tight"><div class="wrap">
      ${sh("สาขาที่ใกล้เคียง", "ใช้มิติและงานคล้ายกัน ลองเปิดดูเทียบกัน")}
      <div class="simi">${similar(t).map(x => `<a class="sim" href="#m/${x.id}"><span class="code">${line(x).code}</span><span><b>${esc(x.name)}</b><small>${esc(line(x).nm)}${fit ? ` · เข้ากับคุณ ${fit[x.id]}%` : ""}</small></span>${icon("arrow")}</a>`).join("")}</div>
    </div></section>`;
}

/* explore */
function explore() {
  const extra = P[S.f] ? [[S.f, LINES[S.f].nm]] : [];
  return `<section class="band"><div class="wrap">
    ${sh("สำรวจทุกสาขา", "6 หลักสูตร 14 ทางเลือก แต่ละหลักสูตรมีค่าเรียนและที่มาของข้อมูลกำกับ แตะชื่อสาขาเพื่อดูหน้ารายละเอียดเต็ม", "", "h1")}
    <div class="filters"><div class="chips-f" role="group" aria-label="ตัวกรอง">${[...FILTERS, ...extra].map(([v, l]) => `<button type="button" class="chip" data-f="${v}" aria-pressed="${S.f === v}">${esc(l)}</button>`).join("")}</div>
      <label class="search">${icon("search")}<input id="q" type="search" placeholder="ค้นหา เช่น Data, CPA, ลงทุน" aria-label="ค้นหาสาขา"></label></div>
    <div id="exlist">${exList("")}</div>
  </div></section>`;
}
function exList(q) {
  const fit = fitMap(), top = fit ? scoreAll().list[0].t.id : null;
  const ql = q.trim().toLowerCase();
  const progs = D.programs.filter(p => S.f === "all" || p.lang === S.f || p.campus === S.f || p.id === S.f);
  const html = progs.map(p => {
    const L = LINES[p.id];
    const ts = D.tracks.filter(t => t.prog === p.id && (!ql || [t.name, t.en, t.tag, ...t.careers, ...t.study, ...t.fit, ...t.certs].join(" ").toLowerCase().includes(ql)));
    if (!ts.length) return "";
    return `<section class="prog">
      <header class="ph"><span class="code">${L.code}</span><div><h2>${esc(p.name)}${p.isNew ? '<span class="new">ใหม่</span>' : ""}</h2><p>${esc(p.en)}</p></div>${vb(p.verify)}</header>
      <dl class="facts"><div><dt>ภาษา · ศูนย์</dt><dd>${LANG[p.lang]} · ${CAMPUS[p.campus]}</dd></div><div><dt>ระยะเวลา</dt><dd>${yrs(p.years)}${p.credits ? ` · ${p.credits} หน่วยกิต` : ""}</dd></div>
        <div class="fee"><dt>ค่าเรียนต่อเทอม</dt><dd>${esc(p.feeTerm)}</dd></div><div class="fee"><dt>รวมทั้งหลักสูตร</dt><dd>${esc(p.feeTotal)}</dd></div></dl>
      <p class="pnote">${esc(p.note)}</p>
      <details class="feed"><summary>${icon("info")}รายละเอียดค่าเรียน ที่มา และเกณฑ์รับ <span>${esc(p.seats)} · ใช้กับ${esc(p.feeFor)}</span></summary>
        <p>${esc(p.fee)}</p><ul>${[...p.admit, ...p.src].map(([n, u]) => `<li>${ext(u, n)}</li>`).join("")}</ul></details>
      <div class="tcards">${ts.map(t => `<article class="tcard${t.id === top ? " you" : ""}">
        <div class="tc-top"><h3><a href="#m/${t.id}">${esc(t.name)}</a></h3>${fit ? `<b class="pill">${fit[t.id]}%</b>` : ""}</div>
        <p>${esc(t.tag)}</p>
        <div class="tags">${t.careers.slice(0, 3).map(c => `<span>${esc(c)}</span>`).join("")}</div>
        <div class="tc-act"><a class="lnk" href="#m/${t.id}">ดูรายละเอียด${icon("arrow", "ic xs")}</a>${cmpBtn(t.id, "tog")}</div>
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
    ${sh("เปรียบเทียบได้ 3 ทาง", "ทุกเรื่องอยู่ในแถวเดียวกัน ตั้งแต่ค่าเรียน งานจริง ไปจนถึงความจริงที่ควรรู้", "", "h1")}
    <div class="pickers">${[0, 1, 2].map(i => `<div><label for="c${i}">ทางเลือกที่ ${i + 1}</label><select id="c${i}" data-pick="${i}">${opt(ids[i])}</select></div>`).join("")}</div>
    <div class="panel ctable" id="ctable">${cTable(ids)}</div>
  </div></section>`;
}
function cTable(list = S.cmp) {
  const ids = list.filter(id => T[id]);
  if (!ids.length) return `<p class="empty">เลือกอย่างน้อย 1 ทางเพื่อเริ่มเปรียบเทียบ</p>`;
  const fit = fitMap();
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
    ["งานจริงที่ต้องทำ", t => ul(D.tasks.filter(q => q.f === mainField(t)).map(q => q.t))],
    ["มิติที่สาขานี้ใช้มาก", dims],
    ["เรียนอะไร", t => ul(t.study)],
    ["เหมาะกับ", t => ul(t.fit)],
    ["อาจไม่เหมาะกับ", t => ul(t.notFit)],
    ["อาชีพ", t => `<div class="tags">${t.careers.map(c => `<span>${esc(c)}</span>`).join("")}</div>`],
    ["ใบรับรองที่นิยม", t => ul(t.certs)],
    ["ความจริงที่ควรรู้", t => esc(t.truth)],
    ["ภารกิจทดลอง", t => esc(t.tryIt)],
    ["สถานะข้อมูล", t => vb(vfy(t))]
  ];
  const ts = ids.map(id => T[id]);
  return `<table>
    <thead><tr><td class="crit"></td>${ts.map(t => `<th scope="col"><span class="th"><span class="code sm">${line(t).code}</span><a href="#m/${t.id}">${esc(SHORT[t.id])}</a></span></th>`).join("")}</tr></thead>
    <tbody>${rows.map(([h, f]) => `<tr><th class="crit" scope="row">${h}</th>${ts.map(t => `<td data-l="${esc(SHORT[t.id])}">${f(t)}</td>`).join("")}</tr>`).join("")}</tbody>
  </table>`;
}

/* about */
function about() {
  return `<section class="band"><div class="wrap">
    ${sh("ข้อมูลและที่มา", "เว็บนี้ทำขึ้นเพื่อช่วยคนที่สนใจคณะพาณิชยศาสตร์และการบัญชี มธ. ได้สำรวจตัวเองก่อนเลือก ไม่ใช่เว็บทางการของคณะหรือมหาวิทยาลัย", "", "h1")}
    <div class="panel prose">
    <h2>สถานะของข้อมูล</h2>
    <p>${vb("ok")} หมายถึงยืนยันได้จากเว็บไซต์ เอกสารหลักสูตร หรือประกาศของ มธ. และคณะ ส่วน ${vb("check")} หมายถึงมาจากแหล่งรองหรือแหล่งข้อมูลยังขัดกัน ตอนนี้ทุกหลักสูตรอยู่ในสถานะยืนยันแล้ว</p>
    <p>รอบอัปเดต ${esc(D.updated)} ตรวจรายชื่อหลักสูตร วิชาเอก ศูนย์ที่เรียน และค่าเรียนของทั้ง 6 หลักสูตรกับแหล่งทางการโดยตรง ค่าเรียนเปลี่ยนตามปีที่เข้าเรียน ตัวเลขในเว็บนี้จึงระบุรุ่นที่ใช้ไว้ทุกครั้ง</p>
    <h2>ค่าเรียนล่าสุด</h2>
    <div class="feetab"><table><colgroup><col class="c1"><col class="c2"><col class="c3"><col class="c4"></colgroup><thead><tr><th scope="col">หลักสูตร</th><th scope="col">ต่อเทอม</th><th scope="col">รวมโดยประมาณ</th><th scope="col">ใช้กับ</th></tr></thead><tbody>${D.programs.map(p => `<tr><th scope="row"><span class="code sm">${LINES[p.id].code}</span>${esc(LINES[p.id].nm)}</th><td data-l="ต่อเทอม"><b>${esc(p.feeTerm)}</b></td><td data-l="รวม">${esc(p.feeTotal)}</td><td data-l="ใช้กับ">${esc(p.feeFor)}</td></tr>`).join("")}</tbody></table></div>
    <p class="small muted">ภาคปกติ (บช.บ., บธ.บ. และช่วง ป.ตรี ของ IBMP) จ่ายอัตราเหมาจ่ายของคณะตามประกาศ มธ. ส่วน BBA และ BBM ใช้อัตราของหลักสูตรนานาชาติแต่ละหลักสูตร ผู้ที่ไม่ใช่สัญชาติไทยในภาคปกติจ่ายค่าบำรุงเพิ่ม 9,913 บาท/เทอม ยังไม่รวมค่าหอ ค่าเดินทาง และค่าใช้จ่ายส่วนตัว</p>
    <h2>แบบสำรวจคิดคะแนนยังไง</h2>
    <p>แบบสำรวจมี ${totalQ} ข้อ แบ่งเป็น ชีวิตจริง ${D.reality.length} ข้อ งานจริง ${D.tasks.length} ข้อ (${FK.length} ด้าน ด้านละ 3 งาน) โจทย์สถานการณ์ ${D.scenarios.length} ข้อ ทักษะ ${D.skills.length} ข้อ และคุณค่าอีกไม่เกิน 3 ข้อ คะแนนพื้นฐานของแต่ละสาขาเต็ม 100 มาจาก 3 ส่วน</p>
    <ul>
      <li><b>ความชอบงานจริงของสาขานี้ (35):</b> ค่าเฉลี่ยคะแนนที่คุณให้กับงานของด้านนั้น (80%) รวมกับตัวเลือกในโจทย์ที่สะท้อนด้านนั้น (20%)</li>
      <li><b>ชอบมากกว่างานด้านอื่นแค่ไหน (35):</b> เทียบด้านนั้นกับด้านที่คุณชอบน้อยที่สุดและมากที่สุดของตัวเอง ส่วนนี้ทำให้คนที่ให้คะแนนสูงทุกข้อไม่ได้ผลสูงทุกสาขา</li>
      <li><b>สไตล์และทักษะเข้ากัน (30):</b> ความคล้ายของรูปทรงโปรไฟล์ 10 มิติ (${DK.map(k => esc(D.dims[k].short)).join(" · ")}) กับน้ำหนักมิติของสาขา หลังหักค่าเฉลี่ยของตัวเองออก (centered cosine) ทักษะมีน้ำหนัก 0.6 เท่าของความชอบ</li>
    </ul>
    <p>จากนั้นปรับด้วยข้อจำกัดชีวิตจริงและคุณค่าที่เลือก แล้วจำกัดคะแนนไว้ที่ 1–99</p>
    <ul>
      <li>ภาษา: อยากเรียนไทยแต่หลักสูตรเป็นอินเตอร์ −30 · ยังไม่มั่นใจภาษาอังกฤษ −8 · พร้อมเรียนภาษาอังกฤษ +3 · ทักษะอังกฤษต่ำ −6</li>
      <li>งบ: ภาคไทยเท่านั้นกับหลักสูตรราวล้านบาท −30 · งบระดับกลาง −6</li>
      <li>ระยะเวลา: อยากจบเร็วกับ 3.5 ปี +6 · กับ 5 ปี −12 · ตั้งใจ 4 ปีกับ 5 ปี −7 · อยากได้โทกับหลักสูตรควบ +10</li>
      <li>ศูนย์ที่ไม่ตรงกับที่อยากเรียน −5</li>
      <li>ความชัดเจน: ยังไม่รู้เลยกับหลักสูตรที่ไม่มีเอก +7 · เลือกเอกทีหลังได้ +4 · ต้องล็อกสายตอนสมัคร −4 (และปรับกลับกันเล็กน้อยสำหรับคนที่รู้ทางแล้ว)</li>
      <li>คุณค่าที่เลือก: สาขาที่ตอบโจทย์ +3 ต่อข้อ</li>
    </ul>
    <h2>ความมั่นใจของผล</h2>
    <p>ผลได้ระดับ “สูง” เมื่อตอบข้อที่ใช้คำนวณอย่างน้อย 85% ความชอบรายด้านต่างกันพอ (ส่วนเบี่ยงเบนมาตรฐานอย่างน้อย 0.15) และอันดับ 1 นำอันดับ 2 อย่างน้อย 4% (ถ้าอันดับ 1 และ 2 เป็นงานด้านเดียวกันต่างกันแค่หลักสูตร จะวัดระยะห่างกับทางแรกที่เป็นงานคนละด้านแทน) ได้ “ต่ำ” เมื่อตอบไม่ถึงครึ่ง หรือให้คะแนนทุกด้านแทบเท่ากัน ที่เหลือเป็น “ปานกลาง”</p>
    <h2>ข้อจำกัด</h2>
    <p>แบบสำรวจนี้ไม่ใช่แบบทดสอบทางจิตวิทยาที่ผ่านการรับรอง งานจริงและน้ำหนักของแต่ละสาขามาจากการวิเคราะห์เนื้อหาที่เรียนและลักษณะงาน ไม่ได้มาจากข้อมูลนักศึกษาจริง ให้ใช้เป็นจุดเริ่มต้นในการคิด แล้วพิสูจน์ด้วยการลงมือทำ</p>
    <p>คำตอบทั้งหมดเก็บไว้ในเบราว์เซอร์ของคุณเท่านั้น ไม่มีการส่งไปที่ไหน ลบได้ทุกเมื่อด้วยปุ่ม <button type="button" class="lnk" data-reset-open>รีเซ็ต ลบข้อมูลทั้งหมด</button></p>
    <h2>แหล่งข้อมูล</h2>
    <ul>${D.sources.map(([n, u]) => `<li>${ext(u, n)}</li>`).join("")}</ul>
    <p class="muted small">อัปเดตข้อมูลล่าสุด ${esc(D.updated)}</p>
    </div>
  </div></section>`;
}

/* ---------- dialog ---------- */
const dlg = $("#dlg");
function openDlg(html) {
  $("#dlgBody").innerHTML = html;
  if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", ""); }
}
const closeDlg = () => { if (dlg.open) dlg.close ? dlg.close() : dlg.removeAttribute("open"); };
$("#dlgClose").addEventListener("click", closeDlg);
dlg.addEventListener("click", e => { if (e.target === dlg) closeDlg(); });
function askReset() {
  openDlg(`<h2 id="dlgTitle">ลบข้อมูลทั้งหมด?</h2>
    <p>คำตอบที่ทำไว้ ${totalDone()} ข้อ รายการเปรียบเทียบ ตัวกรอง และเช็กลิสต์แผน 4 สัปดาห์ จะถูกลบออกจากเครื่องนี้ทั้งหมด และกู้คืนไม่ได้</p>
    <div class="row"><button type="button" class="btn danger" data-doreset>${icon("reset")}ลบทั้งหมด</button><button type="button" class="btn" data-close>ยกเลิก</button></div>`);
}
function doReset() {
  S = blank();
  try { localStorage.removeItem(KEY); } catch (e) {}
  closeDlg();
  toast("ลบข้อมูลทั้งหมดแล้ว");
  if (location.hash && location.hash !== "#") location.hash = ""; else render();
}

/* ---------- actions ---------- */
function toggleCmp(id) {
  if (S.cmp.includes(id)) S.cmp = S.cmp.filter(x => x !== id);
  else if (S.cmp.length >= 3) { toast("เทียบได้สูงสุด 3 ทาง เอาบางอันออกก่อน"); return; }
  else S.cmp = [...S.cmp, id];
  save();
  $$(`[data-cmp="${id}"]`).forEach(b => {
    const on = S.cmp.includes(id);
    b.setAttribute("aria-pressed", on);
    b.textContent = on ? "อยู่ในรายการเทียบ" : "+ เปรียบเทียบ";
  });
  toast(S.cmp.includes(id) ? `เพิ่มแล้ว (${S.cmp.length}/3) ดูได้ที่หน้าเปรียบเทียบ` : "เอาออกแล้ว");
}
function summary() {
  const R = scoreAll(), C = confidence(R), { list, fs } = R;
  const tf = FK.filter(f => fs.F[f] != null).sort((a, b) => fs.F[b] - fs.F[a]).slice(0, 3).map(f => D.fields[f].th);
  const plan = planWeeks(list).map(w => `- ${w.w}: ${w.h}`).join("\n");
  return `ผลสำรวจ TBS Major Match (เว็บไม่เป็นทางการ)\nความมั่นใจของผล: ${C.label}\n\nทางที่เข้ากับฉันที่สุด\n${list.slice(0, 5).map((x, i) => `${i + 1}. ${x.t.name} (${line(x.t).nm}) ${x.score}%`).join("\n")}\n\nงานที่ฉันชอบที่สุด: ${tf.join(", ")}\n\nแผน 4 สัปดาห์\n${plan}\n\n(ผลใช้เป็นจุดเริ่มต้นในการคิด ตรวจข้อมูลหลักสูตรล่าสุดกับคณะเสมอ)`;
}
function copySummary() {
  const text = summary();
  const fallback = () => {
    openDlg(`<h2 id="dlgTitle">คัดลอกสรุปผล</h2><p class="muted">เบราว์เซอร์ไม่อนุญาตให้คัดลอกอัตโนมัติ เลือกข้อความด้านล่างแล้วคัดลอกเองได้เลย</p><textarea class="copy" readonly aria-label="สรุปผล">${esc(text)}</textarea>`);
    const ta = $("textarea.copy"); ta.focus(); ta.select();
  };
  try { navigator.clipboard.writeText(text).then(() => toast("คัดลอกสรุปผลแล้ว"), fallback); } catch (e) { fallback(); }
}

const app = $("#app");
app.addEventListener("click", e => {
  const b = e.target.closest("[data-q],[data-val],[data-nav],[data-step],[data-cmp],[data-copy],[data-cmptop],[data-print],[data-f]");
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
    const y = $("#qmain").getBoundingClientRect().top + scrollY - 90;
    window.scrollTo({ top: Math.max(0, y), behavior: reduce ? "auto" : "smooth" }); return;
  }
  if (b.dataset.cmp) { toggleCmp(b.dataset.cmp); return; }
  if (b.hasAttribute("data-copy")) { copySummary(); return; }
  if (b.hasAttribute("data-print")) { window.print(); return; }
  if (b.hasAttribute("data-cmptop")) { S.cmp = scoreAll().list.slice(0, 3).map(x => x.t.id); save(); location.hash = "compare"; return; }
  if (b.dataset.f) {
    S.f = b.dataset.f; save();
    $$("[data-f]").forEach(x => x.setAttribute("aria-pressed", String(x.dataset.f === S.f)));
    $("#exlist").innerHTML = exList($("#q").value); return;
  }
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-reset-open],[data-doreset],[data-close]"); if (!b) return;
  if (b.hasAttribute("data-reset-open")) askReset();
  else if (b.hasAttribute("data-doreset")) doReset();
  else closeDlg();
});
app.addEventListener("input", e => { if (e.target.id === "q") $("#exlist").innerHTML = exList(e.target.value); });
app.addEventListener("change", e => {
  if (e.target.dataset.chk != null) {
    const k = e.target.dataset.chk;
    if (e.target.checked) S.done[k] = true; else delete S.done[k];
    save(); return;
  }
  if (e.target.dataset.pick == null) return;
  const v = e.target.value;
  if (v) [0, 1, 2].forEach(i => { const s = $("#c" + i); if (s !== e.target && s.value === v) s.value = ""; });
  S.cmp = [0, 1, 2].map(i => $("#c" + i).value).filter(Boolean); save();
  $("#ctable").innerHTML = cTable();
});

/* ---------- router ---------- */
const VIEWS = { home, quiz, result, explore, compare, about };
const TITLES = { home: "TBS Major Match", quiz: "ค้นหาตัวเอง · TBS Major Match", result: "ผลของฉัน · TBS Major Match", explore: "สำรวจสาขา · TBS Major Match", compare: "เปรียบเทียบ · TBS Major Match", about: "ข้อมูลและที่มา · TBS Major Match" };
function route() {
  const [r, a] = location.hash.slice(1).split("/");
  if (r === "m" && a && has(T, a)) return ["m", a];
  return [has(VIEWS, r) && r !== "home" ? r : "home"];
}
function render() {
  const [r, a] = route();
  const nav = r === "m" ? "explore" : r;
  document.body.dataset.route = r;
  $$("#tabs a, #dock a").forEach(x => { const on = x.dataset.r === nav; x.classList.toggle("on", on); if (on) x.setAttribute("aria-current", "page"); else x.removeAttribute("aria-current"); });
  closeDlg();
  app.innerHTML = r === "m" ? tpage(a) : VIEWS[r]();
  app.classList.remove("in"); void app.offsetWidth; app.classList.add("in");
  if (r === "quiz") updateLive();
  document.title = r === "m" ? `${T[a].name} · TBS Major Match` : TITLES[r];
}
window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); app.focus({ preventScroll: true }); });

function start(data) { load(data); render(); }
window.claude?.hot?.snapshot?.(() => S);
if (window.claude?.hot?.ready) window.claude.hot.ready(start); else start(window.claude?.hot?.data ?? null);
}

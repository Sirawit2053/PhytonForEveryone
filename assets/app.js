{
const D = window.MOEH;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (n, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const ext = (u, l) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}${icon("ext", "ic xs")}</a>`;
const TR = D.tracks;
const C = Object.fromEntries(D.courses.map(c => [c.c, c]));
const GL = { hr: "สาย HR", er: "สายผู้ประกอบการ", both: "ทั้งสองสาย" };

/* ---------- state (เก็บในเครื่องผู้ใช้เท่านั้น) ---------- */
const KEY = "moeh-guide-v1";
const blank = () => ({ track: "hr", cf: "all", car: "all", ans: {} });
let S = blank();
try {
  const d = JSON.parse(localStorage.getItem(KEY) || "null");
  if (d && typeof d === "object") {
    if (d.track === "hr" || d.track === "er") S.track = d.track;
    if (["all", "hr", "er", "el", "core"].includes(d.cf)) S.cf = d.cf;
    if (["all", "hr", "er"].includes(d.car)) S.car = d.car;
    if (d.ans && typeof d.ans === "object") D.quiz.forEach((_, i) => { const v = d.ans[i]; if (Number.isInteger(v) && v >= 0 && v <= 4) S.ans[i] = v; });
  }
} catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const seg = (name, cur, opts) => `<div class="seg" role="group" aria-label="${esc(name)}">${opts.map(([v, l]) =>
  `<button type="button" data-seg="${name}" data-v="${v}" aria-pressed="${cur === v}">${l}</button>`).join("")}</div>`;
const trackSeg = () => seg("track", S.track, [["hr", "สาย HR"], ["er", "สายผู้ประกอบการ"]]);
const head = (id, no, title, sub = "") => `<header class="sh"><span class="no" aria-hidden="true">${no}</span><div><h2 id="${id}-h">${title}</h2>${sub ? `<p>${sub}</p>` : ""}</div></header>`;

/* ---------- sections ---------- */
function hero() {
  return `<section class="hero" id="top"><div class="wrap hero-in">
    <div class="hero-t">
      <p class="kick">${icon("info", "ic xs")}คู่มือไม่เป็นทางการ · คณะพาณิชยศาสตร์และการบัญชี มธ.</p>
      <h1><span class="big">MOEH</span><span class="full">การบริหารองค์การ การประกอบการ และทรัพยากรมนุษย์</span></h1>
      <p class="en">Organization, Entrepreneurship and Human Resource Management</p>
      <p class="lead">วิชาเอกที่สอนเรื่องที่ยากที่สุดในธุรกิจ คือ “คน” และ “การสร้างธุรกิจ” เลือกได้ว่าจะลงลึกสาย HR หรือสายผู้ประกอบการ ทุกอย่างในหน้านี้เรียบเรียงจากเล่มหลักสูตรฉบับปรับปรุง 2566 และเว็บไซต์ของคณะ</p>
      <div class="row"><a class="btn pri" href="#what">เริ่มอ่าน${icon("arrow")}</a><a class="btn ghost" href="#quiz">เช็กว่าเหมาะไหม</a></div>
    </div>
    <figure class="venn" aria-label="แผนภาพวงกลมสามวง O E H ซ้อนกัน และ MOEH อยู่ตรงกลาง">
      <svg viewBox="0 20 400 330" role="img" aria-hidden="true">
        <circle class="c o" cx="148" cy="140" r="112"/><circle class="c e" cx="252" cy="140" r="112"/><circle class="c h" cx="200" cy="230" r="112"/>
        <text x="98" y="112" class="vl">O</text><text x="302" y="112" class="vl">E</text><text x="200" y="292" class="vl">H</text>
        <text x="98" y="140" class="vs">องค์การ</text><text x="302" y="140" class="vs">ประกอบการ</text><text x="200" y="318" class="vs">คน</text>
        <circle cx="200" cy="170" r="36" class="core"/><text x="200" y="176" class="vc">MOEH</text>
      </svg>
    </figure>
  </div>
  <div class="wrap"><dl class="facts">${D.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd><dd class="s">${esc(f.s)}</dd></div>`).join("")}</dl></div>
  </section>`;
}

function what() {
  return `<section class="sec" id="what" aria-labelledby="what-h"><div class="wrap">
    ${head("what", "01", "MOEH คืออะไร", "สามเรื่องที่ซ้อนกันอยู่ในวิชาเอกเดียว สาขาเองบอกว่าเน้นด้านการประกอบการ")}
    <div class="pillars">${D.pillars.map((p, i) => `<article class="pil ${p.id}"><span class="pl">${p.l}</span><h3>${esc(p.th)}</h3><p class="pe">${esc(p.t)}</p><p>${esc(p.d)}</p></article>`).join("")}</div>
    <div class="split">
      <div><h3 class="h3">จุดเด่นที่สาขาระบุ</h3><ol class="num">${D.highlights.map(h => `<li>${esc(h)}</li>`).join("")}</ol></div>
      <div><h3 class="h3">คุณสมบัติที่สาขาบอกว่าเหมาะ</h3><ul class="quals">${D.quals.map(q => `<li><span>${esc(q.t)}</span><small>${esc(q.e)}</small></li>`).join("")}</ul></div>
    </div>
    <h3 class="h3">เรียนแบบไหน</h3>
    <div class="methods">${D.methods.map(m => `<div><b>${esc(m.t)}</b><small>${esc(m.e)}</small><p>${esc(m.d)}</p></div>`).join("")}</div>
  </div></section>`;
}

function tracks() {
  const card = k => { const t = TR[k]; return `<article class="tk ${k}">
    <p class="tk-tag">${k === "hr" ? icon("people") : icon("spark")}กลุ่มวิชาที่ ${k === "hr" ? 1 : 2}</p>
    <h3>${esc(t.nm)}</h3><p class="tk-en">${esc(t.en)}</p>
    <p class="tk-pitch">${esc(t.pitch)}</p>
    <dl class="tk-cr"><div><dt>เอกบังคับ</dt><dd>${t.req}<small>หน่วยกิต</small></dd></div><div><dt>เอกเลือก</dt><dd>${t.mel}<small>หน่วยกิต</small></dd></div></dl>
    <h4>เหมาะกับคนที่</h4><ul class="dots">${t.you.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <h4>งานจริงหน้าตาแบบนี้</h4><ul class="dots">${t.daily.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
    <p class="tk-end"><b>จบไปเป็น</b> ${esc(t.end)}</p></article>`; };
  const shared = D.courses.filter(c => c.g === "both").map(c => c.c);
  return `<section class="sec alt" id="tracks" aria-labelledby="tracks-h"><div class="wrap">
    ${head("tracks", "02", "สองสายให้เลือก", "ต้องเลือก 1 กลุ่มวิชาในวิชาเอก และกลุ่มที่เลือกจะขึ้นใน Transcript")}
    <div class="tks">${card("hr")}${card("er")}</div>
    <div class="shared"><p><b>เรียนร่วมกันทั้งสองสาย</b> ${shared.map(c => `<span class="cc">${c}</span> ${esc(C[c].n)}`).join(" · ")}</p></div>
  </div></section>`;
}

function structure() {
  const st = D.structure[S.track], total = st.reduce((a, x) => a + x.c, 0);
  return `<section class="sec" id="structure" aria-labelledby="structure-h"><div class="wrap">
    ${head("structure", "03", "โครงสร้าง 135 หน่วยกิต", "ต้องเรียนรวมไม่น้อยกว่า 135 หน่วยกิต ตลอด 4 ปี")}
    ${trackSeg()}
    <div class="bar" role="img" aria-label="${esc(st.map(x => x.t + " " + x.c + " หน่วยกิต").join(", "))}">${st.map(x => `<span class="b-${x.k} ${S.track}" style="flex:${x.c}"><b>${x.c}</b></span>`).join("")}</div>
    <ul class="legend">${st.map(x => `<li><i class="b-${x.k} ${S.track}"></i><span>${esc(x.t)}</span><b>${x.c}</b></li>`).join("")}<li class="tot"><span>รวม</span><b>${total}</b></li></ul>
    <div class="split">
      <div><h3 class="h3">กติกาที่ต้องรู้</h3><ul class="dots">${D.rules.map(r => `<li>${esc(r)}</li>`).join("")}</ul></div>
      <div><h3 class="h3">วิชาโทหรือวิชาเลือก 18 หน่วยกิต</h3><p class="muted">เลือกเรียนวิชาโทสาขาไหนก็ได้ที่เปิดใน มธ. หรือเรียนวิชาเลือกที่หลักสูตรกำหนดให้${esc(TR[S.track].short)}:</p>
        <div class="chips">${D.outside[S.track].map(([c, n]) => `<span><b>${c}</b> ${esc(n)}</span>`).join("")}</div></div>
    </div>
    <div class="split">
      <details class="dd"><summary>วิชาแกนร่วมบังคับ 45 หน่วยกิต (ทุกเอกเรียนเหมือนกัน)${icon("down")}</summary><ul class="clist">${D.core.map(([c, n]) => `<li><span class="cc">${c}</span>${esc(n)}</li>`).join("")}</ul></details>
      <details class="dd"><summary>วิชาศึกษาทั่วไป 30 หน่วยกิต${icon("down")}</summary><ul class="clist">${D.ge.map(([c, n]) => `<li><span class="cc">${c}</span>${esc(n)}</li>`).join("")}</ul></details>
    </div>
  </div></section>`;
}

function courseCard(c) {
  const g = c.g === "core" ? "วิชาแกน" : GL[c.g];
  const t = c.t === "req" ? "เอกบังคับ" : c.t === "el" ? "เอกเลือก" : "วิชาแกน";
  return `<details class="course g-${c.g}" data-c="${c.c}"><summary>
      <span class="cc">${c.c}</span><span class="cn"><b>${esc(c.n)}</b><small>${esc(c.e)}</small></span>
      <span class="ctags"><span class="tg t-${c.t}">${t}</span>${c.g !== "core" ? `<span class="tg">${g}</span>` : ""}${c.intern ? '<span class="tg">ฝึกงาน</span>' : ""}</span>${icon("down")}</summary>
    <div class="cbody"><p>${esc(c.d)}</p>
      <p class="meta"><span>${esc(c.th)}</span><span>3 หน่วยกิต</span>${c.pre ? `<span>ต้องสอบได้ ${c.pre} ก่อน</span>` : ""}</p>
      ${c.note ? `<p class="cnote">${esc(c.note)}</p>` : ""}</div></details>`;
}
function courseList() {
  const q = ($("#cq") && $("#cq").value || "").trim().toLowerCase();
  const ok = c => (S.cf === "all" || (S.cf === "core" ? c.g === "core" : S.cf === "el" ? c.t === "el" : c.t === "req" && (c.g === S.cf || c.g === "both")))
    && (!q || [c.c, c.th, c.n, c.e, c.d].join(" ").toLowerCase().includes(q));
  const list = D.courses.filter(ok);
  return list.length ? `<p class="count">${list.length} วิชา</p>${list.map(courseCard).join("")}` : `<p class="empty">ไม่พบวิชาที่ตรงกับ “${esc(q)}”</p>`;
}
function courses() {
  return `<section class="sec alt" id="courses" aria-labelledby="courses-h"><div class="wrap">
    ${head("courses", "04", `รายวิชาทั้งหมดของ MOEH (${D.courses.length} วิชา)`, "แตะแต่ละวิชาเพื่ออ่านว่าเรียนอะไร คำอธิบายเรียบเรียงจากเล่มหลักสูตร ทุกวิชา 3 หน่วยกิต")}
    <div class="tools">${seg("cf", S.cf, [["all", "ทั้งหมด"], ["hr", "บังคับสาย HR"], ["er", "บังคับสายผู้ประกอบการ"], ["el", "เอกเลือก"], ["core", "วิชาแกน"]])}
      <label class="search">${icon("search")}<input id="cq" type="search" placeholder="ค้นหา เช่น ค่าตอบแทน, โค้ช, startup" aria-label="ค้นหารายวิชา"></label></div>
    <div id="clist" class="clist2">${courseList()}</div>
  </div></section>`;
}

function plan() {
  const p = D.plan[S.track], code = /^(HR|ER)\d{3}/;
  return `<section class="sec" id="plan" aria-labelledby="plan-h"><div class="wrap">
    ${head("plan", "05", "เรียนปีไหน เรียนอะไร", "แผนการเรียนที่เล่มหลักสูตรแนะนำ วิชาของ MOEH ไฮไลต์ไว้ ปีจริงอาจต่างตามการลงทะเบียนของแต่ละคน")}
    ${trackSeg()}
    <ol class="years">${[1, 2, 3, 4].map(y => `<li class="yr"><h3><span>ปี</span>${y}</h3>${p.filter(x => x.y === y).map(x => `<div class="sem"><p class="sm">ภาค ${x.s} <small>${x.cr} หน่วยกิต</small></p><ul>${x.items.map(i => {
      const m = i.match(code); const mine = m && C[m[0]] && C[m[0]].g !== "core";
      return `<li class="${mine ? "mine " + S.track : m ? "core" : ""}">${esc(i)}</li>`; }).join("")}</ul></div>`).join("")}</li>`).join("")}</ol>
  </div></section>`;
}

function careerCard(k) {
  return `<details class="car g-${k.g}"><summary><span class="cn"><b>${esc(k.n)}</b><small>${esc(k.th)}</small></span>
      <span class="ctags">${k.src === "tbs" ? '<span class="tg off">อยู่ในรายการของสาขา</span>' : '<span class="tg">สรุปจากลักษณะงาน</span>'}</span>${icon("down")}</summary>
    <div class="cbody"><p>${esc(k.d)}</p>
      <h4>วันๆ ทำอะไร</h4><ul class="dots">${k.day.map(x => `<li>${esc(x)}</li>`).join("")}</ul>
      <h4>วิชาที่ได้ใช้</h4><p class="uses">${k.uses.map(c => `<span class="cc">${c}</span>${C[c] ? esc(C[c].n) : esc((D.core.find(x => x[0] === c) || ["", ""])[1])}`).join("")}</p>
      <h4>เติบโตไปเป็น</h4><p>${esc(k.grow)}</p></div></details>`;
}
function careerList() {
  const l = D.careers.filter(k => S.car === "all" || k.g === S.car || k.g === "both");
  return l.map(careerCard).join("");
}
function careers() {
  return `<section class="sec alt" id="careers" aria-labelledby="careers-h"><div class="wrap">
    ${head("careers", "06", "จบแล้วทำอะไร", "งานที่ติดป้าย “อยู่ในรายการของสาขา” มาจากเว็บของสาขาเอง ส่วนที่เหลือเป็นงานที่ใช้ความรู้ MOEH ตรงๆ สรุปจากลักษณะงาน")}
    ${seg("car", S.car, [["all", "ทุกสาย"], ["hr", "สาย HR"], ["er", "สายผู้ประกอบการ"]])}
    <div id="carl" class="cars">${careerList()}</div>
    <h3 class="h3">เส้นทางที่สาขาวางไว้</h3>
    <div class="ladder"><div><p class="lv">ระดับปฏิบัติการ</p><ol>${D.ladder.op.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>${icon("arrow", "ic lad")}<div><p class="lv">ระดับบริหาร</p><ol>${D.ladder.mg.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div></div>
  </div></section>`;
}

function extras() {
  return `<section class="sec" id="extras" aria-labelledby="extras-h"><div class="wrap">
    ${head("extras", "07", "นอกห้องเรียน", "ทักษะและใบรับรองเสริม (ไม่บังคับ และไม่ได้อยู่ในหลักสูตร) กิจกรรมจริงของสาขา และวิชาโทสำหรับคนเอกอื่น")}
    <div class="xgrid">${D.extras.map(x => `<div class="x g-${x.g}"><b>${esc(x.t)}</b><small>${esc(x.by)}</small><p>${esc(x.d)}</p></div>`).join("")}</div>
    <div class="split">
      <div><h3 class="h3">กิจกรรมจริงของสาขา</h3><ul class="life">${D.life.map(l => `<li><b>${esc(l.t)}</b><p>${esc(l.d)}</p></li>`).join("")}</ul></div>
      <div><h3 class="h3">เรียน MOEH เป็นวิชาโท</h3>${D.minor.map(m => `<div class="mn"><b>${esc(m.t)}</b><p><span>นักศึกษาคณะพาณิชย์ฯ</span>${esc(m.tbs)}</p><p><span>นักศึกษาคณะอื่น</span>${esc(m.out)}</p></div>`).join("")}</div>
    </div>
  </div></section>`;
}

/* ---------- quiz ---------- */
function quizResult() {
  const n = Object.keys(S.ans).length;
  if (n < D.quiz.length) return `<p class="qhint">ตอบแล้ว ${n} จาก ${D.quiz.length} ข้อ ตอบครบแล้วผลจะขึ้นตรงนี้</p>`;
  const avg = l => { const ix = D.quiz.map((q, i) => q.l === l ? i : -1).filter(i => i >= 0); return ix.reduce((s, i) => s + S.ans[i], 0) / (ix.length * 4); };
  const hr = avg("hr"), er = avg("er"), o = avg("o"), x = avg("x");
  const fit = Math.round(Math.max(0, Math.min(1, (hr + er + o) / 3 * 1.15 - Math.max(0, x - 0.5) * 0.4)) * 100);
  const lean = hr - er > 0.12 ? "hr" : er - hr > 0.12 ? "er" : "mid";
  const lv = fit >= 70 ? ["เข้ากับ MOEH ค่อนข้างมาก", "ลองอ่านรายวิชาของสายที่เอียงไปให้ละเอียด แล้วหาโอกาสคุยกับรุ่นพี่"] : fit >= 50 ? ["เข้ากับ MOEH พอสมควร", "ยังมีบางด้านที่ไม่ใช่ตัวคุณ ลองดูเอกอื่นใน บธ.บ. เทียบด้วย หรือพิจารณาเรียน MOEH เป็นเอกคู่หรือวิชาโท"] : ["อาจไม่ใช่ทางหลักของคุณ", "MOEH เน้นเรื่องคนและการสร้างธุรกิจ ถ้าคุณชอบงานเทคนิคที่วัดผลชัด เอกอื่นอาจเหมาะกว่า หรือเรียน MOEH เป็นวิชาโทเสริมก็ได้"];
  const bar = (l, v, cls) => `<div class="qb"><span>${l}</span><span class="qbar"><i class="${cls}" style="width:${Math.round(v * 100)}%"></i></span><b>${Math.round(v * 100)}</b></div>`;
  return `<div class="qres">
    <div class="qr-top"><div class="qr-fit"><b>${fit}<small>%</small></b><span>ความเข้ากันกับ MOEH</span></div>
      <div><h3>${lv[0]}</h3><p>${lean === "mid" ? "คุณชอบทั้งเรื่องคนและการสร้างธุรกิจพอๆ กัน ทั้งสองสายไปได้ ลองเลือกจากอาชีพที่อยากทำ" : `คุณเอียงไปทาง<b>${TR[lean].short}</b> (${esc(TR[lean].nm)})`}</p><p class="muted">${lv[1]}</p></div></div>
    ${bar("เรื่องคน (H)", hr, "h")}${bar("การสร้างธุรกิจ (E)", er, "e")}${bar("การนำและองค์การ (O)", o, "o")}
    <p class="small muted">นี่เป็นแบบสำรวจสั้นๆ เพื่อให้คิดต่อ ไม่ใช่แบบทดสอบที่ผ่านการรับรอง</p>
  </div>`;
}
function quiz() {
  return `<section class="sec ink" id="quiz" aria-labelledby="quiz-h"><div class="wrap">
    ${head("quiz", "08", "เช็กตัวเองว่าเข้ากับ MOEH ไหม", "12 ข้อ ใช้เวลาราว 2 นาที คำตอบเก็บในเครื่องของคุณเท่านั้น")}
    <div class="qwrap"><ol class="qlist">${D.quiz.map((q, i) => `<li><p>${esc(q.q)}</p><div class="sc" role="group" aria-label="${esc(q.q)}">${D.scale.map((l, v) =>
      `<button type="button" data-q="${i}" data-v="${v}" aria-pressed="${S.ans[i] === v}">${l}</button>`).join("")}</div></li>`).join("")}</ol>
      <aside class="qside"><div id="qres">${quizResult()}</div><button type="button" class="btn line" data-reset>${icon("reset")}ล้างคำตอบ</button></aside></div>
  </div></section>`;
}

function prep() {
  return `<section class="sec" id="prep" aria-labelledby="prep-h"><div class="wrap">
    ${head("prep", "09", "เตรียมตัวทีละช่วง", "คำแนะนำสรุปจากโครงสร้างหลักสูตรและลักษณะงาน")}
    <ol class="prep">${D.prep.map(p => `<li><h3>${esc(p.t)}</h3><ul class="dots">${p.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul></li>`).join("")}</ol>
  </div></section>`;
}
function faq() {
  return `<section class="sec alt" id="faq" aria-labelledby="faq-h"><div class="wrap narrow">
    ${head("faq", "10", "คำถามที่คนสงสัย", "ตอบตรงๆ ไม่อวย")}
    ${D.truths.map(t => `<details class="dd faq"><summary>${esc(t.q)}${icon("down")}</summary><p>${esc(t.a)}</p></details>`).join("")}
  </div></section>`;
}
function fee() {
  const f = D.fee;
  return `<section class="sec" id="fee" aria-labelledby="fee-h"><div class="wrap">
    ${head("fee", "11", "ค่าเรียนและการสมัคร", "MOEH เป็นวิชาเอกในหลักสูตรบริหารธุรกิจบัณฑิต (ภาษาไทย) ศูนย์รังสิต")}
    <div class="feebox"><div class="fb-n"><b>${esc(f.term.split(" ")[0])}</b><span>บาท/เทอม</span></div>
      <div><p><b>${esc(f.total)}</b> · ใช้กับ${esc(f.for)}</p><p class="muted">${esc(f.note)}</p><p class="muted">${esc(f.seats)}</p></div></div>
    <div class="split">
      <div><h3 class="h3">สมัครยังไง</h3><p>สมัครเข้าหลักสูตรบริหารธุรกิจบัณฑิต (ภาษาไทย) ผ่านระบบ TCAS ของ มธ. แล้วเลือกวิชาเอก MOEH และกลุ่มวิชาตามเกณฑ์ของคณะ เกณฑ์รับ รอบสมัคร และช่วงเวลาเลือกวิชาเอกเปลี่ยนได้ทุกปี ให้เช็กประกาศล่าสุดเสมอ</p>
        <p class="links">${ext("https://tuadmissions.in.th/", "งานรับเข้า มธ. (TCAS)")}${ext("https://tbs.tu.ac.th/undergraduate-degree-thai-programs/", "หลักสูตรภาษาไทยของคณะ")}</p></div>
      <div id="sources"><h3 class="h3">แหล่งข้อมูล</h3><ul class="srcs">${D.sources.map(([n, u]) => `<li>${ext(u, n)}</li>`).join("")}</ul><p class="small muted">อัปเดตล่าสุด ${esc(D.updated)}</p></div>
    </div>
  </div></section>`;
}

/* ---------- render + events ---------- */
const app = $("#app");
function render() {
  app.innerHTML = hero() + what() + tracks() + structure() + courses() + plan() + careers() + extras() + quiz() + prep() + faq() + fee();
  spy();
}
function rerender(id, fn) { const el = $("#" + id); if (el) el.outerHTML = fn(); }

app.addEventListener("click", e => {
  const b = e.target.closest("[data-seg],[data-q],[data-reset]"); if (!b) return;
  if (b.dataset.seg) {
    const k = b.dataset.seg, v = b.dataset.v;
    if (k === "track") { S.track = v; save(); rerender("structure", structure); rerender("plan", plan); spy(); }
    if (k === "cf") { S.cf = v; save(); $$('[data-seg="cf"]').forEach(x => x.setAttribute("aria-pressed", String(x.dataset.v === v))); $("#clist").innerHTML = courseList(); }
    if (k === "car") { S.car = v; save(); $$('[data-seg="car"]').forEach(x => x.setAttribute("aria-pressed", String(x.dataset.v === v))); $("#carl").innerHTML = careerList(); }
    const again = $(`[data-seg="${k}"][data-v="${v}"]`); if (again && k === "track") again.focus({ preventScroll: true });
    return;
  }
  if (b.dataset.q != null) {
    const i = +b.dataset.q, v = +b.dataset.v; S.ans[i] = v; save();
    $$(`[data-q="${i}"]`).forEach(x => x.setAttribute("aria-pressed", String(+x.dataset.v === v)));
    $("#qres").innerHTML = quizResult(); return;
  }
  if (b.hasAttribute("data-reset")) {
    if (!Object.keys(S.ans).length) return;
    if (!confirm("ล้างคำตอบแบบเช็กตัวเองทั้งหมด?")) return;
    S.ans = {}; save(); $$("[data-q]").forEach(x => x.setAttribute("aria-pressed", "false")); $("#qres").innerHTML = quizResult();
  }
});
app.addEventListener("input", e => { if (e.target.id === "cq") $("#clist").innerHTML = courseList(); });

/* ไฮไลต์เมนูตามหัวข้อที่กำลังอ่าน */
let io;
function spy() {
  if (!("IntersectionObserver" in window)) return;
  if (io) io.disconnect();
  const links = $$("#nav a");
  io = new IntersectionObserver(es => es.forEach(en => {
    if (!en.isIntersecting) return;
    links.forEach(a => { const on = a.getAttribute("href") === "#" + en.target.id; a.classList.toggle("on", on); if (on) { a.setAttribute("aria-current", "true"); const n = $("#nav"); if (n.scrollWidth > n.clientWidth) n.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(a => { const s = $(a.getAttribute("href")); if (s) io.observe(s); });
}
render();
if (location.hash) { const t = $(location.hash); if (t) t.scrollIntoView(); }
}

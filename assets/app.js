{
const D = window.BBM;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = (n, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const ext = (u, l) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(l)}${icon("ext", "ic xs")}</a>`;
const money = n => n.toLocaleString("en-US");
const G = Object.fromEntries(D.groups.map(g => [g.id, g]));
const gc = id => `var(--g-${id})`;

/* ---------- dates (local, no UTC parsing) ---------- */
const MO = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const now = new Date();
const TODAY = new Date(now.getFullYear(), now.getMonth(), now.getDate());
const mk = a => new Date(a[0], a[1] - 1, a[2]);
const isRange = v => Array.isArray(v[0]);
const span = v => isRange(v) ? [mk(v[0]), mk(v[1])] : [mk(v), mk(v)];
const be = d => d.getFullYear() + 543;
const fd = d => `${d.getDate()} ${MO[d.getMonth()]} ${be(d)}`;
const fv = v => {
  const [a, b] = span(v);
  if (+a === +b) return fd(a);
  if (a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear()) return `${a.getDate()}–${b.getDate()} ${MO[b.getMonth()]} ${be(b)}`;
  return `${fd(a)} – ${fd(b)}`;
};
const days = (a, b) => Math.round((b - a) / 864e5);
const stD = (a, b) => {
  if (TODAY < a) { const n = days(TODAY, a); return { k: "soon", t: n === 1 ? "พรุ่งนี้" : `อีก ${n} วัน` }; }
  if (TODAY > b) return { k: "done", t: "ผ่านแล้ว" };
  const left = days(TODAY, b);
  return { k: "live", t: +a === +b || left === 0 ? "วันนี้" : `เปิดอยู่ เหลือ ${left + 1} วัน` };
};
const status = v => stD(...span(v));
const toA = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()];
const fD = (a, b) => fv(+a === +b ? toA(a) : [toA(a), toA(b)]);
const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- state, kept only in this browser ---------- */
const KEY = "bbm-guide-v1";
const CO = D.fees.cohorts.map(c => c.id);
function sanS(d) {
  const o = { g: "all", ck: {}, nat: "th", co: "70", su: 0 };
  if (d && typeof d === "object") {
    if (d.g === "all" || (typeof d.g === "string" && Object.prototype.hasOwnProperty.call(G, d.g))) o.g = d.g;
    if (d.nat === "th" || d.nat === "in") o.nat = d.nat;
    if (CO.includes(d.co)) o.co = d.co;
    if (Number.isInteger(d.su) && d.su >= 0 && d.su <= 4) o.su = d.su;
    if (d.ck && typeof d.ck === "object") D.checklist.forEach(([id]) => { if (d.ck[id] === true) o.ck[id] = true; });
  }
  return o;
}
const S = { q: "", ...sanS(null) };
try { Object.assign(S, sanS(JSON.parse(localStorage.getItem(KEY) || "null"))); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify({ g: S.g, ck: S.ck, nat: S.nat, co: S.co, su: S.su })); } catch (e) {} };

const head = (id, en, title, sub = "") => `<header class="sh"><h2 id="${id}-h"><small>${en}</small>${title}</h2>${sub ? `<p>${sub}</p>` : ""}</header>`;
const seg = (name, cur, opts, label) => `<div class="seg" role="group" aria-label="${esc(label)}">${opts.map(([v, l]) =>
  `<button type="button" data-seg="${name}" data-v="${esc(v)}" aria-pressed="${cur === v}">${esc(l)}</button>`).join("")}</div>`;

/* ---------- hero ---------- */
function nextEvent() {
  for (const [ri, rn] of [[1, "Inter Portfolio 1"], [2, "Inter Portfolio 2"]]) {
    for (const row of D.admit.sched) {
      const v = row[ri], [, b] = span(v);
      if (TODAY <= b) return { label: row[0], round: rn, v, st: status(v) };
    }
  }
  return null;
}
function cells() {
  let n = 0;
  return D.groups.map(g => Array.from({ length: g.cr }, () => `<i data-g="${g.id}" class="${S.g === g.id ? "hi" : ""}" style="--c:${gc(g.id)};--i:${n++}"></i>`).join("")).join("");
}
function hero() {
  const ev = nextEvent();
  const cd = ev ? `<aside class="cd" aria-label="กำหนดการถัดไป">
      <p class="lab"><i></i>${ev.st.k === "live" ? "เปิดอยู่ตอนนี้" : "กำหนดการถัดไป"} · ${esc(ev.round)}</p>
      <b>${esc(ev.st.k === "live" && ev.st.t !== "วันนี้" ? ev.st.t.replace("เปิดอยู่ ", "") : ev.st.t)}</b>
      <p><strong>${esc(ev.label)}</strong> ${esc(fv(ev.v))}</p>
      <div class="row"><a class="btn pri" href="#board">ดูปฏิทินทั้งหมด${icon("arrow")}</a></div>
    </aside>` : `<aside class="cd"><p class="lab"><i></i>รอบ 2570 ปิดแล้ว</p><p>รอประกาศรอบถัดไปที่ bbm.tbs.tu.ac.th</p></aside>`;
  return `<section class="hero" id="top" aria-labelledby="top-h"><div class="wrap">
    <div class="hero-top">
      <div>
        <p class="kick">${icon("info", "ic xs")}คู่มือไม่เป็นทางการ · คณะพาณิชยศาสตร์และการบัญชี มธ.</p>
        <h1 id="top-h">BBM Thammasat<span>Bachelor of Business Management, International Program</span></h1>
        <p class="th">${esc(D.name.th)}</p>
        <div class="row hero-cta"><button type="button" class="btn hot" data-go="train">${icon("flame")}เข้าโหมดฝึก FORWARD</button><a class="btn ghost" href="#scholarship">ดูทุนเรียนฟรี${icon("arrow")}</a><a class="btn ghost" href="${esc(D.seesolo.url)}" target="_blank" rel="noopener">${icon("bolt")}ห้องซ้อม Seesolo${icon("ext", "ic xs")}<span class="sr"> (เปิดแท็บใหม่)</span></a></div>
      </div>
      ${cd}
    </div>
    <div class="cg">
      <div class="cg-h"><b>120 หน่วยกิต ช่องละ 1 หน่วยกิต</b><span>แตะกลุ่มด้านล่างเพื่อดูในแผนภาพและรายวิชา</span></div>
      <div class="cells${S.g === "all" ? "" : " dim"}" id="cells" role="img" aria-label="หลักสูตร 120 หน่วยกิต แต่ละช่องคือ 1 หน่วยกิต: วิชาศึกษาทั่วไป 24 วิชาเฉพาะ 3 กลุ่ม กลุ่มละ 30 และวิชาเลือกเสรี 6">${cells()}</div>
      <div class="cleg" role="group" aria-label="เลือกกลุ่มวิชาเพื่อดูในแผนภาพและรายวิชา">${D.groups.map(g =>
        `<button type="button" data-g="${g.id}" aria-pressed="${S.g === g.id}" style="--c:${gc(g.id)}"><span class="sw"></span><b>${g.cr}</b><small>${esc(g.th)}</small></button>`).join("")}</div>
    </div>
    <dl class="facts">${D.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}<small>${esc(f.s)}</small></dd></div>`).join("")}</dl>
  </div></section>`;
}

/* ---------- about ---------- */
const PIC = {
  proj: `<rect x="8" y="14" width="30" height="30" rx="4" fill="var(--sky2)"/><rect x="14" y="8" width="30" height="30" rx="4" fill="var(--co)"/><path d="M21 23h16M21 29h10" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
  data: `<rect x="6" y="6" width="40" height="40" rx="8" fill="var(--sky)"/><rect x="13" y="28" width="6" height="11" rx="1.5" fill="var(--sky2)"/><rect x="23" y="20" width="6" height="19" rx="1.5" fill="var(--g-da)"/><rect x="33" y="13" width="6" height="26" rx="1.5" fill="var(--co)"/><circle cx="36" cy="13" r="3.5" fill="var(--hot)"/>`,
  brief: `<rect x="8" y="16" width="36" height="26" rx="5" fill="var(--co)"/><path d="M19 16v-4a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v4" fill="none" stroke="var(--ink)" stroke-width="3"/><rect x="8" y="25" width="36" height="4" fill="var(--co-d)"/><rect x="23" y="23" width="6" height="8" rx="1.5" fill="var(--hot)"/>`,
  fast: `<rect x="6" y="20" width="40" height="12" rx="6" fill="var(--sky)"/><rect x="6" y="20" width="35" height="12" rx="6" fill="var(--co)"/><circle cx="41" cy="26" r="7" fill="var(--hot)"/><path d="M38 26h6M41.5 23l2.5 3-2.5 3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/>`
};
function about() {
  return `<section class="sec" id="about" aria-labelledby="about-h"><div class="wrap">
    ${head("about", "About the program", "BBM คืออะไร")}
    <div class="about">
      <div>
        <p class="lede">${esc(D.about[0])}</p>
        <ul class="ul" style="margin-top:20px">${D.about.slice(1).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        <dl class="names">
          <div><dt>ชื่อภาษาอังกฤษ</dt><dd>${esc(D.name.en)}</dd></div>
          <div><dt>ชื่อในประกาศมหาวิทยาลัย</dt><dd>${esc(D.name.th)}</dd></div>
          <div><dt>สังกัด</dt><dd>${esc(D.name.proj)}</dd></div>
          <div><dt>สถานะ</dt><dd>หลักสูตรใหม่ รุ่นแรก (รหัส 69) เข้าเรียนปีการศึกษา 2569 ยังไม่มีบัณฑิต</dd></div>
        </dl>
      </div>
      <div class="hl">${D.highlights.map(h => `<div class="panel"><svg class="pic" viewBox="0 0 52 52" aria-hidden="true">${PIC[h.i]}</svg><div><h3>${esc(h.t)}</h3><p>${esc(h.d)}</p></div></div>`).join("")}</div>
    </div>
  </div></section>`;
}

/* ---------- curriculum ---------- */
function courseList() {
  const q = S.q.trim().toLowerCase();
  const list = D.courses.filter(c => (S.g === "all" || c.g === S.g) && (!q || [c.n, c.d, c.code || "", c.note || "", G[c.g].th].join(" ").toLowerCase().includes(q)));
  $("#ccount").textContent = `${list.length} รายวิชา${S.g === "all" ? "" : ` ในกลุ่ม${G[S.g].th} (${G[S.g].cr} หน่วยกิต)`}`;
  $("#clist").innerHTML = list.length ? list.map(c => `<article class="course" style="--c:${gc(c.g)}">
      <div class="meta">${c.code ? `<span class="tag code">${esc(c.code)}</span>` : ""}<span class="tag">${esc(G[c.g].th)}</span>${c.star ? `<span class="tag star">โปรเจกต์ / ฝึกงาน</span>` : ""}</div>
      <h3>${esc(c.n)}</h3><p>${esc(c.d)}</p>${c.note ? `<p class="cn">${esc(c.note)}</p>` : ""}</article>`).join("")
    : `<p class="empty">ไม่พบรายวิชาที่ตรงกับ “${esc(S.q)}”</p>`;
}
function curriculum() {
  return `<section class="sec tint" id="curriculum" aria-labelledby="curriculum-h"><div class="wrap">
    ${head("curriculum", "Curriculum 2027 · 120 credits", "เรียนอะไรบ้าง", "วิชาศึกษาทั่วไป 24 หน่วยกิต วิชาเฉพาะ 90 หน่วยกิต แบ่งเป็น 3 กลุ่ม กลุ่มละ 30 และวิชาเลือกเสรี 6 หน่วยกิต ไม่มีวิชาเอก ทุกคนเรียนครบทั้งสามกลุ่ม")}
    <div class="ctools">
      <div class="chips" role="group" aria-label="กรองตามกลุ่มวิชา">
        <button type="button" data-g="all" aria-pressed="${S.g === "all"}">ทั้งหมด</button>
        ${D.groups.map(g => `<button type="button" data-g="${g.id}" aria-pressed="${S.g === g.id}" style="--c:${gc(g.id)}"><i></i>${esc(g.th)} ${g.cr}</button>`).join("")}
      </div>
      <label class="search">${icon("search")}<input id="cq" type="search" placeholder="ค้นหา เช่น data, ภาษี, project" aria-label="ค้นหารายวิชา" value="${esc(S.q)}"></label>
    </div>
    <p class="count" id="ccount" aria-live="polite"></p>
    <div class="clist" id="clist"></div>
    <div class="g2" style="margin-top:18px">
      <p class="note">${icon("info")}<span>ชื่อวิชาเป็นชื่อทางการจากหน้า Curriculum ของโครงการ ส่วนคำอธิบายสั้นๆ เป็นการถอดความจากชื่อวิชาของเว็บนี้ เพราะโครงการยังไม่เผยแพร่คำอธิบายรายวิชาและหน่วยกิตรายวิชา</span></p>
      <p class="note">${icon("info")}<span>รหัสวิชา BI มาจากตารางเรียนจริงของรุ่น 69 รุ่นนั้นใช้วิชาศึกษาทั่วไปรหัส TU ชุดเดิม และเรียนกฎหมายรวมภาษีเป็นวิชาเดียว หลักสูตร 2027 จึงอาจต่างจากรุ่นแรกเล็กน้อย</span></p>
    </div>
  </div></section>`;
}

/* ---------- week ---------- */
function week() {
  const W = D.week;
  const slot = (arr, note) => arr.length ? arr.map(([c, n, x]) => `<div class="cls${c.startsWith("BI") ? " bi" : ""}"><b>${esc(c)}</b><span>${esc(n)}</span>${x ? `<small>${esc(x)}</small>` : ""}</div>`).join("") : `<p class="free">${esc(note || "–")}</p>`;
  return `<section class="sec" id="week" aria-labelledby="week-h"><div class="wrap">
    ${head("week", "A real week", "ตารางเรียนจริงของรุ่นแรก", `ภาค 2 ปีการศึกษา 2569 ของนักศึกษารหัส 69 · ${esc(W.term)}`)}
    <div class="wk-wrap" tabindex="0" role="region" aria-label="ตารางเรียน เลื่อนซ้ายขวาได้"><div class="wk" role="table" aria-label="ตารางเรียน ภาค 2/2569 รหัส 69">
      <div class="r" role="row"><div class="hd" role="columnheader">วัน</div>${W.slots.map(s => `<div class="hd" role="columnheader">${esc(s)}</div>`).join("")}</div>
      ${W.days.map(d => `<div class="r" role="row"><div class="dy" role="rowheader">${esc(d.d)}</div><div class="sl" role="cell">${slot(d.am, d.amNote)}</div><div class="sl" role="cell">${slot(d.pm, d.pmNote)}</div></div>`).join("")}
    </div></div>
    <div class="wk-side">${W.reads.map(([b, s]) => `<div><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join("")}</div>
  </div></section>`;
}

/* ---------- careers ---------- */
function careers() {
  return `<section class="sec tint" id="careers" aria-labelledby="careers-h"><div class="wrap">
    ${head("careers", "Where it can lead", "จบแล้วทำอะไรได้", "BBM ยังไม่มีบัณฑิต จึงยังไม่มีสถิติการได้งาน รายการนี้เว็บนี้สรุปจากรายวิชาว่าทักษะไหนพาไปงานแบบไหน")}
    <div class="g4">${D.careers.map(c => `<div class="panel car"><h3>${esc(c.t)}</h3><p class="th">${esc(c.th)}</p><p><b>วิชาที่ปูทาง:</b> ${esc(c.why)}</p></div>`).join("")}</div>
  </div></section>`;
}

/* ---------- compare ---------- */
function compare() {
  return `<section class="sec" id="compare" aria-labelledby="compare-h"><div class="wrap">
    ${head("compare", "BBM vs BBA", "เทียบกับ BBA ของคณะเดียวกัน", "สองหลักสูตรนานาชาติด้านบริหารของ TBS ข้อมูล BBA มาจาก BBA Fact Sheet Admissions 2027")}
    <div class="tbl-wrap" tabindex="0"><table><thead><tr><th scope="col"><span class="nw">หัวข้อ</span></th><th scope="col" class="bbm">BBM</th><th scope="col">BBA</th></tr></thead>
      <tbody>${D.compare.map(([k, a, b]) => `<tr><td class="k">${esc(k)}</td><td class="b">${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</tbody></table></div>
    <p class="note" style="margin-top:14px">${icon("info")}<span>ค่าเทอมเป็นบาทต่อภาคการศึกษาปกติ สำหรับนักศึกษาสัญชาติไทยที่เข้าปีการศึกษา 2570</span></p>
  </div></section>`;
}

/* ---------- admissions ---------- */
function admissions() {
  const A = D.admit, tot = A.seats.reduce((s, x) => s + x.n, 0);
  const bars = arr => arr.map(([en, th, w]) => `<div class="wbar"><span>${esc(en)} <small>${esc(th)}</small></span><b>${w}%</b><div class="tr"><i style="width:${w}%"></i></div></div>`).join("");
  return `<section class="sec tint" id="admissions" aria-labelledby="admissions-h"><div class="wrap">
    ${head("admissions", "Admissions 2027", "เกณฑ์รับสมัครปีการศึกษา 2570", "สมัครตรงกับโครงการ 2 รอบ Inter Portfolio 1 และ 2 ทุกคนต้องผ่านครบ 3 ขั้น")}
    <div class="steps">${A.steps.map((s, i) => `<div class="step"><span class="n">${i + 1}</span><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p><small>${esc(s.s)}</small>${i < 2 ? `<span class="and" aria-hidden="true">AND</span>` : ""}</div>`).join("")}</div>
    <div class="g2" style="margin-top:20px">
      <div class="panel"><h3>ค่าน้ำหนักคะแนนวิชาการ</h3>
        <p style="font-weight:600;margin-bottom:10px">FORWARD</p><div class="wbars">${bars(A.forward)}</div>
        <p class="or">AND / OR</p>
        <p style="font-weight:600;margin-bottom:10px">SAT</p><div class="wbars">${bars(A.sat)}</div>
        <ul class="ul" style="margin-top:18px;font-size:15px">${A.testRules.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
      <div class="stack-gap">
        <div class="panel"><h3>ภาษาอังกฤษขั้นต่ำ</h3>
          <div class="tbl-wrap" tabindex="0"><table class="mini"><thead><tr><th>สนามสอบ</th><th>ขั้นต่ำ</th><th>เงื่อนไข</th></tr></thead><tbody>${A.english.map(([t, m, n]) => `<tr><td>${esc(t)}</td><td class="big">${esc(m)}</td><td>${esc(n)}</td></tr>`).join("")}</tbody></table></div>
          <p style="margin-top:10px;font-size:14.5px;color:var(--ink2)">ผลสอบอายุไม่เกิน 2 ปีนับถึงวันสมัคร</p>
        </div>
        <div class="panel"><h3>รหัสส่งคะแนนตรงเข้าโครงการ</h3>
          <div class="tbl-wrap" tabindex="0"><table class="mini"><thead><tr><th>สอบ</th><th>รหัส</th><th>ชื่อปลายทาง</th></tr></thead><tbody>${A.codes.map(([t, c, n]) => `<tr><td>${esc(t)}</td><td class="big">${esc(c)}</td><td>${esc(n)}</td></tr>`).join("")}</tbody></table></div>
        </div>
      </div>
    </div>
    <div class="g3" style="margin-top:20px">
      <div class="panel"><h3>จำนวนรับ ${tot} คน</h3>
        <div class="seats">${A.seats.map((s, i) => `<div class="seat${i ? " b" : ""}" style="--n:${s.n}"><b>${s.n}</b><span>${esc(s.r)}</span></div>`).join("")}</div>
        <p style="font-size:14.5px;color:var(--ink2)">${esc(A.seatNote)}</p>
      </div>
      <div class="panel"><h3>คุณสมบัติผู้สมัคร</h3><ul class="ul" style="font-size:15px">${A.quals.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      <div class="panel"><h3>เอกสารที่ต้องอัปโหลด</h3><ul class="ul" style="font-size:15px">${A.docs.map(t => `<li>${esc(t)}</li>`).join("")}</ul><p style="margin-top:12px;font-weight:600">${esc(A.fee)}</p></div>
    </div>
    <div class="panel" style="margin-top:20px"><h3>กติกาที่ต้องรู้ก่อนกดยืนยันสิทธิ์</h3><ul class="ul">${A.rules.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
  </div></section>`;
}

/* ---------- departures board ---------- */
function board() {
  const cell = v => { const s = status(v); return `<span class="flap">${esc(fv(v))}</span><br><span class="st ${s.k}"><i></i>${esc(s.t)}</span>`; };
  return `<section class="sec board-sec" id="board" aria-labelledby="board-h"><div class="wrap">
    ${head("board", "Departures · Admissions calendar", "ปฏิทินรับสมัคร 2570", `สถานะคำนวณจากวันที่ในเครื่องคุณ วันนี้คือ ${esc(fd(TODAY))}`)}
    <div class="board-wrap" tabindex="0" role="region" aria-label="ปฏิทินรับสมัคร เลื่อนซ้ายขวาได้"><table class="board"><thead><tr><th scope="col">ขั้นตอน</th><th scope="col">${icon("plane", "ic xs")} Inter Portfolio 1</th><th scope="col">${icon("plane", "ic xs")} Inter Portfolio 2</th></tr></thead>
      <tbody>${D.admit.sched.map(([l, a, b]) => `<tr><td>${esc(l)}</td><td>${cell(a)}</td><td>${cell(b)}</td></tr>`).join("")}</tbody></table></div>
    <div class="board-legend"><span class="st live"><i></i>กำลังเปิด</span><span class="st soon"><i></i>ยังไม่ถึง</span><span class="st done"><i></i>ผ่านแล้ว</span></div>
    <p class="note" style="margin-top:16px">${icon("info")}<span>สมัครและจ่ายเงินที่ bbm.tbs.tu.ac.th ส่วนการยืนยันสิทธิ์ทำในระบบกลาง student.mytcas.com ตามประกาศมหาวิทยาลัยลงวันที่ 17 พ.ย. 2569</span></p>
  </div></section>`;
}

/* ---------- checklist ---------- */
function ckProg() {
  const n = D.checklist.filter(([id]) => S.ck[id]).length, all = D.checklist.length;
  $("#ckn").textContent = `${n}/${all}`;
  $("#ckbar").style.width = `${(n / all) * 100}%`;
  $("#ckmsg").textContent = n === all ? "ครบแล้ว รอประกาศรายชื่อมีสิทธิ์สัมภาษณ์" : `เหลืออีก ${all - n} ข้อ`;
}
function checklist() {
  return `<section class="sec tint" id="checklist" aria-labelledby="checklist-h"><div class="wrap">
    ${head("checklist", "Application checklist", "เช็กลิสต์ก่อนสมัคร", "ติ๊กได้เลย ระบบจำไว้ในเบราว์เซอร์นี้เท่านั้น ไม่ส่งไปที่ไหน")}
    <div class="ck">
      <div class="prog"><b id="ckn" class="num">0/0</b><div class="tr" aria-hidden="true"><i id="ckbar"></i></div><p id="ckmsg" aria-live="polite"></p>
        <div class="row"><button type="button" class="btn line" id="ckreset">${icon("reset")}ล้างเช็กลิสต์</button></div></div>
      <ul class="cklist">${D.checklist.map(([id, t]) => `<li><label><input type="checkbox" id="ck-${id}" data-ck="${id}"${S.ck[id] ? " checked" : ""}><span>${esc(t)}</span></label></li>`).join("")}</ul>
    </div>
  </div></section>`;
}

/* ---------- fees ---------- */
function feeCalc() {
  const c = D.fees.cohorts.find(x => x.id === S.co), th = S.nat === "th";
  const term = th ? c.th : c.in, sum = th ? c.su[0] : c.su[1], n = D.fees.terms;
  const total = term * n + sum * S.su;
  $("#ftotal").textContent = `${money(total)} บาท`;
  $("#fwork").textContent = `${n} เทอม × ${money(term)}${S.su ? ` + ภาคฤดูร้อน ${S.su} ครั้ง × ${money(sum)}` : ""} = ${money(total)} บาท`;
  $("#fsu").textContent = S.su;
  $("#sudn").disabled = S.su <= 0; $("#suup").disabled = S.su >= 4;
  $$("#ftab tbody tr").forEach(tr => tr.classList.toggle("me", tr.dataset.co === S.co));
}
function fees() {
  const F = D.fees;
  return `<section class="sec" id="fees" aria-labelledby="fees-h"><div class="wrap">
    ${head("fees", "Tuition & fees", "ค่าเรียนทั้งหลักสูตร", "อัตราจากประกาศมหาวิทยาลัยธรรมศาสตร์ เรื่องอัตราค่าธรรมเนียมการศึกษาของหลักสูตรนี้ ทั้งภาคปกติและภาคฤดูร้อน")}
    <div class="fees">
      <div class="panel calc">
        <h3>ลองคิดงบของคุณ</h3>
        <div class="field"><span>รหัสนักศึกษา (ปีที่เข้า)</span>${seg("co", S.co, F.cohorts.map(c => [c.id, c.id]), "รหัสนักศึกษา")}</div>
        <div class="field"><span>สัญชาติ</span>${seg("nat", S.nat, [["th", "ไทย"], ["in", "ต่างชาติ"]], "สัญชาติ")}</div>
        <div class="field"><span>จำนวนภาคฤดูร้อนที่จะลง</span><div class="stepper"><button type="button" id="sudn" aria-label="ลดจำนวนภาคฤดูร้อน">−</button><output id="fsu" aria-live="polite">0</output><button type="button" id="suup" aria-label="เพิ่มจำนวนภาคฤดูร้อน">+</button></div></div>
        <div class="total"><span style="font-size:14px;color:var(--mute)">ประมาณการทั้งหลักสูตร</span><b id="ftotal" class="num"></b><p id="fwork"></p></div>
      </div>
      <div class="stack-gap">
        <div class="tbl-wrap" tabindex="0"><table class="ftable" id="ftab"><thead><tr><th scope="col" rowspan="2" style="text-align:left;vertical-align:bottom">รหัส</th><th scope="colgroup" colspan="2">ภาคปกติ / เทอม</th><th scope="colgroup" colspan="2">ภาคฤดูร้อน / ครั้ง</th></tr><tr><th scope="col" class="n">ไทย</th><th scope="col" class="n">ต่างชาติ</th><th scope="col" class="n">ไทย</th><th scope="col" class="n">ต่างชาติ</th></tr></thead>
          <tbody>${F.cohorts.map(c => `<tr data-co="${c.id}"><td>${esc(c.id)} <span style="color:var(--mute);font-weight:400">(${esc(c.y)})</span></td><td class="n">${money(c.th)}</td><td class="n">${money(c.in)}</td><td class="n">${money(c.su[0])}</td><td class="n">${money(c.su[1])}</td></tr>`).join("")}</tbody></table></div>
        <ul class="ul" style="font-size:15px">${F.notes.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
    </div>
  </div></section>`;
}

/* ---------- scholarship, life ---------- */
function scholarship() {
  const s = D.scholarship;
  return `<section class="sec tint" id="scholarship" aria-labelledby="scholarship-h"><div class="wrap">
    ${head("scholarship", "Academic Excellence Scholarship", "ทุนคะแนนสอบเข้าสูงสุด", "ประกาศคณะพาณิชยศาสตร์และการบัญชี ลงวันที่ 26 ต.ค. 2569 มีผลตั้งแต่ปีการศึกษา 2570 เป็นต้นไป")}
    <div class="sch">
      <div class="big"><b>${s.n} ทุน</b><p>${esc(s.what).replace("3.5 ปี", `<span class="nw">3.5 ปี</span>`)}<br>สำหรับ${esc(s.who)}</p></div>
      <div class="panel"><h3>เงื่อนไขการรักษาทุน</h3><ul class="ul">${s.keep.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        <p style="margin-top:14px;font-size:15px;color:var(--ink2)">ทุนให้ผู้ที่มีคะแนนสอบเข้าสูงสุดในกลุ่มผู้ผ่านการคัดเลือกทั้งหมด ไม่ได้ประกาศคะแนนขั้นต่ำไว้</p>
        <div class="row" style="margin-top:14px"><button type="button" class="btn pri" data-go="train">${icon("flame")}อยากได้ทุนนี้ เริ่มฝึกเลย</button></div></div>
    </div>
  </div></section>`;
}
function life() {
  return `<section class="sec" id="life" aria-labelledby="life-h"><div class="wrap">
    ${head("life", "Batch 1 activities", "กิจกรรมของรุ่นแรก", "กิจกรรมที่โครงการลงไว้ในหน้า Current Students ของปี 2569")}
    <div class="life">${D.life.map(l => `<div><b>${esc(l.t)}</b><span>${esc(l.d)}</span></div>`).join("")}</div>
  </div></section>`;
}

/* ---------- faq, contact, sources ---------- */
function faq() {
  return `<section class="sec tint" id="faq" aria-labelledby="faq-h"><div class="wrap">
    ${head("faq", "Straight answers", "คำถามที่คนสงสัย", "ตอบจากประกาศทางการ ถ้าประกาศไม่ได้บอก เว็บนี้จะบอกว่าไม่รู้")}
    <div class="faq">${D.faq.map(f => `<details><summary>${esc(f.q)}${icon("down")}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>
  </div></section>`;
}
function contact() {
  return `<section class="sec" id="sources" aria-labelledby="sources-h"><div class="wrap">
    ${head("sources", "Contact & sources", "ติดต่อโครงการและแหล่งข้อมูล")}
    <div class="contact">
      <div class="panel"><h3>ติดต่อ BBM</h3><dl class="kv">${D.contact.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${v.includes("@") ? `<a href="mailto:${esc(v)}">${esc(v)}</a>` : esc(v)}</dd>`).join("")}</dl></div>
      <div class="panel"><h3>แหล่งข้อมูลที่ใช้ทำเว็บนี้</h3><ul class="src">${D.sources.map(([l, u]) => `<li>${ext(u, l)}</li>`).join("")}</ul></div>
    </div>
  </div></section>`;
}

/* =====================================================================
   TRAINING MODE
   ===================================================================== */
const TR = D.train;
const TK = "bbm-train-v1";
const pad = n => String(n).padStart(2, "0");
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const pkey = k => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const addD = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const TODAYK = dkey(TODAY);
const MIDS = [...TR.missions.map(m => m[0]), "m6"];
const SECS = ["q", "l", "e"];
const SLAB = { q: "Quant", l: "Qual", e: "English" };
const QI = {};
SECS.forEach(s => TR.drill[s].forEach(it => { QI[it.id] = { s, it }; }));
const okKey = k => typeof k === "string" && /^\d{4}-\d{2}-\d{2}$/.test(k) && dkey(pkey(k)) === k;
const okMock = m => m && okKey(m.d) && SECS.every(k => Number.isInteger(m[k]) && m[k] >= 0 && m[k] <= 30);

function sanT(d) {
  const T = { co: "72", why: "", view: "guide", log: {}, dr: { d: TODAYK, off: 0, a: {} }, st: { q: [0, 0], l: [0, 0], e: [0, 0] }, mocks: [], tgt: 85, pre: 25, qo: 0, bk: "" };
  if (d && typeof d === "object") {
    if (TR.cohorts.includes(d.co)) T.co = d.co;
    if (typeof d.why === "string") T.why = d.why.slice(0, 200);
    if (d.view === "train" || d.view === "guide") T.view = d.view;
    if (d.log && typeof d.log === "object") Object.entries(d.log).forEach(([k, v]) => {
      if (!okKey(k) || !v || typeof v !== "object" || pkey(k) > TODAY) return;
      const m = Array.isArray(v.m) ? [...new Set(v.m.filter(x => MIDS.includes(x)))] : [];
      const f = Number.isInteger(v.f) && v.f > 0 ? Math.min(v.f, 1440) : 0;
      if (m.length || f) T.log[k] = { m, f };
    });
    if (d.dr && d.dr.d === TODAYK) {
      if (Number.isInteger(d.dr.off) && d.dr.off >= 0) T.dr.off = d.dr.off % 1000;
      if (d.dr.a && typeof d.dr.a === "object") Object.entries(d.dr.a).forEach(([k, v]) => { if (QI[k] && Number.isInteger(v) && v >= 0 && v < 4) T.dr.a[k] = v; });
    }
    if (d.st && typeof d.st === "object") SECS.forEach(s => { const a = d.st[s]; if (Array.isArray(a) && a.length === 2 && a.every(n => Number.isInteger(n) && n >= 0) && a[0] <= a[1]) T.st[s] = a; });
    if (Array.isArray(d.mocks)) T.mocks = d.mocks.filter(okMock).map(m => ({ d: m.d, q: m.q, l: m.l, e: m.e })).sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0).slice(-200);
    if (Number.isInteger(d.tgt) && d.tgt >= 50 && d.tgt <= 100) T.tgt = d.tgt;
    if (d.pre === 25 || d.pre === 50) T.pre = d.pre;
    if (Number.isInteger(d.qo) && d.qo >= 0) T.qo = d.qo % 1000;
    if (okKey(d.bk) && pkey(d.bk) <= TODAY) T.bk = d.bk;
  }
  return T;
}
const T = sanT(null);
try { Object.assign(T, sanT(JSON.parse(localStorage.getItem(TK) || "null"))); } catch (e) {}
const saveT = () => { try { localStorage.setItem(TK, JSON.stringify(T)); } catch (e) {} };

/* ---------- derived numbers ---------- */
const comp = (q, l, e) => q / 30 * 45 + l / 30 * 25 + e / 30 * 30;
const f1 = n => (Math.round(n * 10) / 10).toFixed(1);
const AY = () => 2026 + (+T.co - 70);              // year applications open (CE)
const dayNum = Math.round((TODAY - new Date(2026, 0, 1)) / 864e5);
const cnt = k => (T.log[k] ? T.log[k].m.length : 0);
const lvl = n => n >= 6 ? 4 : n >= 5 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
function grade() {
  const sy = (now.getMonth() >= 4 ? now.getFullYear() : now.getFullYear() - 1) + 543;
  return 6 - ((2500 + +T.co - 1) - sy);
}
function schVal() {
  const id = T.co === "73" ? "73+" : T.co, c = D.fees.cohorts.find(x => x.id === id);
  return { th: c.th * D.fees.terms, in: c.in * D.fees.terms, rate: c.th, rin: c.in, id };
}
function miles() {
  const a = AY(), real = T.co === "70";
  return [
    { t: "สอบ FORWARD รอบแรกของปี", s: new Date(a, 5, 28), e: new Date(a, 5, 28), est: true },
    { t: "สมัคร Inter Portfolio 1", s: new Date(a, 11, 1), e: new Date(a + 1, 0, 4), est: !real },
    { t: "สอบสัมภาษณ์ภาษาอังกฤษ", s: new Date(a + 1, 0, 31), e: new Date(a + 1, 0, 31), est: !real },
    { t: "ประกาศผลผู้ผ่านการคัดเลือก", s: new Date(a + 1, 1, 19), e: new Date(a + 1, 1, 19), est: !real }
  ];
}
function target() {
  const m = miles().find(x => TODAY <= x.e);
  if (!m) return null;
  const live = TODAY >= m.s && +m.s !== +m.e;
  return { m, live, at: live ? addD(m.e, 1) : m.s };
}
function streaks() {
  let cur = 0, d = TODAY;
  if (cnt(dkey(d)) < 3) d = addD(d, -1);
  while (cnt(dkey(d)) >= 3) { cur++; d = addD(d, -1); }
  const keys = Object.keys(T.log).filter(k => cnt(k) >= 3).sort();
  let best = 0, run = 0, prev = null;
  keys.forEach(k => { const t = pkey(k); run = prev && days(prev, t) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = t; });
  const fmin = Object.values(T.log).reduce((s, v) => s + v.f, 0);
  return { cur, best: Math.max(best, cur), all: keys.length, fmin };
}
const quote = () => TR.quotes[(dayNum + T.qo) % TR.quotes.length];
const weekday = () => TR.weekday[TODAY.getDay()];

/* ---------- train hero ---------- */
function tHero() {
  const g = grade(), tg = target(), sv = schVal(), st = streaks(), a = AY();
  const sub = T.co === "70" ? "รอบนี้คือรอบของนาย รอบ Inter Portfolio 1 เปิดรับอยู่"
    : `ยื่นจริงประมาณ ธ.ค. ${a + 543} ยังมีเวลา แต่ไม่ได้เยอะอย่างที่คิด`;
  const clock = tg ? `<p class="lab"><i></i>${tg.live ? "เปิดอยู่ ปิดรับใน" : "นับถอยหลังถึง"} · ${esc(tg.m.t)}</p>
      <div class="tick" id="tick" aria-hidden="true"><div><b id="tk-d">0</b><span>วัน</span></div><div><b id="tk-h">00</b><span>ชั่วโมง</span></div><div><b id="tk-m">00</b><span>นาที</span></div><div><b id="tk-s">00</b><span>วินาที</span></div></div>
      <p class="sr">${tg.live ? "ปิดรับในอีก" : "อีก"} ${days(TODAY, tg.at)} วัน</p>
      <p class="cl-sub">${esc(fD(tg.m.s, tg.m.e))}${tg.m.est ? " · ประมาณการจากรอบ 2570 ยังไม่ใช่ประกาศจริง" : ""}</p>`
    : `<p class="lab"><i></i>รอบของ Dek${T.co} จบแล้ว</p><p class="cl-sub">เลือกรุ่นใหม่ด้านบน</p>`;
  const ms = miles().map(m => { const s = stD(m.s, m.e); return `<li class="${s.k}"><b>${esc(m.t)}</b><span>${m.est ? "≈ " : ""}${esc(fD(m.s, m.e))}</span><em>${esc(s.t)}</em></li>`; }).join("");
  return `<section class="thero" id="t-top" aria-labelledby="t-top-h">
    <div class="aur" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="wrap">
      <div class="th-top">
        <p class="kick">${icon("flame", "ic xs")}โหมดฝึก · ข้อมูลอยู่ในเบราว์เซอร์นี้ <a href="#t-data">สำรองข้อมูล</a></p>
        <div class="co-pick"><span>ฉันคือ</span>${seg("tco", T.co, TR.cohorts.map(c => [c, "Dek" + c]), "เลือกรุ่นของคุณ")}</div>
      </div>
      <h1 id="t-top-h"><span class="gr">Dek${esc(T.co)}</span> <span class="nw">→ BBM รหัส ${esc(T.co)}</span><em>เป้าหมายคือทุนเรียนฟรี</em></h1>
      <p class="th-sub">${g >= 1 && g <= 6 ? `ตอนนี้น่าจะอยู่ ม.${g} · ` : ""}${esc(sub)}</p>
      <div class="th-grid">
        <div class="clock">${clock}<ol class="ms">${ms}</ol></div>
        <div class="th-side">
          <div class="sv"><p>ทุนนี้มีมูลค่าอย่างน้อย</p><b class="num" data-count="${sv.th}">${money(sv.th)}</b><span>บาท</span>
            <p class="sv-s">ค่าเทอมคนไทยรหัส ${esc(sv.id)}: ${D.fees.terms} เทอม × ${money(sv.rate)} (ต่างชาติ ${money(sv.in)}) ยังไม่รวมภาคฤดูร้อน ซึ่งปีแรกทุนก็ครอบคลุม · <strong>มีแค่ 2 ทุนต่อรุ่น</strong></p></div>
          <a class="streak" href="#t-today"><span class="fl" aria-hidden="true">${icon("flame")}</span><span><b class="num" id="hs-cur">${st.cur}</b> วันติด</span><small>สถิติสูงสุด ${st.best} วัน · วันนี้ <span id="hs-today">${cnt(TODAYK)}</span>/6</small></a>
          <label class="why"><span>เหตุผลที่ฉันต้องเข้า BBM <small>เขียนไว้ แล้วกลับมาอ่านวันที่ไม่อยากทำ</small></span><textarea id="why" maxlength="200" rows="3" placeholder="เช่น อยากให้พ่อแม่ไม่ต้องจ่ายค่าเทอมล้านบาท">${esc(T.why)}</textarea></label>
        </div>
      </div>
      <figure class="qcard"><blockquote id="qtext">${esc(quote())}</blockquote><figcaption><span>คำปลุกใจประจำวัน · เปลี่ยนทุกวัน</span><button type="button" class="btn sm glass" id="qnext">${icon("shuffle")}อีกประโยค</button></figcaption></figure>
    </div>
  </section>`;
}

/* ---------- today: missions, focus timer, streak, heatmap ---------- */
const RC = 2 * Math.PI * 26, WK = 52;
function mList() {
  const wd = weekday();
  return [...TR.missions, ["m6", wd[2], `${wd[0]} · ${wd[1]}`]];
}
function heatHTML() {
  const end = addD(TODAY, 6 - TODAY.getDay()), start = addD(end, -WK * 7 + 1);
  let cells = "", mon = "", trained = 0;
  for (let w = 0; w < WK; w++) {
    const c0 = addD(start, w * 7);
    if (c0.getDate() <= 7) mon += `<span style="grid-column:${w + 1}">${MO[c0.getMonth()]}</span>`;
    for (let d = 0; d < 7; d++) {
      const day = addD(c0, d), k = dkey(day), n = cnt(k), fut = day > TODAY;
      if (n >= 3) trained++;
      cells += `<i class="l${fut ? "x" : lvl(n)}${k === TODAYK ? " now" : ""}" data-d="${k}"></i>`;
    }
  }
  return { cells, mon, trained };
}
function today() {
  const wd = weekday(), h = heatHTML(), st = streaks();
  return `<section class="sec" id="t-today" aria-labelledby="t-today-h"><div class="wrap">
    ${head("t-today", `Daily missions · ${esc(wd[0])}`, `ภารกิจวันนี้: ${esc(wd[1])}`, "ทำอย่างน้อย 3 จาก 6 ข้อ วันนี้ถึงจะนับ streak ทำครบ 6 ข้อคือวันที่สมบูรณ์ ระบบเริ่มนับใหม่ทุกเที่ยงคืน")}
    <div class="today">
      <div class="panel misp">
        <div class="mis-h">
          <svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="bg"/><circle cx="32" cy="32" r="26" class="fg" id="mring" stroke-dasharray="${RC.toFixed(2)}" stroke-dashoffset="${RC.toFixed(2)}"/></svg>
          <div><b id="misn" class="num">0/6</b><p id="mism" aria-live="polite"></p></div>
        </div>
        <ul class="mlist">${mList().map(([id, t, s]) => `<li><label class="mis"><input type="checkbox" data-mis="${id}"${(T.log[TODAYK] || { m: [] }).m.includes(id) ? " checked" : ""}><span class="bx" aria-hidden="true">${icon("check")}</span><span class="mt"><b>${esc(t)}</b><small>${esc(s)}</small></span></label></li>`).join("")}</ul>
      </div>
      <div class="panel ftp">
        <div class="ft-h"><h3>${icon("timer")}จับเวลาโฟกัส</h3>${seg("pre", String(T.pre), [["25", "25 นาที"], ["50", "50 นาที"]], "ความยาวรอบโฟกัส")}</div>
        <div class="ft-c">
          <svg class="ring big" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="bg"/><circle cx="32" cy="32" r="26" class="fg" id="fring" stroke-dasharray="${RC.toFixed(2)}" stroke-dashoffset="0"/></svg>
          <output id="ftime" class="num" aria-live="off">25:00</output>
        </div>
        <div class="row ft-b"><button type="button" class="btn pri" id="fgo">${icon("play")}เริ่ม</button><button type="button" class="btn line" id="fstop" disabled>หยุดและบันทึก</button></div>
        <p class="ft-s" id="fsum"></p>
        <ul class="ft-rules">
          <li>มือถือไว้นอกห้อง หรือคว่ำหน้าจอแล้วเปิดโหมดห้ามรบกวน</li>
          <li>ทำอย่างเดียวจนหมดเวลา ห้ามสลับไปดูอย่างอื่นกลางคัน</li>
          <li>พอหมดเวลา ลุกพัก 5 นาที แล้วค่อยเริ่มรอบใหม่</li>
        </ul>
      </div>
    </div>
    <div class="stats">
      <div><span>Streak ตอนนี้</span><b class="num" id="s-cur">${st.cur}</b><small>วันติดกัน</small></div>
      <div><span>สถิติสูงสุด</span><b class="num" id="s-best">${st.best}</b><small>วัน</small></div>
      <div><span>วันที่ฝึกแล้ว</span><b class="num" id="s-all">${st.all}</b><small>วัน (ทำ 3 ข้อขึ้นไป)</small></div>
      <div><span>โฟกัสรวม</span><b class="num" id="s-f">${f1(st.fmin / 60)}</b><small>ชั่วโมง</small></div>
    </div>
    <div class="panel heatp">
      <div class="hp-h"><h3>ปฏิทินการฝึก 52 สัปดาห์</h3><p id="hsum">ฝึกครบเกณฑ์ ${h.trained} วัน</p></div>
      <div class="heat-wrap" tabindex="0" role="region" aria-label="ปฏิทินการฝึก 52 สัปดาห์ เลื่อนซ้ายขวาได้">
        <div class="hmo" aria-hidden="true">${h.mon}</div>
        <div class="heat" id="heat" role="img" aria-label="ปฏิทินการฝึก 52 สัปดาห์ ฝึกครบเกณฑ์ ${h.trained} วัน">${h.cells}</div>
      </div>
      <div class="hleg" aria-hidden="true"><span>น้อย</span><i class="l0"></i><i class="l1"></i><i class="l2"></i><i class="l3"></i><i class="l4"></i><span>ครบ 6</span></div>
      <div class="tip" id="htip" hidden></div>
    </div>
  </div></section>`;
}
function misProg() {
  const n = cnt(TODAYK), r = $("#mring");
  if (!r) return;
  r.style.strokeDashoffset = (RC * (1 - n / 6)).toFixed(2);
  $("#misn").textContent = `${n}/6`;
  $("#mism").textContent = n === 0 ? "เริ่มข้อแรกก่อน ที่เหลือจะง่ายขึ้นเอง" : n < 3 ? `อีก ${3 - n} ข้อ วันนี้ก็นับ streak แล้ว` : n < 6 ? `วันนี้นับ streak แล้ว ไปต่ออีก ${6 - n} ข้อให้ครบ` : "ครบ 6/6 วันนี้ชนะแล้ว";
  const st = streaks();
  [["#s-cur", st.cur], ["#s-best", st.best], ["#s-all", st.all], ["#hs-cur", st.cur], ["#hs-today", n]].forEach(([s, v]) => { const el = $(s); if (el) el.textContent = v; });
  const sf = $("#s-f"); if (sf) sf.textContent = f1(st.fmin / 60);
  const c = $(`#heat i[data-d="${TODAYK}"]`); if (c) c.className = `l${lvl(n)} now`;
  const hs = $("#hsum"); if (hs) { const t = heatHTML().trained; hs.textContent = `ฝึกครบเกณฑ์ ${t} วัน`; $("#heat").setAttribute("aria-label", `ปฏิทินการฝึก 52 สัปดาห์ ฝึกครบเกณฑ์ ${t} วัน`); }
}
function setM(id, on) {
  const L = T.log[TODAYK] || (T.log[TODAYK] = { m: [], f: 0 });
  const before = L.m.length, has = L.m.includes(id);
  if (on && !has) L.m.push(id);
  if (!on && has) L.m = L.m.filter(x => x !== id);
  const box = $(`[data-mis="${id}"]`); if (box) box.checked = on;
  saveT(); misProg();
  if (L.m.length === 6 && before < 6) { confetti(); toast("ครบ 6/6 วันนี้ชนะแล้ว"); }
  else if (L.m.length === 3 && before < 3) toast("วันนี้นับ streak แล้ว");
}

/* focus timer */
const FT = { run: false, end: 0, left: T.pre * 60, total: T.pre * 60, iv: 0 };
const BASE_TITLE = document.title;
function ftDraw() {
  const t = $("#ftime"); if (!t) return;
  const s = Math.max(0, Math.ceil(FT.left));
  t.textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  $("#fring").style.strokeDashoffset = (RC * (1 - FT.left / FT.total)).toFixed(2);
  $("#fgo").innerHTML = FT.run ? `${icon("pause")}พัก` : `${icon("play")}${FT.left < FT.total ? "ต่อ" : "เริ่ม"}`;
  $("#fstop").disabled = FT.total - FT.left < 60;
  $$('button[data-seg="pre"]').forEach(b => { b.disabled = FT.run || FT.left < FT.total; });
  const f = T.log[TODAYK] ? T.log[TODAYK].f : 0;
  let wk = 0; for (let i = 0; i < 7; i++) { const k = dkey(addD(TODAY, -i)); wk += T.log[k] ? T.log[k].f : 0; }
  $("#fsum").textContent = `วันนี้โฟกัสแล้ว ${f} นาที · 7 วันล่าสุด ${wk} นาที`;
  document.title = FT.run ? `${t.textContent} · โฟกัส` : BASE_TITLE;
}
function addFocus(m) { const L = T.log[TODAYK] || (T.log[TODAYK] = { m: [], f: 0 }); L.f = Math.min(1440, L.f + m); saveT(); misProg(); }
function ftTick() { FT.left = (FT.end - Date.now()) / 1000; if (FT.left <= 0) { ftDone(); return; } ftDraw(); }
function ftStart() { FT.run = true; FT.end = Date.now() + FT.left * 1000; clearInterval(FT.iv); FT.iv = setInterval(ftTick, 250); ftDraw(); }
function ftPause() { if (FT.run) FT.left = Math.max(0, (FT.end - Date.now()) / 1000); FT.run = false; clearInterval(FT.iv); ftDraw(); }
function ftDone() {
  FT.run = false; clearInterval(FT.iv);
  addFocus(Math.round(FT.total / 60)); FT.left = FT.total; ftDraw();
  setM("m4", true); beep(); confetti(80); toast(`ครบ ${Math.round(FT.total / 60)} นาที บันทึกแล้ว`);
}
function ftStop() {
  const left = FT.run ? (FT.end - Date.now()) / 1000 : FT.left, m = Math.floor((FT.total - left) / 60);
  FT.run = false; clearInterval(FT.iv); FT.left = FT.total;
  if (m >= 1) { addFocus(m); toast(`บันทึกโฟกัส ${m} นาที`); }
  ftDraw();
}

/* ---------- daily drill ---------- */
function drillSet() {
  const o = dayNum + T.dr.off;
  return SECS.map(s => { const a = TR.drill[s]; return a[((o % a.length) + a.length) % a.length]; });
}
function qCard(it) {
  const s = QI[it.id].s, ans = T.dr.a[it.id], done = ans !== undefined, ok = ans === it.a;
  return `<article class="qz${done ? (ok ? " right" : " wrong") : ""}" data-qid="${it.id}" aria-labelledby="qh-${it.id}">
    <p class="qtag ${s}">${SLAB[s]}</p>
    ${it.p ? `<p class="psg">${esc(TR.drill.passages[it.p])}</p>` : ""}
    <h3 id="qh-${it.id}"${s === "e" ? ' lang="en"' : ""}>${esc(it.t)}</h3>
    <div class="ch" role="group" aria-label="ตัวเลือก">${it.c.map((c, i) => `<button type="button" data-ans="${i}"${done ? " disabled" : ""} class="${done ? (i === it.a ? "ok" : i === ans ? "no" : "") : ""}"${s === "e" ? ' lang="en"' : ""}><span aria-hidden="true">${i + 1}</span>${esc(c)}${done && i === it.a ? `<em class="sr"> (คำตอบที่ถูก)</em>` : done && i === ans ? `<em class="sr"> (คำตอบของคุณ)</em>` : ""}</button>`).join("")}</div>
    <p class="qx" tabindex="-1" aria-live="polite">${done ? `<b>${ok ? "ถูกต้อง" : `ยังไม่ใช่ คำตอบคือข้อ ${it.a + 1}`}</b> ${esc(it.x)}` : ""}</p>
  </article>`;
}
function drillStats() {
  const el = $("#dstat"); if (!el) return;
  el.innerHTML = SECS.map(s => { const [r, t] = T.st[s]; return `<span><b>${SLAB[s]}</b> ${t ? `${r}/${t} ข้อ (${Math.round(r / t * 100)}%)` : "ยังไม่มี"}</span>`; }).join("");
}
function drill() {
  return `<section class="sec tint" id="t-drill" aria-labelledby="t-drill-h"><div class="wrap">
    ${head("t-drill", "Daily drill", "โจทย์ประจำวัน 3 ข้อ", "ด้านละ 1 ข้อ เปลี่ยนชุดทุกวัน ตอบแล้วจะเห็นเฉลยพร้อมวิธีคิด ทุกข้อเว็บนี้แต่งเองตามแนวตัวอย่างข้อสอบทางการ ไม่ใช่ข้อสอบจริง")}
    <div class="dtools"><p class="dstat" id="dstat" aria-live="polite"></p><button type="button" class="btn line" id="dnew">${icon("shuffle")}ขอชุดใหม่</button></div>
    <div class="qgrid" id="qgrid">${drillSet().map(qCard).join("")}</div>
    <p class="note" style="margin-top:16px">${icon("info")}<span>ตัวอย่างข้อสอบทางการพร้อมเฉลยอยู่ที่ ${ext(TR.forward.links[0][1], "forward.tbs.tu.ac.th")} ทำแบบจับเวลาจริงสัก 1 ครั้ง แล้วลงคะแนนในบันทึก Mock ด้านล่าง</span></p>
    ${ssCard()}
  </div></section>`;
}
function ssCard() {
  const s = D.seesolo, u = esc(s.url);
  return `<div class="ss">
      <div class="ss-l">
        <p class="ss-k">${icon("bolt", "ic xs")}${esc(s.name)} · ${esc(s.th)}</p>
        <h3>3 ข้อยังไม่พอ? ไปซ้อมต่อในคลังข้อสอบ</h3>
        <p>ปุ่มนี้พาไปเว็บ ${esc(s.name)} ตัวจริง คลังข้อสอบอัปเดตที่นั่นที่เดียว เปิดเมื่อไรก็เจอเวอร์ชันล่าสุด</p>
        <a class="btn hot" href="${u}" target="_blank" rel="noopener">เปิด ${esc(s.name)}${icon("ext", "ic xs")}<span class="sr"> (เปิดแท็บใหม่)</span></a>
      </div>
      <ul class="ss-r">${s.links.map(([h, t, d]) => `<li><a href="${esc(s.url + h)}" target="_blank" rel="noopener"><b>${esc(t)}${icon("ext", "ic xs")}</b><span>${esc(d)}</span></a></li>`).join("")}</ul>
    </div>`;
}
function answer(btn) {
  const card = btn.closest(".qz"), id = card.dataset.qid, { s, it } = QI[id];
  if (T.dr.a[id] !== undefined) return;
  const i = +btn.dataset.ans;
  T.dr.a[id] = i; T.st[s][1]++; if (i === it.a) T.st[s][0]++;
  saveT();
  card.outerHTML = qCard(it);
  const nc = $(`.qz[data-qid="${id}"]`); nc.classList.add("pop"); $(".qx", nc).focus({ preventScroll: true });
  drillStats();
  const set = drillSet();
  if (set.every(x => T.dr.a[x.id] !== undefined)) {
    setM("m5", true);
    if (set.every(x => T.dr.a[x.id] === x.a)) { confetti(90); toast("ถูกครบ 3 ข้อ"); }
  }
}

/* ---------- FORWARD anatomy + simulator ---------- */
function forward() {
  const F = TR.forward, last = T.mocks[T.mocks.length - 1] || { q: 20, l: 20, e: 20 };
  return `<section class="sec" id="t-forward" aria-labelledby="t-forward-h"><div class="wrap">
    ${head("t-forward", "Know the test", "รู้จักสนาม FORWARD", `${esc(F.full)} จัดโดย${esc(F.by)} ใช้ยื่น BBM ได้ทั้งสองรอบ`)}
    <div class="fparts">${F.parts.map(p => `<article class="fpart ${p.id}" style="--w:${p.w}">
      <div class="fp-w"><b class="num">${p.w}%</b><span>น้ำหนักใน BBM</span></div>
      <h3>${esc(p.th)}<small lang="en">${esc(p.en)}</small></h3>
      <p class="fp-m">${p.n} ข้อ · ${p.min} นาที · ${esc(p.time)} · ${esc(p.lang)}</p>
      <p>${esc(p.what)}</p>
      <ul class="ul">${p.types.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <p class="fp-v">ถูกเพิ่ม 1 ข้อ ≈ <b>+${(p.w / p.n).toFixed(2)}</b> คะแนนรวม</p>
    </article>`).join("")}</div>
    <div class="dayline" aria-label="ลำดับเวลาในวันสอบ">${[["10:00", "Quant 40 นาที", "q"], ["10:40", "พัก", "b"], ["10:45", "Qual 40 นาที", "l"], ["11:25", "พัก", "b"], ["11:30", "English 40 นาที", "e"], ["12:10", "จบ", "b"]].map(([t, l, c]) => `<div class="${c}"><b class="num">${t}</b><span>${l}</span></div>`).join("")}</div>
    <div class="panel sim">
      <div class="sim-in">
        <h3>จำลองคะแนนรวมถ่วงน้ำหนัก</h3>
        ${SECS.map(s => `<label class="rg"><span>${SLAB[s]} <output id="so-${s}">${last[s]}</output><small>/30 ข้อ</small></span><input type="range" id="sr-${s}" min="0" max="30" step="1" value="${last[s]}" data-sim></label>`).join("")}
        <label class="rg tg"><span>เป้าของฉัน <output id="so-t">${T.tgt}</output><small>/100</small></span><input type="range" id="sr-t" min="50" max="100" step="1" value="${T.tgt}" data-sim></label>
      </div>
      <div class="sim-out">
        <p>คะแนนรวมโดยประมาณ</p>
        <b class="num" id="scomp">0</b><span class="of">/ 100</span>
        <div class="sbar" aria-hidden="true"><i id="sbar"></i><em id="stgt"></em></div>
        <p id="sgap" aria-live="polite"></p>
      </div>
    </div>
    <p class="note" style="margin-top:14px">${icon("info")}<span>สูตร: (Quant ÷ 30 × 45) + (Qual ÷ 30 × 25) + (English ÷ 30 × 30) คิดแบบง่ายว่าทุกข้อในด้านเดียวกันมีค่าเท่ากัน ศูนย์สอบอาจแปลงคะแนนต่างจากนี้ จึงใช้ดูทิศทางเท่านั้น ส่วนทุนไม่มีคะแนนขั้นต่ำประกาศไว้ ให้ผู้ที่ได้คะแนนสูงสุด</span></p>
    <div class="g2" style="margin-top:20px">
      <div class="panel"><h3>สิ่งที่ต้องรู้ก่อนสมัครสอบ</h3><dl class="kv2">${F.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
      <div class="stack-gap">
        <div class="panel"><h3>ลิงก์ทางการ</h3><ul class="src">${F.links.map(([l, u]) => `<li>${ext(u, l)}</li>`).join("")}</ul><p style="margin-top:12px;font-size:14.5px;color:var(--ink2)">${esc(F.contact)}</p></div>
        <p class="note warn">${icon("info")}<span>${esc(F.hearsay)}</span></p>
        <p class="note">${icon("info")}<span>${esc(F.noPenalty)}</span></p>
      </div>
    </div>
  </div></section>`;
}
function simDraw() {
  const v = Object.fromEntries(SECS.map(s => [s, +$(`#sr-${s}`).value]));
  SECS.forEach(s => { $(`#so-${s}`).textContent = v[s]; });
  T.tgt = +$("#sr-t").value; $("#so-t").textContent = T.tgt;
  const c = comp(v.q, v.l, v.e), g = T.tgt - c;
  $("#scomp").textContent = f1(c);
  $("#sbar").style.width = `${c}%`;
  $("#stgt").style.left = `${T.tgt}%`;
  const PER = { q: 1.5, e: 1, l: 25 / 30 };
  const need = s => { const n = Math.ceil(g / PER[s] - 1e-9); return n <= 30 - v[s] ? `${SLAB[s]} อีก ${n} ข้อ` : null; };
  const opts = g > 0 ? ["q", "e", "l"].map(need).filter(Boolean) : [];
  let plan = "";
  if (g > 0 && !opts.length) {
    let r = g; const add = [];
    for (const s of ["q", "e", "l"]) { if (r <= 1e-9) break; const n = Math.min(30 - v[s], Math.ceil(r / PER[s] - 1e-9)); if (n > 0) { add.push(`${SLAB[s]} +${n}`); r -= n * PER[s]; } }
    plan = r > 1e-9 ? "เป้านี้สูงเกินกว่าที่จะเพิ่มได้จากคะแนนตอนนี้" : `ใช้ข้อน้อยที่สุด: ${add.join(", ")} (เริ่มจาก Quant เพราะได้ข้อละ 1.5)`;
  }
  $("#sgap").innerHTML = g <= 0 ? `<b>ถึงเป้าแล้ว</b> ทุนให้คนที่คะแนนสูงสุด ถ้ายังมีแรง ดันต่อได้อีก`
    : `<b>ขาดอีก ${f1(g)} คะแนน</b> ${opts.length ? `เพิ่มด้านเดียว: ${opts.join(" หรือ ")}` : plan}`;
  saveT();
}

/* ---------- roadmap ---------- */
function road() {
  const a = AY(), mY = d => `${MO[d.getMonth()]} ${be(d)}`;
  const at = o => o && new Date(a + o[0], o[1] - 1, o[2]);
  return `<section class="sec tint" id="t-road" aria-labelledby="t-road-h"><div class="wrap">
    ${head("t-road", "Road to BBM", `แผนของ Dek${esc(T.co)} ถึงวันยื่น`, "แบ่งเป็น 6 ช่วง วันที่ทั้งหมดประมาณจากรอบรับสมัคร 2570 รอบของรุ่นนายอาจเลื่อนได้ เมื่อมีประกาศจริงให้ยึดประกาศ")}
    <ol class="road">${TR.phases.map(p => {
      const f = at(p.from), t = at(p.to), st = t < TODAY ? "done" : (!f || f <= TODAY) ? "now" : "next";
      let prog = "";
      if (st === "now" && f) prog = `<div class="ph-p" aria-hidden="true"><i style="width:${Math.min(100, Math.max(2, days(f, TODAY) / days(f, t) * 100)).toFixed(0)}%"></i></div>`;
      return `<li class="ph ${st}">
        <div class="ph-d"><b lang="en">${esc(p.en)}</b><span>${f ? `${mY(f)} – ${mY(t)}` : `ถึง ${mY(t)}`}</span></div>
        <div class="ph-b"><h3>${esc(p.th)}${st === "now" ? `<span class="here">คุณอยู่ตรงนี้</span>` : st === "done" ? `<span class="pd">ผ่านช่วงนี้แล้ว</span>` : ""}</h3>${prog}<ul class="ul">${p.goals.map(g => `<li>${esc(g)}</li>`).join("")}</ul></div>
      </li>`; }).join("")}</ol>
  </div></section>`;
}

/* ---------- mock log ---------- */
function mock() {
  return `<section class="sec" id="t-mock" aria-labelledby="t-mock-h"><div class="wrap">
    ${head("t-mock", "Mock log", "บันทึกคะแนน Mock", "ลงคะแนนทุกครั้งที่ทำชุดเต็มด้านละ 30 ข้อ เว็บจะคิดคะแนนถ่วงน้ำหนักแบบ BBM และวาดกราฟให้เห็นว่าเข้าใกล้เป้าแค่ไหน")}
    <div class="mock">
      <form class="panel mform" id="mform" novalidate>
        <h3>เพิ่มคะแนนครั้งใหม่</h3>
        <label class="fld"><span>วันที่ทำ</span><input type="date" id="md" value="${TODAYK}" max="${TODAYK}" required></label>
        ${SECS.map(s => `<label class="fld"><span>${SLAB[s]} (ข้อที่ถูก จาก 30)</span><input type="number" id="m-${s}" min="0" max="30" step="1" inputmode="numeric" required></label>`).join("")}
        <p class="merr" id="merr" role="alert"></p>
        <button type="submit" class="btn pri">${icon("plus")}บันทึก</button>
      </form>
      <div class="panel mchart">
        <div class="mc-h"><h3>คะแนนรวมถ่วงน้ำหนัก</h3><p id="mdelta"></p></div>
        <div class="chart" id="chart"></div>
        <div class="tip" id="ctip" hidden></div>
        <ul class="mtips">
          <li><b>จับเวลาจริง</b> ด้านละ 40 นาที ทำ 3 ด้านต่อกันเหมือนวันสอบ ใช้ ${ext(D.seesolo.url + "#/forward", "Full Mock ใน Seesolo")} ได้</li>
          <li><b>ตรวจแล้วจดข้อผิด</b> แยกว่าไม่รู้ อ่านพลาด หรือเวลาไม่พอ</li>
          <li><b>ทุก 2 สัปดาห์</b> พอให้เห็นพัฒนาการ ไม่ถี่จนไม่มีเวลาซ่อมจุดอ่อน</li>
        </ul>
      </div>
    </div>
    <div class="tbl-wrap" tabindex="0" style="margin-top:18px"><table class="mtab" id="mtab"></table></div>
  </div></section>`;
}
function mockDraw() {
  const el = $("#chart"); if (!el) return;
  const M = T.mocks, tab = $("#mtab"), dl = $("#mdelta");
  if (!M.length) {
    el.innerHTML = `<p class="empty">ยังไม่มีคะแนน ลองทำตัวอย่างข้อสอบทางการแบบจับเวลา แล้วลงคะแนนครั้งแรก</p>`;
    tab.innerHTML = ""; dl.textContent = ""; tab.closest(".tbl-wrap").hidden = true; return;
  }
  tab.closest(".tbl-wrap").hidden = false;
  const W = 640, H = 250, L = 40, R = 18, Tp = 16, B = 30, iw = W - L - R, ih = H - Tp - B;
  const x = i => M.length === 1 ? L + iw / 2 : L + i / (M.length - 1) * iw, y = v => Tp + ih - v / 100 * ih;
  const cs = M.map(m => comp(m.q, m.l, m.e));
  const grid = [0, 25, 50, 75, 100].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${L - 8}" y="${y(v) + 4}" class="ax" text-anchor="end">${v}</text>`).join("");
  const path = cs.map((c, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(c).toFixed(1)}`).join("");
  const dots = cs.map((c, i) => `<circle cx="${x(i).toFixed(1)}" cy="${y(c).toFixed(1)}" r="4.5" class="dot"/>`).join("");
  const lab = i => { const d = pkey(M[i].d); return `${d.getDate()} ${MO[d.getMonth()]}`; };
  const xl = (M.length === 1 ? [0] : [0, M.length - 1]).map(i => `<text x="${x(i)}" y="${H - 8}" class="ax" text-anchor="${M.length === 1 ? "middle" : i ? "end" : "start"}">${lab(i)}</text>`).join("");
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="กราฟคะแนนรวม ${M.length} ครั้ง ล่าสุด ${f1(cs[cs.length - 1])} เป้า ${T.tgt}">
    ${grid}
    <line x1="${L}" x2="${W - R}" y1="${y(T.tgt)}" y2="${y(T.tgt)}" class="tgl"/>
    <text x="${W - R}" y="${y(T.tgt) - 6}" class="tgt" text-anchor="end">เป้า ${T.tgt}</text>
    ${M.length > 1 ? `<path d="${path}" class="ln"/>` : ""}${dots}${xl}
    <line id="cx" class="cx" x1="0" x2="0" y1="${Tp}" y2="${Tp + ih}" visibility="hidden"/>
    <rect x="${L}" y="${Tp}" width="${iw}" height="${ih}" fill="transparent" id="chit"/>
  </svg>`;
  const hit = $("#chit"), tip = $("#ctip"), cx = $("#cx"), svg = $("svg", el);
  const show = e => {
    const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) / r.width * W;
    let bi = 0; M.forEach((_, i) => { if (Math.abs(x(i) - px) < Math.abs(x(bi) - px)) bi = i; });
    cx.setAttribute("x1", x(bi)); cx.setAttribute("x2", x(bi)); cx.setAttribute("visibility", "visible");
    const m = M[bi];
    tip.replaceChildren();
    const b = document.createElement("b"); b.textContent = f1(cs[bi]);
    const s1 = document.createElement("span"); s1.textContent = fd(pkey(m.d));
    const s2 = document.createElement("small"); s2.textContent = `Quant ${m.q} · Qual ${m.l} · English ${m.e}`;
    tip.append(b, s1, s2); tip.hidden = false;
    const pr = el.getBoundingClientRect(), tx = x(bi) / W * r.width + (r.left - pr.left);
    tip.style.left = `${Math.min(Math.max(tx, 70), pr.width - 70)}px`;
    tip.style.top = `${y(cs[bi]) / H * r.height + (r.top - pr.top) - 12}px`;
  };
  hit.addEventListener("pointermove", show);
  hit.addEventListener("pointerdown", show);
  hit.addEventListener("pointerleave", () => { tip.hidden = true; cx.setAttribute("visibility", "hidden"); });
  const last = cs[cs.length - 1], best = Math.max(...cs);
  dl.textContent = `ล่าสุด ${f1(last)}${cs.length > 1 ? ` (${last - cs[cs.length - 2] >= 0 ? "+" : ""}${f1(last - cs[cs.length - 2])} จากครั้งก่อน)` : ""} · ดีที่สุด ${f1(best)}`;
  tab.innerHTML = `<caption class="sr">ตารางคะแนน Mock ทั้งหมด</caption><thead><tr><th scope="col">วันที่</th><th scope="col" class="n">Quant</th><th scope="col" class="n">Qual</th><th scope="col" class="n">English</th><th scope="col" class="n">รวมถ่วงน้ำหนัก</th><th scope="col"><span class="sr">ลบ</span></th></tr></thead>
    <tbody>${M.map((m, i) => `<tr><td>${esc(fd(pkey(m.d)))}</td><td class="n">${m.q}</td><td class="n">${m.l}</td><td class="n">${m.e}</td><td class="n"><b>${f1(cs[i])}</b></td><td><button type="button" class="btn sm line" data-del="${i}" aria-label="ลบคะแนนวันที่ ${esc(fd(pkey(m.d)))}">ลบ</button></td></tr>`).reverse().join("")}</tbody>`;
}
function mockAdd(e) {
  e.preventDefault();
  const d = $("#md").value, v = Object.fromEntries(SECS.map(s => [s, $(`#m-${s}`).value.trim()]));
  const err = $("#merr");
  if (!okKey(d) || pkey(d) > TODAY) { err.textContent = "เลือกวันที่ที่ไม่เกินวันนี้"; return; }
  for (const s of SECS) { const n = Number(v[s]); if (v[s] === "" || !Number.isInteger(n) || n < 0 || n > 30) { err.textContent = `${SLAB[s]} ต้องเป็นจำนวนเต็ม 0–30`; $(`#m-${s}`).focus(); return; } }
  err.textContent = "";
  T.mocks.push({ d, q: +v.q, l: +v.l, e: +v.e });
  T.mocks.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
  if (T.mocks.length > 200) T.mocks.shift();
  saveT(); mockDraw();
  SECS.forEach(s => { $(`#m-${s}`).value = ""; });
  const c = comp(+v.q, +v.l, +v.e);
  toast(c >= T.tgt ? `${f1(c)} ถึงเป้าแล้ว` : `บันทึกแล้ว ${f1(c)} ขาดอีก ${f1(T.tgt - c)}`);
  if (c >= T.tgt) confetti();
}

/* ---------- interview ---------- */
const TQ = { i: dayNum % TR.talk.qs.length, run: false, end: 0, total: 60, iv: 0 };
function talk() {
  const [cat, q] = TR.talk.qs[TQ.i];
  return `<section class="sec tint" id="t-talk" aria-labelledby="t-talk-h"><div class="wrap">
    ${head("t-talk", "Interview practice", "ซ้อมสัมภาษณ์ภาษาอังกฤษ", "สัมภาษณ์ BBM เป็นภาษาอังกฤษ ไม่ผ่านสัมภาษณ์ คะแนนสอบจะไม่ถูกพิจารณา คำถามชุดนี้เว็บนี้แต่งจากแนวที่พบบ่อย ไม่ใช่คำถามจริงของโครงการ")}
    <div class="talk">
      <div class="panel tq">
        <p class="qtag e" id="tcat" lang="en">${esc(cat)}</p>
        <p class="tqq" id="tqq" lang="en" aria-live="polite">${esc(q)}</p>
        <div class="row"><button type="button" class="btn pri" id="tnext">${icon("shuffle")}สุ่มคำถาม</button><button type="button" class="btn line" data-tt="60">${icon("mic")}พูด 60 วิ</button><button type="button" class="btn line" data-tt="90">${icon("mic")}พูด 90 วิ</button></div>
        <div class="tt"><svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="bg"/><circle cx="32" cy="32" r="26" class="fg" id="tring" stroke-dasharray="${RC.toFixed(2)}" stroke-dashoffset="0"/></svg><output id="ttime" class="num">01:00</output><span id="tmsg">กดพูด แล้วตอบออกเสียงจริง อัดเสียงไว้ฟังทีหลังยิ่งดี</span></div>
      </div>
      <div class="tips">${TR.talk.tips.map(([h, d]) => `<div><b>${esc(h)}</b><span>${esc(d)}</span></div>`).join("")}</div>
    </div>
    <details class="allq"><summary>ดูคำถามทั้งหมด ${TR.talk.qs.length} ข้อ${icon("down")}</summary><ol lang="en">${TR.talk.qs.map(([c, q]) => `<li><small>${esc(c)}</small>${esc(q)}</li>`).join("")}</ol></details>
  </div></section>`;
}
function ttDraw() {
  const left = TQ.run ? Math.max(0, (TQ.end - Date.now()) / 1000) : TQ.total, s = Math.ceil(left);
  $("#ttime").textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
  $("#tring").style.strokeDashoffset = (RC * (1 - left / TQ.total)).toFixed(2);
  if (TQ.run && left <= 0) { TQ.run = false; clearInterval(TQ.iv); $("#tmsg").textContent = "หมดเวลา สรุปประเด็นให้จบในประโยคเดียว"; beep(); }
}
function ttStart(sec) {
  TQ.total = sec; TQ.end = Date.now() + sec * 1000; TQ.run = true;
  clearInterval(TQ.iv); TQ.iv = setInterval(ttDraw, 200);
  $("#tmsg").textContent = "พูดได้เลย"; ttDraw();
}

/* ---------- small details ---------- */
function kit() {
  const a = AY();
  return `<section class="sec" id="t-kit" aria-labelledby="t-kit-h"><div class="wrap">
    ${head("t-kit", "Small details, big difference", "รายละเอียดเล็กๆ ที่ตัดสินผล", "เรื่องที่อยู่ในประกาศแต่คนมักอ่านข้าม")}
    <div class="det">${TR.details.map(([h, d]) => `<div><b>${esc(h)}</b><p>${esc(d)}</p></div>`).join("")}</div>
    <div class="g2" style="margin-top:20px">
      <div class="panel"><h3>เตรียมของวันสอบ FORWARD</h3><ul class="ul">${TR.dayKit.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      <div class="panel"><h3>ช่วงสอบภาษาอังกฤษของ Dek${esc(T.co)}</h3>
        <p>ผลสอบต้องอายุไม่เกิน 2 ปีนับถึงวันสมัคร ถ้ายื่นรอบ Inter Portfolio 1 ช่วง ธ.ค. ${a + 543} ผลที่สอบหลัง ธ.ค. ${a - 2 + 543} จะยังใช้ได้</p>
        <ul class="ul" style="margin-top:12px;font-size:15px">
          <li>ช่วงที่เหมาะสอบครั้งแรก: ต.ค. ${a - 1 + 543} – มี.ค. ${a + 543} ยังเหลือเวลาสอบแก้ก่อนยื่น</li>
          <li>ขั้นต่ำ: IELTS 6.0 (ทุกพาร์ท 5.5) หรือ TOEFL iBT 80 หรือ TU-GET PBT 550 / CBT 80</li>
          <li>ขั้นต่ำคือแค่ผ่านเกณฑ์ ส่วน English ใน FORWARD มีน้ำหนัก 30% ฝึกอังกฤษจึงได้สองต่อ</li>
        </ul></div>
    </div>
  </div></section>`;
}

/* ---------- backup + restore ---------- */
function backup() {
  return `<section class="sec tint" id="t-data" aria-labelledby="t-data-h"><div class="wrap">
    ${head("t-data", "Backup", "สำรองและกู้ข้อมูล", "ข้อมูลการฝึกอยู่ในเบราว์เซอร์นี้เท่านั้น ถ้าเปลี่ยนเครื่อง ล้างประวัติ หรือเปิดโหมดไม่ระบุตัวตน ข้อมูลหายหมด สำรองเป็นไฟล์ไว้สัปดาห์ละครั้ง")}
    <div class="g2 bk">
      <div class="panel">
        <h3>${icon("download")}สำรองข้อมูล</h3>
        <p class="bk-s" id="bksum"></p>
        <p class="bk-l" id="bklast"></p>
        <div class="row"><button type="button" class="btn pri" id="bkdl">${icon("download")}ดาวน์โหลดไฟล์สำรอง</button><button type="button" class="btn line" id="bkcp">${icon("copy")}คัดลอกเป็นข้อความ</button></div>
        <label class="bk-out" id="bkoutw" hidden><span>ข้อความสำรอง เก็บไว้ในโน้ตหรือส่งเข้าแชตตัวเอง</span><textarea id="bkout" rows="4" readonly></textarea></label>
      </div>
      <div class="panel">
        <h3>${icon("upload")}กู้ข้อมูล</h3>
        <p class="bk-s">เลือกไฟล์ .json ที่สำรองไว้ หรือวางข้อความสำรอง ข้อมูลในเบราว์เซอร์นี้จะถูกแทนที่ทั้งหมด</p>
        <div class="row"><label class="btn line bk-f">${icon("upload")}เลือกไฟล์สำรอง<input type="file" id="bkfile" accept=".json,application/json,text/plain" class="sr"></label></div>
        <details class="bk-p"><summary>วางข้อความสำรองแทน</summary>
          <label class="fld"><span>ข้อความสำรอง</span><textarea id="bkin" rows="4" spellcheck="false"></textarea></label>
          <button type="button" class="btn line sm" id="bkchk">ตรวจข้อความ</button>
        </details>
        <div class="bk-cf" id="bkcf" hidden>
          <p id="bkcft"></p>
          <div class="row"><button type="button" class="btn pri" id="bkok">ยืนยัน แทนที่ข้อมูล</button><button type="button" class="btn line" id="bkno">ยกเลิก</button></div>
        </div>
        <p class="bk-m" id="bkmsg" role="status" aria-live="polite"></p>
      </div>
    </div>
  </div></section>`;
}
const BK = { p: null };
const bkFacts = (t, s) => {
  const days = Object.values(t.log).filter(v => v.m.length >= 3).length;
  const fm = Object.values(t.log).reduce((a, v) => a + v.f, 0);
  return `Dek${t.co} · ฝึกครบเกณฑ์ ${days} วัน · โฟกัส ${f1(fm / 60)} ชม. · Mock ${t.mocks.length} ครั้ง · เช็กลิสต์ ${Object.keys(s.ck).length}/${D.checklist.length}`;
};
const ago = k => { const n = Math.round((TODAY - pkey(k)) / 864e5); return n <= 0 ? "วันนี้" : n === 1 ? "เมื่อวาน" : `${n} วันก่อน`; };
function bkDraw() {
  const a = $("#bksum"); if (!a) return;
  a.textContent = "ตอนนี้มี: " + bkFacts(T, S);
  const l = $("#bklast");
  l.textContent = T.bk ? `สำรองล่าสุด ${fd(pkey(T.bk))} (${ago(T.bk)})` : "ยังไม่เคยสำรอง";
  l.classList.toggle("due", !T.bk || (TODAY - pkey(T.bk)) / 864e5 >= 7);
}
function bkText() {
  const t = { ...T }; delete t.view;
  return JSON.stringify({ app: "bbm-guide", v: 1, at: new Date().toISOString(), train: t, guide: { g: S.g, ck: S.ck, nat: S.nat, co: S.co, su: S.su } });
}
function bkMark() { T.bk = dkey(new Date()); saveT(); bkDraw(); }
function bkDownload() {
  try {
    const u = URL.createObjectURL(new Blob([bkText()], { type: "application/json" }));
    const a = document.createElement("a"); a.href = u; a.download = `bbm-guide-backup-${dkey(new Date())}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 4000);
    bkMark(); toast("ดาวน์โหลดไฟล์สำรองแล้ว");
  } catch (e) { $("#bkmsg").textContent = "ดาวน์โหลดไม่ได้ในเบราว์เซอร์นี้ ลองใช้ปุ่มคัดลอกเป็นข้อความแทน"; }
}
function bkCopy() {
  const w = $("#bkoutw"), o = $("#bkout");
  o.value = bkText(); w.hidden = false; o.focus(); o.select();
  const done = ok => { bkMark(); $("#bkmsg").textContent = ""; toast(ok ? "คัดลอกข้อความสำรองแล้ว" : "เลือกข้อความไว้แล้ว กดคัดลอกเองได้เลย"); };
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(o.value).then(() => done(true), () => done(false));
  else done(false);
}
function bkRead(txt) {
  const msg = $("#bkmsg"); BK.p = null; $("#bkcf").hidden = true;
  let d = null;
  try { d = JSON.parse(String(txt).trim()); } catch (e) {}
  if (!d || typeof d !== "object" || d.app !== "bbm-guide" || !d.train || typeof d.train !== "object") { msg.textContent = "ไฟล์หรือข้อความนี้ไม่ใช่ข้อมูลสำรองของ BBM Guide"; return; }
  const t = sanT(d.train), s = sanS(d.guide);
  const at = typeof d.at === "string" && !isNaN(Date.parse(d.at)) ? new Date(d.at) : null;
  BK.p = { t, s };
  msg.textContent = "";
  $("#bkcft").innerHTML = `<b>ในไฟล์สำรอง${at ? ` (${esc(fd(at))})` : ""}</b><span>${esc(bkFacts(t, s))}</span><b>ในเบราว์เซอร์นี้ (จะถูกแทนที่)</b><span>${esc(bkFacts(T, S))}</span>`;
  $("#bkcf").hidden = false; $("#bkok").focus();
}
function bkApply() {
  if (!BK.p) return;
  const { t, s } = BK.p; BK.p = null;
  Object.assign(T, t, { view: "train" }); Object.assign(S, s);
  saveT(); save();
  render(); setView("train", false); spy();
  const sec = $("#t-data"); if (sec) sec.scrollIntoView({ block: "start" });
  $("#bkmsg").textContent = "กู้ข้อมูลเรียบร้อย";
  toast("กู้ข้อมูลแล้ว"); confetti(90);
}

/* ---------- quote band, motion helpers ---------- */
function band(off) {
  const qs = TR.quotes.slice(off, off + 7), line = qs.map(q => `<span>${esc(q)}</span>`).join(`<i aria-hidden="true">✦</i>`);
  return `<div class="qband" aria-hidden="true"><div class="mq">${line}<i>✦</i>${line}<i>✦</i></div></div>`;
}
function confetti(n = 140) {
  if (RM) return;
  const c = document.createElement("canvas"), dpr = Math.min(2, window.devicePixelRatio || 1);
  c.className = "cf"; c.width = innerWidth * dpr; c.height = innerHeight * dpr;
  document.body.appendChild(c);
  const x = c.getContext("2d"), cols = ["#1a56db", "#2f6fe8", "#6ea8ff", "#9fc1ff", "#0b2a6b", "#c9dcff"];
  const P = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 160, y: innerHeight * .35, vx: (Math.random() - .5) * 14, vy: -Math.random() * 13 - 4, r: Math.random() * 6 + 4, a: Math.random() * 6, va: (Math.random() - .5) * .3, c: cols[Math.random() * cols.length | 0] }));
  const t0 = performance.now();
  (function fr(t) {
    const k = (t - t0) / 1800;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, innerWidth, innerHeight);
    P.forEach(p => { p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.globalAlpha = Math.max(0, 1 - k); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); });
    if (k < 1) requestAnimationFrame(fr); else c.remove();
  })(t0);
}
let AC = null;
function beep() {
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    [0, .18, .36].forEach((d, i) => { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.value = [660, 880, 1100][i]; g.gain.setValueAtTime(.0001, AC.currentTime + d); g.gain.exponentialRampToValueAtTime(.18, AC.currentTime + d + .02); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime + d + .16); o.connect(g).connect(AC.destination); o.start(AC.currentTime + d); o.stop(AC.currentTime + d + .18); });
  } catch (e) {}
}
let toastT = 0;
function toast(msg) {
  const t = $("#toast"); if (!t) return;
  t.textContent = msg; t.classList.add("on");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("on"), 2600);
}
function countUp(el) {
  const to = +el.dataset.count; if (!to || RM) return;
  const t0 = performance.now(), dur = 1300;
  (function fr(t) { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = money(Math.round(to * e)); if (k < 1) requestAnimationFrame(fr); })(t0);
  setTimeout(() => { el.textContent = money(to); }, dur + 200);
}
let RIO = null;
function reveal(root) {
  if (RM || !("IntersectionObserver" in window)) return;
  document.documentElement.classList.add("rv-on");
  RIO = RIO || new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); RIO.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
  $$(".sec .wrap > *", root).forEach(el => { if (!el.classList.contains("in")) { el.classList.add("rv"); RIO.observe(el); } });
}

/* ---------- countdown tick ---------- */
let TKI = 0;
function tick() {
  const tg = target(), d = $("#tk-d"); if (!tg || !d) return;
  let ms = Math.max(0, tg.at - Date.now());
  const dd = Math.floor(ms / 864e5); ms -= dd * 864e5;
  const hh = Math.floor(ms / 36e5); ms -= hh * 36e5;
  const mm = Math.floor(ms / 6e4); ms -= mm * 6e4;
  const ss = Math.floor(ms / 1e3);
  [["#tk-d", String(dd)], ["#tk-h", pad(hh)], ["#tk-m", pad(mm)], ["#tk-s", pad(ss)]].forEach(([s, v]) => {
    const el = $(s); if (el.textContent !== v) { el.textContent = v; if (!RM) { el.classList.remove("flip"); void el.offsetWidth; el.classList.add("flip"); } }
  });
}
function tickCtl() {
  clearInterval(TKI);
  if (V === "train" && !document.hidden) { tick(); TKI = setInterval(tick, 1000); }
}

/* =====================================================================
   RENDER + EVENTS
   ===================================================================== */
let V = "guide";
const guideHTML = () => hero() + about() + curriculum() + week() + careers() + compare() + admissions() + board() + checklist() + fees() + scholarship() + life() + faq() + contact();
const trainHTML = () => tHero() + today() + drill() + band(0) + forward() + road() + band(7) + mock() + talk() + band(14) + kit() + backup();
function heatEnd() { const w = $(".heat-wrap"); if (w) w.scrollLeft = w.scrollWidth; }
function trainAfter() {
  misProg(); ftDraw(); drillStats(); simDraw(); mockDraw(); tick(); heatEnd(); bkDraw();
  reveal($("#v-train"));
  if (V === "train") $$("#v-train [data-count]").forEach(countUp);
}
function render() {
  $("#app").innerHTML = `<div id="v-guide">${guideHTML()}</div><div id="v-train" hidden>${trainHTML()}</div>`;
  courseList(); ckProg(); feeCalc(); trainAfter();
  reveal($("#v-guide"));
  $("#upd").textContent = D.updated;
}
function setView(v, top = true) {
  if (v !== "guide" && v !== "train") return;
  const changed = V !== v;
  V = v; T.view = v; saveT();
  $("#v-guide").hidden = v !== "guide"; $("#v-train").hidden = v !== "train";
  $("#nav").hidden = v !== "guide"; $("#nav-t").hidden = v !== "train";
  $$("button[data-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.view === v)));
  document.body.dataset.view = v;
  if (top) window.scrollTo({ top: 0, behavior: "auto" });
  if (changed && v === "train") { $$("#v-train [data-count]").forEach(countUp); heatEnd(); }
  navOv(); tickCtl();
}
function navOv() { $$(".nav").forEach(n => n.classList.toggle("ov", !n.hidden && n.scrollWidth > n.clientWidth + 2 && n.scrollLeft + n.clientWidth < n.scrollWidth - 2)); }
window.addEventListener("resize", navOv);
document.addEventListener("scroll", e => { if (e.target.classList && e.target.classList.contains("nav")) navOv(); }, true);
function rerenderTrain() {
  const y = window.scrollY;
  $("#v-train").innerHTML = trainHTML(); trainAfter(); spy();
  window.scrollTo({ top: y, behavior: "auto" });
}
function setGroup(g) {
  S.g = S.g === g && g !== "all" ? "all" : g;
  $$("[data-g]").forEach(b => { if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", String(b.dataset.g === S.g)); });
  $("#cells").classList.toggle("dim", S.g !== "all");
  $$("#cells i").forEach(i => i.classList.toggle("hi", i.dataset.g === S.g));
  courseList(); save();
}
document.addEventListener("click", e => {
  const vb = e.target.closest("button[data-view], button[data-go]");
  if (vb) { setView(vb.dataset.view || vb.dataset.go); return; }
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    const id = a.getAttribute("href").slice(1);
    if (id === "top" && V === "train") { e.preventDefault(); window.scrollTo({ top: 0 }); return; }
    const el = id && document.getElementById(id);
    if (el) { const inT = !!el.closest("#v-train"), inG = !!el.closest("#v-guide"); if ((inT && V !== "train") || (inG && V !== "guide")) setView(inT ? "train" : "guide", false); }
    return;
  }
  const g = e.target.closest("button[data-g]");
  if (g) { setGroup(g.dataset.g); return; }
  const sg = e.target.closest("button[data-seg]");
  if (sg) {
    const k = sg.dataset.seg;
    if (k === "tco") { if (T.co !== sg.dataset.v) { T.co = sg.dataset.v; saveT(); rerenderTrain(); } return; }
    if (k === "pre") { if (FT.run || FT.left < FT.total) return; T.pre = +sg.dataset.v; FT.total = FT.left = T.pre * 60; saveT(); $$('button[data-seg="pre"]').forEach(b => b.setAttribute("aria-pressed", String(b === sg))); ftDraw(); return; }
    S[k] = sg.dataset.v;
    $$(`button[data-seg="${k}"]`).forEach(b => b.setAttribute("aria-pressed", String(b === sg)));
    feeCalc(); save(); return;
  }
  if (e.target.closest("#sudn")) { S.su = Math.max(0, S.su - 1); feeCalc(); save(); return; }
  if (e.target.closest("#suup")) { S.su = Math.min(4, S.su + 1); feeCalc(); save(); return; }
  if (e.target.closest("#ckreset")) {
    if (!Object.keys(S.ck).length || confirm("ล้างเช็กลิสต์ทั้งหมด?")) { S.ck = {}; $$("[data-ck]").forEach(i => { i.checked = false; }); ckProg(); save(); }
    return;
  }
  /* training */
  if (e.target.closest("#qnext")) { T.qo = (T.qo + 1) % 1000; saveT(); const q = $("#qtext"); q.textContent = quote(); if (!RM) { q.classList.remove("swap"); void q.offsetWidth; q.classList.add("swap"); } return; }
  if (e.target.closest("#fgo")) { if (FT.run) ftPause(); else ftStart(); return; }
  if (e.target.closest("#fstop")) { ftStop(); return; }
  const an = e.target.closest("button[data-ans]");
  if (an) { answer(an); return; }
  if (e.target.closest("#dnew")) { T.dr.off = (T.dr.off + 1) % 1000; saveT(); $("#qgrid").innerHTML = drillSet().map(qCard).join(""); return; }
  const del = e.target.closest("button[data-del]");
  if (del) { const i = +del.dataset.del; if (T.mocks[i] && confirm(`ลบคะแนนวันที่ ${fd(pkey(T.mocks[i].d))}?`)) { T.mocks.splice(i, 1); saveT(); mockDraw(); } return; }
  if (e.target.closest("#tnext")) {
    let i = TQ.i; if (TR.talk.qs.length > 1) while (i === TQ.i) i = Math.floor(Math.random() * TR.talk.qs.length);
    TQ.i = i; $("#tcat").textContent = TR.talk.qs[i][0]; $("#tqq").textContent = TR.talk.qs[i][1];
    TQ.run = false; clearInterval(TQ.iv); TQ.total = 60; ttDraw(); $("#tmsg").textContent = "คิด 10 วินาที แล้วกดพูด"; return;
  }
  const tt = e.target.closest("button[data-tt]");
  if (tt) { ttStart(+tt.dataset.tt); return; }
  if (e.target.closest("#bkdl")) { bkDownload(); return; }
  if (e.target.closest("#bkcp")) { bkCopy(); return; }
  if (e.target.closest("#bkchk")) { bkRead($("#bkin").value); return; }
  if (e.target.closest("#bkok")) { bkApply(); return; }
  if (e.target.closest("#bkno")) { BK.p = null; $("#bkcf").hidden = true; $("#bkmsg").textContent = "ยกเลิกแล้ว ข้อมูลเดิมยังอยู่ครบ"; return; }
});
document.addEventListener("change", e => {
  const c = e.target.closest("[data-ck]");
  if (c) { if (c.checked) S.ck[c.dataset.ck] = true; else delete S.ck[c.dataset.ck]; ckProg(); save(); return; }
  const m = e.target.closest("[data-mis]");
  if (m) { setM(m.dataset.mis, m.checked); return; }
  if (e.target.id === "bkfile") {
    const f = e.target.files && e.target.files[0]; e.target.value = "";
    if (!f) return;
    if (f.size > 2e6) { $("#bkmsg").textContent = "ไฟล์ใหญ่เกินไป ไม่น่าใช่ไฟล์สำรองของเว็บนี้"; return; }
    const r = new FileReader();
    r.onload = () => bkRead(r.result);
    r.onerror = () => { $("#bkmsg").textContent = "อ่านไฟล์ไม่ได้ ลองเลือกใหม่อีกครั้ง"; };
    r.readAsText(f);
  }
});
document.addEventListener("input", e => {
  if (e.target.id === "cq") { S.q = e.target.value; courseList(); return; }
  if (e.target.matches("[data-sim]")) { simDraw(); if (e.target.id === "sr-t") mockDraw(); return; }
  if (e.target.id === "why") { T.why = e.target.value.slice(0, 200); saveT(); }
});
document.addEventListener("submit", e => { if (e.target.id === "mform") mockAdd(e); });
document.addEventListener("pointerover", e => {
  const c = e.target.closest("#heat i"), tip = $("#htip");
  if (!tip) return;
  if (!c || c.classList.contains("lx")) { tip.hidden = true; return; }
  const k = c.dataset.d, n = cnt(k), f = T.log[k] ? T.log[k].f : 0;
  tip.replaceChildren();
  const b = document.createElement("b"); b.textContent = `${n}/6 ภารกิจ`;
  const s = document.createElement("span"); s.textContent = `${fd(pkey(k))}${f ? ` · โฟกัส ${f} นาที` : ""}`;
  tip.append(b, s); tip.hidden = false;
  const p = c.closest(".heatp").getBoundingClientRect(), r = c.getBoundingClientRect();
  tip.style.left = `${Math.min(Math.max(r.left - p.left + r.width / 2, 80), p.width - 80)}px`;
  tip.style.top = `${r.top - p.top - 8}px`;
});
document.addEventListener("visibilitychange", tickCtl);

function spy() {
  const links = $$("#nav a, #nav-t a"), map = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  if (!("IntersectionObserver" in window)) return;
  if (spy.io) spy.io.disconnect();
  const io = spy.io = new IntersectionObserver(es => {
    es.forEach(en => {
      if (!en.isIntersecting) return;
      const a = map.get(en.target.id);
      if (!a) return;
      const nav = a.parentElement, sib = $$("a", nav);
      sib.forEach(l => { l.classList.toggle("on", l === a); if (l === a) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); });
      const r = a.getBoundingClientRect(), nr = nav.getBoundingClientRect();
      if (r.left < nr.left || r.right > nr.right) nav.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

render();
{
  const h = decodeURIComponent(location.hash.slice(1)), el = h && document.getElementById(h);
  const v = el && el.closest("#v-train") ? "train" : el && el.closest("#v-guide") ? "guide" : T.view;
  setView(v, false);
  if (el) requestAnimationFrame(() => el.scrollIntoView());
}
spy();
}

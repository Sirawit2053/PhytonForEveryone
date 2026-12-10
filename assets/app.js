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
const status = v => {
  const [a, b] = span(v);
  if (TODAY < a) { const n = days(TODAY, a); return { k: "soon", t: n === 1 ? "พรุ่งนี้" : `อีก ${n} วัน` }; }
  if (TODAY > b) return { k: "done", t: "ผ่านแล้ว" };
  const left = days(TODAY, b);
  return { k: "live", t: +a === +b || left === 0 ? "วันนี้" : `เปิดอยู่ เหลือ ${left + 1} วัน` };
};

/* ---------- state, kept only in this browser ---------- */
const KEY = "bbm-guide-v1";
const CO = D.fees.cohorts.map(c => c.id);
const S = { g: "all", q: "", ck: {}, nat: "th", co: "70", su: 0 };
try {
  const d = JSON.parse(localStorage.getItem(KEY) || "null");
  if (d && typeof d === "object") {
    if (d.g === "all" || G[d.g]) S.g = d.g;
    if (d.nat === "th" || d.nat === "in") S.nat = d.nat;
    if (CO.includes(d.co)) S.co = d.co;
    if (Number.isInteger(d.su) && d.su >= 0 && d.su <= 4) S.su = d.su;
    if (d.ck && typeof d.ck === "object") D.checklist.forEach(([id]) => { if (d.ck[id] === true) S.ck[id] = true; });
  }
} catch (e) {}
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
  return D.groups.map(g => Array.from({ length: g.cr }, () => `<i data-g="${g.id}" class="${S.g === g.id ? "hi" : ""}" style="--c:${gc(g.id)}"></i>`).join("")).join("");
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
    ${head("scholarship", "Academic Excellence Scholarship", "ทุนคะแนนสอบเข้าสูงสุด 2570", "ประกาศคณะพาณิชยศาสตร์และการบัญชี ลงวันที่ 26 ต.ค. 2569")}
    <div class="sch">
      <div class="big"><b>${s.n} ทุน</b><p>${esc(s.what).replace("3.5 ปี", `<span class="nw">3.5 ปี</span>`)}<br>สำหรับ${esc(s.who)}</p></div>
      <div class="panel"><h3>เงื่อนไขการรักษาทุน</h3><ul class="ul">${s.keep.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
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

/* ---------- render + events ---------- */
function render() {
  $("#app").innerHTML = hero() + about() + curriculum() + week() + careers() + compare() + admissions() + board() + checklist() + fees() + scholarship() + life() + faq() + contact();
  courseList(); ckProg(); feeCalc();
  $("#upd").textContent = D.updated;
}
function setGroup(g) {
  S.g = S.g === g && g !== "all" ? "all" : g;
  $$("[data-g]").forEach(b => { if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", String(b.dataset.g === S.g)); });
  $("#cells").classList.toggle("dim", S.g !== "all");
  $$("#cells i").forEach(i => i.classList.toggle("hi", i.dataset.g === S.g));
  courseList(); save();
}
document.addEventListener("click", e => {
  const g = e.target.closest("button[data-g]");
  if (g) { setGroup(g.dataset.g); return; }
  const sg = e.target.closest("button[data-seg]");
  if (sg) {
    S[sg.dataset.seg] = sg.dataset.v;
    $$(`button[data-seg="${sg.dataset.seg}"]`).forEach(b => b.setAttribute("aria-pressed", String(b === sg)));
    feeCalc(); save(); return;
  }
  if (e.target.closest("#sudn")) { S.su = Math.max(0, S.su - 1); feeCalc(); save(); return; }
  if (e.target.closest("#suup")) { S.su = Math.min(4, S.su + 1); feeCalc(); save(); return; }
  if (e.target.closest("#ckreset")) {
    if (!Object.keys(S.ck).length || confirm("ล้างเช็กลิสต์ทั้งหมด?")) { S.ck = {}; $$("[data-ck]").forEach(i => { i.checked = false; }); ckProg(); save(); }
  }
});
document.addEventListener("change", e => {
  const c = e.target.closest("[data-ck]");
  if (c) { if (c.checked) S.ck[c.dataset.ck] = true; else delete S.ck[c.dataset.ck]; ckProg(); save(); }
});
document.addEventListener("input", e => { if (e.target.id === "cq") { S.q = e.target.value; courseList(); } });

function spy() {
  const links = $$("#nav a"), map = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(es => {
    es.forEach(en => {
      if (!en.isIntersecting) return;
      const a = map.get(en.target.id);
      if (!a) return;
      links.forEach(l => { l.classList.toggle("on", l === a); if (l === a) l.setAttribute("aria-current", "true"); else l.removeAttribute("aria-current"); });
      const nav = $("#nav"), r = a.getBoundingClientRect(), nr = nav.getBoundingClientRect();
      if (r.left < nr.left || r.right > nr.right) nav.scrollTo({ left: a.offsetLeft - 16, behavior: "smooth" });
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

render();
spy();
}

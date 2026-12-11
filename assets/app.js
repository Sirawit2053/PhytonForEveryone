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
function sanS(d) {
  const o = { g: "all", ck: {}, nat: "th", co: "72", su: 0 };
  if (d && typeof d === "object") {
    if (d.g === "all" || (typeof d.g === "string" && Object.prototype.hasOwnProperty.call(G, d.g))) o.g = d.g;
    if (d.nat === "th" || d.nat === "in") o.nat = d.nat;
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
function cells() {
  let n = 0;
  return D.groups.map(g => Array.from({ length: g.cr }, () => `<i data-g="${g.id}" class="${S.g === g.id ? "hi" : ""}" style="--c:${gc(g.id)};--i:${n++}"></i>`).join("")).join("");
}
function home() {
  const g = grade(), dd = days(TODAY, OPEN72), q = quote();
  const now = g >= 1 && g <= 6 ? `ม.${g}` : "Dek72";
  const steps = [
    ["ตอนนี้", now, "วางฐาน Quant ศัพท์ และผลการเรียน"],
    ["ม.5", "TU-GET PBT 550 ขึ้นไป", "ปิดเกณฑ์ภาษาให้จบก่อนขึ้น ม.6"],
    ["ปี 2571", "สอบ FORWARD", "คะแนนหลักที่ใช้จัดอันดับ (คาดการณ์ปีสอบ)"],
    ["≈ ธ.ค. 2571", "สมัคร Inter Portfolio 1", "สัมภาษณ์ภาษาอังกฤษ ≈ ม.ค. 2572"],
    ["2572", "BBM รหัส 72 · รุ่น 4", "ลุ้นทุนคะแนนสอบเข้าสูงสุด 2 ทุน"]
  ];
  const pb = D.tuget.pbt;
  return `<section class="hero home" id="top" aria-labelledby="top-h"><div class="wrap">
    <div class="hero-top">
      <div class="hero-txt">
        <p class="kick">${icon("info", "ic xs")}คู่มือไม่เป็นทางการ · สำหรับ Dek72</p>
        <h1 id="top-h" tabindex="-1">BBM รุ่น 4<span>Dek72 · รหัส 72 · Thammasat BBM International</span></h1>
        <p class="lead">คู่มือเตรียมยื่น BBM ด้วยคะแนน FORWARD และ TU-GET ข้อมูลจากประกาศทางการ แยกจากค่าคาดการณ์อย่างชัดเจนทุกจุด</p>
        <div class="row hero-cta"><a class="btn hot" href="#/train">${icon("flame")}เริ่มฝึกวันนี้</a><a class="btn ghost" href="#/plan">${icon("map")}แผน 2 ปีของ Dek72</a><a class="btn ghost" href="${esc(D.seesolo.url)}" target="_blank" rel="noopener">${icon("bolt")}ห้องซ้อม Seesolo${icon("ext", "ic xs")}<span class="sr"> (เปิดแท็บใหม่)</span></a></div>
      </div>
      <aside class="route" aria-labelledby="route-h">
        <h2 id="route-h">เส้นทางของ Dek72</h2>
        <ol>${steps.map(([w, t, d], i) => `<li class="${i ? "" : "now"}"><span class="rw">${esc(w)}</span><b>${esc(t)}</b><small>${esc(d)}</small></li>`).join("")}</ol>
        <p class="route-f"><b class="num" data-count="${dd}">${money(dd)}</b><span>วัน ถึงรอบสมัคร IP1 ที่คาดการณ์ (≈ 1 ธ.ค. 2571)</span><em class="badge est">คาดการณ์</em></p>
      </aside>
    </div>
    <dl class="facts">${D.facts.map(f => `<div><dt>${esc(f.k)}</dt><dd>${esc(f.v)}<small>${esc(f.s)}</small></dd></div>`).join("")}</dl>
  </div></section>
  <section class="sec" id="h-tests" aria-labelledby="h-tests-h"><div class="wrap">
    ${head("h-tests", "Two tests, two jobs", "สองสนามสอบ หน้าที่ต่างกัน", "FORWARD คือคะแนนที่ใช้จัดอันดับเรียกสัมภาษณ์และพิจารณาทุน ส่วน TU-GET คือเกณฑ์ภาษาอังกฤษขั้นต่ำที่ต้องผ่าน ไม่มีค่าน้ำหนัก")}
    <div class="duo">
      <a class="duo-c" href="#/forward">
        <p class="duo-k">คะแนนหลัก · ใช้จัดอันดับ</p>
        <h3>FORWARD</h3>
        <p>90 ข้อ 3 ส่วน ส่วนละ 30 ข้อ 40 นาที จัดสอบโดย TCTC</p>
        <div class="wsplit" role="img" aria-label="ค่าน้ำหนักใน BBM: Quant 45 เปอร์เซ็นต์ Qual 25 เปอร์เซ็นต์ English 30 เปอร์เซ็นต์">${D.admit.forward.map(([en, , w], i) => `<i class="s${i}" style="flex:${w}"><b>${w}%</b><small>${["Quant", "Qual", "English"][i]}</small></i>`).join("")}</div>
        <span class="more">รู้จัก FORWARD ${icon("arrow", "ic xs")}</span>
      </a>
      <a class="duo-c" href="#/tuget">
        <p class="duo-k">เกณฑ์ขั้นต่ำ · ผ่านหรือไม่ผ่าน</p>
        <h3>TU-GET PBT</h3>
        <p>ต้องได้ ${pb.bbm} จาก ${money(pb.max)} คะแนน · ค่าสอบ ${money(pb.fee)} บาท · มีสอบทุกเดือน</p>
        <div class="gbar" role="img" aria-label="เกณฑ์ BBM 550 จาก 1,000 คะแนน"><i style="width:${pb.bbm / pb.max * 100}%"></i><em style="left:${pb.bbm / pb.max * 100}%">550</em></div>
        <span class="more">ดูหน้า TU-GET ${icon("arrow", "ic xs")}</span>
      </a>
    </div>
  </div></section>
  <section class="sec" id="h-pages" aria-labelledby="h-pages-h"><div class="wrap">
    ${head("h-pages", "Everything in one place", "ทุกหน้าในคู่มือนี้", "เลือกหน้าที่ต้องการ หรือใช้เมนูด้านบนได้ทุกเมื่อ")}
    <div class="pcards">${PAGES.filter(p => p.id !== "home").map(p => `<a class="pcard" href="#/${p.id}"><span class="pc-i">${icon(p.ic)}</span><b>${esc(p.th)}</b><small>${esc(p.d)}</small></a>`).join("")}</div>
  </div></section>
  <section class="sec" id="h-read" aria-labelledby="h-read-h"><div class="wrap">
    ${head("h-read", "How to read this guide", "อ่านข้อมูลในเว็บนี้อย่างไร")}
    <div class="legend3">
      <div class="panel"><p><em class="badge ok">ประกาศแล้ว</em></p><p>มาจากประกาศหรือเว็บทางการ เช่น ประกาศรับสมัครปีการศึกษา 2570 ประกาศค่าธรรมเนียม และเว็บสถาบันภาษา</p></div>
      <div class="panel"><p><em class="badge est">คาดการณ์</em></p><p>ประเมินจากรูปแบบของรอบ 2570 สำหรับรอบของ Dek72 (ปีการศึกษา 2572) ต้องยึดประกาศจริงเมื่อออก</p></div>
      <div class="panel"><p><em class="badge op">ความเห็นของเว็บนี้</em></p><p>ข้อแนะนำหรือการประเมินเชิงคุณภาพ ไม่ใช่ข้อมูลทางการ ใช้ประกอบการวางแผนเท่านั้น</p></div>
    </div>
    <figure class="qcard light"><blockquote>${esc(q)}</blockquote><figcaption>คำคมประจำวันสำหรับ Dek72 · <a href="#k-q">ดูทั้งหมด</a></figcaption></figure>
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
  return `<section class="sec" id="curriculum" aria-labelledby="curriculum-h"><div class="wrap">
    ${head("curriculum", "Curriculum 2027 · 120 credits", "เรียนอะไรบ้าง", "วิชาศึกษาทั่วไป 24 หน่วยกิต วิชาเฉพาะ 90 หน่วยกิต แบ่งเป็น 3 กลุ่ม กลุ่มละ 30 และวิชาเลือกเสรี 6 หน่วยกิต ไม่มีวิชาเอก ทุกคนเรียนครบทั้งสามกลุ่ม")}
    <div class="cg">
      <div class="cg-h"><b>120 หน่วยกิต ช่องละ 1 หน่วยกิต</b><span>แตะกลุ่มเพื่อดูในแผนภาพและรายวิชา</span></div>
      <div class="cells${S.g === "all" ? "" : " dim"}" id="cells" role="img" aria-label="หลักสูตร 120 หน่วยกิต แต่ละช่องคือ 1 หน่วยกิต: วิชาศึกษาทั่วไป 24 วิชาเฉพาะ 3 กลุ่ม กลุ่มละ 30 และวิชาเลือกเสรี 6">${cells()}</div>
      <div class="cleg" role="group" aria-label="เลือกกลุ่มวิชาเพื่อดูในแผนภาพและรายวิชา">${D.groups.map(g =>
        `<button type="button" data-g="${g.id}" aria-pressed="${S.g === g.id}" style="--c:${gc(g.id)}"><span class="sw"></span><b>${g.cr}</b><small>${esc(g.th)}</small></button>`).join("")}</div>
    </div>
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
  return `<section class="sec" id="admissions" aria-labelledby="admissions-h"><div class="wrap">
    ${head("admissions", "Admissions 2027 · latest announced", "เกณฑ์รับสมัครปีการศึกษา 2570", "รอบล่าสุดที่ประกาศจริง สมัครตรงกับโครงการ 2 รอบ คือ Inter Portfolio 1 และ 2 ผู้สมัครต้องผ่านครบทั้ง 3 ขั้น")}
    <p class="note">${icon("info")}<span>Dek72 จะสมัครในรอบปีการศึกษา 2572 ซึ่งยังไม่ประกาศ เกณฑ์ด้านล่างคือรอบ 2570 ใช้เป็นแนวทางที่ใกล้เคียงที่สุด <em class="badge ok">ประกาศแล้ว</em></span></p>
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
          <div class="tbl-wrap" tabindex="0"><table class="mini"><thead><tr><th>สนามสอบ</th><th>ขั้นต่ำ</th><th>เงื่อนไข</th></tr></thead><tbody>${A.english.map(([t, m, n]) => `<tr${t.startsWith("TU-GET") ? ' class="me"' : ""}><td>${esc(t)}${t === "TU-GET PBT" ? ` <em class="badge ok sm">สนามที่ใช้</em>` : ""}</td><td class="big">${esc(m)}</td><td>${esc(n)}</td></tr>`).join("")}</tbody></table></div>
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
const proj = v => {
  const [a, b] = span(v), A = new Date(a.getFullYear() + 2, a.getMonth(), 1), B = new Date(b.getFullYear() + 2, b.getMonth(), 1);
  const m = d => `${MO[d.getMonth()]} ${be(d)}`;
  return +A === +B ? `≈ ${m(A)}` : `≈ ${m(A)} – ${m(B)}`;
};
function board() {
  return `<section class="sec" id="board" aria-labelledby="board-h"><div class="wrap">
    ${head("board", "Admissions calendar", "ปฏิทินรับสมัคร: รอบ 2570 กับรอบของ Dek72", "คอลัมน์ Dek72 เลื่อนวันที่ของรอบ 2570 ไป 2 ปีและแสดงเพียงระดับเดือน เพื่อไม่ให้ดูแม่นยำเกินจริง")}
    <div class="tbl-wrap" tabindex="0" role="region" aria-label="ปฏิทินรับสมัคร เลื่อนซ้ายขวาได้"><table class="cal">
      <thead><tr><th scope="col">ขั้นตอน</th><th scope="col">IP1 · 2570 <em class="badge ok sm">ประกาศแล้ว</em></th><th scope="col" class="p">IP1 · Dek72 <em class="badge est sm">คาดการณ์</em></th><th scope="col">IP2 · 2570 <em class="badge ok sm">ประกาศแล้ว</em></th><th scope="col" class="p">IP2 · Dek72 <em class="badge est sm">คาดการณ์</em></th></tr></thead>
      <tbody>${D.admit.sched.map(([l, a, b]) => `<tr><th scope="row">${esc(l)}</th><td>${esc(fv(a))}</td><td class="p">${esc(proj(a))}</td><td>${esc(fv(b))}</td><td class="p">${esc(proj(b))}</td></tr>`).join("")}</tbody></table></div>
    <p class="note" style="margin-top:16px">${icon("info")}<span>รอบ 2570 สมัครและชำระเงินที่ bbm.tbs.tu.ac.th ส่วนการยืนยันสิทธิ์ทำในระบบ student.mytcas.com ตามประกาศมหาวิทยาลัยลงวันที่ 17 พ.ย. 2569 วันที่ของ Dek72 จะประกาศจริงประมาณปลายปี 2571</span></p>
  </div></section>`;
}

/* ---------- checklist ---------- */
function ckProg() {
  const n = D.checklist.filter(([id]) => S.ck[id]).length, all = D.checklist.length;
  $("#ckn").textContent = `${n}/${all}`;
  $("#ckbar").style.width = `${(n / all) * 100}%`;
  $("#ckmsg").textContent = n === all ? "ครบแล้ว พร้อมสำหรับวันสมัคร" : `เหลืออีก ${all - n} ข้อ`;
}
function checklist() {
  return `<section class="sec" id="checklist" aria-labelledby="checklist-h"><div class="wrap">
    ${head("checklist", "Application checklist", "เช็กลิสต์ก่อนสมัคร (FORWARD + TU-GET)", "ติ๊กได้ทันที ระบบบันทึกไว้ในเบราว์เซอร์นี้เท่านั้น ไม่ส่งข้อมูลไปที่ใด")}
    <div class="ck">
      <div class="prog"><b id="ckn" class="num">0/0</b><div class="tr" aria-hidden="true"><i id="ckbar"></i></div><p id="ckmsg" aria-live="polite"></p>
        <div class="row"><button type="button" class="btn line" id="ckreset">${icon("reset")}ล้างเช็กลิสต์</button></div></div>
      <ul class="cklist">${D.checklist.map(([id, t]) => `<li><label><input type="checkbox" id="ck-${id}" data-ck="${id}"${S.ck[id] ? " checked" : ""}><span>${esc(t)}</span></label></li>`).join("")}</ul>
    </div>
  </div></section>`;
}

/* ---------- fees ---------- */
function feeCalc() {
  const c = D.fees.cohorts.find(x => x.id === "72"), th = S.nat === "th";
  const term = th ? c.th : c.in, sum = th ? c.su[0] : c.su[1], n = D.fees.terms;
  const total = term * n + sum * S.su;
  $("#ftotal").textContent = `${money(total)} บาท`;
  $("#fwork").textContent = `${n} เทอม × ${money(term)}${S.su ? ` + ภาคฤดูร้อน ${S.su} ครั้ง × ${money(sum)}` : ""} = ${money(total)} บาท`;
  $("#fsu").textContent = S.su;
  $("#sudn").disabled = S.su <= 0; $("#suup").disabled = S.su >= 4;
}
function fees() {
  const F = D.fees;
  return `<section class="sec" id="fees" aria-labelledby="fees-h"><div class="wrap">
    ${head("fees", "Tuition & fees", "ค่าเรียนของรหัส 72", "อัตราจากประกาศมหาวิทยาลัยธรรมศาสตร์ เรื่องอัตราค่าธรรมเนียมการศึกษาของหลักสูตรนี้ ทั้งภาคปกติและภาคฤดูร้อน อัตราของรหัส 72 ประกาศไว้แล้ว")}
    <div class="fees">
      <div class="panel calc">
        <h3>คำนวณงบของ Dek72 <em class="badge ok sm">อัตราประกาศแล้ว</em></h3>
        <p class="calc-s">รหัส 72 เข้าเรียนปีการศึกษา 2572 ภาคปกติ 7 ภาค</p>
        <div class="field"><span>สัญชาติ</span>${seg("nat", S.nat, [["th", "ไทย"], ["in", "ต่างชาติ"]], "สัญชาติ")}</div>
        <div class="field"><span>จำนวนภาคฤดูร้อนที่จะลง</span><div class="stepper"><button type="button" id="sudn" aria-label="ลดจำนวนภาคฤดูร้อน">−</button><output id="fsu" aria-live="polite">0</output><button type="button" id="suup" aria-label="เพิ่มจำนวนภาคฤดูร้อน">+</button></div></div>
        <div class="total"><span style="font-size:14px;color:var(--mute)">ประมาณการทั้งหลักสูตร</span><b id="ftotal" class="num"></b><p id="fwork"></p></div>
      </div>
      <div class="stack-gap">
        <div class="tbl-wrap" tabindex="0"><table class="ftable" id="ftab"><thead><tr><th scope="col" rowspan="2" style="text-align:left;vertical-align:bottom">รหัส</th><th scope="colgroup" colspan="2">ภาคปกติ / เทอม</th><th scope="colgroup" colspan="2">ภาคฤดูร้อน / ครั้ง</th></tr><tr><th scope="col" class="n">ไทย</th><th scope="col" class="n">ต่างชาติ</th><th scope="col" class="n">ไทย</th><th scope="col" class="n">ต่างชาติ</th></tr></thead>
          <tbody>${F.cohorts.map(c => `<tr data-co="${c.id}"${c.id === "72" ? ' class="me"' : ""}><td>${esc(c.id)} <span style="color:var(--mute);font-weight:400">(${esc(c.y)})</span></td><td class="n">${money(c.th)}</td><td class="n">${money(c.in)}</td><td class="n">${money(c.su[0])}</td><td class="n">${money(c.su[1])}</td></tr>`).join("")}</tbody></table></div>
        <ul class="ul" style="font-size:15px">${F.notes.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      </div>
    </div>
  </div></section>`;
}

/* ---------- scholarship, life ---------- */
function scholarship() {
  const s = D.scholarship;
  return `<section class="sec" id="scholarship" aria-labelledby="scholarship-h"><div class="wrap">
    ${head("scholarship", "Academic Excellence Scholarship", "ทุนคะแนนสอบเข้าสูงสุด", "ประกาศคณะพาณิชยศาสตร์และการบัญชี ลงวันที่ 26 ต.ค. 2569 มีผลตั้งแต่ปีการศึกษา 2570 เป็นต้นไป")}
    <div class="sch">
      <div class="big"><b>${s.n} ทุน</b><p>${esc(s.what).replace("3.5 ปี", `<span class="nw">3.5 ปี</span>`)}<br>สำหรับ${esc(s.who)}</p></div>
      <div class="panel"><h3>เงื่อนไขการรักษาทุน</h3><ul class="ul">${s.keep.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        <p style="margin-top:14px;font-size:15px;color:var(--ink2)">ทุนให้ผู้ที่มีคะแนนสอบเข้าสูงสุดในกลุ่มผู้ผ่านการคัดเลือกทั้งหมด ไม่ได้ประกาศคะแนนขั้นต่ำไว้</p>
        <p style="margin-top:10px;font-size:15px;color:var(--ink2)">มูลค่าสำหรับรหัส 72 คือค่าเทอม 7 × 142,900 = <b>1,000,300 บาท</b> (นักศึกษาไทย) ยังไม่รวมภาคฤดูร้อนปีแรกที่ทุนครอบคลุม</p>
        <div class="row" style="margin-top:14px"><a class="btn pri" href="#/train">${icon("flame")}เริ่มฝึกเพื่อทุนนี้</a></div></div>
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
  return `<section class="sec" id="faq" aria-labelledby="faq-h"><div class="wrap">
    ${head("faq", "Straight answers", "คำถามที่พบบ่อย", "ตอบจากประกาศทางการ หากประกาศไม่ได้ระบุ เว็บนี้จะแจ้งว่าไม่มีข้อมูล")}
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
const DS = ["q", "l", "e", "t"];
const SLAB = { q: "Quant", l: "Qual", e: "English", t: "TU-GET" };
const QI = {};
DS.forEach(s => TR.drill[s].forEach(it => { QI[it.id] = { s, it }; }));
const OPEN72 = new Date(2028, 11, 1);
const TGP = [["s", "Structure", 250], ["v", "Vocabulary", 250], ["r", "Reading", 500]];
const okTg = m => m && okKey(m.d) && TGP.every(([k, , mx]) => Number.isInteger(m[k]) && m[k] >= 0 && m[k] <= mx);
const okKey = k => typeof k === "string" && /^\d{4}-\d{2}-\d{2}$/.test(k) && dkey(pkey(k)) === k;
const okMock = m => m && okKey(m.d) && SECS.every(k => Number.isInteger(m[k]) && m[k] >= 0 && m[k] <= 30);

function sanT(d) {
  const T = { co: "72", why: "", log: {}, dr: { d: TODAYK, off: 0, a: {} }, st: { q: [0, 0], l: [0, 0], e: [0, 0], t: [0, 0] }, mocks: [], tg: [], tgt: 85, pre: 25, qo: 0, bk: "" };
  if (d && typeof d === "object") {
    if (typeof d.why === "string") T.why = d.why.slice(0, 200);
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
    if (d.st && typeof d.st === "object") DS.forEach(s => { const a = d.st[s]; if (Array.isArray(a) && a.length === 2 && a.every(n => Number.isInteger(n) && n >= 0) && a[0] <= a[1]) T.st[s] = a; });
    const byD = (a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0;
    if (Array.isArray(d.mocks)) T.mocks = d.mocks.filter(okMock).map(m => ({ d: m.d, q: m.q, l: m.l, e: m.e })).sort(byD).slice(-200);
    if (Array.isArray(d.tg)) T.tg = d.tg.filter(okTg).filter(m => pkey(m.d) <= TODAY).map(m => ({ d: m.d, s: m.s, v: m.v, r: m.r })).sort(byD).slice(-50);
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
const AY = () => 2028;                             // Dek72: applications expected to open Dec 2028 (2571)
const dayNum = Math.round((TODAY - new Date(2026, 0, 1)) / 864e5);
const cnt = k => (T.log[k] ? T.log[k].m.length : 0);
const lvl = n => n >= 6 ? 4 : n >= 5 ? 3 : n >= 3 ? 2 : n >= 1 ? 1 : 0;
function grade() {
  const sy = (now.getMonth() >= 4 ? now.getFullYear() : now.getFullYear() - 1) + 543;
  return 6 - ((2500 + +T.co - 1) - sy);
}
function schVal() {
  const c = D.fees.cohorts.find(x => x.id === "72");
  return { th: c.th * D.fees.terms, in: c.in * D.fees.terms, rate: c.th, rin: c.in, id: "72" };
}
function miles() {
  return [
    { t: "เริ่มปีที่ต้องสอบ FORWARD", s: new Date(2028, 0, 1), e: new Date(2028, 0, 1), est: true },
    { t: "สมัคร Inter Portfolio 1", s: new Date(2028, 11, 1), e: new Date(2029, 0, 4), est: true },
    { t: "สอบสัมภาษณ์ภาษาอังกฤษ", s: new Date(2029, 0, 31), e: new Date(2029, 0, 31), est: true },
    { t: "ประกาศผลผู้ผ่านการคัดเลือก", s: new Date(2029, 1, 19), e: new Date(2029, 1, 19), est: true }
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
  const g = grade(), tg = target(), sv = schVal(), st = streaks();
  const clock = tg ? `<p class="lab"><i></i>${tg.live ? "เปิดอยู่ ปิดรับใน" : "นับถอยหลังถึง"} · ${esc(tg.m.t)}</p>
      <div class="tick" id="tick" aria-hidden="true"><div><b id="tk-d">0</b><span>วัน</span></div><div><b id="tk-h">00</b><span>ชั่วโมง</span></div><div><b id="tk-m">00</b><span>นาที</span></div><div><b id="tk-s">00</b><span>วินาที</span></div></div>
      <p class="sr">${tg.live ? "ปิดรับในอีก" : "อีก"} ${days(TODAY, tg.at)} วัน</p>
      <p class="cl-sub">${esc(fD(tg.m.s, tg.m.e))}${tg.m.est ? " · คาดการณ์จากรอบ 2570 ยังไม่ใช่ประกาศจริง" : ""}</p>`
    : `<p class="lab"><i></i>รอบของ Dek72 ผ่านไปแล้ว</p>`;
  const ms = miles().map(m => { const s = stD(m.s, m.e); return `<li class="${s.k}"><b>${esc(m.t)}</b><span>${m.est ? "≈ " : ""}${esc(fD(m.s, m.e))}</span><em>${esc(s.t)}</em></li>`; }).join("");
  const toc = [["t-today", "ภารกิจวันนี้"], ["t-drill", "โจทย์ประจำวัน"], ["#/track", "บันทึกคะแนน"], ["t-data", "สำรองข้อมูล"]];
  return `<section class="thero" id="t-top" aria-labelledby="t-top-h">
    <div class="wrap">
      <p class="kick">${icon("flame", "ic xs")}โหมดฝึก · ข้อมูลอยู่ในเบราว์เซอร์นี้ <a href="#t-data">สำรองข้อมูล</a></p>
      <h1 id="t-top-h" tabindex="-1">Dek72 <span class="nw">→ BBM รหัส 72</span><em>เป้าหมาย: ทุนคะแนนสอบเข้าสูงสุด</em></h1>
      <p class="th-sub">${g >= 1 && g <= 6 ? `ตอนนี้อยู่ชั้น ม.${g} · ` : ""}รอบสมัครที่คาดการณ์คือ ธ.ค. 2571 มีเวลาประมาณสองปี เพียงพอหากเริ่มอย่างสม่ำเสมอตั้งแต่วันนี้</p>
      <div class="th-grid">
        <div class="clock">${clock}<ol class="ms">${ms}</ol></div>
        <div class="th-side">
          <div class="sv"><p>ทุนนี้มีมูลค่าอย่างน้อย</p><b class="num" data-count="${sv.th}">${money(sv.th)}</b><span>บาท</span>
            <p class="sv-s">ค่าเทอมนักศึกษาไทยรหัส 72: ${D.fees.terms} ภาค × ${money(sv.rate)} (ต่างชาติ ${money(sv.in)}) ยังไม่รวมภาคฤดูร้อน · <strong>มีเพียง 2 ทุนต่อรุ่น</strong></p></div>
          <a class="streak" href="#t-today"><span class="fl" aria-hidden="true">${icon("flame")}</span><span><b class="num" id="hs-cur">${st.cur}</b> วันติดต่อกัน</span><small>สถิติสูงสุด ${st.best} วัน · วันนี้ <span id="hs-today">${cnt(TODAYK)}</span>/6</small></a>
          <label class="why"><span>เหตุผลที่ต้องเข้า BBM <small>เขียนไว้ แล้วกลับมาอ่านในวันที่ไม่อยากฝึก</small></span><textarea id="why" maxlength="200" rows="3" placeholder="เช่น อยากให้ครอบครัวไม่ต้องจ่ายค่าเทอมหนึ่งล้านบาท">${esc(T.why)}</textarea></label>
        </div>
      </div>
      <figure class="qcard"><blockquote id="qtext">${esc(quote())}</blockquote><figcaption><span>คำคมประจำวัน · เปลี่ยนทุกวัน</span><button type="button" class="btn sm glass" id="qnext">${icon("shuffle")}ประโยคถัดไป</button></figcaption></figure>
      <nav class="toc on-blue" aria-label="หัวข้อในหน้าโหมดฝึก">${toc.map(([h, l]) => `<a href="${h.startsWith("#") ? h : "#" + h}">${esc(l)}</a>`).join("")}</nav>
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
    ${head("t-today", `Daily missions · ${esc(wd[0])}`, `ภารกิจวันนี้: ${esc(wd[1])}`, "ทำอย่างน้อย 3 จาก 6 ข้อเพื่อนับเป็นวันฝึก (streak) ทำครบ 6 ข้อคือวันที่สมบูรณ์ ระบบเริ่มนับใหม่ทุกเที่ยงคืน")}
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
  $("#mism").textContent = n === 0 ? "เริ่มจากข้อแรก ข้อต่อไปจะง่ายขึ้น" : n < 3 ? `อีก ${3 - n} ข้อ วันนี้จะนับเป็นวันฝึก` : n < 6 ? `นับเป็นวันฝึกแล้ว เหลืออีก ${6 - n} ข้อจะครบ` : "ครบ 6/6 วันนี้สมบูรณ์";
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
  if (L.m.length === 6 && before < 6) { confetti(); toast("ครบ 6/6 วันนี้สมบูรณ์"); }
  else if (L.m.length === 3 && before < 3) toast("วันนี้นับเป็นวันฝึกแล้ว");
}

/* focus timer */
const FT = { run: false, end: 0, left: T.pre * 60, total: T.pre * 60, iv: 0 };
const BASE_TITLE = document.title;
let PTITLE = BASE_TITLE;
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
  document.title = FT.run ? `${t.textContent} · โฟกัส` : PTITLE;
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
  return DS.map(s => { const a = TR.drill[s]; return a[((o % a.length) + a.length) % a.length]; });
}
function qCard(it) {
  const s = QI[it.id].s, ans = T.dr.a[it.id], done = ans !== undefined, ok = ans === it.a;
  return `<article class="qz${done ? (ok ? " right" : " wrong") : ""}" data-qid="${it.id}" aria-labelledby="qh-${it.id}">
    <p class="qtag ${s}">${SLAB[s]}</p>
    ${it.p ? `<p class="psg">${esc(TR.drill.passages[it.p])}</p>` : ""}
    <h3 id="qh-${it.id}"${s === "e" || s === "t" ? ' lang="en"' : ""}>${esc(it.t)}</h3>
    <div class="ch" role="group" aria-label="ตัวเลือก">${it.c.map((c, i) => `<button type="button" data-ans="${i}"${done ? " disabled" : ""} class="${done ? (i === it.a ? "ok" : i === ans ? "no" : "") : ""}"${s === "e" || s === "t" ? ' lang="en"' : ""}><span aria-hidden="true">${i + 1}</span>${esc(c)}${done && i === it.a ? `<em class="sr"> (คำตอบที่ถูก)</em>` : done && i === ans ? `<em class="sr"> (คำตอบของคุณ)</em>` : ""}</button>`).join("")}</div>
    <p class="qx" tabindex="-1" aria-live="polite">${done ? `<b>${ok ? "ถูกต้อง" : `ยังไม่ใช่ คำตอบคือข้อ ${it.a + 1}`}</b> ${esc(it.x)}` : ""}</p>
  </article>`;
}
function drillStats() {
  const el = $("#dstat"); if (!el) return;
  el.innerHTML = DS.map(s => { const [r, t] = T.st[s]; return `<span><b>${SLAB[s]}</b> ${t ? `${r}/${t} ข้อ (${Math.round(r / t * 100)}%)` : "ยังไม่มี"}</span>`; }).join("");
}
function drill() {
  return `<section class="sec" id="t-drill" aria-labelledby="t-drill-h"><div class="wrap">
    ${head("t-drill", "Daily drill", "โจทย์ประจำวัน 4 ข้อ", "FORWARD ส่วนละ 1 ข้อ และแนว TU-GET อีก 1 ข้อ เปลี่ยนชุดทุกวัน ตอบแล้วจะเห็นเฉลยพร้อมวิธีคิด ทุกข้อเว็บนี้แต่งขึ้นเองตามแนวตัวอย่างทางการ ไม่ใช่ข้อสอบจริง")}
    <div class="dtools"><p class="dstat" id="dstat" aria-live="polite"></p><button type="button" class="btn line" id="dnew">${icon("shuffle")}ขอชุดใหม่</button></div>
    <div class="qgrid" id="qgrid">${drillSet().map(qCard).join("")}</div>
    <p class="note" style="margin-top:16px">${icon("info")}<span>ตัวอย่างข้อสอบทางการพร้อมเฉลยอยู่ที่ ${ext(TR.forward.links[0][1], "forward.tbs.tu.ac.th")} ทำแบบจับเวลาจริงอย่างน้อย 1 ครั้ง แล้วบันทึกคะแนนใน<a href="#t-mock">หน้าติดตามผล</a></span></p>
    ${ssCard()}
  </div></section>`;
}
function ssCard() {
  const s = D.seesolo, u = esc(s.url);
  return `<div class="ss">
      <div class="ss-l">
        <p class="ss-k">${icon("bolt", "ic xs")}${esc(s.name)} · ${esc(s.th)}</p>
        <h3>ต้องการฝึกเพิ่ม? ไปต่อที่คลังข้อสอบ</h3>
        <p>ลิงก์นี้พาไปยังเว็บ ${esc(s.name)} โดยตรง คลังข้อสอบอัปเดตที่นั่นที่เดียว เปิดเมื่อใดก็พบเวอร์ชันล่าสุด</p>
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
    if (set.every(x => T.dr.a[x.id] === x.a)) { confetti(90); toast("ถูกครบ 4 ข้อ"); }
  }
}

/* ---------- FORWARD anatomy + simulator ---------- */
function forward() {
  const F = TR.forward, last = T.mocks[T.mocks.length - 1] || { q: 20, l: 20, e: 20 };
  return `<section class="sec" id="t-forward" aria-labelledby="t-forward-h"><div class="wrap">
    ${head("t-forward", "Know the test", "โครงสร้างข้อสอบ FORWARD", `${esc(F.full)} จัดโดย${esc(F.by)} ใช้ยื่น BBM ได้ทั้งสองรอบ`)}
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
    <p class="note" style="margin-top:14px">${icon("info")}<span>สูตร: (Quant ÷ 30 × 45) + (Qual ÷ 30 × 25) + (English ÷ 30 × 30) คิดแบบง่ายว่าทุกข้อในด้านเดียวกันมีค่าเท่ากัน ศูนย์สอบอาจแปลงคะแนนต่างจากนี้ จึงใช้ดูแนวโน้มเท่านั้น ส่วนทุนไม่มีคะแนนขั้นต่ำประกาศไว้ ให้ผู้ที่ได้คะแนนสูงสุด</span></p>
    <div class="g2" style="margin-top:20px">
      <div class="panel"><h3>สิ่งที่ต้องรู้ก่อนสมัครสอบ</h3><dl class="kv2">${F.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div>
      <div class="stack-gap">
        <div class="panel"><h3>ลิงก์ทางการ</h3><ul class="src">${F.links.map(([l, u]) => `<li>${ext(u, l)}</li>`).join("")}</ul><p style="margin-top:12px;font-size:14.5px;color:var(--ink2)">${esc(F.contact)}</p></div>
        <p class="note">${icon("info")}<span>วันสอบ ค่าสมัคร และวิธีคิดคะแนนอย่างละเอียดของปี 2571 ยังไม่มีประกาศทางการ เว็บนี้จึงไม่ระบุตัวเลขเหล่านั้น</span></p>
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
  $("#sgap").innerHTML = g <= 0 ? `<b>ถึงเป้าแล้ว</b> ทุนให้ผู้ที่ได้คะแนนสูงสุด หากยังมีเวลา ควรเพิ่มคะแนนต่อ`
    : `<b>ขาดอีก ${f1(g)} คะแนน</b> ${opts.length ? `เพิ่มด้านเดียว: ${opts.join(" หรือ ")}` : plan}`;
  saveT();
}

/* ---------- roadmap ---------- */
function road() {
  const a = AY(), mY = d => `${MO[d.getMonth()]} ${be(d)}`;
  const at = o => o && new Date(a + o[0], o[1] - 1, o[2]);
  return `<section class="sec" id="t-road" aria-labelledby="t-road-h"><div class="wrap">
    ${head("t-road", "Road to BBM", "6 ช่วงของ Dek72 ถึงวันยื่น", "ช่วงเวลาทั้งหมดคาดการณ์จากรอบรับสมัคร 2570 รอบของ Dek72 อาจเลื่อนได้ เมื่อมีประกาศจริงให้ยึดประกาศเป็นหลัก")}
    <ol class="road">${TR.phases.map(p => {
      const f = at(p.from), t = at(p.to), st = t < TODAY ? "done" : (!f || f <= TODAY) ? "now" : "next";
      let prog = "";
      if (st === "now" && f) prog = `<div class="ph-p" aria-hidden="true"><i style="width:${Math.min(100, Math.max(2, days(f, TODAY) / days(f, t) * 100)).toFixed(0)}%"></i></div>`;
      return `<li class="ph ${st}">
        <div class="ph-d"><b lang="en">${esc(p.en)}</b><span>${f ? `${mY(f)} – ${mY(t)}` : `ถึง ${mY(t)}`}</span></div>
        <div class="ph-b"><h3>${esc(p.th)}${st === "now" ? `<span class="here">ช่วงปัจจุบัน</span>` : st === "done" ? `<span class="pd">ผ่านช่วงนี้แล้ว</span>` : ""}</h3>${prog}<ul class="ul">${p.goals.map(g => `<li>${esc(g)}</li>`).join("")}</ul></div>
      </li>`; }).join("")}</ol>
  </div></section>`;
}

/* ---------- mock log ---------- */
function mock() {
  return `<section class="sec" id="t-mock" aria-labelledby="t-mock-h"><div class="wrap">
    ${head("t-mock", "FORWARD mock log", "บันทึกคะแนน Mock FORWARD", "บันทึกทุกครั้งที่ทำชุดเต็มส่วนละ 30 ข้อ ระบบคำนวณคะแนนถ่วงน้ำหนักแบบ BBM และแสดงกราฟเทียบกับเป้าหมาย")}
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
          <li><b>จับเวลาจริง</b> ส่วนละ 40 นาที ทำ 3 ส่วนต่อเนื่องเหมือนวันสอบ ใช้ ${ext(D.seesolo.url + "#/forward", "Full Mock ใน Seesolo")} ได้</li>
          <li><b>ตรวจแล้วจดข้อผิด</b> แยกสาเหตุ: ไม่รู้ อ่านพลาด หรือเวลาไม่พอ</li>
          <li><b>ทุก 2 สัปดาห์</b> เพียงพอให้เห็นพัฒนาการ และมีเวลาแก้จุดอ่อนระหว่างครั้ง</li>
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
    el.innerHTML = `<p class="empty">ยังไม่มีคะแนน เริ่มจากทำตัวอย่างข้อสอบทางการแบบจับเวลา แล้วบันทึกคะแนนครั้งแรก</p>`;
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
  return `<section class="sec" id="t-talk" aria-labelledby="t-talk-h"><div class="wrap">
    ${head("t-talk", "Interview practice", "ซ้อมสัมภาษณ์ภาษาอังกฤษ", "การสัมภาษณ์ BBM เป็นภาษาอังกฤษ หากไม่ผ่าน คะแนนสอบจะไม่ถูกนำมาพิจารณา คำถามชุดนี้เว็บนี้รวบรวมจากแนวที่พบบ่อย ไม่ใช่คำถามจริงของโครงการ")}
    <div class="talk">
      <div class="panel tq">
        <p class="qtag e" id="tcat" lang="en">${esc(cat)}</p>
        <p class="tqq" id="tqq" lang="en" aria-live="polite">${esc(q)}</p>
        <div class="row"><button type="button" class="btn pri" id="tnext">${icon("shuffle")}สุ่มคำถาม</button><button type="button" class="btn line" data-tt="60">${icon("mic")}พูด 60 วิ</button><button type="button" class="btn line" data-tt="90">${icon("mic")}พูด 90 วิ</button></div>
        <div class="tt"><svg class="ring" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" class="bg"/><circle cx="32" cy="32" r="26" class="fg" id="tring" stroke-dasharray="${RC.toFixed(2)}" stroke-dashoffset="0"/></svg><output id="ttime" class="num">01:00</output><span id="tmsg">กดเริ่มพูด แล้วตอบออกเสียงจริง หากอัดเสียงไว้ฟังทบทวนจะยิ่งดี</span></div>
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
  return `<section class="sec" id="t-kit" aria-labelledby="t-kit-h"><div class="wrap">
    ${head("t-kit", "Small details, big difference", "รายละเอียดที่มีผลต่อการคัดเลือก", "เรื่องที่อยู่ในประกาศ แต่ผู้สมัครมักอ่านข้าม")}
    <div class="det">${TR.details.map(([h, d]) => `<div><b>${esc(h)}</b><p>${esc(d)}</p></div>`).join("")}</div>
  </div></section>`;
}
function fDay() {
  return `<section class="sec" id="f-day" aria-labelledby="f-day-h"><div class="wrap">
    ${head("f-day", "Test day", "เตรียมตัววันสอบ FORWARD")}
    <div class="g2">
      <div class="panel"><h3>สิ่งที่ต้องเตรียม</h3><ul class="ul">${TR.dayKit.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
      <div class="panel"><h3>ปีที่ต้องสอบสำหรับ Dek72 <em class="badge est sm">คาดการณ์</em></h3>
        <p>รอบ 2570 รับเฉพาะผล FORWARD ที่สอบในปี 2569 หากรอบของ Dek72 ใช้กติกาเดียวกัน ผลที่ใช้ยื่นต้องสอบในปี 2571 (ช่วง ม.6)</p>
        <ul class="ul" style="margin-top:12px;font-size:15px">
          <li>ผลที่สอบในปี 2570 ใช้ซ้อมสนามจริงได้ แต่ไม่น่าจะใช้ยื่นได้</li>
          <li>ทุกส่วนต้องทำได้ดีในการสอบครั้งเดียวกัน</li>
          <li>ติดตามประกาศรอบสอบที่ forward.tbs.tu.ac.th</li>
        </ul></div>
    </div>
  </div></section>`;
}

/* ---------- backup + restore ---------- */
function backup() {
  return `<section class="sec" id="t-data" aria-labelledby="t-data-h"><div class="wrap">
    ${head("t-data", "Backup", "สำรองและกู้ข้อมูล", "ข้อมูลการฝึกอยู่ในเบราว์เซอร์นี้เท่านั้น หากเปลี่ยนเครื่อง ล้างประวัติ หรือใช้โหมดไม่ระบุตัวตน ข้อมูลจะหายทั้งหมด ควรสำรองเป็นไฟล์สัปดาห์ละครั้ง")}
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
  return `ฝึกครบเกณฑ์ ${days} วัน · โฟกัส ${f1(fm / 60)} ชม. · Mock ${t.mocks.length} ครั้ง · TU-GET ${t.tg.length} ครั้ง · เช็กลิสต์ ${Object.keys(s.ck).length}/${D.checklist.length}`;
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
  const t = { ...T };
  return JSON.stringify({ app: "bbm-guide", v: 2, at: new Date().toISOString(), train: t, guide: { g: S.g, ck: S.ck, nat: S.nat, co: S.co, su: S.su } });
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
  Object.assign(T, t); Object.assign(S, s);
  saveT(); save();
  render(); CUR = null; show("track", $("#t-data"));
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
  if (CUR === "train" && !document.hidden) { tick(); TKI = setInterval(tick, 1000); }
}

/* =====================================================================
   NEW PAGES: TU-GET, Dek72 plan, money, tips, TU-GET log
   ===================================================================== */
const B = (k, sm) => `<em class="badge ${k}${sm ? " sm" : ""}">${{ ok: "ประกาศแล้ว", est: "คาดการณ์", op: "ความเห็นของเว็บนี้" }[k]}</em>`;
const KV = rows => `<dl class="kv2">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;

/* ---------- TU-GET ---------- */
function tgOver() {
  const G = D.tuget;
  return `<section class="sec" id="g-over" aria-labelledby="g-over-h"><div class="wrap">
    ${head("g-over", G.full, "TU-GET คืออะไร และใช้กับ BBM อย่างไร", `จัดสอบโดย${esc(G.by)} BBM ใช้เป็นเกณฑ์ภาษาอังกฤษขั้นต่ำ ไม่มีค่าน้ำหนักในการจัดอันดับ`)}
    <div class="gate">
      <div class="gate-c"><span>TU-GET PBT</span><b class="num">550</b><small>จาก 1,000 คะแนน</small></div>
      <div class="gate-c alt"><span>TU-GET CBT</span><b class="num">80</b><small>จาก 120 คะแนน</small></div>
      <div class="gate-t"><h3>เกณฑ์ขั้นต่ำของ BBM ${B("ok", 1)}</h3>
        <p>ตามประกาศรับสมัครปีการศึกษา 2570 ผู้สมัครต้องมีผลอย่างใดอย่างหนึ่ง ได้ตามเกณฑ์แล้วถือว่าผ่าน คะแนนที่สูงกว่าเกณฑ์ไม่ช่วยเรื่องอันดับ เพราะอันดับคิดจาก FORWARD</p>
        <p class="gate-s">ผลต้องมีอายุไม่เกิน 2 ปีนับถึงวันสมัคร · อัปโหลดใบรายงานผลเข้าระบบรับสมัคร ไม่ต้องส่งต้นฉบับ</p></div>
    </div>
    <div class="g4 facts4">${G.facts.map(([k, v]) => `<div class="panel"><h3>${esc(k)}</h3><p>${esc(v)}</p></div>`).join("")}</div>
  </div></section>`;
}
function tgCmp() {
  const G = D.tuget, P = G.pbt, C = G.cbt;
  const rows = [
    ["รูปแบบ", "กระดาษ ปรนัย 4 ตัวเลือก 100 ข้อ", "คอมพิวเตอร์ 4 ทักษะ"],
    ["ทักษะที่วัด", "Structure, Vocabulary, Reading", "Reading, Listening, Speaking, Writing"],
    ["คะแนนเต็ม", money(P.max), String(C.max)],
    ["เกณฑ์ BBM", String(P.bbm), String(C.bbm)],
    ["ค่าสอบ", `${money(P.fee)} บาท (ล่าช้า ${money(P.late)})`, `${money(C.fee)} บาท (ล่าช้า ${money(C.late)})`],
    ["สนามสอบ", "4 ศูนย์: รังสิต ท่าพระจันทร์ ลำปาง พัทยา", "ศูนย์รังสิตเท่านั้น รอบละ 90 ที่นั่ง"],
    ["ประกาศผล", "ประมาณ 5–7 วัน", "ประมาณ 15 วัน"]
  ];
  return `<section class="sec" id="g-cmp" aria-labelledby="g-cmp-h"><div class="wrap">
    ${head("g-cmp", "PBT vs CBT", "เลือกสอบแบบไหนดี", "ข้อมูลจากเว็บสถาบันภาษา มธ. ตรวจสอบเมื่อ 11 ธ.ค. 2569")}
    <div class="cmp2">
      <div class="tbl-wrap" tabindex="0" role="region" aria-label="ตารางเทียบ PBT กับ CBT"><table class="vs"><thead><tr><th scope="col">หัวข้อ</th><th scope="col" class="pick">PBT <em class="badge ok sm">แนะนำ</em></th><th scope="col">CBT</th></tr></thead>
        <tbody>${rows.map(([k, a, b]) => `<tr><th scope="row">${esc(k)}</th><td class="pick">${esc(a)}</td><td>${esc(b)}</td></tr>`).join("")}</tbody></table></div>
      <div class="panel rec"><h3>เหตุผลที่เว็บนี้แนะนำ PBT ${B("op", 1)}</h3>
        <ul class="why4">${G.why.map(([h, d]) => `<li><b>${esc(h)}</b><span>${esc(d)}</span></li>`).join("")}</ul>
        <p class="note">${icon("info")}<span>${esc(G.cbtNote)}</span></p></div>
    </div>
  </div></section>`;
}
function tgPbt() {
  const P = D.tuget.pbt;
  return `<section class="sec" id="g-pbt" aria-labelledby="g-pbt-h"><div class="wrap">
    ${head("g-pbt", "Paper-based test · 1,000 points", "TU-GET PBT: โครงสร้างและเป้า 550")}
    <div class="pbar" role="img" aria-label="สัดส่วนคะแนน PBT: Structure 250 Vocabulary 250 Reading 500">${P.parts.map(([n, q, pt], i) => `<div class="s${i}" style="flex:${pt}"><b>${esc(n)}</b><span>${q} ข้อ · ${pt} คะแนน</span></div>`).join("")}</div>
    <div class="g3 pparts">${P.parts.map(([n, q, pt, d]) => `<div class="panel"><h3>${esc(n)}</h3><p class="pp-m">${q} ข้อ · ${pt} คะแนน</p><p>${esc(d)}</p></div>`).join("")}</div>
    <div class="panel tsim">
      <div class="sim-in">
        <h3>จำลองคะแนน PBT</h3>
        <p class="tsim-s">คิดข้อละ 10 คะแนนตามสัดส่วนในตารางของสถาบันภาษา (250 คะแนน ÷ 25 ข้อ) ผลจริงอาจคำนวณต่างจากนี้ ใช้ดูแนวโน้มเท่านั้น</p>
        ${P.parts.map(([n, q], i) => `<label class="rg"><span>${esc(n)} <output id="go-${i}">${Math.round(q * .55)}</output><small>/${q} ข้อ</small></span><input type="range" id="gr-${i}" min="0" max="${q}" step="1" value="${Math.round(q * .55)}" data-tgsim></label>`).join("")}
      </div>
      <div class="sim-out">
        <p>คะแนนโดยประมาณ</p>
        <b class="num" id="gsum">0</b><span class="of">/ 1,000</span>
        <div class="sbar" aria-hidden="true"><i id="gbar"></i><em style="left:55%"></em></div>
        <p id="ggap" aria-live="polite"></p>
      </div>
    </div>
    <div class="g2" style="margin-top:20px">
      <div class="panel"><h3>ข้อมูลการสอบ ${B("ok", 1)}</h3>${KV(P.info)}</div>
      <div class="stack-gap">
        <div class="panel"><h3>กติกาที่ควรรู้</h3><ul class="ul">${P.rules.map(t => `<li>${esc(t)}</li>`).join("")}</ul></div>
        <div class="panel"><h3>สิ่งที่ต้องนำไป</h3><ul class="ul">${P.kit.map(t => `<li>${esc(t)}</li>`).join("")}</ul><p class="pp-s">${esc(P.sample)}</p></div>
      </div>
    </div>
  </div></section>`;
}
function tgSim() {
  const P = D.tuget.pbt.parts;
  const v = P.map((_, i) => +$(`#gr-${i}`).value);
  v.forEach((n, i) => { $(`#go-${i}`).textContent = n; });
  const sum = v.reduce((a, n) => a + n * 10, 0), gap = 550 - sum;
  $("#gsum").textContent = money(sum);
  $("#gbar").style.width = `${sum / 10}%`;
  $("#ggap").innerHTML = gap <= 0 ? `<b>ผ่านเกณฑ์ BBM</b> เกิน 550 มา ${gap ? money(-gap) : 0} คะแนน`
    : `<b>ขาดอีก ${money(gap)} คะแนน</b> เท่ากับตอบถูกเพิ่มประมาณ ${Math.ceil(gap / 10)} ข้อ`;
}
function tgCbt() {
  const C = D.tuget.cbt, at = v => Math.min(100, v / 120 * 100);
  return `<section class="sec" id="g-cbt" aria-labelledby="g-cbt-h"><div class="wrap">
    ${head("g-cbt", "Computer-based test · 120 points", "TU-GET CBT: 4 ทักษะ")}
    <div class="g4">${C.parts.map(([n, d, pt]) => `<div class="panel"><h3>${esc(n)}</h3><p class="pp-m">${pt} คะแนน</p><p>${esc(d)}</p></div>`).join("")}</div>
    <div class="g2" style="margin-top:20px">
      <div class="panel"><h3>ข้อมูลการสอบ ${B("ok", 1)}</h3>${KV(C.info)}</div>
      <div class="stack-gap">
        <div class="panel"><h3>ระดับ CEFR ของคะแนน CBT</h3>
          <div class="cefr" role="img" aria-label="ระดับ CEFR: A1 1–19, A2 20–32, B1 33–62, B2 63–97, C1–C2 98–120 เกณฑ์ BBM 80 อยู่ในช่วง B2">${C.cefr.map(([l, r], i) => { const [a, b] = r.split("–").map(Number); return `<div class="c${i}" style="flex:${b - a + 1}"><b>${esc(l)}</b><span>${esc(r)}</span></div>`; }).join("")}<em style="left:${at(80)}%"><span>BBM 80</span></em></div></div>
        <div class="panel"><h3>ตารางเทียบ CBT กับ IELTS (ของสถาบันภาษา)</h3>
          <div class="tbl-wrap" tabindex="0"><table class="mini"><thead><tr><th scope="col">CBT</th><th scope="col">IELTS</th></tr></thead><tbody>${C.ielts.map(([a, b]) => `<tr${a === "74–86" ? ' class="me"' : ""}><td>${esc(a)}</td><td class="big">${esc(b)}</td></tr>`).join("")}</tbody></table></div>
          <p class="pp-s">แถวที่เน้นคือช่วงที่มีคะแนน 80 ซึ่งเป็นเกณฑ์ของ BBM</p></div>
      </div>
    </div>
  </div></section>`;
}
function tgHow() {
  const G = D.tuget;
  return `<section class="sec" id="g-how" aria-labelledby="g-how-h"><div class="wrap">
    ${head("g-how", "How to register", "วิธีสมัครสอบ PBT และช่วงที่เหมาะกับ Dek72")}
    <ol class="steps6">${G.steps.map(([h, d], i) => `<li><span class="n num">${i + 1}</span><b>${esc(h)}</b><span>${esc(d)}</span></li>`).join("")}</ol>
    <div class="g2" style="margin-top:20px">
      <div class="panel"><h3>ช่วงสอบที่แนะนำสำหรับ Dek72 ${B("est", 1)}</h3>
        <ul class="ul">
          <li><b>ครั้งแรก:</b> ปิดภาค ม.4 (มี.ค.–พ.ค. 2570) เพื่อวัดระดับ ผลช่วงนี้มีอายุถึงประมาณ มี.ค.–พ.ค. 2572</li>
          <li><b>เป้า 550:</b> ภายใน ม.5 ภาค 2 (ก่อน มี.ค. 2571) เพื่อให้ ม.6 ทุ่มเวลากับ FORWARD</li>
          <li><b>สอบซ้ำ:</b> มีสอบทุกเดือน จึงสอบใหม่ได้ภายใน 1–2 เดือนหากยังไม่ถึงเกณฑ์</li>
          <li><b>ตรวจอายุผล:</b> วันสอบต้องไม่เกิน 2 ปีก่อนวันสมัครจริงของรอบ 2572</li>
        </ul></div>
      <div class="panel"><h3>ลิงก์ทางการและติดต่อ</h3><ul class="src">${G.links.map(([l, u]) => `<li>${ext(u, l)}</li>`).join("")}</ul><p class="pp-s">${esc(G.contact)}</p></div>
    </div>
  </div></section>`;
}

/* ---------- Dek72 plan ---------- */
const TERM0 = [[2026, 12, 1], [2027, 3, 1], [2027, 5, 16], [2027, 10, 1], [2028, 5, 16], [2028, 10, 1]].map(mk);
function terms() {
  let cur = -1; TERM0.forEach((d, i) => { if (d <= TODAY) cur = i; });
  return `<section class="sec" id="d-terms" aria-labelledby="d-terms-h"><div class="wrap">
    ${head("d-terms", "Term by term", "แผนรายภาคเรียนของ Dek72", "เริ่มจาก ม.4 ภาค 2 (ธ.ค. 2569) ถึงวันยื่นจริง ช่วงเดือนเป็นค่าประมาณตามปฏิทินโรงเรียนทั่วไป")}
    <ol class="terms">${D.dek72.terms.map((t, i) => `<li class="${i < cur ? "done" : i === cur ? "now" : ""}">
      <div class="tm-h"><span class="tm-n num">${i + 1}</span><div><b>${esc(t.t)}</b><small>${esc(t.d)}</small></div>${i === cur ? `<em class="here">ช่วงปัจจุบัน</em>` : ""}</div>
      <p class="tm-f">${esc(t.focus)}</p>
      <ul class="ul">${t.items.map(x => `<li>${esc(x)}</li>`).join("")}</ul></li>`).join("")}</ol>
  </div></section>`;
}
function forecast() {
  const K = D.dek72;
  return `<section class="sec" id="d-fc" aria-labelledby="d-fc-h"><div class="wrap">
    ${head("d-fc", "Announced vs projected", "ประกาศจริงรอบ 2570 กับค่าคาดการณ์ของ Dek72", "รอบของ Dek72 คือปีการศึกษา 2572 ยังไม่มีประกาศ ตารางนี้แยกให้เห็นว่าข้อใดยืนยันแล้ว ข้อใดเป็นการคาดการณ์ และเพราะเหตุใด")}
    <div class="tbl-wrap fc-wrap" tabindex="0" role="region" aria-label="ตารางคาดการณ์ของ Dek72"><table class="fc">
      <thead><tr><th scope="col">หัวข้อ</th><th scope="col">รอบ 2570 (ประกาศจริง)</th><th scope="col">Dek72 · รอบ 2572</th><th scope="col">สถานะ</th><th scope="col">เหตุผล</th></tr></thead>
      <tbody>${K.forecast.map(([t, a, p, c, r]) => `<tr class="c-${c}"><th scope="row">${esc(t)}</th><td data-l="รอบ 2570">${esc(a)}</td><td data-l="Dek72" class="p">${esc(p)}</td><td data-l="สถานะ"><em class="badge ${c === "hi" ? "ok" : c === "mid" ? "est" : "no"} sm">${esc(K.conf[c])}</em></td><td data-l="เหตุผล" class="r">${esc(r)}</td></tr>`).join("")}</tbody></table></div>
  </div></section>`;
}
function outlook() {
  return `<section class="sec" id="d-out" aria-labelledby="d-out-h"><div class="wrap">
    ${head("d-out", "Looking ahead", "มองอนาคตของ BBM รุ่น 4", "การประเมินของเว็บนี้จากข้อเท็จจริงที่มี ไม่ใช่ข้อมูลทางการ")}
    <div class="outl">${D.dek72.outlook.map(([h, d], i) => `<article class="panel"><span class="ol-n num">0${i + 1}</span><h3>${esc(h)}</h3><p>${esc(d)}</p>${B("op", 1)}</article>`).join("")}</div>
  </div></section>`;
}

/* ---------- money ---------- */
function budget() {
  const K = D.dek72.budget, pbt = K[0][1], app = K[2][1];
  return `<section class="sec" id="m-budget" aria-labelledby="m-budget-h"><div class="wrap">
    ${head("m-budget", "Testing budget", "งบค่าสอบและค่าสมัคร", "ใส่เฉพาะตัวเลขที่ประกาศไว้ ค่าสอบ FORWARD ปี 2571 ยังไม่มีประกาศทางการ จึงไม่นำมาคำนวณ")}
    <div class="g2">
      <div class="panel"><h3>ค่าใช้จ่ายที่ประกาศแล้ว ${B("ok", 1)}</h3>
        <ul class="bud">${K.map(([n, v, d]) => `<li><span><b>${esc(n)}</b><small>${esc(d)}</small></span><b class="num">${money(v)} บาท</b></li>`).join("")}
          <li class="na"><span><b>FORWARD</b><small>ยังไม่พบค่าสมัครทางการของปี 2571</small></span><b>ไม่ระบุ</b></li></ul></div>
      <div class="panel bud-ex"><h3>ตัวอย่างแผนประหยัด ${B("op", 1)}</h3>
        <p>TU-GET PBT 2 ครั้ง (${money(pbt)} × 2) + ค่าสมัคร BBM 1 รอบ (${money(app)})</p>
        <b class="num">${money(pbt * 2 + app)} บาท</b>
        <p class="pp-s">ไม่รวมค่าสอบ FORWARD และค่าเดินทาง หาก PBT ผ่าน 550 ตั้งแต่ครั้งแรก งบส่วนนี้ลดลง ${money(pbt)} บาท</p></div>
    </div>
  </div></section>`;
}

/* ---------- tips ---------- */
function advice() {
  return `<section class="sec" id="k-adv" aria-labelledby="k-adv-h"><div class="wrap">
    ${head("k-adv", "Advice for Dek72", "คำแนะนำสำหรับ Dek72", "ข้อแนะนำของเว็บนี้ อ้างอิงจากเกณฑ์ที่ประกาศจริงของรอบ 2570")}
    <div class="adv">${D.dek72.advice.map(([h, d], i) => `<article class="panel"><span class="ol-n num">${i + 1}</span><div><h3>${esc(h)}</h3><p>${esc(d)}</p></div></article>`).join("")}</div>
  </div></section>`;
}
function quotesWall() {
  const today = (dayNum + T.qo) % TR.quotes.length;
  return `<section class="sec" id="k-q" aria-labelledby="k-q-h"><div class="wrap">
    ${head("k-q", "Quotes for Dek72", "คำคมสำหรับ Dek72", `${TR.quotes.length} ประโยคสำหรับวันที่ต้องการแรงผลักดัน กรอบที่เน้นคือประโยคประจำวันนี้`)}
    <div class="qwall">${TR.quotes.map((q, i) => `<blockquote class="${i === today ? "today" : ""}"><p>${esc(q)}</p></blockquote>`).join("")}</div>
  </div></section>`;
}

/* ---------- TU-GET score log ---------- */
function tgLog() {
  return `<section class="sec" id="t-tg" aria-labelledby="t-tg-h"><div class="wrap">
    ${head("t-tg", "TU-GET score log", "บันทึกคะแนน TU-GET PBT", "บันทึกคะแนนรายส่วนจากใบรายงานผล ระบบรวมคะแนน เทียบกับเกณฑ์ 550 และนับอายุผล 2 ปี")}
    <div class="mock">
      <form class="panel mform" id="gform" novalidate>
        <h3>เพิ่มผลสอบ</h3>
        <label class="fld"><span>วันที่สอบ</span><input type="date" id="gd" value="${TODAYK}" max="${TODAYK}" required></label>
        ${TGP.map(([k, n, mx]) => `<label class="fld"><span>${n} (0–${mx})</span><input type="number" id="g-${k}" min="0" max="${mx}" step="1" inputmode="numeric" required></label>`).join("")}
        <p class="merr" id="gerr" role="alert"></p>
        <button type="submit" class="btn pri">${icon("plus")}บันทึก</button>
      </form>
      <div class="panel mchart">
        <div class="mc-h"><h3>คะแนนรวม PBT</h3><p id="gdelta"></p></div>
        <div class="chart" id="gchart"></div>
        <ul class="mtips">
          <li><b>อายุผล 2 ปี</b> ตารางด้านล่างแสดงวันหมดอายุของแต่ละครั้ง</li>
          <li><b>ผ่าน 550 แล้ว</b> เก็บใบรายงานผลเป็นไฟล์ และย้ายเวลาไปที่ FORWARD</li>
        </ul>
      </div>
    </div>
    <div class="tbl-wrap" tabindex="0" style="margin-top:18px"><table class="mtab" id="gtab"></table></div>
  </div></section>`;
}
const tgSum = m => m.s + m.v + m.r;
function tgDraw() {
  const el = $("#gchart"); if (!el) return;
  const M = T.tg, tab = $("#gtab"), dl = $("#gdelta");
  if (!M.length) {
    el.innerHTML = `<p class="empty">ยังไม่มีผลสอบ หลังสอบ PBT ครั้งแรก กรอกคะแนนรายส่วนจากใบรายงานผล</p>`;
    tab.innerHTML = ""; dl.textContent = ""; tab.closest(".tbl-wrap").hidden = true; return;
  }
  tab.closest(".tbl-wrap").hidden = false;
  const W = 640, H = 250, L = 46, R = 18, Tp = 16, Bm = 30, iw = W - L - R, ih = H - Tp - Bm;
  const y = v => Tp + ih - v / 1000 * ih, n = M.length, bw = Math.min(56, iw / n * .56);
  const x = i => L + (i + .5) * iw / n;
  const grid = [0, 250, 500, 750, 1000].map(v => `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${L - 8}" y="${y(v) + 4}" class="ax" text-anchor="end">${v}</text>`).join("");
  const bars = M.map((m, i) => { const t = tgSum(m), d = pkey(m.d); return `<g><title>${esc(fd(d))}: ${t} คะแนน</title><path d="M${(x(i) - bw / 2).toFixed(1)},${y(0)}V${(Math.min(y(t), y(0) - 6) + 4).toFixed(1)}q0,-4 4,-4h${(bw - 8).toFixed(1)}q4,0 4,4V${y(0)}z" class="bar${t >= 550 ? " pass" : ""}"/><text x="${x(i).toFixed(1)}" y="${(y(t) - 8).toFixed(1)}" class="bv" text-anchor="middle">${t}</text>${n <= 8 || i === 0 || i === n - 1 ? `<text x="${x(i).toFixed(1)}" y="${H - 8}" class="ax" text-anchor="middle">${d.getDate()} ${MO[d.getMonth()]}</text>` : ""}</g>`; }).join("");
  const last = tgSum(M[n - 1]), best = Math.max(...M.map(tgSum));
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="กราฟคะแนน TU-GET PBT ${n} ครั้ง ล่าสุด ${last} สูงสุด ${best} เกณฑ์ 550">${grid}${bars}
    <line x1="${L}" x2="${W - R}" y1="${y(550)}" y2="${y(550)}" class="tgl"/><text x="${W - R}" y="${y(550) - 6}" class="tgt" text-anchor="end">เกณฑ์ BBM 550</text></svg>`;
  dl.textContent = `ล่าสุด ${last} · สูงสุด ${best}${best >= 550 ? " · ผ่านเกณฑ์แล้ว" : ` · ขาดอีก ${550 - best}`}`;
  const exp = m => { const d = pkey(m.d); return new Date(d.getFullYear() + 2, d.getMonth(), d.getDate()); };
  tab.innerHTML = `<caption class="sr">ตารางคะแนน TU-GET ทั้งหมด</caption><thead><tr><th scope="col">วันที่สอบ</th>${TGP.map(([, nm]) => `<th scope="col" class="n">${nm}</th>`).join("")}<th scope="col" class="n">รวม</th><th scope="col">หมดอายุ</th><th scope="col"><span class="sr">ลบ</span></th></tr></thead>
    <tbody>${M.map((m, i) => { const t = tgSum(m), e = exp(m); return `<tr><td>${esc(fd(pkey(m.d)))}</td><td class="n">${m.s}</td><td class="n">${m.v}</td><td class="n">${m.r}</td><td class="n"><b>${t}</b>${t >= 550 ? ` <em class="badge ok sm">ผ่าน</em>` : ""}</td><td>${esc(fd(e))}${e < TODAY ? " (หมดอายุ)" : ""}</td><td><button type="button" class="btn sm line" data-gdel="${i}" aria-label="ลบผลสอบวันที่ ${esc(fd(pkey(m.d)))}">ลบ</button></td></tr>`; }).reverse().join("")}</tbody>`;
}
function tgAdd(e) {
  e.preventDefault();
  const d = $("#gd").value, err = $("#gerr"), v = {};
  if (!okKey(d) || pkey(d) > TODAY) { err.textContent = "เลือกวันที่ที่ไม่เกินวันนี้"; return; }
  for (const [k, n, mx] of TGP) {
    const raw = $(`#g-${k}`).value.trim(), x = Number(raw);
    if (raw === "" || !Number.isInteger(x) || x < 0 || x > mx) { err.textContent = `${n} ต้องเป็นจำนวนเต็ม 0–${mx}`; $(`#g-${k}`).focus(); return; }
    v[k] = x;
  }
  err.textContent = "";
  T.tg.push({ d, ...v });
  T.tg.sort((a, b) => a.d < b.d ? -1 : a.d > b.d ? 1 : 0);
  if (T.tg.length > 50) T.tg.shift();
  saveT(); tgDraw(); bkDraw();
  TGP.forEach(([k]) => { $(`#g-${k}`).value = ""; });
  const t = tgSum(v);
  toast(t >= 550 ? `${t} ผ่านเกณฑ์ BBM แล้ว` : `บันทึกแล้ว ${t} ขาดอีก ${550 - t}`);
  if (t >= 550) confetti();
}

/* =====================================================================
   PAGES + ROUTER
   ===================================================================== */
const PAGES = [
  { id: "home", th: "หน้าแรก", en: "Home", ic: "home", d: "ภาพรวมเส้นทางของ Dek72", html: () => home() },
  { id: "plan", th: "แผน Dek72", en: "Dek72 plan", ic: "map", d: "แผนรายภาค ตารางคาดการณ์ และมุมมองอนาคตของรุ่น 4", lead: "แผนตั้งแต่ ม.4 ภาค 2 ถึงวันยื่นจริง พร้อมตารางแยกข้อมูลที่ประกาศแล้วออกจากค่าคาดการณ์",
    toc: [["d-terms", "แผนรายภาค"], ["t-road", "6 ช่วงถึงวันยื่น"], ["d-fc", "ประกาศจริง vs คาดการณ์"], ["d-out", "มองอนาคต"]], html: () => terms() + road() + forecast() + outlook() },
  { id: "train", th: "โหมดฝึก", en: "Train", ic: "flame", d: "ภารกิจรายวัน จับเวลาโฟกัส และโจทย์ประจำวัน", html: () => tHero() + today() + drill() + band(0) },
  { id: "track", th: "ติดตามผล", en: "Track", ic: "chart", d: "บันทึก Mock FORWARD คะแนน TU-GET ซ้อมสัมภาษณ์ และสำรองข้อมูล", lead: "บันทึกคะแนนทุกครั้งเพื่อเห็นแนวโน้มจริง ข้อมูลทั้งหมดอยู่ในเบราว์เซอร์นี้",
    toc: [["t-mock", "Mock FORWARD"], ["t-tg", "คะแนน TU-GET"], ["t-talk", "ซ้อมสัมภาษณ์"], ["t-data", "สำรองข้อมูล"]], html: () => mock() + tgLog() + talk() + backup() },
  { id: "tuget", th: "TU-GET", en: "English requirement", ic: "lang", d: "เกณฑ์ 550 โครงสร้างข้อสอบ PBT กับ CBT และวิธีสมัคร", lead: "ข้อมูลจากสถาบันภาษา มธ. สำหรับผู้ที่ใช้ TU-GET เป็นเกณฑ์ภาษาอังกฤษในการยื่น BBM",
    toc: [["g-over", "ภาพรวม"], ["g-cmp", "PBT vs CBT"], ["g-pbt", "PBT"], ["g-cbt", "CBT"], ["g-how", "วิธีสมัคร"]], html: () => tgOver() + tgCmp() + tgPbt() + tgCbt() + tgHow() },
  { id: "forward", th: "FORWARD", en: "Main admission test", ic: "target", d: "โครงสร้างข้อสอบ ค่าน้ำหนัก จำลองคะแนน และวันสอบ", lead: "คะแนนหลักที่ BBM ใช้จัดอันดับเรียกสัมภาษณ์และพิจารณาทุน",
    toc: [["t-forward", "โครงสร้างและจำลองคะแนน"], ["f-day", "วันสอบ"]], html: () => forward() + fDay() },
  { id: "admission", th: "การรับสมัคร", en: "Admission", ic: "doc", d: "เกณฑ์รอบ 2570 ปฏิทินเทียบ Dek72 และเช็กลิสต์", lead: "เกณฑ์ล่าสุดที่ประกาศจริง (ปีการศึกษา 2570) และปฏิทินเทียบกับรอบที่คาดการณ์ของ Dek72",
    toc: [["admissions", "เกณฑ์"], ["board", "ปฏิทิน"], ["checklist", "เช็กลิสต์"]], html: () => admissions() + board() + checklist() },
  { id: "program", th: "หลักสูตร", en: "Program", ic: "book", d: "หลักสูตร 120 หน่วยกิต รายวิชา ตารางเรียนจริง และเทียบ BBA", lead: "ข้อมูลหลักสูตรจากเว็บโครงการ BBM คณะพาณิชยศาสตร์และการบัญชี มธ.",
    toc: [["about", "ภาพรวม"], ["curriculum", "รายวิชา"], ["week", "ตารางเรียน"], ["compare", "BBM vs BBA"], ["life", "กิจกรรม"]], html: () => about() + curriculum() + week() + compare() + life() },
  { id: "money", th: "ค่าเรียนและทุน", en: "Fees & scholarship", ic: "coin", d: "ค่าเทอมรหัส 72 ทุนคะแนนสูงสุด และงบค่าสอบ", lead: "ค่าเรียนของรหัส 72 ตามประกาศมหาวิทยาลัย ทุนยกเว้นค่าเทอม และงบค่าสอบที่ประกาศแล้ว",
    toc: [["fees", "ค่าเรียน"], ["scholarship", "ทุน"], ["m-budget", "งบค่าสอบ"]], html: () => fees() + scholarship() + budget() },
  { id: "tips", th: "คำแนะนำ", en: "Tips", ic: "bulb", d: "คำแนะนำ รายละเอียดสำคัญ และคำคมสำหรับ Dek72", lead: "ข้อแนะนำที่ใช้ได้จริง รายละเอียดในประกาศที่มักถูกมองข้าม และคำคมสำหรับวันที่ต้องการแรงผลักดัน",
    toc: [["k-adv", "คำแนะนำ"], ["t-kit", "รายละเอียดสำคัญ"], ["k-q", "คำคม"]], html: () => advice() + kit() + band(7) + quotesWall() },
  { id: "faq", th: "FAQ", en: "FAQ & sources", ic: "help", d: "คำถามที่พบบ่อย ช่องทางติดต่อ และแหล่งข้อมูล", lead: "คำตอบจากประกาศทางการ ช่องทางติดต่อโครงการ และแหล่งข้อมูลทั้งหมดที่เว็บนี้ใช้",
    toc: [["faq", "คำถาม"], ["sources", "ติดต่อและแหล่งข้อมูล"]], html: () => faq() + contact() }
];
const PID = PAGES.map(p => p.id);
function pgHead(p) {
  return `<header class="pg-h" aria-labelledby="pg-${p.id}-h"><div class="wrap">
    <p class="crumb"><a href="#/home">หน้าแรก</a><span aria-hidden="true">›</span><span>${esc(p.th)}</span></p>
    <h1 id="pg-${p.id}-h" tabindex="-1"><span class="pg-ic">${icon(p.ic)}</span><span>${esc(p.th)}<small lang="en">${esc(p.en)}</small></span></h1>
    <p class="pg-d">${esc(p.lead)}</p>
    <nav class="toc" aria-label="หัวข้อในหน้านี้">${p.toc.map(([id, l]) => `<a href="#${id}">${esc(l)}</a>`).join("")}</nav>
  </div></header>`;
}
function pager(i) {
  const a = PAGES[i - 1], b = PAGES[i + 1];
  return `<nav class="pager wrap" aria-label="ไปหน้าก่อนหน้าหรือถัดไป">${a ? `<a class="pv" href="#/${a.id}"><small>ก่อนหน้า</small><b>${esc(a.th)}</b></a>` : "<span></span>"}${b ? `<a class="nx" href="#/${b.id}"><small>ถัดไป</small><b>${esc(b.th)}</b></a>` : "<span></span>"}</nav>`;
}
function navHTML(cls) {
  return PAGES.map(p => `<a href="#/${p.id}" data-p="${p.id}" class="${cls}">${icon(p.ic, "ic sm")}<span>${esc(p.th)}</span>${cls === "dl" ? `<small>${esc(p.d)}</small>` : ""}</a>`).join("");
}

/* =====================================================================
   RENDER + ROUTER + EVENTS
   ===================================================================== */
let CUR = null;
function heatEnd() { const w = $(".heat-wrap"); if (w) w.scrollLeft = w.scrollWidth; }
function render() {
  $("#app").innerHTML = PAGES.map((p, i) => `<div class="page" data-page="${p.id}" hidden>${p.id === "home" || p.id === "train" ? "" : pgHead(p)}${p.html()}${pager(i)}</div>`).join("");
  courseList(); ckProg(); feeCalc();
  misProg(); ftDraw(); drillStats(); simDraw(); tgSim(); mockDraw(); tgDraw(); tick(); bkDraw();
  $("#upd").textContent = D.updated;
}
function show(pid, el, focus) {
  const changed = CUR !== pid, pg = $(`.page[data-page="${pid}"]`), p = PAGES.find(x => x.id === pid);
  if (changed) {
    $$(".page[data-page]").forEach(x => { x.hidden = x !== pg; });
    CUR = pid; document.body.dataset.pg = pid;
    $$("a[data-p]").forEach(a => { if (a.dataset.p === pid) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
    PTITLE = pid === "home" ? BASE_TITLE : `${p.th} · ${BASE_TITLE}`;
    if (!FT.run) document.title = PTITLE;
    if (!RM) { pg.classList.remove("pg-in"); void pg.offsetWidth; pg.classList.add("pg-in"); }
    reveal(pg);
    $$("[data-count]", pg).forEach(countUp);
    if (pid === "train") heatEnd();
    tickCtl(); drawer(false); spy();
    requestAnimationFrame(() => { const a = $(`#pnav a[data-p="${pid}"]`); if (a) { const n = a.parentElement, r = a.getBoundingClientRect(), nr = n.getBoundingClientRect(); if (r.left < nr.left || r.right > nr.right) n.scrollTo({ left: a.offsetLeft - 24 }); } navOv(); });
  }
  if (el) requestAnimationFrame(() => el.scrollIntoView({ block: "start" }));
  else if (changed) window.scrollTo({ top: 0, behavior: "auto" });
  if (changed && focus && !el) { const h = $("h1", pg); if (h) h.focus({ preventScroll: true }); }
}
function route(focus) {
  const h = decodeURIComponent(location.hash.slice(1));
  let pid = "home", el = null;
  if (h.startsWith("/")) { const k = h.slice(1).split("/")[0]; if (PID.includes(k)) pid = k; }
  else if (h) { el = document.getElementById(h); const pg = el && el.closest(".page[data-page]"); if (pg) pid = pg.dataset.page; else el = null; }
  show(pid, el, focus);
}
window.addEventListener("hashchange", () => route(true));
function navOv() { $$(".pnav").forEach(n => n.classList.toggle("ov", n.offsetParent !== null && n.scrollWidth > n.clientWidth + 2 && n.scrollLeft + n.clientWidth < n.scrollWidth - 2)); }
window.addEventListener("resize", navOv);
document.addEventListener("scroll", e => { if (e.target.classList && e.target.classList.contains("pnav")) navOv(); }, true);

/* drawer menu */
let LASTF = null;
function drawer(open) {
  const d = $("#drawer"), b = $("#menu");
  if (!d || d.hidden === !open) return;
  d.hidden = !open; b.setAttribute("aria-expanded", String(open));
  document.documentElement.classList.toggle("lock", open);
  if (open) { LASTF = document.activeElement; requestAnimationFrame(() => { const a = $("#dnav a[aria-current]") || $("#dnav a"); if (a) a.focus(); }); }
  else if (LASTF && LASTF.isConnected && LASTF === b) b.focus();
}
document.addEventListener("keydown", e => {
  const d = $("#drawer");
  if (!d || d.hidden) return;
  if (e.key === "Escape") { e.preventDefault(); drawer(false); return; }
  if (e.key === "Tab") {
    const f = $$("button, a[href]", d), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});

function setGroup(g) {
  S.g = S.g === g && g !== "all" ? "all" : g;
  $$("[data-g]").forEach(b => { if (b.tagName === "BUTTON") b.setAttribute("aria-pressed", String(b.dataset.g === S.g)); });
  $("#cells").classList.toggle("dim", S.g !== "all");
  $$("#cells i").forEach(i => i.classList.toggle("hi", i.dataset.g === S.g));
  courseList(); save();
}
document.addEventListener("click", e => {
  if (e.target.closest("#menu")) { drawer($("#drawer").hidden); return; }
  if (e.target.closest("#drx") || e.target.id === "drawer") { drawer(false); return; }
  const a = e.target.closest('a[href^="#"]');
  if (a) {
    const h = a.getAttribute("href");
    if (h === location.hash) { e.preventDefault(); route(false); }
    if (a.closest("#drawer")) drawer(false);
    return;
  }
  const g = e.target.closest("button[data-g]");
  if (g) { setGroup(g.dataset.g); return; }
  const sg = e.target.closest("button[data-seg]");
  if (sg) {
    const k = sg.dataset.seg;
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
  if (del) { const i = +del.dataset.del; if (T.mocks[i] && confirm(`ลบคะแนนวันที่ ${fd(pkey(T.mocks[i].d))}?`)) { T.mocks.splice(i, 1); saveT(); mockDraw(); bkDraw(); } return; }
  const gdel = e.target.closest("button[data-gdel]");
  if (gdel) { const i = +gdel.dataset.gdel; if (T.tg[i] && confirm(`ลบผลสอบวันที่ ${fd(pkey(T.tg[i].d))}?`)) { T.tg.splice(i, 1); saveT(); tgDraw(); bkDraw(); } return; }
  if (e.target.closest("#tnext")) {
    let i = TQ.i; if (TR.talk.qs.length > 1) while (i === TQ.i) i = Math.floor(Math.random() * TR.talk.qs.length);
    TQ.i = i; $("#tcat").textContent = TR.talk.qs[i][0]; $("#tqq").textContent = TR.talk.qs[i][1];
    TQ.run = false; clearInterval(TQ.iv); TQ.total = 60; ttDraw(); $("#tmsg").textContent = "คิด 10 วินาที แล้วกดเริ่มพูด"; return;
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
  if (c) { if (c.checked) S.ck[c.dataset.ck] = true; else delete S.ck[c.dataset.ck]; ckProg(); save(); bkDraw(); return; }
  const m = e.target.closest("[data-mis]");
  if (m) { setM(m.dataset.mis, m.checked); return; }
  if (e.target.id === "bkfile") {
    const f = e.target.files && e.target.files[0]; e.target.value = "";
    if (!f) return;
    if (f.size > 2e6) { $("#bkmsg").textContent = "ไฟล์มีขนาดใหญ่เกินไป ไม่ใช่ไฟล์สำรองของเว็บนี้"; return; }
    const r = new FileReader();
    r.onload = () => bkRead(r.result);
    r.onerror = () => { $("#bkmsg").textContent = "อ่านไฟล์ไม่ได้ ลองเลือกใหม่อีกครั้ง"; };
    r.readAsText(f);
  }
});
document.addEventListener("input", e => {
  if (e.target.id === "cq") { S.q = e.target.value; courseList(); return; }
  if (e.target.matches("[data-sim]")) { simDraw(); if (e.target.id === "sr-t") mockDraw(); return; }
  if (e.target.matches("[data-tgsim]")) { tgSim(); return; }
  if (e.target.id === "why") { T.why = e.target.value.slice(0, 200); saveT(); }
});
document.addEventListener("submit", e => { if (e.target.id === "mform") mockAdd(e); if (e.target.id === "gform") tgAdd(e); });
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

/* highlight the section chip for the part of the page in view */
function spy() {
  if (spy.io) spy.io.disconnect();
  const pg = $(`.page[data-page="${CUR}"]`); if (!pg || !("IntersectionObserver" in window)) return;
  const links = $$(".toc a", pg).filter(a => !a.getAttribute("href").startsWith("#/")), map = new Map(links.map(a => [a.getAttribute("href").slice(1), a]));
  const io = spy.io = new IntersectionObserver(es => {
    es.forEach(en => {
      if (!en.isIntersecting) return;
      const a = map.get(en.target.id); if (!a) return;
      links.forEach(l => l.classList.toggle("on", l === a));
    });
  }, { rootMargin: "-35% 0px -60% 0px" });
  map.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
}

$("#pnav").innerHTML = navHTML("pl");
$("#dnav").innerHTML = navHTML("dl");
render();
route(false);
}

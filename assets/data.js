/* BBM Guide data. Facts come from the official BBM site (bbm.tbs.tu.ac.th) and the Thammasat
   University announcements it links to. Anything that is the guide's own reading is labelled. */
window.BBM = {
  updated: "10 ธ.ค. 2569",

  name: {
    en: "Bachelor of Business Management (BBM), International Program",
    th: "หลักสูตรควบบริหารธุรกิจบัณฑิต สาขาวิชาการจัดการธุรกิจแบบบูรณาการ (หลักสูตรนานาชาติ)",
    proj: "โครงการปริญญาตรีการจัดการธุรกิจ หลักสูตรนานาชาติ คณะพาณิชยศาสตร์และการบัญชี มหาวิทยาลัยธรรมศาสตร์"
  },

  facts: [
    { k: "ระยะเวลา", v: "3.5 ปี", s: "7 ภาคการศึกษาปกติ" },
    { k: "หน่วยกิต", v: "120", s: "หลักสูตร 2027" },
    { k: "เรียนที่", v: "รังสิต", s: "คณะพาณิชยศาสตร์ฯ ศูนย์รังสิต" },
    { k: "รับปี 2570", v: "78", s: "IP1 60 + IP2 18 คน" },
    { k: "ค่าเทอม", v: "139,300", s: "บาท คนไทย รหัส 70" }
  ],

  about: [
    "BBM ออกแบบมาสำหรับผู้นำธุรกิจรุ่นใหม่ที่กล้าคิดต่าง เชื่อมโยงกับโลก และบริหารแบบสร้างผลกระทบได้จริง",
    "หลักสูตรผสานพื้นฐานธุรกิจ การวิเคราะห์ข้อมูล และการพัฒนาภาวะผู้นำ เพื่อให้พร้อมรับโจทย์จริง",
    "ไม่ได้สอนแค่การบริหาร แต่สอนการสร้างนวัตกรรม การสร้างแรงบันดาลใจ และการสร้างความเปลี่ยนแปลง"
  ],

  highlights: [
    { t: "Project-based Learning", d: "เรียนผ่านโปรเจกต์ ปิดท้ายด้วย Innovative Business Project และ Business Data Analytics Capstone", i: "proj" },
    { t: "Data Analytics & AI in Business", d: "หนึ่งในสามของวิชาเฉพาะคือทักษะข้อมูล ตั้งแต่จัดการข้อมูล เขียนโปรแกรม จนถึง Business Intelligence", i: "data" },
    { t: "4-Month Internship", d: "ฝึกงานกับบริษัทชั้นนำ 4 เดือน ผ่านวิชา Business in Practice: Internship", i: "brief" },
    { t: "3.5-Year Curriculum", d: "จบเร็วกว่าปริญญาตรีทั่วไปครึ่งปี ด้วย 120 หน่วยกิต", i: "fast" }
  ],

  /* 120 credits, 2027 curriculum images on bbm.tbs.tu.ac.th/curriculum */
  groups: [
    { id: "ge", n: "General Basic Courses", th: "วิชาศึกษาทั่วไป", cr: 24 },
    { id: "fb", n: "Foundation and Business Skills", th: "พื้นฐานและทักษะธุรกิจ", cr: 30, spec: true },
    { id: "da", n: "Business Skills and Data Analytics", th: "ทักษะธุรกิจและการวิเคราะห์ข้อมูล", cr: 30, spec: true },
    { id: "im", n: "Integrated Business Management", th: "การจัดการธุรกิจแบบบูรณาการ", cr: 30, spec: true },
    { id: "fe", n: "Free Elective Courses", th: "วิชาเลือกเสรี", cr: 6 }
  ],

  /* Names are official. "d" is the guide's plain-Thai reading of each title,
     not the official course description, which the program has not published. */
  courses: [
    { g: "ge", n: "English Communication Skills", d: "ฟัง พูด อ่าน เขียนภาษาอังกฤษเพื่อการสื่อสาร ฐานของการเรียนภาษาอังกฤษทั้งหลักสูตร" },
    { g: "ge", n: "Critical Thinking", d: "คิดเป็นระบบ แยกข้อเท็จจริงกับความเห็น และตั้งคำถามกับข้อมูลก่อนตัดสินใจ" },
    { g: "ge", n: "Thailand, ASEAN, and the World", d: "เข้าใจไทยในบริบทอาเซียนและโลก ทั้งเศรษฐกิจ การเมือง และวัฒนธรรม" },
    { g: "ge", n: "AI and Data Science for Sustainable Development", d: "พื้นฐาน AI และวิทยาการข้อมูล กับการใช้แก้ปัญหาด้านความยั่งยืน" },
    { g: "ge", n: "Law in Everyday Life", d: "กฎหมายที่เจอในชีวิตจริง เช่น สัญญา สิทธิผู้บริโภค และความรับผิด" },
    { g: "ge", n: "Sustainable Global Citizenship", d: "บทบาทของพลเมืองโลกต่อสังคมและสิ่งแวดล้อม" },
    { g: "ge", n: "Artificial Intelligence Ethics for Leader of the Future", d: "จริยธรรมการใช้ AI ในมุมผู้นำ เช่น อคติของข้อมูล ความเป็นส่วนตัว และความรับผิดชอบ" },
    { g: "ge", n: "Financial Literacy", d: "ความรู้การเงินส่วนบุคคล การออม การลงทุน หนี้ และการวางแผนการเงิน" },

    { g: "fb", n: "Principles of Business and Organizational Management", d: "ภาพรวมธุรกิจและการบริหารองค์กร ตั้งแต่วางแผน จัดองค์กร นำ จนถึงควบคุม" },
    { g: "fb", n: "Business Laws and Trading and Investment Regulations", code: "BI202", d: "กฎหมายธุรกิจ และกฎเกณฑ์การค้าและการลงทุน", note: "รุ่น 69 เรียนรวมกับภาษีอากรเป็นวิชาเดียว" },
    { g: "fb", n: "Accounting and Financial Information for Decision Making", code: "BI203", d: "อ่านงบการเงินและใช้ข้อมูลบัญชีการเงินเพื่อตัดสินใจทางธุรกิจ" },
    { g: "fb", n: "Industry and Competition Analysis", d: "วิเคราะห์โครงสร้างอุตสาหกรรม คู่แข่ง และตำแหน่งในการแข่งขัน" },
    { g: "fb", n: "Business Research Methodology", d: "ออกแบบงานวิจัยธุรกิจ เก็บข้อมูล และสรุปผลจากหลักฐาน" },
    { g: "fb", n: "Taxation", d: "ภาษีที่ธุรกิจและบุคคลต้องรู้ และผลของภาษีต่อการตัดสินใจ", note: "หลักสูตร 2027 แยกออกมาเป็นวิชาของตัวเอง" },
    { g: "fb", n: "Business Planning", d: "เขียนแผนธุรกิจตั้งแต่ไอเดีย ตลาด การดำเนินงาน จนถึงตัวเลขการเงิน" },
    { g: "fb", n: "Thammasat Model for Society", d: "ใช้ความรู้ธุรกิจแก้โจทย์สังคมตามแนวทางของธรรมศาสตร์" },

    { g: "da", n: "Identification and Management of Data for Business Analysis", d: "หาว่าต้องใช้ข้อมูลอะไร เก็บ ทำความสะอาด และจัดการข้อมูลให้พร้อมวิเคราะห์" },
    { g: "da", n: "Programming for Business Problem Solving", d: "เขียนโปรแกรมเพื่อแก้โจทย์ธุรกิจ ในระดับคนทำงานธุรกิจ ไม่ใช่นักพัฒนาซอฟต์แวร์" },
    { g: "da", n: "Data Storytelling and Visualization in Business", d: "ทำกราฟและเล่าเรื่องจากข้อมูล ให้ผู้บริหารเข้าใจและตัดสินใจได้" },
    { g: "da", n: "Business Decision Tools", d: "เครื่องมือเชิงปริมาณช่วยตัดสินใจ เช่น แบบจำลอง สถิติ และการวิเคราะห์สถานการณ์" },
    { g: "da", n: "Business Culture and Etiquette", d: "วัฒนธรรมและมารยาททางธุรกิจในบริบทนานาชาติ" },
    { g: "da", n: "Business Intelligence for Business Opportunities and Challenges", d: "ใช้ระบบ BI และแดชบอร์ดมองหาโอกาสและความเสี่ยงของธุรกิจ" },
    { g: "da", n: "Business Data Analytics Capstone", d: "โปรเจกต์ใหญ่ปิดหมวด เอาข้อมูลจริงมาวิเคราะห์และเสนอทางออก", star: true },
    { g: "da", n: "Business Communication in Chinese, Japanese, and German", code: "BI152 · BI162 · BI172", d: "เลือกภาษาที่สามเพื่อการสื่อสารธุรกิจ จีน ญี่ปุ่น หรือเยอรมัน", note: "รุ่น 69 เรียนระดับ 2 ในเทอม 2 ของปีแรก" },

    { g: "im", n: "Performance Management and Value Creation", d: "วัดผลงานขององค์กร และเชื่อมผลงานเข้ากับการสร้างมูลค่า" },
    { g: "im", n: "Good Governance and Risk Management", d: "ธรรมาภิบาล การกำกับดูแล และการบริหารความเสี่ยง" },
    { g: "im", n: "Design Thinking & Innovation", d: "เข้าใจผู้ใช้ ตั้งโจทย์ ทำต้นแบบ และทดสอบไอเดียใหม่" },
    { g: "im", n: "Business Application Development Leadership and Team Management", d: "นำทีมพัฒนาแอปหรือระบบธุรกิจ และบริหารคนในทีม" },
    { g: "im", n: "Seminar in Global Business Policy and Strategy", d: "สัมมนากลยุทธ์และนโยบายธุรกิจระดับโลก" },
    { g: "im", n: "Business in Practice: Internship", d: "ฝึกงานในองค์กรจริง 4 เดือน", star: true },
    { g: "im", n: "Innovative Business Project", d: "โปรเจกต์สร้างธุรกิจหรือนวัตกรรมของตัวเอง", star: true },

    { g: "fe", n: "Business Opportunities in China", d: "โอกาสทางธุรกิจ ตลาด และวิธีทำธุรกิจกับจีน" },
    { g: "fe", n: "Business Opportunities in Japan", d: "โอกาสทางธุรกิจ ตลาด และวิธีทำธุรกิจกับญี่ปุ่น" }
  ],

  /* Real class schedule, semester 2/2026, ID 69 cohort (study-plan page) */
  week: {
    term: "4 ม.ค. – 1 พ.ค. 2570 · สอบกลางภาค 21–28 ก.พ. · สอบปลายภาค 3 และ 5–18 พ.ค. 2570",
    slots: ["09:30–12:30", "13:30–16:30"],
    days: [
      { d: "จันทร์", am: [["TU103", "Life and Sustainability"]], pm: [["TU107", "Digital Skill and Problem Solving"]] },
      { d: "อังคาร", am: [["TU109", "Innovation and Entrepreneurial Mindset", "กลุ่ม 1"]], pm: [["BI203", "Accounting and Financial Information for Decision Making", "กลุ่ม 1"], ["TU109", "Innovation and Entrepreneurial Mindset", "กลุ่ม 2"]] },
      { d: "พุธ", am: [], amNote: "ไม่มีเรียน", pm: [["BI162", "Business Communication in Japanese 2"], ["BI172", "Business Communication in German 2"]] },
      { d: "พฤหัสฯ", am: [["BI152", "Business Communication in Chinese 2", "ทั้ง 3 sections"]], pm: [["BI203", "Accounting and Financial Information for Decision Making", "กลุ่ม 2"]] },
      { d: "ศุกร์", am: [["BI202", "Business Laws and Trading and Investment Regulations and Taxation"]], pm: [], pmNote: "เผื่อเรียนชดเชยหรือกิจกรรมโครงการ" }
    ],
    reads: [
      ["คาบละ 3 ชั่วโมง", "วันละไม่เกิน 2 คาบ เช้า 09:30 บ่าย 13:30"],
      ["ภาษาที่สามเลือก 1 ภาษา", "จีนมี 3 sections ส่วนญี่ปุ่นกับเยอรมันเรียนพร้อมกันบ่ายวันพุธ"],
      ["รหัส TU คือวิชาศึกษาทั่วไป", "ของรุ่น 69 ส่วนหลักสูตร 2027 ใช้ชุดใหม่ 8 วิชา"],
      ["เช้าวันพุธว่าง", "บ่ายวันศุกร์กันไว้เรียนชดเชยหรือทำกิจกรรม"]
    ]
  },

  /* Guide's own summary. BBM has no graduates yet (first cohort entered 2026). */
  careers: [
    { t: "Business Analyst", th: "นักวิเคราะห์ธุรกิจ", why: "Business Decision Tools, Business Research Methodology, Industry and Competition Analysis" },
    { t: "Data / BI Analyst", th: "นักวิเคราะห์ข้อมูล", why: "Programming, Data Storytelling, Business Intelligence, Data Analytics Capstone" },
    { t: "Management Trainee", th: "ผู้บริหารฝึกหัด", why: "พื้นฐานบริหารครบทุกด้าน บวกฝึกงาน 4 เดือน" },
    { t: "Product / Project Coordinator", th: "ประสานงานผลิตภัณฑ์และโครงการ", why: "Design Thinking & Innovation, Business Application Development Leadership" },
    { t: "Strategy / Consulting Analyst", th: "นักวิเคราะห์กลยุทธ์และที่ปรึกษา", why: "Industry and Competition Analysis, Global Business Policy and Strategy" },
    { t: "Risk & Governance", th: "งานความเสี่ยงและธรรมาภิบาล", why: "Good Governance and Risk Management, Business Laws, Taxation" },
    { t: "Business Development, Asia", th: "พัฒนาธุรกิจกับตลาดจีนและญี่ปุ่น", why: "ภาษาที่สาม, Business Opportunities in China / Japan, Business Culture and Etiquette" },
    { t: "Founder / Family Business", th: "ผู้ก่อตั้งหรือทายาทธุรกิจ", why: "Business Planning, Innovative Business Project, Performance Management" }
  ],

  /* BBA column: BBA Fact Sheet, Admissions 2027 */
  compare: [
    ["ระยะเวลา", "3.5 ปี", "4 ปี"],
    ["วิทยาเขต", "รังสิต", "ท่าพระจันทร์"],
    ["วิชาเอก", "ไม่มีเอก เรียนบูรณาการ", "Accounting, Finance หรือ Marketing"],
    ["จุดเน้น", "Data & AI, โปรเจกต์, ภาษาที่สาม", "เอกเฉพาะทาง, แลกเปลี่ยนกว่า 200 แห่ง"],
    ["ฝึกงาน", "4 เดือน", "บังคับ"],
    ["ค่าเทอม คนไทย", "139,300", "125,000"],
    ["รวมทั้งหลักสูตร", "ราว 975,100", "ราว 1,000,000"],
    ["รับต่อปี", "78 คน", "ราว 160 คน"],
    ["ศิษย์เก่า", "ยังไม่มี รุ่นแรกเข้าปี 2569", "หลายสิบรุ่น"]
  ],

  admit: {
    seats: [
      { r: "Inter Portfolio 1", n: 60 },
      { r: "Inter Portfolio 2", n: 18 }
    ],
    seatNote: "ตัวเลขจากประกาศ มธ. ส่วนหน้า Admissions ของโครงการเขียน IP2 ไว้ 20 ที่ (รวมโควตาโรงเรียนสาธิต มธ. 2 ที่) รวมเป็น 80 ถ้า IP1 รับไม่ครบ ที่ว่างอาจย้ายไปรวมกับ IP2",
    steps: [
      { t: "คะแนนวิชาการ", d: "FORWARD และ/หรือ SAT", s: "ใช้คะแนนรวมถ่วงน้ำหนักจัดอันดับเรียกสัมภาษณ์" },
      { t: "คะแนนภาษาอังกฤษ", d: "TOEFL iBT, IELTS หรือ TU-GET", s: "ต้องผ่านขั้นต่ำ ไม่มีค่าน้ำหนัก" },
      { t: "สัมภาษณ์ภาษาอังกฤษ", d: "กรรมการที่ มธ. แต่งตั้ง", s: "ถ้าไม่ผ่าน คะแนนสอบจะไม่ถูกพิจารณา" }
    ],
    forward: [["Business Quantitative Analysis", "เชิงปริมาณ", 45], ["Business Qualitative Analysis", "เชิงคุณภาพ", 25], ["Business English Communication", "ภาษาอังกฤษธุรกิจ", 30]],
    sat: [["Math", "คณิตศาสตร์", 45], ["Evidence-Based Reading and Writing", "การอ่านและการเขียน", 55]],
    testRules: [
      "FORWARD ใช้ผลสอบครั้งเดียวกันที่สอบในปี 2569 เท่านั้น โครงการขอคะแนนจาก TCTC เอง ไม่ต้องส่ง",
      "SAT ใช้ผลสอบครั้งเดียวกัน อายุไม่เกิน 2 ปีนับถึงวันสมัคร ให้ College Board ส่งตรงมาที่รหัส 83246",
      "ทั้งสองแบบไม่มีคะแนนขั้นต่ำ"
    ],
    english: [["TOEFL iBT", "80", "หรือ Band Score รวม 4.5"], ["IELTS", "6.0", "ทุกส่วนไม่ต่ำกว่า 5.5"], ["TU-GET PBT", "550", "อัปโหลดผลเข้าระบบเอง"], ["TU-GET CBT", "80", "อัปโหลดผลเข้าระบบเอง"]],
    codes: [["SAT", "83246", "Thammasat Business School"], ["TOEFL", "G146", "Thammasat Business School"], ["IELTS", "–", "Thammasat Business School (BBM International Program)"]],
    docs: [
      "รูปถ่ายหน้าตรง ไม่สวมหมวก ไม่สวมแว่นดำ ถ่ายไม่เกิน 6 เดือน",
      "สำเนาบัตรประชาชน (คนไทย) หรือหนังสือเดินทาง (ต่างชาติ) พร้อมรับรองสำเนาถูกต้อง",
      "ระเบียนผลการเรียน: จบแล้วใช้ GPAX กับประกาศนียบัตร ยังเรียนอยู่ใช้ผล 5 ภาคเรียน",
      "โรงเรียนนานาชาติหรือต่างประเทศ: ผลการเรียนตั้งแต่เกรด 10 และจดหมายรับรองว่าจะจบ",
      "ผลสอบวิชาการและภาษาอังกฤษ ส่งตามวิธีของแต่ละสนามสอบ"
    ],
    quals: [
      "จบ ม.6 หรือเทียบเท่า หรือกำลังเรียนภาคเรียนสุดท้าย ทั้งในไทยและต่างประเทศ",
      "ไม่เป็นนักศึกษาของมหาวิทยาลัยอื่น ยกเว้นมหาวิทยาลัยเปิดหรือหลักสูตรออนไลน์",
      "อยู่ในประเทศไทยอย่างถูกกฎหมายและมีหลักฐานทางราชการ",
      "ไม่เคยถูกลงโทษเพราะทุจริตสอบเข้ามหาวิทยาลัยในช่วง 3 ปีที่ผ่านมา",
      "จบจากต่างประเทศหรือใช้ GED ดูการเทียบวุฒิสำหรับ TCAS ที่ hsces.atc.chula.ac.th"
    ],
    fee: "ค่าสมัคร 1,500 บาท จ่ายผ่าน QR Payment",
    /* [label, IP1, IP2]; a date is [y,m,d], a range is [[y,m,d],[y,m,d]] */
    sched: [
      ["สมัครออนไลน์", [[2026, 12, 1], [2027, 1, 4]], [[2027, 3, 1], [2027, 3, 31]]],
      ["ชำระค่าสมัคร", [[2026, 12, 1], [2027, 1, 5]], [[2027, 3, 1], [2027, 4, 1]]],
      ["ประกาศรายชื่อมีสิทธิ์สัมภาษณ์", [2027, 1, 22], [2027, 4, 9]],
      ["สอบสัมภาษณ์", [2027, 1, 31], [2027, 4, 18]],
      ["ประกาศผลผู้ผ่านการคัดเลือก", [2027, 2, 19], [2027, 4, 23]],
      ["ยืนยันสิทธิ์ในระบบ TCAS", [[2027, 3, 10], [2027, 3, 11]], [[2027, 5, 3], [2027, 5, 4]]],
      ["ประกาศรายชื่อผู้ยืนยันสิทธิ์", [2027, 3, 22], [2027, 5, 10]],
      ["จ่ายค่าเทอมภาค 1 เพื่อยืนยันสิทธิ์", [[2027, 3, 22], [2027, 3, 25]], [[2027, 5, 10], [2027, 5, 13]]],
      ["ประกาศรายชื่อผู้ชำระเงิน", [2027, 3, 31], [2027, 5, 20]]
    ],
    rules: [
      "สมัครได้หลายรอบหลายหลักสูตร แต่ยืนยันสิทธิ์ได้ที่เดียว ถ้ายืนยันแล้วอยากสมัครรอบถัดไปต้องสละสิทธิ์ก่อน และสละได้ครั้งเดียว",
      "ค่าเทอมภาค 1 ที่จ่ายเพื่อยืนยันสิทธิ์ไม่คืนทุกกรณี ถ้าสละสิทธิ์ภายหลัง",
      "ผู้ผ่านการคัดเลือกต้องส่งระเบียนที่มี GPAX และประกาศนียบัตรภายในวันแรกของภาค 1 ปีการศึกษา 2570"
    ]
  },

  scholarship: {
    n: 2,
    what: "ยกเว้นค่าเทอมแบบเหมาจ่ายตลอดหลักสูตร ไม่เกิน 3.5 ปี",
    who: "ผู้ผ่านการคัดเลือกที่ได้คะแนนสอบเข้าสูงสุด",
    keep: [
      "ปีแรกยกเว้นค่าเทอมทั้งภาค 1 ภาค 2 และภาคฤดูร้อน",
      "จบปี 1, 2 และ 3 ต้องมี GPA สะสมไม่ต่ำกว่า 3.25 ถึงได้ทุนปีถัดไป",
      "ช่วยงานโครงการอย่างน้อย 40 ชั่วโมงต่อปีการศึกษา",
      "ลงวิชาต่างคณะ จ่ายค่าลงทะเบียนวิชานั้นเอง",
      "ต้องจบภายในระยะเวลาของหลักสูตร"
    ]
  },

  /* TU fee announcements (regular 15 Dec 2568, summer 2569). The program applies each year's
     rate to the cohort entering that year: ID 70 pays 139,300 x 7 = 975,100. */
  fees: {
    cohorts: [
      { id: "69", y: "2569", th: 137500, in: 210000, su: [43700, 69500] },
      { id: "70", y: "2570", th: 139300, in: 211800, su: [44300, 70100] },
      { id: "71", y: "2571", th: 141100, in: 213600, su: [44900, 70700] },
      { id: "72", y: "2572", th: 142900, in: 215400, su: [45500, 71300] },
      { id: "73+", y: "2573 ขึ้นไป", th: 144700, in: 217200, su: [46100, 71900] }
    ],
    terms: 7,
    notes: [
      "ค่าเทอมเป็นแบบเหมาจ่ายต่อภาคการศึกษาปกติ",
      "ยอดรวม 975,100 บาทบนเว็บโครงการคือ 7 × 139,300 ยังไม่รวมภาคฤดูร้อน",
      "เรียนเกินระยะเวลาหลักสูตร จ่ายเหมาเทอมละ 65,500 บาท (ต่างชาติ 138,000) ภาคฤดูร้อน 19,700 บาท (ต่างชาติ 45,500)",
      "ยังไม่มีข้อมูลทางการว่าต้องลงภาคฤดูร้อนกี่ครั้ง ถามโครงการก่อนวางงบ"
    ]
  },

  life: [
    { t: "BBM Welcoming Orientation 2026", d: "ปฐมนิเทศรุ่นแรก" },
    { t: "Hidden Treasure Hunt 2026", d: "ล่าสมบัติทำความรู้จักกันในรุ่น" },
    { t: "Foundations of Future Leaders", d: "กิจกรรมพัฒนาภาวะผู้นำ" },
    { t: "Company Visitation", d: "ดูงานในบริษัทจริง" },
    { t: "BBM Go Green CSR 2026", d: "จิตอาสาที่วัดจากแดง บางกะเจ้า" }
  ],

  checklist: [
    ["test", "สอบ FORWARD (ในปี 2569) หรือ SAT แล้ว"],
    ["sat", "ถ้าใช้ SAT: สั่ง College Board ส่งคะแนนไปรหัส 83246"],
    ["eng", "ผลภาษาอังกฤษผ่านขั้นต่ำ: TOEFL 80, IELTS 6.0 หรือ TU-GET 550 / 80"],
    ["engsend", "สั่งส่งผล TOEFL (G146) หรือ IELTS ตรงเข้าโครงการ หรือเตรียมไฟล์ TU-GET"],
    ["photo", "รูปถ่ายหน้าตรง ถ่ายไม่เกิน 6 เดือน"],
    ["id", "สำเนาบัตรประชาชนหรือหนังสือเดินทาง รับรองสำเนาแล้ว"],
    ["trans", "ระเบียนผลการเรียน 5 ภาคเรียน หรือ GPAX กับประกาศนียบัตร"],
    ["apply", "กรอกใบสมัครและอัปโหลดเอกสารที่ bbm.tbs.tu.ac.th"],
    ["pay", "จ่ายค่าสมัคร 1,500 บาทผ่าน QR ภายในกำหนด"],
    ["status", "เช็กสถานะการจ่ายเงินหลังจ่ายแล้ว 3 วันทำการ"],
    ["iv", "ซ้อมสัมภาษณ์ภาษาอังกฤษ"]
  ],

  faq: [
    { q: "BBM ต่างจาก BBA ของ มธ. ยังไง", a: "BBA เรียน 4 ปีที่ท่าพระจันทร์และเลือกเอก Accounting, Finance หรือ Marketing ส่วน BBM เรียน 3.5 ปีที่รังสิต ไม่มีเอก และเน้นข้อมูล AI โปรเจกต์ กับภาษาที่สาม ถ้ารู้แล้วว่าอยากเป็นสายบัญชีหรือการเงินเฉพาะทาง BBA ตรงกว่า ถ้าอยากเป็นนักบริหารที่ใช้ข้อมูลเป็น BBM ตรงกว่า" },
    { q: "หลักสูตรใหม่ เสี่ยงไหม", a: "เสี่ยงกว่าหลักสูตรเก่าเรื่องเดียว คือยังไม่มีบัณฑิตให้ดูผลลัพธ์ รุ่นแรกเพิ่งเข้าปี 2569 และหลักสูตรก็ปรับไปแล้วหนึ่งรอบ (รุ่น 69 เรียนกฎหมายรวมภาษีเป็นวิชาเดียว หลักสูตร 2027 แยกเป็นสองวิชา) ส่วนชื่อคณะและเครือข่ายของ TBS ยังเหมือนเดิม" },
    { q: "ชื่อภาษาไทยมีคำว่า \"หลักสูตรควบ\" แปลว่าได้สองปริญญาไหม", a: "ประกาศ มธ. ใช้ชื่อหลักสูตรควบบริหารธุรกิจบัณฑิต สาขาวิชาการจัดการธุรกิจแบบบูรณาการ (หลักสูตรนานาชาติ) แต่เว็บโครงการอธิบายเป็นปริญญาตรี 3.5 ปี 120 หน่วยกิต และไม่พูดถึงปริญญาที่สอง เว็บนี้จึงไม่สรุปแทน ให้ถามโครงการที่ bbmtu@tbs.tu.ac.th" },
    { q: "ต้องเก่งเลขแค่ไหน", a: "ส่วนเชิงปริมาณมีน้ำหนัก 45% ทั้งใน FORWARD และ SAT และหลักสูตรมีวิชาเขียนโปรแกรม เครื่องมือตัดสินใจ และ Data Analytics ไม่ต้องจบสายวิทย์ แต่ต้องไม่กลัวตัวเลข" },
    { q: "ภาษาอังกฤษต้องระดับไหน", a: "ขั้นต่ำคือ IELTS 6.0 (ทุกส่วน 5.5) หรือ TOEFL iBT 80 หรือ TU-GET 550 / 80 สัมภาษณ์เป็นภาษาอังกฤษ และเรียนเป็นภาษาอังกฤษทั้งหลักสูตร" },
    { q: "FORWARD คืออะไร", a: "การประเมินสมรรถนะด้านการจัดการสมัยใหม่ จัดสอบโดยศูนย์ทดสอบทักษะด้านการจัดการแห่งมหาวิทยาลัยธรรมศาสตร์ (TCTC) มี 3 ส่วน คือ เชิงปริมาณ เชิงคุณภาพ และภาษาอังกฤษธุรกิจ รอบนี้ใช้ได้เฉพาะผลที่สอบในปี 2569 ดูรายละเอียดที่ forward.tbs.tu.ac.th" },
    { q: "ส่งทั้ง FORWARD และ SAT ได้ไหม", a: "ประกาศเขียนว่า FORWARD และ/หรือ SAT จึงส่งได้ทั้งสองแบบ แต่ไม่ได้บอกว่าถ้าส่งทั้งคู่จะใช้ตัวไหนคำนวณ ถ้าจะส่งสองแบบให้ถามโครงการก่อน" },
    { q: "ต่างชาติสมัครได้ไหม", a: "ได้ ค่าเทอมสำหรับนักศึกษาต่างชาติคือ 211,800 บาท (รหัส 70) แต่คุณสมบัติทั่วไปข้อหนึ่งคือต้องอยู่ในประเทศไทยอย่างถูกกฎหมายและมีหลักฐานทางราชการ" },
    { q: "ค่าเทอมขึ้นทุกปีไหม", a: "ประกาศ มธ. กำหนดอัตราตามปีการศึกษา รุ่น 69 จ่าย 137,500 รุ่น 70 จ่าย 139,300 รุ่น 71 จ่าย 141,100 บาทต่อเทอม และเว็บโครงการคิดยอดรวมรุ่น 70 เป็น 7 × 139,300 จึงอ่านได้ว่าแต่ละรุ่นจ่ายอัตราเดียวตลอดหลักสูตร ถ้าจะวางงบจริงให้ยืนยันกับโครงการอีกครั้ง" },
    { q: "มีทุนไหม", a: "ทุนคะแนนสอบเข้าสูงสุด 2 ทุน ยกเว้นค่าเทอมตลอดหลักสูตร ต้องรักษา GPA 3.25 และช่วยงานโครงการปีละ 40 ชั่วโมง ทุนอื่นยังไม่มีประกาศบนเว็บโครงการ" },
    { q: "จบแล้วทำงานอะไร", a: "ยังไม่มีข้อมูลจริงเพราะยังไม่มีบัณฑิต รายการอาชีพในเว็บนี้สรุปจากรายวิชา ไม่ใช่สถิติการได้งาน" }
  ],

  contact: [
    ["สำนักงาน", "ชั้น 4 คณะพาณิชยศาสตร์และการบัญชี ศูนย์รังสิต"],
    ["เวลาทำการ", "จันทร์–ศุกร์ 08:30–16:30 น."],
    ["โทร", "02-696-5754"],
    ["ทั่วไป", "bbmtu@tbs.tu.ac.th"],
    ["รับสมัคร", "bbmadmissions@tbs.tu.ac.th"],
    ["กิจการนักศึกษา", "bbmstudentaffairs@tbs.tu.ac.th"],
    ["Facebook", "BBM Thammasat"]
  ],

  sources: [
    ["BBM Thammasat (เว็บโครงการ)", "https://bbm.tbs.tu.ac.th/"],
    ["BBM: Curriculum & Fees", "https://bbm.tbs.tu.ac.th/curriculum/curriculumfees"],
    ["BBM: Study Plan (ตารางเรียนรุ่น 69)", "https://bbm.tbs.tu.ac.th/curriculum/study-plan"],
    ["BBM: Admissions 2027", "https://bbm.tbs.tu.ac.th/admissions"],
    ["BBM: Current Students", "https://bbm.tbs.tu.ac.th/current-students"],
    ["BBM: News & Announcement", "https://bbm.tbs.tu.ac.th/news-announcement"],
    ["ประกาศรับสมัคร ปีการศึกษา 2570 (PDF)", "https://drive.google.com/file/d/1Wuzwcm6D0iA8vBu0avT-ImalweiAeQhi/view"],
    ["ประกาศทุนสอบเข้าสูงสุด 2570 (PDF)", "https://drive.google.com/file/d/130pJf6mzMxcxwvLZVP5RsZkGcJLA6a9A/view"],
    ["ประกาศอัตราค่าธรรมเนียม BBM (โฟลเดอร์)", "https://drive.google.com/drive/folders/11xTOH0kn8oK-nntiOY2nTipcHOrwIYcb"],
    ["BBA Fact Sheet Admissions 2027 (ใช้เทียบ)", "https://bba.tbs.tu.ac.th/upload/Factsheet.pdf"],
    ["FORWARD Test", "https://forward.tbs.tu.ac.th"],
    ["การเทียบวุฒิสำหรับ TCAS", "https://hsces.atc.chula.ac.th/"]
  ]
};

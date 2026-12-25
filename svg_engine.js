/* ==========================================================================
   Maker Coding Lab — Vector Illustration & Parametric Isometric Cover Engine
   Generates:
     1. 27 Giant Component Card Illustrations (BOX #01–#24 + SG90/1N4002 + Nano + Craft)
     2. 36 Unique 3D-Isometric Project Cover Scenes (viewBox 0 10 794 525, all text >= 25px)
     3. 3 Cute Level-Card Cover Scenes (Beginner / Intermediate / Complex)
     4. Parametric Giant Science Concept SVG, Giant Breadboard Hookup SVG, and 2-State Comic SVG
   ========================================================================== */

(function () {
  const BASE = window.MAKER_ART || {};

  // ---------- 1. Master Catalog of All 27 Physical Hardware Parts ----------
  const PART_CATALOG = {
    b01: {
      badge: "BOX #01",
      cls: "",
      en: '<span class="hl-en">RP2040-S Pico</span> &amp; 400-pt Board',
      th: "บอร์ดสมองกล USB-C และโพรโทบอร์ด 400 จุด",
      svg: BASE.part_pico
    },
    b02: {
      badge: "BOX #02",
      cls: "",
      en: '<span class="hl-en">300-pc Resistor</span> Kit (30 Values)',
      th: "ชุดตัวต้านทาน 30 ค่า (แบ่งแรงดันและจำกัดกระแส)",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <line x1="36" y1="60" x2="284" y2="60" stroke="#cbd5e1" stroke-width="5"/>
        <rect x="88" y="42" width="144" height="36" rx="14" fill="#fde68a" stroke="#d97706" stroke-width="3"/>
        <rect x="112" y="42" width="12" height="36" fill="#78350f"/><rect x="142" y="42" width="12" height="36" fill="#0f172a"/><rect x="172" y="42" width="12" height="36" fill="#dc2626"/><rect x="204" y="42" width="9" height="36" fill="#eab308"/>
        <line x1="36" y1="126" x2="284" y2="126" stroke="#cbd5e1" stroke-width="5"/>
        <rect x="88" y="108" width="144" height="36" rx="14" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>
        <rect x="112" y="108" width="12" height="36" fill="#dc2626"/><rect x="142" y="108" width="12" height="36" fill="#0f172a"/><rect x="172" y="108" width="12" height="36" fill="#78350f"/><rect x="204" y="108" width="9" height="36" fill="#eab308"/>
      </svg>`
    },
    b03: {
      badge: "BOX #03",
      cls: "",
      en: '<span class="hl-en">Tactile Buttons</span> (Colour Caps)',
      th: "สวิตช์ปุ่มกดหลากสีแบบกดติด-ปล่อยดับ",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <g transform="translate(38,48)">
          <rect x="0" y="24" width="64" height="58" rx="10" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
          <circle cx="32" cy="36" r="24" fill="#ef4444" stroke="#fecdd3" stroke-width="2.5"/>
          <rect x="12" y="82" width="6" height="18" fill="#cbd5e1"/><rect x="46" y="82" width="6" height="18" fill="#cbd5e1"/>
        </g>
        <g transform="translate(128,48)">
          <rect x="0" y="24" width="64" height="58" rx="10" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
          <circle cx="32" cy="36" r="24" fill="#eab308" stroke="#fef08a" stroke-width="2.5"/>
          <rect x="12" y="82" width="6" height="18" fill="#cbd5e1"/><rect x="46" y="82" width="6" height="18" fill="#cbd5e1"/>
        </g>
        <g transform="translate(218,48)">
          <rect x="0" y="24" width="64" height="58" rx="10" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
          <circle cx="32" cy="36" r="24" fill="#38bdf8" stroke="#bae6fd" stroke-width="2.5"/>
          <rect x="12" y="82" width="6" height="18" fill="#cbd5e1"/><rect x="46" y="82" width="6" height="18" fill="#cbd5e1"/>
        </g>
      </svg>`
    },
    b04: {
      badge: "BOX #04",
      cls: "",
      en: '<span class="hl-en">Rotary Knob</span> Potentiometer (10kΩ)',
      th: "ปุ่มหมุนปรับค่าความต้านทานแอนะล็อก B10K",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <circle cx="160" cy="82" r="52" fill="#1e293b" stroke="#94a3b8" stroke-width="4"/>
        <circle cx="160" cy="82" r="36" fill="#0284c7" stroke="#7dd3fc" stroke-width="3"/>
        <line x1="160" y1="82" x2="184" y2="58" stroke="#fde047" stroke-width="6" stroke-linecap="round"/>
        <rect x="126" y="136" width="8" height="28" rx="2" fill="#fbbf24"/>
        <rect x="156" y="136" width="8" height="28" rx="2" fill="#fbbf24"/>
        <rect x="186" y="136" width="8" height="28" rx="2" fill="#fbbf24"/>
      </svg>`
    },
    b05: {
      badge: "BOX #05",
      cls: "",
      en: '<span class="hl-en">KY-006</span> Passive Piezo Buzzer',
      th: "โมดูลลำโพงเปียโซสร้างเสียงดนตรีและไซเรน",
      svg: BASE.part_buzzer
    },
    b06: {
      badge: "BOX #06",
      cls: "",
      en: '<span class="hl-en">LDR GL5528</span> Light Sensor',
      th: "เซนเซอร์วัดความเข้มแสงโฟโตรีซิสเตอร์",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <line x1="138" y1="112" x2="124" y2="164" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
        <line x1="182" y1="112" x2="196" y2="164" stroke="#cbd5e1" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="160" cy="80" rx="52" ry="42" fill="#fed7aa" stroke="#ea580c" stroke-width="4"/>
        <path d="M 126 68 L 194 68 L 126 80 L 194 80 L 126 92 L 194 92" fill="none" stroke="#c2410c" stroke-width="4.5" stroke-linejoin="round"/>
        <circle cx="66" cy="46" r="16" fill="#fde047"/>
        <line x1="88" y1="54" x2="106" y2="62" stroke="#fde047" stroke-width="4" stroke-linecap="round"/>
      </svg>`
    },
    b07: {
      badge: "BOX #07",
      cls: "",
      en: '<span class="hl-en">HC-SR505</span> Mini PIR Motion',
      th: "เซนเซอร์อินฟราเรดตรวจจับความเคลื่อนไหว",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="86" y="84" width="148" height="44" rx="8" fill="#16a34a" stroke="#4ade80" stroke-width="3"/>
        <path d="M 112 84 A 48 48 0 0 1 208 84 Z" fill="#f8fafc" stroke="#bae6fd" stroke-width="3.5"/>
        <path d="M 128 84 A 32 32 0 0 1 192 84" fill="none" stroke="#cbd5e1" stroke-width="2.5"/>
        <rect x="132" y="128" width="7" height="30" fill="#fbbf24"/>
        <rect x="157" y="128" width="7" height="30" fill="#fbbf24"/>
        <rect x="182" y="128" width="7" height="30" fill="#fbbf24"/>
      </svg>`
    },
    b08: {
      badge: "BOX #08",
      cls: "",
      en: '<span class="hl-en">DS18B20</span> Waterproof Temp Probe',
      th: "หัววัดอุณหภูมิสเตนเลสกันน้ำแบบดิจิทัล 1-Wire",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <path d="M 52 134 Q 52 58 134 58 L 176 58" fill="none" stroke="#334155" stroke-width="14" stroke-linecap="round"/>
        <rect x="172" y="44" width="96" height="28" rx="14" fill="#e2e8f0" stroke="#94a3b8" stroke-width="3"/>
        <line x1="52" y1="134" x2="36" y2="158" stroke="#ef4444" stroke-width="4.5"/>
        <line x1="52" y1="134" x2="52" y2="162" stroke="#fde047" stroke-width="4.5"/>
        <line x1="52" y1="134" x2="68" y2="158" stroke="#38bdf8" stroke-width="4.5"/>
        <text x="220" y="126" text-anchor="middle" font-size="28" font-weight="900" fill="#38bdf8">°C</text>
      </svg>`
    },
    b09: {
      badge: "BOX #09",
      cls: "",
      en: '<span class="hl-en">KY-020</span> Tilt Switch Module',
      th: "เซนเซอร์ตรวจจับการเอียงและการเขย่า",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <g transform="rotate(-18 160 90)">
          <rect x="74" y="68" width="166" height="54" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
          <rect x="104" y="78" width="88" height="32" rx="16" fill="#0284c7" stroke="#7dd3fc" stroke-width="3"/>
          <circle cx="164" cy="94" r="10" fill="#fde047"/>
        </g>
        <path d="M 62 46 Q 92 26 122 46" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="6 5"/>
      </svg>`
    },
    b10: {
      badge: "BOX #10",
      cls: "",
      en: '<span class="hl-en">IR Break-Beam</span> Optical Sensor',
      th: "เซนเซอร์ลำแสงอินฟราเรดตรวจจับวัตถุตัดผ่าน",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="34" y="54" width="64" height="78" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
        <circle cx="98" cy="93" r="14" fill="#38bdf8"/>
        <rect x="222" y="54" width="64" height="78" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
        <circle cx="222" cy="93" r="14" fill="#0f172a" stroke="#f43f5e" stroke-width="3"/>
        <line x1="116" y1="93" x2="204" y2="93" stroke="#f43f5e" stroke-width="5" stroke-dasharray="9 7"/>
      </svg>`
    },
    b11: {
      badge: "BOX #11",
      cls: "",
      en: '<span class="hl-en">0.91" I2C OLED</span> Display',
      th: "จอโอแอลอีดี 128×32 พิกเซล คมชัดสูง",
      svg: BASE.part_oled
    },
    b12: {
      badge: "BOX #12",
      cls: "",
      en: '<span class="hl-en">WS2812B RGB</span> Pixel Strip',
      th: "แถบไฟเส้นอัจฉริยะเปลี่ยนสีแยกดวงได้",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="26" y="68" width="268" height="48" rx="12" fill="#1e293b" stroke="#94a3b8" stroke-width="3"/>
        <circle cx="56" cy="92" r="12" fill="#ef4444"/><circle cx="98" cy="92" r="12" fill="#f97316"/>
        <circle cx="140" cy="92" r="12" fill="#fde047"/><circle cx="182" cy="92" r="12" fill="#22c55e"/>
        <circle cx="224" cy="92" r="12" fill="#38bdf8"/><circle cx="266" cy="92" r="12" fill="#a855f7"/>
      </svg>`
    },
    b13: {
      badge: "BOX #13",
      cls: "",
      en: '<span class="hl-en">HC-SR04</span> Ultrasonic Sonar',
      th: "เซนเซอร์โซนาร์วัดระยะทางด้วยคลื่นเสียง",
      svg: BASE.part_sonar
    },
    b14: {
      badge: "BOX #14",
      cls: "",
      en: '<span class="hl-en">KY-023</span> 2-Axis Game Joystick',
      th: "จอยสติ๊กบังคับทิศทาง X/Y พร้อมปุ่มกดกลาง",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="76" y="106" width="168" height="46" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
        <rect x="148" y="64" width="24" height="48" rx="6" fill="#94a3b8"/>
        <ellipse cx="160" cy="54" rx="48" ry="26" fill="#334155" stroke="#38bdf8" stroke-width="3.5"/>
        <ellipse cx="160" cy="50" rx="28" ry="13" fill="#0f172a"/>
      </svg>`
    },
    b15: {
      badge: "BOX #15",
      cls: "",
      en: '<span class="hl-en">NRF24L01+</span> 2.4 GHz RF Radio',
      th: "โมดูลคลื่นวิทยุความถี่ 2.4 GHz เสาอากาศซิกแซก",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="52" y="48" width="216" height="92" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
        <rect x="108" y="72" width="44" height="44" rx="6" fill="#020617" stroke="#475569" stroke-width="2"/>
        <path d="M 192 62 L 246 62 L 246 78 L 192 78 L 192 94 L 246 94 L 246 110 L 192 110 L 192 124 L 246 124" fill="none" stroke="#fbbf24" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="72" cy="72" r="5" fill="#fbbf24"/><circle cx="88" cy="72" r="5" fill="#fbbf24"/>
        <circle cx="72" cy="92" r="5" fill="#fbbf24"/><circle cx="88" cy="92" r="5" fill="#fbbf24"/>
        <circle cx="72" cy="112" r="5" fill="#fbbf24"/><circle cx="88" cy="112" r="5" fill="#fbbf24"/>
      </svg>`
    },
    b16: {
      badge: "BOX #16",
      cls: "",
      en: '<span class="hl-en">4×AA Battery</span> Switched Box (6V)',
      th: "รางถ่าน AA 4 ก้อน พร้อมฝาปิดและสวิตช์เปิด-ปิด",
      svg: BASE.part_power
    },
    b17: {
      badge: "BOX #17",
      cls: "",
      en: '<span class="hl-en">12-LED RGB</span> Halo Ring',
      th: "วงแหวนไฟอัจฉริยะสีรุ้ง 12 ดวง 360°",
      svg: BASE.part_ring
    },
    b18: {
      badge: "BOX #18",
      cls: "",
      en: '<span class="hl-en">Arcade LED</span> Dome Button',
      th: "ปุ่มกดตู้เกมอาเขตขนาดใหญ่พร้อมไฟเรืองแสง",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <ellipse cx="160" cy="118" rx="76" ry="26" fill="#1e293b" stroke="#64748b" stroke-width="3.5"/>
        <ellipse cx="160" cy="92" rx="58" ry="38" fill="#f43f5e" stroke="#fda4af" stroke-width="4"/>
        <ellipse cx="144" cy="78" rx="22" ry="11" fill="#ffffff" opacity="0.45"/>
      </svg>`
    },
    b19: {
      badge: "BOX #19",
      cls: "",
      en: '<span class="hl-en">4×4 &amp; 1×4</span> Membrane Keypad',
      th: "แป้นกดรหัสเมมเบรน 16 ปุ่ม และแป้น 4 ปุ่ม",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="86" y="20" width="148" height="145" rx="14" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
        <g fill="#38bdf8">
          <rect x="102" y="34" width="24" height="22" rx="5"/><rect x="134" y="34" width="24" height="22" rx="5"/><rect x="166" y="34" width="24" height="22" rx="5"/>
          <rect x="102" y="64" width="24" height="22" rx="5"/><rect x="134" y="64" width="24" height="22" rx="5"/><rect x="166" y="64" width="24" height="22" rx="5"/>
          <rect x="102" y="94" width="24" height="22" rx="5"/><rect x="134" y="94" width="24" height="22" rx="5"/><rect x="166" y="94" width="24" height="22" rx="5"/>
          <rect x="102" y="124" width="24" height="22" rx="5" fill="#fde047"/><rect x="134" y="124" width="24" height="22" rx="5"/><rect x="166" y="124" width="24" height="22" rx="5" fill="#fde047"/>
        </g>
        <g fill="#f43f5e">
          <rect x="198" y="34" width="22" height="22" rx="5"/><rect x="198" y="64" width="22" height="22" rx="5"/>
          <rect x="198" y="94" width="22" height="22" rx="5"/><rect x="198" y="124" width="22" height="22" rx="5"/>
        </g>
      </svg>`
    },
    b20: {
      badge: "BOX #20",
      cls: "",
      en: '<span class="hl-en">10K Linear Slide</span> Mixer Fader',
      th: "สไลเดอร์เลื่อนปรับค่าความต้านทานแบบเส้นตรง",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="38" y="64" width="244" height="58" rx="12" fill="#be123c" stroke="#fda4af" stroke-width="3"/>
        <rect x="66" y="88" width="188" height="10" rx="5" fill="#020617"/>
        <rect x="166" y="48" width="32" height="90" rx="8" fill="#f8fafc" stroke="#38bdf8" stroke-width="3.5"/>
      </svg>`
    },
    b21: {
      badge: "BOX #21",
      cls: "",
      en: '<span class="hl-en">MP3 Audio</span> &amp; 8Ω 2W Speaker',
      th: "โมดูลเสียง MP3 และลำโพงแม่เหล็ก 8 โอห์ม 2 วัตต์",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="42" y="50" width="88" height="86" rx="10" fill="#1d4ed8" stroke="#60a5fa" stroke-width="3"/>
        <rect x="56" y="66" width="60" height="44" rx="5" fill="#cbd5e1"/>
        <ellipse cx="212" cy="93" rx="64" ry="52" fill="#1e293b" stroke="#94a3b8" stroke-width="3.5"/>
        <ellipse cx="212" cy="93" rx="34" ry="26" fill="#020617" stroke="#475569" stroke-width="3"/>
      </svg>`
    },
    b22: {
      badge: "BOX #22",
      cls: "",
      en: '<span class="hl-en">PCB Reference</span> Engineer Ruler',
      th: "ไม้บรรทัดวิศวกรแผ่นวงจรทองคำ วัดระยะและขนาดสาย",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="28" y="58" width="264" height="68" rx="8" fill="#111827" stroke="#fbbf24" stroke-width="3.5"/>
        <g stroke="#fbbf24" stroke-width="3">
          <line x1="52" y1="58" x2="52" y2="78"/><line x1="82" y1="58" x2="82" y2="72"/><line x1="112" y1="58" x2="112" y2="78"/>
          <line x1="142" y1="58" x2="142" y2="72"/><line x1="172" y1="58" x2="172" y2="78"/><line x1="202" y1="58" x2="202" y2="72"/>
          <line x1="232" y1="58" x2="232" y2="78"/><line x1="262" y1="58" x2="262" y2="72"/>
        </g>
        <text x="160" y="108" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047">cm • AWG • SMD</text>
      </svg>`
    },
    b23: {
      badge: "BOX #23",
      cls: "",
      en: '<span class="hl-en">DT-830B</span> Digital Multimeter',
      th: "ดิจิทัลมัลติมิเตอร์วัดแรงดันโวลต์และความต้านทาน",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="98" y="18" width="124" height="150" rx="14" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
        <rect x="114" y="30" width="92" height="34" rx="5" fill="#cbd5e1"/>
        <text x="160" y="55" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#0f172a">5.28</text>
        <circle cx="160" cy="112" r="32" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
        <line x1="160" y1="112" x2="142" y2="92" stroke="#ef4444" stroke-width="5" stroke-linecap="round"/>
      </svg>`
    },
    b24: {
      badge: "BOX #24",
      cls: "",
      en: '<span class="hl-en">XL830L Pro</span> Backlit Ammeter',
      th: "มัลติมิเตอร์ไฟหน้าจอ วัดกระแส mA และเช็กสายขาด ♪",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#0f172a"/>
        <rect x="96" y="16" width="128" height="154" rx="16" fill="#1e293b" stroke="#f59e0b" stroke-width="5"/>
        <rect x="114" y="30" width="92" height="34" rx="5" fill="#bae6fd"/>
        <text x="160" y="55" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#0369a1">42mA</text>
        <circle cx="160" cy="114" r="32" fill="#0f172a" stroke="#fde047" stroke-width="3"/>
        <line x1="160" y1="114" x2="182" y2="96" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
      </svg>`
    },
    servo: {
      badge: "MAKER GEAR",
      cls: "part-badge-own",
      en: '<span class="hl-en">SG90 360°</span> Servo &amp; <span class="hl-en">1N4002</span>',
      th: "เซอร์โวมอเตอร์ 360° และไดโอดลดแรงดัน 1N4002",
      svg: BASE.part_servo
    },
    servo2: {
      badge: "MAKER GEAR ×2",
      cls: "part-badge-own",
      en: '<span class="hl-en">2× SG90 360°</span> Dual Servos &amp; <span class="hl-en">1N4002</span>',
      th: "เซอร์โวมอเตอร์คู่ ซ้าย-ขวา และไดโอดลดแรงดัน",
      svg: BASE.part_servo
    },
    nano: {
      badge: "MAKER GEAR",
      cls: "part-badge-own",
      en: '<span class="hl-en">Arduino Nano 3.0</span> &amp; 2nd Board',
      th: "บอร์ดสมองกลตัวที่สอง Arduino Nano 5V พร้อมบอร์ดทดลอง",
      svg: `<svg viewBox="0 0 320 185" style="width:100%;height:auto;display:block;">
        <rect x="6" y="6" width="308" height="173" rx="22" fill="#064e3b"/>
        <rect x="44" y="28" width="232" height="128" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
        <rect x="70" y="56" width="188" height="72" rx="8" fill="#1d4ed8" stroke="#93c5fd" stroke-width="3"/>
        <rect x="52" y="74" width="26" height="36" rx="5" fill="#e2e8f0" stroke="#64748b" stroke-width="2"/>
        <rect x="148" y="74" width="36" height="36" rx="4" fill="#0f172a" transform="rotate(45 166 92)"/>
        <text x="166" y="147" text-anchor="middle" font-size="25" font-weight="900" fill="#1e3a8a">NANO 3.0</text>
      </svg>`
    },
    craft: {
      badge: "CRAFT GEAR",
      cls: "part-badge-craft",
      en: '<span class="hl-en">Paperclip</span>, Card &amp; Tape',
      th: "คลิปหนีบกระดาษ กระดาษแข็ง และเทปใส",
      svg: BASE.part_craft
    }
  };

  // ---------- 2. 36 Unique 3D-Isometric Cover Prop Scenes (Left & Right of Breadboard!) ----------
  function renderCoverProps(theme, oledTxt, callout) {
    // Returns unique bespoke left prop + center/top modules + right prop for each of the 36 projects!
    const scenes = {
      "arcade-lamp": `
        <g transform="translate(36,210)"><ellipse cx="86" cy="146" rx="74" ry="26" fill="#1e293b" stroke="#64748b" stroke-width="3"/><ellipse cx="86" cy="112" rx="58" ry="42" fill="#f43f5e" stroke="#fde047" stroke-width="4"/><ellipse cx="70" cy="96" rx="22" ry="11" fill="#fff" opacity="0.45"/></g>
        <g transform="translate(592,188)"><circle cx="82" cy="82" r="64" fill="#fde047" fill-opacity="0.22"/><circle cx="82" cy="82" r="46" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/><circle cx="82" cy="46" r="8" fill="#f43f5e"/><circle cx="114" cy="64" r="8" fill="#fde047"/><circle cx="114" cy="100" r="8" fill="#22c55e"/><circle cx="82" cy="118" r="8" fill="#38bdf8"/><circle cx="50" cy="100" r="8" fill="#a855f7"/><circle cx="50" cy="64" r="8" fill="#fb923c"/></g>`,
      "rainbow-dial": `
        <g transform="translate(34,205)"><circle cx="88" cy="104" r="64" fill="#1e293b" stroke="#94a3b8" stroke-width="4"/><circle cx="88" cy="104" r="44" fill="#0284c7" stroke="#7dd3fc" stroke-width="3.5"/><line x1="88" y1="104" x2="118" y2="74" stroke="#fde047" stroke-width="8" stroke-linecap="round"/></g>
        <g transform="translate(585,180)"><path d="M 16 146 A 74 74 0 0 1 164 146" fill="none" stroke="#f43f5e" stroke-width="14" stroke-linecap="round"/><path d="M 32 146 A 58 58 0 0 1 148 146" fill="none" stroke="#fde047" stroke-width="14" stroke-linecap="round"/><path d="M 48 146 A 42 42 0 0 1 132 146" fill="none" stroke="#22c55e" stroke-width="14" stroke-linecap="round"/><path d="M 64 146 A 26 26 0 0 1 116 146" fill="none" stroke="#38bdf8" stroke-width="14" stroke-linecap="round"/></g>`,
      "pocket-piano": `
        <g transform="translate(28,225)"><rect x="0" y="0" width="166" height="128" rx="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3.5"/><rect x="30" y="0" width="24" height="76" rx="4" fill="#0f172a"/><rect x="72" y="0" width="24" height="76" rx="4" fill="#0f172a"/><rect x="114" y="0" width="24" height="76" rx="4" fill="#0f172a"/><line x1="42" y1="76" x2="42" y2="128" stroke="#94a3b8" stroke-width="2"/><line x1="84" y1="76" x2="84" y2="128" stroke="#94a3b8" stroke-width="2"/><line x1="126" y1="76" x2="126" y2="128" stroke="#94a3b8" stroke-width="2"/></g>
        <g transform="translate(612,190)"><circle cx="70" cy="96" r="56" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/><circle cx="70" cy="96" r="20" fill="#475569"/><text x="34" y="26" font-size="36" font-weight="900" fill="#fde047">♪</text><text x="104" y="42" font-size="36" font-weight="900" fill="#fb7185">♫</text></g>`,
      "sunset-lamp": `
        <g transform="translate(36,192)"><circle cx="84" cy="84" r="58" fill="#1e1b4b" stroke="#6366f1" stroke-width="3.5"/><path d="M 96 42 A 40 40 0 1 0 122 108 A 32 32 0 1 1 96 42 Z" fill="#fde047"/><circle cx="56" cy="58" r="4" fill="#fff"/><circle cx="118" cy="56" r="3" fill="#fff"/></g>
        <g transform="translate(592,226)"><rect x="0" y="34" width="168" height="44" rx="14" fill="#1e293b" stroke="#fbbf24" stroke-width="3"/><circle cx="28" cy="56" r="11" fill="#fde047"/><circle cx="64" cy="56" r="11" fill="#fb923c"/><circle cx="100" cy="56" r="11" fill="#f59e0b"/><circle cx="136" cy="56" r="11" fill="#fde047"/></g>`,
      "oled-emoji": `
        <g transform="translate(30,214)"><rect x="0" y="0" width="164" height="128" rx="26" fill="#38bdf8" stroke="#bae6fd" stroke-width="4"/><rect x="18" y="20" width="128" height="88" rx="16" fill="#0f172a"/><circle cx="56" cy="56" r="10" fill="#fde047"/><path d="M 94 56 Q 106 46 118 56" fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round"/><path d="M 58 82 Q 82 98 106 82" fill="none" stroke="#2dd4bf" stroke-width="5" stroke-linecap="round"/></g>
        <g transform="translate(608,218)"><circle cx="66" cy="66" r="54" fill="#fb7185" stroke="#ffe4e6" stroke-width="4"/><circle cx="48" cy="56" r="8" fill="#fff"/><circle cx="84" cy="56" r="8" fill="#fff"/><path d="M 46 82 Q 66 100 86 82" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></g>`,
      "shake-dice": `
        <g transform="translate(38,206) rotate(-14 70 70)"><rect x="10" y="10" width="132" height="132" rx="24" fill="#ffffff" stroke="#38bdf8" stroke-width="4"/><circle cx="44" cy="44" r="11" fill="#e11d48"/><circle cx="108" cy="44" r="11" fill="#0f172a"/><circle cx="44" cy="76" r="11" fill="#0f172a"/><circle cx="108" cy="76" r="11" fill="#0f172a"/><circle cx="44" cy="108" r="11" fill="#0f172a"/><circle cx="108" cy="108" r="11" fill="#e11d48"/></g>
        <g transform="translate(598,212) rotate(16 60 60)"><rect x="10" y="10" width="118" height="118" rx="22" fill="#fef3c7" stroke="#f59e0b" stroke-width="4"/><circle cx="69" cy="69" r="14" fill="#e11d48"/></g>`,
      "dj-fader": `
        <g transform="translate(28,236)"><rect x="0" y="20" width="174" height="58" rx="14" fill="#be123c" stroke="#fda4af" stroke-width="3.5"/><rect x="22" y="44" width="130" height="10" rx="5" fill="#020617"/><rect x="98" y="4" width="28" height="90" rx="8" fill="#ffffff" stroke="#fde047" stroke-width="3.5"/></g>
        <g transform="translate(602,190)"><rect x="12" y="96" width="22" height="56" rx="6" fill="#22c55e"/><rect x="44" y="72" width="22" height="80" rx="6" fill="#84cc16"/><rect x="76" y="44" width="22" height="108" rx="6" fill="#fde047"/><rect x="108" y="16" width="22" height="136" rx="6" fill="#f43f5e"/></g>`,
      "chip-thermometer": `
        <g transform="translate(54,186)"><rect x="38" y="12" width="40" height="132" rx="20" fill="#e0f2fe" stroke="#38bdf8" stroke-width="4"/><circle cx="58" cy="154" r="34" fill="#ef4444" stroke="#bae6fd" stroke-width="4"/><rect x="50" y="54" width="16" height="92" rx="8" fill="#ef4444"/></g>
        <g transform="translate(602,210)"><rect x="10" y="16" width="136" height="114" rx="20" fill="#1e293b" stroke="#34d399" stroke-width="3.5"/><text x="78" y="86" text-anchor="middle" font-size="34" font-weight="900" fill="#fde047">27°C</text></g>`,
      "morse-spy": `
        <g transform="translate(30,234)"><rect x="10" y="64" width="154" height="32" rx="8" fill="#78350f" stroke="#f59e0b" stroke-width="3"/><line x1="40" y1="64" x2="132" y2="34" stroke="#cbd5e1" stroke-width="8" stroke-linecap="round"/><circle cx="136" cy="32" r="22" fill="#ef4444" stroke="#fde047" stroke-width="3"/></g>
        <g transform="translate(592,208)"><rect x="4" y="16" width="168" height="96" rx="18" fill="#082f49" stroke="#38bdf8" stroke-width="3.5"/><text x="88" y="76" text-anchor="middle" font-family="Consolas,monospace" font-size="32" font-weight="900" fill="#fde047">· · · — — —</text></g>`,
      "resistor-detective": `
        <g transform="translate(36,192)"><rect x="16" y="10" width="124" height="156" rx="16" fill="#1e293b" stroke="#38bdf8" stroke-width="3.5"/><rect x="32" y="26" width="92" height="36" rx="6" fill="#cbd5e1"/><text x="78" y="53" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#0f172a">998Ω</text><circle cx="78" cy="112" r="32" fill="#0f172a" stroke="#fde047" stroke-width="3"/></g>
        <g transform="translate(592,216)"><circle cx="74" cy="64" r="48" fill="none" stroke="#fde047" stroke-width="7"/><line x1="110" y1="100" x2="148" y2="138" stroke="#f59e0b" stroke-width="12" stroke-linecap="round"/><rect x="44" y="52" width="60" height="24" rx="10" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/></g>`,
      "pir-beacon": `
        <g transform="translate(36,214)"><rect x="16" y="74" width="128" height="40" rx="8" fill="#16a34a" stroke="#86efac" stroke-width="3"/><path d="M 36 74 A 44 44 0 0 1 124 74 Z" fill="#ffffff" stroke="#7dd3fc" stroke-width="3.5"/><path d="M 20 34 A 72 72 0 0 1 140 34" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="8 6"/></g>
        <g transform="translate(602,200)"><circle cx="76" cy="80" r="58" fill="#2dd4bf" fill-opacity="0.25" stroke="#5eead4" stroke-width="3.5"/><circle cx="76" cy="80" r="34" fill="#fde047"/></g>`,
      "servo-gate": `
        <g transform="translate(30,204)"><rect x="16" y="76" width="54" height="86" rx="8" fill="#2563eb" stroke="#93c5fd" stroke-width="3"/><g transform="rotate(-32 44 82)"><rect x="38" y="68" width="154" height="20" rx="8" fill="#ef4444" stroke="#ffffff" stroke-width="2.5"/><rect x="70" y="68" width="22" height="20" fill="#ffffff"/><rect x="116" y="68" width="22" height="20" fill="#ffffff"/></g></g>
        <g transform="translate(604,224)"><rect x="8" y="28" width="146" height="68" rx="18" fill="#22c55e" stroke="#bbf7d0" stroke-width="3.5"/><circle cx="44" cy="98" r="18" fill="#0f172a" stroke="#cbd5e1" stroke-width="4"/><circle cx="118" cy="98" r="18" fill="#0f172a" stroke="#cbd5e1" stroke-width="4"/></g>`,

      // ===== INTERMEDIATE (12) =====
      "waterproof-temp": `
        <g transform="translate(36,196)"><path d="M 20 30 L 34 166 Q 38 182 82 182 Q 126 182 130 166 L 144 30 Z" fill="#38bdf8" fill-opacity="0.35" stroke="#bae6fd" stroke-width="4"/><rect x="44" y="88" width="32" height="32" rx="6" fill="#e0f2fe" opacity="0.8"/><rect x="86" y="102" width="32" height="32" rx="6" fill="#e0f2fe" opacity="0.8"/><rect x="76" y="4" width="14" height="128" rx="7" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/></g>
        <g transform="translate(596,204)"><circle cx="78" cy="82" r="56" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/><text x="78" y="92" text-anchor="middle" font-size="29" font-weight="900" fill="#7dd3fc">4.2°C</text></g>`,
      "reflex-duel": `
        <g transform="translate(28,220)"><rect x="6" y="34" width="144" height="84" rx="18" fill="#0284c7" stroke="#bae6fd" stroke-width="3.5"/><ellipse cx="78" cy="30" rx="46" ry="22" fill="#fde047" stroke="#fff" stroke-width="3"/><text x="78" y="90" text-anchor="middle" font-size="27" font-weight="900" fill="#fff">P1</text></g>
        <g transform="translate(604,220)"><rect x="6" y="34" width="144" height="84" rx="18" fill="#e11d48" stroke="#fecdd3" stroke-width="3.5"/><ellipse cx="78" cy="30" rx="46" ry="22" fill="#fb7185" stroke="#fff" stroke-width="3"/><text x="78" y="90" text-anchor="middle" font-size="27" font-weight="900" fill="#fff">P2</text></g>`,
      "speed-trap": `
        <g transform="translate(26,226)"><path d="M 12 68 L 36 34 L 116 34 L 154 68 L 154 92 L 12 92 Z" fill="#f97316" stroke="#fde047" stroke-width="3.5"/><circle cx="46" cy="94" r="18" fill="#0f172a" stroke="#cbd5e1" stroke-width="4"/><circle cx="122" cy="94" r="18" fill="#0f172a" stroke="#cbd5e1" stroke-width="4"/></g>
        <g transform="translate(592,196)"><rect x="12" y="18" width="24" height="128" rx="6" fill="#334155"/><rect x="136" y="18" width="24" height="128" rx="6" fill="#334155"/><rect x="12" y="14" width="148" height="28" rx="6" fill="#fde047"/><line x1="36" y1="96" x2="136" y2="96" stroke="#f43f5e" stroke-width="5" stroke-dasharray="8 6"/></g>`,
      "pin-vault": `
        <g transform="translate(32,194)"><rect x="8" y="8" width="148" height="156" rx="22" fill="#334155" stroke="#94a3b8" stroke-width="4"/><circle cx="88" cy="86" r="42" fill="#0f172a" stroke="#fde047" stroke-width="4"/><line x1="88" y1="54" x2="88" y2="118" stroke="#fde047" stroke-width="5"/><line x1="56" y1="86" x2="120" y2="86" stroke="#fde047" stroke-width="5"/></g>
        <g transform="translate(604,200)"><rect x="12" y="12" width="132" height="138" rx="14" fill="#1e293b" stroke="#38bdf8" stroke-width="3.5"/><g fill="#38bdf8"><rect x="28" y="28" width="24" height="22" rx="4"/><rect x="64" y="28" width="24" height="22" rx="4"/><rect x="100" y="28" width="24" height="22" rx="4"/><rect x="28" y="62" width="24" height="22" rx="4"/><rect x="64" y="62" width="24" height="22" rx="4" fill="#fde047"/><rect x="100" y="62" width="24" height="22" rx="4"/><rect x="28" y="96" width="24" height="22" rx="4"/><rect x="64" y="96" width="24" height="22" rx="4"/><rect x="100" y="96" width="24" height="22" rx="4" fill="#22c55e"/></g></g>`,
      "tape-measure": `
        <g transform="translate(30,214)"><rect x="10" y="24" width="116" height="106" rx="22" fill="#f59e0b" stroke="#fef08a" stroke-width="4"/><circle cx="68" cy="77" r="28" fill="#0f172a"/><rect x="126" y="98" width="52" height="16" fill="#fde047"/></g>
        <g transform="translate(592,216)"><line x1="0" y1="64" x2="148" y2="64" stroke="#38bdf8" stroke-width="6" stroke-dasharray="10 7"/><rect x="148" y="14" width="22" height="106" rx="4" fill="#cbd5e1"/><text x="76" y="44" text-anchor="middle" font-size="26" font-weight="900" fill="#fde047">142 cm</text></g>`,
      "pixel-dodge": `
        <g transform="translate(34,212)"><rect x="14" y="88" width="136" height="40" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="3"/><rect x="72" y="48" width="20" height="44" fill="#94a3b8"/><ellipse cx="82" cy="42" rx="44" ry="22" fill="#0284c7" stroke="#7dd3fc" stroke-width="3.5"/></g>
        <g transform="translate(596,196)"><polygon points="24,84 82,24 82,58 142,58 142,110 82,110 82,144" fill="#2dd4bf" stroke="#fff" stroke-width="3"/><circle cx="136" cy="26" r="18" fill="#f97316"/></g>`,
      "simon-halo": `
        <g transform="translate(34,196)"><circle cx="82" cy="82" r="64" fill="#0f172a" stroke="#475569" stroke-width="4"/><path d="M 82 24 A 58 58 0 0 1 140 82 L 82 82 Z" fill="#ef4444"/><path d="M 140 82 A 58 58 0 0 1 82 140 L 82 82 Z" fill="#38bdf8"/><path d="M 82 140 A 58 58 0 0 1 24 82 L 82 82 Z" fill="#fde047"/><path d="M 24 82 A 58 58 0 0 1 82 24 L 82 82 Z" fill="#22c55e"/><circle cx="82" cy="82" r="22" fill="#0f172a"/></g>
        <g transform="translate(604,224)"><rect x="10" y="18" width="144" height="78" rx="18" fill="#1e293b" stroke="#fde047" stroke-width="3.5"/><text x="82" y="68" text-anchor="middle" font-size="27" font-weight="900" fill="#fde047">LV. 07</text></g>`,
      "wave-pomodoro": `
        <g transform="translate(36,198)"><circle cx="80" cy="86" r="60" fill="#e11d48" stroke="#fecdd3" stroke-width="4"/><path d="M 64 26 Q 80 8 96 26" fill="none" stroke="#22c55e" stroke-width="8" stroke-linecap="round"/><line x1="80" y1="86" x2="80" y2="52" stroke="#fff" stroke-width="6" stroke-linecap="round"/><line x1="80" y1="86" x2="108" y2="86" stroke="#fde047" stroke-width="6" stroke-linecap="round"/></g>
        <g transform="translate(604,208)"><path d="M 38 110 L 38 44 Q 38 30 50 30 Q 62 30 62 44 L 62 28 Q 62 16 74 16 Q 86 16 86 28 L 86 34 Q 86 20 98 20 Q 110 20 110 34 L 110 110 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="3"/><path d="M 14 44 Q 4 24 24 12" fill="none" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round"/></g>`,
      "theremin-synth": `
        <g transform="translate(32,202)"><circle cx="80" cy="96" r="46" fill="#7c3aed" stroke="#c4b5fd" stroke-width="3.5"/><line x1="80" y1="50" x2="80" y2="4" stroke="#e2e8f0" stroke-width="7" stroke-linecap="round"/><path d="M 46 22 A 40 40 0 0 1 114 22" fill="none" stroke="#38bdf8" stroke-width="4"/></g>
        <g transform="translate(596,204)"><path d="M 6 72 Q 36 18 66 72 T 126 72 T 176 72" fill="none" stroke="#2dd4bf" stroke-width="6" stroke-linecap="round"/><text x="90" y="132" text-anchor="middle" font-size="27" font-weight="900" fill="#fde047">660 Hz</text></g>`,
      "posture-coach": `
        <g transform="translate(32,206)"><rect x="14" y="14" width="142" height="96" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/><rect x="64" y="110" width="42" height="24" fill="#64748b"/><rect x="42" y="134" width="86" height="10" rx="5" fill="#94a3b8"/><text x="85" y="72" text-anchor="middle" font-size="26" font-weight="900" fill="#34d399">38 cm ✓</text></g>
        <g transform="translate(608,206)"><circle cx="70" cy="68" r="52" fill="#fde047" stroke="#f59e0b" stroke-width="3.5"/><circle cx="52" cy="56" r="7" fill="#0f172a"/><circle cx="88" cy="56" r="7" fill="#0f172a"/><path d="M 48 82 Q 70 100 92 82" fill="none" stroke="#0f172a" stroke-width="5" stroke-linecap="round"/></g>`,
      "dual-multimeter": `
        <g transform="translate(32,190)"><rect x="14" y="10" width="118" height="150" rx="14" fill="#1e293b" stroke="#64748b" stroke-width="3.5"/><rect x="28" y="24" width="90" height="34" rx="5" fill="#cbd5e1"/><text x="73" y="50" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#0f172a">5.2V</text><circle cx="73" cy="108" r="28" fill="#0f172a" stroke="#ef4444" stroke-width="3"/></g>
        <g transform="translate(606,190)"><rect x="14" y="10" width="118" height="150" rx="14" fill="#1e293b" stroke="#f59e0b" stroke-width="4.5"/><rect x="28" y="24" width="90" height="34" rx="5" fill="#bae6fd"/><text x="73" y="50" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#0369a1">85mA</text><circle cx="73" cy="108" r="28" fill="#0f172a" stroke="#fde047" stroke-width="3"/></g>`,

      // ===== COMPLEX (12) =====
      "radar-map": `
        <g transform="translate(30,194)"><circle cx="84" cy="88" r="66" fill="#022c22" stroke="#10b981" stroke-width="4"/><circle cx="84" cy="88" r="42" fill="none" stroke="#10b981" stroke-width="2" stroke-dasharray="5 5"/><line x1="84" y1="88" x2="132" y2="46" stroke="#34d399" stroke-width="5"/><circle cx="114" cy="60" r="8" fill="#fde047"/></g>
        <g transform="translate(602,208)"><rect x="22" y="64" width="116" height="68" rx="10" fill="#2563eb" stroke="#93c5fd" stroke-width="3"/><rect x="34" y="16" width="92" height="44" rx="8" fill="#1d4ed8" stroke="#bae6fd" stroke-width="2.5"/><circle cx="58" cy="38" r="14" fill="#e2e8f0"/><circle cx="102" cy="38" r="14" fill="#e2e8f0"/></g>`,
      "rf-scanner": `
        <g transform="translate(32,202)"><rect x="12" y="42" width="152" height="84" rx="12" fill="#1e293b" stroke="#38bdf8" stroke-width="3.5"/><path d="M 110 54 L 150 54 L 150 68 L 110 68 L 110 82 L 150 82 L 150 96 L 110 96" fill="none" stroke="#fbbf24" stroke-width="5"/><path d="M 52 24 A 46 46 0 0 1 124 24" fill="none" stroke="#2dd4bf" stroke-width="4.5"/></g>
        <g transform="translate(594,200)"><rect x="6" y="16" width="164" height="112" rx="14" fill="#020617" stroke="#38bdf8" stroke-width="3.5"/><g fill="#34d399"><rect x="22" y="88" width="10" height="26"/><rect x="40" y="64" width="10" height="50"/><rect x="58" y="34" width="10" height="80" fill="#fde047"/><rect x="76" y="48" width="10" height="66"/><rect x="94" y="92" width="10" height="22"/><rect x="112" y="42" width="10" height="72" fill="#fb7185"/><rect x="130" y="76" width="10" height="38"/></g></g>`,
      "mp3-jukebox": `
        <g transform="translate(30,188)"><path d="M 18 160 L 18 76 A 66 66 0 0 1 150 76 L 150 160 Z" fill="#be123c" stroke="#fde047" stroke-width="4"/><rect x="38" y="54" width="92" height="44" rx="10" fill="#fef08a"/><circle cx="84" cy="126" r="22" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/></g>
        <g transform="translate(602,202)"><circle cx="76" cy="82" r="58" fill="#1e293b" stroke="#a855f7" stroke-width="4"/><circle cx="76" cy="82" r="24" fill="#020617"/><text x="124" y="28" font-size="34" font-weight="900" fill="#fde047">♫</text></g>`,
      "joystick-rover": `
        <g transform="translate(28,210)"><rect x="24" y="32" width="126" height="82" rx="18" fill="#2563eb" stroke="#7dd3fc" stroke-width="3.5"/><ellipse cx="22" cy="73" rx="14" ry="38" fill="#0f172a" stroke="#fde047" stroke-width="3.5"/><ellipse cx="152" cy="73" rx="14" ry="38" fill="#0f172a" stroke="#fde047" stroke-width="3.5"/><circle cx="62" cy="48" r="9" fill="#fde047"/><circle cx="112" cy="48" r="9" fill="#fde047"/></g>
        <g transform="translate(606,214)"><rect x="16" y="84" width="124" height="36" rx="10" fill="#1e293b"/><rect x="68" y="46" width="20" height="40" fill="#94a3b8"/><ellipse cx="78" cy="40" rx="42" ry="20" fill="#f43f5e" stroke="#ffe4e6" stroke-width="3"/></g>`,
      "autopilot-bot": `
        <g transform="translate(28,208)"><rect x="22" y="36" width="126" height="78" rx="18" fill="#059669" stroke="#6ee7b7" stroke-width="3.5"/><circle cx="60" cy="36" r="14" fill="#e2e8f0"/><circle cx="110" cy="36" r="14" fill="#e2e8f0"/><ellipse cx="20" cy="75" rx="13" ry="36" fill="#0f172a" stroke="#fde047" stroke-width="3"/><ellipse cx="150" cy="75" rx="13" ry="36" fill="#0f172a" stroke="#fde047" stroke-width="3"/></g>
        <g transform="translate(606,204)"><polygon points="74,14 140,130 8,130" fill="#f59e0b" stroke="#ffffff" stroke-width="4"/><text x="74" y="114" text-anchor="middle" font-size="36" font-weight="900" fill="#0f172a">!</text></g>`,
      "dual-mcu-link": `
        <g transform="translate(26,220)"><rect x="6" y="20" width="156" height="74" rx="10" fill="#10b981" stroke="#6ee7b7" stroke-width="3.5"/><text x="84" y="66" text-anchor="middle" font-size="26" font-weight="900" fill="#ffffff">PICO 3.3V</text></g>
        <g transform="translate(596,220)"><rect x="6" y="20" width="164" height="74" rx="10" fill="#1d4ed8" stroke="#93c5fd" stroke-width="3.5"/><text x="88" y="66" text-anchor="middle" font-size="26" font-weight="900" fill="#ffffff">NANO 5V</text></g>`,
      "security-hub": `
        <g transform="translate(32,196)"><polygon points="84,12 158,72 140,72 140,148 28,148 28,72 10,72" fill="#1e293b" stroke="#38bdf8" stroke-width="3.5"/><rect x="66" y="92" width="36" height="56" rx="5" fill="#0284c7"/></g>
        <g transform="translate(606,202)"><path d="M 74 12 L 136 36 L 136 86 Q 136 132 74 152 Q 12 132 12 86 L 12 36 Z" fill="#10b981" stroke="#fef08a" stroke-width="4"/><polyline points="48,84 68,104 104,64" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      "thermal-valve": `
        <g transform="translate(34,198)"><circle cx="80" cy="84" r="58" fill="#1e293b" stroke="#fb923c" stroke-width="4"/><path d="M 80 44 Q 108 82 80 116 Q 52 82 80 44 Z" fill="#f97316"/></g>
        <g transform="translate(602,204)"><circle cx="76" cy="80" r="54" fill="#0284c7" stroke="#bae6fd" stroke-width="4"/><line x1="34" y1="80" x2="118" y2="80" stroke="#fde047" stroke-width="10" stroke-linecap="round"/><line x1="76" y1="38" x2="76" y2="122" stroke="#fde047" stroke-width="10" stroke-linecap="round"/></g>`,
      "safe-cracker": `
        <g transform="translate(32,196)"><circle cx="84" cy="84" r="64" fill="#334155" stroke="#fde047" stroke-width="4.5"/><circle cx="84" cy="84" r="34" fill="#0f172a" stroke="#38bdf8" stroke-width="3.5"/><polygon points="84,12 74,28 94,28" fill="#ef4444"/></g>
        <g transform="translate(608,202)"><rect x="20" y="64" width="108" height="84" rx="16" fill="#f59e0b" stroke="#fef08a" stroke-width="3.5"/><path d="M 44 64 L 44 38 A 30 30 0 0 1 104 38 L 104 52" fill="none" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round"/></g>`,
      "oled-scope": `
        <g transform="translate(26,204)"><rect x="8" y="16" width="164" height="112" rx="14" fill="#020617" stroke="#2dd4bf" stroke-width="3.5"/><path d="M 22 74 L 46 34 L 70 112 L 94 34 L 118 112 L 142 74 L 158 74" fill="none" stroke="#fde047" stroke-width="5" stroke-linejoin="round"/></g>
        <g transform="translate(606,214)"><line x1="20" y1="112" x2="96" y2="36" stroke="#ef4444" stroke-width="12" stroke-linecap="round"/><line x1="96" y1="36" x2="122" y2="10" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/></g>`,
      "sorting-gate": `
        <g transform="translate(26,226)"><rect x="6" y="56" width="166" height="32" rx="16" fill="#475569" stroke="#cbd5e1" stroke-width="3"/><rect x="34" y="14" width="42" height="42" rx="8" fill="#38bdf8"/><rect x="104" y="26" width="30" height="30" rx="6" fill="#fde047"/></g>
        <g transform="translate(602,212)"><rect x="16" y="56" width="54" height="68" rx="10" fill="#2563eb"/><line x1="56" y1="68" x2="146" y2="26" stroke="#fb7185" stroke-width="14" stroke-linecap="round"/></g>`,
      "dj-sequencer": `
        <g transform="translate(28,198)"><rect x="8" y="14" width="152" height="132" rx="16" fill="#1e1b4b" stroke="#a855f7" stroke-width="3.5"/><circle cx="52" cy="80" r="32" fill="#0f172a" stroke="#ec4899" stroke-width="4"/><rect x="106" y="34" width="18" height="92" rx="6" fill="#020617"/><rect x="100" y="58" width="30" height="20" rx="5" fill="#fde047"/></g>
        <g transform="translate(596,200)"><g fill="#38bdf8"><rect x="12" y="24" width="32" height="32" rx="6" fill="#f43f5e"/><rect x="52" y="24" width="32" height="32" rx="6"/><rect x="92" y="24" width="32" height="32" rx="6" fill="#fde047"/><rect x="132" y="24" width="32" height="32" rx="6"/><rect x="12" y="68" width="32" height="32" rx="6"/><rect x="52" y="68" width="32" height="32" rx="6" fill="#22c55e"/><rect x="92" y="68" width="32" height="32" rx="6"/><rect x="132" y="68" width="32" height="32" rx="6" fill="#a855f7"/></g></g>`,

      // ===== NEW BEGINNER B-13 .. B-20 (8) =====
      "breathing-halo": `
        <g transform="translate(32,192)"><circle cx="82" cy="84" r="68" fill="#2dd4bf" fill-opacity="0.16"/><circle cx="82" cy="84" r="50" fill="#2dd4bf" fill-opacity="0.28" stroke="#5eead4" stroke-width="3.5"/><circle cx="82" cy="84" r="28" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/></g>
        <g transform="translate(598,206)"><path d="M 12 96 Q 52 24 88 64 T 162 48" fill="none" stroke="#5eead4" stroke-width="7" stroke-linecap="round"/><circle cx="48" cy="48" r="10" fill="#bae6fd"/><circle cx="122" cy="34" r="7" fill="#fde047"/></g>`,
      "piggy-counter": `
        <g transform="translate(30,204)"><ellipse cx="86" cy="92" rx="64" ry="48" fill="#fb7185" stroke="#ffe4e6" stroke-width="3.5"/><ellipse cx="144" cy="92" rx="16" ry="22" fill="#f43f5e" stroke="#ffe4e6" stroke-width="3"/><circle cx="116" cy="74" r="6" fill="#0f172a"/><rect x="64" y="46" width="36" height="8" rx="4" fill="#881337"/><circle cx="82" cy="22" r="20" fill="#fde047" stroke="#f59e0b" stroke-width="3.5"/></g>
        <g transform="translate(600,204)"><circle cx="76" cy="78" r="46" fill="#fde047" stroke="#f59e0b" stroke-width="4.5"/><text x="76" y="88" text-anchor="middle" font-size="32" font-weight="900" fill="#92400e">฿10</text></g>`,
      "metronome-fader": `
        <g transform="translate(36,190)"><polygon points="82,14 142,154 22,154" fill="#78350f" stroke="#fbbf24" stroke-width="3.5"/><polygon points="82,30 124,144 40,144" fill="#fef3c7"/><line x1="82" y1="138" x2="124" y2="42" stroke="#e11d48" stroke-width="7" stroke-linecap="round"/><rect x="102" y="64" width="24" height="16" rx="4" fill="#0284c7" transform="rotate(24 114 72)"/></g>
        <g transform="translate(594,218)"><rect x="8" y="26" width="154" height="50" rx="12" fill="#be123c" stroke="#fda4af" stroke-width="3"/><rect x="92" y="10" width="26" height="82" rx="7" fill="#ffffff" stroke="#fde047" stroke-width="3"/></g>`,
      "spirit-level": `
        <g transform="translate(26,222)"><rect x="6" y="24" width="166" height="56" rx="14" fill="#84cc16" stroke="#ecfccb" stroke-width="3.5"/><rect x="52" y="34" width="74" height="36" rx="18" fill="#fef08a" stroke="#4d7c0f" stroke-width="3"/><circle cx="89" cy="52" r="13" fill="#ffffff" stroke="#65a30d" stroke-width="2.5"/></g>
        <g transform="translate(602,202)"><circle cx="76" cy="78" r="56" fill="#0f172a" stroke="#22c55e" stroke-width="4.5"/><text x="76" y="88" text-anchor="middle" font-size="28" font-weight="900" fill="#4ade80">0.0°</text></g>`,
      "traffic-crosswalk": `
        <g transform="translate(42,186)"><rect x="34" y="8" width="76" height="158" rx="20" fill="#1e293b" stroke="#94a3b8" stroke-width="3.5"/><circle cx="72" cy="42" r="19" fill="#ef4444"/><circle cx="72" cy="87" r="19" fill="#fde047"/><circle cx="72" cy="132" r="19" fill="#22c55e"/></g>
        <g transform="translate(596,210)"><rect x="10" y="18" width="148" height="106" rx="14" fill="#334155"/><rect x="24" y="34" width="120" height="16" rx="4" fill="#ffffff"/><rect x="24" y="63" width="120" height="16" rx="4" fill="#ffffff"/><rect x="24" y="92" width="120" height="16" rx="4" fill="#ffffff"/></g>`,
      "compass-pointer": `
        <g transform="translate(32,194)"><circle cx="82" cy="82" r="64" fill="#0f172a" stroke="#fbbf24" stroke-width="4.5"/><polygon points="82,24 98,82 82,72 66,82" fill="#ef4444"/><polygon points="82,140 98,82 82,92 66,82" fill="#e2e8f0"/><text x="82" y="16" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047">N</text></g>
        <g transform="translate(606,212)"><rect x="14" y="84" width="124" height="36" rx="10" fill="#1e293b"/><rect x="66" y="46" width="20" height="40" fill="#94a3b8"/><ellipse cx="76" cy="40" rx="42" ry="20" fill="#38bdf8" stroke="#e0f2fe" stroke-width="3"/></g>`,
      "continuity-wand": `
        <g transform="translate(32,190)"><rect x="14" y="10" width="118" height="150" rx="14" fill="#1e293b" stroke="#f59e0b" stroke-width="4.5"/><rect x="28" y="24" width="90" height="34" rx="5" fill="#bae6fd"/><text x="73" y="51" text-anchor="middle" font-size="25" font-weight="900" fill="#0369a1">BEEP♪</text><circle cx="73" cy="108" r="28" fill="#0f172a" stroke="#fde047" stroke-width="3"/></g>
        <g transform="translate(592,220)"><rect x="6" y="28" width="164" height="58" rx="8" fill="#111827" stroke="#fbbf24" stroke-width="3.5"/><text x="88" y="66" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047">AWG • PCB</text></g>`,
      "stopwatch-lap": `
        <g transform="translate(36,196)"><rect x="62" y="4" width="36" height="16" rx="5" fill="#94a3b8"/><circle cx="80" cy="88" r="62" fill="#0f172a" stroke="#38bdf8" stroke-width="4.5"/><line x1="80" y1="88" x2="112" y2="56" stroke="#f43f5e" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="88" r="8" fill="#fde047"/></g>
        <g transform="translate(598,216)"><rect x="8" y="16" width="154" height="86" rx="16" fill="#1e293b" stroke="#34d399" stroke-width="3.5"/><text x="85" y="68" text-anchor="middle" font-family="Consolas,monospace" font-size="26" font-weight="900" fill="#fde047">09.42s</text></g>`,

      // ===== NEW INTERMEDIATE I-13 .. I-20 (8) =====
      "desk-calculator": `
        <g transform="translate(34,190)"><rect x="12" y="10" width="136" height="154" rx="18" fill="#1e293b" stroke="#38bdf8" stroke-width="3.5"/><rect x="26" y="24" width="108" height="34" rx="6" fill="#bbf7d0"/><text x="126" y="50" text-anchor="end" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#064e3b">144</text><g fill="#38bdf8"><rect x="28" y="70" width="28" height="22" rx="4"/><rect x="66" y="70" width="28" height="22" rx="4"/><rect x="104" y="70" width="28" height="22" rx="4" fill="#f59e0b"/><rect x="28" y="102" width="28" height="22" rx="4"/><rect x="66" y="102" width="28" height="22" rx="4"/><rect x="104" y="102" width="28" height="48" rx="4" fill="#10b981"/></g></g>
        <g transform="translate(602,208)"><circle cx="76" cy="72" r="54" fill="#0284c7" stroke="#bae6fd" stroke-width="4"/><text x="76" y="84" text-anchor="middle" font-size="34" font-weight="900" fill="#fde047">+ × =</text></g>`,
      "pong-oled": `
        <g transform="translate(26,204)"><rect x="6" y="14" width="166" height="112" rx="14" fill="#020617" stroke="#38bdf8" stroke-width="4"/><rect x="20" y="34" width="10" height="42" rx="4" fill="#2dd4bf"/><rect x="148" y="62" width="10" height="42" rx="4" fill="#fb7185"/><line x1="89" y1="20" x2="89" y2="120" stroke="#475569" stroke-width="3" stroke-dasharray="6 6"/><circle cx="76" cy="64" r="9" fill="#fde047"/></g>
        <g transform="translate(602,206)"><circle cx="52" cy="72" r="36" fill="#0284c7" stroke="#bae6fd" stroke-width="3.5"/><rect x="108" y="28" width="28" height="88" rx="8" fill="#be123c" stroke="#fda4af" stroke-width="3"/><rect x="102" y="54" width="40" height="18" rx="5" fill="#fde047"/></g>`,
      "parking-garage": `
        <g transform="translate(26,222)"><path d="M 14 68 L 36 32 L 114 32 L 148 68 L 148 94 L 14 94 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="3.5"/><circle cx="44" cy="96" r="17" fill="#0f172a" stroke="#cbd5e1" stroke-width="4"/><circle cx="118" cy="96" r="17" fill="#0f172a" stroke="#cbd5e1" stroke-width="4"/></g>
        <g transform="translate(596,200)"><path d="M 32 46 A 48 48 0 0 1 32 114" fill="none" stroke="#22c55e" stroke-width="7" stroke-linecap="round"/><path d="M 56 56 A 34 34 0 0 1 56 104" fill="none" stroke="#fde047" stroke-width="7" stroke-linecap="round"/><path d="M 80 66 A 20 20 0 0 1 80 94" fill="none" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/><rect x="118" y="22" width="26" height="116" rx="6" fill="#f59e0b" stroke="#fff" stroke-width="3"/></g>`,
      "roulette-wheel": `
        <g transform="translate(32,194)"><circle cx="82" cy="82" r="64" fill="#1e1b4b" stroke="#fde047" stroke-width="5"/><circle cx="82" cy="30" r="9" fill="#ef4444"/><circle cx="126" cy="56" r="9" fill="#fde047"/><circle cx="126" cy="108" r="9" fill="#22c55e"/><circle cx="82" cy="134" r="9" fill="#38bdf8"/><circle cx="38" cy="108" r="9" fill="#a855f7"/><circle cx="38" cy="56" r="9" fill="#fb923c"/><polygon points="82,6 72,22 92,22" fill="#ffffff"/></g>
        <g transform="translate(604,210)"><polygon points="76,14 94,54 138,58 104,88 114,132 76,108 38,132 48,88 14,58 58,54" fill="#fde047" stroke="#f59e0b" stroke-width="3.5"/></g>`,
      "sun-gauge": `
        <g transform="translate(36,196)"><circle cx="80" cy="80" r="40" fill="#fde047" stroke="#f59e0b" stroke-width="4"/><g stroke="#fde047" stroke-width="6" stroke-linecap="round"><line x1="80" y1="16" x2="80" y2="28"/><line x1="80" y1="132" x2="80" y2="144"/><line x1="16" y1="80" x2="28" y2="80"/><line x1="132" y1="80" x2="144" y2="80"/></g></g>
        <g transform="translate(592,208)"><path d="M 16 112 A 68 68 0 0 1 152 112 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/><line x1="84" y1="110" x2="124" y2="58" stroke="#ef4444" stroke-width="7" stroke-linecap="round"/><circle cx="84" cy="110" r="10" fill="#fde047"/></g>`,
      "thermal-logger": `
        <g transform="translate(30,204)"><rect x="8" y="16" width="160" height="110" rx="14" fill="#020617" stroke="#38bdf8" stroke-width="3.5"/><polyline points="20,98 48,86 76,58 104,64 132,36 154,42" fill="none" stroke="#fb7185" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
        <g transform="translate(608,194)"><rect x="52" y="12" width="32" height="116" rx="16" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3.5"/><circle cx="68" cy="138" r="26" fill="#f43f5e" stroke="#bae6fd" stroke-width="3.5"/></g>`,
      "etch-sketch": `
        <g transform="translate(28,198)"><rect x="8" y="12" width="160" height="126" rx="18" fill="#e11d48" stroke="#fda4af" stroke-width="4"/><rect x="26" y="28" width="124" height="78" rx="8" fill="#e2e8f0"/><polyline points="42,88 64,46 92,84 118,44 134,74" fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linejoin="round"/><circle cx="38" cy="120" r="11" fill="#ffffff"/><circle cx="138" cy="120" r="11" fill="#ffffff"/></g>
        <g transform="translate(608,210)"><line x1="26" y1="118" x2="108" y2="36" stroke="#fde047" stroke-width="16" stroke-linecap="round"/><polygon points="18,126 38,122 22,106" fill="#0f172a"/></g>`,
      "whack-mole": `
        <g transform="translate(34,210)"><ellipse cx="84" cy="126" rx="72" ry="24" fill="#1e293b" stroke="#64748b" stroke-width="3"/><ellipse cx="84" cy="94" rx="54" ry="36" fill="#fde047" stroke="#ffffff" stroke-width="4"/></g>
        <g transform="translate(598,196)"><circle cx="80" cy="80" r="60" fill="#0f172a" stroke="#475569" stroke-width="4"/><circle cx="80" cy="24" r="14" fill="#22c55e" stroke="#ffffff" stroke-width="3"/><circle cx="132" cy="80" r="10" fill="#f43f5e"/></g>`,

      // ===== NEW COMPLEX C-13 .. C-20 (8) =====
      "beacon-radar": `
        <g transform="translate(32,202)"><rect x="18" y="84" width="124" height="38" rx="8" fill="#16a34a" stroke="#86efac" stroke-width="3"/><path d="M 40 84 A 40 40 0 0 1 120 84 Z" fill="#ffffff" stroke="#38bdf8" stroke-width="3.5"/><circle cx="80" cy="30" r="16" fill="#fde047"/></g>
        <g transform="translate(598,198)"><circle cx="80" cy="80" r="60" fill="#022c22" stroke="#34d399" stroke-width="4"/><line x1="80" y1="80" x2="126" y2="44" stroke="#fde047" stroke-width="6"/><circle cx="112" cy="54" r="10" fill="#f43f5e"/></g>`,
      "talking-temp": `
        <g transform="translate(34,196)"><rect x="44" y="14" width="34" height="114" rx="17" fill="#e0f2fe" stroke="#38bdf8" stroke-width="3.5"/><circle cx="61" cy="136" r="26" fill="#ef4444" stroke="#bae6fd" stroke-width="3.5"/></g>
        <g transform="translate(596,200)"><rect x="8" y="18" width="152" height="92" rx="22" fill="#fde047" stroke="#f59e0b" stroke-width="3.5"/><polygon points="34,110 58,110 26,136" fill="#fde047"/><text x="84" y="75" text-anchor="middle" font-size="27" font-weight="900" fill="#0f172a">42°C ♪</text></g>`,
      "ir-lap-race": `
        <g transform="translate(30,198)"><rect x="14" y="14" width="10" height="136" fill="#cbd5e1"/><g fill="#ffffff"><rect x="24" y="16" width="28" height="24"/><rect x="80" y="16" width="28" height="24"/><rect x="52" y="40" width="28" height="24"/><rect x="108" y="40" width="28" height="24"/></g><g fill="#0f172a"><rect x="52" y="16" width="28" height="24"/><rect x="108" y="16" width="28" height="24"/><rect x="24" y="40" width="28" height="24"/><rect x="80" y="40" width="28" height="24"/></g></g>
        <g transform="translate(594,216)"><rect x="8" y="26" width="156" height="54" rx="14" fill="#1e293b" stroke="#ef4444" stroke-width="3.5"/><circle cx="36" cy="53" r="12" fill="#ef4444"/><circle cx="70" cy="53" r="12" fill="#ef4444"/><circle cx="104" cy="53" r="12" fill="#ef4444"/><circle cx="138" cy="53" r="12" fill="#22c55e"/></g>`,
      "logic-analyzer": `
        <g transform="translate(26,200)"><rect x="8" y="14" width="164" height="118" rx="14" fill="#020617" stroke="#38bdf8" stroke-width="3.5"/><polyline points="20,42 52,42 52,28 92,28 92,42 156,42" fill="none" stroke="#fde047" stroke-width="4"/><polyline points="20,76 72,76 72,62 122,62 122,76 156,76" fill="none" stroke="#2dd4bf" stroke-width="4"/><polyline points="20,110 40,110 40,96 64,96 64,110 108,110 108,96 156,96" fill="none" stroke="#fb7185" stroke-width="4"/></g>
        <g transform="translate(604,210)"><rect x="16" y="20" width="128" height="96" rx="14" fill="#1e293b" stroke="#a855f7" stroke-width="3.5"/><text x="80" y="78" text-anchor="middle" font-family="Consolas,monospace" font-size="27" font-weight="900" fill="#e9d5ff">10110</text></g>`,
      "three-brain-net": `
        <g transform="translate(28,202)"><circle cx="84" cy="30" r="26" fill="#10b981" stroke="#bbf7d0" stroke-width="3.5"/><circle cx="36" cy="116" r="26" fill="#2563eb" stroke="#93c5fd" stroke-width="3.5"/><circle cx="132" cy="116" r="26" fill="#7c3aed" stroke="#ddd6fe" stroke-width="3.5"/><line x1="68" y1="52" x2="48" y2="92" stroke="#fde047" stroke-width="5"/><line x1="62" y1="116" x2="106" y2="116" stroke="#fde047" stroke-width="5"/><line x1="118" y1="92" x2="98" y2="52" stroke="#fde047" stroke-width="5"/></g>
        <g transform="translate(598,214)"><rect x="10" y="20" width="150" height="82" rx="16" fill="#0f172a" stroke="#fde047" stroke-width="3.5"/><text x="85" y="71" text-anchor="middle" font-size="26" font-weight="900" fill="#fde047">3 MCUs!</text></g>`,
      "cable-feeder": `
        <g transform="translate(32,198)"><circle cx="82" cy="82" r="58" fill="#334155" stroke="#94a3b8" stroke-width="4"/><circle cx="82" cy="82" r="36" fill="none" stroke="#38bdf8" stroke-width="12"/><circle cx="82" cy="82" r="16" fill="#0f172a"/></g>
        <g transform="translate(594,218)"><line x1="6" y1="56" x2="158" y2="56" stroke="#38bdf8" stroke-width="10" stroke-linecap="round"/><rect x="24" y="76" width="118" height="28" rx="6" fill="#111827" stroke="#fbbf24" stroke-width="3"/></g>`,
      "space-cockpit": `
        <g transform="translate(30,200)"><polygon points="84,12 126,118 84,98 42,118" fill="#e2e8f0" stroke="#38bdf8" stroke-width="3.5"/><polygon points="84,104 102,144 66,144" fill="#f97316"/></g>
        <g transform="translate(596,202)"><circle cx="80" cy="80" r="56" fill="#020617" stroke="#a855f7" stroke-width="4"/><line x1="36" y1="80" x2="124" y2="80" stroke="#2dd4bf" stroke-width="3"/><line x1="80" y1="36" x2="80" y2="124" stroke="#2dd4bf" stroke-width="3"/><circle cx="80" cy="80" r="22" fill="none" stroke="#fde047" stroke-width="3.5"/></g>`,
      "smart-greenhouse": `
        <g transform="translate(32,196)"><polygon points="84,14 152,66 152,148 16,148 16,66" fill="#064e3b" fill-opacity="0.7" stroke="#34d399" stroke-width="4"/><path d="M 84 136 L 84 86 M 84 106 Q 56 84 62 66 Q 84 72 84 106 M 84 96 Q 112 74 106 56 Q 84 62 84 96" fill="#22c55e" stroke="#4ade80" stroke-width="4" stroke-linecap="round"/></g>
        <g transform="translate(596,206)"><rect x="10" y="24" width="148" height="36" rx="12" fill="#4c1d95" stroke="#e879f9" stroke-width="3.5"/><circle cx="38" cy="42" r="9" fill="#f43f5e"/><circle cx="70" cy="42" r="9" fill="#38bdf8"/><circle cx="102" cy="42" r="9" fill="#f43f5e"/><circle cx="134" cy="42" r="9" fill="#38bdf8"/></g>`,

      // ===== EXPANSION 61..120 (60 NEW SCENES) =====
      "diode-or-gate": `
        <g transform="translate(28,206)"><line x1="12" y1="36" x2="148" y2="36" stroke="#cbd5e1" stroke-width="5"/><rect x="52" y="20" width="60" height="32" rx="6" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/><rect x="96" y="20" width="10" height="32" fill="#e2e8f0"/><line x1="12" y1="96" x2="148" y2="96" stroke="#cbd5e1" stroke-width="5"/><rect x="52" y="80" width="60" height="32" rx="6" fill="#0f172a" stroke="#94a3b8" stroke-width="2.5"/><rect x="96" y="80" width="10" height="32" fill="#e2e8f0"/></g>
        <g transform="translate(596,204)"><rect x="10" y="18" width="146" height="96" rx="20" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/><text x="83" y="76" text-anchor="middle" font-size="30" font-weight="900" fill="#fde047">A OR B</text></g>`,
      "diode-and-gate": `
        <g transform="translate(28,214)"><circle cx="48" cy="64" r="34" fill="#ef4444" stroke="#fecdd3" stroke-width="4"/><circle cx="126" cy="64" r="34" fill="#ef4444" stroke="#fecdd3" stroke-width="4"/><text x="87" y="22" text-anchor="middle" font-size="26" font-weight="900" fill="#fde047">A + B</text></g>
        <g transform="translate(604,194)"><polygon points="74,10 108,94 74,80 40,94" fill="#f8fafc" stroke="#38bdf8" stroke-width="3.5"/><polygon points="74,86 94,136 54,136" fill="#f97316"/></g>`,
      "skin-touch-pad": `
        <g transform="translate(34,200)"><circle cx="80" cy="80" r="56" fill="#1e293b" stroke="#fbbf24" stroke-width="4.5"/><circle cx="80" cy="80" r="34" fill="none" stroke="#fbbf24" stroke-width="4" stroke-dasharray="10 6"/><circle cx="80" cy="80" r="14" fill="#fde047"/></g>
        <g transform="translate(602,204)"><path d="M 52 126 L 52 46 Q 52 24 72 24 Q 92 24 92 46 L 92 126 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="3.5"/><circle cx="72" cy="18" r="16" fill="none" stroke="#38bdf8" stroke-width="4"/></g>`,
      "halo-hourglass": `
        <g transform="translate(38,188)"><rect x="24" y="12" width="108" height="12" rx="6" fill="#d97706"/><polygon points="32,24 124,24 84,84 124,144 32,144 72,84" fill="#0ea5e9" fill-opacity="0.3" stroke="#bae6fd" stroke-width="3.5"/><polygon points="48,138 108,138 78,96" fill="#fde047"/><rect x="24" y="144" width="108" height="12" rx="6" fill="#d97706"/></g>
        <g transform="translate(598,198)"><circle cx="80" cy="80" r="56" fill="#0f172a" stroke="#fde047" stroke-width="4"/><circle cx="80" cy="34" r="8" fill="#fde047"/><circle cx="120" cy="58" r="8" fill="#fde047"/><circle cx="120" cy="102" r="8" fill="#fde047"/><circle cx="80" cy="126" r="8" fill="#334155"/></g>`,
      "guitar-tuner-440": `
        <g transform="translate(42,186)"><path d="M 52 16 L 52 84 Q 52 114 78 114 Q 104 114 104 84 L 104 16" fill="none" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round"/><line x1="78" y1="114" x2="78" y2="160" stroke="#94a3b8" stroke-width="12" stroke-linecap="round"/></g>
        <g transform="translate(596,208)"><rect x="8" y="18" width="152" height="92" rx="18" fill="#1e293b" stroke="#2dd4bf" stroke-width="3.5"/><text x="84" y="74" text-anchor="middle" font-size="28" font-weight="900" fill="#fde047">440 Hz</text></g>`,
      "bike-turn-signal": `
        <g transform="translate(28,214)"><polygon points="18,64 74,20 74,44 148,44 148,84 74,84 74,108" fill="#f59e0b" stroke="#fef08a" stroke-width="3.5"/></g>
        <g transform="translate(598,214)"><polygon points="154,64 98,20 98,44 24,44 24,84 98,84 98,108" fill="#f59e0b" stroke="#fef08a" stroke-width="3.5"/></g>`,
      "candle-flicker": `
        <g transform="translate(46,190)"><rect x="44" y="74" width="56" height="82" rx="10" fill="#fef3c7" stroke="#fbbf24" stroke-width="3"/><path d="M 72 14 Q 98 46 72 70 Q 46 46 72 14 Z" fill="#f97316"/><path d="M 72 30 Q 86 48 72 64 Q 58 48 72 30 Z" fill="#fde047"/></g>
        <g transform="translate(598,202)"><circle cx="78" cy="80" r="56" fill="#fb923c" fill-opacity="0.24" stroke="#fdba74" stroke-width="3.5"/><circle cx="78" cy="80" r="30" fill="#fde047"/></g>`,
      "tally-clicker": `
        <g transform="translate(34,196)"><circle cx="82" cy="86" r="58" fill="#0284c7" stroke="#bae6fd" stroke-width="4"/><rect x="44" y="64" width="76" height="40" rx="8" fill="#f8fafc"/><text x="82" y="93" text-anchor="middle" font-family="Consolas,monospace" font-size="27" font-weight="900" fill="#0f172a">0128</text><rect x="68" y="12" width="28" height="20" rx="6" fill="#fde047"/></g>
        <g transform="translate(604,212)"><circle cx="72" cy="68" r="50" fill="#10b981" stroke="#bbf7d0" stroke-width="3.5"/><text x="72" y="79" text-anchor="middle" font-size="34" font-weight="900" fill="#ffffff">+1</text></g>`,
      "battery-fuel-gauge": `
        <g transform="translate(36,204)"><rect x="20" y="24" width="124" height="84" rx="14" fill="#1e293b" stroke="#34d399" stroke-width="4"/><rect x="144" y="48" width="14" height="36" rx="4" fill="#34d399"/><rect x="34" y="38" width="28" height="56" rx="5" fill="#22c55e"/><rect x="68" y="38" width="28" height="56" rx="5" fill="#22c55e"/><rect x="102" y="38" width="28" height="56" rx="5" fill="#fde047"/></g>
        <g transform="translate(602,208)"><rect x="14" y="16" width="136" height="88" rx="16" fill="#0f172a" stroke="#fde047" stroke-width="3.5"/><text x="82" y="70" text-anchor="middle" font-size="28" font-weight="900" fill="#fde047">1.58 V</text></g>`,
      "police-siren-fader": `
        <g transform="translate(32,204)"><path d="M 30 112 L 44 46 Q 82 22 120 46 L 134 112 Z" fill="#ef4444" stroke="#fecdd3" stroke-width="3.5"/><rect x="18" y="112" width="128" height="22" rx="8" fill="#334155"/></g>
        <g transform="translate(598,204)"><path d="M 30 112 L 44 46 Q 82 22 120 46 L 134 112 Z" fill="#2563eb" stroke="#bfdbfe" stroke-width="3.5"/><rect x="18" y="112" width="128" height="22" rx="8" fill="#334155"/></g>`,
      "magic-8-ball": `
        <g transform="translate(34,194)"><circle cx="82" cy="82" r="64" fill="#020617" stroke="#64748b" stroke-width="4"/><circle cx="82" cy="82" r="32" fill="#f8fafc"/><text x="82" y="93" text-anchor="middle" font-size="34" font-weight="900" fill="#0f172a">8</text></g>
        <g transform="translate(596,204)"><polygon points="82,16 148,128 16,128" fill="#1d4ed8" stroke="#7dd3fc" stroke-width="3.5"/><text x="82" y="110" text-anchor="middle" font-size="26" font-weight="900" fill="#fde047">YES!</text></g>`,
      "knob-contrast-oled": `
        <g transform="translate(34,200)"><circle cx="80" cy="80" r="54" fill="#0f172a" stroke="#fde047" stroke-width="4"/><path d="M 80 26 A 54 54 0 0 1 80 134 Z" fill="#fde047"/></g>
        <g transform="translate(598,210)"><rect x="10" y="20" width="148" height="82" rx="14" fill="#f8fafc" stroke="#38bdf8" stroke-width="4"/><text x="84" y="71" text-anchor="middle" font-size="26" font-weight="900" fill="#0f172a">INVERT!</text></g>`,
      "door-ajar-reminder": `
        <g transform="translate(36,188)"><rect x="22" y="10" width="112" height="152" rx="14" fill="#e0f2fe" stroke="#38bdf8" stroke-width="4"/><line x1="22" y1="74" x2="134" y2="74" stroke="#38bdf8" stroke-width="3.5"/><rect x="112" y="34" width="8" height="26" rx="4" fill="#0284c7"/><rect x="112" y="92" width="8" height="36" rx="4" fill="#0284c7"/></g>
        <g transform="translate(602,206)"><circle cx="76" cy="76" r="52" fill="#f59e0b" stroke="#fef08a" stroke-width="4"/><text x="76" y="88" text-anchor="middle" font-size="28" font-weight="900" fill="#0f172a">10s!</text></g>`,
      "servo-wiper": `
        <g transform="translate(26,206)"><path d="M 16 118 A 74 74 0 0 1 164 118 Z" fill="#bae6fd" fill-opacity="0.35" stroke="#38bdf8" stroke-width="4"/><line x1="90" y1="118" x2="132" y2="54" stroke="#0f172a" stroke-width="8" stroke-linecap="round"/><circle cx="90" cy="118" r="10" fill="#fde047"/></g>
        <g transform="translate(606,202)"><circle cx="44" cy="48" r="10" fill="#38bdf8"/><circle cx="96" cy="36" r="10" fill="#38bdf8"/><circle cx="68" cy="92" r="10" fill="#38bdf8"/><circle cx="116" cy="86" r="10" fill="#38bdf8"/></g>`,
      "binary-led-clock": `
        <g transform="translate(26,220)"><rect x="6" y="20" width="166" height="58" rx="12" fill="#020617" stroke="#38bdf8" stroke-width="3.5"/><text x="89" y="59" text-anchor="middle" font-family="Consolas,monospace" font-size="26" font-weight="900" fill="#34d399">10101100</text></g>
        <g transform="translate(602,210)"><rect x="12" y="18" width="140" height="78" rx="16" fill="#1e293b" stroke="#fde047" stroke-width="3.5"/><text x="82" y="68" text-anchor="middle" font-size="30" font-weight="900" fill="#fde047">= 172</text></g>`,
      "arcade-coin-box": `
        <g transform="translate(32,194)"><rect x="16" y="12" width="132" height="148" rx="16" fill="#7c3aed" stroke="#fde047" stroke-width="4"/><rect x="34" y="32" width="96" height="54" rx="8" fill="#0f172a"/><text x="82" y="68" text-anchor="middle" font-size="26" font-weight="900" fill="#2dd4bf">1UP!</text><circle cx="64" cy="116" r="14" fill="#ef4444"/><circle cx="104" cy="116" r="14" fill="#fde047"/></g>
        <g transform="translate(604,208)"><circle cx="74" cy="74" r="50" fill="#fde047" stroke="#f59e0b" stroke-width="4"/><rect x="68" y="48" width="12" height="52" rx="4" fill="#92400e"/></g>`,
      "high-low-guess": `
        <g transform="translate(34,200)"><rect x="14" y="14" width="132" height="128" rx="22" fill="#1e293b" stroke="#a855f7" stroke-width="4"/><text x="80" y="96" text-anchor="middle" font-size="48" font-weight="900" fill="#fde047">?</text></g>
        <g transform="translate(604,198)"><polygon points="74,14 118,64 30,64" fill="#22c55e"/><polygon points="74,142 118,92 30,92" fill="#fb7185"/></g>`,
      "desk-fan-cooler": `
        <g transform="translate(34,194)"><circle cx="82" cy="82" r="62" fill="none" stroke="#bae6fd" stroke-width="4"/><ellipse cx="82" cy="42" rx="18" ry="32" fill="#38bdf8"/><ellipse cx="116" cy="102" rx="32" ry="18" fill="#38bdf8" transform="rotate(30 116 102)"/><ellipse cx="48" cy="102" rx="32" ry="18" fill="#38bdf8" transform="rotate(-30 48 102)"/><circle cx="82" cy="82" r="14" fill="#fde047"/></g>
        <g transform="translate(602,216)"><path d="M 12 34 Q 56 14 96 34 T 156 34" fill="none" stroke="#7dd3fc" stroke-width="6" stroke-linecap="round"/><path d="M 12 68 Q 56 48 96 68 T 156 68" fill="none" stroke="#bae6fd" stroke-width="6" stroke-linecap="round"/></g>`,
      "ir-touchless-switch": `
        <g transform="translate(34,204)"><path d="M 38 118 L 38 48 Q 38 30 52 30 Q 66 30 66 48 L 66 34 Q 66 20 80 20 Q 94 20 94 34 L 94 48 Q 94 34 108 34 Q 122 34 122 48 L 122 118 Z" fill="#fed7aa" stroke="#ea580c" stroke-width="3.5"/></g>
        <g transform="translate(602,196)"><circle cx="76" cy="72" r="46" fill="#fde047" stroke="#fef08a" stroke-width="4"/><rect x="58" y="118" width="36" height="22" rx="6" fill="#94a3b8"/></g>`,
      "ohm-meter-oled": `
        <g transform="translate(28,220)"><line x1="8" y1="48" x2="168" y2="48" stroke="#cbd5e1" stroke-width="6"/><rect x="42" y="28" width="92" height="40" rx="14" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/><rect x="60" y="28" width="10" height="40" fill="#dc2626"/><rect x="82" y="28" width="10" height="40" fill="#dc2626"/><rect x="104" y="28" width="10" height="40" fill="#78350f"/></g>
        <g transform="translate(598,208)"><rect x="10" y="16" width="148" height="88" rx="18" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/><text x="84" y="70" text-anchor="middle" font-size="28" font-weight="900" fill="#fde047">2.2 kΩ</text></g>`,
      "oled-snake": `
        <g transform="translate(28,202)"><rect x="8" y="14" width="160" height="114" rx="14" fill="#020617" stroke="#22c55e" stroke-width="4"/><polyline points="30,96 30,56 76,56 76,34 116,34" fill="none" stroke="#4ade80" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="138" cy="34" r="9" fill="#ef4444"/></g>
        <g transform="translate(606,212)"><rect x="14" y="84" width="124" height="36" rx="10" fill="#1e293b"/><rect x="66" y="46" width="20" height="40" fill="#94a3b8"/><ellipse cx="76" cy="40" rx="42" ry="20" fill="#22c55e" stroke="#bbf7d0" stroke-width="3"/></g>`,
      "oled-breakout": `
        <g transform="translate(28,200)"><rect x="8" y="14" width="160" height="116" rx="14" fill="#020617" stroke="#38bdf8" stroke-width="4"/><g fill="#f43f5e"><rect x="22" y="28" width="34" height="12" rx="3"/><rect x="62" y="28" width="34" height="12" rx="3" fill="#fde047"/><rect x="102" y="28" width="34" height="12" rx="3" fill="#2dd4bf"/></g><circle cx="84" cy="74" r="8" fill="#ffffff"/><rect x="56" y="108" width="56" height="10" rx="5" fill="#38bdf8"/></g>
        <g transform="translate(598,224)"><rect x="10" y="20" width="148" height="48" rx="12" fill="#be123c" stroke="#fda4af" stroke-width="3"/><rect x="78" y="6" width="26" height="76" rx="7" fill="#ffffff" stroke="#fde047" stroke-width="3"/></g>`,
      "flappy-arcade": `
        <g transform="translate(28,200)"><rect x="8" y="14" width="160" height="116" rx="14" fill="#082f49" stroke="#38bdf8" stroke-width="4"/><rect x="106" y="14" width="26" height="38" fill="#22c55e"/><rect x="106" y="88" width="26" height="42" fill="#22c55e"/><circle cx="56" cy="68" r="16" fill="#fde047"/><polygon points="72,68 84,63 84,73" fill="#f97316"/></g>
        <g transform="translate(604,214)"><ellipse cx="74" cy="108" rx="64" ry="20" fill="#1e293b"/><ellipse cx="74" cy="80" rx="48" ry="30" fill="#f43f5e" stroke="#ffe4e6" stroke-width="3.5"/></g>`,
      "dino-runner": `
        <g transform="translate(28,202)"><rect x="8" y="14" width="160" height="112" rx="14" fill="#f8fafc" stroke="#64748b" stroke-width="4"/><rect x="34" y="54" width="28" height="44" rx="6" fill="#0f172a"/><rect x="46" y="42" width="24" height="20" rx="4" fill="#0f172a"/><rect x="116" y="66" width="16" height="34" rx="4" fill="#16a34a"/><line x1="16" y1="100" x2="156" y2="100" stroke="#475569" stroke-width="4"/></g>
        <g transform="translate(604,210)"><circle cx="74" cy="70" r="48" fill="#22c55e" stroke="#bbf7d0" stroke-width="4"/><text x="74" y="80" text-anchor="middle" font-size="27" font-weight="900" fill="#ffffff">JUMP!</text></g>`,
      "morse-decoder": `
        <g transform="translate(30,212)"><rect x="8" y="18" width="156" height="86" rx="16" fill="#0f172a" stroke="#fde047" stroke-width="3.5"/><text x="86" y="72" text-anchor="middle" font-family="Consolas,monospace" font-size="28" font-weight="900" fill="#fde047">· — → A</text></g>
        <g transform="translate(604,208)"><rect x="12" y="18" width="138" height="86" rx="16" fill="#0284c7" stroke="#bae6fd" stroke-width="3.5"/><text x="81" y="72" text-anchor="middle" font-size="30" font-weight="900" fill="#ffffff">HELLO</text></g>`,
      "servo-winch-crane": `
        <g transform="translate(32,186)"><rect x="24" y="16" width="18" height="148" fill="#f59e0b"/><line x1="24" y1="24" x2="138" y2="24" stroke="#fbbf24" stroke-width="14" stroke-linecap="round"/><line x1="124" y1="24" x2="124" y2="102" stroke="#e2e8f0" stroke-width="4"/><rect x="102" y="102" width="44" height="38" rx="6" fill="#38bdf8" stroke="#fff" stroke-width="2.5"/></g>
        <g transform="translate(604,208)"><circle cx="74" cy="74" r="50" fill="#2563eb" stroke="#93c5fd" stroke-width="4"/><circle cx="74" cy="74" r="22" fill="#fde047"/></g>`,
      "sunrise-alarm": `
        <g transform="translate(28,206)"><path d="M 22 106 A 62 62 0 0 1 146 106 Z" fill="#fde047" stroke="#fb923c" stroke-width="5"/><line x1="8" y1="108" x2="160" y2="108" stroke="#f43f5e" stroke-width="6" stroke-linecap="round"/></g>
        <g transform="translate(602,204)"><circle cx="76" cy="78" r="54" fill="#1e293b" stroke="#fde047" stroke-width="4"/><text x="76" y="88" text-anchor="middle" font-size="27" font-weight="900" fill="#fde047">06:30</text></g>`,
      "tap-bpm-finder": `
        <g transform="translate(32,210)"><ellipse cx="82" cy="112" rx="68" ry="22" fill="#1e293b"/><ellipse cx="82" cy="82" rx="52" ry="32" fill="#38bdf8" stroke="#e0f2fe" stroke-width="4"/><text x="82" y="91" text-anchor="middle" font-size="26" font-weight="900" fill="#0f172a">TAP!</text></g>
        <g transform="translate(600,206)"><rect x="10" y="18" width="146" height="88" rx="18" fill="#0f172a" stroke="#a855f7" stroke-width="4"/><text x="83" y="72" text-anchor="middle" font-size="27" font-weight="900" fill="#fde047">128 BPM</text></g>`,
      "sonar-bat-goggles": `
        <g transform="translate(28,208)"><path d="M 84 48 Q 116 16 154 38 Q 128 68 144 96 Q 106 82 84 102 Q 62 82 24 96 Q 40 68 14 38 Q 52 16 84 48 Z" fill="#6366f1" stroke="#c7d2fe" stroke-width="3.5"/></g>
        <g transform="translate(598,204)"><path d="M 24 44 A 52 52 0 0 1 24 116" fill="none" stroke="#fde047" stroke-width="6"/><path d="M 52 54 A 36 36 0 0 1 52 106" fill="none" stroke="#2dd4bf" stroke-width="6"/><rect x="108" y="24" width="28" height="112" rx="6" fill="#cbd5e1"/></g>`,
      "keypad-music-tracker": `
        <g transform="translate(32,196)"><rect x="14" y="12" width="132" height="136" rx="16" fill="#1e293b" stroke="#ec4899" stroke-width="3.5"/><g fill="#38bdf8"><rect x="30" y="28" width="26" height="24" rx="4"/><rect x="67" y="28" width="26" height="24" rx="4" fill="#fde047"/><rect x="104" y="28" width="26" height="24" rx="4"/><rect x="30" y="64" width="26" height="24" rx="4" fill="#ec4899"/><rect x="67" y="64" width="26" height="24" rx="4"/><rect x="104" y="64" width="26" height="24" rx="4" fill="#22c55e"/></g><circle cx="80" cy="120" r="14" fill="#ef4444"/></g>
        <g transform="translate(604,204)"><text x="46" y="66" font-size="44" font-weight="900" fill="#fde047">♪</text><text x="98" y="102" font-size="44" font-weight="900" fill="#2dd4bf">♫</text></g>`,
      "color-code-quiz": `
        <g transform="translate(26,216)"><rect x="10" y="26" width="156" height="46" rx="14" fill="#fde68a" stroke="#d97706" stroke-width="3.5"/><rect x="36" y="26" width="16" height="46" fill="#78350f"/><rect x="68" y="26" width="16" height="46" fill="#0f172a"/><rect x="100" y="26" width="16" height="46" fill="#ef4444"/><rect x="132" y="26" width="10" height="46" fill="#eab308"/></g>
        <g transform="translate(602,208)"><rect x="12" y="18" width="142" height="84" rx="18" fill="#10b981" stroke="#bbf7d0" stroke-width="3.5"/><text x="83" y="70" text-anchor="middle" font-size="27" font-weight="900" fill="#ffffff">1000 Ω?</text></g>`,
      "tilt-maze-ball": `
        <g transform="translate(28,198)"><rect x="10" y="12" width="156" height="122" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="4"/><line x1="54" y1="12" x2="54" y2="92" stroke="#38bdf8" stroke-width="6"/><line x1="112" y1="52" x2="112" y2="134" stroke="#38bdf8" stroke-width="6"/><circle cx="32" cy="40" r="10" fill="#fde047"/><circle cx="140" cy="108" r="11" fill="none" stroke="#22c55e" stroke-width="4"/></g>
        <g transform="translate(606,208)"><circle cx="72" cy="72" r="50" fill="#1e293b" stroke="#22c55e" stroke-width="4"/><text x="72" y="82" text-anchor="middle" font-size="27" font-weight="900" fill="#fde047">GOAL!</text></g>`,
      "smart-coaster": `
        <g transform="translate(36,192)"><ellipse cx="80" cy="136" rx="68" ry="20" fill="#0284c7" stroke="#7dd3fc" stroke-width="4"/><path d="M 42 42 L 50 128 Q 80 140 110 128 L 118 42 Z" fill="#bae6fd" fill-opacity="0.65" stroke="#ffffff" stroke-width="3.5"/></g>
        <g transform="translate(604,206)"><path d="M 74 18 Q 116 74 74 118 Q 32 74 74 18 Z" fill="#38bdf8" stroke="#bae6fd" stroke-width="3.5"/></g>`,
      "candela-photometer": `
        <g transform="translate(26,214)"><rect x="10" y="38" width="84" height="36" rx="8" fill="#334155" stroke="#94a3b8" stroke-width="3"/><polygon points="94,32 114,22 114,90 94,80" fill="#fde047"/><polygon points="114,22 170,4 170,108 114,90" fill="#fef08a" fill-opacity="0.35"/></g>
        <g transform="translate(602,206)"><rect x="12" y="16" width="142" height="90" rx="18" fill="#0f172a" stroke="#fde047" stroke-width="4"/><text x="83" y="71" text-anchor="middle" font-size="28" font-weight="900" fill="#fde047">99% LUX</text></g>`,
      "servo-catapult": `
        <g transform="translate(28,202)"><rect x="16" y="108" width="136" height="22" rx="6" fill="#78350f"/><line x1="42" y1="108" x2="128" y2="38" stroke="#f59e0b" stroke-width="10" stroke-linecap="round"/><circle cx="132" cy="24" r="16" fill="#f8fafc" stroke="#38bdf8" stroke-width="3"/></g>
        <g transform="translate(602,206)"><circle cx="76" cy="76" r="52" fill="#e11d48" stroke="#fecdd3" stroke-width="4"/><text x="76" y="87" text-anchor="middle" font-size="27" font-weight="900" fill="#ffffff">3..2..1</text></g>`,
      "dual-zone-therm": `
        <g transform="translate(30,204)"><rect x="12" y="24" width="64" height="84" rx="12" fill="#10b981" stroke="#bbf7d0" stroke-width="3.5"/><rect x="92" y="24" width="64" height="84" rx="12" fill="#0284c7" stroke="#bae6fd" stroke-width="3.5"/><text x="44" y="76" text-anchor="middle" font-size="25" font-weight="900" fill="#fff">T1</text><text x="124" y="76" text-anchor="middle" font-size="25" font-weight="900" fill="#fff">T2</text></g>
        <g transform="translate(602,208)"><rect x="12" y="18" width="142" height="84" rx="16" fill="#1e293b" stroke="#fbbf24" stroke-width="3.5"/><text x="83" y="70" text-anchor="middle" font-size="28" font-weight="900" fill="#fde047">ΔT 18°C</text></g>`,
      "pir-people-logger": `
        <g transform="translate(36,198)"><circle cx="80" cy="36" r="20" fill="#38bdf8"/><path d="M 46 126 L 54 68 L 106 68 L 114 126 Z" fill="#0284c7"/></g>
        <g transform="translate(598,198)"><rect x="12" y="16" width="146" height="108" rx="14" fill="#020617" stroke="#34d399" stroke-width="3.5"/><rect x="28" y="78" width="20" height="34" fill="#22c55e"/><rect x="58" y="52" width="20" height="60" fill="#fde047"/><rect x="88" y="34" width="20" height="78" fill="#fb7185"/><rect x="118" y="64" width="20" height="48" fill="#38bdf8"/></g>`,
      "joystick-lock-combo": `
        <g transform="translate(28,212)"><rect x="8" y="18" width="160" height="82" rx="16" fill="#1e1b4b" stroke="#a855f7" stroke-width="3.5"/><text x="88" y="70" text-anchor="middle" font-size="28" font-weight="900" fill="#fde047">↑ ↑ ↓ ↓</text></g>
        <g transform="translate(608,200)"><rect x="20" y="64" width="104" height="80" rx="16" fill="#10b981" stroke="#bbf7d0" stroke-width="3.5"/><path d="M 44 64 L 44 34 A 28 28 0 0 1 100 34" fill="none" stroke="#e2e8f0" stroke-width="11" stroke-linecap="round"/></g>`,
      "audio-vu-spectrum": `
        <g transform="translate(30,194)"><rect x="18" y="88" width="22" height="54" rx="5" fill="#22c55e"/><rect x="48" y="58" width="22" height="84" rx="5" fill="#fde047"/><rect x="78" y="24" width="22" height="118" rx="5" fill="#f43f5e"/><rect x="108" y="46" width="22" height="96" rx="5" fill="#a855f7"/><rect x="138" y="74" width="22" height="68" rx="5" fill="#38bdf8"/></g>
        <g transform="translate(602,202)"><circle cx="76" cy="76" r="54" fill="#1e293b" stroke="#ec4899" stroke-width="4"/><circle cx="76" cy="76" r="24" fill="#fde047"/></g>`,
      "stopwatch-gate-pair": `
        <g transform="translate(32,210)"><ellipse cx="78" cy="96" rx="64" ry="20" fill="#1e293b"/><ellipse cx="78" cy="68" rx="48" ry="28" fill="#22c55e" stroke="#bbf7d0" stroke-width="3.5"/><text x="78" y="77" text-anchor="middle" font-size="25" font-weight="900" fill="#052e16">START</text></g>
        <g transform="translate(596,198)"><rect x="16" y="18" width="18" height="118" fill="#cbd5e1"/><rect x="132" y="18" width="18" height="118" fill="#cbd5e1"/><line x1="34" y1="88" x2="132" y2="88" stroke="#f43f5e" stroke-width="6" stroke-dasharray="8 6"/></g>`,
      "photovore-rover": `
        <g transform="translate(30,204)"><circle cx="54" cy="48" r="28" fill="#fde047" stroke="#f59e0b" stroke-width="4"/><polygon points="84,54 156,74 156,114 84,74" fill="#fef08a" fill-opacity="0.35"/></g>
        <g transform="translate(598,210)"><rect x="24" y="34" width="118" height="74" rx="18" fill="#f59e0b" stroke="#fef08a" stroke-width="3.5"/><ellipse cx="22" cy="71" rx="12" ry="34" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/><ellipse cx="144" cy="71" rx="12" ry="34" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/></g>`,
      "line-follower-bot": `
        <g transform="translate(28,210)"><path d="M 12 114 Q 64 24 114 78 T 166 28" fill="none" stroke="#0f172a" stroke-width="18" stroke-linecap="round"/><path d="M 12 114 Q 64 24 114 78 T 166 28" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="10 8"/></g>
        <g transform="translate(598,210)"><rect x="24" y="32" width="118" height="76" rx="18" fill="#0284c7" stroke="#bae6fd" stroke-width="3.5"/><circle cx="83" cy="32" r="12" fill="#f43f5e"/></g>`,
      "ultrasonic-air-harp": `
        <g transform="translate(34,192)"><path d="M 28 140 L 28 24 Q 94 16 138 56 L 138 140 Z" fill="none" stroke="#fbbf24" stroke-width="8" stroke-linejoin="round"/><g stroke="#38bdf8" stroke-width="3.5"><line x1="52" y1="26" x2="52" y2="136"/><line x1="74" y1="30" x2="74" y2="136"/><line x1="96" y1="38" x2="96" y2="136"/><line x1="118" y1="48" x2="118" y2="136"/></g></g>
        <g transform="translate(604,204)"><text x="44" y="68" font-size="42" font-weight="900" fill="#fde047">♪</text><text x="96" y="106" font-size="42" font-weight="900" fill="#fb7185">♫</text></g>`,
      "two-factor-vault": `
        <g transform="translate(30,196)"><rect x="12" y="12" width="140" height="140" rx="22" fill="#1e293b" stroke="#fde047" stroke-width="4"/><text x="82" y="68" text-anchor="middle" font-size="26" font-weight="900" fill="#38bdf8">1: PIN</text><text x="82" y="114" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047">2: KNOCK</text></g>
        <g transform="translate(606,202)"><path d="M 72 14 L 132 38 L 132 86 Q 132 130 72 148 Q 12 130 12 86 L 12 38 Z" fill="#7c3aed" stroke="#fde047" stroke-width="4"/><text x="72" y="92" text-anchor="middle" font-size="28" font-weight="900" fill="#ffffff">2FA</text></g>`,
      "mp3-queue-caller": `
        <g transform="translate(28,202)"><rect x="10" y="16" width="156" height="104" rx="16" fill="#0f172a" stroke="#22c55e" stroke-width="4"/><text x="88" y="56" text-anchor="middle" font-size="25" font-weight="900" fill="#86efac">QUEUE</text><text x="88" y="98" text-anchor="middle" font-family="Consolas,monospace" font-size="34" font-weight="900" fill="#fde047">A-042</text></g>
        <g transform="translate(602,202)"><circle cx="76" cy="78" r="54" fill="#1d4ed8" stroke="#93c5fd" stroke-width="4"/><circle cx="76" cy="78" r="22" fill="#020617"/><text x="124" y="30" font-size="32" font-weight="900" fill="#fde047">♪</text></g>`,
      "r2r-dac-synth": `
        <g transform="translate(26,204)"><rect x="8" y="14" width="164" height="112" rx="14" fill="#020617" stroke="#f59e0b" stroke-width="3.5"/><polyline points="20,106 38,106 38,86 56,86 56,66 74,66 74,46 92,46 92,28 110,28 110,66 128,66 128,106 154,106" fill="none" stroke="#fde047" stroke-width="4.5"/></g>
        <g transform="translate(602,210)"><rect x="12" y="18" width="142" height="84" rx="16" fill="#1e293b" stroke="#38bdf8" stroke-width="3.5"/><text x="83" y="70" text-anchor="middle" font-size="27" font-weight="900" fill="#fde047">R-2R DAC</text></g>`,
      "rf-interference-guard": `
        <g transform="translate(28,200)"><rect x="10" y="16" width="156" height="108" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="3.5"/><rect x="30" y="44" width="26" height="64" fill="#ef4444"/><rect x="75" y="84" width="26" height="24" fill="#22c55e"/><rect x="120" y="54" width="26" height="54" fill="#f59e0b"/></g>
        <g transform="translate(602,208)"><rect x="12" y="18" width="142" height="84" rx="18" fill="#10b981" stroke="#fef08a" stroke-width="4"/><text x="83" y="70" text-anchor="middle" font-size="27" font-weight="900" fill="#ffffff">CH 06 ✓</text></g>`,
      "pid-distance-keeper": `
        <g transform="translate(28,212)"><rect x="20" y="30" width="112" height="72" rx="16" fill="#10b981" stroke="#bbf7d0" stroke-width="3.5"/><ellipse cx="18" cy="66" rx="11" ry="30" fill="#0f172a" stroke="#fde047" stroke-width="3"/><ellipse cx="134" cy="66" rx="11" ry="30" fill="#0f172a" stroke="#fde047" stroke-width="3"/></g>
        <g transform="translate(592,216)"><line x1="6" y1="56" x2="112" y2="56" stroke="#fde047" stroke-width="6" stroke-dasharray="8 6"/><rect x="118" y="18" width="38" height="78" rx="10" fill="#fed7aa" stroke="#ea580c" stroke-width="3"/><text x="58" y="38" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047">20 cm</text></g>`,
      "oled-space-invaders": `
        <g transform="translate(28,200)"><rect x="8" y="14" width="160" height="114" rx="14" fill="#020617" stroke="#a855f7" stroke-width="4"/><rect x="34" y="30" width="22" height="16" rx="3" fill="#2dd4bf"/><rect x="76" y="30" width="22" height="16" rx="3" fill="#fb7185"/><rect x="118" y="30" width="22" height="16" rx="3" fill="#fde047"/><line x1="87" y1="62" x2="87" y2="86" stroke="#fde047" stroke-width="4"/><polygon points="87,94 104,116 70,116" fill="#38bdf8"/></g>
        <g transform="translate(604,210)"><circle cx="74" cy="72" r="50" fill="#e11d48" stroke="#fecdd3" stroke-width="4"/><text x="74" y="82" text-anchor="middle" font-size="26" font-weight="900" fill="#ffffff">FIRE!</text></g>`,
      "morse-transceiver-uart": `
        <g transform="translate(26,216)"><rect x="8" y="20" width="152" height="74" rx="12" fill="#10b981" stroke="#bbf7d0" stroke-width="3.5"/><text x="84" y="67" text-anchor="middle" font-size="26" font-weight="900" fill="#ffffff">· · ·  TX</text></g>
        <g transform="translate(596,216)"><rect x="8" y="20" width="158" height="74" rx="12" fill="#2563eb" stroke="#93c5fd" stroke-width="3.5"/><text x="87" y="67" text-anchor="middle" font-size="26" font-weight="900" fill="#fde047">RX: SOS</text></g>`,
      "smart-drawbridge": `
        <g transform="translate(26,204)"><rect x="12" y="76" width="38" height="62" fill="#475569"/><line x1="48" y1="80" x2="132" y2="24" stroke="#f59e0b" stroke-width="12" stroke-linecap="round"/><line x1="48" y1="24" x2="132" y2="24" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 4"/></g>
        <g transform="translate(598,216)"><polygon points="16,66 150,66 128,102 38,102" fill="#0284c7" stroke="#bae6fd" stroke-width="3.5"/><polygon points="82,18 82,62 122,56" fill="#fde047"/></g>`,
      "multi-track-looper": `
        <g transform="translate(32,194)"><circle cx="82" cy="82" r="64" fill="none" stroke="#ec4899" stroke-width="10" stroke-dasharray="22 10"/><circle cx="82" cy="82" r="40" fill="none" stroke="#38bdf8" stroke-width="10" stroke-dasharray="16 8"/><circle cx="82" cy="82" r="14" fill="#fde047"/></g>
        <g transform="translate(600,208)"><rect x="10" y="18" width="146" height="84" rx="16" fill="#1e1b4b" stroke="#a855f7" stroke-width="3.5"/><text x="83" y="70" text-anchor="middle" font-size="27" font-weight="900" fill="#fde047">2 TRACKS</text></g>`,
      "thermal-runaway-breaker": `
        <g transform="translate(34,194)"><rect x="20" y="12" width="118" height="146" rx="16" fill="#334155" stroke="#ef4444" stroke-width="4"/><rect x="56" y="48" width="46" height="72" rx="8" fill="#0f172a"/><rect x="62" y="84" width="34" height="30" rx="5" fill="#ef4444"/></g>
        <g transform="translate(602,204)"><polygon points="76,12 146,132 6,132" fill="#ef4444" stroke="#fde047" stroke-width="4"/><text x="76" y="116" text-anchor="middle" font-size="28" font-weight="900" fill="#ffffff">TRIP!</text></g>`,
      "solar-dual-axis-sim": `
        <g transform="translate(28,200)"><g transform="rotate(-18 86 72)"><rect x="20" y="34" width="132" height="68" rx="8" fill="#1d4ed8" stroke="#7dd3fc" stroke-width="3.5"/><line x1="64" y1="34" x2="64" y2="102" stroke="#93c5fd" stroke-width="2"/><line x1="108" y1="34" x2="108" y2="102" stroke="#93c5fd" stroke-width="2"/><line x1="20" y1="68" x2="152" y2="68" stroke="#93c5fd" stroke-width="2"/></g><rect x="76" y="100" width="20" height="44" fill="#94a3b8"/></g>
        <g transform="translate(606,198)"><circle cx="74" cy="74" r="44" fill="#fde047" stroke="#f59e0b" stroke-width="4.5"/></g>`,
      "pio-neopixel-prism": `
        <g transform="translate(32,198)"><polygon points="82,16 148,132 16,132" fill="#e0f2fe" fill-opacity="0.25" stroke="#ffffff" stroke-width="4"/><line x1="126" y1="66" x2="170" y2="48" stroke="#ef4444" stroke-width="6"/><line x1="130" y1="78" x2="170" y2="78" stroke="#fde047" stroke-width="6"/><line x1="134" y1="90" x2="170" y2="108" stroke="#38bdf8" stroke-width="6"/></g>
        <g transform="translate(600,208)"><rect x="10" y="18" width="146" height="84" rx="16" fill="#064e3b" stroke="#34d399" stroke-width="4"/><text x="83" y="70" text-anchor="middle" font-size="27" font-weight="900" fill="#fde047">PIO ASM</text></g>`,
      "smart-vending-machine": `
        <g transform="translate(34,186)"><rect x="16" y="8" width="126" height="160" rx="16" fill="#e11d48" stroke="#fde047" stroke-width="4"/><rect x="30" y="24" width="72" height="86" rx="8" fill="#0f172a" stroke="#7dd3fc" stroke-width="2.5"/><rect x="40" y="40" width="20" height="24" rx="4" fill="#fde047"/><rect x="70" y="40" width="20" height="24" rx="4" fill="#34d399"/><rect x="30" y="124" width="96" height="26" rx="6" fill="#1e293b"/></g>
        <g transform="translate(604,208)"><circle cx="74" cy="74" r="50" fill="#fde047" stroke="#f59e0b" stroke-width="4"/><text x="74" y="84" text-anchor="middle" font-size="28" font-weight="900" fill="#92400e">A1 ✓</text></g>`,
      "talking-game-master": `
        <g transform="translate(34,194)"><rect x="56" y="20" width="44" height="72" rx="22" fill="#cbd5e1" stroke="#38bdf8" stroke-width="3.5"/><path d="M 40 66 A 38 38 0 0 0 116 66" fill="none" stroke="#fde047" stroke-width="6"/><line x1="78" y1="104" x2="78" y2="144" stroke="#fde047" stroke-width="7"/><line x1="50" y1="144" x2="106" y2="144" stroke="#fde047" stroke-width="7"/></g>
        <g transform="translate(598,204)"><g><circle cx="44" cy="48" r="24" fill="#ef4444"/><circle cx="112" cy="48" r="24" fill="#38bdf8"/><circle cx="44" cy="108" r="24" fill="#22c55e"/><circle cx="112" cy="108" r="24" fill="#fde047"/></g></g>`,
      "data-packet-crc-lab": `
        <g transform="translate(26,210)"><rect x="8" y="20" width="162" height="76" rx="14" fill="#0f172a" stroke="#38bdf8" stroke-width="3.5"/><text x="89" y="68" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#7dd3fc">[DATA|CRC]</text></g>
        <g transform="translate(604,206)"><circle cx="74" cy="72" r="50" fill="#10b981" stroke="#bbf7d0" stroke-width="4"/><polyline points="48,72 68,92 102,52" fill="none" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`,
      "autonomous-delivery-bot": `
        <g transform="translate(28,206)"><rect x="24" y="48" width="122" height="64" rx="16" fill="#0284c7" stroke="#bae6fd" stroke-width="3.5"/><rect x="52" y="12" width="66" height="40" rx="8" fill="#f59e0b" stroke="#fef08a" stroke-width="3"/><ellipse cx="46" cy="116" rx="18" ry="18" fill="#0f172a" stroke="#fde047" stroke-width="3"/><ellipse cx="124" cy="116" rx="18" ry="18" fill="#0f172a" stroke="#fde047" stroke-width="3"/></g>
        <g transform="translate(606,198)"><path d="M 72 16 Q 116 16 116 58 Q 116 96 72 138 Q 28 96 28 58 Q 28 16 72 16 Z" fill="#ef4444" stroke="#ffffff" stroke-width="3.5"/><circle cx="72" cy="58" r="16" fill="#fde047"/></g>`,
      "maker-master-console": `
        <g transform="translate(30,194)"><circle cx="84" cy="82" r="62" fill="#1e1b4b" stroke="#fde047" stroke-width="5"/><polygon points="84,32 98,64 132,68 106,92 114,126 84,108 54,126 62,92 36,68 70,64" fill="#fde047"/></g>
        <g transform="translate(596,206)"><rect x="8" y="18" width="154" height="88" rx="18" fill="#0f172a" stroke="#34d399" stroke-width="4"/><text x="85" y="72" text-anchor="middle" font-size="27" font-weight="900" fill="#fde047">#120 OS!</text></g>`
    };

    return scenes[theme] || scenes["arcade-lamp"];
  }

  function renderHeroCoverSVG(proj) {
    if (proj.id === "I-01" && BASE.hero_cover) {
      return BASE.hero_cover;
    }
    const pillText = proj.coverPill || proj.titleEn.slice(0, 22);
    const pillW = Math.max(250, Math.min(480, pillText.length * 16 + 52));
    const oledFace = escSvg(proj.oledPreview || "( ^ _ ^ )");
    const rawLen = (proj.oledPreview || "( ^ _ ^ )").length;
    const innerW = Math.max(176, Math.min(352, rawLen * 15 + 28));
    const outerW = innerW + 20;
    const outerX = Math.round(220 - outerW / 2);
    const innerX = Math.round(220 - innerW / 2);
    const callout = escSvg(proj.callout || "ACTION!");

    return `<svg viewBox="0 10 794 525" style="width:100%;height:auto;display:block;">
      <defs>
        <linearGradient id="mat_${proj.id}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#0c253b"/>
          <stop offset="55%" stop-color="#123a58"/>
          <stop offset="100%" stop-color="#0b2236"/>
        </linearGradient>
      </defs>
      <rect y="10" width="794" height="525" fill="url(#mat_${proj.id})"/>
      <g stroke="#38bdf8" stroke-opacity="0.14" stroke-width="1.4">
        <line x1="-80" y1="70" x2="880" y2="430"/><line x1="-80" y1="160" x2="880" y2="520"/>
        <line x1="-80" y1="250" x2="880" y2="610"/><line x1="880" y1="60" x2="-80" y2="460"/>
        <line x1="880" y1="160" x2="-80" y2="560"/><line x1="880" y1="260" x2="-80" y2="660"/>
      </g>

      <!-- Top-Left Project Name Pill (>= 25px) -->
      <rect x="24" y="26" width="${pillW}" height="46" rx="23" fill="#082f49" stroke="#38bdf8" stroke-width="2.2"/>
      <text x="${24 + pillW / 2}" y="58" text-anchor="middle" font-size="25" font-weight="900" fill="#7dd3fc">${pillText}</text>

      <!-- Action Callout Top Right -->
      <text x="676" y="164" text-anchor="middle" font-size="28" font-weight="900" fill="#fde047">${callout}</text>

      <!-- Unique Project Left & Right 3D Props -->
      ${renderCoverProps(proj.theme, oledFace, callout)}

      <!-- Center Isometric 3D Breadboard + RP2040-S + Glowing Display -->
      <g transform="translate(178, 112)">
        <rect x="${outerX}" y="48" width="${outerW}" height="68" rx="11" fill="#1d4ed8" stroke="#60a5fa" stroke-width="3"/>
        <rect x="${innerX}" y="58" width="${innerW}" height="48" rx="6" fill="#020617"/>
        <text x="220" y="91" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#38bdf8">${oledFace}</text>

        <polygon points="36,285 304,212 430,310 162,392" fill="#94a3b8"/>
        <polygon points="36,270 304,197 430,295 162,377" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
        <line x1="54" y1="274" x2="302" y2="206" stroke="#ef4444" stroke-width="3.2"/>
        <line x1="62" y1="280" x2="310" y2="212" stroke="#3b82f6" stroke-width="3.2"/>
        <line x1="148" y1="358" x2="408" y2="282" stroke="#ef4444" stroke-width="3.2"/>

        <polygon points="156,275 284,240 320,269 192,305" fill="#10b981" stroke="#34d399" stroke-width="2"/>
        <polygon points="222,262 248,255 261,266 235,273" fill="#0f172a"/>
        <path d="M 220 256 Q 214 176 220 116" fill="none" stroke="#38bdf8" stroke-width="4.5"/>
        <path d="M 164 282 Q 86 254 32 224" fill="none" stroke="#fb923c" stroke-width="4.5"/>
        <path d="M 286 252 Q 368 220 426 198" fill="none" stroke="#f472b6" stroke-width="4.5"/>
      </g>
    </svg>`;
  }

  function escSvg(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function fitAttr(raw, maxChars, targetPx) {
    return String(raw || "").length > maxChars
      ? ` textLength="${targetPx}" lengthAdjust="spacingAndGlyphs"`
      : "";
  }

  // ---------- 3. Parametric Giant Science Concept Diagram (viewBox 696 x 350, all text >= 25px) ----------
  function renderConceptSVG(proj) {
    const c = proj.concept;
    return `<svg viewBox="0 0 696 350" style="width:100%;height:auto;display:block;">
      <rect x="4" y="4" width="688" height="342" rx="24" fill="#f0f9ff" stroke="#7dd3fc" stroke-width="3"/>

      <!-- Input Box -->
      <rect x="26" y="44" width="194" height="180" rx="20" fill="#e0f2fe" stroke="#0284c7" stroke-width="3.5"/>
      <text x="123" y="96" text-anchor="middle" font-size="25" font-weight="900" fill="#0369a1">INPUT</text>
      <text x="123" y="142" text-anchor="middle" font-size="26" font-weight="900" fill="#0f172a"${fitAttr(c.inLabel, 12, 174)}>${escSvg(c.inLabel)}</text>
      <text x="123" y="182" text-anchor="middle" font-size="25" font-weight="800" fill="#0f766e"${fitAttr(c.inSub, 13, 174)}>${escSvg(c.inSub)}</text>

      <!-- Arrow 1 -->
      <line x1="226" y1="134" x2="254" y2="134" stroke="#0284c7" stroke-width="6" stroke-linecap="round"/>
      <polygon points="264,134 248,123 248,145" fill="#0284c7"/>

      <!-- Brain Logic Box -->
      <rect x="270" y="44" width="156" height="180" rx="20" fill="#ecfdf5" stroke="#10b981" stroke-width="3.5"/>
      <text x="348" y="96" text-anchor="middle" font-size="25" font-weight="900" fill="#047857">PICO</text>
      <text x="348" y="142" text-anchor="middle" font-size="25" font-weight="900" fill="#0f172a"${fitAttr(c.mcuLabel, 10, 138)}>${escSvg(c.mcuLabel)}</text>
      <text x="348" y="182" text-anchor="middle" font-size="25" font-weight="800" fill="#0f766e"${fitAttr(c.mcuSub, 11, 138)}>${escSvg(c.mcuSub)}</text>

      <!-- Arrow 2 -->
      <line x1="432" y1="134" x2="460" y2="134" stroke="#e11d48" stroke-width="6" stroke-linecap="round"/>
      <polygon points="470,134 454,123 454,145" fill="#e11d48"/>

      <!-- Output Box -->
      <rect x="476" y="44" width="194" height="180" rx="20" fill="#fff1f2" stroke="#fb7185" stroke-width="3.5"/>
      <text x="573" y="96" text-anchor="middle" font-size="25" font-weight="900" fill="#be123c">OUTPUT</text>
      <text x="573" y="142" text-anchor="middle" font-size="26" font-weight="900" fill="#0f172a"${fitAttr(c.outLabel, 12, 174)}>${escSvg(c.outLabel)}</text>
      <text x="573" y="182" text-anchor="middle" font-size="25" font-weight="800" fill="#0f766e"${fitAttr(c.outSub, 13, 174)}>${escSvg(c.outSub)}</text>

      <!-- Formula / Core Science Pill -->
      <rect x="24" y="256" width="648" height="60" rx="30" fill="#0f172a"/>
      <text x="348" y="295" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#fde047"${fitAttr(c.formula, 41, 610)}>${escSvg(c.formula)}</text>
    </svg>`;
  }

  // ---------- 4. Parametric Giant Breadboard Hookup Diagram (viewBox 696 x 490, all text >= 25px) ----------
  function renderHookupSVG(proj) {
    const mods = (proj.hookupModules || []).slice(0, 3);
    const cols = ["#0284c7", "#9333ea", "#ea580c"];
    const modW = 202;
    const startX = mods.length === 1 ? 247 : mods.length === 2 ? 120 : 26;
    const gap = mods.length === 2 ? 54 : 19;

    let modRects = "";
    let wirePaths = "";
    let pinLabels = "";

    mods.forEach((m, idx) => {
      const x = startX + idx * (modW + gap);
      const col = m.color || cols[idx % cols.length];
      modRects += `
        <rect x="${x}" y="22" width="${modW}" height="106" rx="16" fill="#1e293b" stroke="${col}" stroke-width="4"/>
        <text x="${x + modW / 2}" y="68" text-anchor="middle" font-size="25" font-weight="900" fill="#ffffff"${fitAttr(m.name, 13, 182)}>${escSvg(m.name)}</text>
        <text x="${x + modW / 2}" y="106" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047"${fitAttr(m.pin, 13, 182)}>${escSvg(m.pin)}</text>
      `;

      // Route clean non-overlapping orthogonal wire outside Pico PCB
      const mx = Math.round(x + modW / 2);
      const px = 112 + idx * 142;
      const gutterY = 152 + idx * 16;
      const sideX = idx === 0 ? 18 : idx === 1 ? 676 : 660;
      const botY = 456 + idx * 12;

      wirePaths += `<path d="M ${mx} 128 L ${mx} ${gutterY} L ${sideX} ${gutterY} L ${sideX} ${botY} L ${px} ${botY} L ${px} 434" stroke="${col}"/>`;
      pinLabels += `<text x="${px}" y="422" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047">${m.picoPin}</text>`;
    });

    return `<svg viewBox="0 0 696 490" style="width:100%;height:auto;display:block;">
      <rect x="4" y="4" width="688" height="482" rx="22" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.5"/>
      ${modRects}

      <!-- White Breadboard + Power Rails -->
      <rect x="36" y="206" width="624" height="266" rx="18" fill="#ffffff" stroke="#94a3b8" stroke-width="3"/>
      <line x1="64" y1="232" x2="634" y2="232" stroke="#ef4444" stroke-width="5"/>
      <text x="46" y="241" font-size="26" font-weight="900" fill="#ef4444">+</text>
      <line x1="64" y1="262" x2="634" y2="262" stroke="#2563eb" stroke-width="5"/>
      <text x="46" y="271" font-size="26" font-weight="900" fill="#2563eb">–</text>

      <!-- Giant Green RP2040-S USB-C Pico -->
      <rect x="64" y="302" width="466" height="132" rx="14" fill="#10b981" stroke="#064e3b" stroke-width="3.5"/>
      <rect x="38" y="340" width="36" height="56" rx="8" fill="#e2e8f0" stroke="#64748b" stroke-width="2.5"/>
      <rect x="266" y="338" width="60" height="58" rx="8" fill="#0f172a"/>
      <text x="140" y="338" font-size="25" font-weight="900" fill="#ffffff">3V3 / VSYS</text>
      <text x="384" y="338" font-size="25" font-weight="900" fill="#ffffff">GND</text>
      ${pinLabels}

      <line x1="168" y1="232" x2="168" y2="302" stroke="#ef4444" stroke-width="5"/>
      <line x1="404" y1="262" x2="404" y2="302" stroke="#0f172a" stroke-width="5"/>

      <g fill="none" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round">
        ${wirePaths}
      </g>
    </svg>`;
  }

  // ---------- 5. Parametric Two-State Output Comic (viewBox 696 x 276, all text >= 25px) ----------
  function renderTwoStateSVG(proj) {
    const s = proj.states;
    return `<svg viewBox="0 0 696 276" style="width:100%;height:auto;display:block;">
      <rect x="4" y="4" width="332" height="268" rx="22" fill="#ecfdf5" stroke="#6ee7b7" stroke-width="3"/>
      <text x="170" y="44" text-anchor="middle" font-size="25" font-weight="900" fill="#065f46"${fitAttr(s.aTop, 20, 304)}>${escSvg(s.aTop)}</text>
      <rect x="20" y="64" width="300" height="88" rx="12" fill="#020617" stroke="#10b981" stroke-width="3"/>
      <text x="170" y="118" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#34d399"${fitAttr(s.aScreen, 18, 276)}>${escSvg(s.aScreen)}</text>
      <text x="170" y="200" text-anchor="middle" font-size="25" font-weight="900" fill="#0f172a"${fitAttr(s.aEn, 21, 304)}>${escSvg(s.aEn)}</text>
      <text x="170" y="240" text-anchor="middle" font-size="25" font-weight="800" fill="#0f766e"${fitAttr(s.aTh, 23, 304)}>${escSvg(s.aTh)}</text>

      <rect x="360" y="4" width="332" height="268" rx="22" fill="#fff1f2" stroke="#fda4af" stroke-width="3"/>
      <text x="526" y="44" text-anchor="middle" font-size="25" font-weight="900" fill="#9f1239"${fitAttr(s.bTop, 20, 304)}>${escSvg(s.bTop)}</text>
      <rect x="376" y="64" width="300" height="88" rx="12" fill="#020617" stroke="#f43f5e" stroke-width="3"/>
      <text x="526" y="118" text-anchor="middle" font-family="Consolas,monospace" font-size="25" font-weight="900" fill="#fde047"${fitAttr(s.bScreen, 18, 276)}>${escSvg(s.bScreen)}</text>
      <text x="526" y="200" text-anchor="middle" font-size="25" font-weight="900" fill="#0f172a"${fitAttr(s.bEn, 21, 304)}>${escSvg(s.bEn)}</text>
      <text x="526" y="240" text-anchor="middle" font-size="25" font-weight="800" fill="#0f766e"${fitAttr(s.bTh, 23, 304)}>${escSvg(s.bTh)}</text>
    </svg>`;
  }

  window.MAKER_SVG_ENGINE = {
    PART_CATALOG,
    renderHeroCoverSVG,
    renderConceptSVG,
    renderHookupSVG,
    renderTwoStateSVG
  };
})();

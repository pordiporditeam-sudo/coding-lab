/* ==========================================================================
   Pop-Up Monster — Playful Giant-Illustrated Storybook Web App
   Preserves 100% of the cute giant vector illustrations, Bit-Bot character,
   airy white SparkFun-inspired layout, large typography, and dual-color
   EN (#0f172a) + TH (#0f766e) highlights from the approved 14-page PDF—
   while adding Web Search, Tap-to-Tick checklists, a Live Pop-Up Tester,
   Tap-a-Line Bit-Bot Code X-Ray, and 3 Understand-to-Unlock Checkpoints!
   ========================================================================== */

(function () {
  const ART = window.MAKER_ART || {};

  const CATALOG = [
    {
      id: "popup-monster",
      titleEn: "Snack-Guard Pop-Up Monster!",
      titleTh: "เจ้ามอนสเตอร์ป๊อปอัปเฝ้าคลังขนม!",
      level: "Intermediate",
      ready: true,
      parts: ["#01 Pico", "#02 Resistors", "#05 Buzzer", "#11 OLED", "#13 Sonar", "#16 4×AA", "#17 RGB Ring", "SG90 Servo"]
    },
    {
      id: "mood-dial",
      titleEn: "Rainbow Mood Dial & Light Mixer",
      titleTh: "วงล้อผสมสีรุ้งและโคมไฟปรับอารมณ์",
      level: "Basic",
      ready: false,
      parts: ["#01 Pico", "#04 Knob", "#17 RGB Ring", "#18 Buttons"]
    },
    {
      id: "oled-dice",
      titleEn: "Shake-to-Roll Digital OLED Dice",
      titleTh: "ลูกเต๋าดิจิทัลเขย่าทอยแต้มบนจอ OLED",
      level: "Basic",
      ready: false,
      parts: ["#01 Pico", "#05 Buzzer", "#08 Tilt", "#11 OLED"]
    },
    {
      id: "pin-vault",
      titleEn: "4×4 Keypad Secret Vault Alarm",
      titleTh: "ตู้เซฟรหัสลับคีย์แพด 16 ปุ่ม",
      level: "Intermediate",
      ready: false,
      parts: ["#01 Pico", "#05 Buzzer", "#11 OLED", "#12 Keypad", "#15 PIR", "SG90 Servo"]
    },
    {
      id: "temp-lab",
      titleEn: "Waterproof Drink Temperature Lab",
      titleTh: "สถานีวัดอุณหภูมิน้ำเย็น-น้ำอุ่นแบบกันน้ำ",
      level: "Intermediate",
      ready: false,
      parts: ["#01 Pico", "#02 Resistors", "#11 OLED", "#14 Temp Probe", "#17 RGB Ring"]
    },
    {
      id: "radar-turret",
      titleEn: "Joystick Radar Turret & Voice Alert",
      titleTh: "ป้อมเรดาร์บังคับจอยสติ๊กพร้อมเสียงพูดจริง",
      level: "Complex",
      ready: false,
      parts: ["#01 Pico", "#06 Joystick", "#11 OLED", "#13 Sonar", "#21 Voice", "SG90 Servo"]
    }
  ];

  const FILTER_CHIPS = [
    "#01 Pico", "#04 Knob", "#05 Buzzer", "#06 Joystick",
    "#11 OLED", "#12 Keypad", "#13 Sonar", "#14 Temp Probe",
    "#17 RGB Ring", "#18 Buttons", "#21 Voice", "SG90 Servo"
  ];

  const PARTS = [
    { id: "p1", badge: "BOX #01", cls: "", art: ART.part_pico, en: '<span class="hl-en">RP2040-S Pico</span> &amp; Board', th: "บอร์ดสมองกล USB-C และโพรโทบอร์ด 400 จุด" },
    { id: "p2", badge: "BOX #13", cls: "", art: ART.part_sonar, en: '<span class="hl-en">HC-SR04</span> Ultrasonic', th: "เซนเซอร์โซนาร์วัดระยะทางด้วยเสียง" },
    { id: "p3", badge: "BOX #11", cls: "", art: ART.part_oled, en: '<span class="hl-en">0.91" OLED</span> Display', th: "จอโอแอลอีดีแสดงสีหน้ามอนสเตอร์" },
    { id: "p4", badge: "BOX #17", cls: "", art: ART.part_ring, en: '<span class="hl-en">12-LED RGB</span> Ring', th: "วงแหวนไฟสีรุ้งแจ้งเตือน 12 ดวง" },
    { id: "p5", badge: "BOX #05", cls: "", art: ART.part_buzzer, en: '<span class="hl-en">KY-006</span> Piezo Buzzer', th: "ลำโพงเปียโซส่งเสียงไซเรนเตือน" },
    { id: "p6", badge: "BOX #02 & #16", cls: "", art: ART.part_power, en: '<span class="hl-en">1kΩ + 2kΩ</span> &amp; 4×AA Pack', th: "ตัวต้านทานแบ่งแรงดันและรางถ่าน 6V" },
    { id: "p7", badge: "MAKER GEAR", cls: "part-badge-own", art: ART.part_servo, en: '<span class="hl-en">SG90 360°</span> &amp; <span class="hl-en">1N4002</span>', th: "เซอร์โวมอเตอร์ 360° และไดโอดลดแรงดัน" },
    { id: "p8", badge: "CRAFT GEAR", cls: "part-badge-craft", art: ART.part_craft, en: '<span class="hl-en">Paperclip</span>, Card &amp; Tape', th: "คลิปหนีบกระดาษ กระดาษแข็ง และเทปใส" }
  ];

  const CHECKPOINTS = [
    {
      id: "cp1",
      tag: "Slot [1] • Pin Match",
      qEn: 'Look at Hookup (1/2) above: which pin fires HC-SR04 <span class="hl-en">Trig</span>?',
      qTh: 'ดูผังต่อสายชุดที่ 1 ด้านบน: ขาไหนสั่งยิงเสียงออกไปที่ขา <span class="hl-th">Trig</span>?',
      opts: [
        { v: "0", lbl: "Pin 0", ok: false, en: "GP0 is OLED SDA! Trace the blue Trig wire.", th: "ขา GP0 ใช้ต่อจอ OLED ค่ะ ลองไล่สายสีฟ้าจากขา Trig นะคะ" },
        { v: "2", lbl: "Pin 2", ok: true,  en: "Spot on! Trig connects to GP2!", th: "ถูกต้องเลยค่ะ! ขา Trig ต่อเข้าที่ขา GP2" },
        { v: "16", lbl: "Pin 16", ok: false, en: "GP16 controls the SG90 servo!", th: "ขา GP16 ใช้สั่งหมุนเซอร์โวค่ะ ลองดูขา Trig อีกทีนะคะ" }
      ]
    },
    {
      id: "cp2",
      tag: "Slot [2] • Echo Physics",
      qEn: 'Sound travels TO the hand and BACK. <span class="hl-en">Divide by</span> what for 1-way distance?',
      qTh: 'เสียงวิ่ง <span class="hl-th">ไปชนมือแล้วเด้งกลับ</span> (2 เที่ยว) ต้องหารด้วยเลขอะไร?',
      opts: [
        { v: "2", lbl: "/ 2", ok: true, en: "Yes! Halving the round-trip gives exact cm!", th: "แม่นมากค่ะ! หาร 2 เพื่อให้เหลือระยะทางขาเดียวถึงมือ" },
        { v: "10", lbl: "/ 10", ok: false, en: "Count the trips: Out (1) + Back (2)!", th: "นับจำนวนเที่ยวดูนะคะ: ขาไป (1) + ขากลับ (2) ค่ะ" },
        { v: "100", lbl: "/ 100", ok: false, en: "0.0343 is already in cm/µs! Just halve it.", th: "0.0343 เป็นหน่วยซม.อยู่แล้วค่ะ แค่หารครึ่งระยะไป-กลับ" }
      ]
    },
    {
      id: "cp3",
      tag: "Slot [3] • Guard Zone",
      qEn: 'Pop up ONLY when a hand sneaks <span class="hl-en">closer</span> than your guard distance:',
      qTh: 'ให้ชอมปี้ดีดตัวเฉพาะเมื่อมือเข้ามา <span class="hl-th">ใกล้กว่าระยะเฝ้ายาม</span>:',
      opts: [
        { v: "< 25", lbl: "< 25 cm", ok: true, en: "Awesome! Closer than 25 cm → POP UP!", th: "เยี่ยมเลยค่ะ! น้อยกว่า 25 ซม. → ดีดตัวร้องเตือนทันที!" },
        { v: "< 15", lbl: "< 15 cm", ok: true, en: "Cool! Sneaky 15 cm close-range trap!", th: "เท่มากค่ะ! ตั้งกับดักระยะประชิด 15 ซม.!" },
        { v: "> 25", lbl: "> 25 cm", ok: false, en: "'> 25' means FARTHER than 25 cm—he'd scream when nobody is there!", th: "'> 25' แปลว่าไกลกว่า 25 ซม. ชอมปี้จะร้องตอนไม่มีคนอยู่นะคะ!" }
      ]
    }
  ];

  const state = {
    drawerOpen: false,
    q: "",
    lvl: "All",
    partChip: null,
    partsDone: {},
    wiresDone: {},
    simCm: 55,
    simBeep: false,
    activeLine: 2,
    ans: { cp1: null, cp2: null, cp3: null },
    hints: {}
  };

  let audioCtx = null;
  function beep980() {
    if (!state.simBeep) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "square";
      o.frequency.value = 980;
      g.gain.value = 0.05;
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + 0.12);
    } catch (_) {}
  }

  function getCodeRows() {
    const s1 = state.ans.cp1 ? `<span class="slot-ok">${state.ans.cp1}</span>` : `<span class="slot-q">[1: ? ]</span>`;
    const s2 = state.ans.cp2 ? `<span class="slot-ok">${state.ans.cp2}</span>` : `<span class="slot-q">[2: ? ]</span>`;
    const s3 = state.ans.cp3 ? `<span class="slot-ok">${state.ans.cp3.replace("<", "&lt;")}</span>` : `<span class="slot-q">[3: ? ]</span>`;

    return [
      { code: `<span class="kw">from</span> machine <span class="kw">import</span> Pin, PWM, I2C, time_pulse_us`, en: "Loads Pico's hardware tools: digital Pins, PWM pulses, I2C screen bus, and microsecond timer.", th: "ดึงเครื่องมือสั่งงานบอร์ด ทั้งขาสัญญาณ Pin, คลื่น PWM, จอ I2C และตัวจับเวลาไมโครวินาที" },
      { code: `<span class="kw">import</span> neopixel, ssd1306, time`, en: "Imports drivers for the 12-LED RGB Ring (neopixel), OLED screen (ssd1306), and delays.", th: "นำเข้าชุดคำสั่งควบคุมวงแหวนไฟ 12 ดวง (neopixel), จอ OLED (ssd1306) และคำสั่งหน่วงเวลา" },
      { code: `trig = Pin(${s1}, Pin.OUT); echo = Pin(<span class="nm">3</span>, Pin.IN)`, en: "GP2 fires the 40 kHz ultrasonic ping out; GP3 listens for the 3.3V echo coming back!", th: "ตั้งขา GP2 เป็นขาออกสั่งยิงคลื่นเสียง และ GP3 เป็นขาเข้ารอรับเสียงสะท้อนที่ลดแรงดันแล้ว", cp: "cp1" },
      { code: `buz = PWM(Pin(<span class="nm">15</span>))`, en: "Connects the KY-006 piezo buzzer on GP15 to PWM so we can play a 980 Hz alarm tone.", th: "เปิดโหมด PWM ที่ขา GP15 เพื่อสั่งสั่นลำโพงเปียโซสร้างเสียงไซเรนเตือนภัย" },
      { code: `srv = PWM(Pin(<span class="nm">16</span>)); srv.freq(<span class="nm">50</span>)`, en: "Servos listen to 50 pulses per second (50 Hz) on GP16 to spin or stop.", th: "ตั้งความถี่มาตรฐานเซอร์โว 50 Hz บนขา GP16 เพื่อสั่งหมุนดึงก้านลวด" },
      { code: `np = neopixel.NeoPixel(Pin(<span class="nm">28</span>), <span class="nm">12</span>)`, en: "Sets up all 12 addressable RGB LEDs on single data pin GP28.", th: "ตั้งค่าหลอดไฟอัจฉริยะ RGB ทั้ง 12 ดวงที่ต่อพ่วงบนสายสัญญาณขา GP28" },
      { code: `i2c = I2C(<span class="nm">0</span>, sda=Pin(<span class="nm">0</span>), scl=Pin(<span class="nm">1</span>))`, en: "Opens I2C bus 0 on GP0 (Data) and GP1 (Clock) for the OLED screen.", th: "เปิดช่องสื่อสาร I2C ที่ขา GP0 (ข้อมูล) และ GP1 (สัญญาณนาฬิกา) สำหรับจอภาพ" },
      { code: `oled = ssd1306.SSD1306_I2C(<span class="nm">128</span>, <span class="nm">32</span>, i2c)`, en: "Creates our 128×32 pixel screen canvas to draw Chompy's cute expressions!", th: "สร้างหน้าจอกว้าง 128 สูง 32 พิกเซล สำหรับแสดงสีหน้าเจ้าชอมปี้" },
      { code: `<span class="kw">def</span> <span class="fn">get_cm</span>():`, en: "Reusable radar function that returns the hand distance in centimetres.", th: "ฟังก์ชันเรดาร์วัดระยะทาง คืนค่ากลับมาเป็นหน่วยเซนติเมตร" },
      { code: `    trig.low(); time.sleep_us(<span class="nm">2</span>); trig.high(); time.sleep_us(<span class="nm">10</span>); trig.low()`, en: "Fires a tiny 10-microsecond HIGH trigger pulse to launch the sonar wave!", th: "ส่งสัญญาณไฟ HIGH สั้น ๆ 10 ไมโครวินาที เพื่อสั่งยิงคลื่นเสียงอัลตราโซนิกออกไป" },
      { code: `    t = time_pulse_us(echo, <span class="nm">1</span>, <span class="nm">25000</span>)`, en: "Counts microseconds while Echo is HIGH (25,000 µs timeout prevents freezing).", th: "จับเวลาเป็นไมโครวินาทีตอนขา Echo รับเสียงสะท้อน (มีตัวตัดเวลา 25,000 µs กันค้าง)" },
      { code: `    <span class="kw">return</span> <span class="nm">999</span> <span class="kw">if</span> t &lt; <span class="nm">0</span> <span class="kw">else</span> (t * <span class="nm">0.0343</span>) / ${s2}`, en: "Multiplies time by speed of sound (0.0343 cm/µs) and divides by 2 for one-way distance!", th: "เอาเวลาคูณความเร็วเสียง 0.0343 แล้วหาร 2 (ตัดระยะไป-กลับ) ได้ระยะห่างจริงเป็นซม.!", cp: "cp2" },
      { code: `<span class="kw">def</span> <span class="fn">spin</span>(us, ms):`, en: "Spins the 360° servo for 'ms' milliseconds, then sends 1500000 ns neutral brake!", th: "ฟังก์ชันหมุนเซอร์โว 360° ตามเวลาที่กำหนด แล้วส่งสัญญาณกลาง 1500000 ns เพื่อเบรกให้หยุด" },
      { code: `    srv.duty_ns(us * <span class="nm">1000</span>); time.sleep_ms(ms); srv.duty_ns(<span class="nm">1500000</span>)`, en: "1800 spins up, 1200 spins back down, and 1500000 stops the motor cleanly.", th: "1800 หมุนดึงตัวชอมปี้ขึ้น, 1200 ผ่อนกลับลงนอน และ 1500000 สั่งหยุดหมุนทันที" },
      { code: `<span class="kw">def</span> <span class="fn">mood</span>(txt, r, g):`, en: "Helper function that updates both the OLED face and RGB Ring colour together!", th: "ฟังก์ชันเปลี่ยนข้อความใบหน้าบนจอ OLED พร้อมเปลี่ยนสีวงแหวนไฟในคำสั่งเดียว" },
      { code: `    oled.fill(<span class="nm">0</span>); oled.text(txt, <span class="nm">0</span>, <span class="nm">12</span>); oled.show(); np.fill((r, g, <span class="nm">0</span>)); np.write()`, en: "Clears old pixels with fill(0), draws new face text, and blasts RGB colour to all 12 LEDs.", th: "ล้างจอดำก่อนวาดข้อความใหม่ไม่ให้ตัวอักษรซ้อนกัน แล้วส่งสีไฟออกหลอดทั้ง 12 ดวง" },
      { code: `up = <span class="kw">False</span>`, en: "Memory flag! Remembers if Chompy is already popped up so the 360° servo spins only once.", th: "ตัวแปรจำสถานะว่าชอมปี้ดีดตัวขึ้นหรือยัง มอเตอร์ 360° จะได้ไม่หมุนดึงซ้ำค้างตลอดเวลา" },
      { code: `<span class="kw">while</span> <span class="kw">True</span>:`, en: "Main loop that guards your snack jar non-stop!", th: "ลูปหลักที่คอยตรวจเฝ้าโหลขนมซ้ำไปเรื่อย ๆ ไม่หยุดพัก!" },
      { code: `    <span class="kw">if</span> <span class="fn">get_cm</span>() ${s3}:`, en: "Checks if a sneaky hand came closer than your guard threshold!", th: "เช็กว่ามีมือยื่นเข้ามาใกล้กว่าระยะเฝ้ายามที่เราตั้งไว้หรือไม่!", cp: "cp3" },
      { code: `        <span class="fn">mood</span>(<span class="st">"(&gt;O&lt;) HANDS OFF!"</span>, <span class="nm">90</span>, <span class="nm">0</span>)`, en: "Shows angry face '(>O<) HANDS OFF!' and flashes the RGB ring bright red!", th: "โชว์หน้าดุ '(>O<) HANDS OFF!' บนจอ OLED พร้อมเปิดไฟวงแหวนสีแดงสด!" },
      { code: `        <span class="kw">if not</span> up: <span class="fn">spin</span>(<span class="nm">1800</span>, <span class="nm">180</span>); up = <span class="kw">True</span>`, en: "Yanks the paperclip linkage for 0.18s so Chompy pops upright to 90°!", th: "สั่งเซอร์โวดึงก้านลวด 0.18 วินาที ให้ชอมปี้ดีดตัวตั้งฉาก 90° แล้วจำสถานะ up = True!" },
      { code: `        buz.freq(<span class="nm">980</span>); buz.duty_u16(<span class="nm">25000</span>); time.sleep_ms(<span class="nm">120</span>); buz.duty_u16(<span class="nm">0</span>)`, en: "Beeps a 980 Hz siren pulse for 0.12s!", th: "ส่งเสียงร้องเตือนความถี่ 980 Hz เป็นจังหวะปี๊บ-ปี๊บ!" },
      { code: `    <span class="kw">else</span>:`, en: "When the hand retreats safely outside the guard zone...", th: "เมื่อมือถอยออกไปพ้นระยะเฝ้ายามแล้ว..." },
      { code: `        <span class="kw">if</span> up: <span class="fn">spin</span>(<span class="nm">1200</span>, <span class="nm">160</span>); up = <span class="kw">False</span>`, en: "Gently lowers Chompy back down flat to nap again!", th: "หมุนเซอร์โวย้อนกลับ 0.16 วินาที พับตัวชอมปี้ลงกลับไปนอนพักเหมือนเดิม" },
      { code: `        <span class="fn">mood</span>(<span class="st">"(-_-) zZz SAFE"</span>, <span class="nm">0</span>, <span class="nm">25</span>); time.sleep_ms(<span class="nm">120</span>)`, en: "Shows sleepy face '(-_-) zZz SAFE' with calm green LEDs.", th: "ขึ้นหน้าหลับปุ๋ย '(-_-) zZz SAFE' พร้อมไฟสีเขียวสบายตา" }
    ];
  }

  function rawPython() {
    const p = state.ans.cp1 || "2";
    const d = state.ans.cp2 || "2";
    const c = state.ans.cp3 || "< 25";
    return `from machine import Pin, PWM, I2C, time_pulse_us
import neopixel, ssd1306, time

trig = Pin(${p}, Pin.OUT)
echo = Pin(3, Pin.IN)
buz = PWM(Pin(15))
srv = PWM(Pin(16)); srv.freq(50)
np = neopixel.NeoPixel(Pin(28), 12)
i2c = I2C(0, sda=Pin(0), scl=Pin(1))
oled = ssd1306.SSD1306_I2C(128, 32, i2c)

def get_cm():
    trig.low(); time.sleep_us(2)
    trig.high(); time.sleep_us(10)
    trig.low()
    t = time_pulse_us(echo, 1, 25000)
    return 999 if t < 0 else (t * 0.0343) / ${d}

def spin(us, ms):
    srv.duty_ns(us * 1000)
    time.sleep_ms(ms)
    srv.duty_ns(1500000)

def mood(txt, r, g):
    oled.fill(0); oled.text(txt, 0, 12)
    oled.show()
    np.fill((r, g, 0)); np.write()

up = False
while True:
    if get_cm() ${c}:
        mood("(>O<) HANDS OFF!", 90, 0)
        if not up:
            spin(1800, 180); up = True
        buz.freq(980); buz.duty_u16(25000)
        time.sleep_ms(120); buz.duty_u16(0)
    else:
        if up:
            spin(1200, 160); up = False
        mood("(-_-) zZz SAFE", 0, 25)
    time.sleep_ms(120)
`;
  }

  // ---------- Render Complete Cute Storybook ----------
  const root = document.getElementById("storybookRoot");

  function renderBook() {
    const pCount = Object.values(state.partsDone).filter(Boolean).length;
    const solved = Object.values(state.ans).filter(Boolean).length;
    const unlocked = solved === 3;
    const rows = getCodeRows();
    const cur = rows[state.activeLine] || rows[2];
    const isAlert = state.simCm < 25;

    root.innerHTML = `
      <!-- GIANT FULL-BLEED ISOMETRIC HERO COVER (FROM PAGE 1 OF APPROVED PDF!) -->
      <div class="hero-art-bleed">${ART.hero_cover || ""}</div>

      <!-- CHAPTER 1: COVER INTRO & MISSION STORY WITH BIT-BOT -->
      <section class="chapter" id="sec-story">
        <div class="kicker">INTERMEDIATE</div>
        <h1 class="book-h1">Snack-Guard Pop-Up Monster!</h1>
        <div class="cover-th th">เจ้ามอนสเตอร์ป๊อปอัปเฝ้าคลังขนม!</div>

        <p class="en">Build <span class="hl-en">Chompy</span>—a cheeky robot monster who naps beside your cookies and <span class="hl-en">JUMPS UP</span> when sneaky hands come close!</p>
        <p class="th">ประดิษฐ์ <span class="hl-th">"เจ้าชอมปี้"</span> หุ่นยนต์มอนสเตอร์จอมกวนที่แกล้งหลับเฝ้าขนม และ <span class="hl-th">ดีดตัวป๊อปอัป</span> พร้อมร้องเตือนทันทีที่มีมือแอบย่องเข้ามาใกล้!</p>

        <div class="buddy-row">
          <div class="buddy-icon">${ART.bitbot_wave || ""}</div>
          <div>
            <div class="en">"Hi Maker! I'm <span class="hl-en">Bit-Bot</span>. Let's combine your sensor modules with an <span class="hl-en">SG90 servo</span>!"</div>
            <div class="th" style="margin-bottom:0;">"สวัสดีนักประดิษฐ์! เราชื่อบิตบอท มาจับคู่โมดูลเซนเซอร์เข้ากับ <span class="hl-th">เซอร์โว SG90</span> กันเลย!"</div>
          </div>
        </div>

        <h3 class="book-h3">Science Powers You'll Gain</h3>
        <div class="power-item">
          <div class="en">1. <span class="hl-en">Ultrasonic Echolocation</span> — Measure distance with 40 kHz waves.</div>
          <div class="th" style="margin-bottom:0;">วัดระยะทางด้วย <span class="hl-th">คลื่นเสียงความถี่สูง 40 kHz</span> เหมือนค้างคาว</div>
        </div>
        <div class="power-item power-item-amber">
          <div class="en">2. <span class="hl-en">Voltage Divider</span> — Step 5V Echo down to 3.3V (1kΩ + 2kΩ).</div>
          <div class="th" style="margin-bottom:0;"><span class="hl-th">วงจรแบ่งแรงดันไฟฟ้า</span> ลดไฟ 5V เหลือ 3.3V อย่างปลอดภัย</div>
        </div>
        <div class="power-item power-item-rose" style="margin-bottom:0;">
          <div class="en">3. <span class="hl-en">Linkage Mechanics</span> — Turn motor spin into a 90° pop-up jump!</div>
          <div class="th" style="margin-bottom:0;"><span class="hl-th">กลไกก้านกระทุ้ง</span> เปลี่ยนแรงหมุนมอเตอร์เป็นแรงดึงป๊อปอัป 90°!</div>
        </div>
      </section>

      <!-- CHAPTER 2: GIANT ILLUSTRATED DESK PARTS (PAGES 3 & 4 OF PDF!) -->
      <section class="chapter" id="sec-parts">
        <div class="parts-header-bar">
          <h2 class="book-h2" style="margin-bottom:0;">What You Need on Your Desk</h2>
          <span class="parts-counter-pill" id="partsCounterPill">✓ ${pCount} / 8 Ready on Desk</span>
        </div>
        <p class="th">แตะที่การ์ดอุปกรณ์แต่ละชิ้นเมื่อหยิบเตรียมไว้บนโต๊ะครบแล้วได้เลยค่ะ</p>

        <div class="parts-grid" id="partsGridArea">
          ${PARTS.map((p) => {
            const ck = !!state.partsDone[p.id];
            return `
              <div class="part-card ${ck ? "checked" : ""}" data-partcard="${p.id}">
                <div class="part-card-head">
                  <span class="part-badge ${p.cls}">${p.badge}</span>
                  <span class="part-tick">${ck ? "✓ Ready!" : "Tap ✓"}</span>
                </div>
                <div class="giant-art" style="margin:0;">${p.art || ""}</div>
                <div class="part-title-en">${p.en}</div>
                <div class="part-title-th th" style="margin-bottom:0;">${p.th}</div>
              </div>
            `;
          }).join("")}
        </div>
      </section>

      <!-- CHAPTER 3: SCIENCE CONCEPTS (BAT SONAR & 3D PAPERCLIP LINKAGE) -->
      <section class="chapter">
        <div class="kicker kicker-blue">SCIENCE CONCEPT 1</div>
        <h2 class="book-h2">How Chompy Sees: Bat Sonar!</h2>
        <div class="giant-art">${ART.sonar_diagram || ""}</div>

        <p class="en">Speaker <span class="hl-en">"T"</span> fires an ultrasonic <span class="hl-en">40 kHz</span> ping. When a hand steps closer than <span class="hl-en">25 cm</span>, the echo bounces back into microphone <span class="hl-en">"R"</span>!</p>
        <p class="th">ลำโพงข้าง "T" ยิงคลื่นเสียงความถี่สูง 40 kHz ออกไป เมื่อมีมือยื่นเข้ามาใกล้กว่า <span class="hl-th">25 ซม.</span> <span class="hl-th">เสียงสะท้อน (Echo)</span> จะเด้งกลับเข้าไมโครโฟนข้าง "R"!</p>

        <div class="power-item power-item-amber" style="margin-bottom:0;">
          <div class="en">Why <span class="hl-en">1kΩ + 2kΩ</span>? Dividing <span class="hl-en">5V → 3.3V</span>!</div>
          <div class="th" style="margin-bottom:0;">ขา Echo ส่งไฟ 5V ออกมา ตัวต้านทานคู่จึงช่วย <span class="hl-th">แบ่งแรงดันไฟฟ้าเหลือ 3.3V</span> เพื่อปกป้องชิป RP2040!</div>
        </div>
      </section>

      <section class="chapter" id="sec-craft">
        <div class="kicker">SCIENCE CONCEPT 2</div>
        <h2 class="book-h2">How Chompy Jumps: Wire Linkage!</h2>
        <div class="giant-art">${ART.paperclip_diagram || ""}</div>

        <p class="en">Unbend 1 metal paperclip into an L-shaped push-pull rod (<span class="hl-en">2.5 cm + 7 cm</span>) with a tiny <span class="hl-en">3 mm Z-hook</span> on the tip.</p>
        <p class="th">กางคลิปหนีบกระดาษเหล็ก 1 ตัว ดัดเป็น <span class="hl-th">ก้านส่งกำลังรูปตัว L</span> (ยาว 2.5 ซม. และ 7 ซม.) แล้วพับปลายสุดเป็น <span class="hl-th">ตะขอตัว Z ยาว 3 มม.</span></p>

        <div class="buddy-row buddy-row-amber" style="margin-bottom:0;">
          <div class="buddy-icon">${ART.bitbot_goggles || ""}</div>
          <div>
            <div class="en"><span class="hl-en">Clear tape</span> holds the 2.5 cm arm flat behind Chompy—zero hot glue needed!</div>
            <div class="th" style="margin-bottom:0;">ใช้แค่ <span class="hl-th">เทปใส</span> แปะทาบก้านส่วน 2.5 ซม. ไว้ด้านหลังตัวชอมปี้ได้เลย ไม่ต้องใช้ปืนกาวร้อน!</div>
          </div>
        </div>
      </section>

      <!-- CHAPTER 4: GIANT CRAFT STEPS 1, 2 & 3 + INTERACTIVE POP-UP PLAY BAR -->
      <section class="chapter">
        <div class="kicker kicker-rose">CRAFT BUILD (1/2)</div>
        <h2 class="book-h2">Steps 1 &amp; 2: Cut &amp; Hook the Arm!</h2>
        <div class="giant-art">${ART.cutout_horn || ""}</div>
        <p class="en">Fold along the <span class="hl-en">blue hinge line</span> and tape the bottom flap to your desk, then slip the Z-hook into the <span class="hl-en">outer hole</span> of the servo horn.</p>
        <p class="th" style="margin-bottom:28px;">พับครึ่งตาม <span class="hl-th">เส้นประสีฟ้า</span> แล้วแปะแถบฐานติดกับพื้นโต๊ะ จากนั้นคล้องปลายตะขอตัว Z เข้าที่ <span class="hl-th">รูริมสุด</span> ของแขนพลาสติกเซอร์โว</p>

        <div class="kicker kicker-green">CRAFT BUILD (2/2)</div>
        <h2 class="book-h2">Step 3: Napping vs Pop-Up Action!</h2>
        <div class="giant-art">${ART.popup_states || ""}</div>
        <p class="en"><span class="hl-en">360° Servo Secret:</span> Tape a small folded <span class="hl-en">card stopper</span> behind Chompy so a short <span class="hl-en">0.18-second</span> spin pulls him upright to 90° every time!</p>
        <p class="th">เคล็ดลับเซอร์โว 360°: แปะกระดาษแข็งพับเป็น <span class="hl-th">เสากั้นด้านหลัง</span> เมื่อสั่งหมุนสั้น ๆ <span class="hl-th">0.18 วินาที</span> ตัวชอมปี้จะตั้งฉาก 90° เป๊ะทุกครั้ง!</p>

        <!-- Playful Interactive Distance Slider Tester -->
        <div class="play-sim-box">
          <div class="en" id="simLiveStatus">
            🎮 Test Chompy's Radar: <span class="hl-en">${state.simCm} cm</span> →
            ${isAlert ? '<span style="color:#e11d48;">BOING! 90° POP UP! (&gt;O&lt;) HANDS OFF!</span>' : '<span style="color:#059669;">Napping Flat (-_-) zZz SAFE</span>'}
          </div>
          <div class="th" style="margin-bottom:4px;">ลองเลื่อนระยะมือเล่นดูได้เลยค่ะ ถ้าน้อยกว่า 25 ซม. เจ้าชอมปี้จะดีดตัวพร้อมร้องเตือน!</div>
          <div class="sim-slider-row">
            <input id="simRangeInput" class="sim-range" type="range" min="5" max="75" value="${state.simCm}" />
            <button class="sim-pill-btn ${isAlert ? "active-alert" : ""}" id="simSneakBtn" type="button">👋 Sneak Hand (12 cm)</button>
            <button class="sim-pill-btn" id="simSafeBtn" type="button" style="border-color:#059669;color:#047857;">🏃 Step Back (55 cm)</button>
            <button class="sim-pill-btn" id="simSoundBtn" type="button" style="border-color:#0284c7;color:#0369a1;">
              ${state.simBeep ? "🔊 Beep: ON" : "🔇 Beep: OFF"}
            </button>
          </div>
        </div>
      </section>

      <!-- CHAPTER 5: GIANT BREADBOARD HOOKUP (1/2) & (2/2) -->
      <section class="chapter" id="sec-hookup">
        <h2 class="book-h2">Hookup (1/2): Power &amp; Sonar</h2>
        <div class="giant-art">${ART.hookup_1 || ""}</div>

        <div class="wire-list">
          <div class="wire-line wire-red ${state.wiresDone.w1 ? "wired" : ""}" data-wire="w1">
            <span>● POWER: 4×AA (+6V) → <span class="hl-en">1N4002</span> (silver band to +Rail) → <span class="pin-hl">VSYS</span> | (–) → GND</span>
            <span>${state.wiresDone.w1 ? "✅" : "⬜"}</span>
          </div>
          <div class="wire-line ${state.wiresDone.w2 ? "wired" : ""}" data-wire="w2">
            <span>● SONAR (#13): VCC → Red +Rail | Trig → <span class="pin-hl">GP2</span> | GND → Blue GND Rail</span>
            <span>${state.wiresDone.w2 ? "✅" : "⬜"}</span>
          </div>
          <div class="wire-line wire-amber ${state.wiresDone.w3 ? "wired" : ""}" data-wire="w3">
            <span>● DIVIDER (#02): Echo → 1kΩ → <span class="pin-hl">GP3</span>, plus 2kΩ from <span class="pin-hl">GP3</span> → Blue GND Rail</span>
            <span>${state.wiresDone.w3 ? "✅" : "⬜"}</span>
          </div>
        </div>

        <h2 class="book-h2" style="margin-top:34px;">Hookup (2/2): Screen &amp; Servo</h2>
        <div class="giant-art">${ART.hookup_2 || ""}</div>

        <div class="wire-list">
          <div class="wire-line ${state.wiresDone.w4 ? "wired" : ""}" data-wire="w4">
            <span>● OLED (#11): VCC → <span class="pin-hl">3V3</span> | GND → GND | SDA → <span class="pin-hl">GP0</span> | SCL → <span class="pin-hl">GP1</span></span>
            <span>${state.wiresDone.w4 ? "✅" : "⬜"}</span>
          </div>
          <div class="wire-line wire-purple ${state.wiresDone.w5 ? "wired" : ""}" data-wire="w5">
            <span>● RGB RING (#17): 5V → Red +Rail | GND → GND | DI → <span class="pin-hl">GP28</span></span>
            <span>${state.wiresDone.w5 ? "✅" : "⬜"}</span>
          </div>
          <div class="wire-line wire-green ${state.wiresDone.w6 ? "wired" : ""}" data-wire="w6">
            <span>● BUZZER (#05): S (Signal) → <span class="pin-hl">GP15</span> | – (GND) → Blue GND Rail</span>
            <span>${state.wiresDone.w6 ? "✅" : "⬜"}</span>
          </div>
          <div class="wire-line wire-orange ${state.wiresDone.w7 ? "wired" : ""}" data-wire="w7">
            <span>● SG90 SERVO: Red → Red +Rail | Brown → GND | Orange → <span class="pin-hl">GP16</span></span>
            <span>${state.wiresDone.w7 ? "✅" : "⬜"}</span>
          </div>
        </div>
      </section>

      <!-- CHAPTER 6: INTERACTIVE MONSTER CODE + BIT-BOT X-RAY + 3 CHECKPOINTS + GIANT COMIC -->
      <section class="chapter" id="sec-code">
        <div class="kicker kicker-blue">UNDERSTAND-TO-UNLOCK CODE LAB</div>
        <h2 class="book-h2">Monster Brain Code (main.py)</h2>
        <p class="en">Tap <span class="hl-en">any line of code</span> to ask Bit-Bot what it does, and solve the <span class="hl-en">3 golden slots</span> to unlock <span class="hl-en">Copy Code</span>!</p>
        <p class="th">แตะบรรทัดโค้ดเพื่อให้อธิบายรายบรรทัด และตอบคำถามความเข้าใจ <span class="hl-th">3 ช่องสีส้ม</span> ให้ครบเพื่อปลดล็อกปุ่ม Copy ไปวางใน Thonny ค่ะ!</p>

        <!-- 3 Understand-to-Unlock Cards -->
        <div class="checkpoints-wrap" id="cpSection">
          ${CHECKPOINTS.map((cp, i) => {
            const pickedOk = state.ans[cp.id];
            const h = state.hints[cp.id];
            return `
              <div class="cp-card ${pickedOk ? "solved" : ""}" id="cpcard_${cp.id}">
                <div class="cp-title">
                  <span>CHECKPOINT ${i + 1} • ${cp.tag}</span>
                  <span>${pickedOk ? "✓ Unlocked!" : "Solve me"}</span>
                </div>
                <div class="en" style="font-size:1.06rem;">${cp.qEn}</div>
                <div class="th" style="font-size:1.0rem;margin-bottom:4px;">${cp.qTh}</div>
                <div class="cp-btns">
                  ${cp.opts
                    .map((o) => {
                      let cls = "";
                      if (pickedOk === o.v) cls = "ok";
                      else if (h && h.v === o.v && !o.ok) cls = "bad";
                      return `<button class="cp-choice ${cls}" data-cpid="${cp.id}" data-opt="${o.v}" type="button">${o.lbl}</button>`;
                    })
                    .join("")}
                </div>
                ${
                  h
                    ? `<div class="cp-hint">
                        <div class="en" style="font-size:0.98rem;color:${h.ok ? "#065f46" : "#be123c"};">${h.en}</div>
                        <div class="th" style="font-size:0.94rem;margin-bottom:0;">${h.th}</div>
                      </div>`
                    : ""
                }
              </div>
            `;
          }).join("")}
        </div>

        <!-- Bit-Bot Live X-Ray Speech Bubble for Selected Code Line -->
        <div class="buddy-row" id="xrayBubble" style="margin-bottom:14px;">
          <div class="buddy-icon">${ART.bitbot_wave || ""}</div>
          <div>
            <div style="font-size:0.95rem;font-weight:900;color:#0284c7;margin-bottom:4px;">
              🔍 BIT-BOT CODE X-RAY • LINE ${state.activeLine + 1} (Tap any line below!)
            </div>
            <div class="en">${cur.en}</div>
            <div class="th" style="margin-bottom:0;">${cur.th}</div>
          </div>
        </div>

        <!-- Big Dark-Navy Code Box (Exact PDF Look, Every Line Tappable!) -->
        <div class="pdf-code-box">
          ${rows
            .map(
              (r, idx) => `
            <div class="code-row ${idx === state.activeLine ? "active-line" : ""}" data-ln="${idx}">
              <span class="ln-no">${idx + 1}</span>
              <span>${r.code}</span>
            </div>`
            )
            .join("")}
        </div>

        <!-- Unlockable Copy & Download Buttons -->
        <div class="copy-actions">
          <button class="big-copy-btn ${unlocked ? "unlocked" : "locked"}" id="copyPyBtn" type="button">
            ${
              unlocked
                ? "📋 Copy Complete MicroPython Code (main.py)"
                : `🔒 Answer ${3 - solved} More Checkpoint(s) Above to Unlock Copy`
            }
          </button>
          <button class="big-dl-btn" id="dlPyBtn" type="button" ${unlocked ? "" : "disabled"}>
            ⬇ Download main.py
          </button>
        </div>

        <!-- GIANT TWO-STATE COMIC (FROM PAGE 12 OF APPROVED PDF!) -->
        <div class="giant-art">${ART.comic_states || ""}</div>

        <!-- ENGINEER NOTES & TROUBLESHOOTING (FROM PAGE 13 OF PDF!) -->
        <h3 class="book-h3">Code Secrets &amp; Quick Fixes</h3>
        <div class="power-item">
          <div class="en"><span class="hl-en">time_pulse_us(echo, 1, 25000)</span> — Times Echo in µs (× 0.0343 ÷ 2 = cm).</div>
          <div class="th">จับเวลาเสียงสะท้อนเป็น <span class="hl-th">ไมโครวินาที</span> แล้วคูณความเร็วเสียงหารสองเพื่อหาระยะทาง</div>
        </div>
        <div class="power-item power-item-green">
          <div class="en">Why <span class="hl-en">"up = True"</span>? Remembers Chompy popped up so the 360° servo stops!</div>
          <div class="th"><span class="hl-th">ตัวแปรจำสถานะ</span> ว่าดีดตัวขึ้นแล้ว มอเตอร์ 360° จึงหมุนครั้งเดียวไม่หมุนค้าง</div>
        </div>
        <div class="power-item power-item-amber">
          <div class="en">1. Stuck at <span class="hl-en">999 cm</span>? Check 1kΩ + 2kΩ on GP3 and VCC on Red +Rail.</div>
          <div class="th">เช็ก <span class="hl-th">ตัวต้านทานที่ขา GP3</span> และสายไฟเลี้ยง VCC ของเซนเซอร์โซนาร์</div>
        </div>
        <div class="power-item power-item-rose" style="margin-bottom:0;">
          <div class="en">2. Servo twitches or reversed? Turn ON 4×AA, share <span class="hl-en">GND</span>, swap <span class="hl-en">1800 ↔ 1200</span>.</div>
          <div class="th" style="margin-bottom:0;">เปิดสวิตช์รางถ่าน <span class="hl-th">เชื่อม GND ร่วมกัน</span> และสลับเลข 1800 กับ 1200 หากหมุนกลับด้าน</div>
        </div>
      </section>

      <!-- CHAPTER 7: PLAYFUL REMIX MISSIONS WITH SUPERHERO-CAPE BIT-BOT (PAGE 14 OF PDF!) -->
      <section class="chapter">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:14px;">
          <div>
            <div class="kicker kicker-rose" style="margin-bottom:8px;">LEVEL-UP</div>
            <h2 class="book-h2" style="margin-bottom:0;">Playful Remix Missions!</h2>
          </div>
          <div>${ART.bitbot_cape || ""}</div>
        </div>

        <div class="power-item">
          <div class="en">1. Raid Counter (<span class="hl-en">Box #11 OLED</span>) — Add <span class="hl-en">count += 1</span> on every pop-up raid!</div>
          <div class="th">เพิ่ม <span class="hl-th">ตัวแปรนับจำนวนครั้ง</span> ที่จับคนแอบหยิบขนมแล้วแสดงผลบนหน้าจอ OLED!</div>
        </div>

        <div class="power-item power-item-green">
          <div class="en">2. VIP Pass Button (<span class="hl-en">Box #18</span>) — Wire a button to <span class="hl-en">GP14</span> for a 10s snack pause!</div>
          <div class="th">ต่อปุ่มกดเข้าขา <span class="hl-th">GP14</span> เป็นปุ่มลับกดพักเวรชอมปี้ 10 วินาทีตอนเราจะหยิบขนมเอง!</div>
        </div>

        <div class="power-item power-item-amber" style="margin-bottom:0;">
          <div class="en">3. Real Monster Roar (<span class="hl-en">Box #21</span>) — Swap buzzer for <span class="hl-en">ISD1820</span> voice module!</div>
          <div class="th" style="margin-bottom:0;">เปลี่ยนบัซเซอร์เป็น <span class="hl-th">โมดูลอัดเสียง Box #21</span> แล้วอัดเสียงคำรามมอนสเตอร์ด้วยตัวเองเลย!</div>
        </div>
      </section>
    `;

    bindStorybookEvents(unlocked);
  }

  function bindStorybookEvents(unlocked) {
    // Desk parts tap-to-check
    root.querySelectorAll("[data-partcard]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-partcard");
        state.partsDone[id] = !state.partsDone[id];
        renderBook();
      });
    });

    // Wiring tap-to-check
    root.querySelectorAll("[data-wire]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-wire");
        state.wiresDone[id] = !state.wiresDone[id];
        renderBook();
      });
    });

    // Interactive Pop-Up Distance Tester
    const rng = document.getElementById("simRangeInput");
    const statusEl = document.getElementById("simLiveStatus");
    const sneakBtn = document.getElementById("simSneakBtn");
    const applySim = (val, forceBeep) => {
      const wasAlert = state.simCm < 25;
      state.simCm = Number(val);
      const alertNow = state.simCm < 25;
      rng.value = state.simCm;
      sneakBtn.classList.toggle("active-alert", alertNow);
      statusEl.innerHTML = `🎮 Test Chompy's Radar: <span class="hl-en">${state.simCm} cm</span> → ${
        alertNow
          ? '<span style="color:#e11d48;">BOING! 90° POP UP! (&gt;O&lt;) HANDS OFF!</span>'
          : '<span style="color:#059669;">Napping Flat (-_-) zZz SAFE</span>'
      }`;
      if (alertNow && (!wasAlert || forceBeep)) beep980();
    };
    rng.addEventListener("input", (e) => applySim(e.target.value, false));
    sneakBtn.addEventListener("click", () => applySim(12, true));
    document.getElementById("simSafeBtn").addEventListener("click", () => applySim(55, false));
    document.getElementById("simSoundBtn").addEventListener("click", () => {
      state.simBeep = !state.simBeep;
      if (state.simBeep) beep980();
      renderBook();
    });

    // Checkpoint choices
    root.querySelectorAll("[data-cpid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cpid = btn.getAttribute("data-cpid");
        const val = btn.getAttribute("data-opt");
        const cp = CHECKPOINTS.find((c) => c.id === cpid);
        const opt = cp.opts.find((o) => o.v === val);
        state.hints[cpid] = { v: val, ok: opt.ok, en: opt.en, th: opt.th };
        if (opt.ok) state.ans[cpid] = val;
        renderBook();
      });
    });

    // Tap any line of code -> update Bit-Bot X-Ray bubble!
    root.querySelectorAll("[data-ln]").forEach((row) => {
      row.addEventListener("click", () => {
        const idx = Number(row.getAttribute("data-ln"));
        state.activeLine = idx;
        renderBook();
      });
    });

    // Copy & Download MicroPython
    document.getElementById("copyPyBtn").addEventListener("click", async (e) => {
      if (!unlocked) {
        document.getElementById("cpSection").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      const py = rawPython();
      try {
        await navigator.clipboard.writeText(py);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = py;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      e.currentTarget.textContent = "✅ Copied main.py! Paste into Thonny & Run!";
    });

    document.getElementById("dlPyBtn").addEventListener("click", () => {
      if (!unlocked) return;
      const blob = new Blob([rawPython()], { type: "text/x-python;charset=utf-8" });
      const u = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = u;
      a.download = "main.py";
      a.click();
      URL.revokeObjectURL(u);
    });
  }

  // ---------- Search & Part Filter Drawer ----------
  const drawer = document.getElementById("searchDrawer");
  const toggleBtn = document.getElementById("searchToggleBtn");

  function toggleDrawer(force) {
    state.drawerOpen = typeof force === "boolean" ? force : !state.drawerOpen;
    drawer.style.display = state.drawerOpen ? "block" : "none";
    toggleBtn.classList.toggle("open", state.drawerOpen);
    if (state.drawerOpen) renderDrawerCatalog();
  }

  toggleBtn.addEventListener("click", () => toggleDrawer());
  document.getElementById("closeDrawerBtn").addEventListener("click", () => toggleDrawer(false));

  const chipsWrap = document.getElementById("partChipsRow");
  chipsWrap.innerHTML = FILTER_CHIPS.map(
    (c) => `<button class="part-filter-chip" data-chip="${c}" type="button">${c}</button>`
  ).join("");

  chipsWrap.addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]");
    if (!b) return;
    const c = b.getAttribute("data-chip");
    state.partChip = state.partChip === c ? null : c;
    chipsWrap.querySelectorAll(".part-filter-chip").forEach((el) => {
      el.classList.toggle("active", el.getAttribute("data-chip") === state.partChip);
    });
    renderDrawerCatalog();
  });

  document.getElementById("levelRow").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lvl]");
    if (!b) return;
    state.lvl = b.getAttribute("data-lvl");
    document.querySelectorAll("#levelRow .lvl-filter-btn").forEach((el) => {
      el.classList.toggle("active", el === b);
    });
    renderDrawerCatalog();
  });

  document.getElementById("searchInput").addEventListener("input", (e) => {
    state.q = e.target.value.trim().toLowerCase();
    renderDrawerCatalog();
  });

  function renderDrawerCatalog() {
    const box = document.getElementById("catalogCards");
    const items = CATALOG.filter((p) => {
      if (state.lvl !== "All" && p.level !== state.lvl) return false;
      if (state.partChip && !p.parts.includes(state.partChip)) return false;
      if (state.q) {
        const hay = (p.titleEn + " " + p.titleTh + " " + p.parts.join(" ")).toLowerCase();
        if (!hay.includes(state.q)) return false;
      }
      return true;
    });

    if (!items.length) {
      box.innerHTML = `<div class="cat-item"><div class="en" style="font-size:1.05rem;">No match yet—tap All or clear the part filter!</div><div class="th" style="margin:0;font-size:0.98rem;">ลองกดล้างตัวกรองด้านบนเพื่อดูทุกโปรเจกต์นะคะ</div></div>`;
      return;
    }

    box.innerHTML = items
      .map(
        (p) => `
      <div class="cat-item ${p.ready ? "active-proj" : ""}">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="kicker" style="font-size:0.84rem;padding:2px 12px;margin:0;">${p.level.toUpperCase()}</span>
          <span style="font-size:0.88rem;font-weight:900;color:${p.ready ? "#0284c7" : "#64748b"};">
            ${p.ready ? "★ Open Now" : "Coming Next"}
          </span>
        </div>
        <div class="en" style="font-size:1.12rem;margin:2px 0 0 0;">${p.titleEn}</div>
        <div class="th" style="font-size:1.0rem;margin:0;">${p.titleTh}</div>
        <div style="font-size:0.86rem;font-weight:700;color:#475569;">${p.parts.join(" • ")}</div>
        ${
          p.ready
            ? `<button class="lvl-filter-btn active" data-openproj="1" type="button" style="margin-top:auto;">📖 Read Storybook</button>`
            : ""
        }
      </div>`
      )
      .join("");

    box.querySelectorAll("[data-openproj]").forEach((b) => {
      b.addEventListener("click", () => toggleDrawer(false));
    });
  }

  // ---------- Language Focus Mode ----------
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.body.classList.remove("lang-en-only", "lang-th-focus");
      const m = btn.getAttribute("data-lang");
      if (m === "en-only") document.body.classList.add("lang-en-only");
      if (m === "th-focus") document.body.classList.add("lang-th-focus");
    });
  });

  renderBook();
})();

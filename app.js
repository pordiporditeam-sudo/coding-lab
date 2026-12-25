/* ==========================================================================
   Maker Coding Lab — Interactive Web App Engine (v1)
   Features:
     1. Dual-Language Color Focus Switcher (EN+TH / EN Only / TH Focus)
     2. Searchable Project Catalog + Box/Hardware Filter Chips (Basic/Intermediate/Complex)
     3. Live Interactive Monster Simulator (Distance slider, animated Chompy pop-up, OLED, RGB Ring, optional WebAudio piezo alarm)
     4. Interactive Tap-to-Check Desk Parts & Step-by-Step Craft + Wiring Checklists
     5. Tap-a-Line Code X-Ray + 3 "Understand-to-Unlock" Checkpoints before Copy/Download unlocks!
   ========================================================================== */

(function () {
  const ART = window.MAKER_ART || {};

  // ---------- Catalog Data (1 Complete Playable + 5 Searchable Preview Cards) ----------
  const CATALOG = [
    {
      id: "popup-monster",
      titleEn: "Snack-Guard Pop-Up Monster!",
      titleTh: "เจ้ามอนสเตอร์ป๊อปอัปเฝ้าคลังขนม!",
      level: "Intermediate",
      ready: true,
      parts: ["#01 Pico", "#02 Resistors", "#05 Buzzer", "#11 OLED", "#13 Sonar", "#16 4×AA", "#17 RGB Ring", "SG90 Servo"],
      descEn: "Build Chompy—a cheeky robot monster who naps beside your cookies and JUMPS UP when sneaky hands come within 25 cm!",
      descTh: "สร้างเจ้าชอมปี้ มอนสเตอร์หุ่นยนต์ที่แกล้งหลับเฝ้าขนม และดีดตัวป๊อปอัปพร้อมไฟไซเรนทันทีที่มีมือย่องเข้ามาใกล้!"
    },
    {
      id: "mood-ring-dial",
      titleEn: "Rainbow Mood Dial & Light Mixer",
      titleTh: "วงล้อผสมสีรุ้งและโคมไฟปรับอารมณ์",
      level: "Basic",
      ready: false,
      parts: ["#01 Pico", "#04 Knob", "#17 RGB Ring", "#18 Buttons"],
      descEn: "Turn the analog potentiometer knob to sweep 12 NeoPixel LEDs across the colour spectrum and lock your favourite room glow.",
      descTh: "หมุนปุ่มปรับค่าความต้านทานเพื่อกวาดเฉดสีไฟ 12 ดวง และกดปุ่มล็อกโทนสีไฟประดับโต๊ะที่ชอบ"
    },
    {
      id: "tilt-dice-oled",
      titleEn: "Shake-to-Roll Digital OLED Dice",
      titleTh: "ลูกเต๋าดิจิทัลเขย่าทอยแต้มบนจอ OLED",
      level: "Basic",
      ready: false,
      parts: ["#01 Pico", "#05 Buzzer", "#08 Tilt", "#11 OLED"],
      descEn: "Shake the breadboard to trigger the tilt switch, play an arcade roll tune, and animate random dice faces on the OLED screen!",
      descTh: "เขย่าบอร์ดให้เซนเซอร์เอียงทำงานพร้อมเสียงดนตรีลุ้นแต้ม และสุ่มหน้าลูกเต๋าบนจอ OLED!"
    },
    {
      id: "secret-pin-vault",
      titleEn: "4×4 Matrix Keypad Secret Vault Alarm",
      titleTh: "ตู้เซฟรหัสลับคีย์แพด 16 ปุ่มพร้อมสัญญาณกันขโมย",
      level: "Intermediate",
      ready: false,
      parts: ["#01 Pico", "#05 Buzzer", "#11 OLED", "#12 Keypad", "#15 PIR", "SG90 Servo"],
      descEn: "Type your 4-digit secret PIN to swing open the servo latch—or catch intruders sneaking past the PIR motion sensor!",
      descTh: "กดรหัสผ่าน 4 หลักบนแป้นพิมพ์เมทริกซ์เพื่อปลดกลอนเซอร์โว พร้อมเซนเซอร์จับความเคลื่อนไหวกันคนแอบเปิด!"
    },
    {
      id: "arctic-temp-probe",
      titleEn: "Cold-Drink & Water Temperature Lab",
      titleTh: "สถานีวัดอุณหภูมิน้ำเย็นและแจ้งเตือนจุดเดือด-จุดเยือกแข็ง",
      level: "Intermediate",
      ready: false,
      parts: ["#01 Pico", "#02 Resistors", "#11 OLED", "#14 Temp Probe", "#17 RGB Ring"],
      descEn: "Dip the waterproof stainless DS18B20 probe into ice water or warm tea to graph live Celsius readings and colour zones.",
      descTh: "จุ่มหัววัดสเตนเลสกันน้ำลงในแก้วน้ำแข็งหรือน้ำอุ่น แสดงค่าองศาเซลเซียสสดพร้อมวงแหวนสีตามอุณหภูมิ"
    },
    {
      id: "joystick-rover- turret",
      titleEn: "Joystick Radar Turret & Voice Alert",
      titleTh: "ป้อมเรดาร์บังคับด้วยจอยสติ๊กพร้อมเสียงพูดจริง",
      level: "Complex",
      ready: false,
      parts: ["#01 Pico", "#06 Joystick", "#11 OLED", "#13 Sonar", "#21 Voice", "SG90 Servo"],
      descEn: "Steer the ultrasonic radar head with your PS2 thumb joystick, plot live targets on OLED, and trigger custom recorded voice warnings!",
      descTh: "บังคับทิศทางหัวเรดาร์ด้วยจอยสติ๊กเกม แสดงพิกัดเป้าหมายบนจอ OLED และเล่นเสียงพูดที่อัดไว้เอง!"
    }
  ];

  const ALL_FILTER_CHIPS = [
    "#01 Pico", "#04 Knob", "#05 Buzzer", "#06 Joystick",
    "#11 OLED", "#12 Keypad", "#13 Sonar", "#14 Temp Probe",
    "#17 RGB Ring", "#18 Buttons", "#21 Voice", "SG90 Servo"
  ];

  // ---------- Pop-Up Monster Interactive Data ----------
  const PARTS_DATA = [
    {
      id: "p1",
      badge: "BOX #01",
      art: ART.part_pico,
      en: "RP2040-S Pico & 400-pt Board",
      th: "บอร์ดสมองกล USB-C และโพรโทบอร์ด 400 จุด",
      tipEn: "Dual-core microcontroller running MicroPython.",
      tipTh: "สมองกลหลักที่ใช้รันโค้ดภาษา MicroPython ควบคุมทุกชิ้นส่วน"
    },
    {
      id: "p2",
      badge: "BOX #13",
      art: ART.part_sonar,
      en: "HC-SR04 Ultrasonic Sensor",
      th: "เซนเซอร์โซนาร์วัดระยะทางด้วยเสียง",
      tipEn: "Fires 40 kHz sound pulses to measure 2–400 cm.",
      tipTh: "ยิงคลื่นเสียง 40 kHz วัดระยะมือนักย่องเบาได้ไกล 2–400 ซม."
    },
    {
      id: "p3",
      badge: "BOX #11",
      art: ART.part_oled,
      en: '0.91" I2C OLED Display',
      th: "จอโอแอลอีดีแสดงสีหน้ามอนสเตอร์",
      tipEn: "128×32 crisp white pixels using only 2 data pins (GP0/GP1).",
      tipTh: "จอความละเอียด 128×32 พิกเซล ใช้สายสัญญาณ I2C เพียง 2 เส้น"
    },
    {
      id: "p4",
      badge: "BOX #17",
      art: ART.part_ring,
      en: "12-LED RGB NeoPixel Ring",
      th: "วงแหวนไฟสีรุ้งอัจฉริยะ 12 ดวง",
      tipEn: "12 addressable RGB LEDs chained onto 1 single wire (GP28)!",
      tipTh: "หลอดไฟ RGB 12 ดวง สั่งเปลี่ยนสีแยกดวงได้ด้วยสายสัญญาณเส้นเดียว"
    },
    {
      id: "p5",
      badge: "BOX #05",
      art: ART.part_buzzer,
      en: "KY-006 Passive Piezo Buzzer",
      th: "ลำโพงเปียโซส่งเสียงไซเรนเตือนภัย",
      tipEn: "Vibrates at any PWM frequency (e.g. 980 Hz siren tone).",
      tipTh: "สร้างเสียงดนตรีหรือไซเรนตามความถี่ PWM ที่เราสั่งในโค้ด"
    },
    {
      id: "p6",
      badge: "BOX #02 & #16",
      art: ART.part_power,
      en: "1kΩ + 2kΩ Resistors & 4×AA Pack",
      th: "ตัวต้านทานแบ่งแรงดันและรางถ่าน 6V",
      tipEn: "Divides 5V Echo → 3.3V safe logic & powers the servo cleanly.",
      tipTh: "ลดแรงดันขา Echo เหลือ 3.3V และจ่ายไฟแรงดีให้มอเตอร์เซอร์โว"
    },
    {
      id: "p7",
      badge: "MAKER GEAR",
      art: ART.part_servo,
      en: "SG90 360° Servo & 1N4002 Diode",
      th: "เซอร์โวมอเตอร์ 360° และไดโอดลดแรงดัน",
      tipEn: "1N4002 drops 6V battery down to safe ~5.3V and blocks reverse polarity!",
      tipTh: "ไดโอดช่วยลดไฟถ่าน 6V ลงเหลือ ~5.3V และป้องกันการต่อขั้วถ่านสลับด้าน"
    },
    {
      id: "p8",
      badge: "CRAFT GEAR",
      art: ART.part_craft,
      en: "1 Paperclip, Thick Card & Clear Tape",
      th: "คลิปหนีบกระดาษ กระดาษแข็ง และเทปใส",
      tipEn: "Unbends into a sturdy metal push-pull linkage—no hot glue needed!",
      tipTh: "ดัดคลิปหนีบกระดาษเป็นก้านดึงตัวมอนสเตอร์ได้ทันทีโดยไม่ต้องใช้ปืนกาวร้อน"
    }
  ];

  const WIRING_DATA = [
    {
      id: "w1",
      stage: 1,
      color: "#ef4444",
      htmlEn: '<strong>POWER:</strong> 4×AA (+6V) → <span class="hl-en">1N4002</span> (silver band toward Red +Rail) → <span class="pin-pill">VSYS</span>, and Battery (–) → Blue GND Rail',
      htmlTh: 'ต่อสายบวกรางถ่านผ่านไดโอด <span class="hl-th">1N4002 (หันแถบสีเงินไปทางรางบวก)</span> เข้าขา VSYS และสายลบเข้ากราวด์'
    },
    {
      id: "w2",
      stage: 1,
      color: "#0284c7",
      htmlEn: '<strong>SONAR (#13):</strong> VCC → Red +Rail | Trig → <span class="pin-pill">GP2</span> | GND → Blue GND Rail',
      htmlTh: 'ต่อไฟเลี้ยงโซนาร์เข้ารางบวก ขาสั่งยิงเสียง Trig เข้าขา <span class="hl-th">GP2</span> และ GND เข้ารางลบ'
    },
    {
      id: "w3",
      stage: 1,
      color: "#f59e0b",
      htmlEn: '<strong>DIVIDER (#02):</strong> Echo → <span class="hl-en">1kΩ</span> → <span class="pin-pill">GP3</span>, PLUS <span class="hl-en">2kΩ</span> from <span class="pin-pill">GP3</span> → Blue GND Rail',
      htmlTh: 'ขา Echo ต่อผ่าน <span class="hl-th">1kΩ เข้า GP3</span> และปักตัวต้านทาน <span class="hl-th">2kΩ จาก GP3 ลงรางลบ</span> เพื่อลดไฟเหลือ 3.3V'
    },
    {
      id: "w4",
      stage: 2,
      color: "#0ea5e9",
      htmlEn: '<strong>OLED (#11):</strong> VCC → <span class="pin-pill">3V3</span> | GND → GND | SDA → <span class="pin-pill">GP0</span> | SCL → <span class="pin-pill">GP1</span>',
      htmlTh: 'จอ OLED ใช้ไฟ <span class="hl-th">3V3</span> จากบอร์ด และต่อสายข้อมูล I2C เข้าขา <span class="hl-th">GP0 / GP1</span>'
    },
    {
      id: "w5",
      stage: 2,
      color: "#9333ea",
      htmlEn: '<strong>RGB RING (#17):</strong> 5V → Red +Rail | GND → Blue GND Rail | DI → <span class="pin-pill">GP28</span>',
      htmlTh: 'วงแหวนไฟต่อไฟจากรางบวก และต่อขาสัญญาณขาเข้า DI เข้าที่ <span class="hl-th">GP28</span>'
    },
    {
      id: "w6",
      stage: 2,
      color: "#16a34a",
      htmlEn: '<strong>BUZZER (#05):</strong> S (Signal) → <span class="pin-pill">GP15</span> | – (GND) → Blue GND Rail',
      htmlTh: 'ลำโพงเปียโซต่อขาสัญญาณ S เข้า <span class="hl-th">GP15</span> และขาลบเข้ารางกราวด์'
    },
    {
      id: "w7",
      stage: 2,
      color: "#ea580c",
      htmlEn: '<strong>SG90 SERVO:</strong> Red wire → Red +Rail | Brown wire → Blue GND Rail | Orange wire → <span class="pin-pill">GP16</span>',
      htmlTh: 'เซอร์โวสายสีแดงเข้ารางบวก สายสีน้ำตาลเข้ารางลบ และสายสัญญาณสีส้มเข้า <span class="hl-th">GP16</span>'
    }
  ];

  // ---------- 3 "Understand-to-Unlock" Checkpoints ----------
  const CHECKPOINTS = [
    {
      id: "cp1",
      slotLabel: "Slot [1]",
      qEn: 'Look at your Stage 1 Wiring: which Pico pin sends the trigger pulse out to HC-SR04 <span class="hl-en">Trig</span>?',
      qTh: 'ดูจากผังต่อสายชุดที่ 1: ขาไหนของบอร์ดทำหน้าที่ส่งสัญญาณสั่งยิงเสียงไปที่ขา <span class="hl-th">Trig</span> ของโซนาร์?',
      options: [
        { val: "0", label: "Pin 0", ok: false, hintEn: "GP0 is used by the OLED SDA wire! Check the blue wire on HC-SR04 Trig.", hintTh: "ขา GP0 ใช้ต่อจอ OLED อยู่ค่ะ ลองดูสายสีฟ้าจากขา Trig ของโซนาร์นะคะ" },
        { val: "2", label: "Pin 2", ok: true,  hintEn: "Spot on! Trig connects to GP2 (Pin.OUT), while Echo listens on GP3!", hintTh: "ถูกต้องเลยค่ะ! ขา Trig ต่อเข้า GP2 เพื่อสั่งยิงคลื่นเสียง ส่วน GP3 รอรับเสียงสะท้อน" },
        { val: "16", label: "Pin 16", ok: false, hintEn: "GP16 drives the SG90 servo motor! Check HC-SR04 Trig.", hintTh: "ขา GP16 ใช้สั่งหมุนเซอร์โวมอเตอร์ค่ะ ลองเช็กขา Trig ของโซนาร์อีกครั้งนะคะ" }
      ]
    },
    {
      id: "cp2",
      slotLabel: "Slot [2]",
      qEn: 'Bat Sonar Physics: sound travels TO the hand AND bounces BACK (`t * 0.0343`). What must we <span class="hl-en">divide by</span> for one-way distance?',
      qTh: 'ฟิสิกส์เสียงสะท้อน: คลื่นเสียงวิ่ง <span class="hl-th">ไปชนมือแล้วเด้งกลับ</span> รวมเป็นระยะทาง 2 เที่ยว เราต้องหารด้วยเลขอะไรจึงจะได้ระยะห่างจริง?',
      options: [
        { val: "2",   label: "/ 2",   ok: true,  hintEn: "Exactly! Dividing round-trip distance by 2 gives the exact centimetres to the hand!", hintTh: "แม่นมากค่ะ! หาร 2 เพื่อตัดระยะเดินทางไป-กลับให้เหลือระยะห่างจริงถึงมือ" },
        { val: "10",  label: "/ 10",  ok: false, hintEn: "Think: how many trips does the sound wave make (there + back)?", hintTh: "ลองนึกดูนะคะ คลื่นเสียงวิ่ง 'ขาไป' + 'ขากลับ' รวมเป็นกี่เที่ยวเอ่ย?" },
        { val: "100", label: "/ 100", ok: false, hintEn: "0.0343 is already in cm/µs! We only need to halve the round-trip.", hintTh: "ค่า 0.0343 แปลงหน่วยเป็นเซนติเมตรไว้ให้แล้วค่ะ เหลือแค่หารครึ่งระยะไป-กลับเท่านั้น" }
      ]
    },
    {
      id: "cp3",
      slotLabel: "Slot [3]",
      qEn: 'Alert Condition: which condition makes Chompy pop up ONLY when a hand sneaks <span class="hl-en">closer</span> than your guard zone?',
      qTh: 'เงื่อนไขจับขโมย: ต้องเขียนเปรียบเทียบอย่างไร เจ้าชอมปี้ถึงจะดีดตัวเฉพาะตอนที่มีมือเข้ามา <span class="hl-th">ใกล้กว่าระยะเฝ้ายาม</span>?',
      options: [
        { val: "< 25", label: "< 25 cm", ok: true,  hintEn: "Awesome! '< 25' means closer than 25 cm → Intruder Alert!", hintTh: "ยอดเยี่ยมค่ะ! '< 25' แปลว่าระยะน้อยกว่า 25 ซม. (มือยื่นเข้ามาใกล้แล้ว) → ดีดตัวเตือนทันที!" },
        { val: "< 15", label: "< 15 cm", ok: true,  hintEn: "Great choice! '< 15' sets a stealthy close-range 15 cm trap!", hintTh: "เยี่ยมเลยค่ะ! '< 15' คือตั้งกับดักระยะประชิด 15 ซม. มือเกือบแตะโหลคุกกี้ปุ๊บดีดปั๊บ!" },
        { val: "> 25", label: "> 25 cm", ok: false, hintEn: "Careful! '> 25' means FARTHER than 25 cm—Chompy would scream non-stop when nobody is near!", hintTh: "ระวังนิดนึงค่ะ! '> 25' แปลว่าไกลกว่า 25 ซม. ชอมปี้จะร้องโวยวายตอนไม่มีคนอยู่เลย!" }
      ]
    }
  ];

  // ---------- Line-by-Line X-Ray Code Definitions ----------
  function getCodeLines(st) {
    const s1 = st.cpAnswers.cp1
      ? `<span class="slot-filled">${st.cpAnswers.cp1}</span>`
      : `<span class="slot-blank">[1: ? ]</span>`;
    const s2 = st.cpAnswers.cp2
      ? `<span class="slot-filled">${st.cpAnswers.cp2}</span>`
      : `<span class="slot-blank">[2: ? ]</span>`;
    const s3 = st.cpAnswers.cp3
      ? `<span class="slot-filled">${st.cpAnswers.cp3.replace("<", "&lt;")}</span>`
      : `<span class="slot-blank">[3: ? ]</span>`;

    return [
      {
        html: `<span class="kw">from</span> machine <span class="kw">import</span> Pin, PWM, I2C, time_pulse_us`,
        tag: "Hardware Toolbox",
        en: "Loads MicroPython's built-in hardware tools: digital Pins, PWM pulses (for servo & buzzer), I2C (for OLED), and microsecond stopwatch.",
        th: "ดึงเครื่องมือควบคุมฮาร์ดแวร์ของบอร์ดออกมาใช้ ทั้งขาสัญญาณดิจิทัล, คลื่น PWM, การสื่อสารจอ I2C และนาฬิกาจับเวลาไมโครวินาที"
      },
      {
        html: `<span class="kw">import</span> neopixel, ssd1306, time`,
        tag: "Display & Ring Drivers",
        en: "Imports drivers for the 12-LED RGB Ring (neopixel), the 0.91\" OLED screen (ssd1306), and time delays.",
        th: "นำเข้าไลบรารีสำหรับสั่งงานวงแหวนไฟ RGB 12 ดวง (neopixel), หน้าจอ OLED (ssd1306) และคำสั่งหน่วงเวลา"
      },
      {
        html: `trig = Pin(${s1}, Pin.OUT); echo = Pin(<span class="nm">3</span>, Pin.IN)`,
        tag: "Box #13 • HC-SR04 Sonar",
        en: "Sets GP2 as an OUTPUT mouth to fire the 40 kHz ping, and GP3 as an INPUT ear (protected by our 1kΩ + 2kΩ voltage divider!).",
        th: "ตั้งขา GP2 เป็นขาออก (OUT) เพื่อสั่งยิงเสียงโซนาร์ และขา GP3 เป็นขาเข้า (IN) รอฟังเสียงสะท้อนที่ลดแรงดันผ่านตัวต้านทานแล้ว",
        cpFocus: "cp1"
      },
      {
        html: `buz = PWM(Pin(<span class="nm">15</span>))`,
        tag: "Box #05 • Piezo Buzzer",
        en: "Wraps GP15 in Pulse-Width Modulation (PWM) so we can vibrate the piezo disc at 980 Hz to make an alarm tone.",
        th: "เปิดโหมด PWM ที่ขา GP15 เพื่อสั่งสั่นแผ่นลำโพงเปียโซด้วยความถี่ 980 Hz ให้เกิดเสียงไซเรน"
      },
      {
        html: `srv = PWM(Pin(<span class="nm">16</span>)); srv.freq(<span class="nm">50</span>)`,
        tag: "Maker Gear • SG90 Servo",
        en: "Standard hobby servos listen to 50 pulses per second (50 Hz) on GP16 to know whether to spin forward, backward, or stop.",
        th: "มอเตอร์เซอร์โวมาตรฐานจะรับคำสั่งที่ความถี่ 50 Hz บนขา GP16 เพื่อควบคุมจังหวะหมุนดึงก้านลวดหรือหยุดนิ่ง"
      },
      {
        html: `np = neopixel.NeoPixel(Pin(<span class="nm">28</span>), <span class="nm">12</span>)`,
        tag: "Box #17 • 12-LED RGB Ring",
        en: "Tells Pico that 12 smart RGB LEDs are daisy-chained onto pin GP28.",
        th: "บอกสมองกลว่ามีหลอดไฟอัจฉริยะ 12 ดวงเรียงต่อกันอยู่ที่สายสัญญาณขา GP28"
      },
      {
        html: `i2c = I2C(<span class="nm">0</span>, sda=Pin(<span class="nm">0</span>), scl=Pin(<span class="nm">1</span>))`,
        tag: "Box #11 • I2C Bus",
        en: "Starts I2C channel 0 using GP0 for Data (SDA) and GP1 for Clock (SCL).",
        th: "เปิดช่องสื่อสารความเร็วสูง I2C ชุดที่ 0 โดยใช้ขา GP0 ส่งข้อมูล (SDA) และ GP1 ส่งจังหวะนาฬิกา (SCL)"
      },
      {
        html: `oled = ssd1306.SSD1306_I2C(<span class="nm">128</span>, <span class="nm">32</span>, i2c)`,
        tag: "Box #11 • 128×32 OLED",
        en: "Creates our 128-pixel wide by 32-pixel tall OLED canvas so Chompy can show cute ASCII faces!",
        th: "สร้างกระดานวาดภาพขนาดกว้าง 128 สูง 32 พิกเซล สำหรับวาดใบหน้าเจ้าชอมปี้ขึ้นจอ"
      },
      {
        html: `<span class="kw">def</span> <span class="fn">get_cm</span>():`,
        tag: "Function • Distance Radar",
        en: "Defines a reusable function that measures and returns the distance in centimetres every time we call get_cm().",
        th: "สร้างฟังก์ชันวัดระยะทาง เพื่อให้เรียกใช้งานซ้ำได้เรื่อย ๆ ในลูปหลัก"
      },
      {
        html: `    trig.low(); time.sleep_us(<span class="nm">2</span>); trig.high(); time.sleep_us(<span class="nm">10</span>); trig.low()`,
        tag: "10-Microsecond Ping",
        en: "Pulses the Trig pin HIGH for 10 millionths of a second (10 µs), telling HC-SR04 to fire 8 ultrasonic chirps!",
        th: "ยกไฟขา Trig ขึ้นเป็น HIGH นาน 10 ไมโครวินาที เพื่อกระตุ้นให้โมดูลยิงคลื่นเสียงอัลตราโซนิกออกไป 8 ลูกคลื่น"
      },
      {
        html: `    t = time_pulse_us(echo, <span class="nm">1</span>, <span class="nm">25000</span>)`,
        tag: "Microsecond Stopwatch",
        en: "Measures how many microseconds Echo stays HIGH (with a 25,000 µs timeout so the code never freezes if nothing is in front).",
        th: "จับเวลาเป็นไมโครวินาทีว่าขา Echo ค้างสถานะ HIGH นานเท่าไหร่ (ตั้งเวลาตัดที่ 25,000 µs กันโปรแกรมค้างเมื่อไม่มีวัตถุ)"
      },
      {
        html: `    <span class="kw">return</span> <span class="nm">999</span> <span class="kw">if</span> t &lt; <span class="nm">0</span> <span class="kw">else</span> (t * <span class="nm">0.0343</span>) / ${s2}`,
        tag: "Speed of Sound Formula",
        en: "Sound travels 0.0343 cm per microsecond. Dividing by 2 converts the round-trip echo into actual distance to the hand!",
        th: "เสียงเดินทางได้ 0.0343 ซม. ต่อไมโครวินาที เมื่อคูณเวลาแล้วหาร 2 (ไป-กลับ) จะได้ระยะห่างจริงเป็นเซนติเมตร!",
        cpFocus: "cp2"
      },
      {
        html: `<span class="kw">def</span> <span class="fn">spin</span>(us, ms):`,
        tag: "Function • 360° Servo Pulse",
        en: "Spins the continuous SG90 servo for 'ms' milliseconds, then sends 1500000 ns (1.5 ms neutral pulse) to brake!",
        th: "ฟังก์ชันสั่งเซอร์โว 360° ให้หมุนดึงก้านลวดเป็นเวลาสั้น ๆ (ms) แล้วส่งค่ากลาง 1.5 มิลลิวินาทีเพื่อเบรกให้หยุดนิ่ง"
      },
      {
        html: `    srv.duty_ns(us * <span class="nm">1000</span>); time.sleep_ms(ms); srv.duty_ns(<span class="nm">1500000</span>)`,
        tag: "Servo Brake Secret",
        en: "1800 µs spins one way (pop up!), 1200 µs spins back (lie flat!), and 1500000 ns stops a 360° servo dead in its tracks.",
        th: "ค่า 1800 หมุนดึงตัวขึ้น, ค่า 1200 ผ่อนกลับลงนอน และ 1500000 ns คือจุดหยุดหมุนของเซอร์โวรุ่น 360 องศา"
      },
      {
        html: `<span class="kw">def</span> <span class="fn">mood</span>(txt, r, g):`,
        tag: "Function • Face + Lights",
        en: "Updates BOTH Chompy's OLED face text and all 12 RGB LEDs in one clean command!",
        th: "ฟังก์ชันรวมร่าง สั่งเปลี่ยนทั้งข้อความหน้ามอนสเตอร์บนจอ OLED และสีไฟวงแหวนพร้อมกันในคำสั่งเดียว"
      },
      {
        html: `    oled.fill(<span class="nm">0</span>); oled.text(txt, <span class="nm">0</span>, <span class="nm">12</span>); oled.show(); np.fill((r, g, <span class="nm">0</span>)); np.write()`,
        tag: "Screen Wipe & NeoPixel Write",
        en: "oled.fill(0) erases old letters first so text never overlaps; np.write() blasts the RGB colour out to the ring.",
        th: "ล้างหน้าจอดำด้วย fill(0) ก่อนพิมพ์ข้อความใหม่ไม่ให้ซ้อนกัน แล้วใช้ np.write() ส่งค่าสีไฟออกไปที่วงแหวนจริง"
      },
      {
        html: `up = <span class="kw">False</span>`,
        tag: "State Memory Flag",
        en: "Remembers whether Chompy is currently standing up (True) or napping flat (False) so the 360° motor doesn't keep spinning forever!",
        th: "ตัวแปรความจำคอยเช็กว่าชอมปี้ดีดตัวขึ้นไปหรือยัง มอเตอร์ 360° จะได้หมุนดึงแค่จังหวะเดียว ไม่หมุนค้างตลอดเวลา"
      },
      {
        html: `<span class="kw">while</span> <span class="kw">True</span>:`,
        tag: "Infinite Guard Loop",
        en: "Repeats Chompy's radar check forever—about 8 times every second!",
        th: "ลูปไม่รู้จบ ให้เจ้าชอมปี้ตรวจเรดาร์เฝ้าโหลขนมซ้ำไปเรื่อย ๆ ประมาณ 8 ครั้งต่อวินาที!"
      },
      {
        html: `    <span class="kw">if</span> <span class="fn">get_cm</span>() ${s3}:`,
        tag: "Intruder Trigger!",
        en: "Checks if a sneaky hand has entered Chompy's guard zone! If true, runs the alarm block right underneath.",
        th: "ตรวจว่าระยะมือน้อยกว่าโซนเฝ้ายามที่ตั้งไว้หรือไม่ ถ้าใช่ ให้เข้าสู่โหมดดีดตัวและเปิดไซเรนทันที!",
        cpFocus: "cp3"
      },
      {
        html: `        <span class="fn">mood</span>(<span class="st">"(&gt;O&lt;) HANDS OFF!"</span>, <span class="nm">90</span>, <span class="nm">0</span>)`,
        tag: "Angry Face + Red Ring",
        en: "Shows '(>O<) HANDS OFF!' on the OLED and lights all 12 RGB LEDs bright crimson red (Red=90, Green=0).",
        th: "เปลี่ยนหน้าจอเป็นหน้าดุ '(>O<) HANDS OFF!' พร้อมเปิดไฟวงแหวนสีแดงสดทั้ง 12 ดวง"
      },
      {
        html: `        <span class="kw">if not</span> up: <span class="fn">spin</span>(<span class="nm">1800</span>, <span class="nm">180</span>); up = <span class="kw">True</span>`,
        tag: "0.18s Pop-Up Jump!",
        en: "If Chompy was napping, spins the servo for 180 ms (0.18s) to yank the paperclip rod upright to 90°, then sets up = True!",
        th: "ถ้าเดิมนอนอยู่ ให้หมุนเซอร์โว 0.18 วินาทีเพื่อกระตุกก้านคลิปหนีบกระดาษให้ชอมปี้ดีดตั้งฉาก 90° แล้วจำค่า up = True"
      },
      {
        html: `        buz.freq(<span class="nm">980</span>); buz.duty_u16(<span class="nm">25000</span>); time.sleep_ms(<span class="nm">120</span>); buz.duty_u16(<span class="nm">0</span>)`,
        tag: "Piezo Siren Beep",
        en: "Plays a crisp 980 Hz warning beep for 0.12 seconds, then silences duty_u16(0) between beeps so it pulses like a real alarm!",
        th: "ส่งเสียงร้องเตือนความถี่ 980 Hz นาน 0.12 วินาที แล้วตัดเสียงเป็นจังหวะปี๊บ-ปี๊บเหมือนสัญญาณกันขโมยจริง"
      },
      {
        html: `    <span class="kw">else</span>:`,
        tag: "Coast is Clear",
        en: "Runs whenever nothing is closer than your guard distance.",
        th: "ทำงานเมื่อไม่มีมือใครยื่นเข้ามาในระยะเฝ้ายาม"
      },
      {
        html: `        <span class="kw">if</span> up: <span class="fn">spin</span>(<span class="nm">1200</span>, <span class="nm">160</span>); up = <span class="kw">False</span>`,
        tag: "Return to Nap",
        en: "If Chompy was standing up, reverses the servo (1200 µs) for 0.16s to lay him back down flat and resets up = False.",
        th: "ถ้าชอมปี้เพิ่งยืนขู่เสร็จ ให้หมุนเซอร์โวย้อนกลับ (1200) นาน 0.16 วินาทีเพื่อพับตัวลงนอนพักเหมือนเดิม"
      },
      {
        html: `        <span class="fn">mood</span>(<span class="st">"(-_-) zZz SAFE"</span>, <span class="nm">0</span>, <span class="nm">25</span>); time.sleep_ms(<span class="nm">120</span>)`,
        tag: "Sleepy Face + Soft Green",
        en: "Displays '(-_-) zZz SAFE' with a calm emerald-green glow (Green=25) and waits 0.12s before the next radar ping.",
        th: "แสดงหน้าหลับปุ๋ย '(-_-) zZz SAFE' พร้อมไฟสีเขียวอ่อนสบายตา แล้วพัก 0.12 วินาทีก่อนยิงเรดาร์รอบถัดไป"
      }
    ];
  }

  function buildRawMicroPython(st) {
    const pin = st.cpAnswers.cp1 || "2";
    const div = st.cpAnswers.cp2 || "2";
    const cond = st.cpAnswers.cp3 || "< 25";
    return [
      "from machine import Pin, PWM, I2C, time_pulse_us",
      "import neopixel, ssd1306, time",
      "",
      `trig = Pin(${pin}, Pin.OUT)`,
      "echo = Pin(3, Pin.IN)",
      "buz = PWM(Pin(15))",
      "srv = PWM(Pin(16)); srv.freq(50)",
      "np = neopixel.NeoPixel(Pin(28), 12)",
      "i2c = I2C(0, sda=Pin(0), scl=Pin(1))",
      "oled = ssd1306.SSD1306_I2C(128, 32, i2c)",
      "",
      "def get_cm():",
      "    trig.low(); time.sleep_us(2)",
      "    trig.high(); time.sleep_us(10)",
      "    trig.low()",
      "    t = time_pulse_us(echo, 1, 25000)",
      `    return 999 if t < 0 else (t * 0.0343) / ${div}`,
      "",
      "def spin(us, ms):",
      "    srv.duty_ns(us * 1000)",
      "    time.sleep_ms(ms)",
      "    srv.duty_ns(1500000)",
      "",
      "def mood(txt, r, g):",
      "    oled.fill(0); oled.text(txt, 0, 12)",
      "    oled.show()",
      "    np.fill((r, g, 0)); np.write()",
      "",
      "up = False",
      "while True:",
      `    if get_cm() ${cond}:`,
      '        mood("(>O<) HANDS OFF!", 90, 0)',
      "        if not up:",
      "            spin(1800, 180); up = True",
      "        buz.freq(980); buz.duty_u16(25000)",
      "        time.sleep_ms(120); buz.duty_u16(0)",
      "    else:",
      "        if up:",
      "            spin(1200, 160); up = False",
      '        mood("(-_-) zZz SAFE", 0, 25)',
      "    time.sleep_ms(120)"
    ].join("\n");
  }

  // ---------- Application State ----------
  const state = {
    view: "project", // starts right on Pop-Up Monster so mobile visitors can play immediately!
    search: "",
    levelFilter: "All",
    partFilter: null,
    activeTab: "sim",
    simDist: 52,
    simSound: false,
    checkedParts: {},
    craftStep: 1,
    wiringStage: 1,
    checkedWires: {},
    selectedLine: 2,
    cpAnswers: { cp1: null, cp2: null, cp3: null },
    cpFeedback: {}
  };

  // Optional gentle WebAudio 980Hz beep when Sound toggle is ON
  let audioCtx = null;
  function playPiezoBeep() {
    if (!state.simSound) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "square";
      osc.frequency.value = 980;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.11);
    } catch (_) {}
  }

  // ---------- Top-Level View & Language Handlers ----------
  const catalogView = document.getElementById("catalogView");
  const projectView = document.getElementById("projectView");
  const tabContent = document.getElementById("tabContent");

  function setView(v) {
    state.view = v;
    catalogView.style.display = v === "catalog" ? "block" : "none";
    projectView.style.display = v === "project" ? "block" : "none";
    if (v === "catalog") renderCatalog();
    else renderActiveTab();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.getElementById("openCatalogBtn").addEventListener("click", () => setView("catalog"));
  document.getElementById("brandHomeBtn").addEventListener("click", () => {
    setView(state.view === "catalog" ? "project" : "catalog");
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.body.classList.remove("lang-en-only", "lang-th-focus");
      const mode = btn.getAttribute("data-lang");
      if (mode === "en-only") document.body.classList.add("lang-en-only");
      if (mode === "th-focus") document.body.classList.add("lang-th-focus");
    });
  });

  // ---------- Catalog Search & Part Filter ----------
  function initCatalogControls() {
    const chipRow = document.getElementById("partChipRow");
    chipRow.innerHTML = ALL_FILTER_CHIPS.map(
      (c) => `<button class="part-chip" data-part="${c}" type="button">${c}</button>`
    ).join("");

    chipRow.addEventListener("click", (e) => {
      const btn = e.target.closest(".part-chip");
      if (!btn) return;
      const p = btn.getAttribute("data-part");
      state.partFilter = state.partFilter === p ? null : p;
      chipRow.querySelectorAll(".part-chip").forEach((el) => {
        el.classList.toggle("active", el.getAttribute("data-part") === state.partFilter);
      });
      renderCatalog();
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      state.search = e.target.value.trim().toLowerCase();
      renderCatalog();
    });

    document.getElementById("levelFilterRow").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      state.levelFilter = btn.getAttribute("data-level");
      document.querySelectorAll("#levelFilterRow .filter-pill").forEach((el) => {
        el.classList.toggle("active", el === btn);
      });
      renderCatalog();
    });
  }

  function renderCatalog() {
    const grid = document.getElementById("catalogGrid");
    const filtered = CATALOG.filter((item) => {
      if (state.levelFilter !== "All" && item.level !== state.levelFilter) return false;
      if (state.partFilter && !item.parts.includes(state.partFilter)) return false;
      if (state.search) {
        const hay = (
          item.titleEn + " " + item.titleTh + " " + item.descEn + " " + item.descTh + " " + item.parts.join(" ")
        ).toLowerCase();
        if (!hay.includes(state.search)) return false;
      }
      return true;
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="panel-card"><div class="en">No matching projects for that filter yet—tap "All Levels" or clear the part chip!</div><div class="th">ยังไม่พบโปรเจกต์ที่ตรงกับตัวกรองนี้ ลองกดล้างตัวกรองอุปกรณ์ด้านบนนะคะ</div></div>`;
      return;
    }

    grid.innerHTML = filtered
      .map((p) => {
        const tags = p.parts
          .map((pt) => `<span class="box-pill" style="font-size:0.8rem;">${pt}</span>`)
          .join(" ");
        return `
        <article class="proj-card ${p.ready ? "featured" : "locked"}">
          <div class="badge-row">
            <span class="lvl-badge lvl-${p.level}">${p.level.toUpperCase()}</span>
            <span style="font-size:0.86rem;font-weight:800;color:${p.ready ? "#0284c7" : "#64748b"};">
              ${p.ready ? "★ Interactive Lab Ready" : "Preview Blueprint"}
            </span>
          </div>
          <div class="en" style="font-size:1.25rem;">${p.titleEn}</div>
          <div class="th" style="margin-top:0;font-weight:800;">${p.titleTh}</div>
          <p class="en-body" style="font-size:0.96rem;font-weight:600;">${p.descEn}</p>
          <p class="th" style="font-size:0.93rem;">${p.descTh}</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin:4px 0;">${tags}</div>
          ${
            p.ready
              ? `<button class="open-btn" data-open="${p.id}" type="button">🚀 Open Interactive Project</button>`
              : `<button class="open-btn soon" type="button" disabled>Next Release in Series</button>`
          }
        </article>`;
      })
      .join("");

    grid.querySelectorAll("[data-open]").forEach((btn) => {
      btn.addEventListener("click", () => setView("project"));
    });
  }

  // ---------- Mission Tabs Navigation ----------
  function updateTabCounters() {
    const pCount = Object.values(state.checkedParts).filter(Boolean).length;
    const wCount = Object.values(state.checkedWires).filter(Boolean).length;
    const solved = Object.values(state.cpAnswers).filter(Boolean).length;

    document.getElementById("partsTabLabel").textContent = `2. Parts (${pCount}/8)`;
    document.getElementById("wiresTabLabel").textContent = `4. Wiring (${wCount}/7)`;
    document.getElementById("codeTabLabel").textContent =
      solved === 3 ? "5. Code Lab 🔓" : `5. Code (${solved}/3) 🔒`;
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    document.querySelectorAll(".m-tab").forEach((b) => {
      b.classList.toggle("active", b.getAttribute("data-tab") === tabId);
    });
    renderActiveTab();
  }

  document.getElementById("missionTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".m-tab");
    if (!btn) return;
    switchTab(btn.getAttribute("data-tab"));
  });

  // ---------- Live Simulator SVG Builder ----------
  function buildLiveSimSVG(dist) {
    const alert = dist < 25;
    // Hand X slides from 590 (at 80cm) down to 430 (at 5cm)
    const handX = Math.round(420 + ((dist - 5) / 75) * 185);
    const chompyTransform = alert
      ? "translate(145, 42) rotate(0 58 145)"
      : "translate(145, 118) rotate(-78 58 145)";
    const oledText = alert ? "(>O<) HANDS OFF!" : "(-_-) zZz SAFE";
    const oledColor = alert ? "#fb7185" : "#34d399";
    const ringCol1 = alert ? "#ef4444" : "#10b981";
    const ringCol2 = alert ? "#fde047" : "#059669";
    const waveColor = alert ? "#fb7185" : "#38bdf8";

    return `
    <svg viewBox="0 0 740 310" style="width:100%;height:auto;display:block;border-radius:14px;">
      <rect width="740" height="310" rx="14" fill="#091e32"/>
      <!-- Cookie Jar Left -->
      <g transform="translate(22, 96)">
        <rect x="8" y="34" width="108" height="145" rx="24" fill="#bae6fd" fill-opacity="0.28" stroke="#7dd3fc" stroke-width="3"/>
        <circle cx="44" cy="142" r="22" fill="#d97706"/><circle cx="80" cy="144" r="22" fill="#b45309"/><circle cx="62" cy="112" r="23" fill="#f59e0b"/>
        <rect x="18" y="14" width="88" height="20" rx="8" fill="#f43f5e"/>
        <rect x="16" y="60" width="92" height="30" rx="7" fill="#fef3c7"/>
        <text x="62" y="82" text-anchor="middle" font-size="19" font-weight="900" fill="#b45309">COOKIES</text>
      </g>

      <!-- Animated Pop-Up Chompy -->
      <g transform="${chompyTransform}" style="transition: transform 0.25s cubic-bezier(.34,1.56,.64,1);">
        <path d="M 8 145 L 8 50 Q 8 8 56 8 Q 104 8 104 50 L 104 145 Z" fill="#ffffff" stroke="${alert ? "#fde047" : "#94a3b8"}" stroke-width="4"/>
        <path d="M 15 139 L 15 52 Q 15 16 56 16 Q 97 16 97 52 L 97 139 Z" fill="${alert ? "#e11d48" : "#fb7185"}"/>
        <polygon points="22,22 10,0 38,14" fill="#2dd4bf"/><polygon points="90,22 102,0 74,14" fill="#2dd4bf"/>
        <circle cx="40" cy="54" r="13" fill="#ffffff"/><circle cx="42" cy="54" r="6.5" fill="#0f172a"/>
        <circle cx="72" cy="54" r="13" fill="#ffffff"/><circle cx="70" cy="54" r="6.5" fill="#0f172a"/>
        ${
          alert
            ? `<path d="M 30 78 Q 56 112 82 78 Z" fill="#4c0519"/><polygon points="40,80 45,94 50,80" fill="#fff"/><polygon points="62,80 67,94 72,80" fill="#fff"/>`
            : `<line x1="36" y1="86" x2="76" y2="86" stroke="#4c0519" stroke-width="5" stroke-linecap="round"/>`
        }
      </g>

      ${alert ? `<text x="195" y="34" text-anchor="middle" font-size="25" font-weight="900" fill="#fde047">BOING! 90°</text>` : `<text x="210" y="138" font-size="23" font-weight="900" fill="#7dd3fc">z Z z . . .</text>`}

      <!-- Desk Breadboard + Servo + OLED + Ring + HC-SR04 -->
      <rect x="148" y="236" width="290" height="36" rx="8" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/>
      <rect x="215" y="224" width="110" height="16" rx="4" fill="#10b981"/>
      <rect x="158" y="192" width="54" height="44" rx="6" fill="#2563eb"/>

      <!-- Live OLED Screen -->
      <rect x="230" y="54" width="186" height="58" rx="9" fill="#1d4ed8" stroke="#60a5fa" stroke-width="3"/>
      <rect x="238" y="62" width="170" height="42" rx="5" fill="#020617"/>
      <text x="323" y="90" text-anchor="middle" font-family="Consolas,monospace" font-size="18" font-weight="900" fill="${oledColor}">${oledText}</text>

      <!-- Live 12-LED RGB Ring -->
      <g transform="translate(310, 128)">
        <circle cx="38" cy="38" r="34" fill="#0f172a" stroke="#475569" stroke-width="2.5"/>
        <circle cx="38" cy="11" r="5.5" fill="${ringCol1}"/><circle cx="57" cy="19" r="5.5" fill="${ringCol2}"/>
        <circle cx="65" cy="38" r="5.5" fill="${ringCol1}"/><circle cx="57" cy="57" r="5.5" fill="${ringCol2}"/>
        <circle cx="38" cy="65" r="5.5" fill="${ringCol1}"/><circle cx="19" cy="57" r="5.5" fill="${ringCol2}"/>
        <circle cx="11" cy="38" r="5.5" fill="${ringCol1}"/><circle cx="19" cy="19" r="5.5" fill="${ringCol2}"/>
      </g>

      <!-- HC-SR04 Ultrasonic Sensor Facing Right -->
      <rect x="394" y="168" width="44" height="68" rx="8" fill="#2563eb" stroke="#93c5fd" stroke-width="2.5"/>
      <circle cx="436" cy="186" r="11" fill="#e2e8f0"/><circle cx="436" cy="218" r="11" fill="#e2e8f0"/>

      <!-- Sonar Waves -->
      <path d="M 454 176 A 34 34 0 0 1 454 228" fill="none" stroke="${waveColor}" stroke-width="4" stroke-linecap="round"/>
      <path d="M 476 162 A 54 54 0 0 1 476 242" fill="none" stroke="${waveColor}" stroke-width="3.5" stroke-dasharray="7 6"/>

      <!-- Movable Sneaking Hand -->
      <g transform="translate(${handX}, 152)">
        <path d="M 135 30 L 68 30 Q 50 30 42 42 L 16 42 Q 4 42 4 52 Q 4 62 18 62 L 38 62 L 12 68 Q 2 72 4 82 Q 6 90 20 88 L 44 82 L 22 92 Q 14 98 18 106 Q 24 114 36 108 L 62 94 Q 78 100 96 92 L 135 92 Z" fill="#fed7aa" stroke="#c2410c" stroke-width="3"/>
        <rect x="102" y="22" width="38" height="78" rx="7" fill="#0284c7"/>
        <text x="64" y="12" text-anchor="middle" font-size="20" font-weight="900" fill="${alert ? "#fde047" : "#bae6fd"}">${dist} cm</text>
      </g>
    </svg>`;
  }

  // ---------- Render Active Tab ----------
  function renderActiveTab() {
    updateTabCounters();

    if (state.activeTab === "sim") {
      const isAlert = state.simDist < 25;
      tabContent.innerHTML = `
        <div class="panel-card">
          <h2>Interactive Monster Simulator</h2>
          <div class="th" style="margin-bottom:12px;">ลองเลื่อนระยะมือแอบหยิบขนมด้านล่าง เพื่อดูการทำงานของโซนาร์ จอ OLED วงแหวนไฟ และกลไกดีดตัวชอมปี้ก่อนลงมือต่อจริง!</div>

          <div class="sim-stage">
            <div id="liveSimCanvas">${buildLiveSimSVG(state.simDist)}</div>

            <div class="sim-controls">
              <div class="sim-status-row">
                <div>
                  <strong style="font-size:1.05rem;">Hand Distance (ระยะห่างของมือ):</strong>
                </div>
                <span id="simDistBadge" class="dist-readout ${isAlert ? "alert" : ""}">
                  ${state.simDist} cm • ${isAlert ? "ALERT! POP UP!" : "SAFE (Napping)"}
                </span>
              </div>

              <input id="simSlider" class="dist-slider" type="range" min="5" max="80" value="${state.simDist}" />

              <div class="sim-btn-row">
                <button class="sim-action-btn" id="btnSneak" type="button">👋 Sneak Hand In (14 cm)</button>
                <button class="sim-action-btn" id="btnRetreat" type="button" style="background:#e0f2fe;border-color:#38bdf8;color:#0369a1;">🏃 Step Back (58 cm)</button>
                <button class="sim-action-btn sound-btn" id="btnToggleSound" type="button">
                  ${state.simSound ? "🔊 Piezo Beep: ON" : "🔇 Piezo Beep: OFF"}
                </button>
              </div>
            </div>
          </div>

          <h3>3 Science Powers Inside This Build</h3>
          <div class="power-list">
            <div class="power-box">
              <div class="en">1. <span class="hl-en">Ultrasonic Echolocation</span> — Measure distance with invisible 40 kHz sound waves.</div>
              <div class="th">วัดระยะทางด้วย <span class="hl-th">คลื่นเสียงความถี่สูง 40 kHz</span> เหมือนค้างคาว โดยคำนวณเวลาที่เสียงวิ่งไปชนมือแล้วสะท้อนกลับ</div>
            </div>
            <div class="power-box amber">
              <div class="en">2. <span class="hl-en">Voltage Divider (5V → 3.3V)</span> — Protect RP2040 pins using <span class="hl-en">1kΩ + 2kΩ</span> resistors.</div>
              <div class="th"><span class="hl-th">วงจรแบ่งแรงดันไฟฟ้า</span> ลดไฟ 5V จากขา Echo ลงเหลือ 3.3V อย่างปลอดภัยก่อนเข้าชิปสมองกล</div>
            </div>
            <div class="power-box rose">
              <div class="en">3. <span class="hl-en">Crank-Slider Wire Linkage</span> — Convert rotary servo spin into a <span class="hl-en">90° pop-up jump</span>!</div>
              <div class="th"><span class="hl-th">กลไกก้านกระทุ้ง</span> ดัดคลิปหนีบกระดาษเปลี่ยนแรงหมุนมอเตอร์ให้กลายเป็นแรงดึงมอนสเตอร์ตั้งฉาก 90°!</div>
            </div>
          </div>

          <div class="next-mission-row">
            <button class="next-mission-btn" data-goto="parts" type="button">Next: Check Your 8 Parts →</button>
          </div>
        </div>
      `;

      const slider = document.getElementById("simSlider");
      const updateSim = (val, beepIfAlert) => {
        const prevAlert = state.simDist < 25;
        state.simDist = Number(val);
        const nowAlert = state.simDist < 25;
        slider.value = state.simDist;
        document.getElementById("liveSimCanvas").innerHTML = buildLiveSimSVG(state.simDist);
        const badge = document.getElementById("simDistBadge");
        badge.className = "dist-readout " + (nowAlert ? "alert" : "");
        badge.textContent = `${state.simDist} cm • ${nowAlert ? "ALERT! POP UP!" : "SAFE (Napping)"}`;
        if (nowAlert && (!prevAlert || beepIfAlert)) playPiezoBeep();
      };

      slider.addEventListener("input", (e) => updateSim(e.target.value, false));
      document.getElementById("btnSneak").addEventListener("click", () => updateSim(14, true));
      document.getElementById("btnRetreat").addEventListener("click", () => updateSim(58, false));
      document.getElementById("btnToggleSound").addEventListener("click", () => {
        state.simSound = !state.simSound;
        if (state.simSound) playPiezoBeep();
        renderActiveTab();
      });
    } else if (state.activeTab === "parts") {
      const pCount = Object.values(state.checkedParts).filter(Boolean).length;
      tabContent.innerHTML = `
        <div class="panel-card">
          <h2>What You Need on Your Desk</h2>
          <div class="th" style="margin-bottom:12px;">แตะที่การ์ดอุปกรณ์แต่ละชิ้นเมื่อหยิบวางบนโต๊ะครบแล้ว (เช็กได้ทีละชิ้นเลยค่ะ)</div>

          <div class="parts-progress">
            <span class="en">Desk Checklist: <span class="hl-en">${pCount} / 8</span> Ready</span>
            <button class="back-catalog-btn" id="checkAllPartsBtn" type="button">
              ${pCount === 8 ? "↺ Reset Checklist" : "✓ Check All 8"}
            </button>
          </div>

          <div class="parts-grid">
            ${PARTS_DATA.map((p) => {
              const ck = !!state.checkedParts[p.id];
              return `
                <div class="part-card ${ck ? "checked" : ""}" data-part-id="${p.id}">
                  <div class="part-card-top">
                    <span class="box-pill">${p.badge}</span>
                    <span class="check-circle">✓</span>
                  </div>
                  <div class="svg-frame" style="margin:4px 0;">${p.art || ""}</div>
                  <div class="en">${p.en}</div>
                  <div class="th" style="margin-top:0;">${p.th}</div>
                  <div class="part-tip">
                    <div class="en-body" style="font-size:0.92rem;font-weight:600;">${p.tipEn}</div>
                    <div class="th" style="font-size:0.9rem;">${p.tipTh}</div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>

          <div class="next-mission-row">
            <button class="next-mission-btn" data-goto="craft" type="button">Next: Build the Pop-Up Linkage →</button>
          </div>
        </div>
      `;

      tabContent.querySelectorAll("[data-part-id]").forEach((card) => {
        card.addEventListener("click", () => {
          const id = card.getAttribute("data-part-id");
          state.checkedParts[id] = !state.checkedParts[id];
          renderActiveTab();
        });
      });

      document.getElementById("checkAllPartsBtn").addEventListener("click", () => {
        const allChecked = pCount === 8;
        PARTS_DATA.forEach((p) => {
          state.checkedParts[p.id] = !allChecked;
        });
        renderActiveTab();
      });
    } else if (state.activeTab === "craft") {
      const s = state.craftStep;
      let stepBody = "";
      if (s === 1) {
        stepBody = `
          <div class="svg-frame">${ART.paperclip_diagram || ""}</div>
          <div class="en">Unbend 1 metal paperclip into an L-shaped push-pull rod (<span class="hl-en">2.5 cm + 7 cm</span>) with a tiny <span class="hl-en">3 mm Z-hook</span> at the tip. Tape the 2.5 cm arm flat behind Chompy!</div>
          <div class="th">กางคลิปหนีบกระดาษเหล็ก 1 ตัว ดัดเป็น <span class="hl-th">ก้านส่งกำลังรูปตัว L</span> (2.5 ซม. + 7 ซม.) พับปลายเป็น <span class="hl-th">ตะขอตัว Z ยาว 3 มม.</span> แล้วใช้เทปใสแปะทาบด้านหลังตัวชอมปี้โดยไม่ต้องใช้ปืนกาวร้อน</div>
        `;
      } else if (s === 2) {
        stepBody = `
          <div class="svg-frame">${ART.cutout_horn || ""}</div>
          <div class="en">Fold along the <span class="hl-en">blue dashed hinge</span> and tape the bottom flap to your desk. Slip the Z-hook into the <span class="hl-en">outer hole</span> of the white servo arm for maximum throw!</div>
          <div class="th">พับครึ่งตาม <span class="hl-th">เส้นประสีฟ้า</span> เป็นบานพับแล้วแปะฐานติดพื้นโต๊ะ จากนั้นคล้องปลายตะขอตัว Z เข้าที่ <span class="hl-th">รูริมสุด</span> ของแขนพลาสติกเซอร์โว</div>
        `;
      } else {
        stepBody = `
          <div class="svg-frame">${ART.popup_states || ""}</div>
          <div class="en"><span class="hl-en">360° Continuous Servo Secret:</span> Tape a small folded <span class="hl-en">cardboard stopper</span> behind Chompy so a short <span class="hl-en">0.18-second</span> spin pulls him upright to 90° cleanly every single time!</div>
          <div class="th">เคล็ดลับเซอร์โว 360°: แปะกระดาษแข็งพับเป็น <span class="hl-th">เสากั้นด้านหลัง</span> เมื่อสั่งหมุนสั้น ๆ <span class="hl-th">0.18 วินาที</span> ตัวชอมปี้จะดีดตั้งฉาก 90° เป๊ะทุกครั้ง!</div>
        `;
      }

      tabContent.innerHTML = `
        <div class="panel-card">
          <h2>Craft the Pop-Up Monster Mechanism</h2>
          <div class="th" style="margin-bottom:12px;">กดเลือกดูทีละขั้นตอน ภาพขนาดใหญ่เห็นจุดพับและจุดคล้องลวดชัดเจนค่ะ</div>

          <div class="step-switcher">
            <button class="step-btn ${s === 1 ? "active" : ""}" data-cstep="1" type="button">Step 1: Paperclip Rod</button>
            <button class="step-btn ${s === 2 ? "active" : ""}" data-cstep="2" type="button">Step 2: Cut &amp; Servo Hole</button>
            <button class="step-btn ${s === 3 ? "active" : ""}" data-cstep="3" type="button">Step 3: 90° Pop-Up Test</button>
          </div>

          ${stepBody}

          <div class="next-mission-row">
            <button class="next-mission-btn" data-goto="wiring" type="button">Next: Breadboard Hookup Guide →</button>
          </div>
        </div>
      `;

      tabContent.querySelectorAll("[data-cstep]").forEach((b) => {
        b.addEventListener("click", () => {
          state.craftStep = Number(b.getAttribute("data-cstep"));
          renderActiveTab();
        });
      });
    } else if (state.activeTab === "wiring") {
      const stg = state.wiringStage;
      const rows = WIRING_DATA.filter((w) => w.stage === stg);

      tabContent.innerHTML = `
        <div class="panel-card">
          <h2>Interactive Breadboard Wiring Map</h2>
          <div class="th" style="margin-bottom:12px;">แบ่งการต่อสายเป็น 2 ช่วงไม่ให้ลายตา — เสียบสายเส้นไหนเสร็จแล้วแตะติ๊กถูกได้เลยค่ะ!</div>

          <div class="step-switcher">
            <button class="step-btn ${stg === 1 ? "active" : ""}" data-wstage="1" type="button">Stage 1: Power, 1N4002 &amp; Sonar</button>
            <button class="step-btn ${stg === 2 ? "active" : ""}" data-wstage="2" type="button">Stage 2: OLED, Ring, Buzzer &amp; Servo</button>
          </div>

          <div class="svg-frame">${stg === 1 ? ART.hookup_1 : ART.hookup_2}</div>

          <div class="wire-checklist">
            ${rows
              .map((w) => {
                const done = !!state.checkedWires[w.id];
                return `
                <div class="wire-row ${done ? "done" : ""}" data-wire-id="${w.id}" style="border-left-color:${w.color};">
                  <span class="check-circle" style="${done ? "background:#10b981;border-color:#059669;color:#fff;" : ""}">✓</span>
                  <div style="flex:1;">
                    <div class="en">${w.htmlEn}</div>
                    <div class="th">${w.htmlTh}</div>
                  </div>
                </div>`;
              })
              .join("")}
          </div>

          ${
            stg === 1
              ? `<div class="svg-frame" style="margin-top:18px;">${ART.sonar_diagram || ""}</div>`
              : ""
          }

          <div class="next-mission-row">
            ${
              stg === 1
                ? `<button class="next-mission-btn" id="toStage2Btn" type="button">Next: Stage 2 Wiring →</button>`
                : `<button class="next-mission-btn" data-goto="code" type="button">Next: Interactive Code Lab 🧠 →</button>`
            }
          </div>
        </div>
      `;

      tabContent.querySelectorAll("[data-wstage]").forEach((b) => {
        b.addEventListener("click", () => {
          state.wiringStage = Number(b.getAttribute("data-wstage"));
          renderActiveTab();
        });
      });

      const s2Btn = document.getElementById("toStage2Btn");
      if (s2Btn) {
        s2Btn.addEventListener("click", () => {
          state.wiringStage = 2;
          renderActiveTab();
          window.scrollTo({ top: 120, behavior: "smooth" });
        });
      }

      tabContent.querySelectorAll("[data-wire-id]").forEach((row) => {
        row.addEventListener("click", () => {
          const id = row.getAttribute("data-wire-id");
          state.checkedWires[id] = !state.checkedWires[id];
          renderActiveTab();
        });
      });
    } else if (state.activeTab === "code") {
      const solvedCount = Object.values(state.cpAnswers).filter(Boolean).length;
      const unlocked = solvedCount === 3;
      const lines = getCodeLines(state);
      const activeLine = lines[state.selectedLine] || lines[0];

      tabContent.innerHTML = `
        <div class="panel-card">
          <h2>Understand-to-Unlock Code Lab</h2>
          <div class="en">Explore how every line works, then solve the <span class="hl-en">3 Engineer Checkpoints</span> below to fill in the code slots and unlock <span class="hl-en">Copy Code</span>!</div>
          <div class="th" style="margin-bottom:14px;">แตะบรรทัดไหนในโค้ดก็ได้เพื่ออ่านคำอธิบายรายบรรทัด และตอบคำถามความเข้าใจ <span class="hl-th">3 จุดสำคัญ</span> เพื่อเติมโค้ดให้สมบูรณ์ก่อนปลดล็อกปุ่ม Copy ค่ะ!</div>

          <div class="unlock-banner ${unlocked ? "unlocked" : ""}">
            <div>
              <div class="en">${
                unlocked
                  ? "🔓 All 3 Checkpoints Mastered! Full MicroPython Code Unlocked!"
                  : `🔒 Understand-to-Unlock Progress: ${solvedCount} / 3 Checkpoints Solved`
              }</div>
              <div class="th" style="margin-top:2px;">${
                unlocked
                  ? "เข้าใจหัวใจของวงจรและโค้ดครบทั้ง 3 จุดแล้ว! กดปุ่ม Copy ด้านล่างไปวางใน Thonny ได้เลยค่ะ"
                  : "เติมช่องว่างสีส้ม [1], [2], [3] ด้านล่างให้ครบก่อน ปุ่มก๊อปปี้โค้ดเต็มจึงจะเปิดใช้งานค่ะ"
              }</div>
            </div>
          </div>

          <!-- 3 Interactive Checkpoints -->
          <div class="checkpoints-grid" id="checkpointsArea">
            ${CHECKPOINTS.map((cp, idx) => {
              const ans = state.cpAnswers[cp.id];
              const fb = state.cpFeedback[cp.id];
              return `
                <div class="cp-card ${ans ? "solved" : ""}" id="card_${cp.id}">
                  <div class="cp-head">
                    <span>CHECKPOINT ${idx + 1} • ${cp.slotLabel}</span>
                    <span>${ans ? "✓ Solved" : "Required"}</span>
                  </div>
                  <div class="en" style="font-size:0.98rem;">${cp.qEn}</div>
                  <div class="th" style="font-size:0.94rem;">${cp.qTh}</div>
                  <div class="cp-options">
                    ${cp.options
                      .map((opt) => {
                        let cls = "";
                        if (ans === opt.val) cls = "correct";
                        else if (fb && fb.picked === opt.val && !opt.ok) cls = "wrong";
                        return `<button class="cp-opt ${cls}" data-cp="${cp.id}" data-val="${opt.val}" type="button">${opt.label}</button>`;
                      })
                      .join("")}
                  </div>
                  ${
                    fb
                      ? `<div class="cp-feedback">
                          <div class="en" style="font-size:0.92rem;color:${fb.ok ? "#065f46" : "#9f1239"};">${fb.en}</div>
                          <div class="th" style="font-size:0.9rem;">${fb.th}</div>
                        </div>`
                      : ""
                  }
                </div>
              `;
            }).join("")}
          </div>

          <!-- Tap-a-Line Interactive Code Viewer + Sticky X-Ray Card -->
          <h3>Tap Any Line of Code for X-Ray Explanation 👇</h3>
          <div class="code-lab-layout">
            <div class="code-box" id="codeLinesBox">
              ${lines
                .map(
                  (ln, i) => `
                <div class="code-line ${i === state.selectedLine ? "selected" : ""}" data-line="${i}">
                  <span class="ln-num">${i + 1}</span>
                  <span>${ln.html}</span>
                </div>`
                )
                .join("")}
            </div>

            <aside class="xray-panel" id="xrayPanel">
              <span class="xray-tag">🔍 LINE ${state.selectedLine + 1} • ${activeLine.tag}</span>
              <div class="en" style="margin-bottom:8px;">${activeLine.en}</div>
              <div class="th">${activeLine.th}</div>
            </aside>
          </div>

          <!-- Copy & Download Bar -->
          <div class="copy-bar">
            <button class="copy-btn ${unlocked ? "ready" : "locked"}" id="copyCodeBtn" type="button">
              ${
                unlocked
                  ? "📋 Copy Complete MicroPython Code (main.py)"
                  : `🔒 Solve ${3 - solvedCount} More Checkpoint(s) to Unlock Copy`
              }
            </button>
            <button class="dl-btn" id="dlCodeBtn" type="button" ${unlocked ? "" : "disabled"}>
              ⬇ Download main.py
            </button>
          </div>
        </div>

        <!-- Remix Missions Card -->
        <div class="panel-card">
          <h2>Playful Remix Missions!</h2>
          <div class="power-list">
            <div class="power-box">
              <div class="en">1. Raid Counter Screen (<span class="hl-en">Box #11 OLED</span>) — Add <span class="hl-en">count += 1</span> on every pop-up raid!</div>
              <div class="th">เพิ่ม <span class="hl-th">ตัวแปรนับจำนวนครั้ง</span> ที่จับคนแอบหยิบขนมแล้วโชว์สถิติบนหน้าจอ OLED!</div>
            </div>
            <div class="power-box green">
              <div class="en">2. VIP Pass Button (<span class="hl-en">Box #18</span>) — Wire a pushbutton to <span class="hl-en">GP14</span> for a 10-second owner pause!</div>
              <div class="th">ต่อปุ่มกดเข้าขา <span class="hl-th">GP14</span> เป็นปุ่มลับกดพักเวรชอมปี้ 10 วินาทีตอนเราจะหยิบขนมกินเอง!</div>
            </div>
            <div class="power-box amber">
              <div class="en">3. Real Monster Roar (<span class="hl-en">Box #21</span>) — Swap buzzer for the <span class="hl-en">ISD1820</span> Voice Recorder module!</div>
              <div class="th">เปลี่ยนบัซเซอร์เป็น <span class="hl-th">โมดูลอัดเสียง Box #21</span> แล้วอัดเสียงคำรามมอนสเตอร์ด้วยตัวเองเลย!</div>
            </div>
          </div>
        </div>
      `;

      // Checkpoint option clicks
      tabContent.querySelectorAll("[data-cp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cpId = btn.getAttribute("data-cp");
          const val = btn.getAttribute("data-val");
          const cpObj = CHECKPOINTS.find((c) => c.id === cpId);
          const optObj = cpObj.options.find((o) => o.val === val);
          state.cpFeedback[cpId] = {
            picked: val,
            ok: optObj.ok,
            en: optObj.hintEn,
            th: optObj.hintTh
          };
          if (optObj.ok) {
            state.cpAnswers[cpId] = val;
          }
          renderActiveTab();
        });
      });

      // Code line X-Ray clicks
      tabContent.querySelectorAll("[data-line]").forEach((row) => {
        row.addEventListener("click", () => {
          const idx = Number(row.getAttribute("data-line"));
          state.selectedLine = idx;
          const ln = lines[idx];
          if (ln.cpFocus && !state.cpAnswers[ln.cpFocus]) {
            const targetCard = document.getElementById("card_" + ln.cpFocus);
            if (targetCard) targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
          }
          renderActiveTab();
        });
      });

      // Copy & Download button actions
      document.getElementById("copyCodeBtn").addEventListener("click", async (e) => {
        if (!unlocked) {
          document.getElementById("checkpointsArea").scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        const code = buildRawMicroPython(state);
        try {
          await navigator.clipboard.writeText(code);
          e.currentTarget.textContent = "✅ Copied main.py! Paste into Thonny & Run!";
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = code;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          e.currentTarget.textContent = "✅ Copied main.py! Paste into Thonny & Run!";
        }
      });

      const dlBtn = document.getElementById("dlCodeBtn");
      if (dlBtn) {
        dlBtn.addEventListener("click", () => {
          if (!unlocked) return;
          const blob = new Blob([buildRawMicroPython(state)], { type: "text/x-python;charset=utf-8" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "main.py";
          a.click();
          URL.revokeObjectURL(url);
        });
      }
    }

    // Bind any "Next Mission" buttons
    tabContent.querySelectorAll("[data-goto]").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchTab(btn.getAttribute("data-goto"));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  initCatalogControls();
  renderActiveTab();
})();

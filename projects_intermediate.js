window.PROJECTS_INTERMEDIATE = [
  {
    "id": "I-01",
    "level": "Intermediate",
    "isFlagshipChompy": true,
    "coverPill": "Pop-Up Monster",
    "titleEn": "Snack-Guard Pop-Up Monster!",
    "titleTh": "เจ้ามอนสเตอร์ป๊อปอัปเฝ้าคลังขนม!",
    "theme": "popup-monster",
    "oledPreview": "(> O <)!",
    "callout": "BUSTED!",
    "introEn": "Build <span class=\"hl-en\">Chompy</span>—a cheeky robot monster who naps beside your cookies and <span class=\"hl-en\">JUMPS UP</span> when sneaky hands come close!",
    "introTh": "ประดิษฐ์ <span class=\"hl-th\">\"เจ้าชอมปี้\"</span> หุ่นยนต์มอนสเตอร์จอมกวนที่แกล้งหลับเฝ้าขนม และ <span class=\"hl-th\">ดีดตัวป๊อปอัป</span> พร้อมร้องเตือนทันทีที่มีมือแอบย่องเข้ามาใกล้!",
    "buddyEn": "\"Hi Maker! I'm <span class=\"hl-en\">Bit-Bot</span>. Let's combine your sensor modules with an <span class=\"hl-en\">SG90 servo</span>!\"",
    "buddyTh": "\"สวัสดีนักประดิษฐ์! เราชื่อบิตบอท มาจับคู่โมดูลเซนเซอร์เข้ากับ <span class=\"hl-th\">เซอร์โว SG90</span> กันเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Ultrasonic Echolocation</span> — Measure distance with 40 kHz waves.",
        "th": "วัดระยะทางด้วย <span class=\"hl-th\">คลื่นเสียงความถี่สูง 40 kHz</span> เหมือนค้างคาว"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Voltage Divider</span> — Step 5V Echo down to 3.3V (1kΩ + 2kΩ).",
        "th": "<span class=\"hl-th\">วงจรแบ่งแรงดันไฟฟ้า</span> ลดไฟ 5V เหลือ 3.3V อย่างปลอดภัย"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Linkage Mechanics</span> — Turn motor spin into a 90° pop-up jump!",
        "th": "<span class=\"hl-th\">กลไกก้านกระทุ้ง</span> เปลี่ยนแรงหมุนมอเตอร์เป็นแรงดึงป๊อปอัป 90°!"
      }
    ],
    "parts": [
      "b01",
      "b13",
      "b11",
      "b17",
      "b05",
      "b02",
      "b16",
      "servo",
      "craft"
    ],
    "concept": {
      "inLabel": "HC-SR04 #13",
      "inSub": "โซนาร์ < 25 ซม.",
      "mcuLabel": "RP2040-S",
      "mcuSub": "สั่งจอ+ไฟ+มอเตอร์",
      "outLabel": "SG90 + Ring",
      "outSub": "ดีดตัว 90° + ไซเรน",
      "formula": "cm = (Time_us × 0.0343) ÷ 2"
    },
    "conceptEn": "Speaker <span class=\"hl-en\">\"T\"</span> fires an ultrasonic <span class=\"hl-en\">40 kHz</span> ping. When a hand steps closer than <span class=\"hl-en\">25 cm</span>, the echo bounces back into microphone <span class=\"hl-en\">\"R\"</span>!",
    "conceptTh": "ลำโพงข้าง \"T\" ยิงคลื่นเสียงความถี่สูง 40 kHz ออกไป เมื่อมีมือยื่นเข้ามาใกล้กว่า <span class=\"hl-th\">25 ซม.</span> <span class=\"hl-th\">เสียงสะท้อน (Echo)</span> จะเด้งกลับเข้าไมโครโฟนข้าง \"R\"!",
    "gogglesEn": "<span class=\"hl-en\">Clear tape</span> holds the 2.5 cm paperclip arm flat behind Chompy—zero hot glue needed!",
    "gogglesTh": "ใช้แค่ <span class=\"hl-th\">เทปใส</span> แปะทาบก้านส่วน 2.5 ซม. ไว้ด้านหลังตัวชอมปี้ได้เลย ไม่ต้องใช้ปืนกาวร้อน!",
    "sim": {
      "labelEn": "Test Chompy's Radar (5 – 75 cm):",
      "labelTh": "ลองเลื่อนระยะมือเล่นดูได้เลยค่ะ ถ้าน้อยกว่า 25 ซม. เจ้าชอมปี้จะดีดตัวพร้อมร้องเตือน!",
      "min": 5,
      "max": 75,
      "init": 55,
      "unit": "cm",
      "cut": 25,
      "op": "<",
      "btnA": "👋 Sneak Hand (12 cm)",
      "valA": 12,
      "btnB": "🏃 Step Back (55 cm)",
      "valB": 55,
      "alertTxt": "BOING! 90° POP UP! (>O<) HANDS OFF!",
      "safeTxt": "Napping Flat (-_-) zZz SAFE"
    },
    "hookupModules": [
      {
        "name": "SONAR #13",
        "pin": "GP2 / GP3",
        "picoPin": "GP2/3",
        "color": "#0284c7"
      },
      {
        "name": "OLED + RING",
        "pin": "GP0/1/28",
        "picoPin": "GP0/1/28",
        "color": "#9333ea"
      },
      {
        "name": "SG90 + BUZ",
        "pin": "GP16 / GP15",
        "picoPin": "GP15/16",
        "color": "#ea580c"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● POWER: 4×AA (+6V) → <span class=\"hl-en\">1N4002</span> (silver band to +Rail) → <span class=\"pin-hl\">VSYS</span> | (–) → GND"
      },
      {
        "cls": "wire-line",
        "txt": "● SONAR (#13): VCC → Red +Rail | Trig → <span class=\"pin-hl\">GP2</span> | GND → Blue GND Rail"
      },
      {
        "cls": "wire-amber",
        "txt": "● DIVIDER (#02): Echo → 1kΩ → <span class=\"pin-hl\">GP3</span>, plus 2kΩ from <span class=\"pin-hl\">GP3</span> → Blue GND Rail"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB RING (#17): 5V → Red +Rail | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● BUZZER (#05): S (Signal) → <span class=\"pin-hl\">GP15</span> | – (GND) → Blue GND Rail"
      },
      {
        "cls": "wire-orange",
        "txt": "● SG90 SERVO: Red → Red +Rail | Brown → GND | Orange → <span class=\"pin-hl\">GP16</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Pin Match",
        "qEn": "Look at Hookup (1/2) above: which pin fires HC-SR04 <span class=\"hl-en\">Trig</span>?",
        "qTh": "ดูผังต่อสายชุดที่ 1 ด้านบน: ขาไหนสั่งยิงเสียงออกไปที่ขา <span class=\"hl-th\">Trig</span>?",
        "opts": [
          {
            "v": "0",
            "lbl": "Pin 0",
            "ok": false,
            "en": "GP0 is OLED SDA! Trace the blue Trig wire.",
            "th": "ขา GP0 ใช้ต่อจอ OLED ค่ะ ลองไล่สายสีฟ้าจากขา Trig นะคะ"
          },
          {
            "v": "2",
            "lbl": "Pin 2",
            "ok": true,
            "en": "Spot on! Trig connects to GP2!",
            "th": "ถูกต้องเลยค่ะ! ขา Trig ต่อเข้าที่ขา GP2"
          },
          {
            "v": "16",
            "lbl": "Pin 16",
            "ok": false,
            "en": "GP16 controls the SG90 servo!",
            "th": "ขา GP16 ใช้สั่งหมุนเซอร์โวค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Echo Physics",
        "qEn": "Sound travels TO the hand and BACK. <span class=\"hl-en\">Divide by</span> what for 1-way distance?",
        "qTh": "เสียงวิ่ง <span class=\"hl-th\">ไปชนมือแล้วเด้งกลับ</span> (2 เที่ยว) ต้องหารด้วยเลขอะไร?",
        "opts": [
          {
            "v": "2",
            "lbl": "/ 2",
            "ok": true,
            "en": "Yes! Halving the round-trip gives exact cm!",
            "th": "แม่นมากค่ะ! หาร 2 เพื่อให้เหลือระยะทางขาเดียวถึงมือ"
          },
          {
            "v": "10",
            "lbl": "/ 10",
            "ok": false,
            "en": "Count the trips: Out (1) + Back (2)!",
            "th": "นับจำนวนเที่ยวดูนะคะ: ขาไป (1) + ขากลับ (2) ค่ะ"
          },
          {
            "v": "100",
            "lbl": "/ 100",
            "ok": false,
            "en": "0.0343 is already in cm/µs! Just halve it.",
            "th": "0.0343 เป็นหน่วยซม.อยู่แล้วค่ะ แค่หารครึ่งระยะไป-กลับ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Guard Zone",
        "qEn": "Pop up ONLY when a hand sneaks <span class=\"hl-en\">closer</span> than your guard distance:",
        "qTh": "ให้ชอมปี้ดีดตัวเฉพาะเมื่อมือเข้ามา <span class=\"hl-th\">ใกล้กว่าระยะเฝ้ายาม</span>:",
        "opts": [
          {
            "v": "< 25",
            "lbl": "< 25 cm",
            "ok": true,
            "en": "Awesome! Closer than 25 cm → POP UP!",
            "th": "เยี่ยมเลยค่ะ! น้อยกว่า 25 ซม. → ดีดตัวร้องเตือนทันที!"
          },
          {
            "v": "< 15",
            "lbl": "< 15 cm",
            "ok": true,
            "en": "Cool! Sneaky 15 cm close-range trap!",
            "th": "เท่มากค่ะ! ตั้งกับดักระยะประชิด 15 ซม.!"
          },
          {
            "v": "> 25",
            "lbl": "> 25 cm",
            "ok": false,
            "en": "'> 25' means FARTHER than 25 cm—he'd scream when nobody is there!",
            "th": "'> 25' แปลว่าไกลกว่า 25 ซม. ชอมปี้จะร้องตอนไม่มีคนอยู่นะคะ!"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C, time_pulse_us",
        "en": "Loads Pico's hardware tools: digital Pins, PWM pulses, I2C screen bus, and microsecond timer.",
        "th": "ดึงเครื่องมือสั่งงานบอร์ด ทั้งขาสัญญาณ Pin, คลื่น PWM, จอ I2C และตัวจับเวลาไมโครวินาที"
      },
      {
        "c": "import neopixel, ssd1306, time",
        "en": "Imports drivers for the 12-LED RGB Ring (neopixel), OLED screen (ssd1306), and delays.",
        "th": "นำเข้าชุดคำสั่งควบคุมวงแหวนไฟ 12 ดวง (neopixel), จอ OLED (ssd1306) และคำสั่งหน่วงเวลา"
      },
      {
        "c": "trig = Pin({{1}}, Pin.OUT); echo = Pin(3, Pin.IN)",
        "en": "GP2 fires the 40 kHz ultrasonic ping out; GP3 listens for the 3.3V echo coming back!",
        "th": "ตั้งขา GP2 เป็นขาออกสั่งยิงคลื่นเสียง และ GP3 เป็นขาเข้ารอรับเสียงสะท้อนที่ลดแรงดันแล้ว",
        "cp": "cp1"
      },
      {
        "c": "buz = PWM(Pin(15))",
        "en": "Connects the KY-006 piezo buzzer on GP15 to PWM so we can play a 980 Hz alarm tone.",
        "th": "เปิดโหมด PWM ที่ขา GP15 เพื่อสั่งสั่นลำโพงเปียโซสร้างเสียงไซเรนเตือนภัย"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50)",
        "en": "Servos listen to 50 pulses per second (50 Hz) on GP16 to spin or stop.",
        "th": "ตั้งความถี่มาตรฐานเซอร์โว 50 Hz บนขา GP16 เพื่อสั่งหมุนดึงก้านลวด"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Sets up all 12 addressable RGB LEDs on single data pin GP28.",
        "th": "ตั้งค่าหลอดไฟอัจฉริยะ RGB ทั้ง 12 ดวงที่ต่อพ่วงบนสายสัญญาณขา GP28"
      },
      {
        "c": "i2c = I2C(0, sda=Pin(0), scl=Pin(1))",
        "en": "Opens I2C bus 0 on GP0 (Data) and GP1 (Clock) for the OLED screen.",
        "th": "เปิดช่องสื่อสาร I2C ที่ขา GP0 (ข้อมูล) และ GP1 (สัญญาณนาฬิกา) สำหรับจอภาพ"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, i2c)",
        "en": "Creates our 128×32 pixel screen canvas to draw Chompy's cute expressions!",
        "th": "สร้างหน้าจอกว้าง 128 สูง 32 พิกเซล สำหรับแสดงสีหน้าเจ้าชอมปี้"
      },
      {
        "c": "def get_cm():",
        "en": "Reusable radar function that returns the hand distance in centimetres.",
        "th": "ฟังก์ชันเรดาร์วัดระยะทาง คืนค่ากลับมาเป็นหน่วยเซนติเมตร"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Fires a tiny 10-microsecond HIGH trigger pulse to launch the sonar wave!",
        "th": "ส่งสัญญาณไฟ HIGH สั้น ๆ 10 ไมโครวินาที เพื่อสั่งยิงคลื่นเสียงอัลตราโซนิกออกไป"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 25000)",
        "en": "Counts microseconds while Echo is HIGH (25,000 µs timeout prevents freezing).",
        "th": "จับเวลาเป็นไมโครวินาทีตอนขา Echo รับเสียงสะท้อน (มีตัวตัดเวลา 25,000 µs กันค้าง)"
      },
      {
        "c": "    return 999 if t < 0 else (t * 0.0343) / {{2}}",
        "en": "Multiplies time by speed of sound (0.0343 cm/µs) and divides by 2 for one-way distance!",
        "th": "เอาเวลาคูณความเร็วเสียง 0.0343 แล้วหาร 2 (ตัดระยะไป-กลับ) ได้ระยะห่างจริงเป็นซม.!",
        "cp": "cp2"
      },
      {
        "c": "def spin(us, ms):",
        "en": "Spins the 360° servo for 'ms' milliseconds, then sends 1500000 ns neutral brake!",
        "th": "ฟังก์ชันหมุนเซอร์โว 360° ตามเวลาที่กำหนด แล้วส่งสัญญาณกลาง 1500000 ns เพื่อเบรกให้หยุด"
      },
      {
        "c": "    srv.duty_ns(us * 1000); time.sleep_ms(ms); srv.duty_ns(1500000)",
        "en": "1800 spins up, 1200 spins back down, and 1500000 stops the motor cleanly.",
        "th": "1800 หมุนดึงตัวชอมปี้ขึ้น, 1200 ผ่อนกลับลงนอน และ 1500000 สั่งหยุดหมุนทันที"
      },
      {
        "c": "def mood(txt, r, g):",
        "en": "Helper function that updates both the OLED face and RGB Ring colour together!",
        "th": "ฟังก์ชันเปลี่ยนข้อความใบหน้าบนจอ OLED พร้อมเปลี่ยนสีวงแหวนไฟในคำสั่งเดียว"
      },
      {
        "c": "    oled.fill(0); oled.text(txt, 0, 12); oled.show(); np.fill((r, g, 0)); np.write()",
        "en": "Clears old pixels with fill(0), draws new face text, and blasts RGB colour to all 12 LEDs.",
        "th": "ล้างจอดำก่อนวาดข้อความใหม่ไม่ให้ตัวอักษรซ้อนกัน แล้วส่งสีไฟออกหลอดทั้ง 12 ดวง"
      },
      {
        "c": "up = False",
        "en": "Memory flag! Remembers if Chompy is already popped up so the 360° servo spins only once.",
        "th": "ตัวแปรจำสถานะว่าชอมปี้ดีดตัวขึ้นหรือยัง มอเตอร์ 360° จะได้ไม่หมุนดึงซ้ำค้างตลอดเวลา"
      },
      {
        "c": "while True:",
        "en": "Main loop that guards your snack jar non-stop!",
        "th": "ลูปหลักที่คอยตรวจเฝ้าโหลขนมซ้ำไปเรื่อย ๆ ไม่หยุดพัก!"
      },
      {
        "c": "    if get_cm() {{3}}:",
        "en": "Checks if a sneaky hand came closer than your guard threshold!",
        "th": "เช็กว่ามีมือยื่นเข้ามาใกล้กว่าระยะเฝ้ายามที่เราตั้งไว้หรือไม่!",
        "cp": "cp3"
      },
      {
        "c": "        mood(\"(>O<) HANDS OFF!\", 90, 0)",
        "en": "Shows angry face '(>O<) HANDS OFF!' and flashes the RGB ring bright red!",
        "th": "โชว์หน้าดุ '(>O<) HANDS OFF!' บนจอ OLED พร้อมเปิดไฟวงแหวนสีแดงสด!"
      },
      {
        "c": "        if not up: spin(1800, 180); up = True",
        "en": "Yanks the paperclip linkage for 0.18s so Chompy pops upright to 90°!",
        "th": "สั่งเซอร์โวดึงก้านลวด 0.18 วินาที ให้ชอมปี้ดีดตัวตั้งฉาก 90° แล้วจำสถานะ up = True!"
      },
      {
        "c": "        buz.freq(980); buz.duty_u16(25000); time.sleep_ms(120); buz.duty_u16(0)",
        "en": "Beeps a 980 Hz siren pulse for 0.12s!",
        "th": "ส่งเสียงร้องเตือนความถี่ 980 Hz เป็นจังหวะปี๊บ-ปี๊บ!"
      },
      {
        "c": "    else:",
        "en": "When the hand retreats safely outside the guard zone...",
        "th": "เมื่อมือถอยออกไปพ้นระยะเฝ้ายามแล้ว..."
      },
      {
        "c": "        if up: spin(1200, 160); up = False",
        "en": "Gently lowers Chompy back down flat to nap again!",
        "th": "หมุนเซอร์โวย้อนกลับ 0.16 วินาที พับตัวชอมปี้ลงกลับไปนอนพักเหมือนเดิม"
      },
      {
        "c": "        mood(\"(-_-) zZz SAFE\", 0, 25); time.sleep_ms(120)",
        "en": "Shows sleepy face '(-_-) zZz SAFE' with calm green LEDs.",
        "th": "ขึ้นหน้าหลับปุ๋ย '(-_-) zZz SAFE' พร้อมไฟสีเขียวสบายตา"
      }
    ],
    "states": {
      "aTop": "SAFE (> 25 cm)",
      "aScreen": "( - _ - ) zZz",
      "aEn": "Green Ring • Quiet",
      "aTh": "ไฟสีเขียว • ชอมปี้นอนพัก",
      "bTop": "ALERT! (< 25 cm)",
      "bScreen": "(> O <) HANDS OFF!",
      "bEn": "Red Flash • POP UP!",
      "bTh": "ไฟแดงไซเรน • ดีดตัวงับ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Stuck at <span class=\"hl-en\">999 cm</span>? Check 1kΩ + 2kΩ on GP3 and VCC on Red +Rail.",
        "th": "เช็ก <span class=\"hl-th\">ตัวต้านทานที่ขา GP3</span> และสายไฟเลี้ยง VCC ของเซนเซอร์โซนาร์"
      },
      {
        "color": "rose",
        "en": "2. Servo twitches or reversed? Turn ON 4×AA, share <span class=\"hl-en\">GND</span>, swap <span class=\"hl-en\">1800 ↔ 1200</span>.",
        "th": "เปิดสวิตช์รางถ่าน <span class=\"hl-th\">เชื่อม GND ร่วมกัน</span> และสลับเลข 1800 กับ 1200 หากหมุนกลับด้าน"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Raid Counter (<span class=\"hl-en\">Box #11 OLED</span>) — Add <span class=\"hl-en\">count += 1</span> on every pop-up raid!",
        "th": "เพิ่ม <span class=\"hl-th\">ตัวแปรนับจำนวนครั้ง</span> ที่จับคนแอบหยิบขนมแล้วแสดงผลบนหน้าจอ OLED!"
      },
      {
        "color": "green",
        "en": "2. VIP Pass Button (<span class=\"hl-en\">Box #03 / #18</span>) — Wire a button to <span class=\"hl-en\">GP14</span> for a 10s snack pause!",
        "th": "ต่อปุ่มกดเข้าขา <span class=\"hl-th\">GP14</span> เป็นปุ่มลับกดพักเวรชอมปี้ 10 วินาทีตอนเราจะหยิบขนมเอง!"
      },
      {
        "color": "amber",
        "en": "3. Real Monster Roar (<span class=\"hl-en\">Box #21</span>) — Swap buzzer for <span class=\"hl-en\">MP3 Audio</span> speaker module!",
        "th": "เปลี่ยนบัซเซอร์เป็น <span class=\"hl-th\">โมดูลเสียงลำโพง Box #21</span> แล้วเปิดเสียงคำรามมอนสเตอร์ออกลำโพงจริง!"
      }
    ]
  },
  {
    "id": "I-02",
    "level": "Intermediate",
    "coverPill": "Waterproof Temp Lab",
    "titleEn": "Waterproof Ice-to-Tea Temp Lab!",
    "titleTh": "สถานีวัดอุณหภูมิน้ำแข็งถึงชาร้อนแบบกันน้ำ!",
    "theme": "waterproof-temp",
    "oledPreview": "DRINK: 4.5 C",
    "callout": "ICE COLD!",
    "introEn": "Submerge your stainless-steel <span class=\"hl-en\">DS18B20 Waterproof Probe (#08)</span> into ice water or warm cocoa for live `0.1°C` telemetry!",
    "introTh": "จุ่มหัววัดสเตนเลสกันน้ำ <span class=\"hl-th\">DS18B20 (#08)</span> ลงในแก้วน้ำแข็งหรือโกโก้อุ่น เพื่อวัดอุณหภูมิจริงละเอียด `0.1°C` พร้อมวงแหวนสี!",
    "buddyEn": "\"DS18B20 speaks the digital 1-Wire protocol! Every probe has a unique 64-bit laser-etched serial number inside its steel tip!\"",
    "buddyTh": "\"หัววัด DS18B20 ส่งข้อมูลเป็นรหัสดิจิทัลผ่านสายเส้นเดียว (1-Wire) แถมมีรหัสประจำตัว 64 บิตยิงเลเซอร์ไว้ในชิปไม่ซ้ำกันทั้งโลก!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">1-Wire Digital Bus</span> — Sends crisp 12-bit temperature packets on GP22.",
        "th": "<span class=\"hl-th\">โปรโตคอลดิจิทัล 1-Wire</span> ส่งค่าความละเอียด 12 บิตผ่านสายสัญญาณเส้นเดียว"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">4.7kΩ Pull-Up Resistor</span> — Keeps the open-drain 1-Wire data line clean at 3.3V.",
        "th": "<span class=\"hl-th\">ตัวต้านทานดึงไฟขึ้น 4.7kΩ</span> เชื่อมระหว่างสายข้อมูลกับไฟ 3V3 เพื่อให้สัญญาณเสถียร"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">3-Zone Thermal Halo</span> — Ice Blue (<15°C), Room Mint (15–38°C), Hot Red (>38°C).",
        "th": "<span class=\"hl-th\">วงแหวนบอกโซนความร้อน</span> สีฟ้าน้ำแข็ง สีเขียวน้ำอุณหภูมิห้อง และสีแดงเตือนน้ำร้อน"
      }
    ],
    "parts": [
      "b01",
      "b08",
      "b02",
      "b11",
      "b17"
    ],
    "concept": {
      "inLabel": "DS18B20 #08",
      "inSub": "+ 4.7kΩ Pull-Up",
      "mcuLabel": "1-Wire GP22",
      "mcuSub": "อ่านค่า 12-Bit °C",
      "outLabel": "OLED + Ring",
      "outSub": "ฟ้า / เขียว / แดง",
      "formula": "ds.convert_temp() → sleep(750ms) → ds.read_temp(rom)"
    },
    "conceptEn": "A <span class=\"hl-en\">4.7kΩ resistor</span> (Yellow-Violet-Black-Brown-Brown from Box #02) bridges <span class=\"hl-en\">GP22</span> (Yellow data wire) to <span class=\"hl-en\">3V3</span> (Red wire).",
    "conceptTh": "ปักตัวต้านทาน <span class=\"hl-th\">4.7kΩ จาก Box #02</span> คร่อมระหว่างขา <span class=\"hl-th\">GP22 (สายข้อมูลสีเหลือง)</span> กับช่องไฟ <span class=\"hl-th\">3V3 (สายสีแดง)</span> เพื่อให้คุยดิจิทัลได้สมบูรณ์!",
    "gogglesEn": "Only dip the stainless steel tip and black waterproof cable into cups—keep your breadboard dry on the desk!",
    "gogglesTh": "จุ่มเฉพาะปลายแท่งสเตนเลสและสายดำกันน้ำลงในแก้วเครื่องดื่มนะ วางตัวโพรโทบอร์ดไว้บนโต๊ะแห้ง ๆ!",
    "sim": {
      "labelEn": "Dip Probe into Ice Water vs Hot Drink (0°C – 60°C):",
      "labelTh": "ลองเลื่อนจำลองจุ่มหัววัดลงในน้ำเย็นจัดถึงน้ำอุ่นร้อน:",
      "min": 0,
      "max": 60,
      "init": 6,
      "unit": "°C",
      "cut": 38,
      "op": ">",
      "btnA": "☕ Hot Cocoa (48°C)",
      "valA": 48,
      "btnB": "🧊 Ice Smoothie (4°C)",
      "valB": 4,
      "alertTxt": "HOT DRINK (> 38°C)! Red Warning Halo!",
      "safeTxt": "Cool / Safe Drink Temp • Ice-Blue / Mint Halo"
    },
    "hookupModules": [
      {
        "name": "DS18B20 #08",
        "pin": "DATA → GP22",
        "picoPin": "GP22",
        "color": "#f59e0b"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      },
      {
        "name": "RGB RING #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#9333ea"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● DS18B20 PROBE (#08): Red → <span class=\"pin-hl\">3V3</span> | Black → GND | Yellow (Data) → <span class=\"pin-hl\">GP22</span>"
      },
      {
        "cls": "wire-red",
        "txt": "● PULL-UP (#02): <span class=\"hl-en\">4.7kΩ resistor</span> connecting <span class=\"pin-hl\">GP22</span> up to <span class=\"pin-hl\">3V3</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11) &amp; RING (#17): OLED on <span class=\"pin-hl\">GP0/GP1</span> | Ring DI on <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 1-Wire Pin",
        "qEn": "Which GPIO pin connects to the DS18B20 <span class=\"hl-en\">Yellow Data</span> wire &amp; 4.7kΩ pull-up?",
        "qTh": "สายข้อมูลสีเหลืองของหัววัดอุณหภูมิต่อเข้าที่ขาไหน?",
        "opts": [
          {
            "v": "22",
            "lbl": "Pin(22)",
            "ok": true,
            "en": "Yes! GP22 carries the 1-Wire digital packets.",
            "th": "ถูกต้องค่ะ! ขา GP22 รับส่งข้อมูลดิจิทัล 1-Wire"
          },
          {
            "v": "0",
            "lbl": "Pin(0)",
            "ok": false,
            "en": "GP0 is OLED I2C SDA!",
            "th": "ขา GP0 ใช้กับจอ OLED ค่ะ"
          },
          {
            "v": "28",
            "lbl": "Pin(28)",
            "ok": false,
            "en": "GP28 is the RGB Ring!",
            "th": "ขา GP28 ใช้ขับวงแหวนไฟค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Conversion Wait",
        "qEn": "12-bit DS18B20 conversion needs `750` ms before reading. Fill `sleep_ms(...)`:",
        "qTh": "ชิป DS18B20 ต้องใช้เวลาแปลงค่าอุณหภูมิ 12 บิตกี่มิลลิวินาทีก่อนอ่านค่า?",
        "opts": [
          {
            "v": "750",
            "lbl": "750",
            "ok": true,
            "en": "Exact datasheet spec! 750 ms guarantees full 0.0625°C precision!",
            "th": "ตรงตามดาต้าชีตเป๊ะค่ะ! 750 ms ทำให้ได้ความละเอียดสูงสุด"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 ms is too short—the sensor hasn't finished measuring yet!",
            "th": "1 ms เร็วเกินไป ชิปยังวัดความร้อนไม่เสร็จค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 ms reads stale previous data!",
            "th": "0 ms จะอ่านเจอแต่ค่าเก่าค้างไว้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Ice Zone",
        "qEn": "Glow icy cyan-blue when drink temperature `t` is <span class=\"hl-en\">colder than 15°C</span>:",
        "qTh": "สั่งให้วงแหวนสว่างเป็นสีฟ้าน้ำแข็งเมื่ออุณหภูมิ `t` <span class=\"hl-th\">เย็นกว่า 15°C</span>:",
        "opts": [
          {
            "v": "< 15",
            "lbl": "< 15",
            "ok": true,
            "en": "Awesome! Chilled drinks (< 15°C) light up frosty ice-blue!",
            "th": "ยอดเยี่ยมค่ะ! น้ำเย็นจัดต่ำกว่า 15°C จะสว่างเป็นสีฟ้าน้ำแข็ง"
          },
          {
            "v": "> 90",
            "lbl": "> 90",
            "ok": false,
            "en": "> 90°C is boiling hot kettle water!",
            "th": "เกิน 90°C คือน้ำเดือดร้อนจี๋เลยค่ะ!"
          },
          {
            "v": "== 999",
            "lbl": "== 999",
            "ok": false,
            "en": "Water turns to steam long before 999°C!",
            "th": "999°C ร้อนระดับลาวาเลยค่ะ!"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, I2C",
        "en": "Loads Pin and I2C controllers.",
        "th": "ดึงคำสั่งขา Pin และบัส I2C"
      },
      {
        "c": "import onewire, ds18x20, ssd1306, neopixel, time",
        "en": "Imports built-in MicroPython 1-Wire & DS18B20 drivers!",
        "th": "นำเข้าไดรเวอร์ onewire และ ds18x20 ที่มีมาให้ใน MicroPython!"
      },
      {
        "c": "ds = ds18x20.DS18X20(onewire.OneWire(Pin({{1}})))",
        "en": "Creates 1-Wire temperature bus on GP22.",
        "th": "เปิดสายสื่อสารวัดอุณหภูมิ 1-Wire ที่ขา GP22",
        "cp": "cp1"
      },
      {
        "c": "roms = ds.scan()",
        "en": "Finds your probe's unique 64-bit laser ROM address!",
        "th": "สแกนหารหัสประจำตัว 64 บิตของหัววัดสเตนเลส"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Sets up 128×32 OLED display.",
        "th": "ตั้งค่าจอ OLED ขนาด 128×32"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Sets up 12-LED RGB Ring on GP28.",
        "th": "ตั้งค่าวงแหวนไฟ 12 ดวงที่ขา GP28"
      },
      {
        "c": "while True:",
        "en": "Measures liquid temperature every second.",
        "th": "วนวัดอุณหภูมิน้ำในแก้วต่อเนื่องทุกวินาที"
      },
      {
        "c": "    ds.convert_temp(); time.sleep_ms({{2}})",
        "en": "Commands probe to measure and waits 750 ms for 12-bit result.",
        "th": "สั่งหัววัดเริ่มคำนวณความร้อนและรอ 750 ms จนเสร็จสมบูรณ์",
        "cp": "cp2"
      },
      {
        "c": "    t = ds.read_temp(roms[0])",
        "en": "Reads exact Celsius float from the probe!",
        "th": "อ่านค่าองศาเซลเซียสความแม่นยำสูงออกมา"
      },
      {
        "c": "    c = (0,60,95) if t {{3}} else ((95,15,0) if t > 38 else (0,75,25))",
        "en": "Picks Ice-Blue (<15°C), Hot-Red (>38°C), or Comfy-Mint!",
        "th": "เลือกสีฟ้าน้ำแข็ง (<15°C), สีแดงน้ำร้อน (>38°C) หรือสีเขียวมิ้นต์!",
        "cp": "cp3"
      },
      {
        "c": "    np.fill(c); np.write(); oled.fill(0)",
        "en": "Updates halo colour and clears screen.",
        "th": "อัปเดตสีไฟวงแหวนและล้างหน้าจอ"
      },
      {
        "c": "    oled.text(\"PROBE TEMP:\", 18, 2)",
        "en": "Draws top title.",
        "th": "เขียนหัวข้อด้านบนของจอ"
      },
      {
        "c": "    oled.text(\"{:.2f} C\".format(t), 30, 18); oled.show()",
        "en": "Shows crisp 0.01°C precision readout!",
        "th": "แสดงอุณหภูมิละเอียดทศนิยม 2 ตำแหน่ง!"
      }
    ],
    "states": {
      "aTop": "ICE CUP (< 15°C)",
      "aScreen": "PROBE: 4.25 C",
      "aEn": "Frosty Ice-Blue Ring",
      "aTh": "แก้วน้ำแข็ง • วงแหวนสีฟ้าเย็น",
      "bTop": "WARM COCOA (> 38°C)",
      "bScreen": "PROBE: 46.80 C",
      "bEn": "Hot Drink Warning Red!",
      "bTh": "เครื่องดื่มร้อน • ไฟแดงเตือน!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. `IndexError` (`roms` empty)? Check the <span class=\"hl-en\">4.7kΩ pull-up resistor</span> between GP22 and 3V3!",
        "th": "สแกนไม่เจอหัววัด? ตรวจตัวต้านทาน <span class=\"hl-th\">4.7kΩ</span> ที่คร่อมระหว่างขา GP22 กับไฟ 3V3 (ขาดตัวนี้ไม่ได้เลยค่ะ!)"
      },
      {
        "color": "rose",
        "en": "2. Some cable batches use <span class=\"hl-en\">White</span> or <span class=\"hl-en\">Green</span> instead of Yellow for Data—Red is always VCC and Black is GND.",
        "th": "สายบางล็อตใช้สีขาวหรือสีเขียวเป็นสาย Data แทนสีเหลือง (ส่วนสีแดงคือไฟบวก และสีดำคือ GND เสมอค่ะ)"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Perfect Sip Chime (<span class=\"hl-en\">Box #05</span>) — Play a melody when hot tea cools down to 42°C!",
        "th": "พ่วงบัซเซอร์ <span class=\"hl-th\">Box #05</span> ให้ส่งเสียงเพลงเตือนเมื่อชาร้อนเย็นลงถึงระดับพร้อมดื่ม (42°C)!"
      },
      {
        "color": "green",
        "en": "2. Inside vs Outside Dual Temp — Display BOTH RP2040 `ADC(4)` and `DS18B20` on OLED!",
        "th": "แสดงอุณหภูมิในชิปเทียบกับอุณหภูมิน้ำในแก้วพร้อมกัน 2 บรรทัดบนจอ!"
      },
      {
        "color": "amber",
        "en": "3. Cooling Rate Stopwatch — Measure how many seconds an ice cube takes to chill water by 10°C!",
        "th": "จับเวลาทดลองวิทย์ว่าน้ำแข็ง 1 ก้อนทำให้อุณหภูมิน้ำลดลง 10°C ในกี่วินาที!"
      }
    ]
  },
  {
    "id": "I-03",
    "level": "Intermediate",
    "coverPill": "2-Player Reflex Duel",
    "titleEn": "2-Player Arcade Reflex Showdown!",
    "titleTh": "เกมดวลความไว 2 ผู้เล่นวัดผลระดับมิลลิวินาที!",
    "theme": "reflex-duel",
    "oledPreview": "P1 WINS! 184ms",
    "callout": "184 ms!",
    "introEn": "Wait for the random suspense delay—the moment the <span class=\"hl-en\">RGB Strip</span> flashes green &amp; beeps, slam your button first to see your <span class=\"hl-en\">millisecond reflex score</span>!",
    "introTh": "จ้องไฟรอจังหวะสุ่มสุดระทึก ทันทีที่ <span class=\"hl-th\">แถบไฟกระพริบสีเขียว</span> พร้อมเสียงสัญญาณ ใครตบปุ่มก่อนชนะ พร้อมโชว์ความไวระดับ <span class=\"hl-th\">มิลลิวินาที (ms)</span>!",
    "buddyEn": "\"Human visual-to-finger nerves take ~180 to 250 milliseconds! If someone presses BEFORE the green flash, our code catches the foul!\"",
    "buddyTh": "\"สมองมนุษย์ส่งคำสั่งจากตาไปถึงปลายนิ้วใช้เวลาราว 180–250 มิลลิวินาที! และถ้าใครแอบกดก่อนไฟเขียว โค้ดของเราจับฟาวล์ได้ด้วยนะ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Unpredictable Delay</span> — `random.randint(2000, 5000)` prevents guessing.",
        "th": "<span class=\"hl-th\">การสุ่มเวลาปล่อยตัว</span> 2–5 วินาที ป้องกันผู้เล่นกะจังหวะล่วงหน้า"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">False-Start Detection</span> — Checks buttons during the red wait phase.",
        "th": "<span class=\"hl-th\">ระบบตรวจจับการชิงกดก่อนสัญญาณ</span> ตัดฟาวล์ทันทีหากกดตอนไฟยังเป็นสีแดง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Neuroscience Stopwatch</span> — `ticks_diff()` clocks reaction speed to 1 ms!",
        "th": "<span class=\"hl-th\">นาฬิกาจับความไวประสาทสัมผัส</span> วัดความเร็วตอบสนองละเอียดถึง 1 ใน 1,000 วินาที!"
      }
    ],
    "parts": [
      "b01",
      "b18",
      "b03",
      "b12",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "P1 #18 vs P2 #03",
      "inSub": "ดวลกดปุ่มซ้าย-ขวา",
      "mcuLabel": "ticks_ms()",
      "mcuSub": "จับฟาวล์ + วัด ms",
      "outLabel": "OLED + Strip",
      "outSub": "ประกาศผู้ชนะ!",
      "formula": "reaction_ms = time.ticks_diff(time.ticks_ms(), t_go)"
    },
    "conceptEn": "Player 1 uses the big <span class=\"hl-en\">Arcade Dome (GP14)</span> and Player 2 uses a <span class=\"hl-en\">Tactile Button (GP13)</span> at opposite ends of the breadboard!",
    "conceptTh": "ผู้เล่นที่ 1 กด <span class=\"hl-th\">ปุ่มอาเขต (GP14)</span> ฝั่งซ้าย และผู้เล่นที่ 2 กด <span class=\"hl-th\">ปุ่มสวิตช์สี (GP13)</span> ฝั่งขวา ชวนคนในบ้านมาดวลความไวกันได้เลย!",
    "gogglesEn": "Tape the buttons down slightly or hold the breadboard edges steady during intense championships!",
    "gogglesTh": "วางปุ่มให้ห่างกันคนละฝั่งโต๊ะ จะได้ตบปุ่มดวลกันได้เต็มที่โดยมือไม่ชนกัน!",
    "sim": {
      "labelEn": "Simulate Reaction Time (110 – 450 ms):",
      "labelTh": "ลองจำลองเวลาตอบสนองของผู้เล่น (ยิ่งน้อยยิ่งไว!):",
      "min": 110,
      "max": 450,
      "init": 185,
      "unit": "ms",
      "cut": 220,
      "op": "<",
      "btnA": "⚡ Pro Reflex (168 ms!)",
      "valA": 168,
      "btnB": "🐢 Slow Blink (340 ms)",
      "valB": 340,
      "alertTxt": "PRO REFLEX (< 220 ms)! Lightning Winner!",
      "safeTxt": "Normal Human Reflex (>= 220 ms)"
    },
    "hookupModules": [
      {
        "name": "P1 & P2 BTNS",
        "pin": "GP14 / GP13",
        "picoPin": "GP13/14",
        "color": "#f43f5e"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      },
      {
        "name": "STRIP + BUZ",
        "pin": "GP28 / GP15",
        "picoPin": "GP15/28",
        "color": "#16a34a"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● PLAYER BUTTONS: P1 (#18) → <span class=\"pin-hl\">GP14</span> &amp; GND | P2 (#03) → <span class=\"pin-hl\">GP13</span> &amp; GND"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB STRIP (#12) &amp; BUZZER (#05): Strip DIN → <span class=\"pin-hl\">GP28</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Random Wait",
        "qEn": "Pick a random wait between 2s (`2000` ms) and 5s (`5000` ms):",
        "qTh": "สุ่มเวลารอปล่อยตัวระหว่าง 2 วินาที ถึง 5 วินาที (หน่วย ms) ด้วยค่าใด?",
        "opts": [
          {
            "v": "5000",
            "lbl": "5000",
            "ok": true,
            "en": "Yes! randint(2000, 5000) keeps both players on edge!",
            "th": "ถูกต้องค่ะ! สุ่มเวลาระหว่าง 2,000 ถึง 5,000 มิลลิวินาที"
          },
          {
            "v": "5",
            "lbl": "5",
            "ok": false,
            "en": "randint(2000, 5) errors because max < min!",
            "th": "5 น้อยกว่า 2000 จะเกิด Error ทันทีค่ะ"
          },
          {
            "v": "60000",
            "lbl": "60000",
            "ok": false,
            "en": "60,000 ms is a whole minute of staring!",
            "th": "60,000 ms นานถึง 1 นาทีเต็มเลยค่ะ!"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Green GO!",
        "qEn": "When the wait finishes, light the RGB strip bright <span class=\"hl-en\">GREEN</span> `(R, G, B)`:",
        "qTh": "เมื่อถึงจังหวะปล่อยตัว `GO!` ต้องสั่งเปิดแถบไฟเป็นสีเขียวสดด้วยค่า RGB ใด?",
        "opts": [
          {
            "v": "(0, 90, 0)",
            "lbl": "(0, 90, 0)",
            "ok": true,
            "en": "GO!! Pure bright Green = (0, 90, 0)!",
            "th": "เยี่ยมเลยค่ะ! (0, 90, 0) คือไฟสีเขียวสดสัญญาณเริ่มกด!"
          },
          {
            "v": "(90, 0, 0)",
            "lbl": "(90, 0, 0)",
            "ok": false,
            "en": "(90,0,0) is Red—players would think they still have to wait!",
            "th": "(90, 0, 0) เป็นสีแดงเหมือนตอนรอ ผู้เล่นจะสับสนค่ะ"
          },
          {
            "v": "(0, 0, 0)",
            "lbl": "(0, 0, 0)",
            "ok": false,
            "en": "(0,0,0) turns the lights completely dark!",
            "th": "(0, 0, 0) คือปิดไฟมืดค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Elapsed Time",
        "qEn": "Subtract start timestamp `t0` from `ticks_ms()` using `time.ticks_diff(time.ticks_ms(), ...)`:",
        "qTh": "คำนวณเวลาตอบสนองโดยนำเวลาปัจจุบันลบด้วยเวลาเริ่มไฟเขียวตัวแปรใด?",
        "opts": [
          {
            "v": "t0",
            "lbl": "t0",
            "ok": true,
            "en": "Exact! ticks_ms() minus t0 gives exact reaction milliseconds!",
            "th": "แม่นมากค่ะ! เวลาตอนกดลบด้วยเวลาเริ่มไฟเขียว (t0) = ความไวเป็น ms"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Subtracting 0 gives total uptime since boot, not reaction speed!",
            "th": "ถ้าลบ 0 จะได้เวลาตั้งแต่เปิดเครื่อง ไม่ใช่เวลาตอบสนองค่ะ"
          },
          {
            "v": "9999",
            "lbl": "9999",
            "ok": false,
            "en": "9999 is a fixed number, not our GO timestamp t0!",
            "th": "ต้องลบด้วยตัวแปร t0 ที่บันทึกไว้ตอนไฟเขียวขึ้นค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM audio, and I2C display tools.",
        "th": "ดึงคำสั่งขา Pin, เสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, random, time",
        "en": "Imports OLED, RGB strip, randomizer, and precision timer.",
        "th": "นำเข้าไลบรารีจอ แถบไฟ ตัวสุ่มเวลา และนาฬิกา"
      },
      {
        "c": "p1 = Pin(14, Pin.IN, Pin.PULL_UP); p2 = Pin(13, Pin.IN, Pin.PULL_UP)",
        "en": "Player 1 on GP14 and Player 2 on GP13.",
        "th": "ตั้งปุ่มผู้เล่น 1 ที่ขา GP14 และผู้เล่น 2 ที่ขา GP13"
      },
      {
        "c": "buz = PWM(Pin(15)); strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "Buzzer on GP15 and 8-LED status bar on GP28.",
        "th": "ลำโพงสัญญาณที่ GP15 และแถบไฟ 8 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED scoreboard.",
        "th": "หน้าจอ OLED แสดงผลการดวล"
      },
      {
        "c": "while True:",
        "en": "Starts each new reflex duel round!",
        "th": "เริ่มรอบการดวลความไวรอบใหม่!"
      },
      {
        "c": "    strip.fill((80, 0, 0)); strip.write(); oled.fill(0); oled.text(\"WAIT FOR GREEN\", 8, 12); oled.show()",
        "en": "Red lights warn both players: hands ready, DO NOT press yet!",
        "th": "ขึ้นไฟสีแดงเตือนให้เตรียมพร้อม ห้ามชิงกดก่อนไฟเขียว!"
      },
      {
        "c": "    time.sleep_ms(random.randint(2000, {{1}}))",
        "en": "Suspenseful 2.0 to 5.0 second random delay!",
        "th": "สุ่มหน่วงเวลาลุ้นระทึกระหว่าง 2 ถึง 5 วินาที!",
        "cp": "cp1"
      },
      {
        "c": "    strip.fill({{2}}); strip.write(); buz.freq(1200); buz.duty_u16(25000)",
        "en": "FLASHES GREEN + high-pitched GO tone!",
        "th": "สว่างสีเขียวสดพร้อมเสียงสัญญาณ GO!",
        "cp": "cp2"
      },
      {
        "c": "    t0 = time.ticks_ms(); time.sleep_ms(80); buz.duty_u16(0)",
        "en": "Records exact GO timestamp t0.",
        "th": "บันทึกเสี้ยววินาทีที่ไฟเขียวเริ่มสว่างไว้ในตัวแปร t0"
      },
      {
        "c": "    while p1.value() == 1 and p2.value() == 1: pass",
        "en": "Tight microsecond loop waiting for the first finger slam!",
        "th": "ลูปความเร็วสูงรอจับว่านิ้วของใครแตะปุ่มลงมาก่อนเป็นคนแรก!"
      },
      {
        "c": "    ms = time.ticks_diff(time.ticks_ms(), {{3}}) + 80",
        "en": "Computes exact reaction time in milliseconds!",
        "th": "คำนวณเวลาตอบสนองจริงเป็นหน่วยมิลลิวินาที!",
        "cp": "cp3"
      },
      {
        "c": "    win = \"P1\" if p1.value() == 0 else \"P2\"",
        "en": "Identifies whether Player 1 or Player 2 won!",
        "th": "ตรวจว่าผู้เล่น P1 หรือ P2 เป็นผู้ชนะในรอบนี้"
      },
      {
        "c": "    oled.fill(0); oled.text(win + \" WINS! \" + str(ms) + \"ms\", 8, 12); oled.show()",
        "en": "Displays the champion and millisecond score on OLED!",
        "th": "ประกาศชื่อผู้ชนะพร้อมสถิติความไว ms บนหน้าจอ!"
      },
      {
        "c": "    time.sleep_ms(3000)",
        "en": "Shows victory screen for 3 seconds before next round.",
        "th": "โชว์ผลผู้ชนะ 3 วินาทีก่อนเริ่มดวลตาต่อไป"
      }
    ],
    "states": {
      "aTop": "RED PHASE (2–5s)",
      "aScreen": "WAIT FOR GREEN",
      "aEn": "Red Strip • Hands Ready",
      "aTh": "ไฟสีแดง • ห้ามกดก่อน!",
      "bTop": "GREEN FLASH -> SLAM!",
      "bScreen": "P1 WINS! 184ms",
      "bEn": "1 ms Precision Score!",
      "bTh": "ไฟเขียว! โชว์ผู้ชนะ + เวลา ms"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Immediately says `P1 WINS! 80ms`? Check P1 button pins—use diagonal legs so it isn't shorted!",
        "th": "เริ่มปุ๊บชนะเองทันที? เช็กขาปุ่มกดสี่ขา ให้ต่อคู่ขาแนวทแยงมุมเพื่อไม่ให้ต่อขั้วที่เชื่อมถึงกันตลอด"
      },
      {
        "color": "rose",
        "en": "2. Check false starts before `strip.fill((0,90,0))` if someone holds their button down early!",
        "th": "หากมีคนแอบกดปุ่มค้างไว้ตั้งแต่ไฟแดง สามารถดักเช็ก `p1.value()==0` ก่อนไฟเขียวเพื่อปรับแพ้ฟาวล์ได้!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Best-of-5 Scoreboard — Keep `s1` and `s2` scores until one player reaches 5 points!",
        "th": "ทำระบบสะสมแต้มแข่งกัน 5 ตา ใครถึง 5 คะแนนก่อนคว้าแชมป์!"
      },
      {
        "color": "green",
        "en": "2. Tug-of-War LED Bar (<span class=\"hl-en\">Box #12</span>) — Move a glowing dot left for P1 wins and right for P2 wins!",
        "th": "ทำไฟชักเย่อบนแถบ <span class=\"hl-th\">Box #12</span> ดันจุดแสงไปฝั่งผู้ชนะทีละดวง!"
      },
      {
        "color": "amber",
        "en": "3. Fake-Out Blue Flash — Flash Blue 30% of the time; anyone who presses on Blue loses a point!",
        "th": "เพิ่มไฟหลอกสีน้ำเงิน ถ้าใครเผลอกดตอนไฟสีน้ำเงินโดนหักคะแนน!"
      }
    ]
  },
  {
    "id": "I-04",
    "level": "Intermediate",
    "coverPill": "IR Car Speed Trap",
    "titleEn": "IR Finish-Line Toy Car Speed Trap!",
    "titleTh": "ซุ้มลำแสงอินฟราเรดจับความเร็วรถของเล่น!",
    "theme": "speed-trap",
    "oledPreview": "SPEED: 145 cm/s",
    "callout": "FINISH!",
    "introEn": "Measure your toy car's length with the <span class=\"hl-en\">PCB Ruler (#22)</span>, roll it through the <span class=\"hl-en\">IR Break-Beam (#10)</span>, and clock its real speed in `cm/s` &amp; `km/h`!",
    "introTh": "ใช้ <span class=\"hl-th\">ไม้บรรทัดวิศวกร (#22)</span> วัดความยาวรถของเล่น แล้วปล่อยวิ่งตัดผ่าน <span class=\"hl-th\">ลำแสงอินฟราเรด (#10)</span> เพื่อคำนวณความเร็วจริงเป็น `cm/s` และ `km/h`!",
    "buddyEn": "\"Physics formula `v = s / t` in action! While the car blocks the IR beam, Pico times exact microseconds to compute real speed!\"",
    "buddyTh": "\"สูตรฟิสิกส์ `v = s / t` ของจริงเลย! ช่วงที่ตัวรถบังลำแสงอินฟราเรด ชิปจะจับเวลาระดับไมโครวินาทีมาหารความยาวตัวรถเป็นความเร็วทันที!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Photoelectric Gate</span> — Invisible IR beam breaks (`0`) when an object passes.",
        "th": "<span class=\"hl-th\">ประตูลำแสงโฟโตอิเล็กทริก</span> ลำแสงถูกตัดเมื่อมีวัตถุวิ่งผ่านหน้าเซนเซอร์"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Kinematics (`v = L / Δt`)</span> — Car length ÷ block time = instantaneous speed!",
        "th": "<span class=\"hl-th\">สมการอัตราเร็ว</span> ความยาวรถหารด้วยเวลาที่บังลำแสง = ความเร็วขณะเข้าเส้นชัย"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Unit Conversion (`× 0.036`)</span> — Converts `cm/s` into real highway-scale `km/h`!",
        "th": "<span class=\"hl-th\">การแปลงหน่วยฟิสิกส์</span> คูณ 0.036 เพื่อแปลงจาก ซม./วินาที เป็น กม./ชั่วโมง!"
      }
    ],
    "parts": [
      "b01",
      "b10",
      "b22",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "IR Gate #10",
      "inSub": "รถวิ่งตัดลำแสง",
      "mcuLabel": "v = 7.5cm / t",
      "mcuSub": "คำนวณอัตราเร็ว",
      "outLabel": "OLED + Beep",
      "outSub": "โชว์ cm/s & km/h",
      "formula": "cm_per_s = car_cm / (block_ms / 1000.0)"
    },
    "conceptEn": "Measure your die-cast car with <span class=\"hl-en\">Box #22 Ruler</span> (most 1:64 cars are <span class=\"hl-en\">7.5 cm</span> long) and type that number into `CAR_CM`!",
    "conceptTh": "ใช้ไม้บรรทัดทองคำ <span class=\"hl-th\">Box #22</span> วัดความยาวรถเหล็ก (รถสเกล 1:64 ส่วนใหญ่ยาว <span class=\"hl-th\">7.5 ซม.</span>) แล้วใส่ค่าจริงลงในตัวแปร `CAR_CM` ได้เลย!",
    "gogglesEn": "Build a cardboard ramp from a book cover to test how steeper ramp angles increase terminal speed!",
    "gogglesTh": "ลองเอาปกสมุดแข็งทำเป็นทางลาด แล้วทดลองวิทย์ดูว่ายิ่งยกทางลาดชันขึ้น ความเร็วรถตอนเข้าเส้นชัยเพิ่มขึ้นกี่เท่า!",
    "sim": {
      "labelEn": "Roll Car Across IR Gate (Block Time 30 – 250 ms):",
      "labelTh": "ลองเลื่อนเวลาที่รถวิ่งตัดลำแสง (เวลายิ่งสั้น = รถยิ่งเร็ว!):",
      "min": 30,
      "max": 250,
      "init": 50,
      "unit": "ms",
      "cut": 75,
      "op": "<",
      "btnA": "🏎️ Turbo Ramp (45 ms = 167 cm/s!)",
      "valA": 45,
      "btnB": "🚗 Gentle Roll (150 ms = 50 cm/s)",
      "valB": 150,
      "alertTxt": "TURBO RECORD (< 75 ms)! Over 100 cm/s!",
      "safeTxt": "Cruising Speed Recorded on OLED"
    },
    "hookupModules": [
      {
        "name": "IR GATE #10",
        "pin": "OUT → GP14",
        "picoPin": "GP14",
        "color": "#e11d48"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      },
      {
        "name": "BUZZER #05",
        "pin": "S → GP15",
        "picoPin": "GP15",
        "color": "#16a34a"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● IR SENSOR (#10): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OUT → <span class=\"pin-hl\">GP14</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Car Length",
        "qEn": "Standard 1:64 toy cars measure `7.5` cm on your PCB Ruler. Set `CAR_CM =`:",
        "qTh": "ความยาวมาตรฐานของรถของเล่นที่วัดด้วยไม้บรรทัด #22 คือ `7.5` ซม. ตั้งค่า `CAR_CM =`:",
        "opts": [
          {
            "v": "7.5",
            "lbl": "7.5 cm",
            "ok": true,
            "en": "Great! And you can tweak 7.5 to match any car on your desk!",
            "th": "เยี่ยมค่ะ! เวลาเล่นจริงวัดความยาวรถคันที่จะแข่งมาแก้เลขนี้ได้เป๊ะเลย"
          },
          {
            "v": "0.0",
            "lbl": "0.0 cm",
            "ok": false,
            "en": "0.0 cm would always calculate 0 speed!",
            "th": "ถ้าความยาวเป็น 0 คำนวณความเร็วออกมาก็จะได้ 0 ตลอดค่ะ"
          },
          {
            "v": "-10",
            "lbl": "-10 cm",
            "ok": false,
            "en": "Physical length is always positive!",
            "th": "ความยาววัตถุต้องเป็นค่าบวกเสมอค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Speed Formula",
        "qEn": "Physics kinematics: Speed equals Distance (`CAR_CM`) <span class=\"hl-en\">divided by</span> Time (`sec`):",
        "qTh": "สูตรฟิสิกส์: อัตราเร็ว เท่ากับ ระยะทาง (`CAR_CM`) กระทำอย่างไรกับ เวลา (`sec`)?",
        "opts": [
          {
            "v": "/",
            "lbl": "CAR_CM / sec",
            "ok": true,
            "en": "Yes! v = s / t (centimetres divided by seconds = cm/s)!",
            "th": "ถูกต้องค่ะ! v = s / t ระยะทางหารด้วยเวลา ได้หน่วยเป็น ซม./วินาที"
          },
          {
            "v": "*",
            "lbl": "CAR_CM * sec",
            "ok": false,
            "en": "Multiplying by time would make slower cars look faster!",
            "th": "ถ้าเอาไปคูณ ยิ่งรถวิ่งช้าตัวเลขจะยิ่งเยอะ ผิดหลักฟิสิกส์ค่ะ"
          },
          {
            "v": "-",
            "lbl": "CAR_CM - sec",
            "ok": false,
            "en": "You cannot subtract seconds from centimetres!",
            "th": "หน่วยเซนติเมตรลบกับหน่วยวินาทีไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Unit Factor",
        "qEn": "100 cm/s = 1 m/s = `3.6` km/h. Multiply `cms` by what to get <span class=\"hl-en\">km/h</span>?",
        "qTh": "100 cm/s เท่ากับ 3.6 km/h ดังนั้นต้องนำ `cms` คูณด้วยเท่าไหร่เพื่อแปลงเป็น <span class=\"hl-th\">กม./ชม.</span>?",
        "opts": [
          {
            "v": "0.036",
            "lbl": "0.036",
            "ok": true,
            "en": "Spot on! 3.6 ÷ 100 = 0.036 (e.g. 150 cm/s = 5.4 km/h)!",
            "th": "แม่นยำระดับสอบเข้า ม.1 เลยค่ะ! คูณ 0.036 แปลง cm/s เป็น km/h เป๊ะ!"
          },
          {
            "v": "1000",
            "lbl": "1000",
            "ok": false,
            "en": "1000 would claim your toy car is flying past Mach 1!",
            "th": "ถ้าคูณ 1000 รถของเล่นจะเร็วทะลุความเร็วเสียงเลยค่ะ!"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Multiplying by 0 erases the km/h reading!",
            "th": "คูณ 0 ค่าจะกลายเป็นศูนย์หมดค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM audio, and I2C OLED tools.",
        "th": "ดึงคำสั่งขา Pin, เสียง PWM และจอภาพ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED driver and microsecond stopwatch.",
        "th": "นำเข้าไดรเวอร์จอ OLED และนาฬิกาไมโครวินาที"
      },
      {
        "c": "ir = Pin(14, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "IR beam sensor on GP14 and finish-line beep on GP15.",
        "th": "เซนเซอร์ลำแสงที่ขา GP14 และเสียงเข้าเส้นชัยที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED speed radar display.",
        "th": "หน้าจอแสดงผลเรดาร์จับความเร็ว"
      },
      {
        "c": "CAR_CM = {{1}}",
        "en": "Measured length of your toy car in centimetres!",
        "th": "ความยาวตัวรถที่วัดจากไม้บรรทัด #22 (หน่วยซม.)",
        "cp": "cp1"
      },
      {
        "c": "oled.text(\"READY AT LINE!\", 8, 12); oled.show()",
        "en": "Shows ready banner at the finish gate.",
        "th": "แสดงข้อความพร้อมจับเวลาที่หน้าเส้นชัย"
      },
      {
        "c": "while True:",
        "en": "Watches the IR finish beam continuously.",
        "th": "เฝ้าตรวจลำแสงอินฟราเรดที่เส้นชัยตลอดเวลา"
      },
      {
        "c": "    if ir.value() == 0:",
        "en": "Nose of the car just broke/triggered the IR beam!",
        "th": "หน้ารถเริ่มวิ่งเข้าตัดลำแสงแล้ว!"
      },
      {
        "c": "        t0 = time.ticks_us()",
        "en": "Starts microsecond timer!",
        "th": "กดจับเวลาเริ่มต้นระดับไมโครวินาที!"
      },
      {
        "c": "        while ir.value() == 0: pass",
        "en": "Waits until the rear bumper clears the beam...",
        "th": "รอจนกว่าท้ายรถจะวิ่งพ้นลำแสงออกไป..."
      },
      {
        "c": "        sec = max(time.ticks_diff(time.ticks_us(), t0), 100) / 1000000",
        "en": "Converts elapsed microseconds into seconds.",
        "th": "แปลงเวลาที่บังลำแสงจากไมโครวินาทีเป็นวินาที"
      },
      {
        "c": "        cms = CAR_CM {{2}} sec; kmh = cms * {{3}}",
        "en": "Calculates real speed in both cm/s and km/h!",
        "th": "คำนวณอัตราเร็วจริงทั้งหน่วย ซม./วินาที และ กม./ชม.!",
        "cp": "cp2"
      },
      {
        "c": "        buz.freq(1400); buz.duty_u16(25000); time.sleep_ms(90); buz.duty_u16(0)",
        "en": "Finish-line camera shutter beep!",
        "th": "ส่งเสียงติ๊ดจับภาพเข้าเส้นชัย!"
      },
      {
        "c": "        oled.fill(0); oled.text(\"{:.1f} cm/s\".format(cms), 16, 2)",
        "en": "Prints cm/s on top line.",
        "th": "แสดงความเร็ว cm/s บรรทัดบน"
      },
      {
        "c": "        oled.text(\"{:.2f} km/h\".format(kmh), 16, 18); oled.show(); time.sleep_ms(500)",
        "en": "Prints km/h on bottom line!",
        "th": "แสดงความเร็ว km/h บรรทัดล่าง!",
        "cp": "cp3"
      }
    ],
    "states": {
      "aTop": "BEAM CLEAR (ir = 1)",
      "aScreen": "READY AT LINE!",
      "aEn": "IR Gate Armed",
      "aTh": "ลำแสงปกติ • รอปล่อยรถแข่ง",
      "bTop": "CAR PASSES! (ir = 0)",
      "bScreen": "166.7 cm/s | 6.00 km/h",
      "bEn": "Physics v = s / t!",
      "bTh": "ตัดลำแสง • คำนวณความเร็วสด!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. If using a 2-piece Through-Beam pair (#10), aim the clear LED directly face-to-face at the dark receiver across the track!",
        "th": "วางหัวส่งลำแสงใสและหัวรับสีดำหันหน้าเล็งตรงหากันคนละฝั่งถนนรถแข่ง"
      },
      {
        "color": "rose",
        "en": "2. Scale Speed Fun: multiply `kmh * 64` to see the 1:64 real-world supercar scale speed!",
        "th": "ลองคูณ `kmh * 64` เพิ่มดูสิ จะได้ความเร็วเทียบสเกลรถซูเปอร์คาร์คันจริงขนาด 1:64 เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Lap Counter — Add `laps += 1` to count Hot-Wheels circuit laps automatically!",
        "th": "เพิ่มตัวแปรนับจำนวนรอบสนามแข่งรถอัตโนมัติ!"
      },
      {
        "color": "green",
        "en": "2. Track Record Trophy (<span class=\"hl-en\">Box #17 Ring</span>) — Flash gold whenever a car beats `best_cms`!",
        "th": "พ่วงวงแหวน <span class=\"hl-th\">Box #17</span> ให้กระพริบสีทองฉลองทุกครั้งที่มีรถทำลายสถิติความเร็วสูงสุด!"
      },
      {
        "color": "amber",
        "en": "3. F1 Starting Tree (<span class=\"hl-en\">Box #12 Strip</span>) — Count down 5 red lights → out → GO!",
        "th": "ใช้แถบไฟ <span class=\"hl-th\">Box #12</span> ทำสัญญาณไฟปล่อยตัวรถแข่ง F1 5 ดวง!"
      }
    ]
  },
  {
    "id": "I-05",
    "level": "Intermediate",
    "coverPill": "4x4 Keypad PIN Vault",
    "titleEn": "4×4 Matrix Keypad Secret PIN Vault!",
    "titleTh": "ตู้เซฟรหัสลับ 16 ปุ่มพร้อมกลอนเซอร์โว!",
    "theme": "pin-vault",
    "oledPreview": "PIN: **** OPEN!",
    "callout": "UNLOCKED!",
    "introEn": "Scan your <span class=\"hl-en\">16-Key Matrix Keypad (#19)</span> over 8 GPIO wires—type your 4-digit secret PIN + `#` to swing open the <span class=\"hl-en\">SG90 servo latch</span>!",
    "introTh": "สแกน <span class=\"hl-th\">แป้นพิมพ์เมทริกซ์ 16 ปุ่ม (#19)</span> พิมพ์รหัสลับ 4 หลักตามด้วย `#` เพื่อสั่ง <span class=\"hl-th\">เซอร์โวมอเตอร์ปลดกลอนตู้เซฟ</span> พร้อมไฟแจ้งสถานะ!",
    "buddyEn": "\"How do 16 buttons fit on only 8 wires? Matrix scanning! 4 Row wires + 4 Column wires cross in a 4×4 grid (4 × 4 = 16)!\"",
    "buddyTh": "\"ปุ่มตั้ง 16 ปุ่ม ทำไมใช้สายแค่ 8 เส้น? เพราะการจัดตารางเมทริกซ์ 4 แถว × 4 คอลัมน์ จุดตัดทั้ง 16 จุดจึงแทนปุ่มทั้ง 16 ปุ่มได้พอดี!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Row-Column Multiplexing</span> — Pulses 1 row LOW at a time and checks 4 columns.",
        "th": "<span class=\"hl-th\">การสแกนเมทริกซ์แถว-คอลัมน์</span> ประหยัดขาสัญญาณจาก 16 ขาเหลือเพียง 8 ขา"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Masked Password Display</span> — Prints `\"*\" * len(entered)` so spies can't peek!",
        "th": "<span class=\"hl-th\">การซ่อนรหัสผ่านเป็นดอกจัน (*)</span> ป้องกันคนแอบมองรหัสบนหน้าจอ OLED"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Servo Latch &amp; Siren</span> — Swings open on match, or sounds alarm on wrong PIN!",
        "th": "<span class=\"hl-th\">กลอนไฟฟ้าและสัญญาณเตือน</span> หมุนเปิดล็อกเมื่อรหัสถูก หรือร้องเตือนเมื่อกดรหัสผิด!"
      }
    ],
    "parts": [
      "b01",
      "b19",
      "b11",
      "b05",
      "servo",
      "b16"
    ],
    "concept": {
      "inLabel": "4×4 Keypad #19",
      "inSub": "4 แถว × 4 หลัก",
      "mcuLabel": "PIN == '2580'",
      "mcuSub": "เทียบรหัสลับ",
      "outLabel": "SG90 + OLED",
      "outSub": "ปลดกลอน / ไซเรน",
      "formula": "4 Rows (GP6..9) × 4 Cols (GP10..13) = 16 Keys!"
    },
    "conceptEn": "Peel the sticker on the back of your <span class=\"hl-en\">4×4 Keypad</span> to stick it cleanly onto a cardboard treasure box lid!",
    "conceptTh": "ด้านหลังแป้นกด <span class=\"hl-th\">4×4 ใน Box #19</span> มีแถบกาวในตัว แปะติดหน้ากล่องสมบัติกระดาษแข็งทำเป็นตู้เซฟส่วนตัวได้เท่สุด ๆ!",
    "gogglesEn": "Press `*` anytime to clear typos, and press `#` as your Enter key!",
    "gogglesTh": "ตั้งปุ่ม `*` สำหรับกดล้างรหัสเวลาพิมพ์ผิด และกดปุ่ม `#` เป็นปุ่ม Enter ยืนยันรหัสเหมือนตู้เซฟธนาคาร!",
    "sim": {
      "labelEn": "Test Vault PIN Verification:",
      "labelTh": "ลองทดสอบกดรหัสถูก (ปลดล็อก) เทียบกับรหัสผิด (ไซเรน):",
      "min": 0,
      "max": 1,
      "init": 1,
      "unit": "Match",
      "cut": 1,
      "op": ">=",
      "btnA": "🔑 Enter Correct PIN (2580#)",
      "valA": 1,
      "btnB": "🚨 Wrong PIN (9999#)",
      "valB": 0,
      "alertTxt": "ACCESS GRANTED! Servo Deadbolt UNLOCKED!",
      "safeTxt": "WRONG PIN! Siren Alarm Triggered!"
    },
    "hookupModules": [
      {
        "name": "4x4 KEYPAD #19",
        "pin": "R/C → GP6..13",
        "picoPin": "GP6..13",
        "color": "#0284c7"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#9333ea"
      },
      {
        "name": "SG90 + BUZ",
        "pin": "GP16 / GP15",
        "picoPin": "GP15/16",
        "color": "#ea580c"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● 4×4 KEYPAD (#19): Left 4 Row pins → <span class=\"pin-hl\">GP6..GP9</span> | Right 4 Col pins → <span class=\"pin-hl\">GP10..GP13</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● OLED (#11) &amp; BUZZER (#05): OLED on <span class=\"pin-hl\">GP0/GP1</span> | Buzzer S on <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-orange",
        "txt": "● SERVO + 4×AA (#16): 4×AA (+6V) → 1N4002 → +Rail → SG90 Red | SG90 Orange → <span class=\"pin-hl\">GP16</span> | Shared GND"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Secret PIN",
        "qEn": "Pick a 4-digit secret passcode string for `SECRET =`:",
        "qTh": "เลือกรหัสผ่านลับ 4 หลักสำหรับตั้งค่า `SECRET =`:",
        "opts": [
          {
            "v": "\"2580\"",
            "lbl": "\"2580\"",
            "ok": true,
            "en": "Locked in! Straight down the center column: 2-5-8-0!",
            "th": "ตั้งรหัสเรียบร้อยค่ะ! 2580 (แถวกลางเรียงลงมา)"
          },
          {
            "v": "\"1379\"",
            "lbl": "\"1379\"",
            "ok": true,
            "en": "Locked in! 4-corner secret spy code: 1-3-7-9!",
            "th": "ตั้งรหัสสายลับ 4 มุม 1379 เรียบร้อยค่ะ!"
          },
          {
            "v": "2580",
            "lbl": "2580 (int)",
            "ok": false,
            "en": "Keypad keys are text strings—wrap your PIN in quotes!",
            "th": "ค่าปุ่มที่อ่านได้เป็นข้อความ (String) ต้องใส่เครื่องหมายคำพูดครอบด้วยนะคะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Enter Key",
        "qEn": "Which bottom-right keypad symbol submits your PIN (`if k == ...:`)?",
        "qTh": "ปุ่มมุมขวาล่างตัวใดใช้กดเพื่อยืนยันส่งรหัสผ่าน (Enter)?",
        "opts": [
          {
            "v": "\"#\"",
            "lbl": "\"#\"",
            "ok": true,
            "en": "Yes! Pressing '#' checks whether code == SECRET!",
            "th": "ถูกต้องค่ะ! กด '#' เพื่อตรวจว่ารหัสตรงกับ SECRET หรือไม่"
          },
          {
            "v": "\"1\"",
            "lbl": "\"1\"",
            "ok": false,
            "en": "'1' is a digit you might need inside your PIN!",
            "th": "'1' เป็นปุ่มตัวเลขไว้พิมพ์รหัสค่ะ"
          },
          {
            "v": "\"\"",
            "lbl": "\"\"",
            "ok": false,
            "en": "Empty string means no key was pressed!",
            "th": "ข้อความว่างแปลว่ายังไม่ได้กดปุ่มใดเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Spy Mask",
        "qEn": "Hide typed digits on OLED by repeating `\"*\"` times `len(buf)`:",
        "qTh": "ซ่อนตัวเลขรหัสบนจอเป็นดอกจันตามจำนวนหลักที่พิมพ์ (`\"*\" * ...`):",
        "opts": [
          {
            "v": "len(buf)",
            "lbl": "len(buf)",
            "ok": true,
            "en": "Smart security! 3 digits typed → '***' shown on screen!",
            "th": "ปลอดภัยเหมือนตู้เอทีเอ็มเลยค่ะ! พิมพ์ 3 ตัวก็โชว์ *** 3 ดอก"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "'*' * 0 shows nothing at all, so you can't tell if a press registered!",
            "th": "คูณ 0 จะไม่ขึ้นดอกจันเลย ทำให้ไม่รู้ว่ากดติดหรือยังค่ะ"
          },
          {
            "v": "100",
            "lbl": "100",
            "ok": false,
            "en": "100 asterisks would overflow the 16-char screen!",
            "th": "100 ดอกจะล้นจอทันทีตั้งแต่ปุ่มแรกค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Loads Pin, PWM, and I2C hardware drivers.",
        "th": "ดึงคำสั่งขา Pin, PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED library and timing functions.",
        "th": "นำเข้าไดรเวอร์จอ OLED และคำสั่งเวลา"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT) for p in (6,7,8,9)]",
        "en": "4 Row output lines on GP6–GP9.",
        "th": "ตั้งสายแถวแนวนอน 4 เส้นที่ขา GP6–GP9"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_DOWN) for p in (10,11,12,13)]",
        "en": "4 Column input lines with pull-downs on GP10–GP13.",
        "th": "ตั้งสายคอลัมน์แนวตั้ง 4 เส้นที่ขา GP10–GP13"
      },
      {
        "c": "KEYS = [\"123A\",\"456B\",\"789C\",\"*0#D\"]; SECRET = {{1}}",
        "en": "4×4 key layout map and your secret 4-digit vault PIN!",
        "th": "แผนผังปุ่ม 4×4 และรหัสผ่านลับของตู้เซฟ!",
        "cp": "cp1"
      },
      {
        "c": "buz = PWM(Pin(15)); srv = PWM(Pin(16)); srv.freq(50)",
        "en": "Buzzer on GP15 and vault deadbolt servo on GP16.",
        "th": "ลำโพงที่ขา GP15 และเซอร์โวกลอนประตูที่ขา GP16"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED vault screen.",
        "th": "จอแสดงสถานะตู้เซฟ"
      },
      {
        "c": "def scan():",
        "en": "Energizes 1 row at a time to detect any pressed key!",
        "th": "ฟังก์ชันจ่ายไฟทีละแถวเพื่อตรวจว่าปุ่มช่องไหนถูกกด"
      },
      {
        "c": "    for r in range(4):",
        "en": "Loops across Rows 0..3.",
        "th": "ไล่สแกนแถวที่ 0 ถึง 3"
      },
      {
        "c": "        rows[r].high()",
        "en": "Drives row r HIGH briefly.",
        "th": "จ่ายไฟ HIGH เข้าแถว r"
      },
      {
        "c": "        for c in range(4):",
        "en": "Checks Columns 0..3.",
        "th": "เช็กคอลัมน์ที่ 0 ถึง 3"
      },
      {
        "c": "            if cols[c].value(): rows[r].low(); return KEYS[r][c]",
        "en": "Found intersection (r, c)! Returns the key character.",
        "th": "พบจุดตัด (r, c) ที่ถูกกด! ส่งตัวอักษรของปุ่มนั้นกลับไป"
      },
      {
        "c": "        rows[r].low()",
        "en": "Turns row r back LOW before moving on.",
        "th": "ปิดไฟแถว r ก่อนขยับไปเช็กแถวถัดไป"
      },
      {
        "c": "    return None",
        "en": "Returns None when no button is pressed.",
        "th": "คืนค่าว่างเมื่อยังไม่มีการกดปุ่ม"
      },
      {
        "c": "buf = \"\"",
        "en": "Stores digits typed so far.",
        "th": "ตัวแปรเก็บตัวเลขที่กำลังพิมพ์"
      },
      {
        "c": "while True:",
        "en": "Main vault security loop.",
        "th": "ลูปหลักเฝ้าระวังรหัสตู้เซฟ"
      },
      {
        "c": "    k = scan()",
        "en": "Checks keypad matrix.",
        "th": "สแกนอ่านปุ่มกด"
      },
      {
        "c": "    if k:",
        "en": "A key was pressed! Play crisp keypad beep.",
        "th": "เมื่อมีการกดปุ่ม ให้ส่งเสียงติ๊ดตอบรับ"
      },
      {
        "c": "        buz.freq(1100); buz.duty_u16(20000); time.sleep_ms(60); buz.duty_u16(0)",
        "en": "Short tactile feedback chirp.",
        "th": "เสียงปุ่มกดสั้น ๆ 60 มิลลิวินาที"
      },
      {
        "c": "        if k == \"*\": buf = \"\"",
        "en": "'*' clears your typed buffer.",
        "th": "กด '*' เพื่อล้างรหัสเริ่มพิมพ์ใหม่"
      },
      {
        "c": "        elif k == {{2}}:",
        "en": "'#' submits the typed PIN for verification!",
        "th": "กด '#' เพื่อส่งรหัสเข้าตรวจสอบ!",
        "cp": "cp2"
      },
      {
        "c": "            if buf == SECRET: srv.duty_ns(1800000); time.sleep_ms(200); srv.duty_ns(1500000)",
        "en": "PIN MATCH! Spins servo latch open!",
        "th": "รหัสถูกต้อง! หมุนเซอร์โวปลดกลอนตู้เซฟทันที!"
      },
      {
        "c": "            else: buz.freq(300); buz.duty_u16(30000); time.sleep_ms(500); buz.duty_u16(0)",
        "en": "WRONG PIN! Sounds low warning buzzer!",
        "th": "รหัสผิด! ส่งเสียงทุ้มเตือนภัยยาว 0.5 วินาที!"
      },
      {
        "c": "            buf = \"\"",
        "en": "Resets buffer after checking.",
        "th": "ล้างค่าเตรียมรับรหัสรอบใหม่"
      },
      {
        "c": "        else: buf = (buf + k)[:6]",
        "en": "Appends digit (up to 6 chars).",
        "th": "เก็บตัวเลขต่อท้ายรหัสที่พิมพ์"
      },
      {
        "c": "        time.sleep_ms(180)",
        "en": "Debounce pause so 1 press = 1 digit.",
        "th": "หน่วงกันปุ่มซ้ำ"
      },
      {
        "c": "    oled.fill(0); oled.text(\"PIN: \" + \"*\" * {{3}}, 8, 12); oled.show(); time.sleep_ms(30)",
        "en": "Masks digits as asterisks on OLED!",
        "th": "แสดงรหัสที่พิมพ์เป็นดอกจันป้องกันคนแอบดู!",
        "cp": "cp3"
      }
    ],
    "states": {
      "aTop": "TYPING PIN",
      "aScreen": "PIN: ***",
      "aEn": "Secret Asterisk Mask",
      "aTh": "ซ่อนตัวเลขเป็นดอกจัน ***",
      "bTop": "2580 + # (MATCH!)",
      "bScreen": "UNLOCKED! SERVO OPEN",
      "bEn": "Deadbolt Swings Open!",
      "bTh": "รหัสถูก! เซอร์โวปลดล็อก"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Wrong numbers appear (e.g. pressing 1 shows D)? Reverse the 8-pin ribbon order (`GP13..GP6`)!",
        "th": "กดเลข 1 แล้วขึ้นตัวอื่น? สลับด้านขั้วสายแพ 8 เส้นของคีย์แพด (`GP6..GP13`) ก็จะตรงทุกปุ่มทันที!"
      },
      {
        "color": "rose",
        "en": "2. Press `A` to add a \"Lock Door\" button (`srv.duty_ns(1200000)`) that re-locks your vault!",
        "th": "ตั้งปุ่ม `A` เพิ่มให้ทำหน้าที่สั่งหมุนเซอร์โวล็อกกลอนกลับเข้าที่ได้สะดวกมาก!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 3-Strike Lockout — Freeze the keypad for 30 seconds after 3 wrong PIN attempts!",
        "th": "ทำระบบล็อกหน้าจอ 30 วินาทีหากมีคนเดารหัสผิดติดกันครบ 3 ครั้ง!"
      },
      {
        "color": "green",
        "en": "2. Tamper PIR Alarm (<span class=\"hl-en\">Box #07</span>) — Sound siren if box moves while locked!",
        "th": "ใส่เซนเซอร์ <span class=\"hl-th\">Box #07 หรือ #09</span> ในกล่อง ถ้ายกกล่องหนีตอนล็อกอยู่ให้ไซเรนดังทันที!"
      },
      {
        "color": "amber",
        "en": "3. Halo Status Ring (<span class=\"hl-en\">Box #17</span>) — Spin green animation on unlock, flash red on deny!",
        "th": "พ่วงวงแหวนไฟ <span class=\"hl-th\">Box #17</span> หมุนไฟสีเขียวต้อนรับเมื่อปลดล็อกสำเร็จ!"
      }
    ]
  },
  {
    "id": "I-06",
    "level": "Intermediate",
    "coverPill": "Digital Tape Measure",
    "titleEn": "Ultrasonic Digital Tape Measure!",
    "titleTh": "ตลับเมตรคลื่นเสียงดิจิทัลพร้อมปุ่มล็อกค่า!",
    "theme": "tape-measure",
    "oledPreview": "142.5cm | 56.1in",
    "callout": "HOLD!",
    "introEn": "Build a handheld <span class=\"hl-en\">digital room-measuring tool</span> showing live `cm` + `inches` on OLED with an <span class=\"hl-en\">Arcade HOLD Button</span>!",
    "introTh": "สร้าง <span class=\"hl-th\">ตลับเมตรดิจิทัลพกพา</span> วัดความกว้างห้องเป็น `ซม.` และ `นิ้ว` สดบนจอ พร้อมปุ่ม <span class=\"hl-th\">HOLD ล็อกตัวเลขค้างบนหน้าจอ</span>!",
    "buddyEn": "\"Test your ultrasonic tape measure against your golden Box #22 PCB Ruler at 10 cm and 15 cm to verify its accuracy!\"",
    "buddyTh": "\"ลองวางหนังสือที่ระยะ 10 ซม. และ 15 ซม. เทียบกับไม้บรรทัดทองคำ Box #22 เพื่อตรวจสอบความแม่นยำของตลับเมตรที่เราสร้างเองดูสิ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">3-Sample Median/Average</span> — Smooths jittery air echoes for rock-steady readings.",
        "th": "<span class=\"hl-th\">การหาค่าเฉลี่ยลดสัญญาณรบกวน</span> วัด 3 ครั้งติดกันแล้วเฉลี่ยให้ตัวเลขนิ่งอ่านชัด"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Metric &amp; Imperial Math</span> — `inches = cm / 2.54` converts units live.",
        "th": "<span class=\"hl-th\">การแปลงหน่วยวัดสากล</span> หารด้วย 2.54 เพื่อแสดงค่าหน่วยนิ้วคู่กับเซนติเมตร"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Measurement Freeze (`HOLD`)</span> — Latches reading on screen just like Multimeter #24!",
        "th": "<span class=\"hl-th\">ฟังก์ชันล็อกหน้าจอ HOLD</span> กดค้างค่าที่วัดได้เหมือนปุ่ม HOLD บนมัลติมิเตอร์รุ่นโปร!"
      }
    ],
    "parts": [
      "b01",
      "b13",
      "b02",
      "b11",
      "b18",
      "b22"
    ],
    "concept": {
      "inLabel": "HC-SR04 + #18",
      "inSub": "วัดระยะ + ปุ่มล็อก",
      "mcuLabel": "3-Ping Avg",
      "mcuSub": "cm & inch",
      "outLabel": "OLED #11",
      "outSub": "142.5 cm [HOLD]",
      "formula": "inches = cm / 2.54   •   avg_cm = (d1 + d2 + d3) / 3"
    },
    "conceptEn": "Aim the two silver sonar cylinders squarely at a flat wall or book, then tap <span class=\"hl-en\">Arcade Button (GP14)</span> to freeze the measurement!",
    "conceptTh": "เล็งกระบอกโซนาร์ทั้ง 2 ตาให้ตั้งฉากกับผนังหรือหนังสือ แล้วกดปุ่ม <span class=\"hl-th\">GP14 เพื่อล็อกค่า HOLD</span> เดินกลับมาจดตัวเลขได้สบาย!",
    "gogglesEn": "Remember to add the length of your breadboard (~8.2 cm) if measuring wall-to-wall from the back edge!",
    "gogglesTh": "ตลับเมตรเลเซอร์ของช่างมืออาชีพจะบวกความยาวตัวเครื่องเข้าไปด้วย เราสามารถบวก `+ 8.2` ซม. ชดเชยความยาวบอร์ดได้เช่นกัน!",
    "sim": {
      "labelEn": "Aim Ultrasonic Tape at Wall (5 – 250 cm):",
      "labelTh": "ลองเลื่อนวัดระยะผนังห้อง (5 – 250 ซม.):",
      "min": 5,
      "max": 250,
      "init": 142,
      "unit": "cm",
      "cut": 100,
      "op": ">=",
      "btnA": "📏 Far Wall (185 cm / 72.8 in)",
      "valA": 185,
      "btnB": "📐 Desk Book (15 cm / 5.9 in)",
      "valB": 15,
      "alertTxt": "LONG RANGE (>= 1.00 m)! Dual cm + inch Readout!",
      "safeTxt": "Close-Range Bench Measurement (< 100 cm)"
    },
    "hookupModules": [
      {
        "name": "SONAR #13",
        "pin": "GP2 / GP3",
        "picoPin": "GP2/GP3",
        "color": "#0284c7"
      },
      {
        "name": "HOLD BTN #18",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● SONAR (#13 + #02): VCC → <span class=\"pin-hl\">VBUS (5V)</span> | Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ/2kΩ divider → <span class=\"pin-hl\">GP3</span> | GND → GND"
      },
      {
        "cls": "wire-red",
        "txt": "● HOLD BUTTON (#18): Switch → <span class=\"pin-hl\">GP14</span> &amp; GND"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Average of 3",
        "qEn": "Summing 3 sonar pings (`s += ping()`), divide `s /` by what for the <span class=\"hl-en\">mean</span>?",
        "qTh": "บวกค่าระยะทางรวมกัน 3 ครั้ง ต้องหารด้วยเลขอะไรเพื่อหา <span class=\"hl-th\">ค่าเฉลี่ย</span>?",
        "opts": [
          {
            "v": "3",
            "lbl": "/ 3",
            "ok": true,
            "en": "Exact! Sum of 3 samples divided by 3 = smooth average!",
            "th": "ถูกต้องค่ะ! บวกกัน 3 ครั้งแล้วหาร 3 ช่วยให้ตัวเลขนิ่งเสถียร"
          },
          {
            "v": "100",
            "lbl": "/ 100",
            "ok": false,
            "en": "Dividing by 100 would shrink 150 cm down to 4.5!",
            "th": "หาร 100 ค่าจะเพี้ยนเล็กลงไปเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "/ 0",
            "ok": false,
            "en": "Dividing by zero raises ZeroDivisionError!",
            "th": "ทางคณิตศาสตร์และคอมพิวเตอร์ห้ามหารด้วย 0 เด็ดขาดค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • cm to Inches",
        "qEn": "1 inch equals `2.54` centimetres. Convert `cm` to inches via `cm / ...`:",
        "qTh": "1 นิ้ว เท่ากับ `2.54` เซนติเมตร แปลงซม.เป็นนิ้วด้วยการหารด้วยเลขใด?",
        "opts": [
          {
            "v": "2.54",
            "lbl": "2.54",
            "ok": true,
            "en": "Spot on! 25.4 cm ÷ 2.54 = 10.0 inches!",
            "th": "แม่นเป๊ะค่ะ! หารด้วย 2.54 ได้ค่าหน่วยนิ้วมาตรฐานสากล"
          },
          {
            "v": "12",
            "lbl": "12",
            "ok": false,
            "en": "12 inches is 1 foot—1 inch is 2.54 cm!",
            "th": "12 นิ้วคือ 1 ฟุตค่ะ ถ้าแปลงจากซม.ต้องหาร 2.54"
          },
          {
            "v": "60",
            "lbl": "60",
            "ok": false,
            "en": "60 is seconds per minute!",
            "th": "60 คือวินาทีต่อนาทีค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Toggle HOLD",
        "qEn": "Flip boolean `hold` between `True` and `False` on each press with `hold = not ...`:",
        "qTh": "สลับสถานะล็อกหน้าจอไป-กลับ (`True` ↔ `False`) ทุกครั้งที่กดปุ่มด้วย `hold = not ...`:",
        "opts": [
          {
            "v": "hold",
            "lbl": "not hold",
            "ok": true,
            "en": "Clean Python idiom! `hold = not hold` toggles freeze ON and OFF!",
            "th": "เขียนโค้ดได้เฉียบมากค่ะ! `hold = not hold` กดครั้งแรกค้างค่า กดซ้ำปลดล็อก"
          },
          {
            "v": "False",
            "lbl": "not False",
            "ok": false,
            "en": "`not False` stays True forever so you could never un-hold!",
            "th": "ถ้าเขียน `not False` จะล็อกค้างตลอด ปลดล็อกไม่ได้เลยค่ะ"
          },
          {
            "v": "True",
            "lbl": "not True",
            "ok": false,
            "en": "`not True` stays False forever so HOLD would never activate!",
            "th": "`not True` เป็น False เสมอ ปุ่ม HOLD จะไม่ทำงานค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, I2C, time_pulse_us",
        "en": "Loads Pin, I2C, and microsecond pulse timer.",
        "th": "ดึงคำสั่งขา Pin, จอ I2C และตัวจับเวลาพัลส์เสียง"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED screen driver and delays.",
        "th": "นำเข้าไดรเวอร์จอ OLED และคำสั่งหน่วงเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN)",
        "en": "HC-SR04 Trig on GP2 and divided Echo on GP3.",
        "th": "ขา Trig ที่ GP2 และขา Echo (ผ่านตัวต้านทานแบ่งแรงดัน) ที่ GP3"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "HOLD freeze button on GP14.",
        "th": "ปุ่มกดล็อกหน้าจอ HOLD ที่ขา GP14"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED readout.",
        "th": "หน้าจอ OLED แสดงค่าระยะทาง"
      },
      {
        "c": "def ping():",
        "en": "Single ultrasonic distance measurement in cm.",
        "th": "ฟังก์ชันยิงคลื่นเสียงวัดระยะ 1 ครั้ง"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "10 µs ultrasonic trigger chirp.",
        "th": "ส่งพัลส์กระตุ้น 10 ไมโครวินาที"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 25000)",
        "en": "Measures returning echo pulse width.",
        "th": "จับเวลาเสียงสะท้อนที่เด้งกลับมา"
      },
      {
        "c": "    return 0 if t < 0 else (t * 0.0343) / 2",
        "en": "Converts round-trip time to centimetres.",
        "th": "แปลงเวลาเป็นระยะทางเซนติเมตร"
      },
      {
        "c": "hold = False; cm = 0.0",
        "en": "Starts in live-measuring mode (`hold = False`).",
        "th": "เริ่มต้นในโหมดวัดค่าสด (`hold = False`)"
      },
      {
        "c": "while True:",
        "en": "Main digital tape measure loop.",
        "th": "ลูปหลักตลับเมตรดิจิทัล"
      },
      {
        "c": "    if btn.value() == 0: hold = not {{3}}; time.sleep_ms(250)",
        "en": "Pressing button toggles HOLD freeze ON/OFF!",
        "th": "กดปุ่มเพื่อสลับโหมดล็อกค่า HOLD กับโหมดวัดสด!",
        "cp": "cp3"
      },
      {
        "c": "    if not hold:",
        "en": "Updates distance only when not frozen.",
        "th": "ถ้าไม่ได้ล็อกหน้าจอ ให้วัดระยะทางใหม่"
      },
      {
        "c": "        cm = (ping() + ping() + ping()) / {{1}}",
        "en": "Averages 3 pings for smooth precision!",
        "th": "ยิงวัด 3 ครั้งแล้วหาค่าเฉลี่ยให้ตัวเลขนิ่งเป๊ะ!",
        "cp": "cp1"
      },
      {
        "c": "    inc = cm / {{2}}; oled.fill(0)",
        "en": "Converts cm to inches and clears screen.",
        "th": "แปลงค่าเซนติเมตรเป็นหน่วยนิ้วและล้างหน้าจอ",
        "cp": "cp2"
      },
      {
        "c": "    oled.text(\"HOLD\" if hold else \"LIVE TAPE:\", 0, 2)",
        "en": "Shows 'HOLD' badge when frozen!",
        "th": "โชว์สถานะ HOLD เมื่อล็อกค่าอยู่"
      },
      {
        "c": "    oled.text(\"{:.1f}cm {:.1f}in\".format(cm, inc), 0, 18); oled.show(); time.sleep_ms(100)",
        "en": "Displays both cm and inches side by side!",
        "th": "แสดงทั้งหน่วยซม.และหน่วยนิ้วคู่กันบนหน้าจอ!"
      }
    ],
    "states": {
      "aTop": "LIVE MEASURING",
      "aScreen": "142.5cm  56.1in",
      "aEn": "3-Sample Smooth Avg",
      "aTh": "วัดระยะสด 2 หน่วยคู่กัน",
      "bTop": "BUTTON PRESSED!",
      "bScreen": "HOLD: 142.5cm 56.1in",
      "bEn": "Reading Locked on OLED!",
      "bTh": "ล็อกตัวเลขค้างไว้จดบันทึก!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Fluctuates on soft curtains/pillows? Cloth absorbs sound—aim at solid flat books or walls!",
        "th": "วัดผ้าม่านหรือหมอนแล้วค่าแกว่ง? ผ้านุ่มจะดูดซับคลื่นเสียง ให้เล็งวัดกับผนังแข็งหรือปกหนังสือจะได้ค่าแม่นยำมาก!"
      },
      {
        "color": "rose",
        "en": "2. Power HC-SR04 VCC from <span class=\"hl-en\">5V (VBUS)</span> and always keep the `1kΩ + 2kΩ` divider on GP3!",
        "th": "จ่ายไฟ VCC โซนาร์จากช่อง <span class=\"hl-th\">5V (VBUS)</span> และคงตัวต้านทานแบ่งแรงดันที่ขา GP3 เสมอ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Area Calculator (<span class=\"hl-en\">2 Clicks</span>) — Lock Length `L`, lock Width `W`, and compute `L × W` cm²!",
        "th": "อัปเกรดให้กดวัดกว้าง × ยาว แล้วคำนวณพื้นที่ตารางเซนติเมตรอัตโนมัติ!"
      },
      {
        "color": "green",
        "en": "2. Portable Battery Pack (<span class=\"hl-en\">Box #16 + 1N4002</span>) — Unplug USB and walk around measuring rooms!",
        "th": "ต่อรางถ่านพกพา <span class=\"hl-th\">Box #16 ผ่านไดโอด 1N4002</span> ถอดสาย USB เดินวัดรอบบ้านได้จริง!"
      },
      {
        "color": "amber",
        "en": "3. Parking Sensor Beep (<span class=\"hl-en\">Box #05</span>) — Beep faster and faster as distance shrinks under 40 cm!",
        "th": "เพิ่มเสียงถอยจอดรถยนต์ด้วย <span class=\"hl-th\">Box #05</span> ยิ่งใกล้เสียงติ๊ดยิ่งถี่เร็วขึ้น!"
      }
    ]
  },
  {
    "id": "I-07",
    "level": "Intermediate",
    "coverPill": "Joystick Pixel Dodge",
    "titleEn": "Thumb-Joystick Pixel Dodge Game!",
    "titleTh": "เกมยานอวกาศหลบอุกกาบาตบังคับด้วยจอยสติ๊ก!",
    "theme": "pixel-dodge",
    "oledPreview": ">=>   *    SC:14",
    "callout": "DODGE!",
    "introEn": "Steer a pixel starship up and down on your <span class=\"hl-en\">0.91\" OLED</span> using the <span class=\"hl-en\">KY-023 Analog Thumb Joystick (#14)</span> to dodge incoming meteors!",
    "introTh": "บังคับยานอวกาศพิกเซลขึ้น-ลงบนหน้าจอ <span class=\"hl-th\">OLED</span> ด้วย <span class=\"hl-th\">จอยสติ๊กเกมแอนะล็อก (#14)</span> เพื่อบินหลบฝนอุกกาบาตสะสมคะแนน!",
    "buddyEn": "\"Inside your PS2 joystick are TWO 10kΩ potentiometers at 90° angles (VRx & VRy) plus a click switch when you press the stick down!\"",
    "buddyTh": "\"ข้างในจอยสติ๊ก Box #14 ซ่อนโพเทนชิออมิเตอร์ไว้ 2 ตัวตั้งฉากกัน (แกน X ซ้าย-ขวา และแกน Y ขึ้น-ลง) แถมกดหัวจอยลงเป็นปุ่มยิงได้ด้วย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">2D Coordinate Game Loop</span> — Updates ship `y` and meteor `(mx, my)` at 25 FPS.",
        "th": "<span class=\"hl-th\">ลูปเกมพิกัด 2 มิติ</span> คำนวณตำแหน่งยานและอุกกาบาต 25 เฟรมต่อวินาที"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Bounding-Box Collision</span> — Detects crash when `mx < 18` and `abs(y - my) < 7`!",
        "th": "<span class=\"hl-th\">อัลกอริทึมตรวจจับการชน</span> เช็กระยะซ้อนทับระหว่างตัวยานกับก้อนอุกกาบาต!"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Progressive Speed Curve</span> — Meteors fly faster as your score climbs!",
        "th": "<span class=\"hl-th\">ความเร็วไต่ระดับตามคะแนน</span> ยิ่งหลบได้เยอะ อุกกาบาตยิ่งพุ่งไวท้าทายฝีมือ!"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Joystick #14",
      "inSub": "VRy → GP26",
      "mcuLabel": "Game Engine",
      "mcuSub": "เช็กพิกัดชนกัน",
      "outLabel": "OLED + SFX",
      "outSub": "ยาน >=> หลบ *",
      "formula": "ship_y = (joy_y.read_u16() * 24) // 65536"
    },
    "conceptEn": "Power KY-023 `+5V` pin from <span class=\"hl-en\">Pico 3V3</span> (not 5V!) so its X/Y analog outputs sweep `0V – 3.3V` safely into `GP26`/`GP27`!",
    "conceptTh": "เคล็ดลับสำคัญ: ต่อขาไฟเลี้ยง `+5V` ของจอยสติ๊กเข้ากับช่อง <span class=\"hl-th\">3V3 ของบอร์ด Pico</span> เพื่อให้แรงดันขา VRx/VRy อยู่ในช่วง 0–3.3V พอดีกับขา ADC!",
    "gogglesEn": "Click the thumbstick straight down (`SW` pin on GP14) to restart after a crash!",
    "gogglesTh": "กดหัวจอยสติ๊กลงตรง ๆ (`ขา SW ที่ GP14`) เพื่อกดเริ่มเกมตารอบใหม่หลังชนอุกกาบาตได้เลย!",
    "sim": {
      "labelEn": "Move Starship Y-Position vs Meteor at Y=12:",
      "labelTh": "ลองโยกจอยเปลี่ยนความสูงยาน (Y=0..24) หลบอุกกาบาตที่ Y=12:",
      "min": 0,
      "max": 24,
      "init": 2,
      "unit": "px",
      "cut": 7,
      "op": ">",
      "btnA": "🚀 Dodge High (Y = 2, Safe!)",
      "valA": 2,
      "btnB": "💥 Fly Into Lane (Y = 12)",
      "valB": 12,
      "alertTxt": "CRASH LANE! Move Joystick Up to Dodge!",
      "safeTxt": "CLEAN DODGE! +1 Score & Arcade Blip!"
    },
    "hookupModules": [
      {
        "name": "JOYSTICK #14",
        "pin": "VRy→26 SW→14",
        "picoPin": "GP14/26",
        "color": "#0284c7"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#9333ea"
      },
      {
        "name": "BUZZER #05",
        "pin": "S → GP15",
        "picoPin": "GP15",
        "color": "#16a34a"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● JOYSTICK (#14): +5V pin → <span class=\"pin-hl\">3V3</span> | GND → GND | VRy → <span class=\"pin-hl\">GP26</span> | SW → <span class=\"pin-hl\">GP14</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Y-Axis ADC",
        "qEn": "Which ADC pin reads the joystick's vertical <span class=\"hl-en\">VRy</span> movement?",
        "qTh": "ขาแกนตั้ง `VRy` ของจอยสติ๊กต่อเข้าขาแอนะล็อกขาไหน?",
        "opts": [
          {
            "v": "26",
            "lbl": "ADC(26)",
            "ok": true,
            "en": "Yes! GP26 reads smooth vertical thumbstick tilt.",
            "th": "ถูกต้องค่ะ! ขา GP26 อ่านการโยกจอยขึ้น-ลง"
          },
          {
            "v": "0",
            "lbl": "ADC(0)",
            "ok": false,
            "en": "GP0 is OLED I2C SDA!",
            "th": "ขา GP0 ใช้ส่งภาพขึ้นจอ OLED ค่ะ"
          },
          {
            "v": "15",
            "lbl": "ADC(15)",
            "ok": false,
            "en": "GP15 is the sound-effects buzzer!",
            "th": "ขา GP15 ใช้ทำเสียงเอฟเฟกต์เกมค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Meteor Motion",
        "qEn": "Meteors spawn on the right (`mx = 120`) and fly LEFT. Update `mx` each frame by:",
        "qTh": "อุกกาบาตเกิดทางขวา (`mx = 120`) แล้วพุ่งมาทางซ้าย (`x=0`) ต้องอัปเดตค่า `mx` อย่างไร?",
        "opts": [
          {
            "v": "-=",
            "lbl": "mx -= spd",
            "ok": true,
            "en": "Spot on! Subtracting speed moves the meteor leftward toward x=0!",
            "th": "แม่นมากค่ะ! ลบค่าพิกัด x ลงเรื่อย ๆ อุกกาบาตจึงพุ่งจากขวาไปซ้าย"
          },
          {
            "v": "+=",
            "lbl": "mx += spd",
            "ok": false,
            "en": "+= would fly off the right edge of the screen forever!",
            "th": "ถ้าบวกเพิ่ม อุกกาบาตจะลอยหลุดขอบขวาหายไปเลยค่ะ"
          },
          {
            "v": "*=",
            "lbl": "mx *= spd",
            "ok": false,
            "en": "*= would catapult mx to infinity in 2 frames!",
            "th": "ถ้าคูณ พิกัดจะพุ่งทะลุจอทันทีในพริบตาค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Score Point",
        "qEn": "Each time a meteor safely passes `mx < 0`, add 1 point to `score`:",
        "qTh": "ทุกครั้งที่หลบอุกกาบาตพ้นขอบซ้าย (`mx < 0`) ให้บวกคะแนนเพิ่ม 1 แต้ม:",
        "opts": [
          {
            "v": "1",
            "lbl": "+= 1",
            "ok": true,
            "en": "Arcade classic! +1 point and spawn the next meteor!",
            "th": "เยี่ยมเลยค่ะ! บวกคะแนนทีละ 1 แต้มแล้วปล่อยลูกถัดไป"
          },
          {
            "v": "0",
            "lbl": "+= 0",
            "ok": false,
            "en": "+= 0 would keep your score stuck at 0 forever!",
            "th": "บวก 0 คะแนนก็จะไม่เพิ่มขึ้นเลยค่ะ"
          },
          {
            "v": "-5",
            "lbl": "+= -5",
            "ok": false,
            "en": "-5 punishes you for dodging successfully!",
            "th": "หลบพ้นแล้วคะแนนติดลบไม่ได้สิคะ!"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Loads Pin, ADC joystick, PWM audio, and I2C OLED.",
        "th": "ดึงเครื่องมือขา Pin, ADC, เสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, random, time",
        "en": "Imports OLED driver, random lane picker, and timer.",
        "th": "นำเข้าไดรเวอร์จอ ตัวสุ่มเลนอุกกาบาต และเวลา"
      },
      {
        "c": "jy = ADC({{1}}); sw = Pin(14, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Joystick Y-axis on GP26, click-reset on GP14, SFX on GP15.",
        "th": "แกนจอยที่ GP26, ปุ่มกดรีเซ็ตที่ GP14 และลำโพงที่ GP15",
        "cp": "cp1"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 arcade game screen.",
        "th": "เปิดหน้าจอเกม 128×32 พิกเซล"
      },
      {
        "c": "mx = 120; my = 12; score = 0",
        "en": "Initial meteor coordinates and player score.",
        "th": "ตั้งพิกัดเริ่มต้นของอุกกาบาตและคะแนน"
      },
      {
        "c": "while True:",
        "en": "25-FPS arcade game loop!",
        "th": "ลูปเกมความเร็ว 25 เฟรมต่อวินาที!"
      },
      {
        "c": "    y = (jy.read_u16() * 24) // 65536",
        "en": "Maps thumbstick tilt onto vertical screen rows 0..24.",
        "th": "แปลงมุมโยกจอยเป็นตำแหน่งความสูงยาน 0..24 พิกเซล"
      },
      {
        "c": "    mx {{2}} 5 + (score // 5)",
        "en": "Flies meteor left—and speeds up every 5 points!",
        "th": "เคลื่อนอุกกาบาตมาทางซ้าย และเร็วขึ้นทุก ๆ 5 คะแนน!",
        "cp": "cp2"
      },
      {
        "c": "    if mx < 0:",
        "en": "Meteor passed safely behind your starship!",
        "th": "หลบอุกกาบาตพ้นขอบซ้ายสำเร็จ!"
      },
      {
        "c": "        mx = 122; my = random.choice((0, 12, 24)); score += {{3}}",
        "en": "Respawns meteor in a random lane and awards +1 point!",
        "th": "สุ่มปล่อยอุกกาบาตลูกใหม่ใน 3 เลน พร้อมบวก 1 คะแนน!",
        "cp": "cp3"
      },
      {
        "c": "        buz.freq(1300); buz.duty_u16(18000); time.sleep_ms(25); buz.duty_u16(0)",
        "en": "Plays a quick point-scored blip!",
        "th": "ส่งเสียงติ๊ดได้แต้ม!"
      },
      {
        "c": "    if mx < 20 and abs(y - my) < 7:",
        "en": "Collision check: did the meteor hit your ship?",
        "th": "เช็กการชน: อุกกาบาตซ้อนทับตำแหน่งยานหรือไม่?"
      },
      {
        "c": "        oled.fill(0); oled.text(\"BOOM! SCORE:\" + str(score), 6, 12); oled.show()",
        "en": "Game Over screen showing your final score!",
        "th": "ขึ้นหน้าจอจบเกมพร้อมคะแนนรวมที่ทำได้!"
      },
      {
        "c": "        buz.freq(180); buz.duty_u16(28000); time.sleep_ms(400); buz.duty_u16(0)",
        "en": "Deep retro explosion sound!",
        "th": "ส่งเสียงระเบิดทุ้มสไตล์เกมอาร์เคด!"
      },
      {
        "c": "        while sw.value() == 1: time.sleep_ms(30)",
        "en": "Waits until you click the thumbstick down to replay!",
        "th": "รอจนกว่าจะกดหัวจอยสติ๊กลงเพื่อเริ่มเล่นตาใหม่!"
      },
      {
        "c": "        mx = 122; score = 0",
        "en": "Resets game state.",
        "th": "รีเซ็ตตำแหน่งและคะแนนเริ่มใหม่"
      },
      {
        "c": "    oled.fill(0); oled.text(\">=>\", 2, y); oled.text(\"*\", mx, my)",
        "en": "Draws your '>= >' starship and '*' meteor!",
        "th": "วาดยานอวกาศ '>=>' และอุกกาบาต '*'"
      },
      {
        "c": "    oled.text(str(score), 108, 0); oled.show(); time.sleep_ms(35)",
        "en": "Draws live score in top-right corner!",
        "th": "แสดงคะแนนสดที่มุมขวาบนของจอ!"
      }
    ],
    "states": {
      "aTop": "FLYING & DODGING",
      "aScreen": ">=>     *      14",
      "aEn": "25 FPS Smooth Control",
      "aTh": "โยกจอยหลบ • เก็บคะแนนสด",
      "bTop": "COLLISION!",
      "bScreen": "BOOM! SCORE: 14",
      "bEn": "Click Stick to Replay!",
      "bTh": "ชนอุกกาบาต! กดหัวจอยเริ่มใหม่"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Ship moves left/right instead of up/down? Swap the `VRx` and `VRy` wires (or rotate joystick 90°)!",
        "th": "โยกขึ้นลงไม่ตรงทิศ? หมุนวางตัวโมดูลจอยสติ๊ก 90 องศาให้ตรงกับทิศมือจับได้เลย!"
      },
      {
        "color": "rose",
        "en": "2. Always power KY-023 from <span class=\"hl-en\">3V3</span> so center stick sits right around `32768` (`y = 12`)!",
        "th": "ต่อไฟเลี้ยงจอยเข้าช่อง <span class=\"hl-th\">3V3</span> เมื่อปล่อยมือตรงกลาง ยานจะลอยอยู่กึ่งกลางจอ (`y = 12`) พอดีเป๊ะ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Laser Blaster (`SW` Click) — Press stick to fire a `---` laser beam that destroys the meteor!",
        "th": "อัปเกรดให้กดหัวจอยยิงลำแสงเลเซอร์ทำลายอุกกาบาตตรงหน้าได้!"
      },
      {
        "color": "green",
        "en": "2. Shield Halo (<span class=\"hl-en\">Box #17 Ring</span>) — Light 3 green shield LEDs for 3 lives before Game Over!",
        "th": "ใช้วงแหวนไฟ <span class=\"hl-th\">Box #17</span> แสดงพลังเกราะป้องกัน 3 ชีวิตก่อนจบเกม!"
      },
      {
        "color": "amber",
        "en": "3. High-Score Memory — Save `best = max(best, score)` across rounds!",
        "th": "เพิ่มตัวแปรบันทึกสถิติคะแนนสูงสุดประจำวัน (`High Score`)!"
      }
    ]
  },
  {
    "id": "I-08",
    "level": "Intermediate",
    "coverPill": "Simon Memory Halo",
    "titleEn": "Simon-Says Memory Halo Challenge!",
    "titleTh": "เกมจำลำดับสีและเสียงประลองความจำ!",
    "theme": "simon-halo",
    "oledPreview": "MEMORY LVL: 07!",
    "callout": "REPEAT!",
    "introEn": "Watch your <span class=\"hl-en\">12-LED Halo Ring</span> flash 4 colour quadrants with musical tones, then repeat the growing pattern on your <span class=\"hl-en\">1×4 Keypad</span>!",
    "introTh": "จ้องจำลำดับแสงสี 4 ทิศบน <span class=\"hl-th\">วงแหวนไฟ 12 ดวง</span> พร้อมเสียงดนตรี แล้วกดทวนลำดับให้ถูกต้องบน <span class=\"hl-th\">แป้นกด 4 ปุ่ม</span> ไต่เลเวลความจำ!",
    "buddyEn": "\"Each round appends 1 new random step (`seq.append(...)`) to a Python list! How many steps can your working memory hold?\"",
    "buddyTh": "\"ในแต่ละด่าน โปรแกรมจะสุ่มเพิ่มลำดับสีต่อท้ายเข้าไปในลิสต์ Python ทีละ 1 ขั้น มาท้าดวลกันว่าจำได้สูงสุดกี่เลเวล!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Dynamic List Growth</span> — `seq.append(randint(0, 3))` builds the puzzle.",
        "th": "<span class=\"hl-th\">โครงสร้างข้อมูลลิสต์แบบยืดหยุ่น</span> เพิ่มโจทย์ลำดับสีสะสมยาวขึ้นทีละด่าน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Quadrant Pixel Mapping</span> — Groups 12 LEDs into 4 glowing 3-LED arcs!",
        "th": "<span class=\"hl-th\">การแบ่งโซนวงแหวน 4 ทิศ</span> แบ่งหลอด 12 ดวงออกเป็น 4 เสี้ยว เสี้ยวละ 3 ดวง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Dual-Sensory Memory</span> — Pairing colour + musical pitch boosts brain recall!",
        "th": "<span class=\"hl-th\">การจำผสานภาพและเสียง</span> จับคู่แต่ละสีกับโน้ตดนตรีช่วยให้สมองจดจำได้แม่นขึ้น!"
      }
    ],
    "parts": [
      "b01",
      "b17",
      "b19",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "4 Keys #19",
      "inSub": "กดทวนลำดับ 0..3",
      "mcuLabel": "seq List",
      "mcuSub": "[2, 0, 3, 1...]",
      "outLabel": "Ring + Buzzer",
      "outSub": "โชว์ 4 เสี้ยวสี+โน้ต",
      "formula": "quadrant q lights pixels (q*3), (q*3 + 1), (q*3 + 2)"
    },
    "conceptEn": "Quadrant 0 = Red (`262 Hz`), Quadrant 1 = Green (`330 Hz`), Quadrant 2 = Blue (`392 Hz`), Quadrant 3 = Gold (`523 Hz`)!",
    "conceptTh": "แบ่งเป็น 4 สี 4 เสียง: ช่อง 0 สีแดง (`262 Hz`), ช่อง 1 สีเขียว (`330 Hz`), ช่อง 2 สีฟ้า (`392 Hz`) และช่อง 3 สีทอง (`523 Hz`)!",
    "gogglesEn": "Stick tiny red, green, blue, and yellow tape dots above keys K1–K4 so players know which button matches each quadrant!",
    "gogglesTh": "แปะสติกเกอร์จุดสี แดง-เขียว-ฟ้า-เหลือง เหนือปุ่ม K1–K4 จะช่วยให้กดทวนสีได้คล่องเหมือนเครื่องเล่น Simon ของแท้เลย!",
    "sim": {
      "labelEn": "Test Simon Memory Sequence Level (1 – 15):",
      "labelTh": "ลองเลื่อนดูความยาวลำดับความจำในแต่ละด่าน:",
      "min": 1,
      "max": 15,
      "init": 7,
      "unit": "Steps",
      "cut": 6,
      "op": ">=",
      "btnA": "🏆 Master Memory (Level 10!)",
      "valA": 10,
      "btnB": "🌱 Warm-Up (Level 3)",
      "valB": 3,
      "alertTxt": "CHAMPION STREAK (>= 6 Steps)! Fast Tempo!",
      "safeTxt": "Opening Rounds • Building Sequence List"
    },
    "hookupModules": [
      {
        "name": "1x4 KEYS #19",
        "pin": "GP10..GP13",
        "picoPin": "GP10..13",
        "color": "#0284c7"
      },
      {
        "name": "RGB RING #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#9333ea"
      },
      {
        "name": "OLED + BUZ",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#16a34a"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● 1×4 KEYPAD (#19): Common → GND | K1..K4 → <span class=\"pin-hl\">GP10</span>, <span class=\"pin-hl\">GP11</span>, <span class=\"pin-hl\">GP12</span>, <span class=\"pin-hl\">GP13</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB RING (#17) &amp; BUZZER (#05): Ring DI → <span class=\"pin-hl\">GP28</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 3 LEDs/Slice",
        "qEn": "12 LEDs split across 4 quadrants gives how many LEDs per quadrant (`q * ...`)?",
        "qTh": "หลอดไฟ 12 ดวง แบ่งออกเป็น 4 ทิศเท่า ๆ กัน จะได้ทิศละกี่ดวง?",
        "opts": [
          {
            "v": "3",
            "lbl": "3 LEDs",
            "ok": true,
            "en": "Exact! 12 ÷ 4 = 3 glowing pixels per colour quadrant!",
            "th": "เป๊ะเลยค่ะ! 12 หาร 4 ได้เสี้ยวละ 3 ดวงพอดี"
          },
          {
            "v": "8",
            "lbl": "8 LEDs",
            "ok": false,
            "en": "4 × 8 = 32 (overflows a 12-LED ring)!",
            "th": "4 × 8 = 32 เกินจำนวนหลอดในวงแหวนค่ะ"
          },
          {
            "v": "0",
            "lbl": "0 LEDs",
            "ok": false,
            "en": "0 LEDs wouldn't light anything!",
            "th": "0 ดวงไฟก็จะไม่ติดเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Grow Pattern",
        "qEn": "Which Python list method adds 1 new random step to the end of `seq`?",
        "qTh": "คำสั่งใดของลิสต์ใน Python ใช้เพิ่มค่าสุ่มตัวใหม่ต่อท้ายเข้าไปใน `seq`?",
        "opts": [
          {
            "v": "append",
            "lbl": "seq.append(...)",
            "ok": true,
            "en": "Yes! seq.append() grows the memory sequence each round!",
            "th": "ถูกต้องค่ะ! append() ใช้เติมข้อมูลใหม่ต่อท้ายลิสต์ทีละด่าน"
          },
          {
            "v": "clear",
            "lbl": "seq.clear(...)",
            "ok": false,
            "en": "clear() deletes the whole list!",
            "th": "clear() คือการลบข้อมูลในลิสต์ทิ้งทั้งหมดค่ะ"
          },
          {
            "v": "pop",
            "lbl": "seq.pop(...)",
            "ok": false,
            "en": "pop() removes an item instead of adding one!",
            "th": "pop() คือการดึงข้อมูลออก ไม่ใช่การเพิ่มค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Check Mistake",
        "qEn": "Game Over triggers if the player's button `b` does <span class=\"hl-en\">NOT match</span> `step`:",
        "qTh": "จะจบเกมเมื่อปุ่ม `b` ที่ผู้เล่นกด <span class=\"hl-th\">ไม่ตรงกับ</span> ลำดับ `step` ที่ตั้งไว้:",
        "opts": [
          {
            "v": "!=",
            "lbl": "b != step",
            "ok": true,
            "en": "Spot on! If b != step, sound the buzzer and reset!",
            "th": "แม่นมากค่ะ! ถ้าปุ่มที่กดไม่เท่ากับโจทย์ (!=) ให้ร้องเตือนและเริ่มใหม่"
          },
          {
            "v": "==",
            "lbl": "b == step",
            "ok": false,
            "en": "b == step means they got it RIGHT!",
            "th": "b == step แปลว่ากดถูกค่ะ ถ้าตั้งแบบนั้นกดถูกปุ๊บแพ้ปั๊บเลย!"
          },
          {
            "v": "+",
            "lbl": "b + step",
            "ok": false,
            "en": "We need comparison (!=), not addition!",
            "th": "ต้องใช้เครื่องหมายเปรียบเทียบ != ไม่ใช่การบวกค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM tone, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียง PWM และจอ I2C"
      },
      {
        "c": "import neopixel, ssd1306, random, time",
        "en": "Imports Ring, OLED, randomizer, and timer.",
        "th": "นำเข้าไลบรารีวงแหวนไฟ จอภาพ ตัวสุ่ม และเวลา"
      },
      {
        "c": "keys = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (10,11,12,13)]",
        "en": "4 answer buttons on GP10–GP13.",
        "th": "ปุ่มกดตอบ 4 สีที่ขา GP10–GP13"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12); buz = PWM(Pin(15))",
        "en": "12-LED Halo Ring on GP28 and buzzer on GP15.",
        "th": "วงแหวนไฟ 12 ดวงที่ GP28 และลำโพงที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "OLED level display.",
        "th": "หน้าจอแสดงเลเวลความจำ"
      },
      {
        "c": "COLS = [(90,0,0),(0,85,15),(0,45,95),(90,70,0)]; HZ = [262,330,392,523]",
        "en": "4 quadrant colours paired with 4 musical notes!",
        "th": "คู่สีทั้ง 4 ทิศ พร้อมโน้ตดนตรีประจำแต่ละสี!"
      },
      {
        "c": "def flash(q, ms=260):",
        "en": "Lights quadrant q (3 LEDs) and plays its musical pitch!",
        "th": "ฟังก์ชันเปิดไฟเสี้ยวที่ q (3 ดวง) พร้อมเล่นเสียงโน้ตประจำสี"
      },
      {
        "c": "    np.fill((0,0,0))",
        "en": "Clears ring first.",
        "th": "ล้างไฟดวงอื่นก่อน"
      },
      {
        "c": "    for i in range({{1}}): np[q*3 + i] = COLS[q]",
        "en": "Lights the 3 pixels belonging to quadrant q!",
        "th": "เปิดไฟ 3 ดวงในเสี้ยวของสีนั้น!",
        "cp": "cp1"
      },
      {
        "c": "    np.write(); buz.freq(HZ[q]); buz.duty_u16(22000); time.sleep_ms(ms)",
        "en": "Plays sound & colour for 'ms' milliseconds.",
        "th": "แสดงสีและเสียงตามเวลาที่กำหนด"
      },
      {
        "c": "    np.fill((0,0,0)); np.write(); buz.duty_u16(0); time.sleep_ms(90)",
        "en": "Turns off cleanly between flashes.",
        "th": "ดับไฟและตัดเสียงคั่นจังหวะ"
      },
      {
        "c": "def wait_key():",
        "en": "Waits until the player presses 1 of the 4 keys.",
        "th": "รอจนกว่าผู้เล่นจะกดปุ่มใดปุ่มหนึ่ง"
      },
      {
        "c": "    while True:",
        "en": "Scans keys 0..3.",
        "th": "วนเช็กปุ่ม 0..3"
      },
      {
        "c": "        for i in range(4):",
        "en": "Checks each button.",
        "th": "ตรวจทีละปุ่ม"
      },
      {
        "c": "            if keys[i].value() == 0: flash(i, 200); return i",
        "en": "Flashes the player's choice and returns index 0..3!",
        "th": "แสดงแสงและเสียงตอบรับปุ่มที่กด แล้วส่งหมายเลขปุ่มกลับไป"
      },
      {
        "c": "seq = []",
        "en": "Starts with an empty memory list.",
        "th": "เริ่มต้นด้วยลิสต์ลำดับว่าง"
      },
      {
        "c": "while True:",
        "en": "Main Simon-Says level loop!",
        "th": "ลูปไต่เลเวลเกมฝึกความจำ!"
      },
      {
        "c": "    seq.{{2}}(random.randint(0, 3))",
        "en": "Adds 1 new random colour to the end of the sequence!",
        "th": "สุ่มเพิ่มโจทย์สีใหม่ต่อท้ายเข้าไปอีก 1 ขั้น!",
        "cp": "cp2"
      },
      {
        "c": "    oled.fill(0); oled.text(\"LEVEL: \" + str(len(seq)), 24, 12); oled.show(); time.sleep_ms(500)",
        "en": "Shows current level number on OLED.",
        "th": "แสดงหมายเลขด่านปัจจุบันบนหน้าจอ"
      },
      {
        "c": "    for s in seq: flash(s)",
        "en": "Plays back the entire colour-sound pattern for you to watch!",
        "th": "เล่นลำดับแสงและเสียงตั้งแต่ตัวแรกจนถึงตัวล่าสุดให้ดู!"
      },
      {
        "c": "    for step in seq:",
        "en": "Now checks every button you press in order!",
        "th": "ตรวจคำตอบที่ผู้เล่นกดทวนทีละขั้น!"
      },
      {
        "c": "        if wait_key() {{3}} step:",
        "en": "Oops—wrong button pressed!",
        "th": "ถ้ากดผิดไม่ตรงกับลำดับโจทย์...",
        "cp": "cp3"
      },
      {
        "c": "            oled.fill(0); oled.text(\"GAME OVER!\", 22, 12); oled.show(); seq = []; time.sleep_ms(1500); break",
        "en": "Shows Game Over and resets sequence for a fresh game!",
        "th": "ขึ้น Game Over และรีเซ็ตลิสต์เริ่มเกมใหม่!"
      }
    ],
    "states": {
      "aTop": "WATCH PATTERN",
      "aScreen": "LEVEL: 7 (FLASHING)",
      "aEn": "4 Quadrants + Notes",
      "aTh": "จ้องจำลำดับแสงและเสียง",
      "bTop": "YOUR TURN!",
      "bScreen": "REPEAT 7 STEPS -> WIN!",
      "bEn": "List Grows +1 Step!",
      "bTh": "กดทวนถูกครบ • ขึ้นด่านถัดไป!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Key press registers twice? Hold briefly and release—`flash(i, 200)` already debounces for 290 ms!",
        "th": "กดปุ่มแบบแตะแล้วปล่อยตามจังหวะเสียงติ๊ด `200 ms` ระบบจะรับค่าทีละปุ่มอย่างแม่นยำ"
      },
      {
        "color": "rose",
        "en": "2. Speed Challenge: pass `max(120, 280 - len(seq)*15)` into `flash()` so higher levels play faster!",
        "th": "เพิ่มความตื่นเต้นด้วยการลดเวลา `ms` ลงตามเลเวล ยิ่งด่านสูงไฟยิ่งกระพริบเร็วขึ้น!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Reverse-Memory Mode — Challenge players to enter `reversed(seq)` backwards!",
        "th": "โหมดปราบเซียน! ให้กดทวนลำดับย้อนหลังจากท้ายมาหน้า (`reversed(seq)`)!"
      },
      {
        "color": "green",
        "en": "2. 2-Player Pass-the-Bomb — Player A and Player B alternate levels!",
        "th": "ผลัดกันเล่นคนละด่านกับเพื่อนหรือคนในบ้าน ใครพลาดก่อนแพ้!"
      },
      {
        "color": "amber",
        "en": "3. High-Score Champion Banner — Display `BEST LVL:` on the top row of OLED!",
        "th": "โชว์สถิติเลเวลสูงสุดบนบรรทัดบนของจอ OLED!"
      }
    ]
  },
  {
    "id": "I-09",
    "level": "Intermediate",
    "coverPill": "Wave Pomodoro Timer",
    "titleEn": "Contactless Wave-Hand Study Timer!",
    "titleTh": "นาฬิกาจับเวลาโฟกัสอ่านหนังสือสั่งงานด้วยมือโบก!",
    "theme": "wave-pomodoro",
    "oledPreview": "FOCUS: 24:59",
    "callout": "WAVE GO!",
    "introEn": "Wave your hand past the <span class=\"hl-en\">IR / Sonar Sensor</span>—zero button touching!—to start a glowing <span class=\"hl-en\">12-LED Halo Countdown Clock</span> on your study desk!",
    "introTh": "แค่ <span class=\"hl-th\">โบกมือผ่านหน้าเซนเซอร์</span> โดยไม่ต้องแตะปุ่ม เพื่อเริ่มจับเวลาอ่านหนังสือพร้อม <span class=\"hl-th\">วงแหวนไฟ 12 ดวงค่อย ๆ นับถอยหลัง</span> รอบวงเหมือนหน้าปัดนาฬิกา!",
    "buddyEn": "\"The Pomodoro Focus Method splits study time into crisp focused sprints followed by a celebratory chime break!\"",
    "buddyTh": "\"เทคนิค Pomodoro ช่วยให้สมองโฟกัสเต็มที่ในเวลาที่กำหนด โดยมีวงแหวนไฟบอกเวลาที่เหลือแบบเห็นภาพทันทีไม่ต้องเพ่งตัวเลข!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Gesture Triggering</span> — Touch-free hand wave (<15 cm or IR beam) toggles start/pause.",
        "th": "<span class=\"hl-th\">การสั่งงานไร้สัมผัส</span> โบกมือใกล้เซนเซอร์เพื่อเริ่มหรือพักเวลา"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Radial Progress Clock</span> — 12 Halo LEDs = 12 slices of remaining time!",
        "th": "<span class=\"hl-th\">นาฬิกาวงแหวน 12 ส่วน</span> หลอดไฟดับลงทีละดวงตามสัดส่วนเวลาที่เดินไป"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">MM:SS Integer Formatting</span> — `mins = sec // 60`, `rem = sec % 60`.",
        "th": "<span class=\"hl-th\">คณิตศาสตร์แปลงวินาทีเป็น นาที:วินาที</span> ด้วยการหารตัดเศษ `// 60` และ `% 60`"
      }
    ],
    "parts": [
      "b01",
      "b10",
      "b17",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Wave Hand #10",
      "inSub": "โบกมือเริ่ม/พัก",
      "mcuLabel": "sec // 60, % 60",
      "mcuSub": "นับถอยหลัง",
      "outLabel": "12-LED Clock",
      "outSub": "ไฟลดทีละดวง + เพลง",
      "formula": "lit_leds = (remaining_sec * 12 + total - 1) // total"
    },
    "conceptEn": "Test with a quick <span class=\"hl-en\">60-second sprint (`TOTAL = 60`)</span> first so each LED represents 5 seconds, then set `1500` (`25 min`) for real study sessions!",
    "conceptTh": "ตอนทดลองตั้ง `TOTAL = 60` (1 นาที = หลอดละ 5 วินาที) ดูไฟลดทีละดวงสนุก ๆ ก่อน แล้วค่อยปรับเป็น `1500` (25 นาที) เวลาใช้อ่านหนังสือจริง!",
    "gogglesEn": "When the countdown hits `00:00`, the halo spins emerald green and plays a cheerful victory melody!",
    "gogglesTh": "พอนับถอยหลังครบ `00:00` วงแหวนไฟจะสว่างสีเขียวฉลองพร้อมบรรเลงเมโลดี้พักสายตา!",
    "sim": {
      "labelEn": "Preview Countdown Ring Progress (0 – 60 sec left):",
      "labelTh": "ลองเลื่อนดูจำนวนวินาทีที่เหลือบนหน้าปัดไฟ:",
      "min": 0,
      "max": 60,
      "init": 45,
      "unit": "sec",
      "cut": 5,
      "op": "<=",
      "btnA": "🎉 Time Up! (0 sec)",
      "valA": 0,
      "btnB": "📚 Focusing (45 sec • 9 LEDs)",
      "valB": 45,
      "alertTxt": "00:00 TIME UP! Break Chime + Celebration Ring!",
      "safeTxt": "Focus Sprint Active • Halo Counting Down Smoothly"
    },
    "hookupModules": [
      {
        "name": "IR WAVE #10",
        "pin": "OUT → GP14",
        "picoPin": "GP14",
        "color": "#0284c7"
      },
      {
        "name": "RGB RING #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#9333ea"
      },
      {
        "name": "OLED + BUZ",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#16a34a"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● IR GESTURE SENSOR (#10): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OUT → <span class=\"pin-hl\">GP14</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB RING (#17) &amp; BUZZER (#05): Ring DI → <span class=\"pin-hl\">GP28</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Seconds to Min",
        "qEn": "How many seconds are in 1 minute? Compute whole minutes via `left // ...`:",
        "qTh": "1 นาทีมีกี่วินาที? คำนวณจำนวนนาทีเต็มด้วย `left // ...`:",
        "opts": [
          {
            "v": "60",
            "lbl": "// 60",
            "ok": true,
            "en": "Yes! Integer division // 60 gives whole minutes, and % 60 gives remaining seconds!",
            "th": "ถูกต้องค่ะ! หารตัดเศษด้วย 60 ได้จำนวนนาที และ % 60 ได้เศษวินาที"
          },
          {
            "v": "100",
            "lbl": "// 100",
            "ok": false,
            "en": "Clocks have 60 seconds per minute, not 100!",
            "th": "นาฬิกามี 60 วินาทีต่อนาที ไม่ใช่ 100 ค่ะ"
          },
          {
            "v": "24",
            "lbl": "// 24",
            "ok": false,
            "en": "24 is hours per day!",
            "th": "24 คือจำนวนชั่วโมงใน 1 วันค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Countdown Step",
        "qEn": "Every 1 second while running, decrease `left` by 1 second:",
        "qTh": "ทุก ๆ 1 วินาทีที่นาฬิกาเดิน ต้องลดค่าเวลาที่เหลือ `left` ลงอย่างไร?",
        "opts": [
          {
            "v": "-= 1",
            "lbl": "left -= 1",
            "ok": true,
            "en": "Spot on! Counts down 60, 59, 58 ... 0!",
            "th": "แม่นมากค่ะ! ลดค่าลงทีละ 1 วินาทีจนถึง 0"
          },
          {
            "v": "+= 1",
            "lbl": "left += 1",
            "ok": false,
            "en": "+= 1 counts UP forever and never finishes!",
            "th": "ถ้าบวกเพิ่ม เวลาจะนับขึ้นไปเรื่อย ๆ ไม่มีวันหมดเวลาค่ะ"
          },
          {
            "v": "*= 2",
            "lbl": "left *= 2",
            "ok": false,
            "en": "*= 2 doubles the study time every second—ouch!",
            "th": "คูณ 2 เวลาอ่านหนังสือจะทบสองเท่าทุกวินาทีเลยค่ะ!"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Finish Check",
        "qEn": "Play the victory chime when `left` reaches <span class=\"hl-en\">zero</span> (`if left <= ...:`):",
        "qTh": "สั่งบรรเลงเสียงฉลองหมดเวลาเมื่อ `left` ลดลงถึงเลขใด?",
        "opts": [
          {
            "v": "0",
            "lbl": "<= 0",
            "ok": true,
            "en": "Ding-ding-ding! 0 seconds left = Sprint Complete!",
            "th": "ถูกต้องเลยค่ะ! เมื่อเหลือ 0 วินาที = ทำภารกิจโฟกัสสำเร็จ!"
          },
          {
            "v": "60",
            "lbl": "<= 60",
            "ok": false,
            "en": "It starts at 60, so <= 60 would ring immediately!",
            "th": "เวลาเริ่มต้นที่ 60 ถ้าตั้ง <= 60 เริ่มปุ๊บจะหมดเวลาทันทีค่ะ"
          },
          {
            "v": "-99",
            "lbl": "<= -99",
            "ok": false,
            "en": "We want it to ring right at 00:00, not 99s late!",
            "th": "ต้องเตือนทันทีที่ถึง 00:00 ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Loads Pin, PWM audio, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียง PWM และจอ I2C"
      },
      {
        "c": "import neopixel, ssd1306, time",
        "en": "Imports Halo Ring, OLED screen, and timer.",
        "th": "นำเข้าไลบรารีวงแหวนไฟ จอ OLED และนาฬิกา"
      },
      {
        "c": "ir = Pin(14, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Wave sensor on GP14 and chime buzzer on GP15.",
        "th": "เซนเซอร์โบกมือที่ GP14 และลำโพงแจ้งเตือนที่ GP15"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Halo countdown clock on GP28.",
        "th": "วงแหวนไฟนาฬิกา 12 ดวงที่ขา GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED MM:SS display.",
        "th": "หน้าจอแสดงตัวเลข นาที:วินาที"
      },
      {
        "c": "TOTAL = 60; left = TOTAL; run = False; tick = time.ticks_ms()",
        "en": "60s demo sprint (change TOTAL to 1500 for 25-min Pomodoro!).",
        "th": "ตั้งทดลอง 60 วินาที (เปลี่ยน TOTAL เป็น 1500 เมื่อใช้จับเวลา 25 นาทีจริง!)"
      },
      {
        "c": "while True:",
        "en": "Main contactless timer loop.",
        "th": "ลูปหลักนาฬิกาไร้สัมผัส"
      },
      {
        "c": "    if ir.value() == 0:",
        "en": "Hand wave detected! Toggle Start / Pause.",
        "th": "ตรวจพบมือโบกผ่าน! สลับสถานะ เริ่มเดินเวลา / พักเวลา"
      },
      {
        "c": "        run = not run; buz.freq(900); buz.duty_u16(20000); time.sleep_ms(80); buz.duty_u16(0)",
        "en": "Plays crisp gesture confirmation chirp.",
        "th": "ส่งเสียงติ๊ดยืนยันการรับคำสั่งโบกมือ"
      },
      {
        "c": "        time.sleep_ms(400)",
        "en": "Prevents one wave from toggling twice.",
        "th": "หน่วงสั้น ๆ กันมือโบกครั้งเดียวสลับซ้ำ"
      },
      {
        "c": "    if run and time.ticks_diff(time.ticks_ms(), tick) >= 1000:",
        "en": "Every 1,000 ms (1 exact second)...",
        "th": "เมื่อเวลาเดินครบทุก ๆ 1,000 มิลลิวินาที (1 วินาที)..."
      },
      {
        "c": "        left {{2}}; tick = time.ticks_ms()",
        "en": "Subtracts 1 second from remaining time!",
        "th": "หักเวลาที่เหลือลง 1 วินาที!",
        "cp": "cp2"
      },
      {
        "c": "        if left <= {{3}}:",
        "en": "Countdown reached 00:00!",
        "th": "เมื่อนับถอยหลังจนครบ 00:00!",
        "cp": "cp3"
      },
      {
        "c": "            for f in (523, 659, 784, 1046): buz.freq(f); buz.duty_u16(24000); time.sleep_ms(140)",
        "en": "Plays 4-note level-clear fanfare!",
        "th": "บรรเลงเมโลดี้ฉลองจบภารกิจ 4 โน้ต!"
      },
      {
        "c": "            buz.duty_u16(0); run = False; left = TOTAL",
        "en": "Silences chime and resets clock for next sprint.",
        "th": "หยุดเสียงและรีเซ็ตเวลารอรอบถัดไป"
      },
      {
        "c": "    leds = (left * 12 + TOTAL - 1) // TOTAL",
        "en": "Calculates how many of the 12 halo LEDs remain lit.",
        "th": "คำนวณจำนวนหลอดไฟบนวงแหวนตามเวลาที่เหลือ"
      },
      {
        "c": "    np.fill((0,0,0))",
        "en": "Clears ring frame.",
        "th": "ล้างวงแหวนก่อนวาดใหม่"
      },
      {
        "c": "    for i in range(leds): np[i] = (0, 65, 85) if run else (70, 50, 0)",
        "en": "Ocean Blue while running, Amber Gold while paused!",
        "th": "สีฟ้าครามขณะเดินเวลา และสีเหลืองทองขณะกดพัก!"
      },
      {
        "c": "    np.write(); m = left // {{1}}; s = left % 60",
        "en": "Splits seconds into MM and SS.",
        "th": "แยกวินาทีออกเป็นหลักนาทีและหลักวินาที",
        "cp": "cp1"
      },
      {
        "c": "    oled.fill(0); oled.text(\"RUN\" if run else \"PAUSED (WAVE)\", 8, 2)",
        "en": "Shows RUN or PAUSED status.",
        "th": "แสดงสถานะกำลังนับหรือพักรอโบกมือ"
      },
      {
        "c": "    oled.text(\"{:02d}:{:02d}\".format(m, s), 38, 18); oled.show(); time.sleep_ms(50)",
        "en": "Formats crisp 2-digit digital clock (e.g. 00:45)!",
        "th": "แสดงตัวเลขนาฬิกา 2 หลักสวยงาม (เช่น 00:45)!"
      }
    ],
    "states": {
      "aTop": "RUNNING (WAVE 1)",
      "aScreen": "RUN   00:45 (9 LEDs)",
      "aEn": "Cyan Halo Ticking Down",
      "aTh": "กำลังโฟกัส • ไฟลดทีละดวง",
      "bTop": "00:00 SPRINT DONE!",
      "bScreen": "FANFARE! 523→1046 Hz",
      "bEn": "4-Note Victory Tune!",
      "bTh": "ครบเวลา • เพลงฉลองพักสายตา!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Use <span class=\"hl-en\">Rotary Knob (#04)</span> if you want to dial any custom study duration from 5 to 60 minutes!",
        "th": "ต่อปุ่มหมุน <span class=\"hl-th\">Box #04</span> เพิ่มได้หากอยากหมุนเลือกเวลาตั้งแต่ 5 ถึง 60 นาทีตามใจชอบ"
      },
      {
        "color": "rose",
        "en": "2. Keep IR sensor pointed upward so passing hands trigger it without accidental desk reflections!",
        "th": "หงายหัวเซนเซอร์ขึ้นด้านบน จะช่วยให้โบกมือสั่งงานกลางอากาศได้แม่นไม่สะท้อนผิวโต๊ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Dial-a-Time (<span class=\"hl-en\">Box #04</span>) — Twist knob while paused to set 5..60 minutes!",
        "th": "หมุนปุ่ม <span class=\"hl-th\">Box #04</span> ตั้งเวลาอ่านหนังสือได้เองก่อนโบกมือเริ่ม!"
      },
      {
        "color": "green",
        "en": "2. Completed Tomato Counter — Draw `*` stars on OLED for each finished sprint!",
        "th": "วาดดาวสะสมบนหน้าจอทุกครั้งที่โฟกัสจบ 1 รอบ!"
      },
      {
        "color": "amber",
        "en": "3. Auto Study Lamp (<span class=\"hl-en\">Box #12 Strip</span>) — Turn on white desk reading LEDs while timer runs!",
        "th": "สั่งให้แถบไฟ <span class=\"hl-th\">Box #12</span> เปิดแสงสีขาวส่องหนังสืออัตโนมัติระหว่างจับเวลา!"
      }
    ]
  },
  {
    "id": "I-10",
    "level": "Intermediate",
    "coverPill": "Air-Wave Theremin",
    "titleEn": "Dual-Control Air-Wave Theremin Synth!",
    "titleTh": "เครื่องดนตรีคลื่นอากาศเทเรมินผสมสไลเดอร์ดีเจ!",
    "theme": "theremin-synth",
    "oledPreview": "SYNTH: 660 Hz",
    "callout": "WOO-WEE!",
    "introEn": "Play music in thin air without touching anything! Move one hand above <span class=\"hl-en\">HC-SR04 Sonar</span> to bend pitch while sliding <span class=\"hl-en\">Fader #20</span> for volume &amp; rainbow visuals!",
    "introTh": "บรรเลงดนตรีกลางอากาศแบบไร้สัมผัส! ขยับมือซ้ายเหนือ <span class=\"hl-th\">โซนาร์</span> เพื่อไล่ระดับเสียงสูง-ต่ำ พร้อมเลื่อน <span class=\"hl-th\">สไลเดอร์ดีเจ #20</span> คุมจังหวะและแสงไฟ!",
    "buddyEn": "\"Invented in 1920, the Theremin was the world's first electronic instrument played purely by waving hands in space!\"",
    "buddyTh": "\"เทเรมิน (Theremin) คิดค้นขึ้นในปี 1920 เป็นเครื่องดนตรีอิเล็กทรอนิกส์ชิ้นแรกของโลกที่เล่นด้วยการขยับมือกลางอากาศล้วน ๆ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Distance-to-Pitch Mapping</span> — Maps `5..45 cm` smoothly onto `220..1100 Hz`.",
        "th": "<span class=\"hl-th\">การแปลงระยะห่างเป็นความถี่เสียง</span> มือใกล้เสียงต่ำ มือยกสูงเสียงแหลมใส"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">PWM Duty Envelope</span> — Fader #20 shapes tone pulse width &amp; mute cutoff.",
        "th": "<span class=\"hl-th\">การผสมสัญญาณสองมือ</span> มือขวาเลื่อนสไลเดอร์เปิด-ปิดและปรับเนื้อเสียง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Synesthesia Light Visualizer</span> — Pitch shifts the RGB Strip hue in real time!",
        "th": "<span class=\"hl-th\">การเปลี่ยนเสียงดนตรีเป็นแสงสี</span> สีของแถบไฟไหลเปลี่ยนตามระดับโน้ตแบบสด ๆ!"
      }
    ],
    "parts": [
      "b01",
      "b13",
      "b02",
      "b20",
      "b05",
      "b12",
      "b11"
    ],
    "concept": {
      "inLabel": "Sonar + Fader",
      "inSub": "มือซ้าย + มือขวา",
      "mcuLabel": "220 + cm*20 Hz",
      "mcuSub": "สังเคราะห์คลื่นเสียง",
      "outLabel": "Buzzer + Strip",
      "outSub": "เสียงไซไฟ + ไฟวิ่ง",
      "formula": "freq_hz = int(220 + min(cm, 45) * 20)"
    },
    "conceptEn": "Raise your hand above `50 cm` to silence the air-synth automatically, or drop your hand into the `5–45 cm` beam to play sci-fi melodies!",
    "conceptTh": "เมื่อยกมือสูงพ้น `50 ซม.` เครื่องจะหยุดเสียงอัตโนมัติ พอหย่อนฝ่ามือลงมาในโซน `5–45 ซม.` ก็ขยับมือบรรเลงเพลงไซไฟได้เลย!",
    "gogglesEn": "Want Pentatonic auto-tune? Snap `freq_hz` to `[262, 294, 330, 392, 440, 523]` so every note sounds harmonious!",
    "gogglesTh": "อยากได้โหมด Auto-Tune เสียงเพนทาโทนิกไม่เพี้ยนเลยสักโน้ต? ลองล็อกค่าความถี่เข้าลิสต์โน้ตดนตรี 5 เสียงดูสิ เพราะมาก!",
    "sim": {
      "labelEn": "Move Hand Height Above Sonar (5 – 60 cm):",
      "labelTh": "ลองขยับระดับความสูงฝ่ามือเหนือเซนเซอร์โซนาร์:",
      "min": 5,
      "max": 60,
      "init": 22,
      "unit": "cm",
      "cut": 48,
      "op": "<",
      "btnA": "🖐️ Mid-Air Note (22 cm = 660 Hz)",
      "valA": 22,
      "btnB": "🙌 Hand Away (56 cm = Mute)",
      "valB": 56,
      "alertTxt": "PLAYING AIR SYNTH! Pitch + Rainbow Strip Live!",
      "safeTxt": "Hand Outside Beam (>= 48 cm) • Auto-Muted"
    },
    "hookupModules": [
      {
        "name": "SONAR #13",
        "pin": "GP2 / GP3",
        "picoPin": "GP2/GP3",
        "color": "#0284c7"
      },
      {
        "name": "FADER #20",
        "pin": "OUT → GP26",
        "picoPin": "GP26",
        "color": "#e11d48"
      },
      {
        "name": "BUZ + STRIP",
        "pin": "GP15 / GP28",
        "picoPin": "GP15/28",
        "color": "#9333ea"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● SONAR (#13 + #02): VCC → <span class=\"pin-hl\">VBUS</span> | Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ/2kΩ divider → <span class=\"pin-hl\">GP3</span>"
      },
      {
        "cls": "wire-red",
        "txt": "● SLIDE FADER (#20): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OTA → <span class=\"pin-hl\">GP26</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● BUZZER (#05), STRIP (#12) &amp; OLED (#11): Buz → <span class=\"pin-hl\">GP15</span> | Strip → <span class=\"pin-hl\">GP28</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Air Zone",
        "qEn": "Play notes ONLY when your hand is inside the `48` cm air beam (`if cm < ...:`):",
        "qTh": "สั่งบรรเลงเสียงเฉพาะตอนที่ฝ่ามืออยู่ในระยะลำคลื่นไม่เกิน `48` ซม.:",
        "opts": [
          {
            "v": "48",
            "lbl": "< 48",
            "ok": true,
            "en": "Yes! Stepping away (> 48 cm) mutes the instrument cleanly!",
            "th": "ถูกต้องค่ะ! พอชักมือออกห่างเกิน 48 ซม. เครื่องจะเงียบพักเสียงอัตโนมัติ"
          },
          {
            "v": "1",
            "lbl": "< 1",
            "ok": false,
            "en": "HC-SR04 minimum range is 2 cm—< 1 never triggers!",
            "th": "ระยะใกล้สุดของโซนาร์คือ 2 ซม. ถ้าตั้ง < 1 จะไม่ดังเลยค่ะ"
          },
          {
            "v": "9999",
            "lbl": "< 9999",
            "ok": false,
            "en": "< 9999 would screech off the ceiling non-stop!",
            "th": "< 9999 จะไปจับเพดานห้องแล้วดังค้างไม่ยอมหยุดเลยค่ะ!"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Pitch Slope",
        "qEn": "At `cm = 22`, `220 + 22 * 20` equals `660` Hz! Fill the multiplier `cm * ...`:",
        "qTh": "ให้ระยะแต่ละซม.เพิ่มความถี่ขึ้น `20` Hz (`220 + cm * ...`):",
        "opts": [
          {
            "v": "20",
            "lbl": "* 20",
            "ok": true,
            "en": "Musical sweet spot! Sweeps 320 Hz up to 1120 Hz smoothly.",
            "th": "ย่านเสียงกำลังไพเราะเลยค่ะ! ไล่ตั้งแต่ 320 Hz ถึง 1,120 Hz"
          },
          {
            "v": "0",
            "lbl": "* 0",
            "ok": false,
            "en": "* 0 freezes pitch at 220 Hz forever!",
            "th": "ถ้าคูณ 0 เสียงจะค้างอยู่ที่โน้ตเดียวไม่เปลี่ยนตามมือค่ะ"
          },
          {
            "v": "5000",
            "lbl": "* 5000",
            "ok": false,
            "en": "* 5000 jumps straight into ultrasonic dog-whistle Hz!",
            "th": "คูณ 5000 ความถี่จะทะลุเกินหูมนุษย์ได้ยินทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Fader Mute",
        "qEn": "Use `fader.read_u16() // 2` as PWM duty cycle so sliding fader to `0` mutes volume:",
        "qTh": "อ่านค่าสไลเดอร์ด้วยเมธอด 16 บิตมาตรฐานของ ADC คือคำสั่งใด?",
        "opts": [
          {
            "v": "read_u16()",
            "lbl": "read_u16()",
            "ok": true,
            "en": "Spot on! Sliding fader controls expressive volume & timbre!",
            "th": "แม่นมากค่ะ! เลื่อนสไลเดอร์ซ้ายสุดเพื่อหรี่เงียบ หรือดันขึ้นเพื่อเร่งเสียงได้ดั่งใจ"
          },
          {
            "v": "low()",
            "lbl": "low()",
            "ok": false,
            "en": "ADC objects use read_u16(), not low()!",
            "th": "ออบเจกต์ ADC ใช้คำสั่ง read_u16() ในการอ่านค่าค่ะ"
          },
          {
            "v": "freq()",
            "lbl": "freq()",
            "ok": false,
            "en": "freq() belongs to PWM, not ADC!",
            "th": "freq() เป็นคำสั่งของ PWM ไม่ใช่ตัวอ่านสไลเดอร์ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C, time_pulse_us",
        "en": "Imports all hardware controllers.",
        "th": "ดึงชุดควบคุมฮาร์ดแวร์ครบชุด"
      },
      {
        "c": "import neopixel, ssd1306, time",
        "en": "Imports RGB strip, OLED, and timer.",
        "th": "นำเข้าไลบรารีไฟเส้น จอภาพ และเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN); fader = ADC(26)",
        "en": "Sonar on GP2/GP3 and expression fader on GP26.",
        "th": "โซนาร์ที่ขา GP2/3 และสไลเดอร์ดีเจที่ขา GP26"
      },
      {
        "c": "buz = PWM(Pin(15)); strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "Synth output on GP15 and 8-LED visualizer on GP28.",
        "th": "ลำโพงซินธ์ที่ GP15 และไฟกราฟิกที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 synth HUD display.",
        "th": "จอแสดงความถี่เสียงสด"
      },
      {
        "c": "while True:",
        "en": "Real-time musical instrument loop!",
        "th": "ลูปเครื่องดนตรีตอบสนองสดตามมือขยับ!"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Fires 40 kHz sonar pulse upward at your hand.",
        "th": "ยิงคลื่นโซนาร์ขึ้นไปวัดความสูงฝ่ามือ"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 20000)",
        "en": "Measures echo time (fast 20 ms cap).",
        "th": "จับเวลาเสียงสะท้อนกลับ"
      },
      {
        "c": "    cm = 999 if t < 0 else (t * 0.0343) / 2",
        "en": "Computes hand height in cm.",
        "th": "คำนวณความสูงมือเป็นซม."
      },
      {
        "c": "    vol = fader.{{3}} // 2",
        "en": "Reads right-hand fader for expressive duty cycle!",
        "th": "อ่านตำแหน่งสไลเดอร์มือขวามาคุมพลังเสียง!",
        "cp": "cp3"
      },
      {
        "c": "    if cm < {{1}} and vol > 800:",
        "en": "Hand is inside the 48 cm air beam and fader is up!",
        "th": "ถ้ามืออยู่ในลำคลื่น (< 48 ซม.) และดันสไลเดอร์เปิดเสียงอยู่!",
        "cp": "cp1"
      },
      {
        "c": "        hz = int(220 + cm * {{2}})",
        "en": "Converts hand height smoothly into musical Hz!",
        "th": "แปลงระยะความสูงมือเป็นความถี่เสียงเฮิรตซ์!",
        "cp": "cp2"
      },
      {
        "c": "        buz.freq(hz); buz.duty_u16(vol)",
        "en": "Plays live sci-fi synth wave!",
        "th": "ส่งเสียงดนตรีไซไฟออกลำโพง!"
      },
      {
        "c": "        n = min(int(cm) // 6, 7); strip.fill((0,0,0)); strip[n] = (90, 20, 90); strip.write()",
        "en": "Moves a glowing neon-purple note dot along the strip!",
        "th": "เลื่อนจุดไฟสีม่วงนีออนวิ่งตามระดับความสูงโน้ต!"
      },
      {
        "c": "        oled.fill(0); oled.text(\"SYNTH: \" + str(hz) + \" Hz\", 10, 12); oled.show()",
        "en": "Displays live Hz pitch on OLED.",
        "th": "แสดงตัวเลขความถี่เสียงสดบนจอ"
      },
      {
        "c": "    else:",
        "en": "Hand lifted away → auto-mute!",
        "th": "เมื่อชักมือออกห่าง → ตัดเสียงเงียบอัตโนมัติ!"
      },
      {
        "c": "        buz.duty_u16(0); strip.fill((0,0,0)); strip.write()",
        "en": "Silences buzzer and clears strip.",
        "th": "หยุดลำโพงและดับไฟพัก"
      },
      {
        "c": "    time.sleep_ms(35)",
        "en": "Smooth ~28 Hz synth refresh rate.",
        "th": "อัปเดตไว 28 ครั้งต่อวินาที"
      }
    ],
    "states": {
      "aTop": "HAND IN BEAM (< 48cm)",
      "aScreen": "SYNTH: 660 Hz ♪",
      "aEn": "Air Pitch + Neon Strip",
      "aTh": "ขยับมือกลางอากาศ • เล่นโน้ตสด!",
      "bTop": "HAND AWAY (> 48cm)",
      "bScreen": "AUTO-MUTE (0 Hz)",
      "bEn": "Clean Instant Silence",
      "bTh": "ยกมือพ้นระยะ • เงียบอัตโนมัติ"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Point HC-SR04 straight UP toward the ceiling (assuming ceiling > 1m away) so only your palm enters `< 48 cm`!",
        "th": "หงายตาโซนาร์ชี้ขึ้นเพดานโล่ง ๆ จะช่วยให้มีแค่ฝ่ามือของเราที่เข้ามาในระยะ `< 48 ซม.` เล่นได้แม่นสุด ๆ!"
      },
      {
        "color": "rose",
        "en": "2. No sound? Push <span class=\"hl-en\">Slide Fader #20</span> past 10% so `vol > 800`!",
        "th": "ไม่มีเสียงออก? ดันก้านสไลเดอร์ <span class=\"hl-th\">Box #20</span> ขึ้นเปิดวอลลุ่มก่อนนะ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 8Ω Magnetic Speaker (<span class=\"hl-en\">Box #21</span>) — Drive the 8Ω speaker via a 100Ω series resistor (#02) for warmer synth bass!",
        "th": "ต่อผ่านตัวต้านทาน `100Ω` เข้าลำโพงแม่เหล็ก <span class=\"hl-th\">Box #21</span> เพื่อฟังโทนเสียงซินธ์ที่ทุ้มนุ่มขึ้น!"
      },
      {
        "color": "green",
        "en": "2. Scale Quantizer Button (<span class=\"hl-en\">Box #03</span>) — Hold button to snap pitch to clean Do-Re-Mi notes!",
        "th": "เพิ่มปุ่มล็อกคีย์เสียงให้ตรงโน้ต โด-เร-มี-ฟา-ซอล-ลา-ที ไม่มีเพี้ยน!"
      },
      {
        "color": "amber",
        "en": "3. Vibrato Wobble (<span class=\"hl-en\">Box #04</span>) — Add knob-controlled `±15 Hz` pitch vibrato!",
        "th": "ใช้ปุ่มหมุน <span class=\"hl-th\">Box #04</span> ใส่ลูกคอสั่นเสียง Vibrato แบบนักดนตรีอาชีพ!"
      }
    ]
  },
  {
    "id": "I-11",
    "level": "Intermediate",
    "coverPill": "Smart Posture Coach",
    "titleEn": "Smart Eye-Distance & Light Desk Coach!",
    "titleTh": "ผู้ช่วยดูแลระยะสายตาและแสงสว่างบนโต๊ะอ่านหนังสือ!",
    "theme": "posture-coach",
    "oledPreview": "EYES:38cm LIGHT:OK",
    "callout": "HEALTHY!",
    "introEn": "Combine <span class=\"hl-en\">HC-SR04 Sonar</span> + <span class=\"hl-en\">LDR Light Sensor</span> into a dual-sensor study buddy that checks BOTH sitting distance (`>= 35 cm`) and desk lighting!",
    "introTh": "ผสานพลัง <span class=\"hl-th\">โซนาร์วัดระยะ</span> คู่กับ <span class=\"hl-th\">เซนเซอร์วัดแสง LDR</span> เป็นผู้ช่วยประจำโต๊ะเรียน คอยเช็กทั้งระยะห่างสายตา (`>= 35 ซม.`) และความสว่างของโคมไฟอ่านหนังสือ!",
    "buddyEn": "\"Sensor Fusion means combining TWO different sensors so your invention understands the environment much smarter than a single sensor alone!\"",
    "buddyTh": "\"การผสานเซนเซอร์ (Sensor Fusion) คือนำข้อมูลจากเซนเซอร์ 2 ชนิดมาคิดร่วมกัน ทำให้สิ่งประดิษฐ์ตัดสินใจได้ฉลาดเหมือนผู้ช่วยอัจฉริยะ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Multi-Sensor Fusion</span> — Evaluates ultrasonic distance AND optical lux together.",
        "th": "<span class=\"hl-th\">การประมวลผลร่วมหลายเซนเซอร์</span> ตรวจเช็กทั้งระยะนั่งและระดับแสงสว่างไปพร้อมกัน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Ergonomic Guardrails</span> — Alerts gently if leaning closer than `35 cm` to book/screen.",
        "th": "<span class=\"hl-th\">หลักสรีรศาสตร์ถนอมสายตา</span> เตือนอย่างนุ่มนวลเมื่อก้มหน้าชิดหนังสือเกิน 35 ซม."
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">3-Colour Halo Feedback</span> — Green = Great, Amber = Dim Light, Red = Too Close!",
        "th": "<span class=\"hl-th\">ไฟสถานะ 3 ความหมาย</span> เขียว=ดีเยี่ยม, เหลือง=แสงมืดไป, แดง=นั่งชิดเกินไป!"
      }
    ],
    "parts": [
      "b01",
      "b13",
      "b06",
      "b02",
      "b11",
      "b17"
    ],
    "concept": {
      "inLabel": "Sonar + LDR",
      "inSub": "ระยะนั่ง + ค่าแสง",
      "mcuLabel": "if/elif Logic",
      "mcuSub": "วิเคราะห์ 2 เงื่อนไข",
      "outLabel": "OLED + Ring",
      "outSub": "เขียว / เหลือง / แดง",
      "formula": "OK if (cm >= 35 and light >= 20000)"
    },
    "conceptEn": "Set your coach below your monitor or book stand—it glows calm <span class=\"hl-en\">Emerald Green</span> whenever both posture and desk lamp brightness are healthy!",
    "conceptTh": "วางผู้ช่วยตัวนี้ไว้ใต้ขอบจอหรือแท่นวางหนังสือ วงแหวนจะสว่าง <span class=\"hl-th\">สีเขียวสบายตา</span> เมื่อนั่งหลังตรงได้ระยะและเปิดโคมไฟสว่างเพียงพอ!",
    "gogglesEn": "Zero annoying buzzer needed during homework—gentle peripheral halo colour shifts remind you quietly!",
    "gogglesTh": "ใช้แสงสีรอบวงแหวนเตือนทางหางตาอย่างนุ่มนวล ไม่ส่งเสียงดังรบกวนสมาธิตอนทำการบ้าน!",
    "sim": {
      "labelEn": "Simulate Sitting Eye Distance (15 – 65 cm):",
      "labelTh": "ลองเลื่อนระยะห่างระหว่างสายตากับโต๊ะเรียน (15 – 65 ซม.):",
      "min": 15,
      "max": 65,
      "init": 42,
      "unit": "cm",
      "cut": 35,
      "op": "<",
      "btnA": "👀 Leaning Too Close (22 cm)",
      "valA": 22,
      "btnB": "🪑 Healthy Posture (44 cm)",
      "valB": 44,
      "alertTxt": "TOO CLOSE (< 35 cm)! Sit Back Gently • Red Halo",
      "safeTxt": "HEALTHY POSTURE (>= 35 cm)! Calm Green Halo"
    },
    "hookupModules": [
      {
        "name": "SONAR #13",
        "pin": "GP2 / GP3",
        "picoPin": "GP2/GP3",
        "color": "#0284c7"
      },
      {
        "name": "LDR #06+10k",
        "pin": "NODE → GP27",
        "picoPin": "GP27",
        "color": "#f59e0b"
      },
      {
        "name": "OLED + RING",
        "pin": "GP0/1 & GP28",
        "picoPin": "GP0/1/28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● SONAR (#13 + #02): VCC → <span class=\"pin-hl\">VBUS</span> | Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ/2kΩ divider → <span class=\"pin-hl\">GP3</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● LDR DIVIDER (#06 + #02): LDR (`3V3` ↔ <span class=\"pin-hl\">GP27</span>) | `10kΩ` (<span class=\"pin-hl\">GP27</span> ↔ `GND`)"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11) &amp; RING (#17): OLED on <span class=\"pin-hl\">GP0/GP1</span> | Ring DI on <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Posture Limit",
        "qEn": "Warn `\"SIT BACK!\"` when sitting distance `cm` drops <span class=\"hl-en\">below 35 cm</span>:",
        "qTh": "แจ้งเตือนให้นั่งพิงพนักเมื่อระยะสายตา `cm` <span class=\"hl-th\">ใกล้กว่า 35 ซม.</span>:",
        "opts": [
          {
            "v": "< 35",
            "lbl": "< 35",
            "ok": true,
            "en": "Yes! < 35 cm catches slouching forward toward the desk.",
            "th": "ถูกต้องค่ะ! ถ้าน้อยกว่า 35 ซม. แปลว่าเริ่มก้มหน้าชิดโต๊ะเกินไปแล้ว"
          },
          {
            "v": "> 100",
            "lbl": "> 100",
            "ok": false,
            "en": "> 100 cm means you walked away from the desk!",
            "th": "> 100 ซม. คือลุกเดินออกไปจากโต๊ะแล้วค่ะ"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "Distance in cm is never negative!",
            "th": "ระยะห่างเป็นค่าบวกเสมอค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Dim Desk Check",
        "qEn": "Next (`elif`), warn `\"TURN ON LAMP\"` when `lux` drops <span class=\"hl-en\">below 20000</span>:",
        "qTh": "ถัดมา (`elif`) เตือนให้เปิดโคมไฟเมื่อความสว่าง `lux` <span class=\"hl-th\">ต่ำกว่า 20000</span>:",
        "opts": [
          {
            "v": "< 20000",
            "lbl": "< 20000",
            "ok": true,
            "en": "Spot on! Catches dim room lighting that strains eyes!",
            "th": "แม่นมากค่ะ! เตือนทันทีเมื่อแสงบนโต๊ะมืดเกินไปสำหรับการอ่านหนังสือ"
          },
          {
            "v": "> 60000",
            "lbl": "> 60000",
            "ok": false,
            "en": "> 60000 is super bright sunshine!",
            "th": "มากกว่า 60000 คือสว่างจ้ามากอยู่แล้วค่ะ"
          },
          {
            "v": "== -1",
            "lbl": "== -1",
            "ok": false,
            "en": "read_u16() returns 0..65535!",
            "th": "ค่า ADC ไม่มีทางเป็น -1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Healthy Green",
        "qEn": "When BOTH distance and light pass (`else:`), glow calm <span class=\"hl-en\">Green</span> `(0, 50, 15)`:",
        "qTh": "เมื่อทั้งระยะนั่งและแสงสว่างผ่านเกณฑ์ดีเยี่ยม ให้เปิดไฟสีเขียวมิ้นต์:",
        "opts": [
          {
            "v": "(0, 50, 15)",
            "lbl": "(0, 50, 15)",
            "ok": true,
            "en": "Awesome! Soft emerald-mint says 'Great study setup!'",
            "th": "เยี่ยมเลยค่ะ! สีเขียวนุ่มตาบอกว่าท่านั่งและแสงไฟเหมาะกับการเรียนรู้สุด ๆ"
          },
          {
            "v": "(95, 0, 0)",
            "lbl": "(95, 0, 0)",
            "ok": false,
            "en": "(95,0,0) is alarm Red!",
            "th": "(95,0,0) เป็นสีแดงแจ้งเตือนค่ะ"
          },
          {
            "v": "(255, 255, 255)",
            "lbl": "(255,255,255)",
            "ok": false,
            "en": "Full 255 white is blindingly bright on a desk!",
            "th": "255 เต็มทุกสีจะสว่างแสบตาเกินไปค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C, time_pulse_us",
        "en": "Imports Pin, ADC, I2C, and pulse timer.",
        "th": "ดึงคำสั่งขา Pin, ADC, จอ I2C และตัวจับเวลา"
      },
      {
        "c": "import neopixel, ssd1306, time",
        "en": "Imports Halo Ring, OLED, and delay tools.",
        "th": "นำเข้าชุดคำสั่งวงแหวนไฟ จอภาพ และเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN); ldr = ADC(27)",
        "en": "Sonar on GP2/GP3 and LDR light divider on GP27.",
        "th": "โซนาร์วัดระยะที่ GP2/3 และเซนเซอร์แสงที่ GP27"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Halo status ring on GP28.",
        "th": "วงแหวนไฟบอกสถานะ 12 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED desk coach screen.",
        "th": "หน้าจอ OLED แสดงคำแนะนำ"
      },
      {
        "c": "while True:",
        "en": "Checks posture and lighting twice per second.",
        "th": "วนตรวจระยะนั่งและความสว่างทุก 0.5 วินาที"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Pings ultrasonic distance to your chest/head.",
        "th": "ยิงคลื่นเสียงวัดระยะห่างของลำตัวจากโต๊ะ"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 25000)",
        "en": "Measures echo pulse in microseconds.",
        "th": "จับเวลาเสียงสะท้อน"
      },
      {
        "c": "    cm = 99 if t < 0 else int((t * 0.0343) / 2)",
        "en": "Calculates sitting distance in cm.",
        "th": "แปลงเป็นระยะห่างหน่วยเซนติเมตร"
      },
      {
        "c": "    lux = ldr.read_u16()",
        "en": "Measures ambient desk light brightness.",
        "th": "อ่านค่าความสว่างของแสงไฟบนโต๊ะ"
      },
      {
        "c": "    if cm {{1}}:",
        "en": "Priority 1 check: sitting way too close!",
        "th": "เงื่อนไขที่ 1: ก้มหน้าชิดโต๊ะเกินไป (< 35 ซม.)!",
        "cp": "cp1"
      },
      {
        "c": "        tip = \"SIT BACK! <35cm\"; col = (85, 0, 10)",
        "en": "Sets red halo and posture reminder.",
        "th": "เตือนด้วยไฟสีแดงและข้อความให้นั่งหลังตรง"
      },
      {
        "c": "    elif lux {{2}}:",
        "en": "Priority 2 check: desk light is too dim!",
        "th": "เงื่อนไขที่ 2: แสงไฟบนโต๊ะมืดสลัวเกินไป!",
        "cp": "cp2"
      },
      {
        "c": "        tip = \"TURN ON LAMP!\"; col = (85, 55, 0)",
        "en": "Sets amber halo and lamp reminder.",
        "th": "เตือนด้วยไฟสีเหลืองอำพันให้เปิดโคมไฟอ่านหนังสือ"
      },
      {
        "c": "    else:",
        "en": "Both distance and lighting are healthy!",
        "th": "ทั้งระยะสายตาและแสงไฟดีเยี่ยม!"
      },
      {
        "c": "        tip = \"GREAT POSTURE!\"; col = {{3}}",
        "en": "Glows calm emerald-mint green!",
        "th": "เปิดไฟสีเขียวมิ้นต์สบายตา!",
        "cp": "cp3"
      },
      {
        "c": "    np.fill(col); np.write(); oled.fill(0)",
        "en": "Updates ring colour and clears OLED.",
        "th": "อัปเดตสีไฟและล้างหน้าจอ"
      },
      {
        "c": "    oled.text(\"DIST:\" + str(cm) + \"cm\", 0, 2); oled.text(tip, 0, 18); oled.show()",
        "en": "Displays live cm and coach tip!",
        "th": "โชว์ระยะซม.และคำแนะนำสุขภาพสายตา!"
      },
      {
        "c": "    time.sleep_ms(500)",
        "en": "Calm 0.5s refresh.",
        "th": "พัก 0.5 วินาที"
      }
    ],
    "states": {
      "aTop": "HEALTHY DESK (>=35cm)",
      "aScreen": "DIST:42cm GREAT POSTURE!",
      "aEn": "Calm Mint-Green Halo",
      "aTh": "ระยะและแสงดี • ไฟเขียวมิ้นต์",
      "bTop": "SLOUCHING (<35cm)",
      "bScreen": "DIST:22cm SIT BACK!",
      "bEn": "Red Posture Reminder!",
      "bTh": "ก้มชิดเกินไป • ไฟแดงเตือน!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Tilt HC-SR04 slightly upward (~15°) on the breadboard so it aims straight at your chest/shoulders!",
        "th": "แหงนหน้าเซนเซอร์โซนาร์ขึ้นเล็กน้อย (~15 องศา) ให้เล็งตรงระดับอกเวลานั่งอ่านหนังสือ"
      },
      {
        "color": "rose",
        "en": "2. Adjust `20000` up or down after checking `lux` under your own study desk lamp!",
        "th": "ปรับค่าเกณฑ์แสง `20000` ให้เข้ากับความสว่างของโคมไฟบนโต๊ะจริงได้ตามใจชอบ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 20-20-20 Eye-Rest Timer — Remind yourself every 20 minutes to look 20 feet away for 20 seconds!",
        "th": "จับเวลาเตือนทุก 20 นาทีให้พักมองไกล 20 วินาทีตามหลักจักษุแพทย์!"
      },
      {
        "color": "green",
        "en": "2. Auto Reading Light (<span class=\"hl-en\">Box #12 Strip</span>) — Turn on white LEDs automatically when `lux < 20000`!",
        "th": "สั่งเปิดแถบไฟขาว <span class=\"hl-th\">Box #12</span> ช่วยส่องสว่างอัตโนมัติเมื่อโต๊ะเริ่มมืด!"
      },
      {
        "color": "amber",
        "en": "3. Smart Seat Presence — Pause study timer automatically when `cm > 90` (you stood up for water)!",
        "th": "หยุดพักเวลาอ่านหนังสืออัตโนมัติเมื่อลุกเดินออกจากโต๊ะ (`cm > 90`)!"
      }
    ]
  },
  {
    "id": "I-12",
    "level": "Intermediate",
    "coverPill": "Dual-Meter Power Lab",
    "titleEn": "Dual-Multimeter Live Power Lab (P = V × I)!",
    "titleTh": "ห้องแล็บมัลติมิเตอร์คู่วัดโวลต์และแอมป์คำนวณกำลังไฟฟ้า!",
    "theme": "dual-multimeter",
    "oledPreview": "5.25V x 84mA = 0.44W",
    "callout": "P = V × I!",
    "introEn": "Team up BOTH multimeters at once—<span class=\"hl-en\">DT-830B (#23) as Voltmeter</span> in parallel and <span class=\"hl-en\">XL830L (#24) as Ammeter</span> in series—while sweeping RGB Ring power with <span class=\"hl-en\">Knob #04</span>!",
    "introTh": "ใช้มัลติมิเตอร์ทั้ง 2 เครื่องพร้อมกันแบบห้องแล็บฟิสิกส์จริง! ให้ <span class=\"hl-th\">#23 วัดแรงดันโวลต์ (ต่อขนาน)</span> และ <span class=\"hl-th\">#24 วัดกระแสแอมป์ (ต่ออนุกรม)</span> ขณะหมุนปุ่มเร่งความสว่างวงแหวนไฟ 12 ดวง!",
    "buddyEn": "\"Why do engineers love having TWO multimeters? Because one watches Voltage (V) while the other watches Current (I) at the exact same instant to prove `P = V × I`!\"",
    "buddyTh": "\"ทำไมวิศวกรถึงชอบมีมัลติมิเตอร์ 2 เครื่อง? เพราะเครื่องหนึ่งจับตาดูแรงดัน (V) ส่วนอีกเครื่องวัดกระแสไหล (I) พร้อมกันในเสี้ยววินาทีเดียว เพื่อพิสูจน์สูตรกำลังไฟฟ้า `P = V × I`!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Parallel Voltmeter (#23)</span> — Measures electrical pressure across `+Rail` &amp; `GND`.",
        "th": "<span class=\"hl-th\">โวลต์มิเตอร์ต่อขนาน (#23)</span> วัดความต่างศักย์คร่อมระหว่างขั้วไฟบวกและกราวด์"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Series Ammeter (#24)</span> — Current flows *through* XL830L (`200m` DCmA mode) into Ring 5V!",
        "th": "<span class=\"hl-th\">แอมมิเตอร์ต่ออนุกรม (#24)</span> ให้กระแสไฟไหลผ่านตัวเครื่อง XL830L ก่อนเข้าเลี้ยงวงแหวนไฟ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Joule's Power Law (`P = V × I`)</span> — Watch milliamps climb linearly with LED brightness!",
        "th": "<span class=\"hl-th\">กฎกำลังไฟฟ้า P = V × I</span> เห็นกับตาว่ายิ่งเร่งแสงไฟสว่าง กระแส mA ยิ่งพุ่งขึ้นตามสัดส่วน!"
      }
    ],
    "parts": [
      "b23",
      "b24",
      "b01",
      "b04",
      "b17",
      "b11",
      "b16",
      "servo"
    ],
    "concept": {
      "inLabel": "Knob #04 (0-100%)",
      "inSub": "เร่งความสว่างไฟ",
      "mcuLabel": "12 White LEDs",
      "mcuSub": "กินกระแสแปรผัน",
      "outLabel": "#23 (V) + #24 (mA)",
      "outSub": "คูณได้วัตต์ P=V×I!",
      "formula": "Power (mW) = Volts (#23) × Milliamps (#24)"
    },
    "conceptEn": "Set <span class=\"hl-en\">#23 DT-830B to `20V DCV`</span> across the rails, and set <span class=\"hl-en\">#24 XL830L to `200m` (`DCmA`)</span> in series between `+Rail` and `Ring 5V`! Tap XL830L's `☀` backlight &amp; `HOLD` buttons!",
    "conceptTh": "บิด <span class=\"hl-th\">เครื่อง #23 ไปที่ 20V DCV</span> แตะวัดคร่อมรางไฟ และบิด <span class=\"hl-th\">เครื่อง #24 ไปที่ย่าน 200m (วัดมิลลิแอมป์)</span> คั่นอนุกรมก่อนเข้าขา 5V ของวงแหวนไฟ กดเปิดไฟจอ `☀` ของ #24 ดูตัวเลขคู่กันเท่สุด ๆ!",
    "gogglesEn": "Cap white RGB brightness at `120` in code so total current stays ~`90–140 mA`—safely inside XL830L's `200 mA` fused range!",
    "gogglesTh": "จำกัดค่าสีขาวสูงสุดไว้ที่ `120` ในโค้ด กระแสรวมจะอยู่ที่ราว `90–140 mA` ปลอดภัยไม่เกินฟิวส์ย่าน `200m` ของมัลติมิเตอร์!",
    "sim": {
      "labelEn": "Turn Brightness Knob & Watch Ammeter #24 (0 – 100%):",
      "labelTh": "ลองหมุนเร่งความสว่าง 0–100% เพื่อดูค่ากระแส mA ที่พุ่งขึ้น:",
      "min": 0,
      "max": 100,
      "init": 75,
      "unit": "%",
      "cut": 50,
      "op": ">=",
      "btnA": "💡 High Brightness (85% ≈ 115 mA)",
      "valA": 85,
      "btnB": "🕯️ Low Glow (15% ≈ 22 mA)",
      "valB": 15,
      "alertTxt": "HIGH LOAD! ~5.2V × 115mA ≈ 598 mW (0.60 W)!",
      "safeTxt": "Low Power Mode • ~5.3V × 22mA ≈ 116 mW"
    },
    "hookupModules": [
      {
        "name": "METER #23 (V)",
        "pin": "PARALLEL +/–",
        "picoPin": "VSYS/GND",
        "color": "#0284c7"
      },
      {
        "name": "METER #24 (mA)",
        "pin": "SERIES → RING",
        "picoPin": "GP28",
        "color": "#f59e0b"
      },
      {
        "name": "KNOB + OLED",
        "pin": "GP26 & GP0/1",
        "picoPin": "GP0/1/26",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● POWER RAIL (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail (~5.3V) → Pico <span class=\"pin-hl\">VSYS</span> | (–) → GND"
      },
      {
        "cls": "wire-amber",
        "txt": "● DUAL METERS (#23 &amp; #24): #23 (`20V DC`) Red to +Rail, Black to GND | #24 (`200mA`) Red to +Rail, Black to <span class=\"hl-en\">Ring 5V</span>!"
      },
      {
        "cls": "wire-green",
        "txt": "● KNOB (#04), RING (#17) &amp; OLED (#11): Knob → <span class=\"pin-hl\">GP26</span> | Ring DI → <span class=\"pin-hl\">GP28</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Safe 200mA Cap",
        "qEn": "Scale knob `0..65535` up to max brightness `120` (`val * 120 // 65536`) so current stays under XL830L's `200 mA` fuse:",
        "qTh": "จำกัดความสว่างสูงสุดไว้ที่ `120` เพื่อไม่ให้กระแสเกินฟิวส์ 200mA ของมิเตอร์ #24:",
        "opts": [
          {
            "v": "120",
            "lbl": "* 120",
            "ok": true,
            "en": "Smart lab safety! Keeps 12 white LEDs around ~130 mA (< 200 mA fuse)!",
            "th": "ปลอดภัยแบบวิศวกรมือโปร! กระแสรวมอยู่ราว ~130 mA ไม่เกินฟิวส์ 200 mA"
          },
          {
            "v": "9999",
            "lbl": "* 9999",
            "ok": false,
            "en": "NeoPixel RGB values cannot exceed 255!",
            "th": "ค่าสี RGB รับได้ไม่เกิน 255 ค่ะ"
          },
          {
            "v": "0",
            "lbl": "* 0",
            "ok": false,
            "en": "* 0 keeps LEDs off (0 mA change)!",
            "th": "คูณ 0 หลอดไฟจะไม่สว่างและวัดกระแสไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • White = R+G+B",
        "qEn": "Pure white light turns on ALL 3 sub-pixels inside each LED (`(b, b, ...)`):",
        "qTh": "แสงสีขาวเกิดจากการเปิดแม่สีทั้ง 3 ดวงย่อยเท่ากัน `(b, b, ...)` ต้องเติมตัวแปรใด?",
        "opts": [
          {
            "v": "b",
            "lbl": "(b, b, b)",
            "ok": true,
            "en": "Yes! Equal Red + Green + Blue = pure white (and 3× current draw to observe on #24)!",
            "th": "ถูกต้องค่ะ! แดง+เขียว+น้ำเงินเท่ากันจะได้แสงสีขาว และเห็นการกินกระแสบนมิเตอร์ #24 ชัดเจนที่สุด"
          },
          {
            "v": "0",
            "lbl": "(b, b, 0)",
            "ok": false,
            "en": "(b, b, 0) mixes Red + Green = Yellow (Blue sub-pixel stays off)!",
            "th": "(b, b, 0) จะได้แสงสีเหลืองค่ะ"
          },
          {
            "v": "-1",
            "lbl": "(b, b, -1)",
            "ok": false,
            "en": "RGB brightness cannot be negative!",
            "th": "ค่าความสว่างติดลบไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Power Formula",
        "qEn": "Electrical Power `P` equals Voltage `V` <span class=\"hl-en\">multiplied by</span> Current `I` (`P = V ... I`):",
        "qTh": "สูตรคำนวณกำลังไฟฟ้า: `P` เท่ากับ แรงดัน `V` กระทำอย่างไรกับ กระแส `I`?",
        "opts": [
          {
            "v": "*",
            "lbl": "V * I",
            "ok": true,
            "en": "Joule's Law! Volts × Milliamps = Milliwatts (mW)!",
            "th": "แม่นยำค่ะ! P = V × I (โวลต์ × มิลลิแอมป์ = มิลลิวัตต์)"
          },
          {
            "v": "+",
            "lbl": "V + I",
            "ok": false,
            "en": "You cannot add Volts and Amps together!",
            "th": "เอาโวลต์มาบวกกับแอมป์ไม่ได้นะคะ ต้องนำมาคูณกัน"
          },
          {
            "v": "-",
            "lbl": "V - I",
            "ok": false,
            "en": "Power is V × I, not subtraction!",
            "th": "กำลังไฟฟ้าเกิดจากผลคูณ V × I ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C",
        "en": "Imports Pin, ADC knob reader, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ตัวอ่านปุ่มหมุน ADC และจอ I2C"
      },
      {
        "c": "import neopixel, ssd1306, time",
        "en": "Imports 12-LED Halo Ring, OLED, and timer.",
        "th": "นำเข้าชุดคำสั่งวงแหวนไฟ จอภาพ และเวลา"
      },
      {
        "c": "pot = ADC(26); np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Load-control knob on GP26 and 12-LED load on GP28.",
        "th": "ปุ่มหมุนปรับโหลดที่ GP26 และวงแหวนไฟ 12 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "OLED dashboard showing % load and estimated mW.",
        "th": "จอ OLED แสดงเปอร์เซ็นต์ความสว่างและกำลังไฟฟ้าประเมิน"
      },
      {
        "c": "while True:",
        "en": "Live Power Lab control loop!",
        "th": "ลูปทดลองวัดพลังงานไฟฟ้าสด!"
      },
      {
        "c": "    val = pot.read_u16()",
        "en": "Reads knob rotation (0..65535).",
        "th": "อ่านตำแหน่งปุ่มหมุน"
      },
      {
        "c": "    b = (val * {{1}}) // 65536",
        "en": "Scales brightness 0..120 (safe <200 mA range for XL830L!).",
        "th": "จำกัดความสว่างช่วง 0..120 ให้เหมาะกับย่าน 200mA ของมิเตอร์ #24",
        "cp": "cp1"
      },
      {
        "c": "    pct = (val * 100) // 65536",
        "en": "Computes 0..100% display percentage.",
        "th": "คำนวณเป็นค่า 0..100%"
      },
      {
        "c": "    np.fill((b, b, {{2}})); np.write()",
        "en": "Drives all 36 RGB sub-pixels (12 × 3) in unison!",
        "th": "เปิดเม็ดไฟย่อยทั้ง 36 จุด (12 ดวง × 3 สี) พร้อมกัน!",
        "cp": "cp2"
      },
      {
        "c": "    est_ma = 8 + b; est_mw = int(5.25 {{3}} est_ma)",
        "en": "Estimates P = V × I in mW—compare against #23 × #24!",
        "th": "คำนวณกำลังไฟฟ้า P = V × I เทียบกับค่าที่อ่านได้จริงบนมิเตอร์ #23 และ #24!",
        "cp": "cp3"
      },
      {
        "c": "    oled.fill(0)",
        "en": "Clears OLED screen.",
        "th": "ล้างหน้าจอก่อนแสดงค่าใหม่"
      },
      {
        "c": "    oled.text(\"LOAD: \" + str(pct) + \"%\", 0, 2)",
        "en": "Shows brightness load % on top row.",
        "th": "แสดงเปอร์เซ็นต์การเร่งแสงไฟบรรทัดบน"
      },
      {
        "c": "    oled.text(\"P~\" + str(est_mw) + \"mW (V*I)\", 0, 18); oled.show(); time.sleep_ms(100)",
        "en": "Multiply your real #23 V × #24 mA and compare!",
        "th": "ลองกดเครื่องคิดเลขคูณค่าจริงจาก #23 × #24 เทียบกับหน้าจอดูสิ!"
      }
    ],
    "states": {
      "aTop": "KNOB 0% (IDLE)",
      "aScreen": "#23: 5.32V | #24: 1.2mA",
      "aEn": "Tiny Standby Current",
      "aTh": "ปิดแสง • กินไฟสแตนด์บายต่ำมาก",
      "bTop": "KNOB 100% (12 WHITE)",
      "bScreen": "#23: 5.18V | #24: 128mA",
      "bEn": "P = 5.18 × 128 ≈ 663 mW!",
      "bTh": "สว่างเต็มวง • พิสูจน์ P = V × I!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. NEVER put an Ammeter (#24 in `mA` mode) directly across `+` and `GND`! Always wire it <span class=\"hl-en\">in series</span> like a bridge into Ring `5V`!",
        "th": "กฎเหล็กแอมมิเตอร์: <span class=\"hl-th\">ห้ามเอาสายวัดโหมด mA จิ้มคร่อมขั้วบวก-ลบโดยตรงเด็ดขาด!</span> ต้องต่อคั่นเป็นสะพานอนุกรมเข้าขา 5V ของโหลดเสมอ"
      },
      {
        "color": "rose",
        "en": "2. Ring doesn't light through #24? Make sure XL830L's red lead is plugged into the <span class=\"hl-en\">`VΩmA` jack</span> (not `10A`) and dial is on `200m`!",
        "th": "ไฟไม่ไหลผ่านมิเตอร์ #24? เช็กว่าเสียบสายแดงในรู `VΩmA` และบิดลูกบิดไปที่ย่าน `200m` เรียบร้อยแล้ว"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Colour Efficiency Experiment — Compare mA draw of Pure Red `(120,0,0)` vs Pure Blue `(0,0,120)` vs White!",
        "th": "ทดลองวิทย์เทียบว่า ไฟสีแดงล้วน สีน้ำเงินล้วน และสีขาว กินกระแส mA ต่างกันกี่เท่า!"
      },
      {
        "color": "green",
        "en": "2. Voltage Sag Observation — Watch #23 drop slightly (e.g. `5.32V → 5.18V`) as #24 current rises (`V = E - I·r`)!",
        "th": "สังเกตปรากฏการณ์ความต้านทานภายในแบตเตอรี่ (`V = E - Ir`) บนมิเตอร์ #23 ตอนเร่งกระแสสูงสุด!"
      },
      {
        "color": "amber",
        "en": "3. Battery Life Estimator — Divide AA capacity (`2000 mAh`) by your `#24 mA` reading to predict runtime hours!",
        "th": "นำความจุถ่าน AA (`2000 mAh`) หารด้วยค่า mA ที่วัดได้ เพื่อคำนวณว่าถ่านชุดนี้จะเปิดไฟได้นานกี่ชั่วโมง!"
      }
    ]
  },
  {
    "id": "I-13",
    "level": "Intermediate",
    "coverPill": "4×4 Pocket Calculator",
    "titleEn": "4×4 Keypad Pocket Math Calculator!",
    "titleTh": "เครื่องคิดเลขพกพาคีย์แพด 16 ปุ่มคำนวณสดบนจอ OLED!",
    "theme": "desk-calculator",
    "oledPreview": "12 * 12 = 144",
    "callout": "= 144!",
    "introEn": "Build your own working <span class=\"hl-en\">Pocket Math Calculator</span>! Type multi-digit equations on your <span class=\"hl-en\">4×4 Matrix Keypad (#19)</span> (`A=+`, `B=-`, `C=*`, `D=/`, `#==`, `*=Clear`) and solve on OLED!",
    "introTh": "สร้าง <span class=\"hl-th\">เครื่องคิดเลขดิจิทัลทำมือ</span> ที่กดคำนวณได้จริง! พิมพ์ตัวเลขหลายหลักบน <span class=\"hl-th\">คีย์แพด 16 ปุ่ม (#19)</span> (`A=บวก`, `B=ลบ`, `C=คูณ`, `D=หาร`, `#=เท่ากับ`, `*=ล้างจอ`) โชว์โจทย์และคำตอบสดบนจอ OLED!",
    "buddyEn": "\"How did the very first pocket calculators in the 1970s work? Matrix key scanning + expression parsing + crisp display output—you're building all three from scratch!\"",
    "buddyTh": "\"เครื่องคิดเลขพกพายุคบุกเบิกทำงานด้วย 3 หัวใจหลัก: สแกนปุ่มเมทริกซ์ + แปลนิพจน์คณิตศาสตร์ + แสดงผลขึ้นจอ วันนี้เราสร้างเองครบทุกส่วนเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">16-Key Symbol Mapping</span> — Maps `A,B,C,D` column keys cleanly onto `+,-,*,/` operators.",
        "th": "<span class=\"hl-th\">การแมปปุ่มเครื่องหมายคณิตศาสตร์</span> เปลี่ยนปุ่มอักษร `A,B,C,D` ด้านขวาให้เป็น บวก ลบ คูณ หาร"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">String Expression Buffer</span> — Appends digits into `expr` until `#` (`=`) evaluates the answer.",
        "th": "<span class=\"hl-th\">บัฟเฟอร์สะสมสมการ</span> ต่อตัวเลขหลายหลักเป็นประโยคสัญลักษณ์ก่อนประมวลผลเมื่อกด `#`"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Exception Guard (`try/except`)</span> — Catches divide-by-zero (`8 / 0`) gracefully with `\"ERR\"`!",
        "th": "<span class=\"hl-th\">การดักจับข้อผิดพลาดทางคณิตศาสตร์</span> ป้องกันเครื่องค้างเมื่อเผลอกดหารด้วยศูนย์!"
      }
    ],
    "parts": [
      "b01",
      "b19",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "4×4 Matrix #19",
      "inSub": "0-9, + - * / = C",
      "mcuLabel": "Expression Eval",
      "mcuSub": "คำนวณ + ดัก /0",
      "outLabel": "128×32 OLED",
      "outSub": "โชว์โจทย์ + คำตอบ!",
      "formula": "A = '+'  •  B = '-'  •  C = '*'  •  D = '/'  •  # = '='"
    },
    "conceptEn": "Try typing `1` `2` `C` `1` `2` `#` → watch `\"12*12\"` on Row 1 and `\"= 144\"` appear on Row 2 with a cheerful confirmation beep!",
    "conceptTh": "ลองกดปุ่ม `1` `2` `C` `1` `2` `#` ดูสิ! บรรทัดบนจะขึ้นโจทย์ `\"12*12\"` และบรรทัดล่างจะสรุปคำตอบ `\"= 144\"` พร้อมเสียงติ๊ดทันที!",
    "gogglesEn": "Stick a tiny strip of masking tape beside the right-hand `A B C D` column labeled `+  -  ×  ÷`!",
    "gogglesTh": "แปะเทปกาวกระดาษชิ้นเล็ก ๆ ข้างแถวปุ่ม `A B C D` แล้วเขียนกำกับไว้ว่า `+  -  ×  ÷` จะกดคิดเลขคล่องปรื๋อเลย!",
    "sim": {
      "labelEn": "Test Calculator Multiplication Square (`N × N`):",
      "labelTh": "ลองเลื่อนทดสอบการคูณเลขยกกำลังสอง (`N × N`) บนเครื่องคิดเลข:",
      "min": 1,
      "max": 25,
      "init": 12,
      "unit": "×N",
      "cut": 10,
      "op": ">=",
      "btnA": "🧮 15 × 15 (= 225)",
      "valA": 15,
      "btnB": "🧮 7 × 7 (= 49)",
      "valB": 7,
      "alertTxt": "MULTI-DIGIT RESULT (>= 100)! Crisp OLED Readout!",
      "safeTxt": "2-Digit Product Computed Cleanly • Zero Lag"
    },
    "hookupModules": [
      {
        "name": "4x4 KEYPAD #19",
        "pin": "R:10-13 C:18-21",
        "picoPin": "GP10..21",
        "color": "#0284c7"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#10b981"
      },
      {
        "name": "BUZZER #05",
        "pin": "S → GP15",
        "picoPin": "GP15",
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● 4×4 KEYPAD (#19): Rows 1..4 → <span class=\"pin-hl\">GP10..GP13</span> | Cols 1..4 → <span class=\"pin-hl\">GP18..GP21</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● KEY CLICK BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Clear Screen Key",
        "qEn": "When the `*` key (`\"C\"` in our map) is pressed, clear `expr` back to an <span class=\"hl-en\">empty string</span>:",
        "qTh": "เมื่อกดปุ่มล้างหน้าจอ (`*`) ต้องรีเซ็ตตัวแปรเก็บโจทย์ `expr` ให้กลับเป็นข้อความว่างใด?",
        "opts": [
          {
            "v": "\"\"",
            "lbl": "\"\"",
            "ok": true,
            "en": "Clean wipe! Setting expr = \"\" clears all digits for your next math problem.",
            "th": "ถูกต้องค่ะ! \"\" คือข้อความว่างเปล่า ล้างตัวเลขเก่าออกเกลี้ยงพร้อมคิดข้อต่อไป"
          },
          {
            "v": "\"999\"",
            "lbl": "\"999\"",
            "ok": false,
            "en": "\"999\" would put 999 into every new calculation!",
            "th": "ถ้าใส่ \"999\" เลข 999 จะไปโผล่ค้างทุกข้อเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "expr is a string, so 0 + '5' would raise TypeError!",
            "th": "expr เป็นชนิดข้อความ ต้องใช้เครื่องหมายคำพูด \"\" ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Equals Trigger",
        "qEn": "In our keypad table, `#` is mapped to `\"=\"`. Trigger calculation when `k == ...`:",
        "qTh": "ในตารางปุ่มของเรา ปุ่มมุมขวาล่าง `#` แทนเครื่องหมายเท่ากับ ต้องเช็ก `elif k == ...`:",
        "opts": [
          {
            "v": "\"=\"",
            "lbl": "\"=\"",
            "ok": true,
            "en": "Bingo! Pressing '#' ('=') evaluates your math string and shows the answer!",
            "th": "แม่นเป๊ะค่ะ! พอกดปุ่ม '#' ('=') เครื่องจะคำนวณคำตอบออกมาทันที"
          },
          {
            "v": "\"+\"",
            "lbl": "\"+\"",
            "ok": false,
            "en": "'+' is for adding another number, not finishing!",
            "th": "'+' คือปุ่มบวกเลขตัวถัดไป ยังไม่ใช่ปุ่มสรุปคำตอบค่ะ"
          },
          {
            "v": "\"1\"",
            "lbl": "\"1\"",
            "ok": false,
            "en": "'1' is digit one!",
            "th": "'1' คือปุ่มตัวเลข 1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Safe Error Catch",
        "qEn": "If someone types `5/0` or `++`, which Python keyword catches the crash safely (`... Exception:`)?",
        "qTh": "หากเผลอกดหารด้วยศูนย์ (`5/0`) คำสั่งใดใน Python ใช้ดักจับ Error ไม่ให้โปรแกรมค้างดับ?",
        "opts": [
          {
            "v": "except",
            "lbl": "except",
            "ok": true,
            "en": "Pro defensive coding! try / except catches ZeroDivisionError and shows 'ERR' cleanly!",
            "th": "เขียนโค้ดป้องกันบั๊กได้เยี่ยมมากค่ะ! try / except ช่วยดัก Error แล้วโชว์คำว่า ERR แทนการค้าง"
          },
          {
            "v": "while",
            "lbl": "while",
            "ok": false,
            "en": "while starts a loop, it doesn't catch exceptions!",
            "th": "while เป็นคำสั่งวนลูป ไม่ใช่คำสั่งจับ Error ค่ะ"
          },
          {
            "v": "import",
            "lbl": "import",
            "ok": false,
            "en": "import loads modules!",
            "th": "import ใช้ดึงไลบรารีค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM keypad beep, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงปุ่มกด PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED display driver and timing.",
        "th": "นำเข้าชุดคำสั่งจอ OLED และเวลา"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "4 keypad row output pins (GP10–GP13).",
        "th": "ขาแถวแนวนอนของคีย์แพด 4 แถว"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "4 keypad column input pins (GP18–GP21).",
        "th": "ขาคอลัมน์แนวตั้งของคีย์แพด 4 คอลัมน์"
      },
      {
        "c": "MAP = [\"123+\",\"456-\",\"789*\",\"C0=/\"]",
        "en": "Maps A,B,C,D → +,-,*,/ and *,# → Clear,Equals!",
        "th": "ตารางแปลงปุ่ม A,B,C,D เป็น +,-,*,/ และปุ่ม *,# เป็น ล้างจอ,เท่ากับ!"
      },
      {
        "c": "buz = PWM(Pin(15))",
        "en": "Tactile audio click on GP15.",
        "th": "ลำโพงเสียงกดปุ่มที่ขา GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "2-line calculator display.",
        "th": "จอเครื่องคิดเลขแสดงโจทย์และผลลัพธ์ 2 บรรทัด"
      },
      {
        "c": "def scan():",
        "en": "Scans 16 matrix keys and returns pressed symbol.",
        "th": "ฟังก์ชันสแกนหาปุ่มที่ถูกกดจาก 16 ปุ่ม"
      },
      {
        "c": "    for r in range(4):",
        "en": "Tests each row 0..3.",
        "th": "ไล่ตรวจทีละแถว"
      },
      {
        "c": "        rows[r].low()",
        "en": "Energizes row r LOW.",
        "th": "ดึงแถวที่ตรวจลง LOW"
      },
      {
        "c": "        for c in range(4):",
        "en": "Checks columns 0..3.",
        "th": "ตรวจคอลัมน์ทั้ง 4"
      },
      {
        "c": "            if cols[c].value() == 0: rows[r].high(); return MAP[r][c]",
        "en": "Returns character from MAP!",
        "th": "ส่งตัวอักษรประจำปุ่มนั้นกลับไป!"
      },
      {
        "c": "        rows[r].high()",
        "en": "Restores row HIGH.",
        "th": "คืนไฟแถวกลับเป็น HIGH"
      },
      {
        "c": "    return None",
        "en": "No key pressed.",
        "th": "ยังไม่มีการกดปุ่ม"
      },
      {
        "c": "expr = \"\"; ans = \"0\"",
        "en": "Holds current math expression and latest result.",
        "th": "ตัวแปรเก็บประโยคโจทย์และคำตอบล่าสุด"
      },
      {
        "c": "while True:",
        "en": "Calculator interactive loop!",
        "th": "ลูปรับค่าและคำนวณสด!"
      },
      {
        "c": "    k = scan()",
        "en": "Checks for a keypress.",
        "th": "อ่านค่าปุ่มที่กด"
      },
      {
        "c": "    if k:",
        "en": "Key pressed! Play crisp calculator click.",
        "th": "เมื่อกดปุ่ม ให้ส่งเสียงติ๊ดยืนยัน"
      },
      {
        "c": "        buz.freq(1350); buz.duty_u16(20000); time.sleep_ms(35); buz.duty_u16(0)",
        "en": "35 ms tactile audio click.",
        "th": "เสียงกดปุ่มสั้นคม 35 ms"
      },
      {
        "c": "        if k == \"C\": expr = {{1}}; ans = \"0\"",
        "en": "Clears both equation and result!",
        "th": "ล้างหน้าจอโจทย์และผลลัพธ์ใหม่!",
        "cp": "cp1"
      },
      {
        "c": "        elif k == {{2}}:",
        "en": "Equals key ('#') pressed—evaluate math!",
        "th": "กดปุ่มเท่ากับ ('#') เริ่มประมวลผลคำตอบ!",
        "cp": "cp2"
      },
      {
        "c": "            try: ans = str(eval(expr)) if expr else \"0\"",
        "en": "Computes multi-operator arithmetic cleanly!",
        "th": "คำนวณผลลัพธ์ตามลำดับบวกลบคูณหารอัตโนมัติ!"
      },
      {
        "c": "            {{3}} Exception: ans = \"ERR\"",
        "en": "Catches divide-by-zero without crashing!",
        "th": "ดักจับกรณีหารด้วย 0 หรือกดเครื่องหมายซ้อนอย่างปลอดภัย!",
        "cp": "cp3"
      },
      {
        "c": "        else: expr = (expr + k)[-15:]",
        "en": "Appends digit/operator (keeps newest 15 chars on screen).",
        "th": "ต่อตัวเลขหรือเครื่องหมายเข้าท้ายโจทย์"
      },
      {
        "c": "        time.sleep_ms(190)",
        "en": "Debounce pause.",
        "th": "หน่วงกันปุ่มเบิ้ล"
      },
      {
        "c": "    oled.fill(0); oled.text(expr or \"READY\", 0, 2)",
        "en": "Top row shows live equation!",
        "th": "บรรทัดบนแสดงโจทย์ที่กำลังพิมพ์"
      },
      {
        "c": "    oled.text(\"= \" + ans[:13], 0, 18); oled.show(); time.sleep_ms(25)",
        "en": "Bottom row shows big calculated result!",
        "th": "บรรทัดล่างแสดงคำตอบชัดเจน!"
      }
    ],
    "states": {
      "aTop": "TYPING EQUATION",
      "aScreen": "24 * 6 + 6 | = 0",
      "aEn": "Multi-Operator String",
      "aTh": "พิมพ์โจทย์หลายหลักต่อเนื่อง",
      "bTop": "PRESSED # (EQUALS!)",
      "bScreen": "24 * 6 + 6 | = 150",
      "bEn": "Instant Math Answer!",
      "bTh": "คำนวณคำตอบแม่นยำทันที!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Digits appear scrambled? Flip your 8-pin keypad plug or check `Rows=GP10..13` vs `Cols=GP18..21`!",
        "th": "ถ้ากดเลขแล้วไม่ตรงปุ่ม ให้ตรวจเรียงสายแพ 8 เส้นของคีย์แพดว่าฝั่งแถวอยู่ที่ `GP10..13` และคอลัมน์อยู่ที่ `GP18..21` นะคะ"
      },
      {
        "color": "rose",
        "en": "2. Notice Python order of operations (`PEMDAS`): `2 + 3 * 4` computes `3 * 4 = 12 + 2 = 14` automatically!",
        "th": "เครื่องคิดเลขของเรารู้จักลำดับความสำคัญทางคณิตศาสตร์ ทำคูณและหารก่อนบวกและลบอัตโนมัติเลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Mental Math Quiz Mode — Make Pico generate random `7 × 8 = ?` drills and score your speed!",
        "th": "เพิ่มโหมดสุ่มโจทย์สูตรคูณแข่งคิดเลขเร็วบนหน้าจอ!"
      },
      {
        "color": "green",
        "en": "2. Answer Chain (`ANS`) — Copy `expr = ans` after `=` so you can keep adding onto your previous result!",
        "th": "ส่งค่าคำตอบล่าสุดไปต่อยอดบวกลบคูณหารต่อเนื่องได้เหมือนเครื่องคิดเลขวิทยาศาสตร์!"
      },
      {
        "color": "amber",
        "en": "3. Portable Battery Case (<span class=\"hl-en\">Box #16 + 1N4002</span>) — Run untethered as a real desk calculator!",
        "th": "ต่อรางถ่าน <span class=\"hl-th\">Box #16</span> พกใช้งานบนโต๊ะทำการบ้านแบบไร้สายได้จริง!"
      }
    ]
  },
  {
    "id": "I-14",
    "level": "Intermediate",
    "coverPill": "2-Player Pong Arcade",
    "titleEn": "Knob-vs-Fader 2-Player Pong Arcade!",
    "titleTh": "เกมตีปิงปองคลาสสิก 2 ผู้เล่น ปุ่มหมุนดวลสไลเดอร์บนจอ OLED!",
    "theme": "pong-oled",
    "oledPreview": "|  *     |  3 : 2",
    "callout": "RALLY!",
    "introEn": "Recreate the 1972 arcade legend <span class=\"hl-en\">PONG</span>! Player 1 steers the Left Paddle with <span class=\"hl-en\">Rotary Knob (#04)</span> while Player 2 slides the Right Paddle with <span class=\"hl-en\">Linear Fader (#20)</span> on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "ปลุกตำนานเกมตู้ยุคแรกของโลก <span class=\"hl-th\">PONG ตีปิงปอง 2 ผู้เล่น</span>! ผู้เล่นฝั่งซ้ายหมุนบังคับไม้ด้วย <span class=\"hl-th\">ปุ่มหมุน (#04)</span> ดวลกับผู้เล่นฝั่งขวาที่รูดไม้รับลูกด้วย <span class=\"hl-th\">สไลเดอร์เฟดเดอร์ (#20)</span> สดบนจอ OLED!",
    "buddyEn": "\"Every video game physics engine starts right here: 2D position `(bx, by)`, velocity vector `(vx, vy)`, wall reflection `vy = -vy`, and paddle rebound!\"",
    "buddyTh": "\"ระบบฟิสิกส์ของวิดีโอเกมทุกเกมบนโลกเริ่มต้นจากหลักการนี้เลย: พิกัดลูกบอล `(bx, by)` เวกเตอร์ความเร็ว `(vx, vy)` การสะท้อนขอบสนาม และการตีโต้กลับบนหน้าไม้!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Dual Analog Controllers</span> — Simultaneous 16-bit ADC polling on `GP26` &amp; `GP27`.",
        "th": "<span class=\"hl-th\">จอยบังคับแอนะล็อกคู่คนละสไตล์</span> อ่านค่าปุ่มหมุนและสไลเดอร์พร้อมกัน 2 ช่องสัญญาณ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">2D Vector Reflection</span> — Negating `vy = -vy` bounces cleanly off top &amp; bottom walls.",
        "th": "<span class=\"hl-th\">ฟิสิกส์มุมตกกระทบเท่ากับมุมสะท้อน</span> กลับเครื่องหมายความเร็วแกนตั้งเมื่อชนขอบบน-ล่าง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Paddle Hitbox Collision</span> — Reverses `vx` with a paddle-hit beep when caught!",
        "th": "<span class=\"hl-th\">การเช็กกรอบชนหน้าไม้</span> สะท้อนลูกกลับพร้อมเสียงตีปิงปองเมื่อรับลูกทัน!"
      }
    ],
    "parts": [
      "b01",
      "b04",
      "b20",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Knob #04 vs Fader #20",
      "inSub": "ไม้ซ้าย GP26 / ขวา GP27",
      "mcuLabel": "bx+=vx, by+=vy",
      "mcuSub": "ฟิสิกส์สะท้อน 2 มิติ",
      "outLabel": "OLED + Hit SFX",
      "outSub": "สนามปิงปอง + สกอร์!",
      "formula": "Bounce Wall: vy = -vy  •  Bounce Paddle: vx = -vx"
    },
    "conceptEn": "Hand the Rotary Knob (#04) to Player 1 and the Slide Fader (#20) to Player 2—after 3 points, swap controllers for a fair rematch!",
    "conceptTh": "แบ่งข้างดวลกันได้เลย ฝั่งซ้ายใช้มือหมุนปุ่ม #04 ส่วนฝั่งขวาใช้นิ้วรูดสไลเดอร์ #20 พอแข่งครบเซตลองสลับอาวุธกันดูว่าแบบไหนบังคับแม่นกว่ากัน!",
    "gogglesEn": "Both Knob #04 and Fader #20 must connect their `+` outer pins to `3V3` (never 5V) so ADC `0..65535` maps full paddle travel!",
    "gogglesTh": "ต่อขาไฟบวกของทั้งปุ่มหมุน #04 และสไลเดอร์ #20 เข้าช่อง `3V3` เพื่อให้ไม้ปิงปองเลื่อนขึ้นสุด-ลงสุดขอบจอพอดีเป๊ะ!",
    "sim": {
      "labelEn": "Slide Paddle Y to Block Ball Approaching at Y=14:",
      "labelTh": "ลองเลื่อนตำแหน่งไม้ปิงปอง (Y=0..22) ไปดักรับลูกที่พุ่งมาที่ความสูง Y=14:",
      "min": 0,
      "max": 22,
      "init": 12,
      "unit": "px",
      "cut": 10,
      "op": ">=",
      "btnA": "🏓 Direct Block! (Paddle Y=12)",
      "valA": 12,
      "btnB": "💨 Missed High (Paddle Y=2)",
      "valB": 2,
      "alertTxt": "PADDLE HIT! vx = -vx Rebound + 1100 Hz Ping!",
      "safeTxt": "Ball Passed Paddle! Point Scored + Serve Center!"
    },
    "hookupModules": [
      {
        "name": "P1 KNOB #04",
        "pin": "MID → GP26",
        "picoPin": "GP26",
        "color": "#0284c7"
      },
      {
        "name": "P2 FADER #20",
        "pin": "OUT → GP27",
        "picoPin": "GP27",
        "color": "#f43f5e"
      },
      {
        "name": "OLED + BUZ",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● P1 KNOB (#04) &amp; P2 FADER (#20): Both powered by <span class=\"pin-hl\">3V3</span> &amp; GND | Knob → <span class=\"pin-hl\">GP26</span> | Fader → <span class=\"pin-hl\">GP27</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11) &amp; BUZZER (#05): OLED SDA/SCL → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Wall Reflection",
        "qEn": "When the ball hits top (`by <= 0`) or bottom (`by >= 29`), bounce vertically with `vy = -...`:",
        "qTh": "เมื่อลูกบอลชนขอบสนามด้านบนหรือด้านล่าง ต้องสะท้อนทิศทางแนวตั้งด้วย `vy = -...`:",
        "opts": [
          {
            "v": "vy",
            "lbl": "-vy",
            "ok": true,
            "en": "Classic physics! Flipping vy's sign mirrors the vertical bounce angle!",
            "th": "ฟิสิกส์การสะท้อนเป๊ะค่ะ! กลับเครื่องหมาย vy ลูกจะเด้งออกจากกำแพงทันที"
          },
          {
            "v": "0",
            "lbl": "-0",
            "ok": false,
            "en": "vy = 0 flattens the ball into a horizontal line forever!",
            "th": "ถ้าเป็น 0 ลูกจะวิ่งเป็นเส้นตรงแนวนอนไม่เด้งเฉียงอีกเลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "-99",
            "ok": false,
            "en": "-99 teleports the ball off screen!",
            "th": "-99 ลูกจะกระเด็นหลุดขอบจอทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Paddle Rebound",
        "qEn": "When Left or Right paddle blocks the ball, reverse horizontal velocity `vx = -...`:",
        "qTh": "เมื่อหน้าไม้ปิงปองรับลูกทัน ต้องตีลูกสวนกลับไปอีกฝั่งด้วย `vx = -...`:",
        "opts": [
          {
            "v": "vx",
            "lbl": "-vx",
            "ok": true,
            "en": "PING! Flipping vx sends the ball flying back across the net!",
            "th": "ปิ๊ง! กลับเครื่องหมาย vx เพื่อตีโต้ลูกกลับข้ามตาข่ายไปหาอีกฝั่ง"
          },
          {
            "v": "vy",
            "lbl": "-vy",
            "ok": false,
            "en": "Setting vx = -vy could stall horizontal motion!",
            "th": "ต้องกลับทิศความเร็วแนวนอน vx ค่ะ"
          },
          {
            "v": "0",
            "lbl": "-0",
            "ok": false,
            "en": "vx = 0 freezes the ball on the paddle!",
            "th": "vx = 0 ลูกจะค้างติดหน้าไม้ไม่วิ่งต่อค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Center Re-Serve",
        "qEn": "After a point is scored (`bx < 0` or `bx > 125`), re-serve from center court `bx = ...` (half of 128):",
        "qTh": "หลังมีฝ่ายได้แต้ม ต้องเสิร์ฟลูกใหม่จากกึ่งกลางสนามความกว้าง 128 พิกเซล คือ `bx = ...`:",
        "opts": [
          {
            "v": "64",
            "lbl": "64",
            "ok": true,
            "en": "Right on the center net! x = 64 gives both players fair reaction time.",
            "th": "กึ่งกลางสนามเป๊ะค่ะ! x = 64 ยุติธรรมให้ทั้งสองฝั่งเตรียมรับลูกเสิร์ฟ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Serving at x = 0 scores instantly again!",
            "th": "เสิร์ฟที่ขอบ 0 จะเสียแต้มซ้ำทันทีค่ะ"
          },
          {
            "v": "500",
            "lbl": "500",
            "ok": false,
            "en": "500 is way outside the 128-pixel court!",
            "th": "500 อยู่นอกสนามจอ 128 พิกเซลค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Imports Pin, dual ADCs, PWM ping audio, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ADC คู่, เสียงตีลูก PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports fast OLED graphics and frame timer.",
        "th": "นำเข้าไลบรารีวาดกราฟิกจอ OLED และเวลา"
      },
      {
        "c": "p1 = ADC(26); p2 = ADC(27); buz = PWM(Pin(15))",
        "en": "P1 Knob on GP26, P2 Fader on GP27, SFX on GP15.",
        "th": "ปุ่มหมุนผู้เล่น 1 ที่ GP26, สไลเดอร์ผู้เล่น 2 ที่ GP27 และลำโพง GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 Pong arena!",
        "th": "สนามปิงปองขนาด 128×32 พิกเซล"
      },
      {
        "c": "def sfx(f): buz.freq(f); buz.duty_u16(20000); time.sleep_ms(18); buz.duty_u16(0)",
        "en": "Retro arcade ping/pong sound!",
        "th": "เสียงตีลูกปิงปองย้อนยุคสั้นคม"
      },
      {
        "c": "bx = 64; by = 14; vx = 4; vy = 2; s1 = 0; s2 = 0",
        "en": "Ball position, velocity vector, and scores.",
        "th": "พิกัดลูก ความเร็ว และคะแนนของทั้งสองผู้เล่น"
      },
      {
        "c": "while True:",
        "en": "30-FPS 2-player arcade rally loop!",
        "th": "ลูปเกมดวลปิงปอง 30 เฟรมต่อวินาที!"
      },
      {
        "c": "    y1 = (p1.read_u16() * 22) // 65536",
        "en": "Maps P1 knob to Left Paddle Y (0..22).",
        "th": "แปลงปุ่มหมุนเป็นความสูงไม้ซ้าย"
      },
      {
        "c": "    y2 = (p2.read_u16() * 22) // 65536",
        "en": "Maps P2 fader to Right Paddle Y (0..22).",
        "th": "แปลงสไลเดอร์เป็นความสูงไม้ขวา"
      },
      {
        "c": "    bx += vx; by += vy",
        "en": "Moves ball by velocity vector.",
        "th": "ขยับลูกบอลตามเวกเตอร์ความเร็ว"
      },
      {
        "c": "    if by <= 0 or by >= 29: vy = -{{1}}; sfx(700)",
        "en": "Bounces off top and bottom arena walls!",
        "th": "เด้งสะท้อนเมื่อชนขอบสนามด้านบนและด้านล่าง!",
        "cp": "cp1"
      },
      {
        "c": "    if bx <= 6 and y1 - 2 <= by <= y1 + 10: vx = -{{2}}; bx = 7; sfx(1200)",
        "en": "Left Paddle block! Rebounds ball right!",
        "th": "ไม้ซ้ายรับทัน! ตีลูกสวนกลับไปทางขวา!",
        "cp": "cp2"
      },
      {
        "c": "    if bx >= 119 and y2 - 2 <= by <= y2 + 10: vx = -vx; bx = 118; sfx(1200)",
        "en": "Right Paddle block! Rebounds ball left!",
        "th": "ไม้ขวารับทัน! ตีลูกสวนกลับไปทางซ้าย!"
      },
      {
        "c": "    if bx < 0: s2 += 1; bx = {{3}}; vx = 4; sfx(260); time.sleep_ms(300)",
        "en": "P2 scores! Re-serves from center x = 64!",
        "th": "ผู้เล่น 2 ได้แต้ม! ตั้งลูกเสิร์ฟใหม่กลางสนาม x = 64!",
        "cp": "cp3"
      },
      {
        "c": "    if bx > 127: s1 += 1; bx = 64; vx = -4; sfx(260); time.sleep_ms(300)",
        "en": "P1 scores! Re-serves toward P1!",
        "th": "ผู้เล่น 1 ได้แต้ม! เสิร์ฟลูกตาถัดไป!"
      },
      {
        "c": "    oled.fill(0); oled.fill_rect(2, y1, 3, 10, 1); oled.fill_rect(123, y2, 3, 10, 1)",
        "en": "Draws both 10-px tall paddles.",
        "th": "วาดไม้ปิงปองซ้ายและขวา"
      },
      {
        "c": "    oled.fill_rect(bx, by, 3, 3, 1); oled.text(str(s1)+\":\"+str(s2), 52, 0)",
        "en": "Draws 3×3 ball and top scoreboard!",
        "th": "วาดลูกปิงปองและป้ายสกอร์ด้านบน!"
      },
      {
        "c": "    oled.show(); time.sleep_ms(22)",
        "en": "Fast arcade refresh!",
        "th": "อัปเดตภาพลื่นไหลฉับไว!"
      }
    ],
    "states": {
      "aTop": "INTENSE RALLY!",
      "aScreen": "|   *      |   3 : 3",
      "aEn": "1200 Hz Paddle Rebound",
      "aTh": "ตีโต้ไปมา • เสียงปิ๊งป่อง!",
      "bTop": "SMASH POINT SCORED!",
      "bScreen": "|     *    |   4 : 3",
      "bEn": "260 Hz Buzz + Center Serve",
      "bTh": "ได้แต้ม! เสิร์ฟใหม่กลางสนาม"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Paddle moves upside-down compared to your hand? Flip `y2` to `22 - (p2.read_u16() * 22) // 65536`!",
        "th": "ถ้าดันสไลเดอร์ขึ้นแล้วไม้เลื่อนลง ให้เอา `22 - ...` กลับทิศการเลื่อนให้ตรงมือจับได้เลยค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Want faster championship ball speed? Change `vx = 4` to `vx = 6`!",
        "th": "อยากเพิ่มความเร็วดวลระดับแชมป์ เปลี่ยนความเร็วลูก `vx = 4` เป็น `6` ได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Solo vs AI Practice — Set `y2 = max(0, min(22, by - 4))` so Pico plays as a robot opponent!",
        "th": "เปลี่ยนไม้ฝั่งขวาให้ขยับตามลูกอัตโนมัติ ซ้อมตีดวลเดี่ยวกับบอท AI ได้เลย!"
      },
      {
        "color": "green",
        "en": "2. First-to-7 Match Victory (<span class=\"hl-en\">Box #17 Ring</span>) — Flash rainbow fireworks when either player hits 7 points!",
        "th": "พ่วงวงแหวนไฟ <span class=\"hl-th\">Box #17</span> จุดพลุสีรุ้งฉลองเมื่อมีผู้เล่นชนะครบ 7 แต้ม!"
      },
      {
        "color": "amber",
        "en": "3. Joystick vs Knob — Swap Fader #20 for Joystick #14 `VRy` if P2 prefers a thumbstick!",
        "th": "สลับใช้จอยสติ๊ก <span class=\"hl-th\">Box #14</span> แทนสไลเดอร์สำหรับผู้เล่นที่ถนัดก้านโยก!"
      }
    ]
  },
  {
    "id": "I-15",
    "level": "Intermediate",
    "coverPill": "Reverse Parking Radar",
    "titleEn": "Ultrasonic Reverse Parking Assist & Bar!",
    "titleTh": "เรดาร์ช่วยถอยจอดรถยนต์อัจฉริยะไฟไล่สีพร้อมเสียงเตือนระยะ!",
    "theme": "parking-garage",
    "oledPreview": "BUMPER: 14cm STOP!",
    "callout": "BEEP-BEEP!",
    "introEn": "Build the exact <span class=\"hl-en\">Ultrasonic Reverse Parking Radar</span> inside real SUVs! Watch your <span class=\"hl-en\">RGB Strip (#12)</span> fill Green → Yellow → Red and hear <span class=\"hl-en\">Buzzer (#05)</span> beep faster and faster as a toy car backs toward the wall!",
    "introTh": "สร้างระบบ <span class=\"hl-th\">เซนเซอร์ถอยจอดรถยนต์ของจริง</span>! เมื่อถอยรถเข้ามาใกล้กำแพง <span class=\"hl-th\">แถบไฟ RGB (#12)</span> จะไล่ระดับ เขียว → เหลือง → แดง พร้อมเสียงเตือนจาก <span class=\"hl-th\">ลำโพง (#05)</span> ที่ดังถี่เร็วขึ้นตามระยะประชิด และสั่ง `STOP!` บนจอ OLED!",
    "buddyEn": "\"Notice how real car parking sensors never need you to look at a number? Variable beep cadence (`delay = cm * 8 ms`) lets your ears judge distance eyes-free!\"",
    "buddyTh": "\"สังเกตไหมว่าเวลาคุณพ่อคุณแม่ถอยรถเข้าซอง ไม่ต้องก้มอ่านตัวเลขเลย! เพราะการผูกระยะเวลาเว้นจังหวะเสียงปี๊บ (`cm * 8 ms`) เข้ากับระยะห่าง ทำให้หูของเรากะระยะใกล้-ไกลได้ทันที!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Proportional Audio Cadence</span> — Closer bumper = shorter gap between warning beeps!",
        "th": "<span class=\"hl-th\">จังหวะเสียงแปรผันตามระยะห่าง</span> ยิ่งเข้าใกล้กำแพง ช่วงเงียบระหว่างเสียงติ๊ดยิ่งสั้นลงจนดังรัว"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">3-Zone Progressive Bar</span> — Green (`>30 cm`), Amber (`15–30 cm`), Solid Red (`<15 cm`).",
        "th": "<span class=\"hl-th\">แถบไฟเตือนภัย 3 โซนสี</span> เขียวปลอดภัย เหลืองระวัง และแดงเต็มแถบเมื่อต้องเหยียบเบรก"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Continuous Tone Lock (`<10 cm`)</span> — Holds solid beep right at the bumper stop line!",
        "th": "<span class=\"hl-th\">เสียงเตือนยาวต่อเนื่องระยะหยุด</span> ดังค้างเตือนให้หยุดรถทันทีเมื่อเหลือระยะต่ำกว่า 10 ซม.!"
      }
    ],
    "parts": [
      "b01",
      "b13",
      "b02",
      "b12",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "Sonar #13 + #02",
      "inSub": "วัดระยะกันชน 5-60ซม.",
      "mcuLabel": "wait = cm * 8 ms",
      "mcuSub": "ปรับความถี่จังหวะปี๊บ",
      "outLabel": "8-LED Bar + Beep",
      "outSub": "เขียว→เหลือง→แดง STOP!",
      "formula": "lit_leds = 8 - min(8, cm // 7)  •  beep_gap = cm * 8 ms"
    },
    "conceptEn": "Mount HC-SR04 at the back wall of a cardboard toy-car garage so backing any toy car into the bay guides it to a precision `10 cm` park!",
    "conceptTh": "ติดโซนาร์ไว้ที่ผนังด้านในโรงจอดรถกระดาษแข็ง เวลาถอยรถของเล่นเข้าซอง ระบบจะส่งเสียงนำทางจนจอดห่างผนัง `10 ซม.` สวยเป๊ะทุกครั้ง!",
    "gogglesEn": "Always include the <span class=\"hl-en\">1kΩ + 2kΩ voltage divider (#02)</span> on HC-SR04 `Echo → GP3`!",
    "gogglesTh": "คงวงจรตัวต้านทานแบ่งแรงดัน <span class=\"hl-th\">1kΩ + 2kΩ (#02)</span> ที่ขา `Echo → GP3` เสมอเพื่อถนอมชิปนะคะ!",
    "sim": {
      "labelEn": "Back Toy Car Toward Garage Wall (5 – 60 cm):",
      "labelTh": "ลองถอยรถเข้าใกล้ผนังโรงจอด (60 ซม. ไกล → 5 ซม. ประชิด):",
      "min": 5,
      "max": 60,
      "init": 14,
      "unit": "cm",
      "cut": 15,
      "op": "<=",
      "btnA": "🛑 Bumper Close! (9 cm)",
      "valA": 9,
      "btnB": "🟢 Plenty of Room (45 cm)",
      "valB": 45,
      "alertTxt": "BRAKE NOW (<= 15 cm)! Full Red Bar + Rapid/Solid Tone!",
      "safeTxt": "Safe Backing Zone (> 15 cm) • Green/Amber Guide"
    },
    "hookupModules": [
      {
        "name": "SONAR #13+#02",
        "pin": "GP2 / GP3",
        "picoPin": "GP2/GP3",
        "color": "#0284c7"
      },
      {
        "name": "RGB BAR #12",
        "pin": "DIN → GP28",
        "picoPin": "GP28",
        "color": "#ef4444"
      },
      {
        "name": "OLED + BUZ",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#16a34a"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● SONAR (#13 + #02): VCC → <span class=\"pin-hl\">VBUS (5V)</span> | Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ/2kΩ divider → <span class=\"pin-hl\">GP3</span>"
      },
      {
        "cls": "wire-red",
        "txt": "● RGB STRIP (#12) &amp; BUZZER (#05): Strip DIN → <span class=\"pin-hl\">GP28</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Inverse Bar Fill",
        "qEn": "Closer distance `cm` should light MORE of our `8` pixels (`lit = 8 - min(8, cm // 7)`). Fill `8`:",
        "qTh": "ยิ่งระยะ `cm` น้อยลง จำนวนไฟบนแถบ `8` ดวงต้องยิ่งติดมากขึ้น (`... - min(8, cm // 7)`) ต้องใช้ตัวตั้งเลขใด?",
        "opts": [
          {
            "v": "8",
            "lbl": "8",
            "ok": true,
            "en": "Smart inversion! At 56+ cm, 8 - 8 = 0 LEDs; at 6 cm, 8 - 0 = all 8 LEDs!",
            "th": "กลับสเกลได้เฉียบคมค่ะ! ตอนอยู่ไกลไฟดับ 0 ดวง พอถอยชิดติดครบทั้ง 8 ดวง"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 - ... gives negative LED counts!",
            "th": "0 ลบออกจะได้ค่าติดลบ ไฟไม่ติดเลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "Our RGB strip has 8 pixels!",
            "th": "แถบไฟของเรามี 8 ดวงค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Stop Threshold",
        "qEn": "Flash bright Red `(95,0,0)` and `\"STOP!!\"` when bumper distance `cm` drops <span class=\"hl-en\">below 15 cm</span>:",
        "qTh": "เปลี่ยนไฟทั้งแถบเป็นสีแดงและขึ้นคำว่า `\"STOP!!\"` เมื่อระยะห่าง `cm` <span class=\"hl-th\">น้อยกว่า 15 ซม.</span>:",
        "opts": [
          {
            "v": "< 15",
            "lbl": "< 15",
            "ok": true,
            "en": "Safe braking margin! Stops right before touching the garage wall!",
            "th": "ระยะเบรกปลอดภัยพอดีเลยค่ะ! เตือนให้หยุดก่อนกันชนแตะกำแพง"
          },
          {
            "v": "> 200",
            "lbl": "> 200",
            "ok": false,
            "en": "> 200 cm screams STOP across the room!",
            "th": "> 200 ซม. รถยังอยู่อีกฟากของห้องเลยค่ะ"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "Distance is never negative!",
            "th": "ระยะทางไม่ติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Variable Cadence",
        "qEn": "Scale pause time with distance `time.sleep_ms(cm * ...)` (`8` ms/cm → 400 ms far, 80 ms close!):",
        "qTh": "คูณระยะ `cm` ด้วย `8` มิลลิวินาที เพื่อให้ตอนไกลเว้นจังหวะห่าง และตอนใกล้ดังถี่รัว:",
        "opts": [
          {
            "v": "8",
            "lbl": "* 8",
            "ok": true,
            "en": "Authentic automotive feel! 50 cm = slow 400 ms ticks; 12 cm = rapid 96 ms urgency!",
            "th": "สมจริงเหมือนรถยนต์เป๊ะค่ะ! ที่ 50 ซม. ดังห่างทุก 0.4 วินาที พอเหลือ 12 ซม. ดังถี่รัวทุก 0.09 วินาที!"
          },
          {
            "v": "0",
            "lbl": "* 0",
            "ok": false,
            "en": "* 0 gives zero gap at every distance!",
            "th": "คูณ 0 จังหวะเสียงจะไม่เปลี่ยนตามระยะทางเลยค่ะ"
          },
          {
            "v": "5000",
            "lbl": "* 5000",
            "ok": false,
            "en": "50 * 5000 = 250 seconds (4 minutes between beeps)!",
            "th": "คูณ 5000 จะรอนานเป็นนาทีกว่าจะดังสักครั้งค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C, time_pulse_us",
        "en": "Imports Pin, PWM beeper, I2C OLED, and sonar timer.",
        "th": "ดึงคำสั่งขา Pin, เสียงเตือน PWM, จอ I2C และตัวจับเวลาโซนาร์"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 8-LED RGB bar, and delays.",
        "th": "นำเข้าชุดคำสั่งจอ แถบไฟ 8 ดวง และเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN)",
        "en": "Rear bumper sonar on GP2 and GP3.",
        "th": "เซนเซอร์โซนาร์กันชนหลังที่ขา GP2 และ GP3"
      },
      {
        "c": "buz = PWM(Pin(15)); strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "Warning buzzer on GP15 and 8-LED distance bar on GP28.",
        "th": "ลำโพงเตือนระยะ GP15 และแถบไฟ 8 ระดับ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Dashboard parking screen.",
        "th": "จอหน้าปัดบอกระยะถอยจอด"
      },
      {
        "c": "while True:",
        "en": "Continuous reverse-gear radar loop!",
        "th": "ลูปเรดาร์ถอยจอดต่อเนื่อง!"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Fires 40 kHz bumper ping.",
        "th": "ยิงคลื่นอัลตราโซนิกวัดระยะท้ายรถ"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 22000)",
        "en": "Measures echo pulse width.",
        "th": "จับเวลาเสียงสะท้อนกลับ"
      },
      {
        "c": "    cm = 60 if t < 0 else min(60, int((t * 0.0343) / 2))",
        "en": "Computes bumper clearance (0..60 cm).",
        "th": "คำนวณระยะห่างท้ายรถ 0..60 ซม."
      },
      {
        "c": "    lit = {{1}} - min(8, cm // 7)",
        "en": "Lights more pixels as the car backs closer!",
        "th": "คำนวณจำนวนดวงไฟให้เพิ่มขึ้นเมื่อรถถอยเข้ามาใกล้!",
        "cp": "cp1"
      },
      {
        "c": "    col = (95,0,0) if cm {{2}} else ((90,55,0) if cm < 32 else (0,80,20))",
        "en": "Red (<15 cm), Amber (15–31 cm), or Green (32+ cm)!",
        "th": "เลือกสีแดง (<15 ซม.) สีเหลือง (15–31 ซม.) หรือสีเขียวปลอดภัย!",
        "cp": "cp2"
      },
      {
        "c": "    strip.fill((0,0,0))",
        "en": "Clears bar frame.",
        "th": "ล้างแถบไฟรอบก่อน"
      },
      {
        "c": "    for i in range(lit): strip[i] = col",
        "en": "Fills active proximity bar!",
        "th": "เปิดแถบไฟตามระดับความใกล้"
      },
      {
        "c": "    strip.write(); oled.fill(0); oled.text(\"PARKING RADAR\", 12, 2)",
        "en": "Updates LEDs and screen header.",
        "th": "อัปเดตแถบไฟและหัวข้อหน้าปัด"
      },
      {
        "c": "    oled.text(str(cm) + (\"cm STOP!!\" if cm < 15 else \"cm BACKING\"), 14, 18); oled.show()",
        "en": "Shows cm + big STOP!! alert!",
        "th": "โชว์ระยะซม.พร้อมคำเตือน STOP!!"
      },
      {
        "c": "    if cm < 50:",
        "en": "Beeps whenever wall is within 50 cm!",
        "th": "เริ่มส่งเสียงเตือนเมื่อเข้าสู่ระยะ 50 ซม."
      },
      {
        "c": "        buz.freq(1350); buz.duty_u16(25000); time.sleep_ms(45)",
        "en": "Starts warning beep.",
        "th": "ส่งเสียงติ๊ดเตือนระยะ"
      },
      {
        "c": "        if cm >= 10: buz.duty_u16(0); time.sleep_ms(cm * {{3}})",
        "en": "Pauses proportionally (or stays SOLID tone below 10 cm)!",
        "th": "เว้นจังหวะตามระยะห่าง (และดังยาวค้างทันทีเมื่อชิดต่ำกว่า 10 ซม.!)",
        "cp": "cp3"
      },
      {
        "c": "    else: buz.duty_u16(0); time.sleep_ms(100)",
        "en": "Quiet when wide open (>50 cm).",
        "th": "เงียบสงบเมื่อพื้นที่ด้านหลังโล่งเกิน 50 ซม."
      }
    ],
    "states": {
      "aTop": "SAFE APPROACH (38 cm)",
      "aScreen": "38cm BACKING • • •",
      "aEn": "3 Green LEDs • Slow Ticks",
      "aTh": "ไฟเขียว 3 ดวง • เสียงติ๊ดห่าง",
      "bTop": "BUMPER LINE (9 cm!)",
      "bScreen": "9cm STOP!! ████████",
      "bEn": "8 Red LEDs • Solid Tone!",
      "bTh": "ไฟแดงเต็มแถบ • เสียงดังยาวหยุดรถ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Aim HC-SR04 straight horizontally so it doesn't bounce off the floor table surface early!",
        "th": "ตั้งหัวโซนาร์ให้ขนานกับพื้นโต๊ะ ไม่ก้มลงพื้น เพื่อให้วัดระยะตัวรถได้แม่นยำไม่ติดเงาสะท้อนพื้นโต๊ะค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Always power HC-SR04 `VCC` from `VBUS (5V)`!",
        "th": "เสียบสาย VCC ของโซนาร์เข้าช่อง `VBUS (5V)` เสมอนะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Auto Garage Door (<span class=\"hl-en\">SG90 Servo</span>) — Swing the garage gate closed 3 seconds after the car parks at `10..15 cm`!",
        "th": "พ่วง <span class=\"hl-th\">เซอร์โว SG90</span> ให้ปิดประตูโรงรถอัตโนมัติหลังจากจอดนิ่งในซองครบ 3 วินาที!"
      },
      {
        "color": "green",
        "en": "2. Rover Rear Bumper — Attach this module onto the back of your <span class=\"hl-en\">C-04 Joystick Rover</span>!",
        "th": "นำระบบนี้ไปติดท้ายหุ่นยนต์รถสำรวจ <span class=\"hl-th\">C-04</span> เวลาถอยหลังเข้าจอด!"
      },
      {
        "color": "amber",
        "en": "3. Dual-Unit Inch Toggle (<span class=\"hl-en\">Box #03</span>) — Toggle cm vs inches on the dashboard!",
        "th": "เพิ่มปุ่มสลับหน่วยเซนติเมตรกับนิ้วบนหน้าจอ!"
      }
    ]
  },
  {
    "id": "I-16",
    "level": "Intermediate",
    "coverPill": "Lucky Wheel Spinner",
    "titleEn": "Arcade Lucky Wheel of Fortune Spinner!",
    "titleTh": "วงล้อเสี่ยงทายหมุนไฟลุ้นรางวัลจำลองแรงเสียดทานฟิสิกส์!",
    "theme": "roulette-wheel",
    "oledPreview": "PRIZE #07: JACKPOT!",
    "callout": "SPIN!!",
    "introEn": "Slam the <span class=\"hl-en\">Arcade Dome (#18)</span> to launch a glowing marble racing around your <span class=\"hl-en\">12-LED Halo Ring (#17)</span>—watch and hear it <span class=\"hl-en\">slow down via friction physics</span> until it lands on a random prize!",
    "introTh": "ตบ <span class=\"hl-th\">ปุ่มตู้เกมอาเขต (#18)</span> เพื่อดีดลูกแก้วแสงไฟวิ่งหมุนติ้วรอบ <span class=\"hl-th\">วงแหวน 12 ดวง (#17)</span> พร้อมเสียงคลิกวงล้อที่ค่อย ๆ <span class=\"hl-th\">ชะลอความเร็วลงตามกฎแรงเสียดทาน</span> จนหยุดลุ้นรางวัลบนจอ OLED!",
    "buddyEn": "\"Why does a real carnival wheel feel so exciting? Exponential deceleration (`delay = int(delay * 1.12)`) makes the final 4 ticks suspenseful!\"",
    "buddyTh": "\"ทำไมวงล้อเสี่ยงทายของจริงถึงลุ้นสนุกตอนใกล้หยุด? เพราะการคูณหน่วงเวลาเพิ่มทีละ `1.12` เท่า (จำลองแรงเสียดทาน) ทำให้ 4 จังหวะสุดท้ายค่อย ๆ คลิกช้าลงอย่างตื่นเต้น!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Friction Deceleration Curve</span> — Multiplies step delay by `1.12` each tick (`18 ms → 360 ms`).",
        "th": "<span class=\"hl-th\">สมการความหน่วงแรงเสียดทาน</span> คูณเวลาพักเพิ่มทีละ 12% ให้ไฟหมุนช้าลงอย่างเป็นธรรมชาติ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Random Launch Momentum</span> — `randint(26, 40)` ticks ensures every spin lands unpredictably!",
        "th": "<span class=\"hl-th\">การสุ่มแรงดีดเริ่มต้น</span> สุ่มจำนวนก้าวหมุน 26–40 ช่อง ทำให้เดาผลลัพธ์ล่วงหน้าไม่ได้"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Ratchet Peg Clicks</span> — Piezo clicks on every LED step just like a TV game-show wheel!",
        "th": "<span class=\"hl-th\">เสียงสลักวงล้อกระทบหมุด</span> ส่งเสียงคลิกทุกช่องที่ไฟวิ่งผ่านเหมือนวงล้อเกมโชว์ทีวี!"
      }
    ],
    "parts": [
      "b01",
      "b18",
      "b17",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "Arcade Dome #18",
      "inSub": "ตบปุ่มหมุนวงล้อ!",
      "mcuLabel": "dt = int(dt * 1.12)",
      "mcuSub": "จำลองแรงเสียดทาน",
      "outLabel": "12-LED Wheel + OLED",
      "outSub": "ลุ้นช่องแจ็กพอต!",
      "formula": "steps = randint(26, 40)  •  pos = (pos + 1) % 12"
    },
    "conceptEn": "Place a circular paper prize card behind your 12-LED Ring labeling slots `0..11` with fun family rewards (`+10 pts`, `Pick Movie`, `JACKPOT!`)!",
    "conceptTh": "ตัดกระดาษวงกลมวางซ้อนใต้วงแหวนไฟ เขียนรางวัลสนุก ๆ ประจำหลอดทั้ง 12 ช่อง เช่น `เลือกเมนูมื้อเย็น`, `หมุนฟรีอีกตา`, `JACKPOT!` เอาไว้เล่นกับครอบครัวได้เลย!",
    "gogglesEn": "LED `#0` &amp; `#6` are Golden Jackpots (`(95, 70, 0)`) that play an extra victory fanfare when hit!",
    "gogglesTh": "ช่องหมายเลข `#0` และ `#6` ตั้งเป็นช่องแจ็กพอตสีทอง ถ้าวงล้อหยุดตรงสองช่องนี้จะมีเพลงฉลองชัยชนะพิเศษดังขึ้นด้วย!",
    "sim": {
      "labelEn": "Test Wheel Spin Momentum (20 – 45 Ticks):",
      "labelTh": "ลองเลื่อนดูแรงส่งการหมุนวงล้อเสี่ยงทาย (20 – 45 ช่อง):",
      "min": 20,
      "max": 45,
      "init": 36,
      "unit": "Ticks",
      "cut": 36,
      "op": "==",
      "btnA": "🌟 Lucky Jackpot Spin (36)",
      "valA": 36,
      "btnB": "🎡 Standard Spin (29)",
      "valB": 29,
      "alertTxt": "LANDED ON SLOT #0 JACKPOT!! Gold Halo + Fanfare!",
      "safeTxt": "Wheel Spinning & Slowing Down... Tick... Tick... Stop!"
    },
    "hookupModules": [
      {
        "name": "SPIN BTN #18",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      },
      {
        "name": "WHEEL RING #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#fde047"
      },
      {
        "name": "OLED + BUZ",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● ARCADE SPIN BUTTON (#18): Switch Pin 1 → <span class=\"pin-hl\">GP14</span> | Switch Pin 2 → Blue GND Rail"
      },
      {
        "cls": "wire-purple",
        "txt": "● 12-LED WHEEL (#17) &amp; BUZZER (#05): Ring DI → <span class=\"pin-hl\">GP28</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● PRIZE OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Circle Modulo",
        "qEn": "Wrap wheel pointer `pos` smoothly around all `12` Halo LEDs using `(pos + 1) % ...`:",
        "qTh": "หมุนตำแหน่งลูกไฟวนครบรอบวงแหวน `12` ดวงด้วยตัวหารเอาเศษเลขใด?",
        "opts": [
          {
            "v": "12",
            "lbl": "% 12",
            "ok": true,
            "en": "Round and round! % 12 wraps LED 11 cleanly back to LED 0!",
            "th": "ถูกต้องค่ะ! % 12 ทำให้ไฟวิ่งวนรอบวงกลมทั้ง 12 ดวงอย่างต่อเนื่อง"
          },
          {
            "v": "2",
            "lbl": "% 2",
            "ok": false,
            "en": "% 2 only blinks LEDs 0 and 1!",
            "th": "% 2 จะกะพริบแค่ 2 ดวงแรกค่ะ"
          },
          {
            "v": "0",
            "lbl": "% 0",
            "ok": false,
            "en": "ZeroDivisionError!",
            "th": "หารเอาเศษด้วย 0 ไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Friction Slowdown",
        "qEn": "To make the wheel <span class=\"hl-en\">slow down</span> over the final 12 ticks, multiply `dt` by `1.18` (`> 1.0`)!",
        "qTh": "เพื่อให้วงล้อค่อย ๆ <span class=\"hl-th\">หมุนช้าลง</span> ในช่วง 12 ก้าวสุดท้าย ต้องขยายเวลาหน่วง `dt` ด้วยตัวคูณใด?",
        "opts": [
          {
            "v": "1.18",
            "lbl": "* 1.18",
            "ok": true,
            "en": "Realistic physics! Growing dt by 18% each tick creates thrilling final-tick suspense!",
            "th": "ฟิสิกส์สมจริงสุด ๆ ค่ะ! เวลาพักเพิ่มขึ้นทีละ 18% ทำให้วงล้อค่อย ๆ ชะลอจนหยุดนิ่ง"
          },
          {
            "v": "0.1",
            "lbl": "* 0.1",
            "ok": false,
            "en": "* 0.1 shrinks dt so the wheel accelerates faster instead of stopping!",
            "th": "คูณ 0.1 เวลาพักจะสั้นลง วงล้อจะยิ่งพุ่งเร็วขึ้นไม่ยอมหยุดค่ะ"
          },
          {
            "v": "0",
            "lbl": "* 0",
            "ok": false,
            "en": "* 0 removes all delay!",
            "th": "คูณ 0 ไฟจะวิ่งรวดเดียวจบมองไม่ทันค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Jackpot Slots",
        "qEn": "Award `\"JACKPOT!!\"` whenever the wheel stops on opposite golden slots `pos in (0, ...)`:",
        "qTh": "ให้ชนะรางวัลใหญ่ `\"JACKPOT!!\"` เมื่อไฟหยุดตรงช่องบนสุด `0` หรือช่องล่างสุดตรงข้ามคือหลอดหมายเลขใด?",
        "opts": [
          {
            "v": "6",
            "lbl": "6",
            "ok": true,
            "en": "Exact symmetry! On a 12-LED clock face, 0 is 12-o'clock and 6 is 6-o'clock!",
            "th": "สมมาตรเป๊ะค่ะ! บนหน้าปัด 12 ดวง ช่อง 0 อยู่ด้านบนสุด และช่อง 6 อยู่ด้านล่างตรงข้ามพอดี"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "pos is only 0..11!",
            "th": "หมายเลขหลอดมีแค่ 0 ถึง 11 ค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "pos is never negative!",
            "th": "ตำแหน่งหลอดไม่ติดลบค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM ratchet sound, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงคลิกวงล้อ PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, random, time",
        "en": "Imports OLED, 12-LED Ring, randomizer, and timer.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ ตัวสุ่มแรงหมุน และเวลา"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Arcade spin button on GP14 and peg clicker on GP15.",
        "th": "ปุ่มตบหมุนวงล้อที่ GP14 และลำโพงเสียงสลักที่ GP15"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-slot Wheel of Fortune on GP28.",
        "th": "วงล้อไฟเสี่ยงทาย 12 ช่องที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Prize announcement OLED.",
        "th": "หน้าจอประกาศผลรางวัล"
      },
      {
        "c": "pos = 0; oled.text(\"PRESS TO SPIN!\", 8, 12); oled.show()",
        "en": "Ready prompt on startup.",
        "th": "แสดงข้อความชวนกดปุ่มหมุนวงล้อ"
      },
      {
        "c": "while True:",
        "en": "Waits for player to slam the Arcade Dome!",
        "th": "รอนักเสี่ยงโชคตบปุ่มอาเขต!"
      },
      {
        "c": "    if btn.value() == 0:",
        "en": "SPIN LAUNCHED!",
        "th": "เริ่มหมุนวงล้อเสี่ยงทาย!"
      },
      {
        "c": "        steps = random.randint(28, 44); dt = 22",
        "en": "Picks random initial spin momentum (28..44 pegs)!",
        "th": "สุ่มแรงเหวี่ยงเริ่มต้นให้หมุนไป 28 ถึง 44 ช่อง!"
      },
      {
        "c": "        for rem in range(steps, 0, -1):",
        "en": "Counts down remaining pegs until wheel stops.",
        "th": "นับจำนวนช่องที่เหลือก่อนวงล้อจะหมดแรงหยุดนิ่ง"
      },
      {
        "c": "            pos = (pos + 1) % {{1}}",
        "en": "Advances marble around the 12-LED circle!",
        "th": "ขยับดวงไฟไปช่องถัดไปรอบวงแหวน 12 ดวง!",
        "cp": "cp1"
      },
      {
        "c": "            np.fill((0, 8, 18)); np[0]=(35,25,0); np[6]=(35,25,0)",
        "en": "Marks Jackpot slots #0 & #6 dimly in gold.",
        "th": "แต้มสีทองจาง ๆ บอกตำแหน่งช่องแจ็กพอต 0 และ 6"
      },
      {
        "c": "            np[pos] = (95, 20, 50); np.write()",
        "en": "Lights bright magenta-rose spinning marble!",
        "th": "จุดไฟลูกแก้วสีชมพูสดที่กำลังวิ่งหมุน!"
      },
      {
        "c": "            buz.freq(1100); buz.duty_u16(20000); time.sleep_ms(8); buz.duty_u16(0)",
        "en": "Crisp 8 ms mechanical peg click!",
        "th": "เสียงคลิกสลักวงล้อสั้นคม 8 ms"
      },
      {
        "c": "            if rem <= 12: dt = int(dt * {{2}})",
        "en": "Applies friction slowdown over the final 12 pegs!",
        "th": "จำลองแรงเสียดทานชะลอความเร็วในช่วง 12 ช่องสุดท้าย!",
        "cp": "cp2"
      },
      {
        "c": "            time.sleep_ms(dt)",
        "en": "Waits current dynamic tick delay.",
        "th": "หน่วงเวลาตามความเร็วปัจจุบัน"
      },
      {
        "c": "        win = pos in (0, {{3}})",
        "en": "Checks if marble landed on Jackpot #0 or #6!",
        "th": "ตรวจว่าลูกแก้วหยุดตรงช่องแจ็กพอต 0 หรือ 6 หรือไม่!",
        "cp": "cp3"
      },
      {
        "c": "        oled.fill(0); oled.text(\"SLOT #\" + str(pos), 34, 2)",
        "en": "Shows final winning slot number.",
        "th": "แสดงหมายเลขช่องที่หยุด"
      },
      {
        "c": "        oled.text(\"JACKPOT!!\" if win else \"PRIZE WON!\", 24, 18); oled.show()",
        "en": "Displays JACKPOT!! or PRIZE WON!!",
        "th": "ประกาศรางวัลบนหน้าจอ!"
      },
      {
        "c": "        if win:",
        "en": "Plays 3-note golden fanfare on Jackpot!",
        "th": "ถ้าได้แจ็กพอต ให้บรรเลงเพลงฉลอง 3 โน้ต!"
      },
      {
        "c": "            for f in (523,659,1047): buz.freq(f); buz.duty_u16(25000); time.sleep_ms(130)",
        "en": "Cheerful C5-E5-C6 arpeggio!",
        "th": "เสียงดนตรีฉลองแจ็กพอตแตก!"
      },
      {
        "c": "            buz.duty_u16(0)",
        "en": "Silences buzzer after fanfare.",
        "th": "หยุดเสียงหลังจบเพลง"
      },
      {
        "c": "    time.sleep_ms(25)",
        "en": "Idle poll.",
        "th": "รอกดหมุนรอบต่อไป"
      }
    ],
    "states": {
      "aTop": "SPINNING & SLOWING",
      "aScreen": "TICK.. TICK.. SLOT #5",
      "aEn": "dt *= 1.18 Friction!",
      "aTh": "หมุนช้าลงทีละช่องสุดระทึก!",
      "bTop": "LANDED ON SLOT #0 / #6!",
      "bScreen": "SLOT #0 | JACKPOT!! ♫",
      "bEn": "Golden Fanfare!",
      "bTh": "แจ็กพอตแตก • เพลงฉลองชัย!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Hold-to-Charge Power! Measure how long the player holds the button down to vary initial `steps`!",
        "th": "ลองต่อยอดให้ยิ่งกดปุ่มค้างนานก่อนปล่อย แรงเหวี่ยงเริ่มต้นของวงล้อยิ่งหมุนไปไกลขึ้น!"
      },
      {
        "color": "rose",
        "en": "2. Power Ring `5V` from `VBUS` so all 12 colours sparkle vividly.",
        "th": "ต่อไฟเลี้ยงวงแหวนเข้าช่อง `VBUS` เพื่อให้สีไฟสดใสชัดเจนทั้งวงค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Custom Family Prize Names — Store 12 strings in a list `PRIZES = [\"10 PTS\", \"DESSERT\", ...]` and show the exact prize text on OLED!",
        "th": "สร้างลิสต์เก็บชื่อรางวัลทั้ง 12 ช่องภาษาอังกฤษให้แสดงชื่อรางวัลขึ้นมาบนจอ OLED ทันทีที่หยุด!"
      },
      {
        "color": "green",
        "en": "2. Physical Spinning Pointer (<span class=\"hl-en\">SG90 Servo</span>) — Spin a cardboard arrow wheel in the middle simultaneously!",
        "th": "พ่วง <span class=\"hl-th\">เซอร์โว SG90</span> หมุนเข็มชี้กระดาษแข็งตรงกลางไปพร้อมกับไฟวงแหวน!"
      },
      {
        "color": "amber",
        "en": "3. Shake-to-Spin (<span class=\"hl-en\">Box #09 Tilt</span>) — Shake the game box to launch the wheel!",
        "th": "ใช้เซนเซอร์ <span class=\"hl-th\">Tilt Box #09</span> เขย่ากล่องเพื่อสั่งหมุนวงล้อแทนการกดปุ่ม!"
      }
    ]
  },
  {
    "id": "I-17",
    "level": "Intermediate",
    "coverPill": "Servo Sun-Lux Gauge",
    "titleEn": "Servo Analog Sun-Tracker & Lux Dial Gauge!",
    "titleTh": "หน้าปัดเข็มชี้วัดความสว่างแสงอาทิตย์ขับเคลื่อนด้วยเซอร์โว!",
    "theme": "sun-gauge",
    "oledPreview": "SUNLIGHT: 82% BRIGHT",
    "callout": "82% LUX!",
    "introEn": "Turn your <span class=\"hl-en\">LDR Light Sensor (#06)</span>, <span class=\"hl-en\">SG90 Servo</span>, and <span class=\"hl-en\">OLED (#11)</span> into a retro-futuristic <span class=\"hl-en\">Mechanical Analog Dial Meter</span> that swings a physical needle between SHADE and SUN!",
    "introTh": "ผสาน <span class=\"hl-th\">เซนเซอร์วัดแสง LDR (#06)</span> เข้ากับ <span class=\"hl-th\">เซอร์โว SG90</span> และจอ <span class=\"hl-th\">OLED (#11)</span> สร้างเครื่องวัดแสงสไตล์หน้าปัดเข็มอนาล็อกสุดคลาสสิก ที่ขยับเข็มกระดาษชี้บอกระดับ `SHADE` ถึง `BRIGHT SUN` จริง!",
    "buddyEn": "\"With a 360° continuous servo, tracking changes (`delta = zone - prev_zone`) lets us pulse the needle left or right across a 3-zone cardboard dial (`DARK / ROOM / SUN`)!\"",
    "buddyTh": "\"เคล็ดลับการคุมเซอร์โว 360° ให้เป็นเข็มชี้ 3 โซน (`มืด / แสงห้อง / แดดจ้า`) คือการสั่งหมุนสั้น ๆ เฉพาะจังหวะที่ระดับแสงเปลี่ยนโซน (`zone != prev`) เข็มก็จะดีดชี้โซนใหม่แล้วเบรกนิ่งเป๊ะ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Optical ADC Normalization</span> — Scales `0..65535` photocell voltage into `0–100%` Lux index.",
        "th": "<span class=\"hl-th\">การแปลงสเกลความสว่างเป็นเปอร์เซ็นต์</span> แปลงแรงดันวงจรแบ่งแสงเป็นค่า `0–100%` อ่านเข้าใจทันที"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Incremental Step Positioning</span> — Moves `delta` zones × `110 ms` and brakes at `1500000 ns`.",
        "th": "<span class=\"hl-th\">การขยับเข็มตามส่วนต่างโซน</span> หมุนเดินหน้าหรือถอยหลังตามจำนวนช่องโซนที่เปลี่ยนไป"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Peak Sunlight Memory</span> — Records today's highest `MAX %` reading on OLED!",
        "th": "<span class=\"hl-th\">หน่วยความจำบันทึกค่าแสงสูงสุด</span> เก็บสถิติความสว่างสูงสุดของวันไว้บนหน้าจอ!"
      }
    ],
    "parts": [
      "b01",
      "b06",
      "b02",
      "servo",
      "b11",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "LDR #06 + 10kΩ",
      "inSub": "วัดความเข้มแสง 0-100%",
      "mcuLabel": "delta = z - prev",
      "mcuSub": "คำนวณก้าวขยับเข็ม",
      "outLabel": "SG90 Needle + OLED",
      "outSub": "เข็มชี้หน้าปัด + สถิติ!",
      "formula": "zone = 0 (<30%)  •  1 (30..70%)  •  2 (>70% BRIGHT)"
    },
    "conceptEn": "Draw a semicircle dial card (`SHADE` on left, `ROOM` top, `SUN!` right) behind your SG90 horn, then shine a phone flashlight on the LDR to watch the needle kick right!",
    "conceptTh": "วาดหน้าปัดครึ่งวงกลมบนกระดาษแข็ง (`SHADE` ซ้าย, `ROOM` กลาง, `SUN!` ขวา) ติดไว้หลังแกนเซอร์โว แล้วลองส่องไฟฉายมือถือใส่หัว LDR เข็มจะดีดชี้ไปที่ `SUN!` ทันที!",
    "gogglesEn": "Tape two tiny folded paper end-stops at the left &amp; right edges of your semicircle card so the 360° pointer never overshoots!",
    "gogglesTh": "พับกระดาษเป็นหมุดกั้นขอบซ้ายสุดและขวาสุดของหน้าปัดเหมือนเข็มไมล์รถยนต์ จะช่วยให้เข็มเซอร์โว 360° อยู่ตรงสเกลเสมอ!",
    "sim": {
      "labelEn": "Shine Flashlight on LDR Sensor (0 – 100% Lux):",
      "labelTh": "ลองส่องไฟหรือเอามือบังเซนเซอร์แสง LDR (0 – 100%):",
      "min": 0,
      "max": 100,
      "init": 82,
      "unit": "%",
      "cut": 70,
      "op": ">=",
      "btnA": "☀️ Flashlight Beam (88%)",
      "valA": 88,
      "btnB": "🌑 Hand Shadow (14%)",
      "valB": 14,
      "alertTxt": "ZONE 2 BRIGHT SUN (>= 70%)! Servo Needle Swings Right!",
      "safeTxt": "Shade / Room Zone (< 70%) • Needle Rests Left/Center"
    },
    "hookupModules": [
      {
        "name": "LDR #06 + 10kΩ",
        "pin": "NODE → GP27",
        "picoPin": "GP27",
        "color": "#f59e0b"
      },
      {
        "name": "SG90 NEEDLE",
        "pin": "SIG → GP16",
        "picoPin": "GP16",
        "color": "#ea580c"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; Servo Red | (–) → GND"
      },
      {
        "cls": "wire-amber",
        "txt": "● LDR DIVIDER (#06 + #02): LDR (`3V3` ↔ <span class=\"pin-hl\">GP27</span>) | `10kΩ` (<span class=\"pin-hl\">GP27</span> ↔ GND)"
      },
      {
        "cls": "wire-orange",
        "txt": "● NEEDLE SERVO &amp; OLED (#11): Servo Orange → <span class=\"pin-hl\">GP16</span> | OLED SDA/SCL → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Percentage Math",
        "qEn": "Convert `ldr.read_u16()` (`0..65535`) into `0..100%` using `(ldr.read_u16() * ...) // 65536`:",
        "qTh": "แปลงค่าแสง `0..65535` ให้เป็นสเกล `0..100%` ต้องคูณด้วยเลขใดก่อนหาร 65536?",
        "opts": [
          {
            "v": "101",
            "lbl": "101",
            "ok": true,
            "en": "Smart scaling! * 101 // 65536 reaches full 100% at maximum light!",
            "th": "คำนวณเป๊ะค่ะ! คูณ 101 หารตัดเศษ 65536 จะแสดงผลได้ครบตั้งแต่ 0% ถึง 100%"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "* 1 // 65536 is always 0%!",
            "th": "คูณ 1 จะได้ 0% ตลอดเวลาค่ะ"
          },
          {
            "v": "9999",
            "lbl": "9999",
            "ok": false,
            "en": "* 9999 goes up to 9998%, not 100%!",
            "th": "ค่าจะทะลุเกิน 100% ไปไกลเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Peak Max Record",
        "qEn": "Which built-in Python function keeps whichever number is higher: `peak = ...(peak, pct)`?",
        "qTh": "ฟังก์ชันใดใน Python ใช้เปรียบเทียบเก็บค่าความสว่างสูงสุด (`peak` กับ `pct`) ไว้เป็นสถิติ?",
        "opts": [
          {
            "v": "max",
            "lbl": "max",
            "ok": true,
            "en": "Yes! max(peak, pct) updates peak whenever brighter light hits the sensor!",
            "th": "ถูกต้องค่ะ! max() จะอัปเดตสถิติใหม่ทันทีที่มีแสงสว่างกว่าเดิมตกกระทบ"
          },
          {
            "v": "min",
            "lbl": "min",
            "ok": false,
            "en": "min() keeps the darkest value, not peak brightness!",
            "th": "min() จะเก็บค่ามืดที่สุดแทนค่าสว่างสูงสุดค่ะ"
          },
          {
            "v": "len",
            "lbl": "len",
            "ok": false,
            "en": "len() doesn't compare two integers!",
            "th": "len() ใช้เปรียบเทียบตัวเลขไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Neutral Stop",
        "qEn": "After pulsing the gauge needle to its new zone, brake the 360° servo with `srv.duty_ns(...)`:",
        "qTh": "หลังจากขยับเข็มชี้ไปโซนใหม่แล้ว ต้องส่งพัลส์กี่นาโนวินาทีเพื่อเบรกเข็มให้นิ่ง?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Steady needle! 1,500,000 ns locks the 360° servo motionless.",
            "th": "แม่นยำค่ะ! 1500000 ns สั่งเบรกเข็มให้อยู่ตรงช่องสเกลนิ่งสนิท"
          },
          {
            "v": "1900000",
            "lbl": "1900000",
            "ok": false,
            "en": "1900000 ns spins continuously!",
            "th": "1900000 ns เข็มจะหมุนครบรอบไม่ยอมหยุดค่ะ"
          },
          {
            "v": "20",
            "lbl": "20",
            "ok": false,
            "en": "Way outside the 1–2 ms servo range!",
            "th": "นอกช่วงสัญญาณเซอร์โวค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, ADC, I2C",
        "en": "Imports Pin, PWM needle servo, ADC LDR, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โวเข็มชี้, ADC วัดแสง และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED screen and timing.",
        "th": "นำเข้าชุดคำสั่งจอ OLED และเวลา"
      },
      {
        "c": "ldr = ADC(27); srv = PWM(Pin(16)); srv.freq(50)",
        "en": "LDR voltage divider on GP27 and gauge servo on GP16.",
        "th": "เซนเซอร์แสงที่ GP27 และเซอร์โวเข็มหน้าปัดที่ GP16"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 Lux dashboard.",
        "th": "หน้าจอดิจิทัลคู่หน้าปัดเข็ม"
      },
      {
        "c": "NAMES = [\"SHADE\", \"ROOM\", \"SUN!\"]; prev = 1; peak = 0",
        "en": "3 dial zones starting at center ROOM (zone 1).",
        "th": "แบ่งหน้าปัดเป็น 3 โซน เริ่มต้นเข็มไว้ตรงกลาง (ROOM)"
      },
      {
        "c": "while True:",
        "en": "Live light-gauge tracking loop!",
        "th": "ลูปวัดความเข้มแสงและขยับเข็มชี้สด!"
      },
      {
        "c": "    pct = (ldr.read_u16() * {{1}}) // 65536",
        "en": "Scales photocell reading to 0..100%.",
        "th": "แปลงแรงดันแสงเป็นค่า 0 ถึง 100%",
        "cp": "cp1"
      },
      {
        "c": "    peak = {{2}}(peak, pct)",
        "en": "Updates all-time brightest sun record!",
        "th": "บันทึกสถิติความสว่างสูงสุดที่วัดได้!",
        "cp": "cp2"
      },
      {
        "c": "    z = 0 if pct < 30 else (2 if pct >= 70 else 1)",
        "en": "Classifies light into Zone 0, Zone 1, or Zone 2.",
        "th": "จัดกลุ่มระดับแสงเข้าสู่โซน 0, 1 หรือ 2"
      },
      {
        "c": "    if z != prev:",
        "en": "Zone changed! Nudge physical needle!",
        "th": "เมื่อแสงเปลี่ยนโซน สั่งขยับเข็มบนหน้าปัดทันที!"
      },
      {
        "c": "        us = 1780 if z > prev else 1220",
        "en": "Picks clockwise or counter-clockwise needle kick.",
        "th": "เลือกทิศปัดเข็มไปทางขวาหรือย้อนกลับทางซ้าย"
      },
      {
        "c": "        srv.duty_ns(us * 1000); time.sleep_ms(abs(z - prev) * 110); srv.duty_ns({{3}})",
        "en": "Moves proportional steps and locks neutral brake!",
        "th": "ขยับเข็มตามระยะห่างโซนแล้วส่งสัญญาณเบรกหยุดนิ่ง!",
        "cp": "cp3"
      },
      {
        "c": "        prev = z",
        "en": "Remembers current needle zone.",
        "th": "จำตำแหน่งโซนปัจจุบันของเข็ม"
      },
      {
        "c": "    oled.fill(0); oled.text(\"LUX:\" + str(pct) + \"% MAX:\" + str(peak) + \"%\", 0, 2)",
        "en": "Shows live % alongside today's MAX %!",
        "th": "โชว์เปอร์เซ็นต์แสงสดคู่กับค่าสูงสุด MAX!"
      },
      {
        "c": "    oled.text(\"DIAL: \" + NAMES[z], 16, 18); oled.show(); time.sleep_ms(200)",
        "en": "Shows active dial zone name!",
        "th": "แสดงชื่อโซนที่เข็มกำลังชี้อยู่!"
      }
    ],
    "states": {
      "aTop": "HAND SHADOW (< 30%)",
      "aScreen": "LUX:14% | DIAL: SHADE",
      "aEn": "Needle Points Left",
      "aTh": "เอามือบังแสง • เข็มชี้โซนร่มเงา",
      "bTop": "FLASHLIGHT / SUN (>= 70%)",
      "bScreen": "LUX:89% | DIAL: SUN!",
      "bEn": "Needle Swings Right!",
      "bTh": "ส่องไฟจ้า • เข็มดีดชี้โซน SUN!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Point your cardboard arrow straight UP (`ROOM`) before pressing Run so Zone 1 starts centered!",
        "th": "จัดเข็มกระดาษให้ชี้ตั้งตรงกลาง (`ROOM`) ก่อนกดรันโค้ด เพื่อให้จุดเริ่มต้นตรงสเกลพอดีค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Needle swings left when light increases? Swap `1780` and `1220`!",
        "th": "ถ้าส่องไฟแล้วเข็มตีกลับซ้าย ให้สลับเลข `1780` กับ `1220` ได้เลยค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Plant Window Scout (<span class=\"hl-en\">Box #16 Battery</span>) — Carry your gauge to 4 windows to find which spot gets the highest `MAX %` sun for houseplants!",
        "th": "ต่อรางถ่านพกเดินวัดริมหน้าต่างแต่ละบานในบ้าน เพื่อหาจุดที่แดดดีที่สุดสำหรับวางกระถางต้นไม้!"
      },
      {
        "color": "green",
        "en": "2. Solar Colour Halo (<span class=\"hl-en\">Box #17</span>) — Glow Indigo in Shade, Mint in Room, and Golden Yellow in Sun!",
        "th": "พ่วงวงแหวนไฟ <span class=\"hl-th\">Box #17</span> เปลี่ยนสีตามความแรงของแสงอาทิตย์!"
      },
      {
        "color": "amber",
        "en": "3. UV / Sunburn Study Alert (<span class=\"hl-en\">Box #05</span>) — Chirp a reminder if bright direct sun stays above `90%`!",
        "th": "ตั้งเสียงเตือนเมื่อแดดจัดเกิน `90%`!"
      }
    ]
  },
  {
    "id": "I-18",
    "level": "Intermediate",
    "coverPill": "Thermal Trend Graph",
    "titleEn": "Waterproof Min/Max Thermal Trend Grapher!",
    "titleTh": "เครื่องพล็อตกราฟแนวโน้มอุณหภูมิสูงสุด-ต่ำสุดแบบกันน้ำ!",
    "theme": "thermal-logger",
    "oledPreview": "28.4C LO:24.1 HI:31.2",
    "callout": "LIVE PLOT!",
    "introEn": "Turn your <span class=\"hl-en\">DS18B20 Waterproof Probe (#08)</span> and <span class=\"hl-en\">OLED (#11)</span> into a scientific <span class=\"hl-en\">Data-Logging Chart Recorder</span> that plots a live 128-pixel cooling/heating curve plus `MIN` &amp; `MAX` records!",
    "introTh": "ยกระดับหัววัดกันน้ำ <span class=\"hl-th\">DS18B20 (#08)</span> และหน้าจอ <span class=\"hl-th\">OLED (#11)</span> เป็นเครื่องบันทึกข้อมูลวิทยาศาสตร์ พล็อต <span class=\"hl-th\">เส้นกราฟการเปลี่ยนแปลงอุณหภูมิต่อเนื่อง</span> พร้อมบันทึกค่าต่ำสุด (`LO`) และสูงสุด (`HI`) แตะปุ่มรีเซ็ตสถิติได้ทันที!",
    "buddyEn": "\"In chemistry and physics labs, watching the SLOPE of a temperature curve tells you how fast ice melts or hot water loses heat (Newton's Law of Cooling)!\"",
    "buddyTh": "\"ในห้องแล็บวิทยาศาสตร์ การดูความชันของเส้นกราฟอุณหภูมิช่วยให้เรามองเห็นอัตราการละลายของน้ำแข็งและการคายความร้อนของน้ำอุ่นตามกฎของนิวตันได้อย่างชัดเจน!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">64-Point Scrolling Time-Series</span> — Plots temperature history across the OLED bottom half.",
        "th": "<span class=\"hl-th\">กราฟอนุกรมเวลาเลื่อนต่อเนื่อง</span> วาดประวัติอุณหภูมิย้อนหลัง 64 จุดเห็นแนวโน้มขึ้น-ลงชัดเจน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Auto-Ranging Graph Scale</span> — Dynamically scales curve height between `lo` and `hi`!",
        "th": "<span class=\"hl-th\">ระบบปรับสเกลกราฟอัตโนมัติ</span> ขยายความสูงกราฟให้เต็มกรอบตามช่วงต่ำสุด-สูงสุดจริง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Min/Max Telemetry Reset</span> — Button (#03) clears records for your next experiment!",
        "th": "<span class=\"hl-th\">ปุ่มรีเซ็ตสถิติการทดลอง</span> กดเริ่มเก็บค่าต่ำสุด-สูงสุดชุดใหม่เมื่อเปลี่ยนแก้วทดลอง!"
      }
    ],
    "parts": [
      "b01",
      "b08",
      "b02",
      "b11",
      "b03"
    ],
    "concept": {
      "inLabel": "DS18B20 #08+4.7k",
      "inSub": "วัดน้ำ/อากาศ °C",
      "mcuLabel": "Auto-Scale Plot",
      "mcuSub": "เก็บ LO / HI + 64 จุด",
      "outLabel": "128×32 Chart OLED",
      "outSub": "เส้นกราฟความร้อนสด!",
      "formula": "y = 31 - int((t - lo) * 18 / max(1.0, hi - lo))"
    },
    "conceptEn": "Dip the steel probe from room air into cold water and back into your warm palm—watch the live curve dive down and climb back up like a mountain range!",
    "conceptTh": "ลองจุ่มปลายหัววัดสเตนเลสลงในแก้วน้ำเย็นแล้วนำมากำให้อุ่นในมือ เส้นกราฟบนหน้าจอจะดิ่งลงเป็นหุบเขาแล้วไต่ระดับพุ่งขึ้นสด ๆ เหมือนกราฟห้องแล็บจริง!",
    "gogglesEn": "Keep the <span class=\"hl-en\">4.7kΩ pull-up resistor (#02)</span> connected between `GP22` and `3V3`!",
    "gogglesTh": "ตรวจสอบว่าเสียบตัวต้านทาน <span class=\"hl-th\">4.7kΩ (#02)</span> คร่อมระหว่างขา `GP22` กับไฟ `3V3` เรียบร้อยนะคะ!",
    "sim": {
      "labelEn": "Simulate Experiment Temperature Curve (0°C – 50°C):",
      "labelTh": "ลองเลื่อนจำลองอุณหภูมิการทดลองวิทย์เพื่อดูการอัปเดตค่า HI/LO:",
      "min": 0,
      "max": 50,
      "init": 33,
      "unit": "°C",
      "cut": 30,
      "op": ">=",
      "btnA": "🔥 Heating Slope (42°C)",
      "valA": 42,
      "btnB": "🧊 Ice Bath Drop (5°C)",
      "valB": 5,
      "alertTxt": "RISING THERMAL CURVE (>= 30°C)! New HI Peak Logged!",
      "safeTxt": "COOLING CURVE (< 30°C) • Plotting Downward Slope"
    },
    "hookupModules": [
      {
        "name": "DS18B20 #8+4.7k",
        "pin": "DATA → GP22",
        "picoPin": "GP22",
        "color": "#f59e0b"
      },
      {
        "name": "RESET BTN #03",
        "pin": "BTN → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● DS18B20 PROBE (#08 + #02): Red → <span class=\"pin-hl\">3V3</span> | Black → GND | Data → <span class=\"pin-hl\">GP22</span> (+ <span class=\"hl-en\">4.7kΩ</span> to 3V3)"
      },
      {
        "cls": "wire-red",
        "txt": "● RESET STATS BUTTON (#03): Leg 1 → <span class=\"pin-hl\">GP14</span> | Leg 2 → Blue GND Rail"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED CHART (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Track Minimum",
        "qEn": "Which Python function updates `lo` whenever `t` drops colder than before (`lo = ...(lo, t)`)?",
        "qTh": "ฟังก์ชันใดใน Python ใช้เปรียบเทียบเก็บค่าอุณหภูมิ <span class=\"hl-th\">ต่ำสุด</span> (`lo` กับ `t`)?",
        "opts": [
          {
            "v": "min",
            "lbl": "min",
            "ok": true,
            "en": "Yes! min(lo, t) captures the coldest dip of your experiment!",
            "th": "ถูกต้องค่ะ! min() จะจำค่าอุณหภูมิที่เย็นที่สุดของการทดลองไว้"
          },
          {
            "v": "max",
            "lbl": "max",
            "ok": false,
            "en": "max() is used right next to it for 'hi'!",
            "th": "max() ใช้เก็บค่าสูงสุด hi ค่ะ"
          },
          {
            "v": "sum",
            "lbl": "sum",
            "ok": false,
            "en": "sum() adds lists, not two floats!",
            "th": "sum() ใช้หาค่าต่ำสุดไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Scroll 64 Points",
        "qEn": "Drop oldest point `hist[0]` and append `t` using `hist[...:] + [t]`:",
        "qTh": "เลื่อนกราฟไปทางซ้าย 1 จุดโดยตัดข้อมูลตัวแรกสุดทิ้งด้วย `hist[...:] + [t]` ต้องใส่เลขใด?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Smooth scrolling chart! Keeps exact 64-sample window.",
            "th": "แม่นเป๊ะค่ะ! ตัดจุดเก่าสุดช่อง 0 ออกแล้วเติมค่าใหม่ต่อท้ายกราฟ"
          },
          {
            "v": "64",
            "lbl": "64",
            "ok": false,
            "en": "hist[64:] wipes out the whole graph history!",
            "th": "ถ้าใส่ 64 เส้นกราฟเก่าจะถูกลบหายหมดเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "hist[0:] keeps all old items so the list grows past screen width!",
            "th": "ใส่ 0 ลิสต์จะยาวเกินความกว้างหน้าจอค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Safe Span Floor",
        "qEn": "Prevent divide-by-zero when `hi == lo` on startup using `span = max(..., hi - lo)`:",
        "qTh": "ป้องกันการหารด้วย 0 ตอนเริ่มต้นที่ค่าสูงสุดยังเท่ากับค่าต่ำสุด (`hi - lo == 0`) ด้วยค่าขั้นต่ำใด?",
        "opts": [
          {
            "v": "1.0",
            "lbl": "1.0",
            "ok": true,
            "en": "Rock-solid numerical safety! Guarantees span >= 1.0°C so division never crashes!",
            "th": "ปลอดภัยทางคณิตศาสตร์ 100% ค่ะ! รับประกันว่าตัวหารมีค่าอย่างน้อย 1.0 เสมอ"
          },
          {
            "v": "0.0",
            "lbl": "0.0",
            "ok": false,
            "en": "max(0.0, 0.0) is still 0.0 → ZeroDivisionError!",
            "th": "ถ้าใส่ 0.0 ตอนค่าเท่ากันจะยังเกิด Error หารศูนย์อยู่ค่ะ"
          },
          {
            "v": "-5.0",
            "lbl": "-5.0",
            "ok": false,
            "en": "max(-5.0, 0.0) is still 0.0!",
            "th": "ค่า -5.0 ก็ยังปล่อยให้เป็น 0.0 ได้ค่ะ ต้องใช้ 1.0"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, I2C",
        "en": "Imports Pin and I2C OLED controller.",
        "th": "ดึงคำสั่งขา Pin และบัสจอ I2C"
      },
      {
        "c": "import onewire, ds18x20, ssd1306, time",
        "en": "Imports 1-Wire DS18B20 driver, OLED, and timer.",
        "th": "นำเข้าไดรเวอร์หัววัด DS18B20 จอภาพ และเวลา"
      },
      {
        "c": "ds = ds18x20.DS18X20(onewire.OneWire(Pin(22))); rom = ds.scan()[0]",
        "en": "Finds waterproof probe on GP22.",
        "th": "เชื่อมต่อหัววัดสเตนเลสที่ขา GP22"
      },
      {
        "c": "rst = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "Reset Min/Max button on GP14.",
        "th": "ปุ่มกดรีเซ็ตกราฟและสถิติที่ GP14"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 scientific chart display.",
        "th": "หน้าจอแสดงเส้นกราฟและค่าสถิติ"
      },
      {
        "c": "ds.convert_temp(); time.sleep_ms(750); t0 = ds.read_temp(rom)",
        "en": "Takes initial baseline temperature reading.",
        "th": "อ่านค่าอุณหภูมิตั้งต้นจุดแรก"
      },
      {
        "c": "lo = t0; hi = t0; hist = [t0] * 64",
        "en": "Fills 64-point history buffer (2 px per step = 128 px!).",
        "th": "สร้างลิสต์ประวัติ 64 จุด (จุดละ 2 พิกเซล เต็มจอ 128 พอดี)"
      },
      {
        "c": "while True:",
        "en": "Continuous thermal logging loop!",
        "th": "ลูปบันทึกและวาดกราฟอุณหภูมิต่อเนื่อง!"
      },
      {
        "c": "    ds.convert_temp(); time.sleep_ms(750); t = ds.read_temp(rom)",
        "en": "Reads fresh 12-bit Celsius temperature.",
        "th": "วัดค่าอุณหภูมิจุดล่าสุด"
      },
      {
        "c": "    if rst.value() == 0: lo = t; hi = t; hist = [t] * 64",
        "en": "Button resets Min/Max and flattens chart for new test!",
        "th": "เมื่อกดปุ่ม รีเซ็ตค่า LO/HI และเริ่มกราฟชุดการทดลองใหม่!"
      },
      {
        "c": "    lo = {{1}}(lo, t); hi = max(hi, t)",
        "en": "Updates lowest and highest records!",
        "th": "อัปเดตสถิติต่ำสุดและสูงสุด!",
        "cp": "cp1"
      },
      {
        "c": "    hist = hist[{{2}}:] + [t]",
        "en": "Scrolls chart left and appends newest reading!",
        "th": "เลื่อนกราฟไปทางซ้ายและเติมจุดใหม่ต่อท้าย!",
        "cp": "cp2"
      },
      {
        "c": "    span = max({{3}}, hi - lo); oled.fill(0)",
        "en": "Auto-ranges vertical scale safely (>= 1.0°C span)!",
        "th": "คำนวณสเกลความสูงกราฟอัตโนมัติโดยป้องกันการหารด้วยศูนย์!",
        "cp": "cp3"
      },
      {
        "c": "    oled.text(\"{:.1f} L:{:.0f} H:{:.0f}\".format(t, lo, hi), 0, 0)",
        "en": "Top HUD: live °C, Low record, High record!",
        "th": "บรรทัดบนโชว์ค่าปัจจุบัน คู่กับสถิติต่ำสุด L และสูงสุด H!"
      },
      {
        "c": "    py = 31 - int((hist[0] - lo) * 19 / span)",
        "en": "Starting Y coordinate of curve.",
        "th": "พิกัดเริ่มต้นของเส้นกราฟ"
      },
      {
        "c": "    for i in range(1, 64):",
        "en": "Draws connected 64-segment trend curve!",
        "th": "ลากเส้นเชื่อมจุดทั้ง 64 ช่วงเป็นกราฟต่อเนื่อง!"
      },
      {
        "c": "        y = 31 - int((hist[i] - lo) * 19 / span); oled.line((i-1)*2, py, i*2, y, 1); py = y",
        "en": "Plots smooth connected line segment.",
        "th": "วาดเส้นกราฟคมชัด"
      },
      {
        "c": "    oled.show()",
        "en": "Renders scientific chart!",
        "th": "แสดงกราฟออกสู่หน้าจอ!"
      }
    ],
    "states": {
      "aTop": "STEADY ROOM AIR",
      "aScreen": "27.2 L:27 H:28 ________",
      "aEn": "Flat Thermal Baseline",
      "aTh": "อากาศนิ่ง • เส้นกราฟราบเรียบ",
      "bTop": "ICE → WARM PALM TEST",
      "bScreen": "33.5 L:6 H:34  \\___/¯¯",
      "bEn": "Auto-Scaled Mountain Curve!",
      "bTh": "เห็นเส้นกราฟดิ่งและไต่ขึ้นชัดเจน!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Print `print(t)` inside the loop to ALSO plot simultaneously in <span class=\"hl-en\">Thonny's View → Plotter</span> on PC!",
        "th": "เสริมคำสั่ง `print(t)` ในลูป แล้วเปิดเมนู `View → Plotter` ในโปรแกรม Thonny ดูกราฟสีจอใหญ่บนคอมคู่กันได้เลย!"
      },
      {
        "color": "rose",
        "en": "2. `roms` empty? Re-seat the `4.7kΩ` resistor between `GP22` and `3V3`!",
        "th": "หากสแกนไม่เจอหัววัด ให้ขยับขาตัวต้านทาน `4.7kΩ` ระหว่าง `GP22` กับ `3V3` ให้แน่นค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Insulation Science Fair Test — Compare cooling curves of hot water inside a paper cup vs ceramic mug vs thermos!",
        "th": "ทำโครงงานวิทย์เปรียบเทียบกราฟการเก็บความร้อนของแก้วกระดาษ แก้วเซรามิก และแก้วเก็บความเย็น!"
      },
      {
        "color": "green",
        "en": "2. Slope Direction Halo (<span class=\"hl-en\">Box #17</span>) — Glow Red when temperature is rising (`t > hist[-2]`) and Cyan when cooling!",
        "th": "พ่วงวงแหวนไฟ <span class=\"hl-th\">Box #17</span> ให้สว่างสีส้มตอนอุณหภูมิกำลังขาขึ้น และสีฟ้าตอนกำลังเย็นลง!"
      },
      {
        "color": "amber",
        "en": "3. CSV File Logger — Open `open(\"log.csv\", \"a\")` on Pico flash to record 1 hour of temperatures!",
        "th": "เขียนบันทึกค่าอุณหภูมิลงไฟล์ `log.csv` ในหน่วยความจำของบอร์ดไว้นำไปเปิดกราฟใน Excel!"
      }
    ]
  },
  {
    "id": "I-19",
    "level": "Intermediate",
    "coverPill": "Joystick Etch-a-Sketch",
    "titleEn": "Joystick Etch-a-Sketch Pixel Paint Studio!",
    "titleTh": "กระดานวาดรูปพิกเซลดิจิทัลบังคับปากกาด้วยจอยสติ๊ก!",
    "theme": "etch-sketch",
    "oledPreview": "PEN [X:64 Y:16] DRAW",
    "callout": "DRAW!",
    "introEn": "Turn your <span class=\"hl-en\">2-Axis Joystick (#14)</span> and <span class=\"hl-en\">128×32 OLED (#11)</span> into a digital <span class=\"hl-en\">Pixel Art &amp; Etch-a-Sketch Studio</span>! Tilt to draw freehand art, click the stick to lift/eraser-toggle, and press `#03` to shake-clear!",
    "introTh": "เปลี่ยน <span class=\"hl-th\">จอยสติ๊ก 2 แกน (#14)</span> และหน้าจอ <span class=\"hl-th\">OLED (#11)</span> ให้เป็น <span class=\"hl-th\">กระดานวาดภาพพิกเซลอาร์ต</span>! โยกจอยลากเส้นวาดรูปอิสระ กดหัวจอยลงเพื่อสลับหัวปากกา/ยกปากกา/ยางลบ และกดปุ่มล้างกระดานเริ่มวาดรูปใหม่ได้ตลอดเวลา!",
    "buddyEn": "\"Unlike our other projects that call `oled.fill(0)` every frame, a paint studio keeps a persistent `128×32` canvas bitmap so every pixel you ink stays alive!\"",
    "buddyTh": "\"ต่างจากโปรเจกต์อื่นที่สั่งล้างจอดำ `oled.fill(0)` ทุกรอบ กระดานวาดรูปจะเก็บภาพไว้ในหน่วยความจำ Framebuffer ต่อเนื่อง ทำให้ทุกจุดพิกเซลที่ลากปากกาผ่านยังคงอยู่เป็นภาพวาด!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Persistent Framebuffer Art</span> — Leaves drawn pixels intact across frames!",
        "th": "<span class=\"hl-th\">ผืนผ้าใบหน่วยความจำถาวร</span> เก็บรอยเส้นปากกาทุกพิกเซลสะสมเป็นรูปวาด"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">3-Mode Tool Cycling</span> — Thumbstick click cycles `INK (1)` → `MOVE` → `ERASE (0)`!",
        "th": "<span class=\"hl-th\">หัวเครื่องมือวาดรูป 3 โหมด</span> กดหัวจอยสลับ โหมดวาดเส้น → โหมดยกปากกาย้ายจุด → โหมดยางลบ!"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Boundary Clamping</span> — Keeps cursor `(x, y)` locked inside `(0..127, 0..31)`.",
        "th": "<span class=\"hl-th\">การล็อกขอบเขตพิกัดปากกา</span> ป้องกันหัวปากกาหลุดออกนอกกรอบหน้าจอ 128×32"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "b03",
      "b11",
      "b17"
    ],
    "concept": {
      "inLabel": "Joystick + Btn #03",
      "inSub": "ลากเส้น / สลับหัว / ล้าง",
      "mcuLabel": "oled.pixel(x,y,c)",
      "mcuSub": "วาดลง Framebuffer",
      "outLabel": "OLED + Mode Halo",
      "outSub": "โชว์ภาพวาด + สีโหมด!",
      "formula": "x = max(0, min(127, x + dx))  •  y = max(0, min(31, y + dy))"
    },
    "conceptEn": "Watch the 12-LED Halo Ring (#17) tell you which brush tool is active: <span class=\"hl-en\">Emerald Green</span> = Drawing Ink, <span class=\"hl-en\">Sky Blue</span> = Pen Lifted (Move cursor without drawing!), <span class=\"hl-en\">Rose Red</span> = Eraser!",
    "conceptTh": "ดูสีไฟบนวงแหวน 12 ดวง (#17) เพื่อรู้ว่ากำลังถือเครื่องมืออะไร: <span class=\"hl-th\">สีเขียว</span> = ปากกาวาดเส้น, <span class=\"hl-th\">สีฟ้า</span> = ยกปากกาลอย (ย้ายตำแหน่งโดยไม่เกิดเส้น!), <span class=\"hl-th\">สีชมพูแดง</span> = ยางลบ!",
    "gogglesEn": "Use `Move` mode (Sky Blue) to jump between eyes and mouth so you can draw disconnected pixel-art faces and rockets!",
    "gogglesTh": "ใช้โหมดยกปากกา (ไฟสีฟ้า) เวลาต้องการกระโดดข้ามไปวาดดวงตาหรือปากแยกส่วนกัน จะวาดตัวการ์ตูนพิกเซลอาร์ตได้สวยสุด ๆ!",
    "sim": {
      "labelEn": "Move Pixel Brush X-Coordinate Across Canvas (0 – 127):",
      "labelTh": "ลองเลื่อนตำแหน่งหัวปากกาแนวนอน X บนผืนผ้าใบ (0 – 127 พิกเซล):",
      "min": 0,
      "max": 127,
      "init": 64,
      "unit": "px",
      "cut": 10,
      "op": ">=",
      "btnA": "✏️ Draw Center Art (X=64)",
      "valA": 64,
      "btnB": "🧹 Clear Left Corner (X=2)",
      "valB": 2,
      "alertTxt": "DRAWING ON CANVAS! Green Halo • Persistent Pixel Inked!",
      "safeTxt": "Origin Corner • Click Stick to Switch Ink / Move / Eraser"
    },
    "hookupModules": [
      {
        "name": "JOYSTICK #14",
        "pin": "X:26 Y:27 SW:14",
        "picoPin": "GP14/26/27",
        "color": "#0284c7"
      },
      {
        "name": "CLEAR BTN #03",
        "pin": "BTN → GP13",
        "picoPin": "GP13",
        "color": "#f43f5e"
      },
      {
        "name": "OLED + RING",
        "pin": "GP0/1 & GP28",
        "picoPin": "GP0/1/28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● JOYSTICK (#14): +5V → <span class=\"pin-hl\">3V3</span> | GND → GND | VRx → <span class=\"pin-hl\">GP26</span> | VRy → <span class=\"pin-hl\">GP27</span> | SW → <span class=\"pin-hl\">GP14</span>"
      },
      {
        "cls": "wire-red",
        "txt": "● CLEAR CANVAS BUTTON (#03): Leg 1 → <span class=\"pin-hl\">GP13</span> | Leg 2 → Blue GND Rail"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11) &amp; TOOL HALO (#17): OLED → <span class=\"pin-hl\">GP0/GP1</span> | Ring DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Max X Pixel",
        "qEn": "A `128`-pixel wide OLED has valid X coordinates `0..127`. Clamp right edge with `min(..., x + dx)`:",
        "qTh": "หน้าจอกว้าง `128` พิกเซล มีพิกัดแนวนอนตั้งแต่ `0` ถึงเลขสูงสุดเท่าใด?",
        "opts": [
          {
            "v": "127",
            "lbl": "127",
            "ok": true,
            "en": "Exact! 0 through 127 equals 128 horizontal columns.",
            "th": "ถูกต้องค่ะ! เริ่มนับจาก 0 จึงจบที่พิกัดขวาสุดคือ 127"
          },
          {
            "v": "31",
            "lbl": "31",
            "ok": false,
            "en": "31 is max Y height, not X width!",
            "th": "31 คือขอบล่างแนวตั้ง ส่วนแนวนอนกว้างถึง 127 ค่ะ"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "999 draws off-screen!",
            "th": "999 ทะลุออกนอกหน้าจอไปไกลเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 3 Brush Modes",
        "qEn": "Cycle `tool` through `0 (Ink) → 1 (Move) → 2 (Eraser) → 0` using `(tool + 1) % ...`:",
        "qTh": "วนสลับเครื่องมือวาดภาพ 3 โหมด (`0, 1, 2` แล้ววนกลับ `0`) ต้องหารเอาเศษด้วยเลขใด?",
        "opts": [
          {
            "v": "3",
            "lbl": "% 3",
            "ok": true,
            "en": "Yes! % 3 cycles cleanly across Ink, Move, and Eraser!",
            "th": "แม่นเป๊ะค่ะ! % 3 สลับครบทั้ง ปากกา ยกปากกา และยางลบ"
          },
          {
            "v": "1",
            "lbl": "% 1",
            "ok": false,
            "en": "% 1 locks tool at 0 forever!",
            "th": "% 1 จะเปลี่ยนเครื่องมือไม่ได้เลยค่ะ"
          },
          {
            "v": "12",
            "lbl": "% 12",
            "ok": false,
            "en": "We have 3 brush tools, not 12!",
            "th": "เรามีโหมดหัวปากกา 3 โหมดค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Wipe Canvas",
        "qEn": "When the Clear button (`clr.value() == 0`) is pressed, wipe the OLED blank with `oled.fill(...)`:",
        "qTh": "เมื่อกดปุ่มล้างกระดาน (`#03`) ต้องสั่งระบายหน้าจอทั้งหมดเป็นสีดำว่างเปล่าด้วยค่าใด?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Shake-clear! oled.fill(0) resets all 4,096 pixels dark for your next masterpiece!",
            "th": "เยี่ยมเลยค่ะ! fill(0) ล้างพิกเซลทั้ง 4,096 จุดให้สะอาดพร้อมวาดรูปใหม่"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "oled.fill(1) floods the entire screen solid white!",
            "th": "fill(1) จะถมขาวเต็มจอทั้งหมดเลยค่ะ"
          },
          {
            "v": "255",
            "lbl": "255",
            "ok": false,
            "en": "Monochrome 1-bit OLED uses 0 (dark) and 1 (white)!",
            "th": "จอขาวดำใช้เลข 0 แทนสีดำว่างเปล่าค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C",
        "en": "Imports Pin, dual ADC stick axes, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ช่องอ่านจอย ADC และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED canvas, Halo tool ring, and timer.",
        "th": "นำเข้าชุดคำสั่งผืนผ้าใบจอ วงแหวนบอกโหมด และเวลา"
      },
      {
        "c": "jx = ADC(26); jy = ADC(27)",
        "en": "Pen X on GP26 and Pen Y on GP27.",
        "th": "บังคับปากกาซ้าย-ขวาที่ GP26 และขึ้น-ลงที่ GP27"
      },
      {
        "c": "sw = Pin(14, Pin.IN, Pin.PULL_UP); clr = Pin(13, Pin.IN, Pin.PULL_UP)",
        "en": "Tool-cycle click on GP14 and Clear button on GP13.",
        "th": "กดหัวจอยสลับโหมดที่ GP14 และปุ่มล้างกระดานที่ GP13"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Halo showing active brush mode.",
        "th": "วงแหวนไฟแสดงสีของเครื่องมือที่เลือกอยู่"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "4,096-pixel monochrome art canvas!",
        "th": "กระดานวาดรูปดิจิทัล 4,096 พิกเซล!"
      },
      {
        "c": "COLS = [(0,65,20), (0,45,80), (80,0,25)]",
        "en": "Green=Ink, Blue=Move (Pen Up), Rose=Eraser!",
        "th": "สีไฟสถานะ: เขียว=วาดเส้น, ฟ้า=ยกปากกา, ชมพูแดง=ยางลบ"
      },
      {
        "c": "x = 64; y = 16; tool = 0; oled.fill(0)",
        "en": "Starts pen in center of blank canvas.",
        "th": "วางหัวปากกาเริ่มต้นไว้กึ่งกลางกระดาน"
      },
      {
        "c": "while True:",
        "en": "Interactive pixel-art drawing loop!",
        "th": "ลูปวาดรูปพิกเซลอาร์ตสด!"
      },
      {
        "c": "    if sw.value() == 0: tool = (tool + 1) % {{2}}; time.sleep_ms(220)",
        "en": "Thumbstick click switches Ink → Move → Eraser!",
        "th": "กดหัวจอยสลับโหมด ปากกา → ยกปากกา → ยางลบ!",
        "cp": "cp2"
      },
      {
        "c": "    if clr.value() == 0: oled.fill({{3}}); time.sleep_ms(220)",
        "en": "Clear button wipes the canvas clean!",
        "th": "กดปุ่ม #03 ล้างกระดานดำสะอาดเริ่มรูปใหม่!",
        "cp": "cp3"
      },
      {
        "c": "    vx = jx.read_u16(); vy = jy.read_u16()",
        "en": "Reads thumbstick X/Y deflection.",
        "th": "อ่านมุมการโยกจอยสติ๊ก"
      },
      {
        "c": "    dx = -1 if vx < 22000 else (1 if vx > 43000 else 0)",
        "en": "1-pixel precision step left or right.",
        "th": "ขยับหัวปากกาซ้าย-ขวาทีละ 1 พิกเซลอย่างแม่นยำ"
      },
      {
        "c": "    dy = -1 if vy < 22000 else (1 if vy > 43000 else 0)",
        "en": "1-pixel precision step up or down.",
        "th": "ขยับหัวปากกาขึ้น-ลงทีละ 1 พิกเซล"
      },
      {
        "c": "    x = max(0, min({{1}}, x + dx)); y = max(0, min(31, y + dy))",
        "en": "Clamps cursor safely inside 128×32 canvas!",
        "th": "ล็อกพิกัดหัวปากกาไม่ให้หลุดขอบจอ 0..127 และ 0..31!",
        "cp": "cp1"
      },
      {
        "c": "    if tool == 0: oled.pixel(x, y, 1)",
        "en": "Ink mode: paints persistent white pixel (2×2 brush optional)!",
        "th": "โหมดปากกา: แต้มหมึกสีขาวลงบนกระดาน"
      },
      {
        "c": "    elif tool == 2: oled.fill_rect(max(0,x-1), max(0,y-1), 3, 3, 0)",
        "en": "Eraser mode: wipes a neat 3×3 square clean!",
        "th": "โหมดยางลบ: ลบเส้นรอบหัวปากกาขนาด 3×3 พิกเซล"
      },
      {
        "c": "    np.fill(COLS[tool]); np.write(); oled.show(); time.sleep_ms(45)",
        "en": "Updates tool halo colour and canvas!",
        "th": "อัปเดตสีไฟเครื่องมือและแสดงภาพวาดสด!"
      }
    ],
    "states": {
      "aTop": "GREEN HALO (INK MODE)",
      "aScreen": "DRAWING PIXEL ART...",
      "aEn": "Persistent White Trail",
      "aTh": "โยกจอยลากเส้นวาดรูปต่อเนื่อง",
      "bTop": "BLUE / ROSE (MOVE / ERASE)",
      "bScreen": "CLICK STICK TO SWITCH!",
      "bEn": "Lift Pen or 3×3 Eraser!",
      "bTh": "ยกปากกาย้ายจุด หรือลบแก้ไข!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Left/Right or Up/Down reversed? Swap `-1` and `1` in `dx` or `dy` to match how your joystick sits on the desk!",
        "th": "ถ้าโยกซ้ายแล้วเส้นไปทางขวา ให้สลับเลข `-1` กับ `1` ในบรรทัด `dx` หรือ `dy` ให้ตรงกับทิศการวางจอยได้เลยค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Want a thicker marker brush? Replace `oled.pixel(x, y, 1)` with `oled.fill_rect(x, y, 2, 2, 1)`!",
        "th": "อยากได้เส้นปากกาหนาขึ้น เปลี่ยนเป็น `oled.fill_rect(x, y, 2, 2, 1)` วาดหัวเมจิก 2×2 พิกเซลได้ทันที!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Shake-to-Erase (<span class=\"hl-en\">Box #09 Tilt</span>) — Shake your breadboard just like a classic red Etch-a-Sketch toy to wipe the screen!",
        "th": "พ่วงเซนเซอร์เอียง <span class=\"hl-th\">Box #09</span> ให้เขย่ากระดานเพื่อลบรูปเหมือนของเล่น Etch-a-Sketch คลาสสิกของจริง!"
      },
      {
        "color": "green",
        "en": "2. Classic Two-Dial Etch-a-Sketch (<span class=\"hl-en\">#04 Knob + #20 Fader</span>) — Control X with the Knob and Y with the Slide Fader!",
        "th": "ลองเปลี่ยนไปใช้ปุ่มหมุน #04 คุมแกน X คู่กับสไลเดอร์ #20 คุมแกน Y ท้าทายประสาทสัมผัสสองมือ!"
      },
      {
        "color": "amber",
        "en": "3. Stamp Brush (<span class=\"hl-en\">Box #18</span>) — Press the Arcade Button to stamp a ready-made star or heart icon at `(x, y)`!",
        "th": "เพิ่มปุ่มอาเขตไว้กดปั๊มตรารูปดาวหรือหัวใจลงตรงพิกัดปากกา!"
      }
    ]
  },
  {
    "id": "I-20",
    "level": "Intermediate",
    "coverPill": "Whack-a-Light Halo",
    "titleEn": "Whack-a-Light Arcade Halo Reflex Game!",
    "titleTh": "เกมตบไฟวิ่งจับจังหวะตรงจุดเป้าบนวงแหวน 12 ดวง!",
    "theme": "whack-mole",
    "oledPreview": "HIT! LVL:06 SPD:45ms",
    "callout": "SMASH #0!",
    "introEn": "Recreate the famous carnival <span class=\"hl-en\">Cyclone / Lock-the-Light Arcade Cabinet</span>! Watch the red runner streak around your <span class=\"hl-en\">12-LED Halo (#17)</span> and slam <span class=\"hl-en\">Arcade Dome (#18)</span> the EXACT millisecond it hits golden target `LED #0`!",
    "introTh": "ยกตู้เกมยอดฮิตในห้าง <span class=\"hl-th\">เกมตบไฟวิ่งให้หยุดตรงเป้า (Cyclone Arcade)</span> มาไว้บนโต๊ะ! จ้องดวงไฟวิ่งรอบ <span class=\"hl-th\">วงแหวน 12 ดวง (#17)</span> แล้วตบ <span class=\"hl-th\">ปุ่มอาเขต (#18)</span> ในเสี้ยววินาทีที่ไฟวิ่งทับจุดเป้าหมายสีทอง `ดวงที่ #0` เพื่ออัปเลเวลความเร็ว!",
    "buddyEn": "\"Each time you nail LED #0, the loop speed accelerates (`spd = max(22, spd - 10)`)! Can anyone in your family beat Level 8?\"",
    "buddyTh": "\"ทุกครั้งที่ตบหยุดไฟตรงช่อง #0 สำเร็จ ด่านถัดไปไฟจะวิ่งเร็วขึ้นเรื่อย ๆ (`ลดเวลาหน่วงลงด่านละ 10 ms`)! มาท้าแข่งกันว่าใครในบ้านจะไปถึงเลเวล 8 ได้สำเร็จ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Sub-Step Button Polling</span> — Checks `btn.value()` inside micro-slices so fast taps never miss!",
        "th": "<span class=\"hl-th\">การตรวจปุ่มกดแบบซอยจังหวะย่อย</span> ทำให้กดตบปุ่มติดทันทีโดยไม่ดีเลย์แม้ในเลเวลความเร็วติดจรวด"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Dynamic Difficulty Scaling</span> — Shrinks step delay from `110 ms` down to `25 ms` per level.",
        "th": "<span class=\"hl-th\">การไต่ระดับความเร็วอัตโนมัติ</span> เร่งสปีดดวงไฟขึ้นทีละขั้นตามเลเวลของผู้เล่น"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Hit vs Miss Audio Feedback</span> — Plays high victory triad on `pos == 0`, low buzz on miss!",
        "th": "<span class=\"hl-th\">เสียงเอฟเฟกต์แยกตบเข้าเป้ากับพลาดเป้า</span> ลุ้นมันส์เหมือนยืนอยู่หน้าตู้เกมจริง!"
      }
    ],
    "parts": [
      "b01",
      "b17",
      "b18",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "Arcade Dome #18",
      "inSub": "ตบหยุดจังหวะไฟ!",
      "mcuLabel": "pos == 0 ?",
      "mcuSub": "ตรงเป้า = เร่งสปีด!",
      "outLabel": "Halo + OLED + SFX",
      "outSub": "โชว์จุดที่หยุด + เลเวล!",
      "formula": "HIT if pos == 0: lvl += 1; spd = max(25, spd - 10)"
    },
    "conceptEn": "Golden `LED #0` sits at 12-o'clock! Press the Arcade Button when the bright cyan runner lands right on `#0`—if you hit `#1` or `#11`, OLED tells you `\"SO CLOSE!\"`!",
    "conceptTh": "หลอดเป้าหมายสีทอง `LED #0` อยู่ตำแหน่ง 12 นาฬิกา! กดตบปุ่มจังหวะที่ไฟวิ่งสีฟ้าซ้อนทับช่อง `#0` พอดีเป๊ะ ถ้าหยุดที่ช่อง `#1` หรือ `#11` หน้าจอจะขึ้นแซวว่า `\"SO CLOSE!\"`!",
    "gogglesEn": "Tape a little paper arrow pointing at `LED #0` on your Halo Ring so players can focus their eyes on the target zone!",
    "gogglesTh": "ติดสติกเกอร์หรือลูกศรกระดาษชี้ไว้ตรงหลอด `LED #0` ของวงแหวนไฟ เพื่อให้เล็งจังหวะตบปุ่มเข้าเป้าได้ถนัดตา!",
    "sim": {
      "labelEn": "Check Runner Stop Position Around 12-LED Ring (0 – 11):",
      "labelTh": "ลองจำลองตำแหน่งหลอดไฟจังหวะที่ตบปุ่มหยุด (0 = ตรงเป้าแจ็กพอต!):",
      "min": 0,
      "max": 11,
      "init": 0,
      "unit": "LED#",
      "cut": 0,
      "op": "==",
      "btnA": "🎯 Bullseye Target! (LED #0)",
      "valA": 0,
      "btnB": "😅 Missed by 1! (LED #1)",
      "valB": 1,
      "alertTxt": "BULLSEYE ON LED #0!! Level Up + Speed Boost!",
      "safeTxt": "Missed Target Zone • Try Timing the Next Rotation!"
    },
    "hookupModules": [
      {
        "name": "SMASH BTN #18",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      },
      {
        "name": "HALO RING #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#38bdf8"
      },
      {
        "name": "OLED + BUZ",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● ARCADE BUTTON (#18): Switch Pin 1 → <span class=\"pin-hl\">GP14</span> | Switch Pin 2 → Blue GND Rail"
      },
      {
        "cls": "wire-purple",
        "txt": "● 12-LED HALO (#17) &amp; BUZZER (#05): Ring DI → <span class=\"pin-hl\">GP28</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● SCOREBOARD OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Bullseye Check",
        "qEn": "Our golden target sits at pixel index `0`. Test bullseye hit with `if pos == ...`:",
        "qTh": "จุดเป้าหมายสีทองอยู่ที่หลอดหมายเลข `0` ต้องเช็กเงื่อนไขตบเข้าเป้าด้วย `if pos == ...`:",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "BULLSEYE! Stopping right on pixel 0 scores the hit!",
            "th": "เข้าเป้าเต็ม ๆ ค่ะ! หยุดตรงหลอดหมายเลข 0 ชนะผ่านด่านทันที"
          },
          {
            "v": "12",
            "lbl": "12",
            "ok": false,
            "en": "12-LED rings index 0..11, never 12!",
            "th": "ลำดับหลอดไฟมีแค่ 0 ถึง 11 ไม่มีเลข 12 ค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "pos is 0..11!",
            "th": "ตำแหน่งหลอดไม่ติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Speed Up!",
        "qEn": "Make the next level faster by <span class=\"hl-en\">subtracting</span> `12` ms from `spd` (`max(25, spd - ...)`):",
        "qTh": "เมื่อผ่านด่าน ต้องเร่งความเร็วไฟด้วยการ <span class=\"hl-th\">ลดเวลาหน่วง</span> `spd` ลงทีละ `12` มิลลิวินาที:",
        "opts": [
          {
            "v": "12",
            "lbl": "12",
            "ok": true,
            "en": "Thrilling progression! Shorter delay = faster spinning light!",
            "th": "เร้าใจสุด ๆ ค่ะ! เวลาหน่วงสั้นลงทีละ 12 ms ทำให้ไฟวิ่งไวขึ้นทุกเลเวล"
          },
          {
            "v": "-50",
            "lbl": "-50",
            "ok": false,
            "en": "spd - (-50) adds 50 ms, making higher levels SLOWER!",
            "th": "ลบด้วยค่าติดลบจะกลายเป็นบวกเวลาเพิ่ม ทำให้เกมช้าลงแทนค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "spd - 0 never increases speed!",
            "th": "ลบ 0 ความเร็วจะเท่าเดิมทุกด่านค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Advance Runner",
        "qEn": "Step `pos` to the next pixel around the `12`-LED circle using `(pos + 1) % ...`:",
        "qTh": "ขยับไฟวิ่งไปหลอดถัดไปวนรอบวงแหวน `12` ดวงด้วย `% ...`:",
        "opts": [
          {
            "v": "12",
            "lbl": "12",
            "ok": true,
            "en": "Seamless 360° loop around all 12 pixels!",
            "th": "ถูกต้องค่ะ! วนลูปรอบหลอดไฟทั้ง 12 ดวงอย่างลื่นไหล"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "% 1 stays stuck on LED 0 (instant free wins forever)!",
            "th": "% 1 ไฟจะค้างอยู่แค่จุดเป้าจุดเดียวไม่ยอมวิ่งค่ะ!"
          },
          {
            "v": "6",
            "lbl": "6",
            "ok": false,
            "en": "% 6 only uses half the ring!",
            "th": "% 6 ไฟจะวิ่งแค่ครึ่งวงแหวนค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM arcade audio, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงเกม PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Halo Ring, and timer.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ 12 ดวง และเวลา"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Arcade smash button on GP14 and SFX on GP15.",
        "th": "ปุ่มตบหยุดไฟที่ GP14 และลำโพงเสียงเอฟเฟกต์ที่ GP15"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Cyclone arena on GP28.",
        "th": "วงแหวนเกมไฟวิ่ง 12 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Arcade level & score display.",
        "th": "หน้าจอแสดงเลเวลและผลคะแนน"
      },
      {
        "c": "pos = 0; lvl = 1; spd = 110",
        "en": "Starts at Level 1 with friendly 110 ms/LED speed.",
        "th": "เริ่มที่เลเวล 1 ความเร็วเริ่มต้น 110 ms ต่อช่อง"
      },
      {
        "c": "while True:",
        "en": "Main Cyclone arcade loop!",
        "th": "ลูปเกมตบไฟวิ่งสุดมันส์!"
      },
      {
        "c": "    np.fill((0, 0, 0)); np[0] = (70, 50, 0)",
        "en": "Draws golden target beacon at LED #0!",
        "th": "จุดไฟเป้าหมายสีทองรอไว้ที่หลอด #0"
      },
      {
        "c": "    np[pos] = (0, 90, 25) if pos == 0 else (0, 65, 95); np.write()",
        "en": "Flashes green when overlapping #0, cyan elsewhere!",
        "th": "สว่างสีเขียวสดจังหวะวิ่งทับเป้า #0 และสีฟ้าขณะวิ่งรอบวง!"
      },
      {
        "c": "    oled.fill(0); oled.text(\"CYCLONE LVL: \" + str(lvl), 4, 2)",
        "en": "Updates level banner.",
        "th": "โชว์ระดับเลเวลปัจจุบัน"
      },
      {
        "c": "    oled.text(\"AIM FOR LED #0!\", 4, 18); oled.show()",
        "en": "Prompts player to strike #0.",
        "th": "ท้าให้กดตบตรงหลอด #0"
      },
      {
        "c": "    hit_btn = False",
        "en": "Polls button in 5-ms slices for razor-sharp response!",
        "th": "ซอยเวลาเช็กการกดปุ่มทุก 5 ms ให้กดติดไวแม่นยำ!"
      },
      {
        "c": "    for _ in range(spd // 5):",
        "en": "Waits 'spd' ms total while watching button.",
        "th": "หน่วงเวลาตามความเร็วด่านพร้อมเฝ้าดูปุ่มกด"
      },
      {
        "c": "        if btn.value() == 0: hit_btn = True; break",
        "en": "Instant strike registered!",
        "th": "ตรวจพบจังหวะตบปุ่มทันที!"
      },
      {
        "c": "        time.sleep_ms(5)",
        "en": "5 ms slice.",
        "th": "เสี้ยวเวลา 5 ms"
      },
      {
        "c": "    if hit_btn:",
        "en": "Evaluates whether strike hit LED #0!",
        "th": "ตัดสินผลว่าหยุดตรงหลอด #0 หรือไม่!"
      },
      {
        "c": "        if pos == {{1}}:",
        "en": "BULLSEYE HIT! Advance level & accelerate!",
        "th": "เข้าเป้า #0 เป๊ะ! เลื่อนขึ้นเลเวลถัดไปพร้อมเร่งความเร็ว!",
        "cp": "cp1"
      },
      {
        "c": "            lvl += 1; spd = max(25, spd - {{2}})",
        "en": "Shrinks step delay down toward 25 ms!",
        "th": "ลดเวลาหน่วงลงทีละ 12 ms ให้ด่านหน้าท้าทายยิ่งขึ้น!",
        "cp": "cp2"
      },
      {
        "c": "            oled.fill(0); oled.text(\"BULLSEYE! LVL \" + str(lvl), 4, 12); oled.show()",
        "en": "Celebrates bullseye!",
        "th": "ประกาศผ่านด่านบนจอ!"
      },
      {
        "c": "            for f in (659, 880, 1319): buz.freq(f); buz.duty_u16(24000); time.sleep_ms(110)",
        "en": "Plays 3-note arcade level-up chime!",
        "th": "บรรเลงเสียงเลเวลอัป 3 โน้ต!"
      },
      {
        "c": "        else:",
        "en": "Missed target #0!",
        "th": "ตบพลาดเป้า #0!"
      },
      {
        "c": "            oled.fill(0); oled.text(\"STOPPED AT #\" + str(pos), 8, 12); oled.show()",
        "en": "Shows which LED you actually stopped on!",
        "th": "โชว์ว่าหยุดค้างที่หลอดเบอร์อะไร"
      },
      {
        "c": "            buz.freq(220); buz.duty_u16(24000); time.sleep_ms(320); lvl = 1; spd = 110",
        "en": "Low buzz and resets back to Level 1.",
        "th": "เสียงเตือนพลาดเป้าและเริ่มท้าทายใหม่ที่เลเวล 1"
      },
      {
        "c": "        buz.duty_u16(0); time.sleep_ms(900)",
        "en": "Pauses so you can admire your frozen LED stop!",
        "th": "หยุดไฟค้างไว้ 0.9 วินาทีให้ดูจุดที่ตบได้ชัด ๆ"
      },
      {
        "c": "    pos = (pos + 1) % {{3}}",
        "en": "Moves runner to next Halo pixel!",
        "th": "ขยับไฟวิ่งไปหลอดถัดไปรอบวง 12 ดวง!",
        "cp": "cp3"
      }
    ],
    "states": {
      "aTop": "CHASING AROUND RING",
      "aScreen": "CYCLONE LVL: 5 | AIM #0!",
      "aEn": "Cyan Runner Streaking",
      "aTh": "จ้องจังหวะไฟวิ่งเข้าหาจุด #0",
      "bTop": "BULLSEYE SMASH ON #0!",
      "bScreen": "BULLSEYE! LVL 6  ♫",
      "bEn": "Green Flash + Speed Up!",
      "bTh": "ตบตรงเป้า! อัปเลเวลเร่งสปีด!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice why `for _ in range(spd // 5)` feels so much more responsive than a single `sleep_ms(spd)`—your tap registers within `5 ms`!",
        "th": "การแบ่งเวลาหน่วงออกเป็นชิ้นละ `5 ms` ทำให้ปุ่มกดตอบสนองทันทีในเสี้ยววินาที ไม่พลาดจังหวะสำคัญเลยค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Hold the Halo Ring flat with double-sided tape so it stays put during excited button slams!",
        "th": "ติดวงแหวนไฟไว้บนโต๊ะให้มั่นคง จะได้ตบปุ่มอาเขตลุ้นกันได้เต็มเหนี่ยว!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Reverse Bounce Twist — Multiply step direction `d = -d` on every level-up so odd levels spin counter-clockwise!",
        "th": "เพิ่มกติกาสลับทิศหมุนตามเข็มในด่านเลขคี่ และทวนเข็มในด่านเลขคู่!"
      },
      {
        "color": "green",
        "en": "2. Moving Target Mode — Pick a new random target LED `target = random.randint(0, 11)` every round!",
        "th": "สุ่มย้ายจุดเป้าหมายสีทองไปหลอดอื่นใหม่ทุกด่าน!"
      },
      {
        "color": "amber",
        "en": "3. Near-Miss Mercy (`#1` or `#11`) — Keep current level without resetting if you land 1 pixel away from `#0`!",
        "th": "ถ้าตบเฉียดเป้าไปแค่ 1 ช่อง (`#1` หรือ `#11`) ให้ได้สิทธิ์แก้ตัวในเลเวลเดิมไม่โดนรีเซ็ต!"
      }
    ]
  }
];

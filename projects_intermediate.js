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
  },
  {
    "id": "I-21",
    "level": "Intermediate",
    "coverPill": "OLED Snake Arcade",
    "titleEn": "Joystick OLED Snake Arcade Classic!",
    "titleTh": "เกมงูกินแอปเปิลสุดคลาสสิก บังคับจอย 4 ทิศทางบนจอ OLED!",
    "theme": "oled-snake",
    "oledPreview": "SNAKE LEN: 7  [*]",
    "callout": "CHOMP!",
    "introEn": "Program the legendary Nokia <span class=\"hl-en\">Snake Arcade Game</span>! Steer your growing pixel snake in 4 directions with <span class=\"hl-en\">2-Axis Joystick (#14)</span>, gobble random apples on <span class=\"hl-en\">128×32 OLED (#11)</span>, and hear chomp SFX from <span class=\"hl-en\">Buzzer (#05)</span>!",
    "introTh": "สร้างเกมระดับตำนาน <span class=\"hl-th\">Snake งูกินแอปเปิล</span>! โยกบังคับหัวเจ้างูพิกเซลได้ 4 ทิศทางด้วย <span class=\"hl-th\">จอยสติ๊ก (#14)</span> เลื้อยเก็บแอปเปิลสุ่มตำแหน่งให้ตัวยาวขึ้นเรื่อย ๆ บนจอ <span class=\"hl-th\">OLED (#11)</span> พร้อมเสียงงับผลไม้สุดมัน!",
    "buddyEn": "\"How does a snake slither in code without recalculating every segment? Just `insert(0, new_head)` at the front, and `pop()` the tail—unless it just ate an apple!\"",
    "buddyTh": "\"ความลับของการขยับตัวงูในโค้ดโดยไม่ต้องคำนวณใหม่ทุกข้อคือ แทรกหัวใหม่ไว้หน้าสุดด้วย `insert(0, head)` แล้วตัดหางท้ายสุดทิ้งด้วย `pop()` ยกเว้นจังหวะที่กินแอปเปิลก็ไม่ต้องตัดหาง ตัวงูจะยาวขึ้น 1 ข้ออัตโนมัติ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">FIFO Queue Body Mechanics</span> — `snake.insert(0, head)` + conditional `snake.pop()` grows the body cleanly.",
        "th": "<span class=\"hl-th\">โครงสร้างข้อมูลคิวหัว-หาง</span> เพิ่มหัวและตัดหางทำให้ลำตัวงูเลื้อยตามรอยเดิมเป๊ะ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">4×4 Pixel Grid Coordinate Map</span> — Divides `128×32` screen into a crisp `32×8` tile arena.",
        "th": "<span class=\"hl-th\">ระบบพิกัดตาราง 4×4 พิกเซล</span> แบ่งจอเป็นช่องตาราง `32×8` ช่องให้หัวเจ้างูตรงกับแอปเปิลพอดี"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Self &amp; Wall Collision Reset</span> — Checks `head in snake` or out-of-bounds to restart!",
        "th": "<span class=\"hl-th\">การตรวจจับชนขอบจอและชนหางตัวเอง</span> รีเซ็ตเริ่มรอบใหม่พร้อมเสียงเตือนเมื่อชน!"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Joystick #14 X/Y",
      "inSub": "บังคับเลี้ยว 4 ทิศ",
      "mcuLabel": "insert(0) / pop()",
      "mcuSub": "ตรรกะคิวงูเติบโต",
      "outLabel": "32×8 Grid OLED",
      "outSub": "สนามเกมงู + เสียงงับ!",
      "formula": "Move: insert(0, head)  •  Ate Food? Keep Tail : pop() Tail!"
    },
    "conceptEn": "Each grid block is drawn with `oled.fill_rect(x*4, y*4, 3, 3, 1)` leaving a 1-pixel gap so you can count every body segment clearly!",
    "conceptTh": "วาดข้อลำตัวงูแต่ละช่องขนาด `3×3` พิกเซลบนตารางช่องละ `4` พิกเซล ทำให้เกิดร่องเว้น 1 พิกเซล มองเห็นข้อลำตัวงูเรียงกันคมชัดสุดเท่!",
    "gogglesEn": "Power KY-023 Joystick (#14) `+5V` pin from Pico `3V3` so `VRx` (`GP26`) and `VRy` (`GP27`) swing centered around `32768`!",
    "gogglesTh": "จ่ายไฟบวกให้โมดูลจอยสติ๊ก (#14) จากช่อง `3V3` เสมอ เพื่อให้ค่ากึ่งกลางตอนปล่อยมืออยู่ที่ประมาณ `32768` เป๊ะ!",
    "sim": {
      "labelEn": "Play Snake Chomp Score Growth (Length 3 – 25):",
      "labelTh": "ลองเลื่อนดูความยาวลำตัวงูเมื่อเลื้อยเก็บแอปเปิลได้สำเร็จ:",
      "min": 3,
      "max": 25,
      "init": 8,
      "unit": "tiles",
      "cut": 10,
      "op": ">=",
      "btnA": "🐍 Mega Python! (15 tiles)",
      "valA": 15,
      "btnB": "🍎 Starter Hatchling (4 tiles)",
      "valB": 4,
      "alertTxt": "CHAMPION SNAKE (>= 10 Tiles)! Watch Out For Your Own Tail!",
      "safeTxt": "Growing Snake Slithering Smoothly • Hunt Next Apple!"
    },
    "hookupModules": [
      {
        "name": "JOYSTICK #14",
        "pin": "VRx:26 VRy:27",
        "picoPin": "GP26/27",
        "color": "#10b981"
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
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-green",
        "txt": "● JOYSTICK (#14): +5V → <span class=\"pin-hl\">3V3</span> | GND → GND | VRx → <span class=\"pin-hl\">GP26</span> | VRy → <span class=\"pin-hl\">GP27</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● CHOMP BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Add New Head",
        "qEn": "Insert the new `head` coordinate at index `0` (front of the `snake` list) using `snake.insert(..., head)`:",
        "qTh": "แทรกพิกัดหัวใหม่ `head` ไว้ที่ลำดับหน้าสุดของลิสต์ `snake` ต้องระบุอินเดกซ์ใด?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Spot on! Index 0 is the front head of our slithering snake!",
            "th": "ถูกต้องค่ะ! ตำแหน่ง 0 คือส่วนหัวหน้าสุดของงู"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "99 appends to the tail instead of moving the head forward!",
            "th": "99 จะไปต่อท้ายหางแทนส่วนหัวค่ะ"
          },
          {
            "v": "-5",
            "lbl": "-5",
            "ok": false,
            "en": "Use index 0 for the front of the list!",
            "th": "ต้องใช้อินเดกซ์ 0 สำหรับตำแหน่งแรกสุดค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Trim Tail When Moving",
        "qEn": "When `head != food` (no apple eaten this step), which list method removes the last tail block `snake....()`?",
        "qTh": "ในจังหวะเลื้อยปกติที่ยังไม่ได้กินแอปเปิล ต้องใช้คำสั่งใดตัดข้อหางตัวท้ายสุดออก?",
        "opts": [
          {
            "v": "pop",
            "lbl": "snake.pop()",
            "ok": true,
            "en": "Classic queue trick! pop() drops the last element so total length stays constant until an apple is eaten!",
            "th": "แม่นเป๊ะค่ะ! snake.pop() ตัดข้อหางท้ายสุดออก ทำให้ความยาวคงที่จนกว่าจะงับแอปเปิลได้"
          },
          {
            "v": "clear",
            "lbl": "snake.clear()",
            "ok": false,
            "en": "clear() deletes the ENTIRE snake instantly!",
            "th": "clear() จะลบตัวงูหายไปทั้งตัวเลยค่ะ!"
          },
          {
            "v": "sort",
            "lbl": "snake.sort()",
            "ok": false,
            "en": "sort() scrambles body coordinates!",
            "th": "sort() จะสลับพิกัดลำตัวงูมั่วและไม่ตัดหางค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Arena Width Limit",
        "qEn": "A `128`-pixel-wide OLED divided into `4`-pixel tiles gives `32` columns (`0..31`). Crash if `hx >= ...`:",
        "qTh": "จอความกว้าง `128` พิกเซล แบ่งช่องละ `4` พิกเซล ได้ `32` คอลัมน์ (`0..31`) งูจะชนขอบขวาเมื่อ `hx >= ...`:",
        "opts": [
          {
            "v": "32",
            "lbl": "32",
            "ok": true,
            "en": "Exact grid math! Columns 0..31 are valid; column 32 hits the right wall!",
            "th": "คำนวณพิกัดแม่นยำค่ะ! ช่อง 0..31 อยู่ในจอ พอแตะ 32 คือชนกำแพงขวา"
          },
          {
            "v": "2",
            "lbl": "2",
            "ok": false,
            "en": "2 shrinks the arena to an 8-pixel sliver!",
            "th": "ถ้าใส่ 2 สนามจะแคบเหลือแค่ 2 ช่องค่ะ"
          },
          {
            "v": "500",
            "lbl": "500",
            "ok": false,
            "en": "500 lets the snake wander off-screen invisible!",
            "th": "500 งูจะเลื้อยทะลุออกนอกจอหายไปเลยค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Imports Pin, ADC joystick, PWM audio, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, จอย ADC, เสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, random, time",
        "en": "Imports OLED driver, apple randomizer, and clock.",
        "th": "นำเข้าจอภาพ ตัวสุ่มตำแหน่งแอปเปิล และเวลา"
      },
      {
        "c": "jx = ADC(26); jy = ADC(27); buz = PWM(Pin(15))",
        "en": "Joystick X/Y on GP26/27 and arcade buzzer on GP15.",
        "th": "จอยสติ๊กแกน X/Y ที่ GP26/27 และลำโพงที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Opens 128×32 OLED arena (32×8 tiles).",
        "th": "เปิดสนามเกมบนจอ 128×32 (ตาราง 32×8 ช่อง)"
      },
      {
        "c": "snake = [(6,4),(5,4),(4,4)]; dx, dy = 1, 0; food = (18, 4)",
        "en": "Starts 3-tile snake moving right toward first apple!",
        "th": "เริ่มตัวงูยาว 3 ข้อ เลื้อยไปทางขวาหาแอปเปิลลูกแรก"
      },
      {
        "c": "while True:",
        "en": "Main arcade game loop!",
        "th": "ลูปเกมงูอาเขต!"
      },
      {
        "c": "    x, y = jx.read_u16(), jy.read_u16()",
        "en": "Reads live thumbstick deflection.",
        "th": "อ่านตำแหน่งโยกจอยสติ๊ก"
      },
      {
        "c": "    if x < 18000 and dx == 0: dx, dy = -1, 0",
        "en": "Steers Left (blocks 180° instant self-bite).",
        "th": "เลี้ยวซ้าย (ล็อกไม่ให้ถอยหลังทับคอตัวเองทันที)"
      },
      {
        "c": "    elif x > 48000 and dx == 0: dx, dy = 1, 0",
        "en": "Steers Right.",
        "th": "เลี้ยวขวา"
      },
      {
        "c": "    elif y < 18000 and dy == 0: dx, dy = 0, -1",
        "en": "Steers Up.",
        "th": "เลี้ยวขึ้นบน"
      },
      {
        "c": "    elif y > 48000 and dy == 0: dx, dy = 0, 1",
        "en": "Steers Down.",
        "th": "เลี้ยวลงล่าง"
      },
      {
        "c": "    hx, hy = snake[0][0] + dx, snake[0][1] + dy; head = (hx, hy)",
        "en": "Computes next head tile coordinate.",
        "th": "คำนวณช่องพิกัดถัดไปของหัวงู"
      },
      {
        "c": "    if hx < 0 or hx >= {{3}} or hy < 0 or hy >= 8 or head in snake:",
        "en": "Checks wall crash (32×8) or biting own body!",
        "th": "ตรวจว่าชนขอบสนาม 32×8 หรือชนหางตัวเองหรือไม่!",
        "cp": "cp3"
      },
      {
        "c": "        buz.freq(200); buz.duty_u16(25000); time.sleep_ms(350); buz.duty_u16(0)",
        "en": "Plays low crash buzz.",
        "th": "ส่งเสียงทุ้มแจ้งเตือนชน"
      },
      {
        "c": "        snake = [(6,4),(5,4),(4,4)]; dx, dy = 1, 0; continue",
        "en": "Respawns fresh 3-tile snake!",
        "th": "รีเซ็ตเริ่มเกมใหม่อัตโนมัติ"
      },
      {
        "c": "    snake.insert({{1}}, head)",
        "en": "Pushes new head onto the front of the snake!",
        "th": "เพิ่มหัวงูข้อใหม่ไว้หน้าสุด!",
        "cp": "cp1"
      },
      {
        "c": "    if head == food:",
        "en": "CHOMP! Snake ate the apple!",
        "th": "งับโดนแอปเปิลพอดี!"
      },
      {
        "c": "        buz.freq(1350); buz.duty_u16(22000); time.sleep_ms(55); buz.duty_u16(0)",
        "en": "Cheerful high chomp chirp!",
        "th": "ส่งเสียงงับผลไม้ใสกิ๊ง"
      },
      {
        "c": "        food = (random.randint(1, 30), random.randint(1, 6))",
        "en": "Spawns next random apple.",
        "th": "สุ่มเกิดแอปเปิลลูกถัดไป"
      },
      {
        "c": "    else: snake.{{2}}()",
        "en": "No apple eaten → drops last tail tile!",
        "th": "ถ้าไม่ได้กินแอปเปิล ให้ตัดข้อหางท้ายสุดออก!",
        "cp": "cp2"
      },
      {
        "c": "    oled.fill(0); oled.rect(food[0]*4, food[1]*4, 4, 4, 1)",
        "en": "Draws hollow 4×4 apple square.",
        "th": "วาดลูกแอปเปิลเป็นกรอบสี่เหลี่ยม"
      },
      {
        "c": "    for sx, sy in snake: oled.fill_rect(sx*4, sy*4, 3, 3, 1)",
        "en": "Draws segmented 3×3 snake body blocks!",
        "th": "วาดข้อลำตัวงูเรียงต่อกันครบทุกข้อ"
      },
      {
        "c": "    oled.show(); time.sleep_ms(135)",
        "en": "Renders crisp frame at ~7.4 steps/sec!",
        "th": "แสดงผลความเร็วลื่นกำลังสนุก!"
      }
    ],
    "states": {
      "aTop": "SLITHERING HUNT",
      "aScreen": "ooo>      [ ]  LEN:4",
      "aEn": "4-Way Joystick Control",
      "aTh": "โยกจอยเลี้ยวไล่งับแอปเปิล",
      "bTop": "APPLE CHOMPED!",
      "bScreen": "ooooooo>       LEN:8!",
      "bEn": "Tail Grows + Chime!",
      "bTh": "ตัวยาวขึ้น 1 ข้อ • ลุ้นทำสถิติ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Up/Down feels inverted on your joystick? Swap `-1` and `1` on lines 10–11 to match how you hold the stick!",
        "th": "ถ้าโยกขึ้น-ลงกลับด้านกับท่าจับจอยของคุณ สลับเลข `-1` กับ `1` ในบรรทัดที่ 10–11 ให้เข้ามือได้เลยค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Want Turbo Speed mode? Lower `time.sleep_ms(135)` dynamically as `len(snake)` grows (`max(55, 145 - len(snake)*5)`)!",
        "th": "อยากให้เกมเร้าใจขึ้น? ปรับเวลาหน่วงให้เร็วขึ้นตามความยาวงูได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Wrap-Around Portal Walls — Use `hx % 32` and `hy % 8` so slithering off the right edge teleports out the left!",
        "th": "เปลี่ยนขอบจอเป็นประตูมิติทะลุซ้ายโผล่ขวาด้วยเครื่องหมาย `%`!"
      },
      {
        "color": "green",
        "en": "2. RGB Length Bar (<span class=\"hl-en\">Box #12 Strip</span>) — Light 1 rainbow LED on your 8-LED strip for every apple eaten!",
        "th": "พ่วงแถบไฟ 8 ดวงเป็นหลอดสะสมแต้มแอปเปิลสีรุ้งข้างจอ!"
      },
      {
        "color": "amber",
        "en": "3. High-Score Splash — Show `\"SCORE: \" + str(len(snake)-3)` on the crash screen before respawning!",
        "th": "โชว์สรุปคะแนนแอปเปิลที่ทำได้บนหน้าจอก่อนเริ่มตาถัดไป!"
      }
    ]
  },
  {
    "id": "I-22",
    "level": "Intermediate",
    "coverPill": "Fader Brick Breakout",
    "titleEn": "Slide-Fader Brick Breakout Arcade!",
    "titleTh": "เกมรูดสไลเดอร์รับลูกบอลเด้งทุบกำแพงอิฐบนจอ OLED!",
    "theme": "oled-breakout",
    "oledPreview": "[###][###][###] * ===",
    "callout": "SMASH!",
    "introEn": "Play Atari's classic <span class=\"hl-en\">Breakout</span> (designed by Steve Wozniak &amp; Steve Jobs in 1976)! Glide your <span class=\"hl-en\">10K Linear Slide Fader (#20)</span> left and right to bounce the pixel ball up and smash all 16 overhead bricks on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "ย้อนรอยเกมอาร์เคดระดับตำนาน <span class=\"hl-th\">Breakout ทุบกำแพงอิฐ</span>! ใช้นิ้วรูด <span class=\"hl-th\">สไลเดอร์เฟดเดอร์ (#20)</span> เลื่อนไม้รับลูกบอลซ้าย-ขวาแบบ 1 ต่อ 1 เพื่อตีลูกบอลกลับขึ้นไปกะเทาะกำแพงอิฐทั้ง 16 ก้อนบนจอ <span class=\"hl-th\">OLED (#11)</span> ให้เกลี้ยง!",
    "buddyEn": "\"A linear slide potentiometer makes the ULTIMATE Breakout controller because finger position maps 1:1 to paddle X position on screen—zero lag!\"",
    "buddyTh": "\"สไลเดอร์แบบรูดแนวยาวคือจอยบังคับเกมตีอิฐที่สมบูรณ์แบบที่สุด เพราะตำแหน่งนิ้วมือที่เลื่อนซ้าย-ขวาตรงกับตำแหน่งไม้รับบอลบนหน้าจอแบบ 1 ต่อ 1 ทันใจไร้ดีเลย์!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">1:1 Linear Position Mapping</span> — Maps slider ADC `0..65535` directly onto paddle `px = 0..104`.",
        "th": "<span class=\"hl-th\">การแมปพิกัดแนวนอน 1 ต่อ 1</span> รูดสไลเดอร์ไปจุดไหน ไม้บนจอเลื่อนตามนิ้วไปจุดนั้นเป๊ะ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">2-Row Brick Array State</span> — Tracks 16 destructible bricks (`2 rows × 8 cols`) in a boolean list.",
        "th": "<span class=\"hl-th\">อาร์เรย์เก็บสถานะก้อนอิฐ 2 ชั้น</span> เช็กก้อนที่ถูกชนให้แตกหายไปทีละก้อนพร้อมเด้งลูกกลับ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Victory Wave Respawn</span> — Clearing all 16 bricks triggers a fanfare and spawns Wave 2!",
        "th": "<span class=\"hl-th\">ฉลองเคลียร์ด่านครบทุกก้อน</span> บรรเลงเพลงชัยชนะแล้วสร้างกำแพงด่านใหม่ต่อเนื่อง!"
      }
    ],
    "parts": [
      "b01",
      "b20",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Slide Fader #20",
      "inSub": "รูดไม้ซ้าย-ขวา 1:1",
      "mcuLabel": "Brick AABB Hitbox",
      "mcuSub": "เช็กชนอิฐ 16 ก้อน",
      "outLabel": "128×32 OLED + SFX",
      "outSub": "อิฐแตก + เสียงเด้ง!",
      "formula": "px = (fader * 104) // 65535  •  Hit Brick[i]: bricks[i]=0; vy=-vy"
    },
    "conceptEn": "Place your Slide Fader (#20) horizontally right below the OLED so sliding your thumb left/right lines up visually with the glowing paddle!",
    "conceptTh": "วางโมดูลสไลเดอร์ (#20) ตามแนวนอนไว้ด้านหน้าจอ OLED เวลารูดนิ้วซ้าย-ขวาจะตรงกับทิศของไม้รับบอลบนจอเหมือนเล่นตู้เกมจริง!",
    "gogglesEn": "Wire Slide Fader (#20) `VCC → 3V3`, `GND → GND`, and `OTA/OUT → GP26`!",
    "gogglesTh": "ต่อสายไฟสไลเดอร์ `VCC → 3V3`, `GND → GND` และขาสัญญาณ `OTA/OUT → GP26` นะคะ!",
    "sim": {
      "labelEn": "Slide Fader Paddle X Position (0 – 104 px):",
      "labelTh": "ลองรูดสไลเดอร์เลื่อนไม้ไปรับลูกบอลที่กำลังตกลงมาที่ X = 68:",
      "min": 0,
      "max": 104,
      "init": 60,
      "unit": "px",
      "cut": 50,
      "op": ">=",
      "btnA": "🧱 Sweet-Spot Catch! (X=60)",
      "valA": 60,
      "btnB": "💨 Far Left Miss (X=10)",
      "valB": 10,
      "alertTxt": "PADDLE REBOUND! Ball Launched Up Into Brick Wall!",
      "safeTxt": "Paddle Positioned Left • Slide Right To Catch Ball!"
    },
    "hookupModules": [
      {
        "name": "SLIDE FADER #20",
        "pin": "OUT → GP26",
        "picoPin": "GP26",
        "color": "#f43f5e"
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
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● SLIDE FADER (#20): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OTA (Signal) → <span class=\"pin-hl\">GP26</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● ARCADE BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Max Paddle X",
        "qEn": "Screen width is `128` px and our paddle is `24` px wide (`128 - 24 = 104`). Scale `fader.read_u16()` by `... // 65535`:",
        "qTh": "จอกว้าง `128` พิกเซล ไม้ยาว `24` พิกเซล (`128 - 24 = 104`) ต้องคูณค่าสไลเดอร์ด้วยเลขใดเพื่อไม่ให้ไม้หลุดขอบขวา?",
        "opts": [
          {
            "v": "104",
            "lbl": "104",
            "ok": true,
            "en": "Pixel-perfect! At px = 104, the 24-px paddle touches x = 128 cleanly!",
            "th": "พอดีเป๊ะระดับพิกเซลค่ะ! ที่ px=104 ปลายไม้ยาว 24 พิกเซลจะชนขอบขวา 128 พอดี"
          },
          {
            "v": "500",
            "lbl": "500",
            "ok": false,
            "en": "500 sends the paddle flying 370 pixels off-screen!",
            "th": "500 ไม้จะหลุดหายออกนอกจอไปไกลเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 freezes the paddle stuck on the left wall!",
            "th": "คูณ 0 ไม้จะขยับไม่ได้เลยค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Destroy Hit Brick",
        "qEn": "When the ball hits active brick `i` (`bricks[i] == 1`), set `bricks[i] = ...` so it disappears!",
        "qTh": "เมื่อลูกบอลพุ่งชนก้อนอิฐลำดับที่ `i` ต้องเปลี่ยนค่า `bricks[i]` เป็นเลขใดเพื่อให้ก้อนอิฐแตกหายไป?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "SMASH! Setting bricks[i] = 0 removes that brick from the wall!",
            "th": "ตู้ม! เปลี่ยนเป็น 0 ก้อนอิฐนั้นจะแตกสลายหายไปจากจอทันทีค่ะ"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 leaves the brick indestructible forever!",
            "th": "ถ้าคงเป็น 1 อิฐจะไม่มีวันแตกเลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "99 is truthy in Python, so the brick would still draw!",
            "th": "99 ใน Python ยังถือว่าเป็นจริง อิฐจะไม่หายไปค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • All Bricks Cleared?",
        "qEn": "Check if every brick is `0` by testing `if sum(bricks) == ...:` to launch a fresh wall!",
        "qTh": "ตรวจว่าทุบอิฐแตกหมดเกลี้ยงทั้ง 16 ก้อนแล้วหรือยัง ด้วยการเช็กผลรวม `sum(bricks) == ...`:",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Level cleared! When all 16 entries are 0, sum(bricks) == 0!",
            "th": "เคลียร์ด่านสำเร็จค่ะ! เมื่อทุกช่องเป็น 0 ผลรวม sum(bricks) จะเท่ากับ 0 เป๊ะ"
          },
          {
            "v": "16",
            "lbl": "16",
            "ok": false,
            "en": "16 is a brand-new untouched wall!",
            "th": "16 คือตอนเริ่มเกมที่อิฐยังอยู่ครบทุกก้อนค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "0/1 sums can never be -1!",
            "th": "ผลรวมของ 0 กับ 1 ไม่มีทางติดลบค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Imports Pin, ADC slide fader, PWM sound, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, สไลเดอร์ ADC, เสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED driver and frame timer.",
        "th": "นำเข้าไดรเวอร์จอ OLED และเวลา"
      },
      {
        "c": "fader = ADC(26); buz = PWM(Pin(15))",
        "en": "Linear slide fader on GP26 and SFX buzzer on GP15.",
        "th": "สไลเดอร์รับบอลที่ GP26 และลำโพงเอฟเฟกต์ที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 Breakout stadium.",
        "th": "สนามเกมทุบอิฐขนาด 128×32"
      },
      {
        "c": "bricks = [1]*16; bx, by, vx, vy = 64, 20, 3, -2",
        "en": "16 intact bricks (2 rows × 8 cols) + ball launching up!",
        "th": "สร้างกำแพงอิฐ 16 ก้อน (2 แถว × 8 คอลัมน์) พร้อมลูกบอล"
      },
      {
        "c": "while True:",
        "en": "60-style arcade physics loop!",
        "th": "ลูปคำนวณฟิสิกส์ลูกบอลและไม้รับ!"
      },
      {
        "c": "    px = (fader.read_u16() * {{1}}) // 65535",
        "en": "Maps slide fader 1:1 to paddle X (0..104)!",
        "th": "แปลงตำแหน่งรูดสไลเดอร์เป็นพิกัดไม้รับบอล 0..104!",
        "cp": "cp1"
      },
      {
        "c": "    bx += vx; by += vy",
        "en": "Advances ball position.",
        "th": "ขยับลูกบอลตามความเร็ว"
      },
      {
        "c": "    if bx <= 2 or bx >= 125: vx = -vx",
        "en": "Bounces off left and right walls.",
        "th": "สะท้อนกำแพงซ้ายและขวา"
      },
      {
        "c": "    if by <= 2: vy = -vy",
        "en": "Bounces off top ceiling.",
        "th": "สะท้อนเพดานด้านบน"
      },
      {
        "c": "    if by >= 27 and px - 2 <= bx <= px + 26 and vy > 0:",
        "en": "Ball caught by 24-px slide paddle!",
        "th": "ไม้รับลูกบอลไว้ได้ทัน!"
      },
      {
        "c": "        vy = -vy; buz.freq(900); buz.duty_u16(18000); time.sleep_ms(18); buz.duty_u16(0)",
        "en": "Rebounds upward with paddle ping!",
        "th": "ตีลูกเด้งกลับขึ้นไปพร้อมเสียงปิ๊ง"
      },
      {
        "c": "    elif by > 31: bx, by, vy = px + 12, 24, -2",
        "en": "Missed ball → serves fresh ball from your paddle!",
        "th": "รับพลาด → เสิร์ฟลูกใหม่จากหน้าไม้ให้เล่นต่อทันที"
      },
      {
        "c": "    for i in range(16):",
        "en": "Checks collision against all 16 bricks.",
        "th": "วนตรวจการชนก้อนอิฐทั้ง 16 ก้อน"
      },
      {
        "c": "        rx, ry = (i % 8) * 16, (i // 8) * 6",
        "en": "Brick i top-left coordinate (14×4 px bricks).",
        "th": "คำนวณพิกัดมุมซ้ายบนของอิฐก้อนที่ i"
      },
      {
        "c": "        if bricks[i] and rx <= bx <= rx + 15 and ry <= by <= ry + 5:",
        "en": "Direct hit on an intact brick!",
        "th": "ลูกบอลพุ่งชนก้อนอิฐเต็ม ๆ!"
      },
      {
        "c": "            bricks[i] = {{2}}; vy = -vy",
        "en": "Smashes brick to 0 and bounces ball!",
        "th": "ทำลายก้อนอิฐเป็น 0 แล้วเด้งลูกกลับ!",
        "cp": "cp2"
      },
      {
        "c": "            buz.freq(1450); buz.duty_u16(20000); time.sleep_ms(22); buz.duty_u16(0); break",
        "en": "Plays crisp brick-shatterpop!",
        "th": "ส่งเสียงอิฐแตก"
      },
      {
        "c": "    if sum(bricks) == {{3}}: bricks = [1]*16",
        "en": "All 16 bricks cleared! Respawns next wave!",
        "th": "ทุบเกลี้ยงครบ 16 ก้อน! สร้างกำแพงด่านใหม่ทันที!",
        "cp": "cp3"
      },
      {
        "c": "    oled.fill(0); oled.fill_rect(px, 29, 24, 3, 1); oled.fill_rect(bx-1, by-1, 3, 3, 1)",
        "en": "Draws 24×3 paddle and 3×3 ball.",
        "th": "วาดไม้รับบอลและลูกบอล"
      },
      {
        "c": "    for i in range(16):",
        "en": "Draws remaining bricks.",
        "th": "วาดก้อนอิฐที่ยังเหลืออยู่"
      },
      {
        "c": "        if bricks[i]: oled.fill_rect((i%8)*16 + 1, (i//8)*6 + 1, 14, 4, 1)",
        "en": "Draws crisp 14×4 brick tile.",
        "th": "วาดบล็อกอิฐขนาด 14×4 พิกเซล"
      },
      {
        "c": "    oled.show(); time.sleep_ms(22)",
        "en": "Smooth 45 FPS arcade refresh!",
        "th": "แสดงผลลื่นไหล 45 เฟรมต่อวินาที!"
      }
    ],
    "states": {
      "aTop": "SLIDING TO CATCH",
      "aScreen": "[##][##][##]  *  [====]",
      "aEn": "1:1 Linear Fader Control",
      "aTh": "รูดสไลเดอร์รับลูกแม่นยำ",
      "bTop": "BRICK SMASHED!",
      "bScreen": "[##]    [##]     [====]",
      "bEn": "1450 Hz Pop + Rebound!",
      "bTh": "กะเทาะกำแพงอิฐแตกทีละก้อน!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Paddle moves opposite to your hand slide? Flip the two outer `3V3` and `GND` wires on Slide Fader (#20)!",
        "th": "ถ้ารูดขวาแล้วไม้บนจอเลื่อนไปซ้าย แค่สลับสายไฟขั้ว `3V3` กับ `GND` ของสไลเดอร์ (#20) ทิศจะตรงกับมือทันทีค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Want angled trick shots? Set `vx = (bx - (px + 12)) // 3` on paddle hit so edge hits rebound sharply!",
        "th": "อยากตบลูกเฉียงตัดมุม? คำนวณความเร็ว `vx` จากจุดกระทบขอบไม้ซ้าย/ขวาเหมือนเกมตู้จริงได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 3-Row Rainbow Wall — Add a 3rd row (`24` bricks) and speed up the ball on each cleared wave!",
        "th": "เพิ่มกำแพงอิฐเป็น 3 ชั้น 24 ก้อน และเร่งความเร็วลูกบอลขึ้นทุกด่าน!"
      },
      {
        "color": "green",
        "en": "2. Lives Counter (<span class=\"hl-en\">Box #12 Strip</span>) — Light 3 green heart LEDs and lose 1 LED each time you miss!",
        "th": "ใช้แถบไฟแสดงพลังชีวิต 3 ดวง ดับลงทีละดวงเมื่อรับลูกพลาด!"
      },
      {
        "color": "amber",
        "en": "3. Laser Power-Up (<span class=\"hl-en\">Box #18 Button</span>) — Tap the Arcade Button to fire a vertical pixel beam from your paddle!",
        "th": "ต่อปุ่มอาเขตไว้กดยิงลำแสงเลเซอร์จากกลางไม้ขึ้นไปเจาะอิฐ!"
      }
    ]
  },
  {
    "id": "I-23",
    "level": "Intermediate",
    "coverPill": "Arcade Flappy Flyer",
    "titleEn": "Arcade-Button Flappy Bird Gravity Flyer!",
    "titleTh": "เกมกดปุ่มอาเขตกระพือปีกบินลอดท่อจำลองแรงโน้มถ่วง!",
    "theme": "flappy-arcade",
    "oledPreview": "SCORE:14  (o)>  || ||",
    "callout": "FLAP!",
    "introEn": "Feel real Newtonian gravity (`vy += 1`) at your fingertips! Tap your big glowing <span class=\"hl-en\">Arcade Dome Button (#18)</span> to give your pixel bird an upward velocity impulse (`vy = -4`) and thread moving pipe gaps across <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "สัมผัสกฎแรงโน้มถ่วงของนิวตันด้วยปลายนิ้ว! ตบ <span class=\"hl-th\">ปุ่มกดอาเขตมีไฟ (#18)</span> เพื่อส่งแรงพยุงปีก (`vy = -4`) พาเจ้านกพิกเซลเหินลอดช่องว่างระหว่างเสาท่อที่เคลื่อนเข้ามาบนจอ <span class=\"hl-th\">OLED (#11)</span> สะสมคะแนนทะลุสถิติ!",
    "buddyEn": "\"Why does Flappy Bird feel so bouncy and lifelike? Because tapping doesn't teleport Y upward—it sets upward VELOCITY `vy = -4`, while gravity adds `+1` every frame to curve a smooth parabola!\"",
    "buddyTh": "\"ทำไมจังหวะกระโดดของเกม Flappy Bird ถึงดูเด้งโค้งเป็นธรรมชาติ? เพราะเวลากดปุ่ม เราไม่ได้บวกตำแหน่ง Y ตรง ๆ แต่เราเซตความเร็วพุ่งขึ้น `vy = -4` แล้วปล่อยให้แรงโน้มถ่วงดึงลง `+1` ทุกเฟรม เกิดเป็นวิถีโค้งพาราโบลาสมจริง!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Parabolic Gravity Kinematics</span> — `vy += 1; by += vy` integrates acceleration into smooth motion.",
        "th": "<span class=\"hl-th\">จลนศาสตร์วิถีโค้งแรงโน้มถ่วง</span> บวกความเร่งเข้ากับความเร็วทุกเฟรมให้การร่วงและเหินนุ่มนวล"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Scrolling Pipe Gap Obstacle</span> — Randomizes safe gap center `gy` on each pipe pass.",
        "th": "<span class=\"hl-th\">สิ่งกีดขวางท่อเลื่อนสุ่มความสูงช่องว่าง</span> สุ่มระดับช่องลอดใหม่ทุกครั้งที่บินพ้นเสา"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Dome LED Wing Flash</span> — Pulses the Arcade Dome LED bright every time your bird flaps!",
        "th": "<span class=\"hl-th\">ไฟโดมปุ่มอาเขตสว่างตามจังหวะกระพือปีก</span> กดกระพือปีกทีไรไฟปุ่มสว่างวาบพร้อมเสียงวิ้ด!"
      }
    ],
    "parts": [
      "b01",
      "b18",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Arcade Button #18",
      "inSub": "กดส่งแรงกระพือปีก",
      "mcuLabel": "vy += 1; by += vy",
      "mcuSub": "ฟิสิกส์แรงโน้มถ่วง",
      "outLabel": "OLED Pipes + SFX",
      "outSub": "บินลอดท่อ + นับแต้ม!",
      "formula": "Flap: vy = -4  •  Each Frame: vy = min(4, vy + 1); by += vy"
    },
    "conceptEn": "Watch the score tick up `+1` with a cheerful coin ding every time a pipe scrolls safely behind your bird (`px < 0`)!",
    "conceptTh": "ทุกครั้งที่ประคองเจ้านกบินลอดช่องว่างท่อพ้นขอบซ้ายไปได้ คะแนนจะบวกเพิ่ม `+1` พร้อมเสียงเหรียญติ๊งชวนลุ้นระทึก!",
    "gogglesEn": "Wire Arcade Switch to `GP14` & `GND`, and Arcade Dome LED `+` → `GP16` (its internal resistor protects the LED, or add `220Ω` in series)!",
    "gogglesTh": "ต่อขาสวิตช์ปุ่มอาเขตเข้า `GP14` กับ `GND` และต่อขั้วไฟ LED ใต้ฝาปุ่มเข้า `GP16` กับ `GND` ได้เลยค่ะ!",
    "sim": {
      "labelEn": "Test Bird Altitude Y Through Pipe Gap (Gap = 8..24 px):",
      "labelTh": "ลองเลื่อนความสูงเจ้านก (Y = 0..31) ให้บินลอดช่องว่างท่อที่เปิดอยู่ช่วง Y = 8..24:",
      "min": 0,
      "max": 31,
      "init": 16,
      "unit": "px",
      "cut": 24,
      "op": "<=",
      "btnA": "🐦 Clean Center Glide (Y=16)",
      "valA": 16,
      "btnB": "💥 Clipped Lower Pipe! (Y=29)",
      "valB": 29,
      "alertTxt": "SAFE GLIDE THROUGH GAP! +1 Point Ding!",
      "safeTxt": "PIPE COLLISION (Y > 24)! Respawning At Score 0!"
    },
    "hookupModules": [
      {
        "name": "ARCADE BTN #18",
        "pin": "SW:14 LED:16",
        "picoPin": "GP14/16",
        "color": "#f43f5e"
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
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● ARCADE DOME (#18): Switch → <span class=\"pin-hl\">GP14</span> &amp; GND | LED+ → <span class=\"pin-hl\">GP16</span>, LED– → GND"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● FLAP BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Upward Flap Impulse",
        "qEn": "On OLED screens, `Y = 0` is at the TOP! To launch the bird <span class=\"hl-en\">upward</span> when the button is pressed, set `vy = ...`:",
        "qTh": "พิกัดจอคอมพิวเตอร์ `Y = 0` อยู่ด้านบนสุด! ถ้าต้องการส่งแรงให้เจ้านกพุ่ง <span class=\"hl-th\">ขึ้นข้างบน</span> ต้องตั้งความเร็ว `vy` เป็นค่าใด?",
        "opts": [
          {
            "v": "-3",
            "lbl": "-3",
            "ok": true,
            "en": "Spot on! Negative vy decreases Y, propelling our bird toward the top of the sky!",
            "th": "ถูกต้องค่ะ! ความเร็วติดลบจะลดค่า Y พาเจ้านกเหินขึ้นสู่ท้องฟ้าด้านบน"
          },
          {
            "v": "25",
            "lbl": "25",
            "ok": false,
            "en": "+25 slams the bird straight down into the ground!",
            "th": "+25 จะพุ่งดิ่งลงพื้นข้างล่างทันทีค่ะ!"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 gives zero upward lift!",
            "th": "0 จะไม่มีแรงยกตัวขึ้นเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Downward Gravity Pull",
        "qEn": "Every frame, gravity pulls the bird downward by adding `+1` to velocity (`vy = min(3, vy + ...)`):",
        "qTh": "ในทุก ๆ เฟรม แรงโน้มถ่วงจะดึงเจ้านกลงล่างด้วยการบวกความเร่งลงเพิ่มทีละเท่าไหร่?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Smooth parabolic flight! vy climbs -3 → -2 → -1 → 0 (peak!) → +1 → +2 → +3!",
            "th": "วิถีโค้งสวยงามค่ะ! ความเร็วไล่จาก -3 จนถึงจุดสูงสุด 0 แล้วค่อยตกลง +1, +2, +3"
          },
          {
            "v": "-10",
            "lbl": "-10",
            "ok": false,
            "en": "-10 is anti-gravity—the bird would rocket off the ceiling!",
            "th": "-10 นกจะลอยติดเพดานไม่ตกลงมาเลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "min(3, ...) caps terminal velocity, but +1 gives natural hang-time!",
            "th": "ต้องบวกทีละ 1 เพื่อให้มีจังหวะลอยตัวกลางอากาศค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Scroll Pipe Left",
        "qEn": "Scroll the pipe from right (`128`) toward the bird on the left (`24`) by subtracting `4` pixels (`px -= ...`):",
        "qTh": "เลื่อนเสาท่อจากฝั่งขวาเข้ามาหาเจ้านกทางฝั่งซ้าย ต้องลบพิกัด `px` ลงเฟรมละกี่พิกเซล?",
        "opts": [
          {
            "v": "4",
            "lbl": "4",
            "ok": true,
            "en": "Crisp arcade scroll speed! Pipe crosses the 128-px sky in 32 frames.",
            "th": "ความเร็วเลื่อนฉากกำลังสนุกเลยค่ะ! ท่อเคลื่อนจากขวาไปซ้ายอย่างลื่นไหล"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 freezes the pipe motionless on the right edge!",
            "th": "ลบ 0 ท่อจะหยุดนิ่งไม่เลื่อนเข้ามาเลยค่ะ"
          },
          {
            "v": "-8",
            "lbl": "-8",
            "ok": false,
            "en": "Subtracting -8 moves the pipe backwards off the right!",
            "th": "ลบด้วยค่าติดลบท่อจะถอยหลังหนีออกนอกจอค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM audio, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, random, time",
        "en": "Imports OLED driver, pipe-gap randomizer, and clock.",
        "th": "นำเข้าจอภาพ ตัวสุ่มช่องท่อ และเวลา"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP); led = Pin(16, Pin.OUT)",
        "en": "Arcade switch on GP14 and Dome LED on GP16.",
        "th": "สวิตช์ปุ่มอาเขตที่ GP14 และไฟโดมที่ GP16"
      },
      {
        "c": "buz = PWM(Pin(15)); oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Buzzer on GP15 and 128×32 sky screen.",
        "th": "ลำโพงที่ GP15 และหน้าจอท้องฟ้า 128×32"
      },
      {
        "c": "by, vy, px, gy, sc, prev = 14, 0, 124, 9, 0, 1",
        "en": "Bird Y=14, pipe X=124, 15-px gap top gy=9, score=0.",
        "th": "ตั้งค่าเริ่มต้นเจ้านก เสาต้นแรก ช่องลอดกว้าง 15 พิกเซล และคะแนน"
      },
      {
        "c": "while True:",
        "en": "Flappy physics & pipe scroll loop!",
        "th": "ลูปฟิสิกส์แรงโน้มถ่วงและท่อเลื่อน!"
      },
      {
        "c": "    b = btn.value()",
        "en": "Reads arcade button state.",
        "th": "อ่านค่าการกดปุ่มอาเขต"
      },
      {
        "c": "    if b == 0 and prev == 1:",
        "en": "Fresh button tap! Flap wings!",
        "th": "จังหวะกดปุ่มใหม่! กระพือปีกบินขึ้น!"
      },
      {
        "c": "        vy = {{1}}; led.high(); buz.freq(1100); buz.duty_u16(18000)",
        "en": "Gives upward velocity -3 + lights dome LED!",
        "th": "ส่งความเร็วพุ่งขึ้น -3 พร้อมเปิดไฟปุ่มสว่าง!",
        "cp": "cp1"
      },
      {
        "c": "    else: led.low(); buz.duty_u16(0)",
        "en": "Releases flap LED & chirp.",
        "th": "ปิดไฟจังหวะกระพือปีก"
      },
      {
        "c": "    prev = b; vy = min(3, vy + {{2}}); by += vy",
        "en": "Applies downward gravity +1 (terminal velocity +3)!",
        "th": "ดึงลงด้วยแรงโน้มถ่วง +1 ทุกเฟรม!",
        "cp": "cp2"
      },
      {
        "c": "    px -= {{3}}",
        "en": "Scrolls pipe 4 pixels left!",
        "th": "เลื่อนเสาท่อเข้ามาทางซ้าย 4 พิกเซล!",
        "cp": "cp3"
      },
      {
        "c": "    if px < -10:",
        "en": "Pipe cleared behind bird! Score +1!",
        "th": "บินพ้นเสาท่อสำเร็จ! บวกคะแนน +1!"
      },
      {
        "c": "        px = 124; gy = random.randint(4, 14); sc += 1",
        "en": "Spawns next pipe with random gap height.",
        "th": "สุ่มความสูงช่องว่างของเสาต้นถัดไป"
      },
      {
        "c": "        buz.freq(1650); buz.duty_u16(20000); time.sleep_ms(30); buz.duty_u16(0)",
        "en": "Plays crisp score-point ding!",
        "th": "ส่งเสียงติ๊งได้แต้ม"
      },
      {
        "c": "    if by < 0 or by > 28 or (18 <= px <= 30 and not (gy <= by <= gy + 13)):",
        "en": "Checks ceiling/ground hit or clipping upper/lower pipe!",
        "th": "เช็กว่าชนเพดาน พื้น หรือชนขอบท่อบน-ล่างหรือไม่!"
      },
      {
        "c": "        buz.freq(220); buz.duty_u16(24000); time.sleep_ms(300); buz.duty_u16(0)",
        "en": "Crash buzz!",
        "th": "เสียงเตือนชนท่อ"
      },
      {
        "c": "        by, vy, px, sc = 14, 0, 124, 0",
        "en": "Resets bird and score for instant retry!",
        "th": "รีเซ็ตเริ่มบินรอบใหม่ทันที"
      },
      {
        "c": "    oled.fill(0); oled.fill_rect(24, by, 5, 4, 1)",
        "en": "Draws 5×4 pixel flyer at X=24.",
        "th": "วาดตัวนกพิกเซลที่ X=24"
      },
      {
        "c": "    oled.fill_rect(px, 0, 10, gy, 1); oled.fill_rect(px, gy+17, 10, 32, 1)",
        "en": "Draws top pipe & bottom pipe leaving a 17-px gap!",
        "th": "วาดท่อบนและท่อล่างเว้นช่องลอด 17 พิกเซล"
      },
      {
        "c": "    oled.text(str(sc), 2, 2); oled.show(); time.sleep_ms(55)",
        "en": "Draws live score in top-left corner!",
        "th": "โชว์ตัวเลขคะแนนสดมุมซ้ายบน!"
      }
    ],
    "states": {
      "aTop": "TIMING THE FLAP",
      "aScreen": "7   [o]    ||   ||",
      "aEn": "Gravity Curves Flight",
      "aTh": "กะจังหวะตบปุ่มประคองเพดานบิน",
      "bTop": "THREADED THE GAP!",
      "bScreen": "8       || [o]  ||",
      "bEn": "1650 Hz Ding + Score +1!",
      "bTh": "ลอดท่อพ้น • บวกคะแนนสะสม!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Holding the button doesn't keep climbing? That's by design (`b == 0 and prev == 1`)—tap rhythmically to flap wings!",
        "th": "โค้ดเช็กขอบขาลง (`b==0 and prev==1`) เพื่อให้กดย้ำเป็นจังหวะกระพือปีกจริง ไม่พุ่งติดเพดานตอนเผลอกดแช่ค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Want wider training gaps first? Change `gy + 17` on line 20 to `gy + 20`!",
        "th": "หากอยากซ้อมบินกับช่องท่อที่กว้างขึ้น เปลี่ยนเลข `gy+17` ในบรรทัดที่ 20 เป็น `gy+20` ได้เลยค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Touchless Hand-Flap Mode (<span class=\"hl-en\">Box #10 IR</span>) — Wave your hand over the IR sensor to flap without touching any button!",
        "th": "เปลี่ยนปุ่มกดเป็นเซนเซอร์ <span class=\"hl-th\">IR Box #10</span> โบกมือกระพือปีกกลางอากาศแบบไร้สัมผัส!"
      },
      {
        "color": "green",
        "en": "2. Day-to-Night Sky Cycle — Call `oled.invert(sc // 5 % 2)` so the sky turns bright white every 5 pipes!",
        "th": "สลับสีท้องฟ้ากลางวัน-กลางคืนอัตโนมัติทุก ๆ 5 คะแนนด้วย `oled.invert()`!"
      },
      {
        "color": "amber",
        "en": "3. Best Record Trophy — Track `best = max(best, sc)` and display `\"HI:\" + str(best)`!",
        "th": "บันทึกสถิติคะแนนสูงสุด `HI` ไว้ท้าดวลกับคนในบ้าน!"
      }
    ]
  },
  {
    "id": "I-24",
    "level": "Intermediate",
    "coverPill": "Cactus-Jump Runner",
    "titleEn": "Chrome-Style Cactus-Jump Endless Runner!",
    "titleTh": "เกมไดโนเสาร์กระโดดข้ามกระบองเพชรวิ่งไม่รู้จบบนจอ OLED!",
    "theme": "dino-runner",
    "oledPreview": "HI:0420  [R]   _psi_",
    "callout": "JUMP!",
    "introEn": "Turn offline browser boredom into hardware glory! Hit your <span class=\"hl-en\">Jump Pushbutton (#03)</span> to leap your pixel T-Rex over speeding desert cacti on <span class=\"hl-en\">OLED (#11)</span> as the terrain accelerates!",
    "introTh": "ยกเกมไดโนเสาร์กระโดดข้ามกระบองเพชรสุดฮิตมาไว้บนบอร์ดทดลอง! กด <span class=\"hl-th\">ปุ่มกระโดด (#03)</span> พาเจ้าไดโนเสาร์พิกเซลสปริงตัวลอยข้ามต้นกระบองเพชรทะเลทรายที่วิ่งเร็วขึ้นเรื่อย ๆ บนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Unlike Flappy Bird where you can flap mid-air forever, a ground runner only lets you jump when `on_ground` (`dy == 20`)—that's called a Grounded State Check!\"",
    "buddyTh": "\"ความต่างสำคัญจากเกมนกบินคือ นักวิ่งบนพื้นดินจะกดกระโดดได้เฉพาะตอนที่เท้าแตะพื้นแล้วเท่านั้น (`dy == 20`) ในวงการสร้างเกมเรียกว่า Grounded State Check ป้องกันการกระโดดซ้อนกลางอากาศ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Grounded Jump Gate</span> — Allows jump impulse `vy = -6` strictly when feet touch ground `dy == 20`.",
        "th": "<span class=\"hl-th\">ล็อกจังหวะกระโดดเมื่อเท้าแตะพื้น</span> ป้องกันการกดกระโดดลอยค้างกลางอากาศ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Progressive Speed Ramp</span> — Cacti scroll faster as your distance score climbs!",
        "th": "<span class=\"hl-th\">ความเร็วไต่ระดับตามระยะทาง</span> ยิ่งวิ่งไปได้ไกล ต้นกระบองเพชรยิ่งพุ่งเข้ามาเร็วขึ้นท้าทายฝีมือ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Bounding-Box Hit Detection</span> — Clean overlap test between runner X/Y and cactus!",
        "th": "<span class=\"hl-th\">การเช็กกรอบชนสี่เหลี่ยม</span> คำนวณแม่นยำว่าเท้าพ้นยอดหนามกระบองเพชรหรือไม่!"
      }
    ],
    "parts": [
      "b01",
      "b03",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Jump Button #03",
      "inSub": "กดกระโดดตอนแตะพื้น",
      "mcuLabel": "Grounded + Gravity",
      "mcuSub": "โดดโค้ง + เร่งความเร็ว",
      "outLabel": "OLED Desert + SFX",
      "outSub": "วิ่งข้ามหนาม + สกอร์!",
      "formula": "If btn==0 and dy==20: vy = -6  •  speed = 4 + score // 150"
    },
    "conceptEn": "Watch your distance odometer climb `0010, 0020, 0030...` and listen for the milestone fanfare chirp every `100` meters!",
    "conceptTh": "ดูเลขไมล์ระยะทางวิ่งเพิ่มขึ้นเรื่อย ๆ บนมุมขวาบนของจอ และฟังเสียงติ๊งฉลองทุกครั้งที่วิ่งทะลุครบทุก `100` เมตร!",
    "gogglesEn": "Wire Pushbutton (#03) across `GP14` and `GND`—internal `Pin.PULL_UP` gives crisp zero-resistor jumping!",
    "gogglesTh": "เสียบปุ่มกด (#03) เข้าขา `GP14` กับ `GND` ใช้ตัวต้านทาน `PULL_UP` ภายในชิป กดสปริงนิ้วได้ฉับไวทันที!",
    "sim": {
      "labelEn": "Time Your Jump Distance Before Cactus (0 – 45 px away):",
      "labelTh": "ลองเลื่อนระยะห่างก่อนถึงต้นกระบองเพชรเพื่อกะจังหวะกดกระโดด:",
      "min": 0,
      "max": 45,
      "init": 18,
      "unit": "px",
      "cut": 26,
      "op": "<=",
      "btnA": "🦖 Perfect Leap Window! (16 px)",
      "valA": 16,
      "btnB": "⏳ Too Early Jump (40 px)",
      "valB": 40,
      "alertTxt": "CLEAN HURDLE! Dino Soars Over Cactus + Score Climbing!",
      "safeTxt": "Too Early — Wait Until Cactus Approaches Within 26 px!"
    },
    "hookupModules": [
      {
        "name": "JUMP BTN #03",
        "pin": "LEG → GP14",
        "picoPin": "GP14",
        "color": "#22c55e"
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
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-green",
        "txt": "● JUMP BUTTON (#03): Leg 1 → <span class=\"pin-hl\">GP14</span> | Leg 2 → Blue GND Rail"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● RETRO BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Grounded Check",
        "qEn": "Ground level is `dy == 20`. Only trigger a jump (`vy = -6`) when `btn.value() == 0 and dy == ...`:",
        "qTh": "ระดับพื้นทรายอยู่ที่ `dy == 20` ต้องเช็กเงื่อนไข `dy == ...` เพื่อให้กระโดดได้เฉพาะตอนเท้าแตะพื้น?",
        "opts": [
          {
            "v": "20",
            "lbl": "20",
            "ok": true,
            "en": "Authentic runner physics! No infinite mid-air double-jumps!",
            "th": "ฟิสิกส์เกมวิ่งสมจริงเป๊ะค่ะ! ต้องลงแตะพื้น 20 ก่อนจึงจะสปริงตัวรอบใหม่ได้"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "dy == 0 is up at the ceiling, so you could never jump from the ground!",
            "th": "0 คือเพดานบนสุด จะกดกระโดดจากพื้นไม่ได้เลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "dy never reaches 99!",
            "th": "dy ไม่เคยถึง 99 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Land on Desert Floor",
        "qEn": "After gravity pulls `dy += vy`, clamp the dino so it never sinks below ground `20` (`if dy > 20: dy = ...; vy = 0`):",
        "qTh": "เมื่อตกลงมาถึงพื้นแล้ว ต้องล็อกค่า `dy = ...` ไม่ให้ตัวละครจมทะลุพื้นทรายลงไปข้างล่าง?",
        "opts": [
          {
            "v": "20",
            "lbl": "20",
            "ok": true,
            "en": "Solid desert floor! Feet land right on the y=28 ground line (20 + 8 px tall).",
            "th": "ถูกต้องค่ะ! ล็อกไว้ที่ 20 เท้าของไดโนเสาร์สูง 8 พิกเซลจะเหยียบเส้นพื้น y=28 พอดีเป๊ะ"
          },
          {
            "v": "90",
            "lbl": "90",
            "ok": false,
            "en": "90 drops the dino way below the bottom of the screen!",
            "th": "90 ตัวละครจะหล่นจมหายทะลุจอเลยค่ะ"
          },
          {
            "v": "2",
            "lbl": "2",
            "ok": false,
            "en": "2 pins the dino stuck up in the sky!",
            "th": "2 จะลอยค้างอยู่บนฟ้าค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Progressive Speed Boost",
        "qEn": "Start cactus speed at `4` px/frame and add `+1` speed every 150 points (`spd = 4 + sc // ...`):",
        "qTh": "เริ่มความเร็วที่ `4` และเร่งความเร็วขึ้น `+1` ทุก ๆ `150` คะแนนด้วย `sc // ...`:",
        "opts": [
          {
            "v": "150",
            "lbl": "150",
            "ok": true,
            "en": "Awesome pacing! Smoothly ramps from 4 → 5 → 6 → 7 px/frame as your score grows!",
            "th": "จังหวะเกมไต่ความตื่นเต้นกำลังดีมากค่ะ! เร็วขึ้นทีละขั้นทุก 150 แต้ม"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Dividing by 0 crashes Python with ZeroDivisionError!",
            "th": "หารด้วย 0 โปรแกรมจะเกิด ZeroDivisionError ทันทีค่ะ!"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "sc // 1 hits warp speed 100 px/frame within 3 seconds!",
            "th": "หาร 1 แค่วินาทีเดียวความเร็วจะพุ่งทะลุจอจนมองไม่ทันค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM jump audio, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงกระโดด PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, random, time",
        "en": "Imports OLED driver, cactus spacing randomizer, and timer.",
        "th": "นำเข้าจอภาพ ตัวสุ่มระยะกระบองเพชร และเวลา"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Jump button on GP14 and retro buzzer on GP15.",
        "th": "ปุ่มกระโดดที่ GP14 และลำโพงที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 desert horizon screen.",
        "th": "จอฉากทะเลทราย 128×32"
      },
      {
        "c": "dy, vy, cx, sc, hi = 20, 0, 128, 0, 0",
        "en": "Dino on ground Y=20, cactus at X=128, score & high-score = 0.",
        "th": "ตั้งค่าเริ่มต้นที่พื้น Y=20 ต้นกระบองเพชรที่ X=128 และคะแนนสะสม"
      },
      {
        "c": "while True:",
        "en": "Endless desert runner loop!",
        "th": "ลูปเกมวิ่งทะลุทะเลทราย!"
      },
      {
        "c": "    if btn.value() == 0 and dy == {{1}}:",
        "en": "Jump pressed while feet are on ground Y=20!",
        "th": "กดปุ่มกระโดดขณะที่เท้าเหยียบพื้น Y=20!",
        "cp": "cp1"
      },
      {
        "c": "        vy = -6; buz.freq(950); buz.duty_u16(18000); time.sleep_ms(20); buz.duty_u16(0)",
        "en": "Launches dino upward with retro jump blip!",
        "th": "สปริงตัวลอยขึ้นพร้อมเสียงกระโดดสุดคลาสสิก"
      },
      {
        "c": "    dy += vy; vy += 1",
        "en": "Updates altitude and pulls downward with gravity.",
        "th": "คำนวณความสูงและแรงดึงดูด"
      },
      {
        "c": "    if dy > 20: dy = {{2}}; vy = 0",
        "en": "Lands cleanly back on desert floor Y=20!",
        "th": "ลงแตะพื้นทรายที่ระดับ Y=20 พอดี!",
        "cp": "cp2"
      },
      {
        "c": "    spd = min(8, 4 + sc // {{3}}); cx -= spd; sc += 1",
        "en": "Scrolls cactus faster every 150 points!",
        "th": "เลื่อนกระบองเพชรและเร่งความเร็วขึ้นทุก 150 คะแนน!",
        "cp": "cp3"
      },
      {
        "c": "    if cx < -8: cx = 128 + random.randint(0, 36)",
        "en": "Respawns next cactus with varied spacing.",
        "th": "สุ่มระยะห่างต้นกระบองเพชรต้นถัดไป"
      },
      {
        "c": "    if 14 <= cx <= 24 and dy >= 13:",
        "en": "Hitbox overlap! Dino clipped the cactus spines!",
        "th": "เช็กกรอบชน! เท้าสะดุดยอดกระบองเพชร!"
      },
      {
        "c": "        hi = max(hi, sc); buz.freq(180); buz.duty_u16(24000); time.sleep_ms(320); buz.duty_u16(0)",
        "en": "Saves new High Score and plays crash buzz!",
        "th": "บันทึกสถิติสูงสุด HI แล้วส่งเสียงเตือนชน"
      },
      {
        "c": "        dy, vy, cx, sc = 20, 0, 128, 0",
        "en": "Resets sprint for instant rematch.",
        "th": "รีเซ็ตเริ่มวิ่งรอบใหม่"
      },
      {
        "c": "    oled.fill(0); oled.hline(0, 28, 128, 1)",
        "en": "Draws crisp desert horizon line at Y=28.",
        "th": "วาดเส้นพื้นทะเลทรายที่ Y=28"
      },
      {
        "c": "    oled.fill_rect(18, dy, 7, 8, 1); oled.fill_rect(21, dy-3, 6, 4, 1)",
        "en": "Draws cute T-Rex body + snout silhouette!",
        "th": "วาดตัวและหัวเจ้าไดโนเสาร์ T-Rex"
      },
      {
        "c": "    oled.fill_rect(cx, 19, 5, 9, 1); oled.fill_rect(cx-2, 22, 9, 3, 1)",
        "en": "Draws saguaro cactus with side arms!",
        "th": "วาดต้นกระบองเพชรพร้อมกิ่งซ้าย-ขวา"
      },
      {
        "c": "    oled.text(\"HI:\" + str(hi) + \" \" + str(sc), 12, 0); oled.show(); time.sleep_ms(38)",
        "en": "Displays High Score & live distance!",
        "th": "โชว์สถิติสูงสุดและระยะทางสด!"
      }
    ],
    "states": {
      "aTop": "SPRINTING DESERT",
      "aScreen": "HI:240 115  [R]   _psi_",
      "aEn": "Speed Ramps Smoothly",
      "aTh": "วิ่งตะลุยทะเลทราย • ความเร็วเพิ่มขึ้น",
      "bTop": "MID-AIR HURDLE!",
      "bScreen": "HI:240 128  ^[R]^ _psi_",
      "bEn": "950 Hz Blip + Clean Leap!",
      "bTh": "สปริงตัวลอยพ้นยอดหนามสวยงาม!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Want a bigger clicky jump button? Swap `#03` for your <span class=\"hl-en\">Arcade Dome Button (#18)</span> on `GP14`!",
        "th": "อยากตบปุ่มมันมือเหมือนตู้เกม? เปลี่ยนจากปุ่มเล็ก #03 เป็น <span class=\"hl-th\">ปุ่มอาเขตใหญ่ #18</span> ที่ขา `GP14` ได้เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Milestone sound: add `if sc % 100 == 0:` to play a quick 2-note 100-point jingle!",
        "th": "เติมเงื่อนไข `if sc % 100 == 0:` เพื่อส่งเสียงฉลองทุก ๆ 100 คะแนนเหมือนใน Chrome ได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Duck Under Pterodactyls (<span class=\"hl-en\">Second Button #03</span>) — Spawn high flying birds at `Y = 14` and hold a Duck button to crouch!",
        "th": "เพิ่มปุ่มก้มหลบนกเทอโรแด็กทิลที่บินสวนมาในระดับหัว!"
      },
      {
        "color": "green",
        "en": "2. Auto-Playing AI Bot (<span class=\"hl-en\">Box #06 LDR</span>) — Tape LDR over a phone screen or code `if cx < 34:` auto-jump AI!",
        "th": "ลองเขียนบอท AI คำนวณระยะ `if cx < 34:` กระโดดข้ามเองอัตโนมัติไม่มีวันแพ้!"
      },
      {
        "color": "amber",
        "en": "3. Desert Day/Night Invert — Call `oled.invert((sc // 200) % 2)` every 200 points just like Chrome's night transition!",
        "th": "สลับฉากทะเลทรายกลางวัน ↔ กลางคืนทุก 200 คะแนนเหมือนเกมต้นฉบับเป๊ะ!"
      }
    ]
  },
  {
    "id": "I-25",
    "level": "Intermediate",
    "coverPill": "Live Morse Decoder",
    "titleEn": "Live Morse-Code-to-English Text Decoder!",
    "titleTh": "เครื่องถอดรหัสมอร์สแปลจังหวะเคาะปุ่มเป็นคำภาษาอังกฤษขึ้นจอ!",
    "theme": "morse-decoder",
    "oledPreview": ".-.. --- ...- . = LOVE",
    "callout": "DECODED!",
    "introEn": "Tap short <span class=\"hl-en\">Dits (`·` &lt; 220 ms)</span> and long <span class=\"hl-en\">Dahs (`—` &ge; 220 ms)</span> on your <span class=\"hl-en\">Arcade Telegraph Key (#18)</span>—your Pico measures every pulse duration in milliseconds, looks up the International Morse Dictionary, and types English words live onto <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "เคาะจังหวะสั้น <span class=\"hl-th\">ดิต (`·` &lt; 220 ms)</span> และกดแช่ยาว <span class=\"hl-th\">ดาห์ (`—` &ge; 220 ms)</span> บน <span class=\"hl-th\">แป้นเคาะโทรเลขปุ่มอาเขต (#18)</span> บอร์ด Pico จะจับความยาวเวลาของนิ้ว เทียบพจนานุกรมรหัสมอร์สสากล แล้วแปลออกมาเป็นตัวอักษรและคำภาษาอังกฤษสด ๆ บนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Samuel Morse assigned the shortest codes to the most common English letters (`E = .`, `T = -`, `A = .-`, `S = ...`, `O = ---`)—an early ancestor of modern data compression!\"",
    "buddyTh": "\"ซามูเอล มอร์ส ออกแบบให้ตัวอักษรภาษาอังกฤษที่พบบ่อยที่สุดมีรหัสสั้นที่สุด (`E = .`, `T = -`, `S = ...`, `O = ---`) ซึ่งถือเป็นต้นตระกูลของการบีบอัดข้อมูล (Data Compression) ยุคใหม่เลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Pulse-Width Classification</span> — `ticks_diff()` splits key holds at `220 ms` into `.` vs `-`.",
        "th": "<span class=\"hl-th\">การจำแนกความกว้างพัลส์เวลา</span> แยกการเคาะสั้น `.` และการกดค้างยาว `-` ที่เกณฑ์ 220 มิลลิวินาที"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Idle Gap Letter Commit</span> — Pausing `> 600 ms` automatically translates `code` into an A–Z letter!",
        "th": "<span class=\"hl-th\">การตัดจบตัวอักษรด้วยจังหวะเว้นวรรค</span> เมื่อปล่อยมือนานเกิน 0.6 วินาที เครื่องจะแปลรหัสเป็นตัวอักษรทันที"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Hash-Table Dictionary Lookup</span> — `MORSE.get(code, \"?\")` maps 26 letters in O(1) time!",
        "th": "<span class=\"hl-th\">การค้นหาด้วยพจนานุกรม Dictionary</span> แปลรหัสจุด-ขีดครบ A ถึง Z ได้ในพริบตา!"
      }
    ],
    "parts": [
      "b01",
      "b18",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Telegraph Key #18",
      "inSub": "เคาะสั้น · / กดยาว —",
      "mcuLabel": "MORSE.get(code)",
      "mcuSub": "จับเวลา + แปล A-Z",
      "outLabel": "OLED Live Word",
      "outSub": "สะกดคำภาษาอังกฤษ!",
      "formula": "Hold < 220ms: '.'  •  Hold >= 220ms: '-'  •  Pause > 600ms: Letter!"
    },
    "conceptEn": "Try tapping `· · ·` (pause) `— — —` (pause) `· · ·` (pause) → watch `\"SOS\"` spell itself across your OLED screen!",
    "conceptTh": "ลองเคาะจังหวะ `· · ·` (เว้นมือครึ่งวิ) `— — —` (เว้นมือ) `· · ·` (เว้นมือ) ดูคำว่า `\"SOS\"` ปรากฏขึ้นมาทีละตัวอักษรบนหน้าจอสุดเท่!",
    "gogglesEn": "Your `700 Hz` sidetone oscillator sounds in real time while the key is held down, just like a marine radio room!",
    "gogglesTh": "ลำโพงจะส่งเสียงโทน `700 Hz` ดังตามจังหวะที่นิ้วกดปุ่มค้างไว้ ช่วยให้กะจังหวะสั้น-ยาวได้แม่นยำเหมือนห้องวิทยุเดินเรือจริง!",
    "sim": {
      "labelEn": "Hold Telegraph Key Duration (40 – 500 ms):",
      "labelTh": "ลองเลื่อนดูระยะเวลาที่กดปุ่มค้างไว้ว่าเครื่องจะตีความเป็น ดิต (.) หรือ ดาห์ (-):",
      "min": 40,
      "max": 500,
      "init": 95,
      "unit": "ms",
      "cut": 220,
      "op": ">=",
      "btnA": "➖ Long DAH Hold (340 ms)",
      "valA": 340,
      "btnB": "🔹 Quick DIT Tap (95 ms)",
      "valB": 95,
      "alertTxt": "DAH ('—') RECORDED (>= 220 ms)! 700 Hz Long Tone!",
      "safeTxt": "DIT ('·') RECORDED (< 220 ms)! Crisp Short Blip!"
    },
    "hookupModules": [
      {
        "name": "TELEGRAPH #18",
        "pin": "SW:14 LED:16",
        "picoPin": "GP14/16",
        "color": "#f59e0b"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      },
      {
        "name": "SIDETONE #05",
        "pin": "S → GP15",
        "picoPin": "GP15",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● TELEGRAPH KEY (#18): Switch → <span class=\"pin-hl\">GP14</span> &amp; GND | Dome LED+ → <span class=\"pin-hl\">GP16</span>, LED– → GND"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● 700Hz SIDETONE (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Dit vs Dah Cutoff",
        "qEn": "Classify key press duration `dt` (in ms) as short `\".\"` when `dt < ...` else long `\"-\"`:",
        "qTh": "ใช้เกณฑ์เวลากี่มิลลิวินาทีเพื่อแยกการเคาะสั้น `\".\"` ออกจากกดแช่ยาว `\"-\"` (`\".\" if dt < ... else \"-\"`)?",
        "opts": [
          {
            "v": "220",
            "lbl": "220",
            "ok": true,
            "en": "Golden telegraph threshold! Quick 80–150 ms taps register '.' and 250–450 ms holds register '-'!",
            "th": "จังหวะมาตรฐานโทรเลขเลยค่ะ! เคาะสั้น ~100 ms ได้จุด '.' กดแช่ ~300 ms ได้ขีด '-' แม่นยำ"
          },
          {
            "v": "2",
            "lbl": "2",
            "ok": false,
            "en": "No human finger can release a button in 2 ms—every tap would become '-'!",
            "th": "นิ้วคนกดสั้นกว่า 2 ms ไม่ได้ ทุกครั้งจะกลายเป็นขีด '-' หมดเลยค่ะ"
          },
          {
            "v": "9000",
            "lbl": "9000",
            "ok": false,
            "en": "9000 ms requires holding 9 full seconds just for one '-'!",
            "th": "9000 ms ต้องกดแช่นานถึง 9 วินาทีกว่าจะได้ขีดเดียวค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Safe Dictionary Lookup",
        "qEn": "Look up `code` inside the `MORSE` dictionary and return `\"?\"` if unknown using `MORSE....(code, \"?\")`:",
        "qTh": "ค้นหาตัวอักษรจากพจนานุกรม `MORSE` โดยถ้าเคาะรหัสเกินให้คืนค่า `\"?\"` แทนการแครช ต้องใช้เมธอดใด?",
        "opts": [
          {
            "v": "get",
            "lbl": "MORSE.get(code, '?')",
            "ok": true,
            "en": "Pro Python! dict.get(key, default) never crashes with KeyError on typos!",
            "th": "ยอดเยี่ยมค่ะ! .get(code, '?') ช่วยป้องกัน KeyError เวลาเผลอเคาะจังหวะเกิน"
          },
          {
            "v": "pop",
            "lbl": "MORSE.pop(code, '?')",
            "ok": false,
            "en": "pop() DELETES the letter from the dictionary so you could only type 'E' once!",
            "th": "pop() จะลบตัวอักษรนั้นทิ้งจากพจนานุกรม พิมพ์ซ้ำตัวเดิมไม่ได้เลยค่ะ!"
          },
          {
            "v": "clear",
            "lbl": "MORSE.clear()",
            "ok": false,
            "en": "clear() wipes the entire Morse alphabet!",
            "th": "clear() จะล้างรหัสมอร์สหายหมดทั้งตารางค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Letter Commit Pause",
        "qEn": "Commit the buffered dots/dashes into a finished letter once the key stays released for `> ...` ms (`0.6s`):",
        "qTh": "เมื่อปล่อยนิ้วพักนานเกินกี่มิลลิวินาที (`0.6 วินาที`) จึงจะตัดจบชุดจุด-ขีดนั้นแปลเป็นตัวอักษร 1 ตัว?",
        "opts": [
          {
            "v": "600",
            "lbl": "600",
            "ok": true,
            "en": "Natural rhythm! Fast taps within 600 ms build one letter; a brief 0.6s breath commits it!",
            "th": "จังหวะกำลังเป็นธรรมชาติค่ะ! เคาะต่อเนื่องใน 0.6 วิเป็นตัวเดียวกัน พอเว้นจังหวะปุ๊บแปลเป็นอักษรทันที"
          },
          {
            "v": "5",
            "lbl": "5",
            "ok": false,
            "en": "5 ms commits after every single dot—you could only ever type E and T!",
            "th": "5 ms แค่ยกนิ้วนิดเดียวก็ตัดจบ จะพิมพ์ได้แค่ตัว E กับ T ค่ะ"
          },
          {
            "v": "60000",
            "lbl": "60000",
            "ok": false,
            "en": "60,000 ms makes you wait 1 full minute per letter!",
            "th": "60000 ms ต้องรอตัวละ 1 นาทีเลยค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM 700Hz sidetone, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, โทนเสียงโทรเลข PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED display and millisecond clock.",
        "th": "นำเข้าจอภาพและนาฬิกามิลลิวินาที"
      },
      {
        "c": "key = Pin(14, Pin.IN, Pin.PULL_UP); led = Pin(16, Pin.OUT); buz = PWM(Pin(15))",
        "en": "Telegraph button GP14, lamp GP16, sidetone GP15.",
        "th": "แป้นเคาะที่ GP14 ไฟปุ่มที่ GP16 และลำโพงที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "2-line Morse & English decoder screen.",
        "th": "หน้าจอแสดงรหัสจุด-ขีดและคำแปลภาษาอังกฤษ"
      },
      {
        "c": "MORSE = {\".-\":\"A\",\"-...\":\"B\",\"-.-.\":\"C\",\"-..\":\"D\",\".\":\"E\",\"..-.\":\"F\",\"--.\":\"G\",\"....\":\"H\",\"..\":\"I\",\".---\":\"J\",\"-.-\":\"K\",\".-..\":\"L\",\"--\":\"M\",\"-.\":\"N\",\"---\":\"O\",\".--.\":\"P\",\"--.-\":\"Q\",\".-.\":\"R\",\"...\":\"S\",\"-\":\"T\",\"..-\":\"U\",\"...-\":\"V\",\".--\":\"W\",\"-..-\":\"X\",\"-.--\":\"Y\",\"--..\":\"Z\"}",
        "en": "Complete A–Z International Morse dictionary!",
        "th": "ตารางพจนานุกรมรหัสมอร์สสากลครบ A ถึง Z!"
      },
      {
        "c": "code = \"\"; word = \"\"; last_up = time.ticks_ms()",
        "en": "Buffers current symbol dots/dashes and decoded word.",
        "th": "ตัวแปรพักรหัสจุด-ขีดปัจจุบัน และข้อความที่แปลแล้ว"
      },
      {
        "c": "while True:",
        "en": "Real-time telegraph decoder loop!",
        "th": "ลูปถอดรหัสโทรเลขแบบเรียลไทม์!"
      },
      {
        "c": "    if key.value() == 0:",
        "en": "Telegraph key pressed down!",
        "th": "เริ่มกดแป้นเคาะลง!"
      },
      {
        "c": "        t0 = time.ticks_ms(); led.high(); buz.freq(700); buz.duty_u16(22000)",
        "en": "Starts timer + lights lamp + plays 700 Hz CW tone.",
        "th": "เริ่มจับเวลา เปิดไฟปุ่ม และส่งเสียงโทน 700 Hz"
      },
      {
        "c": "        while key.value() == 0: time.sleep_ms(10)",
        "en": "Waits until finger releases key.",
        "th": "รอจนกว่านิ้วจะปล่อยปุ่ม"
      },
      {
        "c": "        dt = time.ticks_diff(time.ticks_ms(), t0); led.low(); buz.duty_u16(0)",
        "en": "Measures exact hold duration in ms!",
        "th": "คำนวณระยะเวลาที่กดค้างเป็นมิลลิวินาที!"
      },
      {
        "c": "        if dt > 25: code += \".\" if dt < {{1}} else \"-\"",
        "en": "Classifies < 220 ms as Dit '.' and >= 220 ms as Dah '-'!",
        "th": "ถ้าน้อยกว่า 220 ms บันทึกเป็น '.' ถ้ายาวกว่าเป็น '-'!",
        "cp": "cp1"
      },
      {
        "c": "        last_up = time.ticks_ms(); time.sleep_ms(25)",
        "en": "Marks release timestamp.",
        "th": "จำเวลาที่เพิ่งปล่อยนิ้ว"
      },
      {
        "c": "    if code and time.ticks_diff(time.ticks_ms(), last_up) > {{3}}:",
        "en": "Idle gap > 600 ms → letter is finished! Decode now!",
        "th": "เว้นจังหวะปล่อยมือนานเกิน 600 ms → แปลเป็นตัวอักษรทันที!",
        "cp": "cp3"
      },
      {
        "c": "        word = (word + MORSE.{{2}}(code, \"?\"))[-14:]; code = \"\"",
        "en": "Appends decoded English letter and clears symbol buffer!",
        "th": "เทียบตารางแปลเป็นอักษร A-Z ต่อท้ายคำ!",
        "cp": "cp2"
      },
      {
        "c": "    oled.fill(0); oled.text(\"CODE: \" + code, 0, 2)",
        "en": "Top row shows live dots & dashes as you tap.",
        "th": "บรรทัดบนโชว์จุดและขีดขณะกำลังเคาะ"
      },
      {
        "c": "    oled.text(\"TEXT: \" + word, 0, 18); oled.show(); time.sleep_ms(20)",
        "en": "Bottom row reveals your decoded English message!",
        "th": "บรรทัดล่างโชว์ข้อความภาษาอังกฤษที่ถอดรหัสได้!"
      }
    ],
    "states": {
      "aTop": "TAPPING DITS & DAHS",
      "aScreen": "CODE: .-.. | TEXT: HE",
      "aEn": "700 Hz CW Tone + Live Dots",
      "aTh": "เคาะจังหวะสั้น-ยาว • โชว์จุดขีดสด",
      "bTop": "PAUSED 0.6s → COMMIT!",
      "bScreen": "CODE:      | TEXT: HELLO",
      "bEn": "Dictionary Decodes A–Z!",
      "bTh": "เว้นมือปุ๊บ • แปลเป็นคำภาษาอังกฤษ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Add `\"-----\":\"0\"` through `\"----.\":\"9\"` into `MORSE` if you want to decode secret numeric spy codes too!",
        "th": "สามารถเติมรหัสตัวเลข `0–9` เพิ่มเข้าไปในพจนานุกรม `MORSE` เพื่อส่งรหัสลับตัวเลขได้ด้วยนะคะ!"
      },
      {
        "color": "rose",
        "en": "2. Want automatic word spaces? Add `if not code and word and not word.endswith(\" \") and diff > 1600: word += \" \"`!",
        "th": "หากเว้นมือนานเกิน 1.6 วินาที ให้เติมช่องว่าง `\" \"` คั่นระหว่างคำโดยอัตโนมัติได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Optical Flashlight Morse Receiver (<span class=\"hl-en\">Box #06 LDR</span>) — Decode Morse flashed across the room from a flashlight!",
        "th": "เปลี่ยนแป้นกดเป็นเซนเซอร์แสง <span class=\"hl-th\">LDR Box #06</span> ถอดรหัสมอร์สจากแสงไฟฉายที่ส่องข้ามห้องมาหาเรา!"
      },
      {
        "color": "green",
        "en": "2. Morse Spelling Trainer — Show a random target word (`\"STEM\"`) on Row 1 and time how fast you tap it!",
        "th": "ทำโหมดฝึกเคาะรหัสมอร์สตามคำศัพท์โจทย์จับเวลาความแม่นยำ!"
      },
      {
        "color": "amber",
        "en": "3. Clear Button (<span class=\"hl-en\">Box #03</span>) — Wire a small reset button on `GP17` to wipe `word = \"\"` cleanly!",
        "th": "เพิ่มปุ่มลบข้อความเริ่มประโยคใหม่ได้ทันใจ!"
      }
    ]
  },
  {
    "id": "I-26",
    "level": "Intermediate",
    "coverPill": "Tower Winch Crane",
    "titleEn": "Joystick Construction Tower Winch Crane!",
    "titleTh": "เครนรอกสลิงก่อสร้างบังคับจอยดึงตะขอขึ้น-ลงพร้อมเสียงถอย!",
    "theme": "servo-winch-crane",
    "oledPreview": "WINCH: HOISTING UP!",
    "callout": "HOIST!",
    "introEn": "Tape a thread bobbin onto your <span class=\"hl-en\">360° Continuous Servo</span> to build a working motorized <span class=\"hl-en\">Construction Winch Crane</span>! Push <span class=\"hl-en\">Joystick (#14)</span> forward/back for proportional hoist speed, click the thumbstick for an safety brake lock, and hear backup warning beeps when lowering heavy cargo!",
    "introTh": "ติดแกนม้วนเชือกเข้ากับแขน <span class=\"hl-th\">เซอร์โวหมุนรอบตัว 360°</span> สร้าง <span class=\"hl-th\">เครนรอกสลิงไฟฟ้า</span> ที่ยกของขึ้น-ลงได้จริง! ดัน <span class=\"hl-th\">จอยสติ๊ก (#14)</span> ปรับความเร็วดึงรอกตามแรงโยก กดคลิกก้านจอยเพื่อล็อกเบรกนิรภัยค้างกลางอากาศ พร้อมเสียงปิ๊บ-ปิ๊บเตือนภัยอัตโนมัติขณะหย่อนตู้คอนเทนเนอร์ลง!",
    "buddyEn": "\"Why is a 360° continuous-rotation servo WAY better than a 180° servo for a crane? Because it winds thread around a spool for 5, 10, or 20 full turns to lift cargo all the way from the floor to your desk!\"",
    "buddyTh": "\"ทำไมเซอร์โวแบบ 360° ของเราถึงเหมาะกับงานเครนรอกสลิงมากกว่าแบบ 180°? เพราะมันหมุนม้วนเส้นด้ายพันรอบแกนได้หลายสิบรอบ ดึงตะขอเกี่ยวของจากพื้นห้องขึ้นมาถึงบนโต๊ะทำงานได้จริงเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Proportional Winch Throttle</span> — Further thumbstick push widens pulse offset from `1500 µs` neutral.",
        "th": "<span class=\"hl-th\">คันเร่งรอกแปรผันตามระยะโยก</span> โยกจอยเบาหย่อนช้าอย่างนุ่มนวล โยกสุดดึงขึ้นเต็มกำลัง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Deadband Anti-Creep Filter</span> — Ignores tiny `±40 µs` center jitter so suspended cargo hangs rock-still.",
        "th": "<span class=\"hl-th\">โซนปลอดสัญญาณกวนตรงกลาง</span> ป้องกันรอกไหลเองขณะปล่อยมือจากก้านจอย"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Click-to-Lock Safety Brake</span> — Pressing `SW` engages an interlock that blocks accidental drops!",
        "th": "<span class=\"hl-th\">ระบบล็อกเบรกนิรภัยเหมือนเครนจริง</span> กดก้านจอยล็อกรอกไว้ไม่ให้เผลอปัดโดนคันโยกจนของตก!"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "servo",
      "b05",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "Joystick #14 Y+SW",
      "inSub": "โยกดึงสลิง + กดล็อก",
      "mcuLabel": "1500 ± 400 µs PWM",
      "mcuSub": "คุมรอบรอก + เบรก",
      "outLabel": "360° Winch + Beep",
      "outSub": "ม้วนเชือกยกของจริง!",
      "formula": "us = 1500 + ((jy - 32768) * 400) // 32768  (Deadband ±45 µs)"
    },
    "conceptEn": "Bend a paperclip into a shiny crane hook at the end of 60 cm of sewing thread taped to a cardboard drum on the servo horn!",
    "conceptTh": "ดัดคลิปหนีบกระดาษเป็นตะขอเครนผูกปลายเชือกยาว 60 ซม. แล้วแปะโคนเชือกเข้ากับหลอดกระดาษบนแขนเซอร์โว ลองเกี่ยวยกก้อนยางลบหรือเลโก้ขึ้นมาจากพื้นดูสิ!",
    "gogglesEn": "Power your lifting servo from `Box #16 (4×AA + 1N4002 Diode)` so heavy cargo never browns out Pico USB power!",
    "gogglesTh": "จ่ายไฟเลี้ยงเซอร์โวยกของผ่านรางถ่าน `Box #16 + ไดโอด 1N4002` เสมอ เพื่อให้รอกมีแรงบิดฉุดของหนักได้เต็มที่โดยไฟบอร์ดไม่ตกค่ะ!",
    "sim": {
      "labelEn": "Push Crane Hoist Joystick (1100 Lower – 1500 Hold – 1900 Hoist):",
      "labelTh": "ลองโยกคันบังคับรอกเครน (ต่ำกว่า 1455 = หย่อนลงมีเสียงเตือน, สูงกว่า 1545 = ดึงสลิงขึ้น):",
      "min": 1100,
      "max": 1900,
      "init": 1780,
      "unit": "µs",
      "cut": 1455,
      "op": "<",
      "btnA": "⬇️ Lowering Cargo (1220 µs + Beep!)",
      "valA": 1220,
      "btnB": "⬆️ Hoisting Heavy Load (1820 µs)",
      "valB": 1820,
      "alertTxt": "LOWERING WINCH (< 1455 µs)! Safety Caution Beep Active!",
      "safeTxt": "Hoisting Up / Neutral Hold • Smooth Drum Torque!"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/SRV",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "JOYSTICK #14",
        "pin": "VRy:27 SW:22",
        "picoPin": "GP22/27",
        "color": "#10b981"
      },
      {
        "name": "WINCH + BUZ #5",
        "pin": "SRV:16 BUZ:15",
        "picoPin": "GP15/16",
        "color": "#ea580c"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● CRANE POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; Winch Servo Red"
      },
      {
        "cls": "wire-green",
        "txt": "● JOYSTICK (#14): +5V → <span class=\"pin-hl\">3V3</span> | GND → GND | VRy → <span class=\"pin-hl\">GP27</span> | SW → <span class=\"pin-hl\">GP22</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● WINCH SERVO &amp; BUZZER (#05): Servo Orange → <span class=\"pin-hl\">GP16</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Safety Brake Lock Pulse",
        "qEn": "When `locked` is True (brake engaged), send the exact neutral stop pulse `...` (`1.5 ms` in nanoseconds):",
        "qTh": "เมื่อกดล็อกเบรกนิรภัย (`locked == True`) ต้องส่งพัลส์หยุดนิ่งกี่นาโนวินาทีเข้าเซอร์โว?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": " Crane brake locked solid at 1,500,000 ns!",
            "th": "เบรกนิ่งสนิทค่ะ! 1500000 ns ล็อกแกนรอกไม่ให้หมุนแม้เผลอปัดก้านจอย"
          },
          {
            "v": "1900000",
            "lbl": "1900000",
            "ok": false,
            "en": "1900000 ns reels the hook up at full speed instead of braking!",
            "th": "1900000 ns รอกจะหมุนดึงขึ้นสุดแรงแทนการเบรกค่ะ!"
          },
          {
            "v": "1100000",
            "lbl": "1100000",
            "ok": false,
            "en": "1100000 ns drops the cargo straight down!",
            "th": "1100000 ns ตะขอจะร่วงลงพื้นทันทีค่ะ!"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Center Deadband",
        "qEn": "Snap `off` to `0` whenever `abs(off) < ...` (`45 µs`) so resting spring tolerance never creeps the drum:",
        "qTh": "กำหนดช่วง Deadband รอบจุดกึ่งกลาง `abs(off) < ...` (`45 µs`) เพื่อไม่ให้รอกขยับไหลเองตอนปล่อยมือ:",
        "opts": [
          {
            "v": "45",
            "lbl": "45",
            "ok": true,
            "en": "Rock-steady hook! Small spring centering offsets inside ±45 µs stay completely still.",
            "th": "นิ่งกริบค่ะ! ค่าแกว่งเล็กน้อยของสปริงจอยในระยะ ±45 µs จะถูกตัดเป็น 0 ทันที"
          },
          {
            "v": "900",
            "lbl": "900",
            "ok": false,
            "en": "900 swallows the entire ±400 range—the winch would never move at all!",
            "th": "900 กว้างเกินช่วง ±400 จะทำให้โยกจอยแล้วรอกไม่หมุนเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "abs(off) is never < 0, disabling the deadband completely!",
            "th": "ค่าสัมบูรณ์ไม่น้อยกว่า 0 เท่ากับไม่มีระบบกันไหลเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Lowering Caution Beep",
        "qEn": "Sound the construction caution beep whenever `off < -45` (lowering cargo) at `1200` Hz (`if off < ...:`):",
        "qTh": "สั่งส่งเสียงเตือนภัยไซด์ก่อสร้างเมื่อโยกหย่อนรอกลง (`off < ...`) พ้นเขต Deadband:",
        "opts": [
          {
            "v": "-45",
            "lbl": "-45",
            "ok": true,
            "en": "Safety first! Lowering cargo triggers intermittent construction warning beeps!",
            "th": "ปลอดภัยเหมือนเครนจริงเลยค่ะ! พอโยกหย่อนของลงจะมีเสียงปิ๊บเตือนคนข้างล่าง"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "off is always < 999, so it would beep non-stop even when parked!",
            "th": "ถ้าเทียบ < 999 ลำโพงจะร้องดังตลอดเวลาแม้ตอนหยุดนิ่งค่ะ"
          },
          {
            "v": "-9999",
            "lbl": "-9999",
            "ok": false,
            "en": "off never goes below -400, so it would never beep!",
            "th": "-9999 ต่ำเกินช่วง -400 เสียงเตือนจะไม่ดังเลยค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM",
        "en": "Imports Pin, ADC thumbstick, and PWM winch/buzzer.",
        "th": "ดึงคำสั่งขา Pin, จอยสติ๊ก ADC และ PWM"
      },
      {
        "c": "import time",
        "en": "Imports timing module.",
        "th": "นำเข้าโมดูลเวลา"
      },
      {
        "c": "jy = ADC(27); sw = Pin(22, Pin.IN, Pin.PULL_UP)",
        "en": "Joystick Y on GP27 and safety brake click on GP22.",
        "th": "ก้านโยกแกนตั้งที่ GP27 และปุ่มกดล็อกเบรกที่ GP22"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50); buz = PWM(Pin(15))",
        "en": "50 Hz winch servo on GP16 and caution buzzer on GP15.",
        "th": "เซอร์โวรอกสลิงที่ GP16 และลำโพงเตือนภัยที่ GP15"
      },
      {
        "c": "locked = False; tick = 0",
        "en": "Starts unlocked ready to hoist.",
        "th": "เริ่มต้นปลดเบรกพร้อมยกของ"
      },
      {
        "c": "while True:",
        "en": "Crane operator control loop!",
        "th": "ลูปห้องบังคับเครนก่อสร้าง!"
      },
      {
        "c": "    if sw.value() == 0:",
        "en": "Thumbstick clicked → toggle safety brake lock!",
        "th": "กดคลิกก้านจอย → สลับล็อก/ปลดเบรกนิรภัย!"
      },
      {
        "c": "        locked = not locked; buz.freq(1600 if locked else 900); buz.duty_u16(20000); time.sleep_ms(180); buz.duty_u16(0)",
        "en": "Plays lock/unlock confirmation tone.",
        "th": "ส่งเสียงยืนยันสถานะล็อกเบรก"
      },
      {
        "c": "    if locked:",
        "en": "Safety brake active—hold drum frozen!",
        "th": "หากล็อกเบรกอยู่ ให้ตรึงรอกไว้นิ่งสนิท!"
      },
      {
        "c": "        srv.duty_ns({{1}}); buz.duty_u16(0); time.sleep_ms(40); continue",
        "en": "Outputs neutral 1,500,000 ns brake pulse!",
        "th": "จ่ายพัลส์หยุดนิ่ง 1,500,000 ns!",
        "cp": "cp1"
      },
      {
        "c": "    off = ((jy.read_u16() - 32768) * 400) // 32768",
        "en": "Maps stick Y into -400..+400 µs throttle.",
        "th": "แปลงระยะโยกเป็นความเร็วรอก -400..+400 µs"
      },
      {
        "c": "    if abs(off) < {{2}}: off = 0",
        "en": "Applies ±45 µs center deadband anti-creep!",
        "th": "ตัดสัญญาณกวนตรงกลาง ±45 µs ไม่ให้รอกไหลเอง!",
        "cp": "cp2"
      },
      {
        "c": "    srv.duty_ns((1500 + off) * 1000); tick += 1",
        "en": "Drives 360° winch drum smoothly.",
        "th": "ขับแกนม้วนเชือกตามคันเร่ง"
      },
      {
        "c": "    if off < {{3}} and (tick % 6 < 3): buz.freq(1200); buz.duty_u16(18000)",
        "en": "Intermittent beep-beep while lowering load!",
        "th": "ส่งเสียงปิ๊บ-ปิ๊บเป็นจังหวะขณะหย่อนตะขอลง!",
        "cp": "cp3"
      },
      {
        "c": "    else: buz.duty_u16(0)",
        "en": "Silent during hoist or neutral hold.",
        "th": "เงียบเสียงเมื่อดึงขึ้นหรือหยุดพัก"
      },
      {
        "c": "    time.sleep_ms(40)",
        "en": "25 Hz control update.",
        "th": "อัปเดตการควบคุม 25 ครั้งต่อวินาที"
      }
    ],
    "states": {
      "aTop": "JOYSTICK FORWARD",
      "aScreen": "1850 µs • HOISTING UP",
      "aEn": "Winding Spool Smoothly",
      "aTh": "ม้วนสลิงดึงตะขอขึ้นอย่างนุ่มนวล",
      "bTop": "LOWERING / LOCKED",
      "bScreen": "1200 µs + BEEP-BEEP!",
      "bEn": "Caution Tone + Click Brake",
      "bTh": "หย่อนของพร้อมเสียงเตือน • กดล็อกได้!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Hook creeps slowly even when `off == 0`? Adjust `1500` on line 13 to `1490` or `1510` to match your servo's exact zero-speed trim!",
        "th": "หากปล่อยมือแล้วยังหมุนเอื่อย ๆ นิดเดียว ปรับเลขกลาง `1500` ในบรรทัดที่ 13 เป็น `1490` หรือ `1510` เพื่อจูนจุดหยุดนิ่งเฉพาะตัวของเซอร์โวได้เลยค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Build a triangle truss tower from cardboard or popsicle sticks so your crane stands tall over the desk edge!",
        "th": "ใช้กล่องลังพับเป็นโครงสามเหลี่ยม (Truss) ยึดตัวเซอร์โวไว้ริมขอบโต๊ะ จะดึงของจากพื้นขึ้นมาได้สูงสะใจเลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 2-Servo Swinging Boom Crane (<span class=\"hl-en\">2× SG90</span>) — Use Joystick `VRx` on a second servo to slew the crane arm Left &amp; Right while `VRy` hoists!",
        "th": "ใช้เซอร์โวตัวที่ 2 พ่วงแกน `VRx` หมุนหันแขนเครนซ้าย-ขวา กลายเป็นทาวเวอร์เครนบังคับ 2 แกนเต็มรูปแบบ!"
      },
      {
        "color": "green",
        "en": "2. Top-Limit Auto-Stop (<span class=\"hl-en\">Box #10 IR</span>) — Mount IR sensor under the boom tip so hoisting auto-stops before the hook jams into the pulley!",
        "th": "ติดเซนเซอร์ <span class=\"hl-th\">IR Box #10</span> ไว้ใต้ปลายแขนเครนเป็นสวิตช์ตัดรอกอัตโนมัติเมื่อตะขอดึงขึ้นมาสุดระยะ!"
      },
      {
        "color": "amber",
        "en": "3. Electromagnet / Servo Claw — Add a mini paper claw to pick and place cargo boxes!",
        "th": "ประดิษฐ์ก้ามปูกระดาษติดปลายตะขอไว้คีบย้ายกล่องสินค้า!"
      }
    ]
  },
  {
    "id": "I-27",
    "level": "Intermediate",
    "coverPill": "Sunrise Wake-Up Lamp",
    "titleEn": "Gentle Sunrise Wake-Up Lamp & Birdsong Chime!",
    "titleTh": "โคมไฟจำลองแสงอาทิตย์ขึ้นไล่เฉดปลุกยามเช้าพร้อมเสียงนกร้อง!",
    "theme": "sunrise-alarm",
    "oledPreview": "SUNRISE: 85% GOLDEN",
    "callout": "GOOD MORNING!",
    "introEn": "Harsh alarm buzzers shock your brain! Build a circadian <span class=\"hl-en\">Sunrise Simulation Lamp</span> with your <span class=\"hl-en\">12-LED RGB Ring (#17)</span> that blooms smoothly from <span class=\"hl-en\">Deep Ember Red → Warm Amber → Golden Morning Sun</span> while <span class=\"hl-en\">OLED (#11)</span> tracks dawn % and <span class=\"hl-en\">Buzzer (#05)</span> chirps gentle birdsong at 100%!",
    "introTh": "เปลี่ยนเสียงนาฬิกาปลุกแสบแก้วหูเป็น <span class=\"hl-th\">โคมไฟจำลองแสงรุ่งอรุณธรรมชาติ</span>! <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> จะค่อย ๆ ทอแสงไล่เฉดอุณหภูมิสีจาก <span class=\"hl-th\">สีแดงขอบฟ้า → สีส้มอำพัน → แสงแดดสีทองยามเช้า</span> พร้อมเปอร์เซ็นต์ดวงอาทิตย์ขึ้นบนจอ <span class=\"hl-th\">OLED (#11)</span> และเสียงนกร้องใส ๆ เมื่อสว่างครบ 100%!",
    "buddyEn": "\"Human eyes contain melanopsin photoreceptors that sense gradually brightening warm-to-daylight dawn, naturally lowering sleep hormone melatonin before you even open your eyes!\"",
    "buddyTh": "\"ดวงตามนุษย์มีเซลล์รับแสงพิเศษที่รับรู้การค่อย ๆ สว่างขึ้นของแสงอาทิตย์ยามเช้าแม้ขณะหลับตา ช่วยส่งสัญญาณให้สมองลดฮอร์โมนง่วงนอน (เมลาโทนิน) อย่างนุ่มนวล ตื่นมาสดชื่นไม่มึนหัว!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Piecewise Color-Temperature Interpolation</span> — Blends `(R, G, B)` smoothly across 100 dawn stages.",
        "th": "<span class=\"hl-th\">การไล่เฉดอุณหภูมิสีต่อเนื่อง 100 ระดับ</span> ผสมค่าสีแดง เขียว น้ำเงินให้เปลี่ยนโทนเหมือนท้องฟ้าจริง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Rising Horizon Sun Arc</span> — Animates an ascending half-sun semicircle on the OLED!",
        "th": "<span class=\"hl-th\">กราฟิกดวงอาทิตย์โผล่พ้นขอบฟ้า</span> วาดดวงอาทิตย์ค่อย ๆ ลอยสูงขึ้นบนหน้าจอตามเปอร์เซ็นต์แสง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Frequency-Sweep Birdsong</span> — Fast `2000 → 3200 Hz` pitch glides mimic morning finches!",
        "th": "<span class=\"hl-th\">การสังเคราะห์เสียงนกร้องยามเช้า</span> กวาดความถี่เสียงสูงสั้น ๆ เลียนแบบเสียงนกจิ๊บ-จิ๊บ!"
      }
    ],
    "parts": [
      "b01",
      "b17",
      "b11",
      "b05",
      "b03"
    ],
    "concept": {
      "inLabel": "Start/Snooze #03",
      "inSub": "กดเริ่มจำลองรุ่งอรุณ",
      "mcuLabel": "Dawn 0% → 100%",
      "mcuSub": "ไล่โทน แดง→ส้ม→ทอง",
      "outLabel": "Halo #17 + Birdsong",
      "outSub": "แสงเช้าอบอุ่น + เสียงนก!",
      "formula": "p=0..100: R = p*2  •  G = max(0, (p-25)*2)  •  B = max(0, (p-65)*3)"
    },
    "conceptEn": "Notice how Red starts rising at `0%`, Green joins at `25%` (turning red into warm orange-gold), and Blue joins last at `65%` (blooming into crisp morning daylight)!",
    "conceptTh": "สังเกตสูตรฟิสิกส์แสงอาทิตย์ขึ้น: สีแดงเริ่มสว่างตั้งแต่ `0%` พอถึง `25%` สีเขียวตามมาผสมเป็นสีส้มทอง และที่ `65%` สีน้ำเงินค่อยตามมาสมทบจนกลายเป็นแสงขาวอบอุ่นยามเช้า!",
    "gogglesEn": "Demo mode completes a full sunrise in `20 seconds` (`200 ms × 100 steps`)—change `200` to `18000` (`18s × 100 = 30 minutes`) for a real bedside dawn!",
    "gogglesTh": "โหมดสาธิตจะเร่งแสงอาทิตย์ขึ้นครบ 100% ใน `20 วินาที` ให้เห็นชัดทันที ถ้าจะใช้วางหัวเตียงจริง แค่แก้เวลาหน่วงจาก `200` เป็น `18000` จะได้แสงรุ่งอรุณค่อย ๆ สว่างนาน `30 นาที` เป๊ะ!",
    "sim": {
      "labelEn": "Scrub Sunrise Dawn Progression (0% Night – 100% Morning):",
      "labelTh": "ลองเลื่อนดูการเปลี่ยนโทนสีแสงรุ่งอรุณตั้งแต่ 0% ถึง 100%:",
      "min": 0,
      "max": 100,
      "init": 85,
      "unit": "%",
      "cut": 100,
      "op": ">=",
      "btnA": "🌅 Full Morning Sun (100% + Birdsong!)",
      "valA": 100,
      "btnB": "🌇 Early Red Horizon (22%)",
      "valB": 22,
      "alertTxt": "100% GOLDEN MORNING! Gentle Birdsong Chirps — Good Morning!",
      "safeTxt": "Gradual Circadian Dawn Blooming Smoothly • Deep Red → Warm Gold"
    },
    "hookupModules": [
      {
        "name": "SUN RING #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#f59e0b"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      },
      {
        "name": "BTN #3 + BUZ #5",
        "pin": "GP14 & GP15",
        "picoPin": "GP14/15",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● SUNRISE HALO (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● SNOOZE BUTTON (#03) &amp; BIRD CHIME (#05): Button → <span class=\"pin-hl\">GP14</span> &amp; GND | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Delayed Green Blend",
        "qEn": "Clamp Green so it never goes negative during early red dawn (`0..25%`) using `g = ...(0, (p - 25) * 2)`:",
        "qTh": "ในช่วงแรก `0..25%` ค่า `(p - 25)` จะติดลบ ต้องครอบด้วยฟังก์ชันใดเพื่อล็อกไม่ให้ค่าสีเขียวต่ำกว่า `0`?",
        "opts": [
          {
            "v": "max",
            "lbl": "max",
            "ok": true,
            "en": "Essential clamping! max(0, ...) holds Green at 0 until p passes 25%, then ramps smoothly!",
            "th": "ถูกต้องค่ะ! max(0, ...) ล็อกสีเขียวไว้ที่ 0 ในช่วงขอบฟ้าสีแดง แล้วค่อยไต่ขึ้นหลังผ่าน 25%"
          },
          {
            "v": "min",
            "lbl": "min",
            "ok": false,
            "en": "min(0, ...) forces negative numbers into NeoPixel and crashes!",
            "th": "min(0, ...) จะคืนค่าติดลบทำให้คำสั่งสี NeoPixel พังค่ะ"
          },
          {
            "v": "len",
            "lbl": "len",
            "ok": false,
            "en": "len() measures sequence lengths, not numbers!",
            "th": "len() ใช้หาความยาวลิสต์ ไม่ใช่เปรียบเทียบตัวเลขค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Full Dawn Reached",
        "qEn": "Trigger the cheerful morning birdsong once sunrise progress `p` reaches `...` (`100%`):",
        "qTh": "สั่งบรรเลงเสียงนกร้องต้อนรับเช้าวันใหม่เมื่อความสว่าง `p` ไต่ขึ้นถึงกี่เปอร์เซ็นต์ (`if p == ...:`)?",
        "opts": [
          {
            "v": "100",
            "lbl": "100",
            "ok": true,
            "en": "Good morning! Birdsong greets you gently right as golden daylight hits 100%!",
            "th": "อรุณสวัสดิ์ค่ะ! พอดวงอาทิตย์ขึ้นสว่างครบ 100% เสียงนกร้องใส ๆ ก็เริ่มปลุกพอดี"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 chimes in pitch-black darkness before sunrise even starts!",
            "th": "ถ้าใส่ 0 เสียงจะดังตั้งแต่ยังมืดตื๋อเลยค่ะ"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "p stops at 100, so 999 would never chime!",
            "th": "p นับถึงแค่ 100 ถ้าใส่ 999 เสียงนกจะไม่ดังเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Snooze / Restart Button",
        "qEn": "Pressing Button `#03` pulls `GP14` LOW (`btn.value() == ...`) to reset `p = 0` for another sunrise!",
        "qTh": "เมื่อกดปุ่ม Snooze/เริ่มใหม่ ขา `GP14` (`PULL_UP`) จะอ่านค่าลอจิกเป็นเลขใด?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Clean snooze reset! Tapping GP14 restarts a fresh dawn cycle.",
            "th": "แม่นเป๊ะค่ะ! กดปุ่มได้ค่า 0 เพื่อรีเซ็ตเริ่มจำลองพระอาทิตย์ขึ้นรอบใหม่"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 is untouched—it would reset back to 0 every frame forever!",
            "th": "1 คือยังไม่กด จะถูกรีเซ็ตค้างที่ 0 ตลอดเวลาค่ะ"
          },
          {
            "v": "5",
            "lbl": "5",
            "ok": false,
            "en": "Digital pins only return 0 or 1!",
            "th": "ขาดิจิทัลมีค่าแค่ 0 กับ 1 ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM birdsong synth, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงนกสังเคราะห์ PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Sunrise Halo, and clock.",
        "th": "นำเข้าจอภาพ วงแหวนไฟพระอาทิตย์ 12 ดวง และเวลา"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12); buz = PWM(Pin(15))",
        "en": "12-LED Halo on GP28 and birdsong piezo on GP15.",
        "th": "วงแหวนไฟที่ GP28 และลำโพงเสียงนกที่ GP15"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "Snooze / restart dawn button on GP14.",
        "th": "ปุ่มกด Snooze / เริ่มรุ่งอรุณใหม่ที่ GP14"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Horizon progress OLED.",
        "th": "หน้าจอแสดงเส้นขอบฟ้าและเปอร์เซ็นต์แสงเช้า"
      },
      {
        "c": "p = 0",
        "en": "Sunrise progress percentage (0..100%).",
        "th": "ตัวแปรเปอร์เซ็นต์ดวงอาทิตย์ขึ้น (0..100%)"
      },
      {
        "c": "while True:",
        "en": "Circadian dawn simulation loop!",
        "th": "ลูปจำลองแสงรุ่งอรุณ!"
      },
      {
        "c": "    if btn.value() == {{3}}: p = 0; buz.duty_u16(0); time.sleep_ms(250)",
        "en": "Restarts dawn cycle from 0% when button pressed!",
        "th": "กดปุ่มเพื่อรีเซ็ตเริ่มจำลองแสงเช้าใหม่จาก 0%!",
        "cp": "cp3"
      },
      {
        "c": "    r = min(200, p * 2)",
        "en": "Red ember rises right from 0%.",
        "th": "แสงสีแดงขอบฟ้าเริ่มสว่างตั้งแต่ 0%"
      },
      {
        "c": "    g = {{1}}(0, (p - 25) * 2)",
        "en": "Green joins after 25% to warm red into golden amber!",
        "th": "สีเขียวเริ่มผสมหลัง 25% เปลี่ยนสีแดงเป็นส้มอำพัน!",
        "cp": "cp1"
      },
      {
        "c": "    b = max(0, (p - 65) * 3)",
        "en": "Blue joins after 65% for crisp morning daylight!",
        "th": "สีน้ำเงินตามมาสมทบช่วงท้าย 65% เป็นแสงเช้าสดใส"
      },
      {
        "c": "    np.fill((r, g, b)); np.write()",
        "en": "Blooms all 12 Halo LEDs smoothly.",
        "th": "เปล่งแสงวงแหวนไฟทั้ง 12 ดวงอย่างนุ่มนวล"
      },
      {
        "c": "    oled.fill(0); oled.hline(0, 28, 128, 1); oled.text(\"DAWN \" + str(p) + \"%\", 28, 2)",
        "en": "Draws horizon line & dawn percentage.",
        "th": "วาดเส้นขอบฟ้าและตัวเลขเปอร์เซ็นต์รุ่งอรุณ"
      },
      {
        "c": "    oled.fill_rect(54, 28 - (p // 7), 20, p // 7 + 1, 1); oled.show()",
        "en": "Draws sun rising above the horizon!",
        "th": "วาดดวงอาทิตย์ค่อย ๆ โผล่พ้นขอบฟ้าขึ้นเรื่อย ๆ"
      },
      {
        "c": "    if p == {{2}}:",
        "en": "100% Daylight reached → chirp gentle morning birdsong!",
        "th": "สว่างครบ 100% → ส่งเสียงนกร้องต้อนรับเช้าวันใหม่!",
        "cp": "cp2"
      },
      {
        "c": "        for f in range(2100, 3100, 200): buz.freq(f); buz.duty_u16(14000); time.sleep_ms(22)",
        "en": " Rising finch tweet glide!",
        "th": "กวาดความถี่เสียงนกจิ๊บ-จิ๊บสุดละมุน"
      },
      {
        "c": "        buz.duty_u16(0); time.sleep_ms(900)",
        "en": "Gentle pause between morning chirps.",
        "th": "เว้นจังหวะพักระหว่างเสียงนกร้อง"
      },
      {
        "c": "    else: p += 1; time.sleep_ms(200)",
        "en": "Advances +1% every 200 ms (20s demo sunrise).",
        "th": "เพิ่มแสงทีละ 1% ทุก 0.2 วินาที"
      }
    ],
    "states": {
      "aTop": "EARLY DAWN (20%)",
      "aScreen": "DAWN 20% • EMBER RED",
      "aEn": "Soft Horizon Glow",
      "aTh": "แสงสีแดงส้มอุ่น ๆ เริ่มแตะขอบฟ้า",
      "bTop": "FULL MORNING (100%!)",
      "bScreen": "DAWN 100% • GOLDEN SUN",
      "bEn": "Warm Daylight + Birdsong!",
      "bTh": "สว่างสีทองเต็มดวง • เสียงนกปลุกสดชื่น!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Fold a translucent white paper cone or ping-pong diffuser dome over the 12-LED Ring so the dawn light blends into a soft bedside orb!",
        "th": "ครอบกระดาษไขสีขาวโปร่งแสงเหนือวงแหวนไฟ แสงจะกระจายฟุ้งเนียนเหมือนโคมไฟหัวเตียงดีไซเนอร์เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Want real MP3 forest birdsong? Connect <span class=\"hl-en\">DFPlayer Mini (#21)</span> to play real nature waterfall &amp; bird audio at `p == 100`!",
        "th": "พ่วงโมดูล <span class=\"hl-th\">MP3 Box #21</span> เปิดเสียงธรรมชาติป่าไม้และน้ำตกจริงตอนสว่าง 100% ได้ฟีลรีสอร์ตสุด ๆ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Sunset Sleep Mode — Run the loop backwards (`p` from `100` down to `0`) at bedtime to wind down into sleep!",
        "th": "รันย้อนกลับจาก `100%` ค่อย ๆ หรี่ลับขอบฟ้าลงเหลือ `0%` เป็นโคมไฟกล่อมนอนยามค่ำคืน!"
      },
      {
        "color": "green",
        "en": "2. Countdown Bedside Timer (<span class=\"hl-en\">Box #04 Knob</span>) — Dial how many hours until dawn starts (`1..9 hours`)!",
        "th": "ใช้ปุ่มหมุนตั้งเวลาล่วงหน้าว่าจะให้พระอาทิตย์เริ่มขึ้นในอีกกี่ชั่วโมง!"
      },
      {
        "color": "amber",
        "en": "3. Motion Wave Snooze (<span class=\"hl-en\">Box #10 IR</span>) — Wave a sleepy hand above the lamp to snooze birdsong for 5 minutes!",
        "th": "โบกมือเหนือโคมไฟเพื่อสั่งพักเสียงปลุก (Snooze) แบบไม่ต้องควานหาปุ่มกด!"
      }
    ]
  },
  {
    "id": "I-28",
    "level": "Intermediate",
    "coverPill": "DJ Tap-Tempo BPM",
    "titleEn": "DJ Tap-Tempo BPM Analyzer & Beat-Sync Ring!",
    "titleTh": "เครื่องวัดจังหวะเพลง BPM จากการเคาะปุ่มพร้อมไฟวงแหวนเต้นตรงบีต!",
    "theme": "tap-bpm-finder",
    "oledPreview": "TEMPO: 124 BPM [4/4]",
    "callout": "124 BPM!",
    "introEn": "Listen to any song playing in the room, tap your <span class=\"hl-en\">Arcade Beat Pad (#18)</span> 4 times along with the kick drum, and watch Pico compute the song's exact <span class=\"hl-en\">Beats Per Minute (BPM)</span> on <span class=\"hl-en\">OLED (#11)</span> while locking your <span class=\"hl-en\">12-LED Halo Ring (#17)</span> to pulse in sync with the music!",
    "introTh": "เปิดเพลงโปรดคลอในห้อง แล้วตบจังหวะลงบน <span class=\"hl-th\">ปุ่มอาเขต (#18)</span> ตามเสียงกลองสัก 4 ครั้ง บอร์ด Pico จะคำนวณความเร็วเพลงเป็นค่า <span class=\"hl-th\">BPM (Beats Per Minute)</span> ขึ้นจอ <span class=\"hl-th\">OLED (#11)</span> พร้อมซิงก์ <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> ให้กะพริบหมุนเข้าจังหวะบีตเพลงนั้นโดยอัตโนมัติ!",
    "buddyEn": "\"Since 1 minute has `60,000 milliseconds`, if the average time between your taps is `500 ms`, the song tempo is `60000 / 500 = 120 BPM`—the exact formula inside Pioneer DJ mixers!\"",
    "buddyTh": "\"ใน 1 นาทีมี `60,000 มิลลิวินาที` ดังนั้นถ้าระยะเวลาเฉลี่ยระหว่างการเคาะแต่ละจังหวะเท่ากับ `500 ms` ความเร็วเพลงก็คือ `60000 ÷ 500 = 120 BPM` ซึ่งเป็นสมการเดียวกับที่อยู่ในเครื่องมิกเซอร์ของดีเจมืออาชีพเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Rolling Interval Averaging</span> — Averages the newest 4 tap intervals (`sum(gaps)/len(gaps)`) to smooth human jitter.",
        "th": "<span class=\"hl-th\">การหาค่าเฉลี่ยเคลื่อนที่ 4 จังหวะ</span> ช่วยเกลี่ยจังหวะนิ้วมือให้ได้ค่า BPM นิ่งและแม่นยำ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Reciprocal Tempo Conversion</span> — `bpm = 60000 // avg_ms` converts period `T` into frequency per minute.",
        "th": "<span class=\"hl-th\">สมการแปลงคาบเวลาเป็นความถี่ต่อนาที</span> หาร `60,000` ด้วยเวลาเฉลี่ยเป็นมิลลิวินาที"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Non-Blocking Phase Oscillator</span> — Flashes Beat `1` Gold and Beats `2–4` Cyan while still listening for new taps!",
        "th": "<span class=\"hl-th\">นาฬิกาไฟเต้นตามบีตแบบไม่ค้างลูป</span> แยกสีจังหวะตกห้องที่ 1 (สีทอง) กับจังหวะ 2-3-4 (สีฟ้า) สวยงาม!"
      }
    ],
    "parts": [
      "b01",
      "b18",
      "b17",
      "b11"
    ],
    "concept": {
      "inLabel": "Tap Pad #18",
      "inSub": "เคาะตามบีตเพลง 4 ครั้ง",
      "mcuLabel": "60000 // avg_gap",
      "mcuSub": "คำนวณ BPM เฉลี่ย",
      "outLabel": "OLED + Beat Halo",
      "outSub": "โชว์ BPM + ไฟเต้นตรงบีต!",
      "formula": "BPM = 60,000 ms ÷ Average_Tap_Interval_ms"
    },
    "conceptEn": "Notice how Beat 1 of every 4/4 bar flashes bright Gold across the whole ring, while Beats 2, 3, and 4 pulse Neon Cyan—just like Ableton Live!",
    "conceptTh": "สังเกตจังหวะห้องเพลง `4/4`: จังหวะที่ `1` (Downbeat) วงแหวนไฟจะสว่างสีทองอร่าม ส่วนจังหวะ `2, 3, 4` จะกะพริบสีฟ้านีออน เหมือนหน้าจอโปรแกรมทำเพลงระดับโลก!",
    "gogglesEn": "If you pause tapping for more than `2.5 seconds` (`dt > 2500`), the gap list starts fresh automatically for a new song!",
    "gogglesTh": "ถ้าหยุดเคาะเว้นช่วงไปเกิน `2.5 วินาที` แล้วกลับมาเคาะเพลงใหม่ เครื่องจะล้างค่าเก่าแล้วเริ่มจับจังหวะเพลงใหม่ให้ทันทีอัตโนมัติค่ะ!",
    "sim": {
      "labelEn": "Tap Interval Between Drum Beats (300 – 1000 ms):",
      "labelTh": "ลองเลื่อนระยะห่างเวลาระหว่างการเคาะบีต (ยิ่งเคาะถี่ ms น้อย ค่า BPM ยิ่งสูง!):",
      "min": 300,
      "max": 1000,
      "init": 480,
      "unit": "ms",
      "cut": 500,
      "op": "<=",
      "btnA": "🎧 Dance House Beat (468 ms = 128 BPM)",
      "valA": 468,
      "btnB": "🎹 Chill Lo-Fi Beat (750 ms = 80 BPM)",
      "valB": 750,
      "alertTxt": "UPBEAT DANCE TEMPO (>= 120 BPM)! Fast 4/4 Halo Strobe!",
      "safeTxt": "Chill Groove Tempo (< 120 BPM) • Smooth Beat-Synced Halo"
    },
    "hookupModules": [
      {
        "name": "TAP PAD #18",
        "pin": "SW:14 LED:16",
        "picoPin": "GP14/16",
        "color": "#38bdf8"
      },
      {
        "name": "BEAT HALO #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#a855f7"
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
        "cls": "wire-line",
        "txt": "● DJ TAP BUTTON (#18): Switch → <span class=\"pin-hl\">GP14</span> &amp; GND | Dome LED+ → <span class=\"pin-hl\">GP16</span>, LED– → GND"
      },
      {
        "cls": "wire-purple",
        "txt": "● 12-LED BEAT RING (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Milliseconds Per Minute",
        "qEn": "How many milliseconds are in `1 full minute` (`60 sec × 1000 ms`) so `bpm = ... // avg` computes Beats Per Minute?",
        "qTh": "ใน `1 นาที` มีทั้งหมดกี่มิลลิวินาที (`60 × 1000`) สำหรับตั้งหารหาค่า `BPM`?",
        "opts": [
          {
            "v": "60000",
            "lbl": "60000",
            "ok": true,
            "en": "Exact DJ math! 60,000 ms / 500 ms per beat = 120 Beats Per Minute!",
            "th": "แม่นเป๊ะค่ะ! 60,000 ms ÷ 500 ms ต่อจังหวะ = 120 ครั้งต่อนาที (120 BPM)"
          },
          {
            "v": "1000",
            "lbl": "1000",
            "ok": false,
            "en": "1000 ms is only 1 second (Beats Per Second, not Per Minute)!",
            "th": "1000 คือแค่ 1 วินาที ไม่ใช่ 1 นาทีค่ะ"
          },
          {
            "v": "60",
            "lbl": "60",
            "ok": false,
            "en": "60 / 500 integer-divides to 0 BPM!",
            "th": "60 ÷ 500 จะได้ 0 BPM ตลอดเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Rolling 4-Tap Window",
        "qEn": "Slice `gaps = gaps[-...:]` so we always average only the `4` freshest tap intervals:",
        "qTh": "ตัดลิสต์ `gaps[-...:]` เพื่อเก็บเฉพาะระยะเวลาการเคาะ `4` ครั้งล่าสุดมาหาค่าเฉลี่ยเสมอ:",
        "opts": [
          {
            "v": "4",
            "lbl": "4",
            "ok": true,
            "en": "Responsive & steady! 4 beats (one 4/4 bar) locks onto tempo changes swiftly!",
            "th": "สมดุลเยี่ยมค่ะ! เฉลี่ย 4 จังหวะล่าสุด (1 ห้องเพลง) ได้ค่านิ่งและตามเพลงใหม่ทันใจ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "gaps[-0:] keeps every old tap forever and never forgets old songs!",
            "th": "-0 จะเก็บค่าเก่าสะสมไม่ยอมตัดทิ้งเลยค่ะ"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "999 averages hundreds of old taps so changing songs feels sluggish!",
            "th": "999 เก็บค่าเก่ายาวเกินไป เวลาเปลี่ยนเพลงค่าจะปรับตามช้าค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • 4/4 Bar Beat Counter",
        "qEn": "Wrap `beat = (beat + 1) % ...` so the bar counter cycles cleanly across `4` beats (`0, 1, 2, 3`):",
        "qTh": "วนตัวนับจังหวะในห้องเพลง `4/4` (`0, 1, 2, 3`) ด้วยเครื่องหมายมอดูโล `% ...`:",
        "opts": [
          {
            "v": "4",
            "lbl": "4",
            "ok": true,
            "en": "1-2-3-4, 1-2-3-4! Beat 0 flashes Gold downbeat and 1,2,3 flash Cyan!",
            "th": "เข้าจังหวะ 1-2-3-4 เป๊ะค่ะ! จังหวะแรกสว่างสีทองและอีก 3 จังหวะสีฟ้า"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "% 1 stays stuck at 0 forever!",
            "th": "% 1 จะติดอยู่ที่เลข 0 ตลอดค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "% 0 crashes with ZeroDivisionError!",
            "th": "หารเอาเศษด้วย 0 โปรแกรมจะค้างทันทีค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, I2C",
        "en": "Imports Pin and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Halo Ring, and millisecond clock.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ 12 ดวง และนาฬิกาจับจังหวะ"
      },
      {
        "c": "tap = Pin(14, Pin.IN, Pin.PULL_UP); dome = Pin(16, Pin.OUT)",
        "en": "Arcade tap button GP14 and dome LED GP16.",
        "th": "ปุ่มเคาะบีตที่ GP14 และไฟโดมปุ่มที่ GP16"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Beat-Sync Halo on GP28.",
        "th": "วงแหวนไฟซิงก์จังหวะ 12 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "DJ BPM analyzer screen.",
        "th": "หน้าจอมอนิเตอร์ BPM ของดีเจ"
      },
      {
        "c": "gaps = []; last_tap = 0; period = 500; bpm = 120; nxt = time.ticks_ms(); beat = 0; prev = 1",
        "en": "Defaults to 120 BPM (500 ms period) on boot.",
        "th": "เริ่มต้นที่จังหวะมาตรฐาน 120 BPM (คาบ 500 ms)"
      },
      {
        "c": "while True:",
        "en": "Non-blocking tap detector & beat-sync clock!",
        "th": "ลูปจับจังหวะเคาะพร้อมไฟเต้นตามบีตแบบไม่บล็อก!"
      },
      {
        "c": "    now = time.ticks_ms(); b = tap.value()",
        "en": "Captures current millisecond & tap button state.",
        "th": "อ่านเวลาปัจจุบันและสถานะปุ่มเคาะ"
      },
      {
        "c": "    if b == 0 and prev == 1:",
        "en": "Fresh beat tap detected!",
        "th": "ตรวจพบจังหวะตบปุ่มครั้งใหม่!"
      },
      {
        "c": "        dt = time.ticks_diff(now, last_tap); last_tap = now; beat = 0; nxt = now",
        "en": "Measures ms since previous tap & phase-aligns Beat 1!",
        "th": "วัดระยะห่างจากครั้งก่อนและซิงก์จังหวะตกห้องที่ 1 ทันที!"
      },
      {
        "c": "        if 200 < dt < 2000:",
        "en": "Valid musical tempo range (30..300 BPM).",
        "th": "กรองเฉพาะช่วงความเร็วเพลงจริง (30..300 BPM)"
      },
      {
        "c": "            gaps = (gaps + [dt])[-{{2}}:]",
        "en": "Keeps rolling window of newest 4 tap intervals!",
        "th": "เก็บค่าเฉลี่ยเคลื่อนที่ 4 จังหวะล่าสุด!",
        "cp": "cp2"
      },
      {
        "c": "            period = sum(gaps) // len(gaps); bpm = {{1}} // period",
        "en": "Computes average period & BPM = 60000 // avg!",
        "th": "คำนวณคาบเวลาเฉลี่ยและแปลงเป็นค่า BPM!",
        "cp": "cp1"
      },
      {
        "c": "        elif dt >= 2500: gaps = []",
        "en": "Long pause resets tap history for a new song.",
        "th": "หากเว้นมือนานเกิน 2.5 วิ ให้เริ่มนับเพลงใหม่อัตโนมัติ"
      },
      {
        "c": "    prev = b",
        "en": "Updates edge memory.",
        "th": "จำสถานะปุ่มรอบล่าสุด"
      },
      {
        "c": "    if time.ticks_diff(now, nxt) >= 0:",
        "en": "Beat clock tick! Flash synced Halo & Dome LED!",
        "th": "ถึงจังหวะบีต! สั่งไฟวงแหวนและไฟปุ่มสว่างตรงเพลง!"
      },
      {
        "c": "        col = (95, 70, 0) if beat == 0 else (0, 65, 90)",
        "en": "Beat 1 = Gold Downbeat; Beats 2–4 = Neon Cyan!",
        "th": "จังหวะที่ 1 สีทองอร่าม จังหวะ 2-3-4 สีฟ้านีออน!"
      },
      {
        "c": "        np.fill(col); np.write(); dome.high()",
        "en": "Flashes ring and button dome.",
        "th": "จุดไฟสว่างพร้อมกัน"
      },
      {
        "c": "        oled.fill(0); oled.text(\"DJ TAP TEMPO\", 16, 2)",
        "en": "Draws DJ console title.",
        "th": "วาดหัวข้อดีเจคอนโซล"
      },
      {
        "c": "        oled.text(str(bpm) + \" BPM  [\" + str(beat+1) + \"/4]\", 10, 18); oled.show()",
        "en": "Shows locked BPM and live 1/4..4/4 beat count!",
        "th": "แสดงตัวเลข BPM และจังหวะห้องเพลง 1/4..4/4!"
      },
      {
        "c": "        beat = (beat + 1) % {{3}}; nxt = time.ticks_add(now, period)",
        "en": "Schedules next beat flash exactly 'period' ms ahead!",
        "th": "นัดเวลาจังหวะบีตถัดไปล่วงหน้าเป๊ะ!",
        "cp": "cp3"
      },
      {
        "c": "    elif time.ticks_diff(now, time.ticks_add(nxt, -period + 90)) >= 0:",
        "en": "90 ms after flash → turn off strobe cleanly.",
        "th": "หลังสว่างครบ 90 ms ให้หรี่ไฟพักรอจังหวะหน้า"
      },
      {
        "c": "        np.fill((0,0,0)); np.write(); dome.low()",
        "en": "Crisp strobe decay.",
        "th": "ดับไฟเพื่อให้เห็นจังหวะกระแทกบีตคมชัด"
      },
      {
        "c": "    time.sleep_ms(8)",
        "en": "High-precision 125 Hz timing resolution!",
        "th": "ความละเอียดการจับเวลาสูง 125 ครั้งต่อวินาที!"
      }
    ],
    "states": {
      "aTop": "TAPPING TO SONG",
      "aScreen": "128 BPM  [1/4] GOLD!",
      "aEn": "Phase-Locked Downbeat",
      "aTh": "เคาะตามเพลง • ล็อกจังหวะที่ 1 สีทอง",
      "bTop": "HANDS-FREE SYNC!",
      "bScreen": "128 BPM  [3/4] CYAN!",
      "bEn": "Pulses On Beat Automatically!",
      "bTh": "ปล่อยมือแล้วไฟยังเต้นตรงเพลงเป๊ะ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice line 10 sets `nxt = now; beat = 0` on every tap—so even if a live drummer drifts slightly, one single tap nudges Beat 1 right back on phase!",
        "th": "ทุกครั้งที่แตะปุ่ม บรรทัดที่ 10 จะดึงจังหวะที่ 1 (`beat = 0`) มาตรงกับมือเราทันที เหมือนปุ่ม Beat-Sync บนเครื่องดีเจจริง!"
      },
      {
        "color": "rose",
        "en": "2. Want audible metronome clicks too? Add <span class=\"hl-en\">Buzzer (#05)</span> on `GP15` for a studio practice click-track!",
        "th": "เสียบลำโพง <span class=\"hl-th\">Box #05</span> เพิ่มที่ขา `GP15` เพื่อเปิดเสียงคลิกเมโทรนอมซ้อมดนตรีควบคู่กับแสงไฟได้เลยค่ะ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Genre Classifier — Print `\"GENRE: HIP-HOP\"` (`85–100`), `\"HOUSE\"` (`120–130`), or `\"DRUM&BASS\"` (`165+`) automatically!",
        "th": "ให้จอวิเคราะห์แนวเพลงจากค่า BPM อัตโนมัติ เช่น Lo-Fi, Pop, House หรือ Drum &amp; Bass!"
      },
      {
        "color": "green",
        "en": "2. Fine-Pitch Bend Fader (<span class=\"hl-en\">Box #20</span>) — Nudge BPM `±8%` up or down with the linear slide fader like a turntable pitch slider!",
        "th": "พ่วงสไลเดอร์เฟดเดอร์ปรับเร่ง/หน่วง BPM ละเอียด `±8%` เหมือนสไลเดอร์เครื่องเล่นแผ่นเสียงดีเจ!"
      },
      {
        "color": "amber",
        "en": "3. Rotating Chaser Beat — Light 3 spinning LEDs per beat around the 12-LED ring (`beat*3 .. beat*3+2`)!",
        "th": "เปลี่ยนจากการกะพริบทั้งวงเป็นไฟวิ่งทีละเสี้ยววงกลม (3 ดวงต่อ 1 จังหวะ) ครบ 4 จังหวะวนครบรอบวงแหวนพอดี!"
      }
    ]
  },
  {
    "id": "I-29",
    "level": "Intermediate",
    "coverPill": "Bat-Sonar Pitch Cane",
    "titleEn": "Echolocation Bat-Sonar Assistive Pitch Cane!",
    "titleTh": "ไม้เท้าโซนาร์ค้างคาวจำลอง แปลงระยะสิ่งกีดขวางเป็นระดับเสียงนำทาง!",
    "theme": "sonar-bat-goggles",
    "oledPreview": "SONAR: 24cm -> FAST!",
    "callout": "ECHOLOCATION!",
    "introEn": "Discover how bats navigate pitch-dark caves and how smart assistive canes guide visually impaired walkers! Point your handheld battery-powered <span class=\"hl-en\">HC-SR04 Ultrasonic Sonar (#13)</span> around the room—closer walls trigger <span class=\"hl-en\">higher-pitched, faster radar chirps</span> on <span class=\"hl-en\">Buzzer (#05)</span> so you can *\"see with your ears\"* eyes-closed!",
    "introTh": "ทดลองระบบนำทางของค้างคาวและนวัตกรรมไม้เท้าอัจฉริยะเพื่อผู้พิการทางสายตา! ถือชุด <span class=\"hl-th\">โซนาร์อัลตราโซนิก (#13)</span> พลังงานถ่านพกพาส่องสำรวจรอบห้อง ยิ่งเข้าใกล้กำแพงหรือสิ่งกีดขวาง <span class=\"hl-th\">ลำโพง (#05)</span> จะยิ่งส่งเสียงเตือนความถี่สูงขึ้นและถี่รัวขึ้น จนสามารถหลับตาเดินหลบสิ่งกีดขวางได้ด้วยการฟังเสียง!",
    "buddyEn": "\"Bats emit `40–100 kHz` ultrasonic clicks (our HC-SR04 emits `40 kHz`!) and their auditory cortex maps echo return time directly into a 3D spatial soundscape!\"",
    "buddyTh": "\"ค้างคาวปล่อยคลื่นเสียงอัลตราโซนิกความถี่ `40–100 kHz` (โมดูล HC-SR04 ของเราก็ปล่อยคลื่น `40 kHz` เท่าค้างคาวเป๊ะ!) แล้วสมองของมันจะแปลเวลาเสียงสะท้อนกลับมาเป็นแผนที่ 3 มิติในความมืด!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">40 kHz Time-of-Flight Ranging</span> — Measures echo round-trip in microseconds from `5 cm` to `120 cm`.",
        "th": "<span class=\"hl-th\">การวัดเวลาเดินทางคลื่นอัลตราโซนิก 40 kHz</span> คำนวณระยะสิ่งกีดขวางแม่นยำตั้งแต่ 5 ถึง 120 ซม."
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Dual-Cue Auditory Mapping</span> — Maps distance inversely onto BOTH tone frequency (`Hz`) AND chirp gap (`ms`)!",
        "th": "<span class=\"hl-th\">การเข้ารหัสเสียง 2 มิติ</span> ยิ่งใกล้ เสียงยิ่งแหลมสูงขึ้นและจังหวะติ๊ดยิ่งถี่รัวขึ้นเหมือนเซนเซอร์ถอยรถ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Untethered Handheld Mobility</span> — Runs wirelessly off `Box #16 (4×AA + 1N4002)` for real room exploration!",
        "th": "<span class=\"hl-th\">พกพาเดินสำรวจไร้สาย</span> ใช้ไฟจากรางถ่านเดินถือสแกนหลบสิ่งกีดขวางรอบบ้านได้จริง!"
      }
    ],
    "parts": [
      "b01",
      "b13",
      "b02",
      "b05",
      "b16"
    ],
    "concept": {
      "inLabel": "40kHz Sonar #13",
      "inSub": "ส่องคลื่นสะท้อนวัตถุ",
      "mcuLabel": "Pitch & Rate Map",
      "mcuSub": "ใกล้ = แหลม + ถี่รัว!",
      "outLabel": "Audio Radar #05",
      "outSub": "ฟังเสียงรู้ระยะหลับตาเดิน!",
      "formula": "freq = 2200 - dist*14 Hz  •  gap = dist * 4 ms  (Active < 100 cm)"
    },
    "conceptEn": "Close your eyes (with a family spotter watching!) and sweep your breadboard slowly left and right—you can hear doorways (`silent > 100 cm`) vs chairs (`rapid chirps < 40 cm`) effortlessly!",
    "conceptTh": "ลองหลับตา (โดยมีคนในบ้านคอยดูใกล้ ๆ) แล้วค่อย ๆ หันบอร์ดกวาดซ้าย-ขวา คุณจะแยกออกได้ทันทีด้วยหูว่าตรงไหนคือช่องประตูโล่ง (`เสียงเงียบ > 100 ซม.`) และตรงไหนมีสิ่งกีดขวางขวางอยู่ (`เสียงติ๊ดถี่รัว < 40 ซม.`)!",
    "gogglesEn": "Power HC-SR04 VCC from the `5.3V Red Rail` (`Box #16 + 1N4002`) and ALWAYS step down `Echo → GP3` with `1kΩ + 2kΩ` resistors (#02)!",
    "gogglesTh": "จ่ายไฟเลี้ยงโซนาร์จากรางไฟบวก `Box #16 + ไดโอด 1N4002` และต่อวงจรแบ่งแรงดัน `1kΩ + 2kΩ` ที่สาย `Echo → GP3` เสมอนะคะ!",
    "sim": {
      "labelEn": "Sweep Handheld Bat-Sonar Toward Obstacle (6 – 130 cm):",
      "labelTh": "ลองเลื่อนระยะห่างระหว่างหัวโซนาร์ค้างคาวกับสิ่งกีดขวางข้างหน้า (6 – 130 ซม.):",
      "min": 6,
      "max": 130,
      "init": 26,
      "unit": "cm",
      "cut": 45,
      "op": "<=",
      "btnA": "🦇 Wall Right Ahead! (15 cm)",
      "valA": 15,
      "btnB": "🚪 Open Hallway (115 cm)",
      "valB": 115,
      "alertTxt": "CLOSE OBSTACLE (<= 45 cm)! Rapid High-Pitch Radar Chirps!",
      "safeTxt": "Clear Path Ahead (> 45 cm) • Calm Slow Ping / Quiet"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/VCC",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "SONAR #13 + 1k/2k",
        "pin": "T:GP2 E:GP3",
        "picoPin": "GP2/GP3",
        "color": "#0284c7"
      },
      {
        "name": "ECHOLOCATE #05",
        "pin": "S → GP15",
        "picoPin": "GP15",
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● PORTABLE BATTERY (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; HC-SR04 VCC"
      },
      {
        "cls": "wire-line",
        "txt": "● SONAR (#13 + #02): Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ → <span class=\"pin-hl\">GP3</span> (+ 2kΩ from GP3 to GND)"
      },
      {
        "cls": "wire-amber",
        "txt": "● AUDIO GUIDE (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Speed of Sound Factor",
        "qEn": "Convert round-trip echo microseconds `t` to one-way centimeters (`0.0343 cm/µs ÷ 2`) using `(t * ...) / 2`:",
        "qTh": "แปลงเวลาคลื่นเสียงไป-กลับ `t` (ไมโครวินาที) เป็นระยะทางเซนติเมตรด้วยค่าความเร็วเสียง `(t * ...) / 2`:",
        "opts": [
          {
            "v": "0.0343",
            "lbl": "0.0343",
            "ok": true,
            "en": "Exact acoustic physics! 343 m/s = 0.0343 cm/µs, divided by 2 for one-way range!",
            "th": "ฟิสิกส์คลื่นเสียงแม่นเป๊ะค่ะ! 0.0343 ซม./ไมโครวินาที หาร 2 ได้ระยะห่างจริง"
          },
          {
            "v": "9.81",
            "lbl": "9.81",
            "ok": false,
            "en": "9.81 is Earth gravity acceleration, not speed of sound!",
            "th": "9.81 คือค่าแรงโน้มถ่วงโลก ไม่ใช่ความเร็วเสียงค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Multiplying by 0 always reports 0 cm!",
            "th": "คูณ 0 จะได้ระยะ 0 ซม. ตลอดเวลาค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Active Detection Range",
        "qEn": "Chirp guidance tones whenever an obstacle enters within `100` cm (`if d < ...:`), and stay peacefully silent in open hallways:",
        "qTh": "สั่งส่งเสียงเรดาร์นำทางเมื่อตรวจพบวัตถุเข้ามาอยู่ในระยะใกล้กว่า `100` ซม. (`if d < ...:`):",
        "opts": [
          {
            "v": "100",
            "lbl": "100",
            "ok": true,
            "en": "1-meter tactile halo! Open walkways stay quiet while nearby obstacles sing clearly.",
            "th": "ระยะ 1 เมตรเหมาะกับการเดินสำรวจมากค่ะ! ทางโล่งจะเงียบสงบ พอใกล้ของจึงส่งเสียงบอกระยะ"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "HC-SR04 minimum range is 2 cm, so < 1 cm would never chirp!",
            "th": "น้อยกว่า 1 ซม. ใกล้เกินระยะต่ำสุดของหัววัด เสียงจะไม่ดังเตือนเลยค่ะ"
          },
          {
            "v": "-10",
            "lbl": "-10",
            "ok": false,
            "en": "Distances are positive!",
            "th": "ระยะทางไม่มีค่าติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Closer = Faster Chirp Gap",
        "qEn": "Wait `time.sleep_ms(d * ...)` (`4` ms per cm) between chirps so `10 cm` chirps every `40 ms` (rapid!) and `80 cm` chirps every `320 ms` (calm):",
        "qTh": "ตั้งเวลาเว้นวรรคระหว่างเสียงติ๊ดเป็น `d * ...` (`4` ms ต่อซม.) เพื่อให้ยิ่งใกล้เสียงยิ่งรัวถี่ขึ้น:",
        "opts": [
          {
            "v": "4",
            "lbl": "4",
            "ok": true,
            "en": "Intuitive audio radar! Distance 10 cm → 25 chirps/sec; 80 cm → 3 chirps/sec!",
            "th": "ฟังเข้าใจทันทีโดยสัญชาตญาณค่ะ! ที่ 10 ซม. ดังรัวเร็ว ที่ 80 ซม. ดังห่างสบายหู"
          },
          {
            "v": "500",
            "lbl": "500",
            "ok": false,
            "en": "80 * 500 = 40,000 ms (40 seconds silence between pings)!",
            "th": "คูณ 500 จะเว้นวรรคนานถึง 40 วินาที เดินชนกำแพงก่อนเสียงดังรอบถัดไปค่ะ!"
          },
          {
            "v": "-2",
            "lbl": "-2",
            "ok": false,
            "en": "Negative sleep_ms is invalid!",
            "th": "เวลาหน่วงติดลบไม่ได้ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, time_pulse_us",
        "en": "Imports Pin, PWM audio guide, and microsecond echo timer.",
        "th": "ดึงคำสั่งขา Pin, ลำโพงนำทาง PWM และตัวจับเวลาเสียงสะท้อน"
      },
      {
        "c": "import time",
        "en": "Imports delay functions.",
        "th": "นำเข้าโมดูลเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN); buz = PWM(Pin(15))",
        "en": "Sonar on GP2/GP3 and pitch-guide buzzer on GP15.",
        "th": "โซนาร์ที่ขา GP2/3 และลำโพงบอกระยะที่ขา GP15"
      },
      {
        "c": "while True:",
        "en": "Continuous 40 kHz bat echolocation loop!",
        "th": "ลูปปล่อยคลื่นโซนาร์นำทางต่อเนื่อง!"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Emits 10 µs ultrasonic burst (8 cycles at 40 kHz).",
        "th": "ยิงคลื่นอัลตราโซนิก 40 kHz ออกไป 10 ไมโครวินาที"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 20000)",
        "en": "Measures echo flight time (up to ~3.4m).",
        "th": "จับเวลาที่คลื่นเสียงสะท้อนวัตถุกลับมา"
      },
      {
        "c": "    d = 150 if t < 0 else max(5, int((t * {{1}}) / 2))",
        "en": "Computes one-way obstacle distance in cm!",
        "th": "คำนวณเป็นระยะห่างเซนติเมตร!",
        "cp": "cp1"
      },
      {
        "c": "    if d < {{2}}:",
        "en": "Obstacle within 100 cm! Generate pitch + rhythm cue!",
        "th": "พบสิ่งกีดขวางในระยะ 100 ซม.! แปลงระยะเป็นความถี่และจังหวะเสียง!",
        "cp": "cp2"
      },
      {
        "c": "        buz.freq(2200 - d * 14); buz.duty_u16(22000); time.sleep_ms(32); buz.duty_u16(0)",
        "en": "Closer distance → higher pitch chirp (800..2130 Hz)!",
        "th": "ยิ่งใกล้ เสียงยิ่งแหลมสูง (800..2130 Hz)!"
      },
      {
        "c": "        time.sleep_ms(d * {{3}})",
        "en": "Closer distance → shorter pause (faster chirp rate)!",
        "th": "ยิ่งใกล้ ระยะเว้นวรรคยิ่งสั้น เสียงติ๊ดยิ่งถี่รัว!",
        "cp": "cp3"
      },
      {
        "c": "    else:",
        "en": "Open path (> 100 cm) → silent cruising.",
        "th": "ทางข้างหน้าโล่งเกิน 1 เมตร → เงียบเสียงเดินสบาย"
      },
      {
        "c": "        buz.duty_u16(0); time.sleep_ms(80)",
        "en": "Polls next sonar ping.",
        "th": "รอสแกนรอบถัดไป"
      }
    ],
    "states": {
      "aTop": "OPEN DOORWAY (120 cm)",
      "aScreen": "SILENT • CLEAR PATH",
      "aEn": "Zero Audio Clutter",
      "aTh": "ทางข้างหน้าโล่ง • เงียบไร้เสียงกวน",
      "bTop": "OBSTACLE NEAR (18 cm!)",
      "bScreen": "1948 Hz • RAPID CHIRPS!",
      "bEn": "Hear Distance With Eyes Shut!",
      "bTh": "เสียงแหลมรัวถี่ • รู้ระยะแม่นยำแม้มืดสนิท!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Soft curtains or angled pillows absorb 40 kHz ultrasound—sweep slowly so the beam catches edges cleanly!",
        "th": "ผ้าม่านหนาหรือหมอนนุ่ม ๆ อาจดูดซับคลื่นเสียงอัลตราโซนิกบางส่วน ลองค่อย ๆ กวาดมุมหัววัดสำรวจขอบวัตถุเหมือนค้างคาวจริงนะคะ!"
      },
      {
        "color": "rose",
        "en": "2. Always double-check the `1kΩ + 2kΩ` divider on `GP3` whenever running HC-SR04 from 5V!",
        "th": "ตรวจเช็กตัวต้านทาน `1kΩ + 2kΩ` ที่ขา `Echo → GP3` ให้แน่นหนาทุกครั้งก่อนเปิดสวิตช์รางถ่านค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. HUD Distance Visor (<span class=\"hl-en\">Box #11 OLED</span>) — Add OLED to show exact `cm` + radar bar for sighted co-pilots!",
        "th": "พ่วงจอ <span class=\"hl-th\">OLED Box #11</span> โชว์ตัวเลขระยะทางซม.ให้ผู้สังเกตการณ์ดูควบคู่กับเสียง!"
      },
      {
        "color": "green",
        "en": "2. Silent Colour Visor (<span class=\"hl-en\">Box #12 Strip</span>) — Replace audio with an 8-LED proximity bar for quiet libraries!",
        "th": "เปลี่ยนจากเสียงเป็นแถบกราฟไฟสีเขียว→เหลือง→แดงสำหรับใช้งานในห้องสมุดเงียบ ๆ!"
      },
      {
        "color": "amber",
        "en": "3. Dual-Zone Sweep (<span class=\"hl-en\">SG90 Servo</span>) — Pan the sonar Left/Right slightly and play low tone for Left obstacle, high tone for Right!",
        "th": "ติดเซอร์โวส่ายหัววัดซ้าย-ขวา แล้วแยกเสียงทุ้มเตือนฝั่งซ้าย เสียงแหลมเตือนฝั่งขวา แบบสเตอริโอ!"
      }
    ]
  },
  {
    "id": "I-30",
    "level": "Intermediate",
    "coverPill": "16-Key Melody Tracker",
    "titleEn": "16-Key Step Melody Recorder & Playback Studio!",
    "titleTh": "สตูดิโอคีย์แพด 16 ปุ่ม อัดทำนองเพลงที่แต่งเองแล้วกดเล่นวนซ้ำ!",
    "theme": "keypad-music-tracker",
    "oledPreview": "PLAY [5/8]: G4 392Hz",
    "callout": "RECORD & LOOP!",
    "introEn": "Turn your <span class=\"hl-en\">4×4 Matrix Keypad (#19)</span> into a pocket <span class=\"hl-en\"> Synthesizer &amp; Loop Recorder</span>! Keys `1..8` play a full C-Major octave (`C4..C5`), `*` clears your tape, and `#` loops your recorded melody back automatically with synchronized <span class=\"hl-en\">8-LED Rainbow Stage Lights (#12)</span> and <span class=\"hl-en\">OLED (#11)</span> note names!",
    "introTh": "เปลี่ยน <span class=\"hl-th\">คีย์แพด 16 ปุ่ม (#19)</span> เป็น <span class=\"hl-th\">ซินธิไซเซอร์และเครื่องอัดลูปดนตรีพกพา</span>! กดปุ่ม `1..8` บรรเลงโน้ตดนตรีครบบันไดเสียง (`โด เร มี ฟา ซอล ลา ที โดสูง`) ทุกโน้ตที่เล่นจะถูกบันทึกไว้ในหน่วยความจำ กด `*` เพื่อล้างเทปอัดใหม่ หรือกด `#` เพื่อให้เครื่องเล่นทำนองที่เราแต่งเองวนซ้ำพร้อมไฟเวที <span class=\"hl-th\">RGB 8 ดวง (#12)</span> และชื่อโน้ตบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Hardware music sequencers like the Roland TB-303 store your performance as a list of note numbers `[0, 2, 4, 7...]`—tiny bytes of memory instead of huge audio wave files, just like MIDI!\"",
    "buddyTh": "\"เครื่องซีเควนเซอร์ดนตรีระดับตำนานไม่ได้อัดเป็นไฟล์เสียงขนาดใหญ่ แต่บันทึกเป็นลิสต์หมายเลขตัวโน้ต `[0, 2, 4, 7...]` ใช้พื้นที่หน่วยความจำไม่กี่ไบต์แต่เล่นทำนองกลับออกมาได้คมชัดไม่จำกัดรอบ นี่คือหัวใจของระบบ MIDI เลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">MIDI-Style Event Recording</span> — Appends played note indices `0..7` (`and 8 = Rest`) into `song[]`.",
        "th": "<span class=\"hl-th\">การบันทึกข้อมูลตัวโน้ตแบบ MIDI</span> เก็บลำดับโน้ตและจังหวะหยุด (`0 = Rest`) เรียงไว้ในลิสต์สูงสุด 16 จังหวะ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Synchronized 8-LED Note Visualizer</span> — Each of the 8 scale notes `C4..C5` lights its own matching rainbow pixel!",
        "th": "<span class=\"hl-th\">ไฟเวที 8 ดวงประจำตัวโน้ต 8 เสียง</span> กดโน้ตตัวไหน หลอดไฟตำแหน่งนั้นจะสว่างสีประจำโน้ตตามทันที"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Auto-Loop Playback Engine</span> — Pressing `#` replays your entire composition hands-free!",
        "th": "<span class=\"hl-th\">โหมดเล่นวนซ้ำอัตโนมัติ</span> แต่งทำนองเสร็จกด `#` ปุ่มเดียว เครื่องบรรเลงโชว์พร้อมไฟวิ่งเองสุดเท่!"
      }
    ],
    "parts": [
      "b01",
      "b19",
      "b05",
      "b11",
      "b12"
    ],
    "concept": {
      "inLabel": "4×4 Keypad #19",
      "inSub": "1-8=โน้ต 0=พัก #=เล่น",
      "mcuLabel": "song.append(note)",
      "mcuSub": "อัดลำดับโน้ต MIDI",
      "outLabel": "Buzzer+Strip+OLED",
      "outSub": "บรรเลงลูป + ไฟ 8 สี!",
      "formula": "1..8 = C4..C5  •  0 = Rest  •  * = Clear Tape  •  # = Play Loop!"
    },
    "conceptEn": "Compose *\"Twinkle Twinkle\"* right now: tap `*` (Clear), then `1 1 5 5 6 6 5 0` (`C C G G A A G Rest`), then press `#` to watch and hear your studio perform it!",
    "conceptTh": "ลองแต่งท่อนฮิต *\"Twinkle Twinkle\"* ดูเลย: กด `*` (ล้างเทป) แล้วกด `1 1 5 5 6 6 5 0` (`โด โด ซอล ซอล ลา ลา ซอล เว้น`) จากนั้นกด `#` นั่งชมเครื่องเล่นเพลงและไฟวิ่งตามโน้ตที่เราแต่งเองได้เลย!",
    "gogglesEn": "During loop playback (`#`), tap `*` anytime to stop the loop and record a brand-new melody!",
    "gogglesTh": "ขณะที่เครื่องกำลังเล่นวนลูปเพลงอยู่ สามารถกดปุ่ม `*` ค้างครู่เดียวเพื่อหยุดลูปแล้วเริ่มอัดเพลงใหม่ได้ทุกเมื่อค่ะ!",
    "sim": {
      "labelEn": "Play Scale Keys 1 – 8 (C4 262 Hz → C5 523 Hz):",
      "labelTh": "ลองเลื่อนกดตัวโน้ตลำดับที่ 1 ถึง 8 บนคีย์แพด (โดต่ำ C4 → โดสูง C5):",
      "min": 1,
      "max": 8,
      "init": 5,
      "unit": "Note",
      "cut": 5,
      "op": ">=",
      "btnA": "🎵 High Octave C5 (Key 8 = 523 Hz)",
      "valA": 8,
      "btnB": "🎹 Middle C4 (Key 1 = 262 Hz)",
      "valB": 1,
      "alertTxt": "UPPER SCALE NOTE (G4..C5)! Recording Step + Rainbow Pixel Lit!",
      "safeTxt": "Lower Scale Note (C4..F4) Recorded Into Sequencer Memory!"
    },
    "hookupModules": [
      {
        "name": "4x4 KEYPAD #19",
        "pin": "R:10-13 C:18-21",
        "picoPin": "GP10..21",
        "color": "#ec4899"
      },
      {
        "name": "8-LED STRIP #12",
        "pin": "DIN → GP28",
        "picoPin": "GP28",
        "color": "#a855f7"
      },
      {
        "name": "OLED + BUZ #05",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● 4×4 KEYPAD (#19): Rows 1..4 → <span class=\"pin-hl\">GP10..GP13</span> | Cols 1..4 → <span class=\"pin-hl\">GP18..GP21</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● STAGE STRIP (#12): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DIN → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● SYNTH BUZZER (#05) &amp; OLED (#11): Buzzer S → <span class=\"pin-hl\">GP15</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Record Note to Tape",
        "qEn": "Which Python list method adds the newly played note `n` onto the end of `song` (`song....(n)`)?",
        "qTh": "คำสั่งใดของลิสต์ใน Python ใช้บันทึกตัวโน้ต `n` ที่เพิ่งกดต่อท้ายเข้าไปในหน่วยความจำ `song`?",
        "opts": [
          {
            "v": "append",
            "lbl": "song.append(n)",
            "ok": true,
            "en": "Recorded to tape! song.append(n) preserves every note in exact order!",
            "th": "อัดลงเทปเรียบร้อยค่ะ! song.append(n) เรียงลำดับโน้ตทุกตัวที่กดไว้ครบถ้วน"
          },
          {
            "v": "pop",
            "lbl": "song.pop(n)",
            "ok": false,
            "en": "pop() deletes notes instead of recording them!",
            "th": "pop() คือการลบทิ้ง ไม่ใช่การบันทึกเพิ่มค่ะ"
          },
          {
            "v": "clear",
            "lbl": "song.clear()",
            "ok": false,
            "en": "clear() erases your song!",
            "th": "clear() จะลบเพลงหายหมดค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Clear Tape Key",
        "qEn": "When the `*` key is pressed, reset `song` back to an <span class=\"hl-en\">empty list</span> `...` ready for a fresh composition:",
        "qTh": "เมื่อกดปุ่มล้างเทป (`*`) ต้องรีเซ็ตตัวแปร `song` กลับเป็นลิสต์ว่างข้อใด?",
        "opts": [
          {
            "v": "[]",
            "lbl": "[]",
            "ok": true,
            "en": "Fresh studio tape! [] empties the note list cleanly.",
            "th": "ถูกต้องค่ะ! [] ล้างลิสต์โน้ตเก่าออกเกลี้ยงพร้อมแต่งเพลงใหม่"
          },
          {
            "v": "[1,2,3]",
            "lbl": "[1,2,3]",
            "ok": false,
            "en": "[1,2,3] leaves unwanted notes at the start of every song!",
            "th": "[1,2,3] จะมีโน้ตเกินติดอยู่ต้นเพลงทุกครั้งค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 is an int, so song.append() would crash with AttributeError!",
            "th": "ถ้าตั้งเป็นเลข 0 คำสั่ง song.append() จะพังทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Play Loop Trigger",
        "qEn": "Trigger automatic playback of all notes in `song` when the bottom-right `#` key is pressed (`elif k == ... and song:`):",
        "qTh": "สั่งเริ่มบรรเลงเพลงที่อัดไว้เมื่อกดปุ่มมุมขวาล่าง (`elif k == ... and song:`):",
        "opts": [
          {
            "v": "\"#\"",
            "lbl": "\"#\"",
            "ok": true,
            "en": "Showtime! Pressing '#' plays back your recorded composition with synced stage LEDs!",
            "th": "เปิดคอนเสิร์ตเลยค่ะ! กด '#' ปุ๊บ เครื่องบรรเลงทำนองที่อัดไว้พร้อมไฟเวทีทันที"
          },
          {
            "v": "\"1\"",
            "lbl": "\"1\"",
            "ok": false,
            "en": "'1' plays note C4!",
            "th": "'1' คือปุ่มกดโน้ตโด (C4) ค่ะ"
          },
          {
            "v": "\"*\"",
            "lbl": "\"*\"",
            "ok": false,
            "en": "'*' is already our Clear Tape key!",
            "th": "'*' ใช้เป็นปุ่มล้างเทปไปแล้วค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM synth voice, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงดนตรี PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 8-LED stage bar, and clock.",
        "th": "นำเข้าจอภาพ แถบไฟเวที 8 ดวง และเวลา"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "Keypad row outputs GP10–GP13.",
        "th": "ขาแถวคีย์แพด GP10–GP13"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "Keypad column inputs GP18–GP21.",
        "th": "ขาคอลัมน์คีย์แพด GP18–GP21"
      },
      {
        "c": "KEYS = [\"123A\",\"456B\",\"789C\",\"*0#D\"]",
        "en": "16-key matrix layout.",
        "th": "ผังปุ่มคีย์แพด 16 ปุ่ม"
      },
      {
        "c": "HZ = [0, 262, 294, 330, 349, 392, 440, 494, 523]",
        "en": "0 = Rest, 1..8 = C4 D4 E4 F4 G4 A4 B4 C5!",
        "th": "ความถี่เสียง 0=หยุดพัก และ 1..8=โน้ต โด..โดสูง!"
      },
      {
        "c": "NM = [\"REST\",\"C4\",\"D4\",\"E4\",\"F4\",\"G4\",\"A4\",\"B4\",\"C5\"]",
        "en": "Note names for OLED studio readout.",
        "th": "ชื่อตัวโน้ตสำหรับโชว์บนหน้าจอ"
      },
      {
        "c": "COLS = [(90,0,20),(90,35,0),(80,75,0),(0,90,20),(0,80,80),(0,30,95),(55,0,95),(90,0,75)]",
        "en": "8 rainbow colours for pixels 0..7.",
        "th": "8 เฉดสีรุ้งประจำตัวโน้ตทั้ง 8 เสียง"
      },
      {
        "c": "buz = PWM(Pin(15)); strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "Synth buzzer GP15 and 8-LED visualizer GP28.",
        "th": "ลำโพงที่ GP15 และไฟโชว์โน้ตที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Studio tracker OLED.",
        "th": "หน้าจอสตูดิโออัดเพลง"
      },
      {
        "c": "def scan():",
        "en": "Scans 4×4 matrix for pressed key.",
        "th": "ฟังก์ชันสแกนอ่านปุ่มคีย์แพด"
      },
      {
        "c": "    for r in range(4):",
        "en": "Loops rows 0..3.",
        "th": "วนตรวจทีละแถว"
      },
      {
        "c": "        rows[r].low()",
        "en": "Pulls row r LOW.",
        "th": "ส่งสัญญาณ LOW เข้าแถว"
      },
      {
        "c": "        for c in range(4):",
        "en": "Checks columns 0..3.",
        "th": "เช็กทั้ง 4 คอลัมน์"
      },
      {
        "c": "            if cols[c].value() == 0: rows[r].high(); return KEYS[r][c]",
        "en": "Returns pressed key symbol.",
        "th": "คืนตัวอักษรของปุ่มที่ถูกกด"
      },
      {
        "c": "        rows[r].high()",
        "en": "Restores row HIGH.",
        "th": "คืนแถวเป็น HIGH"
      },
      {
        "c": "    return None",
        "en": "No key pressed.",
        "th": "ไม่มีปุ่มถูกกด"
      },
      {
        "c": "def play(n, ms, tag):",
        "en": "Plays note index 0..8 with synced LED & OLED!",
        "th": "ฟังก์ชันบรรเลงโน้ตพร้อมจุดไฟสีและขึ้นชื่อโน้ตบนจอ!"
      },
      {
        "c": "    strip.fill((0,0,0))",
        "en": "Clears previous note LED.",
        "th": "ดับไฟโน้ตก่อนหน้า"
      },
      {
        "c": "    if n > 0: strip[n-1] = COLS[n-1]; buz.freq(HZ[n]); buz.duty_u16(22000)",
        "en": "Lights matching rainbow LED & plays note pitch!",
        "th": "เปิดไฟสีประจำโน้ตและส่งความถี่เสียง!"
      },
      {
        "c": "    strip.write(); oled.fill(0); oled.text(tag, 0, 2); oled.text(\"NOTE: \" + NM[n], 0, 18); oled.show()",
        "en": "Updates tracker screen.",
        "th": "อัปเดตชื่อโน้ตและสถานะอัด/เล่นบนจอ"
      },
      {
        "c": "    time.sleep_ms(ms); buz.duty_u16(0); strip.fill((0,0,0)); strip.write(); time.sleep_ms(45)",
        "en": "Articulates crisp gap between notes.",
        "th": "ตัดหางเสียงโน้ตให้เป็นจังหวะคมชัด"
      },
      {
        "c": "song = []; oled.text(\"1-8:REC  #:PLAY\", 2, 12); oled.show()",
        "en": "Ready to record up to 24 notes!",
        "th": "พร้อมอัดทำนองเพลงที่คุณแต่งเอง!"
      },
      {
        "c": "while True:",
        "en": "Interactive studio loop!",
        "th": "ลูปสตูดิโอแต่งเพลง!"
      },
      {
        "c": "    k = scan()",
        "en": "Reads keypad.",
        "th": "อ่านปุ่มที่กด"
      },
      {
        "c": "    if k in (\"0\",\"1\",\"2\",\"3\",\"4\",\"5\",\"6\",\"7\",\"8\"):",
        "en": "Scale note (1..8) or Rest (0) pressed!",
        "th": "กดปุ่มตัวโน้ต 1..8 หรือปุ่มเว้นจังหวะ 0!"
      },
      {
        "c": "        n = int(k); song.{{1}}(n); play(n, 220, \"REC STEPS: \" + str(len(song)))",
        "en": "Appends note to song[] and plays live preview!",
        "th": "บันทึกโน้ตต่อท้ายเข้าลิสต์ song แล้วเล่นเสียงสด!",
        "cp": "cp1"
      },
      {
        "c": "    elif k == \"*\":",
        "en": "Clear Tape pressed!",
        "th": "กดปุ่ม * ล้างเทปอัดใหม่!"
      },
      {
        "c": "        song = {{2}}; oled.fill(0); oled.text(\"TAPE CLEARED!\", 12, 12); oled.show(); time.sleep_ms(300)",
        "en": "Wipes song list clean.",
        "th": "เคลียร์หน่วยความจำเพลงว่างเปล่า",
        "cp": "cp2"
      },
      {
        "c": "    elif k == {{3}} and song:",
        "en": "Play Loop ('#') pressed → perform recorded track!",
        "th": "กดปุ่ม '#' → บรรเลงเพลงที่อัดไว้ทั้งหมด!",
        "cp": "cp3"
      },
      {
        "c": "        for i, n in enumerate(song):",
        "en": "Steps through every recorded note.",
        "th": "ไล่เล่นโน้ตทีละตัวตั้งแต่ต้นจนจบ"
      },
      {
        "c": "            if scan() == \"*\": break",
        "en": "Allows '*' to stop playback early.",
        "th": "กด * หากต้องการหยุดกลางคัน"
      },
      {
        "c": "            play(n, 240, \"PLAY \" + str(i+1) + \"/\" + str(len(song)))",
        "en": "Performs note i with stage light!",
        "th": "เล่นเสียงโน้ตพร้อมไฟเวทีและเลขลำดับจังหวะ!"
      },
      {
        "c": "    time.sleep_ms(25)",
        "en": "Fast key polling.",
        "th": "รอกดโน้ตตัวถัดไป"
      }
    ],
    "states": {
      "aTop": "RECORDING MELODY",
      "aScreen": "REC STEPS: 7 | NOTE: G4",
      "aEn": "Live Play + MIDI Capture",
      "aTh": "กดดีดโน้ตสด • บันทึกลงความจำอัตโนมัติ",
      "bTop": "PRESSED # → PLAYBACK!",
      "bScreen": "PLAY 5/8 | NOTE: A4",
      "bEn": "Hands-Free Song + 8-LED Show!",
      "bTh": "เล่นเพลงที่แต่งเองพร้อมไฟ 8 สีสุดตระการตา!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Use keys `A, B, C, D` as instant preset songs or tempo selectors (`Fast 140 ms` vs `Ballad 340 ms`)!",
        "th": "ปุ่ม `A, B, C, D` ด้านขวาที่ยังว่าง สามารถเขียนโค้ดเพิ่มไว้ปรับความเร็วจังหวะ `เร็ว / ปานกลาง / ช้า` ตอนเล่นกลับได้เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Remember key `0` records a `REST` (silent beat)—essential for catchy syncopated rhythms!",
        "th": "ปุ่มเลข `0` ใช้บันทึกจังหวะหยุดเงียบ 1 จังหวะ (`REST`) ช่วยให้เพลงที่แต่งมีจังหวะจะโคนสมจริงมาก!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Live Tempo Knob (<span class=\"hl-en\">Box #04</span>) — Twist Rotary Knob during playback to speed up or slow down `ms` in real time!",
        "th": "พ่วงปุ่มหมุน <span class=\"hl-th\">Box #04</span> หมุนเร่งหรือชะลอความเร็วเพลงสด ๆ ระหว่างที่เครื่องกำลังบรรเลง!"
      },
      {
        "color": "green",
        "en": "2. Continuous Infinite Loop — Wrap `for i, n in enumerate(song):` inside `while scan() != \"*\":` so your beat loops nonstop!",
        "th": "สั่งให้เพลงวนลูปซ้ำไม่รู้จบเป็นบีตแบ็กกิ้งแทร็กจนกว่าจะกดปุ่ม `*` หยุด!"
      },
      {
        "color": "amber",
        "en": "3. Save Song to Flash (`open(\"song.txt\",\"w\")`) — Keep your composition saved on Pico even after unplugging USB!",
        "th": "บันทึกโน้ตที่แต่งไว้ลงไฟล์ในหน่วยความจำ Flash ของ Pico ถอดปลั๊กเสียบใหม่เพลงที่แต่งไว้ก็ยังอยู่ครบ!"
      }
    ]
  },
  {
    "id": "I-31",
    "level": "Intermediate",
    "coverPill": "Resistor Band Quiz",
    "titleEn": "Resistor Colour-Band LED Quiz Master!",
    "titleTh": "เกมทายค่าแถบสีตัวต้านทานจากหลอดไฟ RGB พิมพ์ตอบบนคีย์แพด!",
    "theme": "color-code-quiz",
    "oledPreview": "BRN-BLK-RED = 1000!",
    "callout": "1000 Ω!",
    "introEn": "Master the secret language of electronics engineers! Pico lights 3 glowing <span class=\"hl-en\">Resistor Colour Bands</span> on your <span class=\"hl-en\">8-LED RGB Strip (#12)</span> (`Band 1`, `Band 2`, `Multiplier ×10^n`)—decode the Ohms in your head, type your answer on <span class=\"hl-en\">4×4 Keypad (#19)</span>, and press `#` to check on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "ฝึกอ่านรหัสแถบสีตัวต้านทานแบบวิศวกรตัวจริงผ่านเกมสุดสนุก! บอร์ด Pico จะสุ่มแสดง <span class=\"hl-th\">แถบสีตัวต้านทาน 3 แถบ</span> สว่างบน <span class=\"hl-th\">หลอดไฟ RGB (#12)</span> (`หลักที่ 1`, `หลักที่ 2`, `ตัวคูณศูนย์`) ให้เราถอดรหัสค่าโอห์มในใจแล้วกดตัวเลขคำตอบบน <span class=\"hl-th\">คีย์แพด 16 ปุ่ม (#19)</span> ตามด้วย `#` เพื่อตรวจคำตอบสะสมแต้มบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Resistor colour bands follow the rainbow! `0=Black, 1=Brown, 2=Red, 3=Orange, 4=Yellow, 5=Green, 6=Blue, 7=Violet`—so `Red(2) Violet(7) Red(×100)` = `27 × 100 = 2700 Ω`!\"",
    "buddyTh": "\"รหัสสีตัวต้านทานเรียงตามสีรุ้งเลย: `0=ดำ, 1=น้ำตาล, 2=แดง, 3=ส้ม, 4=เหลือง, 5=เขียว, 6=น้ำเงิน, 7=ม่วง` เช่น `น้ำตาล(1) ดำ(0) แดง(เติมศูนย์ 2 ตัว)` ก็คือ `1000 โอห์ม (1kΩ)` นั่นเอง!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">IEC 60062 Colour-Band Math</span> — Computes `(d1 * 10 + d2) * (10 ** mult)` dynamically.",
        "th": "<span class=\"hl-th\">สูตรคำนวณรหัสสีมาตรฐานสากล IEC</span> นำเลขสองหลักแรกคูณด้วย `10 ยกกำลังตัวคูณ`"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Physical RGB Band Display</span> — Lights Pixels `1, 3, 5` with spaced gaps just like bands on a real resistor body!",
        "th": "<span class=\"hl-th\">จำลองแถบสีจริงบนหลอดไฟ</span> จุดไฟเว้นระยะหลอดที่ `1, 3, 5` ให้ดูเหมือนแถบสีคาดบนตัวต้านทานจริง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Interactive Streak Scorer</span> — Celebrates correct answers with green flash + arpeggio!",
        "th": "<span class=\"hl-th\">ระบบสะสมคะแนนตอบถูกต่อเนื่อง</span> ไฟกะพริบสีเขียวฉลองพร้อมดนตรีเมื่อถอดรหัสถูกต้อง!"
      }
    ],
    "parts": [
      "b01",
      "b12",
      "b19",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "4×4 Keypad #19",
      "inSub": "พิมพ์ค่าโอห์ม + กด #",
      "mcuLabel": "(10*a + b) * 10**m",
      "mcuSub": "ตรวจสูตรรหัสแถบสี",
      "outLabel": "RGB Bands + OLED",
      "outSub": "โชว์ 3 แถบสี + เฉลย!",
      "formula": "Ohms = (Band1 × 10 + Band2) × (10 ** Band3)"
    },
    "conceptEn": "Pull real resistors out of your `Box #02` baggies while playing to compare the printed bands against the glowing LED quiz!",
    "conceptTh": "หยิบตัวต้านทานของจริงจากซอง `Box #02` มาวางเทียบสีดูควบคู่ไปด้วย พอเล่นคล่องแล้วต่อไปมองตัวต้านทานปุ๊บจะรู้ค่าโอห์มได้ทันทีโดยไม่ต้องง้อมิเตอร์เลย!",
    "gogglesEn": "OLED Row 1 also shows the 3 colour abbreviations (`BRN BLK RED`) because NeoPixel LEDs cannot emit `\"dark brown\"` or `\"black\"` light brightly!",
    "gogglesTh": "บรรทัดบนของจอ OLED จะขึ้นชื่อย่อสีทั้ง 3 แถบ (`BRN BLK RED`) กำกับคู่กับไฟ RGB ด้วย เพื่อให้แยกสีดำ (`0 = ดับไฟ`) กับสีน้ำตาลได้อย่างชัดเจน 100% ค่ะ!",
    "sim": {
      "labelEn": "Decode Quiz Multiplier Band 3 (0 = ×1, 1 = ×10, 2 = ×100, 3 = ×1000):",
      "labelTh": "ลองเลื่อนค่าแถบสีที่ 3 (ตัวคูณเติมเลขศูนย์) ของตัวต้านทาน น้ำตาล(1)-ดำ(0):",
      "min": 0,
      "max": 4,
      "init": 2,
      "unit": "zeros",
      "cut": 2,
      "op": ">=",
      "btnA": "🔴 Red Band 3 (×100 = 1,000 Ω)",
      "valA": 2,
      "btnB": "🟤 Brown Band 3 (×10 = 100 Ω)",
      "valB": 1,
      "alertTxt": "KILO-OHM RANGE (>= 1,000 Ω)! Type 1000 + # To Score!",
      "safeTxt": "Low-Ohm Range (10..990 Ω) • Count Zeros Carefully!"
    },
    "hookupModules": [
      {
        "name": "4x4 KEYPAD #19",
        "pin": "R:10-13 C:18-21",
        "picoPin": "GP10..21",
        "color": "#10b981"
      },
      {
        "name": "BAND STRIP #12",
        "pin": "DIN → GP28",
        "picoPin": "GP28",
        "color": "#f59e0b"
      },
      {
        "name": "OLED + BUZ #5",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-green",
        "txt": "● 4×4 KEYPAD (#19): Rows 1..4 → <span class=\"pin-hl\">GP10..GP13</span> | Cols 1..4 → <span class=\"pin-hl\">GP18..GP21</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● 3-BAND STRIP (#12): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DIN → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11) &amp; BUZZER (#05): OLED → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • First Two Significant Digits",
        "qEn": "Combine digit 1 (`a`) in the tens place and digit 2 (`b`) in the ones place using `(a * ... + b)`:",
        "qTh": "รวมตัวเลขแถบแรก `a` (หลักสิบ) และแถบที่สอง `b` (หลักหน่วย) เข้าเป็นเลข 2 หลักด้วย `(a * ... + b)`:",
        "opts": [
          {
            "v": "10",
            "lbl": "10",
            "ok": true,
            "en": "Exact place-value math! Brown(1) and Black(0) → 1 * 10 + 0 = 10!",
            "th": "คณิตศาสตร์ค่าประจำหลักเป๊ะค่ะ! 1 * 10 + 0 = 10"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "a * 0 wipes out the first colour band completely!",
            "th": "คูณ 0 ค่าแถบสีแรกจะหายไปหมดค่ะ"
          },
          {
            "v": "1000",
            "lbl": "1000",
            "ok": false,
            "en": "Band 1 is the tens place (* 10), not thousands!",
            "th": "แถบแรกเป็นหลักสิบ (* 10) ไม่ใช่หลักพันค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Power-of-10 Multiplier",
        "qEn": "Multiply by `10` raised to the power `m` (`10⁰=1, 10¹=10, 10²=100`) using Python's exponent operator `10 ... m`:",
        "qTh": "ในภาษา Python เครื่องหมายใดใช้คำนวณเลขยกกำลัง `10 ยกกำลัง m` (`10 ... m`)?",
        "opts": [
          {
            "v": "**",
            "lbl": "10 ** m",
            "ok": true,
            "en": "Spot on! In Python, ** is exponentiation (10 ** 2 = 100)!",
            "th": "ถูกต้องค่ะ! เครื่องหมาย ** คือการยกกำลังในภาษา Python (10 ** 2 = 100)"
          },
          {
            "v": "//",
            "lbl": "10 // m",
            "ok": false,
            "en": "// is integer division (and crashes when m == 0)!",
            "th": "// คือการหารตัดเศษ (และจะแครชทันทีเมื่อ m เป็น 0) ค่ะ!"
          },
          {
            "v": "-",
            "lbl": "10 - m",
            "ok": false,
            "en": "10 - 2 is 8, not 100!",
            "th": "10 - 2 ได้ 8 ไม่ใช่ 100 ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Check Answer Match",
        "qEn": "Award `+1` score when the player's typed integer equals `ans` (`if int(typed or \"0\") == ...:`):",
        "qTh": "บวกคะแนนเมื่อค่าที่ผู้เล่นพิมพ์ตอบตรงกับคำตอบที่คำนวณไว้ (`== ...`):",
        "opts": [
          {
            "v": "ans",
            "lbl": "ans",
            "ok": true,
            "en": "Ding-ding-ding! Exact Ohm match awards +1 point and spawns the next resistor!",
            "th": "เก่งมากค่ะ! ตอบตรงกับค่า ans รับคะแนน +1 พร้อมสุ่มโจทย์ข้อต่อไปทันที"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "Resistor Ohms are never -1!",
            "th": "ค่าความต้านทานไม่มีทางติดลบค่ะ"
          },
          {
            "v": "999999",
            "lbl": "999999",
            "ok": false,
            "en": "Compare against ans, not a fixed number!",
            "th": "ต้องเทียบกับตัวแปรคำตอบ ans ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM quiz audio, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงเกมควิซ PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, random, time",
        "en": "Imports OLED, 8-LED colour bands, randomizer, and clock.",
        "th": "นำเข้าจอภาพ แถบไฟสี ตัวสุ่มโจทย์ และเวลา"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "4×4 keypad rows GP10–GP13.",
        "th": "ขาแถวคีย์แพด GP10–GP13"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "4×4 keypad columns GP18–GP21.",
        "th": "ขาคอลัมน์คีย์แพด GP18–GP21"
      },
      {
        "c": "KEYS = [\"123A\",\"456B\",\"789C\",\"*0#D\"]",
        "en": "Keypad character map.",
        "th": "ผังตัวอักษรคีย์แพด"
      },
      {
        "c": "NM = [\"BLK\",\"BRN\",\"RED\",\"ORG\",\"YEL\",\"GRN\",\"BLU\",\"VIO\"]",
        "en": "Resistor colour band names 0..7.",
        "th": "ชื่อย่อรหัสสี 0..7 (ดำ น้ำตาล แดง ส้ม เหลือง เขียว น้ำเงิน ม่วง)"
      },
      {
        "c": "RGB = [(0,0,0),(45,14,0),(95,0,0),(95,28,0),(85,75,0),(0,90,0),(0,20,95),(65,0,90)]",
        "en": "Matching RGB colours for bands 0..7!",
        "th": "ค่าสี RGB ประจำรหัสแถบสี 0..7!"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8); buz = PWM(Pin(15))",
        "en": "8-LED strip GP28 and buzzer GP15.",
        "th": "แถบไฟที่ GP28 และลำโพงที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Quiz display.",
        "th": "จอแสดงโจทย์และคำตอบ"
      },
      {
        "c": "def scan():",
        "en": "Scans matrix keypad.",
        "th": "ฟังก์ชันสแกนปุ่มกด"
      },
      {
        "c": "    for r in range(4):",
        "en": "Tests rows 0..3.",
        "th": "ไล่ตรวจทีละแถว"
      },
      {
        "c": "        rows[r].low()",
        "en": "Activates row r.",
        "th": "ส่ง LOW เข้าแถว"
      },
      {
        "c": "        for c in range(4):",
        "en": "Checks columns 0..3.",
        "th": "เช็กคอลัมน์"
      },
      {
        "c": "            if cols[c].value() == 0: rows[r].high(); return KEYS[r][c]",
        "en": "Returns pressed key.",
        "th": "คืนตัวอักษรปุ่มที่กด"
      },
      {
        "c": "        rows[r].high()",
        "en": "Restores row HIGH.",
        "th": "คืนไฟแถว HIGH"
      },
      {
        "c": "    return None",
        "en": "Idle.",
        "th": "ไม่มีปุ่มถูกกด"
      },
      {
        "c": "def new_q():",
        "en": "Generates random 3-band resistor & lights LEDs!",
        "th": "ฟังก์ชันสุ่มโจทย์ตัวต้านทานใหม่พร้อมจุดไฟแถบสี!"
      },
      {
        "c": "    a, b, m = random.randint(1,7), random.randint(0,7), random.randint(0,3)",
        "en": "Band1 (1..7), Band2 (0..7), Multiplier (10^0..10^3).",
        "th": "สุ่มแถบหลักสิบ หลักหน่วย และตัวคูณศูนย์ 0..3 ตัว"
      },
      {
        "c": "    strip.fill((0,0,0)); strip[1]=RGB[a]; strip[3]=RGB[b]; strip[5]=RGB[m]; strip[7]=(40,30,0); strip.write()",
        "en": "Lights 3 colour bands + Gold 5% tolerance band on pixel 7!",
        "th": "แสดงไฟ 3 แถบสีเว้นช่องสวยงาม + แถบทองค่าคลาดเคลื่อนดวงท้าย!"
      },
      {
        "c": "    return NM[a]+\"-\"+NM[b]+\"-\"+NM[m], (a * {{1}} + b) * (10 {{2}} m)",
        "en": "Returns band label string & exact Ohm answer!",
        "th": "คืนชื่อแถบสีและผลลัพธ์ค่าโอห์มที่ถูกต้อง!",
        "cp": "cp1"
      },
      {
        "c": "lbl, ans = new_q(); typed = \"\"; sc = 0",
        "en": "Starts Question #1.",
        "th": "เริ่มโจทย์ข้อแรก"
      },
      {
        "c": "while True:",
        "en": "Quiz input & grading loop!",
        "th": "ลูปรับคำตอบและตรวจคะแนน!"
      },
      {
        "c": "    k = scan()",
        "en": "Checks keypad.",
        "th": "อ่านปุ่มกด"
      },
      {
        "c": "    if k and k in \"0123456789\": typed = (typed + k)[-6:]; time.sleep_ms(190)",
        "en": "Appends digit to your Ohm guess.",
        "th": "พิมพ์ตัวเลขค่าโอห์ม"
      },
      {
        "c": "    elif k == \"*\": typed = \"\"; time.sleep_ms(190)",
        "en": "Clears typo.",
        "th": "กด * ลบตัวเลขที่พิมพ์ผิด"
      },
      {
        "c": "    elif k == \"#\":",
        "en": "Submit key pressed—grade answer!",
        "th": "กด # ส่งคำตอบตรวจผล!"
      },
      {
        "c": "        if int(typed or \"0\") == {{3}}:",
        "en": "Checks if your decoded Ohms match!",
        "th": "ตรวจว่าถอดรหัสค่าโอห์มถูกต้องหรือไม่!",
        "cp": "cp3"
      },
      {
        "c": "            sc += 1; buz.freq(1500); buz.duty_u16(22000); time.sleep_ms(220); buz.duty_u16(0)",
        "en": "Correct! Score +1 + victory chime!",
        "th": "ถูกต้อง! บวกคะแนน +1 พร้อมเสียงฉลอง"
      },
      {
        "c": "        else:",
        "en": "Missed → show real answer for 1.2s so you learn fast!",
        "th": "ถ้ายังไม่ตรง → เฉลยคำตอบที่ถูกให้จำได้แม่นขึ้น!"
      },
      {
        "c": "            oled.fill(0); oled.text(\"ANS: \" + str(ans) + \" Ohm\", 4, 12); oled.show()",
        "en": "Reveals true Ohm value.",
        "th": "แสดงเฉลยค่าโอห์มบนจอ"
      },
      {
        "c": "            buz.freq(240); buz.duty_u16(22000); time.sleep_ms(1100); buz.duty_u16(0)",
        "en": "Gentle study pause.",
        "th": "ส่งเสียงเตือนแล้วรอให้ดูเฉลย 1.1 วินาที"
      },
      {
        "c": "        lbl, ans = new_q(); typed = \"\"",
        "en": "Deals next random resistor!",
        "th": "สุ่มตัวต้านทานข้อถัดไปทันที"
      },
      {
        "c": "    oled.fill(0); oled.text(lbl + \" S:\" + str(sc), 0, 2)",
        "en": "Top row shows 3 colour codes & score.",
        "th": "บรรทัดบนโชว์ชื่อย่อแถบสีและคะแนนสะสม"
      },
      {
        "c": "    oled.text(\"OHM? \" + typed + \"_\", 0, 18); oled.show(); time.sleep_ms(25)",
        "en": "Bottom row shows live typed answer!",
        "th": "บรรทัดล่างโชว์ตัวเลขคำตอบที่กำลังพิมพ์!"
      }
    ],
    "states": {
      "aTop": "DECODING 3 LED BANDS",
      "aScreen": "RED-VIO-RED S:4 | OHM? 2700_",
      "aEn": "Pixels 1,3,5 Glow Bands",
      "aTh": "อ่านแถบสีไฟ RGB • พิมพ์ค่าโอห์ม",
      "bTop": "PRESSED # → CORRECT!",
      "bScreen": "2700 Ω = 2.7k!  SCORE: 5!",
      "bEn": "1500 Hz Chime + Next Quiz!",
      "bTh": "ตอบถูกบวกแต้ม • สุ่มโจทย์ข้อต่อไป!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice line 20 contains BOTH `{{1}}` and `{{2}}`—answer all 3 checkpoint cards to unlock Copy!",
        "th": "บรรทัดที่ 20 มีช่องเติมคำทั้ง `[1]` และ `[2]` ตอบการ์ดทั้ง 3 ข้อให้ครบเพื่อปลดล็อกปุ่มคัดลอกนะคะ"
      },
      {
        "color": "rose",
        "en": "2. Quick trick: Band 3 (`BLK=0, BRN=1, RED=2, ORG=3`) simply tells you HOW MANY ZEROS (`0`) to type after the first 2 digits!",
        "th": "เทคนิคคิดในใจไวจี๋: แถบสีที่ 3 บอกจำนวนเลขศูนย์ `0` ที่ต้องพิมพ์ต่อท้าย 2 ตัวแรกเลย (`ดำ=ไม่เติม, น้ำตาล=0, แดง=00, ส้ม=000`)!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Speed Timer Bonus — Award `+3` bonus points if you solve the resistor in under `4 seconds`!",
        "th": "จับเวลาโบนัส! ถ้าคิดเลขถอดรหัสสีเสร็จภายใน 4 วินาที รับแต้มคูณ 3!"
      },
      {
        "color": "green",
        "en": "2. Reverse Mode (Ohms → Pick Colours) — Show `\"4700 Ohm\"` on OLED and let the player pick the 3 band numbers `4-7-2`!",
        "th": "สลับโหมดย้อนกลับ! โจทย์บอกค่า `\"4700 โอห์ม\"` แล้วให้กดเลือกเลขสี `4-7-2` ให้ไฟติดตรงสี!"
      },
      {
        "color": "amber",
        "en": "3. 5-Band 1% Metal-Film Mode — Upgrade to 3 significant digits + multiplier just like your blue `Box #02` 1% resistors!",
        "th": "อัปเกรดเป็นโหมดอ่านค่าตัวต้านทาน 5 แถบสีความละเอียดสูง 1% เหมือนตัวสีฟ้าในกล่อง Box #02!"
      }
    ]
  },
  {
    "id": "I-32",
    "level": "Intermediate",
    "coverPill": "Rolling Marble Maze",
    "titleEn": "Joystick & Tilt Rolling Marble Labyrinth Maze!",
    "titleTh": "เกมกลิ้งลูกแก้วเขาวงกต หลบกำแพงเข้าเส้นชัยพร้อมเขย่าวาร์ป!",
    "theme": "tilt-maze-ball",
    "oledPreview": "MAZE LVL:2  (o) -> [G]",
    "callout": "GOAL!",
    "introEn": "Guide a gleaming pixel marble `(o)` through multi-wall labyrinths on <span class=\"hl-en\">128×32 OLED (#11)</span> using <span class=\"hl-en\">2-Axis Joystick (#14)</span>—and shake your <span class=\"hl-en\">Tilt Switch (#09)</span> to activate a 1-per-round <span class=\"hl-en\">Quantum Phase Dash</span>!",
    "introTh": "บังคับลูกแก้วพิกเซลกลิ้งลัดเลาะผ่านกำแพงเขาวงกตหลายด่านบนจอ <span class=\"hl-th\">OLED (#11)</span> ด้วย <span class=\"hl-th\">จอยสติ๊ก 2 แกน (#14)</span> เข้าสู่ประตูเส้นชัย `[G]` พร้อมลูกเล่นลับเขย่า <span class=\"hl-th\">เซนเซอร์เอียง (#09)</span> เพื่อใช้พลังพิเศษกระโดดข้ามซอกแคบ!",
    "buddyEn": "\"How do 2D RPGs and maze games block you from walking through walls? Test the NEXT coordinate `(nx, ny)` against every wall rectangle BEFORE updating `(mx, my)`!\"",
    "buddyTh": "\"เกมผจญภัย 2 มิติป้องกันไม่ให้ตัวละครเดินทะลุกำแพงได้อย่างไร? เคล็ดลับคือคำนวณพิกัดก้าวถัดไป `(nx, ny)` ไปเช็กการชนกับกรอบกำแพงทุกอันก่อน ถ้าไม่ชนจึงค่อยอนุญาตให้อัปเดตตำแหน่ง `(mx, my)` จริง!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Predictive Wall Collision</span> — Tests candidate `(nx, ny)` against AABB wall rectangles `(wx, wy, ww, wh)`.",
        "th": "<span class=\"hl-th\">การตรวจเช็กกำแพงล่วงหน้าก่อนก้าว</span> ป้องกันลูกแก้วฝังติดในเนื้อกำแพงได้อย่างเด็ดขาด"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Multi-Level Map Layouts</span> — Stores Maze Stages as compact lists of `(x, y, w, h)` wall tuples.",
        "th": "<span class=\"hl-th\">ระบบแผนที่เขาวงกตหลายด่าน</span> เก็บโครงสร้างกำแพงแต่ละด่านเป็นลิสต์พิกัดสี่เหลี่ยมกะทัดรัด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Tilt-Shake Bonus Mechanic</span> — Shaking `#09` teleports `+6 px` nudge when stuck in tight corners!",
        "th": "<span class=\"hl-th\">ลูกเล่นเขย่าบอร์ดช่วยขยับลูกแก้ว</span> ผสานการควบคุมจอยสติ๊กเข้ากับเซนเซอร์ตรวจจับการเอียง!"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "b09",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Joystick #14+Tilt #9",
      "inSub": "กลิ้งลูกแก้ว + เขย่า",
      "mcuLabel": "hit_wall(nx, ny)",
      "mcuSub": "เช็กชนกำแพง 3 ด่าน",
      "outLabel": "OLED Labyrinth",
      "outSub": "เขาวงกต + เสียงผ่านด่าน!",
      "formula": "If not hit_wall(nx, ny): mx, my = nx, ny  •  mx > 116 → Next Level!"
    },
    "conceptEn": "Clear all 3 built-in maze layouts (`Slalom Gates`, `Zig-Zag Canyon`, and `Twin Chicane`) and see how fast you can loop all 3 stages!",
    "conceptTh": "พิชิตเขาวงกตทั้ง 3 ด่านที่ออกแบบรูปทรงกำแพงต่างกัน แล้วลองจับเวลาแข่งกับตัวเองดูว่าผ่านครบ 3 ด่านได้ในกี่วินาที!",
    "gogglesEn": "Keep Joystick `#14` powered from `3V3` so diagonal steering (`dx` and `dy` together) glides smoothly along wall edges!",
    "gogglesTh": "การเช็กแกน X และแกน Y แยกกันช่วยให้ลูกแก้วไถลเลาะเรียบไปตามขอบกำแพงเวลาดันจอยแนวทแยงได้ลื่นเหมือนลูกเหล็กจริงเลย!",
    "sim": {
      "labelEn": "Roll Marble X Progress Across Maze (6 Start – 120 Goal):",
      "labelTh": "ลองเลื่อนตำแหน่งลูกแก้วฝ่าด่านเขาวงกตจากจุดเริ่ม X=6 ไปยังประตูเส้นชัย X=118:",
      "min": 6,
      "max": 120,
      "init": 74,
      "unit": "px",
      "cut": 116,
      "op": ">=",
      "btnA": "🏁 Reached Goal Gate! (X=118)",
      "valA": 118,
      "btnB": "🌀 Navigating Mid-Maze (X=64)",
      "valB": 64,
      "alertTxt": "STAGE CLEARED (X >= 116)! Level-Up Fanfare + Next Maze!",
      "safeTxt": "Rolling Smoothly Between Labyrinth Walls • Aim For [G]!"
    },
    "hookupModules": [
      {
        "name": "JOYSTICK #14",
        "pin": "VRx:26 VRy:27",
        "picoPin": "GP26/27",
        "color": "#10b981"
      },
      {
        "name": "TILT #09 + BUZ",
        "pin": "GP22 & GP15",
        "picoPin": "GP15/22",
        "color": "#a855f7"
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
        "cls": "wire-green",
        "txt": "● JOYSTICK (#14): +5V → <span class=\"pin-hl\">3V3</span> | GND → GND | VRx → <span class=\"pin-hl\">GP26</span> | VRy → <span class=\"pin-hl\">GP27</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● TILT SHAKE (#09) &amp; BUZZER (#05): Tilt S → <span class=\"pin-hl\">GP22</span> (+ to 3V3, – to GND) | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Wall Collision Return",
        "qEn": "Inside `hit(x, y, walls)`, if `(x, y)` overlaps any wall rectangle, immediately `return ...` (`True`) to block movement:",
        "qTh": "ในฟังก์ชัน `hit()` หากพิกัดลูกแก้วชนเข้ากับกรอบกำแพง ต้องสั่ง `return ...` เพื่อแจ้งว่าชนกำแพง?",
        "opts": [
          {
            "v": "True",
            "lbl": "True",
            "ok": true,
            "en": "Solid walls! Returning True blocks the move so the marble stops cleanly against the wall.",
            "th": "กำแพงแข็งแรงเป๊ะค่ะ! คืนค่า True เพื่อเบรกไม่ให้ลูกแก้วทะลุกำแพง"
          },
          {
            "v": "False",
            "lbl": "False",
            "ok": false,
            "en": "Returning False lets the marble ghost straight through every wall!",
            "th": "ถ้าคืนค่า False ลูกแก้วจะทะลุผ่านกำแพงได้ทุกอันเหมือนวิญญาณเลยค่ะ!"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "Use clean boolean True!",
            "th": "ใช้ค่าตรรกะ True ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Goal Gate Reached",
        "qEn": "The Goal Gate `[G]` sits on the far right (`x >= 116`). Advance to the next maze level when `mx >= ...`:",
        "qTh": "ประตูเส้นชัย `[G]` อยู่ทางขวาสุดที่พิกัด `116` ต้องเช็ก `if mx >= ...:` เพื่อเลื่อนขึ้นด่านถัดไป?",
        "opts": [
          {
            "v": "116",
            "lbl": "116",
            "ok": true,
            "en": "Stage clear! Touching the right-side goal box triggers the victory jingle and loads the next maze!",
            "th": "เข้าเส้นชัยสำเร็จค่ะ! พอแตะพิกัด 116 เครื่องจะเล่นเพลงผ่านด่านและโหลดแผนที่ด่านต่อไปทันที"
          },
          {
            "v": "6",
            "lbl": "6",
            "ok": false,
            "en": "6 is the starting spawn point—you'd win instantly every frame!",
            "th": "6 คือจุดเริ่มต้น จะกลายเป็นชนะรัวเองตั้งแต่ยังไม่ขยับเลยค่ะ"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "OLED ends at x = 127, so 999 is unreachable!",
            "th": "จอกว้างแค่ 128 พิกเซล ไปไม่ถึง 999 ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Cycle 3 Maze Maps",
        "qEn": "Wrap `lv = (lv + 1) % ...` so `MAPS` cycles smoothly across all `3` labyrinth stages (`0, 1, 2`):",
        "qTh": "วนลำดับด่าน `lv = (lv + 1) % ...` ให้เล่นวนครบทั้ง `3` แผนที่ใน `MAPS`:",
        "opts": [
          {
            "v": "3",
            "lbl": "3",
            "ok": true,
            "en": "Endless labyrinth! Cycles Map 0 → Map 1 → Map 2 → Map 0 cleanly.",
            "th": "ถูกต้องค่ะ! วนครบทั้ง 3 ด่านเขาวงกตอย่างไม่มีสะดุด"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "% 0 crashes Python!",
            "th": "% 0 โปรแกรมจะแครชค่ะ"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "% 1 repeats only Map 0 forever!",
            "th": "% 1 จะติดอยู่แค่ด่านแรกด่านเดียวค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Imports Pin, ADC joystick, PWM SFX, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, จอย ADC, เสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED display and timing.",
        "th": "นำเข้าจอภาพและเวลา"
      },
      {
        "c": "jx = ADC(26); jy = ADC(27); tilt = Pin(22, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Joystick GP26/27, tilt GP22, buzzer GP15.",
        "th": "จอยที่ GP26/27 สวิตช์เขย่าที่ GP22 และลำโพงที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 labyrinth screen.",
        "th": "หน้าจอแผนที่เขาวงกต 128×32"
      },
      {
        "c": "MAPS = [[(34,0,6,21),(70,11,6,21),(100,0,6,20)], [(26,9,72,5),(26,9,5,16),(56,19,52,5)], [(28,0,5,19),(56,13,5,19),(84,0,5,19),(106,13,5,19)]]",
        "en": "3 unique labyrinth wall layouts!",
        "th": "พิกัดกำแพงเขาวงกตทั้ง 3 ด่าน!"
      },
      {
        "c": "def hit(x, y, walls):",
        "en": "Returns True if 4×4 marble hits borders or any wall.",
        "th": "ฟังก์ชันเช็กว่าลูกแก้วชนขอบสนามหรือกำแพงหรือไม่"
      },
      {
        "c": "    if x < 1 or x > 123 or y < 1 or y > 27: return True",
        "en": "Outer arena boundary walls.",
        "th": "กันไม่ให้หลุดขอบสนามทั้ง 4 ด้าน"
      },
      {
        "c": "    for wx, wy, ww, wh in walls:",
        "en": "Tests each interior wall rectangle.",
        "th": "วนเช็กกำแพงทุกชิ้นในด่านปัจจุบัน"
      },
      {
        "c": "        if wx - 3 <= x <= wx + ww and wy - 3 <= y <= wy + wh: return {{1}}",
        "en": "AABB overlap detected → block move!",
        "th": "ตรวจพบการชนกำแพง → ห้ามเดินทะลุ!",
        "cp": "cp1"
      },
      {
        "c": "    return False",
        "en": "Path is clear!",
        "th": "ทางโล่ง กลิ้งไปต่อได้"
      },
      {
        "c": "lv, mx, my, last_t = 0, 6, 14, tilt.value()",
        "en": "Spawns marble at left entrance (6, 14) of Level 1.",
        "th": "วางลูกแก้วที่จุดเริ่มต้นฝั่งซ้ายของด่านที่ 1"
      },
      {
        "c": "while True:",
        "en": "Marble rolling & collision loop!",
        "th": "ลูปกลิ้งลูกแก้วฝ่าเขาวงกต!"
      },
      {
        "c": "    dx = -2 if jx.read_u16() < 20000 else (2 if jx.read_u16() > 46000 else 0)",
        "en": "Reads Left/Right roll velocity.",
        "th": "อ่านแรงเอียงกลิ้งซ้าย-ขวา"
      },
      {
        "c": "    dy = -2 if jy.read_u16() < 20000 else (2 if jy.read_u16() > 46000 else 0)",
        "en": "Reads Up/Down roll velocity.",
        "th": "อ่านแรงเอียงกลิ้งขึ้น-ลง"
      },
      {
        "c": "    if tilt.value() != last_t: last_t = tilt.value(); dy = -dy",
        "en": "Tilt shake gives fun bounce nudge!",
        "th": "เขย่าบอร์ดเพื่อช่วยกระเด้งลูกแก้วออกจากมุมอับ"
      },
      {
        "c": "    if not hit(mx + dx, my, MAPS[lv]): mx += dx",
        "en": "Slides X independently along walls!",
        "th": "ขยับแกน X แยกต่างหากเพื่อให้ไถลเลียบขอบกำแพงได้ลื่น"
      },
      {
        "c": "    if not hit(mx, my + dy, MAPS[lv]): my += dy",
        "en": "Slides Y independently along walls!",
        "th": "ขยับแกน Y แยกต่างหาก"
      },
      {
        "c": "    if mx >= {{2}}:",
        "en": "Reached right-side Goal Gate [G]!",
        "th": "กลิ้งแตะประตูเส้นชัยฝั่งขวาสำเร็จ!",
        "cp": "cp2"
      },
      {
        "c": "        for f in (784, 988, 1319): buz.freq(f); buz.duty_u16(20000); time.sleep_ms(90)",
        "en": "Plays 3-note stage-clear fanfare!",
        "th": "บรรเลงเพลงฉลองผ่านด่าน 3 โน้ต"
      },
      {
        "c": "        buz.duty_u16(0); lv = (lv + 1) % {{3}}; mx, my = 6, 14",
        "en": "Advances to next maze level & respawns at start!",
        "th": "เลื่อนขึ้นเขาวงกตด่านถัดไป!",
        "cp": "cp3"
      },
      {
        "c": "    oled.fill(0); oled.rect(0, 0, 128, 32, 1); oled.rect(116, 10, 10, 12, 1)",
        "en": "Draws arena border & [G] Goal box.",
        "th": "วาดกรอบสนามและกล่องประตูเส้นชัย"
      },
      {
        "c": "    for w in MAPS[lv]: oled.fill_rect(w[0], w[1], w[2], w[3], 1)",
        "en": "Draws all solid labyrinth walls.",
        "th": "วาดกำแพงเขาวงกตทั้งหมดในด่าน"
      },
      {
        "c": "    oled.fill_rect(mx, my, 4, 4, 1); oled.show(); time.sleep_ms(30)",
        "en": "Draws gleaming 4×4 marble!",
        "th": "วาดลูกแก้วพิกเซล 4×4 ลื่นไหล!"
      }
    ],
    "states": {
      "aTop": "SLIDING PAST WALLS",
      "aScreen": "[ (o)  |    |   [G] ]",
      "aEn": "Independent X/Y Wall Slide",
      "aTh": "กลิ้งเลาะซอกกำแพงอย่างนุ่มนวล",
      "bTop": "TOUCHED GOAL [G]!",
      "bScreen": "STAGE CLEAR! → LEVEL 2",
      "bEn": "Fanfare + New Labyrinth!",
      "bTh": "เสียงฉลอง • เปิดแผนที่ด่านใหม่!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice lines 16–17 test `mx + dx` and `my + dy` SEPARATELY—that pro game-dev trick lets your marble slide smoothly along a wall when pushing diagonally instead of getting snagged!",
        "th": "เทคนิคนักพัฒนาเกมมือโปร: บรรทัด 16–17 แยกตรวจการชนแกน X กับแกน Y คนละบรรทัด ทำให้เวลาดันจอยเฉียงชนกำแพง ลูกแก้วจะไถลเลียบกำแพงไปต่อได้ไม่ติดหนึบค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Design Stage 4 yourself! Add another list of `(x, y, width, height)` tuples into `MAPS` and change `% 3` to `% 4`!",
        "th": "ออกแบบเขาวงกตด่านที่ 4 ของตัวเองต่อท้ายใน `MAPS` เอาไว้ท้าคนในบ้านเล่นได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Deadly Lava Traps — Add hazard coordinates that buzz and send `(mx, my)` back to `(6, 14)` on contact!",
        "th": "เพิ่มหลุมพรางในเขาวงกต ถ้าเผลอกลิ้งตกหลุมต้องกลับไปเริ่มต้นด่านใหม่!"
      },
      {
        "color": "green",
        "en": "2. Speedrun Stopwatch — Measure `ticks_diff()` across all 3 levels and show your best 3-stage record!",
        "th": "จับเวลา Speedrun รวดเดียวครบ 3 ด่าน บันทึกสถิติเวลาที่เร็วที่สุด!"
      },
      {
        "color": "amber",
        "en": "3. Key &amp; Locked Door — Require collecting a key pickup `(kx, ky)` before the `[G]` gate unlocks!",
        "th": "ต้องกลิ้งไปเก็บกุญแจในมุมลับก่อน ประตูเส้นชัย `[G]` จึงจะเปิดให้ผ่าน!"
      }
    ]
  },
  {
    "id": "I-33",
    "level": "Intermediate",
    "coverPill": "Smart Drink Coaster",
    "titleEn": "Smart Hydration Reminder Desk Coaster!",
    "titleTh": "จานรองแก้วน้ำอัจฉริยะ เตือนจิบน้ำด้วยไฟวงแหวนเมื่อวางแช่นาน!",
    "theme": "smart-coaster",
    "oledPreview": "SIP TIME! 20m IDLE",
    "callout": "DRINK WATER!",
    "introEn": "Stay hydrated while coding or studying! Place your water glass next to <span class=\"hl-en\">IR Presence Sensor (#10)</span> inside a <span class=\"hl-en\">12-LED RGB Halo Ring (#17)</span> coaster—when your cup sits untouched too long, the coaster shifts from <span class=\"hl-en\">Aqua Blue → Rippling Gold</span> with a polite chime, and lifting your glass to take a sip logs `+1 Sip` on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "ดูแลสุขภาพระหว่างนั่งเรียนหรือเขียนโค้ดเพลิน ๆ! วางแก้วน้ำคู่ใจไว้หน้า <span class=\"hl-th\">เซนเซอร์ IR (#10)</span> ล้อมด้วย <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> เมื่อแก้ววางนิ่งไม่ถูกยกขึ้นมาดื่มนานเกินเวลา ไฟจานรองแก้วจะเปลี่ยนจาก <span class=\"hl-th\">สีฟ้าน้ำทะเล → สีทองหมุนวน</span> พร้อมเสียงเตือนสุภาพ และพอยกแก้วขึ้นจิบแล้ววางกลับ หน้าจอ <span class=\"hl-th\">OLED (#11)</span> จะนับสถิติจำนวนครั้งที่ดื่มน้ำวันนี้เพิ่ม `+1` อัตโนมัติ!",
    "buddyEn": "\"Commercial smart coasters sell for $40+, yet they run this exact 3-state machine: `CUP_RESTING` (counting idle time) → `REMIND_SIP` (glowing alert) → `LIFTED_DRINKING` (incrementing sip counter)!\"",
    "buddyTh": "\"จานรองแก้วอัจฉริยะที่ขายกันหลักพันบาท ใช้กลไก State Machine 3 สถานะนี้เลย: `แก้ววางพัก` (นับเวลาที่ยังไม่ได้ดื่ม) → `เตือนให้จิบน้ำ` (ไฟหมุนเตือน) → `ยกแก้วขึ้นดื่ม` (บวกสถิติการดื่มน้ำ +1 แล้วรีเซ็ตเวลาใหม่)!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Cup Lift &amp; Replace Detection</span> — Tracks state transitions `ir == 0` (Cup Present) ↔ `ir == 1` (Lifted to Sip!).",
        "th": "<span class=\"hl-th\">การตรวจจับจังหวะยกแก้วขึ้นดื่ม</span> แยกแยะสถานะมีแก้ววางอยู่ กับตอนยกแก้วออกจากฐาน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Idle Hydration Countdown</span> — Counts resting ticks and triggers visual/audio nudge at threshold.",
        "th": "<span class=\"hl-th\">นาฬิกานับเวลาแก้ววางแช่</span> เตือนเฉพาะเมื่อลืมยกแก้วดื่มนานเกินกำหนด ไม่รบกวนตอนดื่มสม่ำเสมอ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Daily 8-Sip Goal Tracker</span> — Logs total sips and lights progress around the 12-LED Halo!",
        "th": "<span class=\"hl-th\">ตัวนับเป้าหมายดื่มน้ำประจำวัน</span> สะสมแต้มการดื่มน้ำบนจอพร้อมไฟฉลองสุขภาพดี!"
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
      "inLabel": "IR Cup Sensor #10",
      "inSub": "0=วางแก้ว / 1=ยกดื่ม!",
      "mcuLabel": "Idle Timer + Sips",
      "mcuSub": "จับเวลาวางแช่ + นับจิบ",
      "outLabel": "Halo Coaster + OLED",
      "outSub": "ไฟฟ้าน้ำทะเล / ทองเตือน!",
      "formula": "Cup Idle >= Limit → Gold Ripple + Chime  •  Lift Cup → Sips + 1!"
    },
    "conceptEn": "Demo threshold triggers after `15 seconds` of cup-idle so you can test right away—change `15` to `1200` (`20 minutes`) for real all-day desk use!",
    "conceptTh": "โหมดทดสอบตั้งเวลาเตือนไว้ที่ `15 วินาที` เพื่อให้ลองยกแก้วจิบดูผลได้ทันที หากนำไปวางใช้งานจริงบนโต๊ะเขียนหนังสือ เปลี่ยนเลข `15` เป็น `1200` (เตือนทุก `20 นาที`) ได้เลย!",
    "gogglesEn": "Cut a circular cardboard ring coaster around your 12-LED Halo so the flat mug base sits centered WITHOUT pressing directly on the LED chips!",
    "gogglesTh": "ตัดกระดาษลังแข็งเป็นขอบรองก้นแก้วครอบรอบวงแหวนไฟ เพื่อรับน้ำหนักแก้วน้ำโดยไม่กดทับเม็ดหลอดไฟ LED โดยตรงนะคะ!",
    "sim": {
      "labelEn": "Simulate Seconds Glass Left Untouched On Coaster (0 – 30 sec):",
      "labelTh": "ลองเลื่อนดูเวลาที่วางแก้วน้ำทิ้งไว้โดยยังไม่ได้ยกขึ้นจิบ (เกณฑ์ทดสอบ 15 วินาที):",
      "min": 0,
      "max": 30,
      "init": 18,
      "unit": "sec",
      "cut": 15,
      "op": ">=",
      "btnA": "💧 Time To Hydrate! (20 sec idle)",
      "valA": 20,
      "btnB": "🥤 Freshly Sipped (3 sec idle)",
      "valB": 3,
      "alertTxt": "HYDRATION REMINDER (>= 15s)! Golden Halo Ripple + Polite Ding!",
      "safeTxt": "Cool Aqua Coaster Glow • Hydration Timer Counting Quietly"
    },
    "hookupModules": [
      {
        "name": "IR COASTER #10",
        "pin": "OUT → GP16",
        "picoPin": "GP16",
        "color": "#0284c7"
      },
      {
        "name": "12-LED HALO #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#38bdf8"
      },
      {
        "name": "OLED + BUZ #5",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● IR CUP DETECTOR (#10): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OUT → <span class=\"pin-hl\">GP16</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● COASTER HALO (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11) &amp; CHIME (#05): OLED → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Cup Sitting on Coaster",
        "qEn": "IR Sensor (#10) outputs `0` when an object (your water cup!) reflects the beam. Check cup presence with `if ir.value() == ...`:",
        "qTh": "เมื่อมีแก้วน้ำวางอยู่หน้าหัววัด IR (#10) ขาสัญญาณจะส่งค่าลอจิกใดออกมา?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Active-LOW reflection! Cup sitting on coaster = 0; Cup lifted to drink = 1!",
            "th": "ถูกต้องค่ะ! แก้ววางสะท้อนแสงจะได้ค่า 0 พอยกแก้วขึ้นดื่มจะได้ค่า 1"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 means the coaster is empty (cup lifted)!",
            "th": "1 คือตอนยกแก้วออกไปแล้วค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "Digital pins return 0 or 1!",
            "th": "ขาดิจิทัลอ่านค่าได้แค่ 0 หรือ 1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Sip Reminder Threshold",
        "qEn": "Trigger the golden hydration reminder once `idle_s` reaches `15` seconds (`if idle_s >= ...:`):",
        "qTh": "สั่งเปิดไฟสีทองเตือนให้ดื่มน้ำเมื่อแก้ววางนิ่งครบ `15` วินาที (`if idle_s >= ...:`):",
        "opts": [
          {
            "v": "15",
            "lbl": "15",
            "ok": true,
            "en": "Instant demo test! (And swap 15 → 1200 for a real 20-minute study timer!)",
            "th": "แม่นเป๊ะค่ะ! ครบ 15 วินาทีเตือนทันที (เวลาใช้จริงเปลี่ยนเป็น 1200 = 20 นาทีได้เลย)"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": ">= 0 chimes non-stop the instant you set your glass down!",
            "th": ">= 0 พอวางแก้วปุ๊บก็จะร้องเตือนไม่หยุดทันทีค่ะ"
          },
          {
            "v": "-5",
            "lbl": "-5",
            "ok": false,
            "en": "idle_s is always >= 0!",
            "th": "เวลาไม่ติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Count Completed Sip",
        "qEn": "When the cup is lifted (`else:`) after resting (`had_cup == True`), log `+1` sip (`sips += ...`) and reset `idle_s = 0`!",
        "qTh": "เมื่อยกแก้วที่วางอยู่ออกไปจิบน้ำ ให้บวกสถิติจำนวนครั้งที่ดื่มเพิ่มทีละเท่าไหร่ (`sips += ...`)?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Cheers to healthy hydration! Logs +1 sip with a happy water-drop chime!",
            "th": "ดื่มน้ำแล้วสดชื่นค่ะ! บวกสถิติการจิบน้ำเพิ่ม +1 ครั้งพร้อมรีเซ็ตเวลารอบใหม่"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "+= 0 never increments your daily sip count!",
            "th": "+= 0 ตัวเลขสถิติจะไม่เพิ่มขึ้นเลยค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "-1 subtracts sips instead of counting them!",
            "th": "-1 คะแนนการดื่มน้ำจะติดลบค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM water-drop chime, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงหยดน้ำ PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Coaster Halo, and clock.",
        "th": "นำเข้าจอภาพ วงแหวนไฟรองแก้ว 12 ดวง และเวลา"
      },
      {
        "c": "ir = Pin(16, Pin.IN); np = neopixel.NeoPixel(Pin(28), 12); buz = PWM(Pin(15))",
        "en": "IR cup sensor GP16, Halo GP28, chime GP15.",
        "th": "เซนเซอร์ตรวจแก้วที่ GP16 วงแหวนไฟที่ GP28 และลำโพงที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Hydration stats OLED.",
        "th": "หน้าจอแสดงสถิติการดื่มน้ำ"
      },
      {
        "c": "idle_s = 0; sips = 0; had_cup = False",
        "en": "Tracks cup resting seconds, total sips, and lift edge.",
        "th": "ตัวแปรนับวินาทีวางแช่ จำนวนครั้งที่จิบน้ำ และสถานะแก้ว"
      },
      {
        "c": "while True:",
        "en": "1-second hydration monitor loop!",
        "th": "ลูปดูแลการดื่มน้ำทุก 1 วินาที!"
      },
      {
        "c": "    if ir.value() == {{1}}:",
        "en": "Cup is resting on the coaster!",
        "th": "ตรวจพบแก้วน้ำวางอยู่บนฐาน!",
        "cp": "cp1"
      },
      {
        "c": "        had_cup = True; idle_s += 1",
        "en": "Counts +1 second of untouched cup rest.",
        "th": "บวกเวลาที่แก้วยังไม่ถูกยกดื่มเพิ่ม 1 วินาที"
      },
      {
        "c": "        if idle_s >= {{2}}:",
        "en": "Idle >= 15s (demo)! Remind user to take a sip!",
        "th": "วางแช่ครบ 15 วินาที! เตือนให้ยกแก้วจิบน้ำได้แล้ว!",
        "cp": "cp2"
      },
      {
        "c": "            np.fill((95, 55, 0)); np.write()",
        "en": "Glows warm Golden-Amber reminder!",
        "th": "เปลี่ยนไฟฐานรองแก้วเป็นสีทองอำพันแจ้งเตือน"
      },
      {
        "c": "            buz.freq(1320); buz.duty_u16(16000); time.sleep_ms(90); buz.duty_u16(0)",
        "en": "Gentle 90-ms polite reminder ding.",
        "th": "ส่งเสียงติ๊งสุภาพสั้น ๆ"
      },
      {
        "c": "            oled.fill(0); oled.text(\"TIME FOR A SIP!\", 4, 2)",
        "en": "Shows friendly hydration prompt.",
        "th": "ขึ้นข้อความชวนพักสายตาดื่มน้ำ"
      },
      {
        "c": "        else:",
        "en": "Recently hydrated → calm aqua coaster aura.",
        "th": "เพิ่งดื่มไปไม่นาน → เปล่งแสงสีฟ้าน้ำทะเลเย็นสบายตา"
      },
      {
        "c": "            np.fill((0, 35, 65)); np.write()",
        "en": "Soft ocean-aqua ambient light.",
        "th": "ไฟสีฟ้าน้ำทะเลละมุน"
      },
      {
        "c": "            oled.fill(0); oled.text(\"CUP IDLE: \" + str(idle_s) + \"s\", 8, 2)",
        "en": "Displays resting timer.",
        "th": "แสดงเวลาที่แก้ววางพัก"
      },
      {
        "c": "    else:",
        "en": "Coaster open → Cup lifted to take a drink!",
        "th": "ไม่พบแก้วบนฐาน → กำลังยกแก้วขึ้นดื่มน้ำ!"
      },
      {
        "c": "        if had_cup:",
        "en": "Fresh lift event! Count +1 healthy sip!",
        "th": "เพิ่งยกแก้วขึ้นจากฐาน! บวกสถิติดื่มน้ำ +1 ทันที!"
      },
      {
        "c": "            sips += {{3}}; had_cup = False; idle_s = 0",
        "en": "Logs sip and resets idle timer!",
        "th": "บันทึกจำนวนจิบ +1 และรีเซ็ตเวลานับใหม่!",
        "cp": "cp3"
      },
      {
        "c": "            for f in (988, 1319): buz.freq(f); buz.duty_u16(18000); time.sleep_ms(70)",
        "en": "Happy 2-note water-drop reward chime!",
        "th": "ส่งเสียงหยดน้ำใส ๆ ชื่นชม"
      },
      {
        "c": "            buz.duty_u16(0)",
        "en": "Ends reward chime.",
        "th": "จบเสียงชม"
      },
      {
        "c": "        np.fill((0, 75, 25)); np.write(); oled.fill(0); oled.text(\"NICE SIP! +1\", 16, 2)",
        "en": "Glows refreshing Emerald Green while you drink!",
        "th": "สว่างสีเขียวมรกตสดชื่นระหว่างยกแก้วดื่ม!"
      },
      {
        "c": "    oled.text(\"SIPS TODAY: \" + str(sips), 8, 18); oled.show(); time.sleep_ms(910)",
        "en": "Shows daily sip score!",
        "th": "สรุปยอดการดื่มน้ำของวันนี้บนหน้าจอ!"
      }
    ],
    "states": {
      "aTop": "GLASS LEFT IDLE (18s)",
      "aScreen": "TIME FOR A SIP! | SIPS: 4",
      "aEn": "Warm Gold Glow + Ding",
      "aTh": "ไฟสีทองเตือนสุภาพ • ชวนพักจิบน้ำ",
      "bTop": "LIFTED TO DRINK!",
      "bScreen": "NICE SIP! +1 | SIPS: 5!",
      "bEn": "Emerald Glow + Timer Reset!",
      "bTh": "ยกแก้วดื่ม • บวกสถิติ +1 สดชื่น!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Clear glass cup doesn't reflect IR strongly? Wrap a cute sticker band around the lower rim of your glass so IR reflects 100%!",
        "th": "หากแก้วใสแจ๋วสะท้อนแสงอินฟราเรดน้อย แปะสติกเกอร์น่ารัก ๆ รอบโคนแก้วหนึ่งแถบ เซนเซอร์ IR จะตรวจจับแก้วได้แม่นยำ 100% เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Ready for real study sessions? Change `15` (`{{2}}`) to `1200` (`20 minutes`) or `1800` (`30 minutes`)!",
        "th": "พอทดสอบจนถูกใจแล้ว แก้เลข `15` เป็น `1200` เพื่อให้เตือนทุก 20 นาทีตอนนั่งทำการบ้านจริงได้เลยค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Hot-Drink Cooldown Coaster (<span class=\"hl-en\">Box #08 DS18B20</span>) — Glow Red while tea is `> 55°C` and chime Green right when it cools to sippable `45°C`!",
        "th": "จุ่มหัววัดอุณหภูมิกันน้ำ <span class=\"hl-th\">Box #08</span> เตือนไฟแดงตอนชาร้อนจัด และส่งเสียงบอกเมื่ออุ่นพอดีดื่ม!"
      },
      {
        "color": "green",
        "en": "2. 12-Cup Halo Progress Ring — Light `min(12, sips)` permanent green dots around the ring toward a 12-sip daily goal!",
        "th": "จุดเม็ดไฟสะสมทีละดวงตามจำนวนครั้งที่จิบ ครบ 12 ดวงเต็มวงแหวนคือพิชิตเป้าดื่มน้ำประจำวัน!"
      },
      {
        "color": "amber",
        "en": "3. Study Night-Mute (<span class=\"hl-en\">Box #06 LDR</span>) — Mute the buzzer automatically when room lights turn off at bedtime!",
        "th": "พ่วงเซนเซอร์แสง LDR ปิดเสียงเตือนอัตโนมัติเมื่อปิดไฟห้องเข้านอน!"
      }
    ]
  },
  {
    "id": "I-34",
    "level": "Intermediate",
    "coverPill": "Flashlight Lux Battle",
    "titleEn": "Flashlight Beam Battle & Peak Lux Photometer!",
    "titleTh": "เครื่องวัดศึกดวลความแรงแสงไฟฉาย บันทึกสถิติความสว่างสูงสุด!",
    "theme": "candela-photometer",
    "oledPreview": "LUX: 94%  PEAK: 98%!",
    "callout": "NEW PEAK!",
    "introEn": "Which flashlight, desk lamp, or phone torch in your house is truly the brightest at 30 cm? Point beams at <span class=\"hl-en\">LDR Photometer (#06)</span>—watch live % irradiance fill your <span class=\"hl-en\">12-LED Halo Meter (#17)</span>, lock the <span class=\"hl-en\">All-Time Peak Record</span> on <span class=\"hl-en\">OLED (#11)</span>, and tap <span class=\"hl-en\">Reset (#03)</span> between challengers!",
    "introTh": "ไฟฉายกระบอกไหน โคมไฟโต๊ะตัวใด หรือแฟลชมือถือเครื่องไหนในบ้านสว่างแรงที่สุดที่ระยะห่าง 30 ซม. เท่ากัน? ส่องลำแสงเข้าหา <span class=\"hl-th\">หัววัดโฟโตมิเตอร์ LDR (#06)</span> ดูกราฟแสงพุ่งเต็ม <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> พร้อมระบบล็อกค่าสถิติสูงสุด <span class=\"hl-th\">PEAK HOLD</span> บนจอ <span class=\"hl-th\">OLED (#11)</span> และกดปุ่ม <span class=\"hl-th\">รีเซ็ตสถิติ (#03)</span> เพื่อท้าดวลกระบอกต่อไป!",
    "buddyEn": "\"Use your Gold PCB Reference Ruler (#22) to hold every flashlight at the EXACT same 20 cm distance—because light intensity obeys the Inverse-Square Law (`I ∝ 1 / d²`)!\"",
    "buddyTh": "\"ใช้ไม้บรรทัดแผ่นวงจรสีทอง (#22) วัดระยะห่างปลายไฟฉายให้เท่ากันเป๊ะที่ 20 ซม. ทุกกระบอกนะ เพราะความเข้มแสงเป็นไปตามกฎกำลังสองผกผัน (`I ∝ 1 / d²`) ถอยห่างออกไป 2 เท่า ความเข้มแสงจะลดลงถึง 4 เท่า!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Peak-Hold Telemetry Memory</span> — `peak = max(peak, pct)` latches the highest beam reading.",
        "th": "<span class=\"hl-th\">หน่วยความจำล็อกจุดสูงสุด Peak-Hold</span> จำค่าความสว่างสูงสุดที่ทำได้แม้ยกไฟฉายออกไปแล้ว"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Inverse-Square Optics Experiment</span> — Measure % drop at `10 cm` vs `20 cm` vs `30 cm` with Ruler #22!",
        "th": "<span class=\"hl-th\">ชุดทดลองฟิสิกส์แสงกำลังสองผกผัน</span> วัดเทียบค่าความเข้มแสงตามระยะห่างจริงด้วยไม้บรรทัด #22"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Peak Marker Halo Dot</span> — Shows live cyan fill bar PLUS a glowing red Peak-Marker pixel on the ring!",
        "th": "<span class=\"hl-th\">เม็ดไฟมาร์กเกอร์สถิติสูงสุดบนวงแหวน</span> โชว์แถบแสงปัจจุบันสีฟ้าคู่กับจุดสถิติสูงสุดสีแดงค้างไว้!"
      }
    ],
    "parts": [
      "b01",
      "b06",
      "b02",
      "b17",
      "b11",
      "b03",
      "b22"
    ],
    "concept": {
      "inLabel": "LDR #06 + Ruler #22",
      "inSub": "ส่องไฟฉายระยะเท่ากัน",
      "mcuLabel": "peak = max(peak, p)",
      "mcuSub": "คำนวณ % + ล็อก Peak",
      "outLabel": "Halo Gauge + OLED",
      "outSub": "แถบไฟฟ้า + จุด Peak แดง!",
      "formula": "pct = (adc * 100) // 65535  •  Inverse-Square: I(2d) = I(d) / 4"
    },
    "conceptEn": "Notice on your 12-LED Halo Ring: even after you turn the flashlight OFF, the single Red Peak-Hold pixel stays lit at the champion mark until you press Reset (#03)!",
    "conceptTh": "ดูความเท่บนวงแหวนไฟ 12 ดวงสิ: แม้จะปิดสวิตช์ไฟฉายไปแล้ว แถบสีฟ้าจะลดลง แต่เม็ดไฟสีแดง `Peak Marker` จะยังคงค้างอยู่ที่ขีดสถิติสูงสุดให้เห็นชัด ๆ จนกว่าจะกดปุ่มรีเซ็ต (#03)!",
    "gogglesEn": "Want extra headroom so super-bright LED torches don't saturate at 99%? Swap the `10kΩ` bottom resistor (#02) for a `2.2kΩ` resistor!",
    "gogglesTh": "เคล็ดลับนักฟิสิกส์: หากไฟฉายแรงสูงสว่างจนค่าพุ่งชน 99% ทุกกระบอก ลองเปลี่ยนตัวต้านทานฐานจาก `10kΩ` เป็น `2.2kΩ` (#02) จะขยายเพดานวัดแสงจ้าได้ละเอียดขึ้นอีกหลายเท่าเลยค่ะ!",
    "sim": {
      "labelEn": "Shine Flashlight Beam Intensity Onto Photometer (0 – 100%):",
      "labelTh": "ลองส่องลำแสงไฟฉายเข้าหัววัดโฟโตมิเตอร์เพื่อทำลายสถิติ Peak 85%:",
      "min": 0,
      "max": 100,
      "init": 94,
      "unit": "%",
      "cut": 85,
      "op": ">=",
      "btnA": "🔦 Tactical Torch! (96% → New Peak!)",
      "valA": 96,
      "btnB": "🕯️ Dim Desk Lamp (42%)",
      "valB": 42,
      "alertTxt": "NEW CHAMPION BEAM (>= 85%)! Red Peak-Hold Marker Updated!",
      "safeTxt": "Live Lux Bar Active • Previous Champion Peak Preserved"
    },
    "hookupModules": [
      {
        "name": "LDR #06 + 10kΩ",
        "pin": "NODE → GP27",
        "picoPin": "GP27",
        "color": "#f59e0b"
      },
      {
        "name": "PEAK HALO #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#0284c7"
      },
      {
        "name": "OLED + RST #03",
        "pin": "GP0/1 & GP14",
        "picoPin": "GP0/1/14",
        "color": "#ef4444"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● PHOTOMETER (#06 + #02): LDR (`3V3` ↔ <span class=\"pin-hl\">GP27</span>) | `10kΩ` (or `2.2kΩ` high-range) (<span class=\"pin-hl\">GP27</span> ↔ GND)"
      },
      {
        "cls": "wire-line",
        "txt": "● 12-LED PEAK GAUGE (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-red",
        "txt": "● OLED (#11) &amp; PEAK RESET (#03): OLED → <span class=\"pin-hl\">GP0/GP1</span> | Button → <span class=\"pin-hl\">GP14</span> &amp; GND"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Percentage Scale",
        "qEn": "Scale 16-bit `ldr.read_u16()` into a `0..100` percentage using `(ldr.read_u16() * ...) // 65535`:",
        "qTh": "แปลงค่าแสง 16 บิต (`0..65535`) ให้เป็นเปอร์เซ็นต์ `0..100%` ต้องคูณด้วยเลขใดก่อนหาร `65535`?",
        "opts": [
          {
            "v": "100",
            "lbl": "100",
            "ok": true,
            "en": "Clean 0..100% photometer scale!",
            "th": "ถูกต้องค่ะ! ได้สเกลความสว่าง 0 ถึง 100% อ่านเข้าใจชัดเจน"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "* 0 always reads 0%!",
            "th": "คูณ 0 จะได้ 0% ตลอดค่ะ"
          },
          {
            "v": "12",
            "lbl": "12",
            "ok": false,
            "en": "12 only reaches 12%, not 100%!",
            "th": "คูณ 12 ค่าสูงสุดจะไปจบแค่ 12% ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Latch New Peak Record",
        "qEn": "Update `peak` whenever a brighter beam hits the sensor using `peak = ...(peak, pct)`:",
        "qTh": "อัปเดตตัวแปรเก็บสถิติสูงสุด `peak` เสมอเมื่อค่าปัจจุบันสูงกว่าเดิมด้วยฟังก์ชันใด?",
        "opts": [
          {
            "v": "max",
            "lbl": "max",
            "ok": true,
            "en": "Classic Peak-Hold latch! max(peak, pct) remembers the brightest beam until Reset is pressed!",
            "th": "แม่นเป๊ะค่ะ! max(peak, pct) ล็อกค่าความสว่างสูงสุดไว้ไม่ลดลงตามแสง"
          },
          {
            "v": "min",
            "lbl": "min",
            "ok": false,
            "en": "min(0, pct) stays stuck at 0% forever!",
            "th": "min(0, pct) ค่าจะติดอยู่ที่ 0% ไม่ขยับขึ้นเลยค่ะ"
          },
          {
            "v": "abs",
            "lbl": "abs",
            "ok": false,
            "en": "abs() only takes 1 argument and crashes with TypeError!",
            "th": "abs() รับตัวเลขได้แค่ตัวเดียว จะเกิด TypeError ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Reset Peak Button",
        "qEn": "When Reset Button `#03` is pressed (`rst.value() == 0`), clear `peak = ...` back to zero for the next challenger!",
        "qTh": "เมื่อกดปุ่มรีเซ็ตสถิติ (`rst.value() == 0`) ต้องล้างค่า `peak` กลับเป็นเลขใด?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Scoreboard wiped clean! Ready for the next flashlight contender.",
            "th": "รีเซ็ตสถิติกลับเป็น 0 พร้อมท้าดวลไฟฉายกระบอกต่อไปค่ะ!"
          },
          {
            "v": "100",
            "lbl": "100",
            "ok": false,
            "en": "100 locks the peak at maximum so nobody can beat it!",
            "th": "ถ้าตั้งเป็น 100 จะไม่มีไฟฉายกระบอกไหนทำลายสถิติได้เลยค่ะ"
          },
          {
            "v": "-99",
            "lbl": "-99",
            "ok": false,
            "en": "Reset cleanly to 0%!",
            "th": "รีเซ็ตเป็น 0% ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C",
        "en": "Imports Pin, ADC photometer, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เซนเซอร์วัดแสง ADC และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED peak gauge, and clock.",
        "th": "นำเข้าจอภาพ วงแหวนเกจวัดแสง 12 ดวง และเวลา"
      },
      {
        "c": "ldr = ADC(27); rst = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "LDR photometer on GP27 and Peak-Reset button on GP14.",
        "th": "หัววัดแสงที่ GP27 และปุ่มล้างสถิติที่ GP14"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Halo gauge on GP28.",
        "th": "วงแหวนไฟแสดงระดับแสงและขีด Peak ที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Photometer data screen.",
        "th": "หน้าจอแสดงค่าความสว่างสดและสถิติสูงสุด"
      },
      {
        "c": "peak = 0",
        "en": "Stores all-time highest beam percentage.",
        "th": "ตัวแปรเก็บสถิติความสว่างสูงสุด"
      },
      {
        "c": "while True:",
        "en": "Fast optical sampling loop!",
        "th": "ลูปวัดความเข้มแสงความเร็วสูง!"
      },
      {
        "c": "    pct = (ldr.read_u16() * {{1}}) // 65535",
        "en": "Computes live 0..100% irradiance!",
        "th": "คำนวณความเข้มแสงเป็น 0..100%!",
        "cp": "cp1"
      },
      {
        "c": "    peak = {{2}}(peak, pct)",
        "en": "Latches highest Peak-Hold record!",
        "th": "ล็อกค่าความสว่างสูงสุดไว้ในตัวแปร peak!",
        "cp": "cp2"
      },
      {
        "c": "    if rst.value() == 0: peak = {{3}}",
        "en": "Resets Peak-Hold to 0 when button tapped!",
        "th": "กดปุ่มเพื่อล้างสถิติสูงสุดเริ่มวัดใหม่!",
        "cp": "cp3"
      },
      {
        "c": "    lit = (pct * 12) // 101; pk_i = min(11, (peak * 12) // 101)",
        "en": "Maps live bar (0..11) and red Peak marker pixel!",
        "th": "คำนวณจำนวนหลอดปัจจุบันและตำแหน่งหลอดสถิติสูงสุด"
      },
      {
        "c": "    for i in range(12): np[i] = (0, 60, 90) if i <= lit and pct > 0 else (0, 0, 0)",
        "en": "Fills live Cyan beam arc.",
        "th": "เติมแถบไฟสีฟ้าตามความสว่างปัจจุบัน"
      },
      {
        "c": "    if peak > 0: np[pk_i] = (95, 0, 15)",
        "en": "Overlays bright Red Peak-Hold marker dot!",
        "th": "ปักหมุดไฟสีแดงค้างไว้ที่จุดสถิติสูงสุด!"
      },
      {
        "c": "    np.write(); oled.fill(0)",
        "en": "Updates ring & clears OLED.",
        "th": "อัปเดตวงแหวนไฟและล้างหน้าจอ"
      },
      {
        "c": "    oled.text(\"LIVE LUX: \" + str(pct) + \"%\", 6, 2)",
        "en": "Top row: live light reading.",
        "th": "บรรทัดบนโชว์ค่าความสว่างสด"
      },
      {
        "c": "    oled.text(\"PEAK MAX: \" + str(peak) + \"%\", 6, 18); oled.show(); time.sleep_ms(40)",
        "en": "Bottom row: locked champion record!",
        "th": "บรรทัดล่างโชว์ค่าสถิติแชมป์สูงสุด!"
      }
    ],
    "states": {
      "aTop": "TORCH #1 SHINING",
      "aScreen": "LIVE: 92% | PEAK: 92%",
      "aEn": "Cyan Arc Fills Ring",
      "aTh": "แถบไฟสีฟ้าพุ่งตามความแรงแสง",
      "bTop": "TORCH OFF (PEAK HELD!)",
      "bScreen": "LIVE: 28% | PEAK: 92%!",
      "bEn": "Red Peak Dot Stays Locked!",
      "bTh": "เม็ดไฟแดงล็อกขีดแชมป์ไว้เทียบกระบอกถัดไป!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Roll a 2-cm black paper tube collar around LDR (#06) so stray ceiling light is blocked and ONLY the aimed flashlight beam enters!",
        "th": "ม้วนกระดาษสีเข้มเป็นปลอกสั้น ๆ ล้อมรอบหัว LDR เพื่อบังแสงไฟเพดานห้อง ให้วัดเฉพาะลำแสงไฟฉายที่ส่องตรงเข้ามาอย่างแม่นยำค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Test sunglasses or colored cellophane sheets in front of the tube to measure exact `% UV/Light Transmission`!",
        "th": "ลองเอาแว่นกันแดดหรือแผ่นใสสีต่าง ๆ มาคั่นหน้าไฟฉาย เพื่อวัดว่าเลนส์แว่นกรองแสงออกไปกี่เปอร์เซ็นต์ เป็นการทดลองวิทย์สุดเจ๋งเลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. New-Record Fanfare (<span class=\"hl-en\">Box #05 Buzzer</span>) — Play a celebratory trumpet chirp whenever `pct > peak` breaks the record!",
        "th": "พ่วงลำโพงส่งเสียงแตรฉลองทันทีที่มีไฟฉายทำลายสถิติแชมป์เก่าได้!"
      },
      {
        "color": "green",
        "en": "2. Sunglass Transmittance Lab — Capture `base = pct` on button press, then compute `(pct * 100) // base` % light passing through any lens!",
        "th": "เพิ่มโหมดวัดเปอร์เซ็นต์แสงทะลุผ่านเลนส์แว่นกันแดดหรือฟิล์มกรองแสง!"
      },
      {
        "color": "amber",
        "en": "3. Flicker-Rate Detector — Sample `ADC` 500 times/sec to detect invisible `100 Hz` PWM flicker in cheap LED bulbs!",
        "th": "สุ่มอ่านค่าความเร็วสูงเพื่อตรวจจับการกะพริบความถี่ 100 Hz ที่ตามองไม่เห็นของหลอดไฟ!"
      }
    ]
  },
  {
    "id": "I-35",
    "level": "Intermediate",
    "coverPill": "Countdown Catapult",
    "titleEn": "3-2-1 Countdown Servo Paper-Ball Catapult!",
    "titleTh": "เครื่องดีดลูกบอลกระดาษเซอร์โว นับถอยหลัง 3-2-1 ยิงทำระยะ!",
    "theme": "servo-catapult",
    "oledPreview": "LAUNCH IN 3..2..1 FIRE!",
    "callout": "FIRE!!",
    "introEn": "Tape a popsicle stick or plastic spoon throwing arm onto your <span class=\"hl-en\">SG90 Servo</span>, load a crumpled paper ball, and slam your <span class=\"hl-en\">Arcade Launch Button (#18)</span>! Watch <span class=\"hl-en\">OLED (#11)</span> &amp; <span class=\"hl-en\">Buzzer (#05)</span> run a dramatic `3.. 2.. 1.. FIRE!` mission countdown before whipping the spoon forward at full torque!",
    "introTh": "มัดช้อนพลาสติกหรือไม้ไอศกรีมเข้ากับแขน <span class=\"hl-th\">เซอร์โว SG90</span> วางกระสุนก้อนกระดาษจิ๋วลงในช้อน แล้วตบ <span class=\"hl-th\">ปุ่มยิงอาเขต (#18)</span>! หน้าจอ <span class=\"hl-th\">OLED (#11)</span> และ <span class=\"hl-th\">ลำโพง (#05)</span> จะนับถอยหลังปล่อยจรวด `3.. 2.. 1.. FIRE!` ก่อนสะบัดแขนดีดก้อนกระดาษลอยโค้งเข้าเป้าถ้วยรางวัล!",
    "buddyEn": "\"Projectile motion physics! A `45°` release angle maximizes horizontal range (`R = v² sin(2θ) / g`)—use your PCB Ruler (#22) to measure which release duration lands farthest!\"",
    "buddyTh": "\"ฟิสิกส์การเคลื่อนที่แบบโพรเจกไทล์! มุมปล่อยลูกที่ `45 องศา` จะทำระยะทางแนวราบได้ไกลที่สุด (`R = v² sin(2θ) / g`) ลองปรับเวลาสะบัดแขนเซอร์โวแล้วใช้ไม้บรรทัด #22 วัดสถิติระยะตกดูสิ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">High-Speed Torque Impulse</span> — Full `2000 µs` pulse whips the lever arm for `180 ms`, then brakes cleanly at `1500 µs`!",
        "th": "<span class=\"hl-th\">พัลส์สะบัดแรงบิดฉับพลัน</span> สั่งหมุนสุดกำลัง 180 มิลลิวินาทีแล้วเบรกหยุดที่มุมปล่อย 45° พอดี"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Gentle Auto-Reload Return</span> — Slowly winds the spoon back (`1320 µs`) so you can load the next paper ball safely.",
        "th": "<span class=\"hl-th\">ระบบดึงแขนกลับช้า ๆ อย่างนุ่มนวล</span> หมุนทวนกลับความเร็วต่ำเข้าตำแหน่งพร้อมบรรจุลูกถัดไป"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Range-Safety Countdown</span> — 3-second audible &amp; visual countdown keeps fingers clear before launch!",
        "th": "<span class=\"hl-th\">ระบบนับถอยหลังนิรภัย</span> ส่งเสียงและไฟกะพริบ 3 วินาทีให้เอามือออกห่างจากรัศมีแขนดีดก่อนยิง!"
      }
    ],
    "parts": [
      "b01",
      "servo",
      "b18",
      "b05",
      "b11",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "Fire Button #18",
      "inSub": "กดเริ่มนับถอยหลังยิง",
      "mcuLabel": "3..2..1 → Whip 180ms",
      "mcuSub": "สะบัดเต็มแรง + ดึงกลับ",
      "outLabel": "Spoon Servo + OLED",
      "outSub": "ดีดบอลกระดาษเข้าถ้วย!",
      "formula": "Whip: 2000 µs (180 ms) → Brake 1500 µs → Reload: 1320 µs (340 ms)"
    },
    "conceptEn": "Tape your servo firmly flat to heavy cardboard (or clamp it onto a book cover) and ONLY fire soft crumpled tissue/paper balls into paper-cup targets!",
    "conceptTh": "ยึดตัวเซอร์โวติดกับฐานกล่องลังแข็งให้แน่นไม่กระดก และใช้เฉพาะก้อนกระดาษทิชชูหรือกระดาษขยำเบา ๆ ยิงลงเป้าแก้วกระดาษเท่านั้นนะคะ ปลอดภัยและสนุกสุด ๆ!",
    "gogglesEn": "Power your catapult servo from `Box #16 (4×AA + 1N4002)` for maximum launch snap without resetting Pico!",
    "gogglesTh": "จ่ายไฟเลี้ยงเซอร์โวจากรางถ่าน `Box #16 + ไดโอด 1N4002` เพื่อให้มอเตอร์รีดแรงบิดสะบัดช้อนได้เต็มสปีดโดยไฟบอร์ดไม่ตกค่ะ!",
    "sim": {
      "labelEn": "Tune Catapult Whip Impulse Duration (80 – 260 ms):",
      "labelTh": "ลองปรับระยะเวลาส่งแรงสะบัดแขนดีดเซอร์โว (มุมปล่อย ~180 ms = 45° ไกลสุด!):",
      "min": 80,
      "max": 260,
      "init": 180,
      "unit": "ms",
      "cut": 150,
      "op": ">=",
      "btnA": "🎯 Optimal 45° Arc! (180 ms)",
      "valA": 180,
      "btnB": "🪶 Short Lob Toss (100 ms)",
      "valB": 100,
      "alertTxt": "FULL CATAPULT SNAP (>= 150 ms)! High Parabolic Paper-Ball Arc!",
      "safeTxt": "Short Gentle Toss (< 150 ms) • Close-Range Cup Target"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/SRV",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "CATAPULT SG90",
        "pin": "SIG → GP16",
        "picoPin": "GP16",
        "color": "#ea580c"
      },
      {
        "name": "BTN #18+OLED+BUZ",
        "pin": "GP14,17,0/1,15",
        "picoPin": "GP0/1/14/15/17",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● CATAPULT POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; Servo Red"
      },
      {
        "cls": "wire-amber",
        "txt": "● LAUNCH BUTTON (#18) &amp; SERVO: Switch → <span class=\"pin-hl\">GP14</span> &amp; GND, Dome LED → <span class=\"pin-hl\">GP17</span> | Servo → <span class=\"pin-hl\">GP16</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11) &amp; SIREN (#05): OLED → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Countdown Step",
        "qEn": "Count backwards `3, 2, 1` using Python's negative-step range `for c in range(3, 0, ...):`",
        "qTh": "สั่งนับถอยหลัง `3, 2, 1` ในคำสั่ง `range(3, 0, ...)` ต้องกำหนดค่าก้าว (step) เป็นเท่าไหร่?",
        "opts": [
          {
            "v": "-1",
            "lbl": "-1",
            "ok": true,
            "en": "3... 2... 1! Step -1 counts cleanly downward and stops before 0!",
            "th": "ถูกต้องค่ะ! ก้าวทีละ -1 จะนับถอยหลัง 3, 2, 1 อย่างเร้าใจ"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "range(3, 0, +1) is empty and skips the safety countdown completely!",
            "th": "+1 ลูปจะไม่ทำงานเลย ข้ามการนับถอยหลังไปทันทีค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Step 0 crashes Python with ValueError!",
            "th": "ก้าวเป็น 0 จะเกิด ValueError ทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Full-Torque Launch Whip",
        "qEn": "Send a full-speed `2.0 ms` (`2,000,000 ns`) forward pulse to snap the catapult arm upward (`srv.duty_ns(...)`):",
        "qTh": "ส่งพัลส์เดินหน้าเต็มกำลัง `2.0 ms` (`2,000,000 ns`) เพื่อสะบัดแขนดีดลูกกระดาษออกไป:",
        "opts": [
          {
            "v": "2000000",
            "lbl": "2000000",
            "ok": true,
            "en": "FIRE!! Maximum angular velocity launches your paper ball across the desk!",
            "th": "ยิงเลย!! 2000000 ns รีดความเร็วเชิงมุมสูงสุดดีดลูกกระดาษลอยโค้งสวยงาม"
          },
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": false,
            "en": "1500000 ns is neutral stop—the spoon wouldn't move at all!",
            "th": "1500000 ns คือค่าหยุดนิ่ง แขนดีดจะไม่ขยับเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 turns servo torque off completely!",
            "th": "0 มอเตอร์จะไม่มีแรงดีดเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Neutral Stop Brake",
        "qEn": "After gently winding back (`1320000 ns`), lock the 360° servo still at rest with `srv.duty_ns(...)`:",
        "qTh": "หลังจากดึงช้อนกลับเข้าแท่นบรรจุแล้ว ต้องส่งพัลส์กี่นาโนวินาทีเพื่อหยุดล็อกแขนให้นิ่ง?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Locked & ready to reload Shot #2!",
            "th": "หยุดนิ่งสนิท พร้อมวางกระสุนกระดาษลูกถัดไปค่ะ!"
          },
          {
            "v": "2000000",
            "lbl": "2000000",
            "ok": false,
            "en": "2000000 ns would spin the spoon nonstop like a helicopter!",
            "th": "2000000 ns ช้อนจะหมุนติ้วเป็นใบพัดเฮลิคอปเตอร์เลยค่ะ!"
          },
          {
            "v": "1000000",
            "lbl": "1000000",
            "ok": false,
            "en": "1000000 ns spins full-speed reverse!",
            "th": "1000000 ns จะหมุนถอยหลังไม่ยอมหยุดค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM servo & siren, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โวและเสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED driver and millisecond timing.",
        "th": "นำเข้าจอภาพและเวลา"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP); dome = Pin(17, Pin.OUT)",
        "en": "Arcade launch button GP14 and dome LED GP17.",
        "th": "ปุ่มยิงอาเขตที่ GP14 และไฟโดมปุ่มที่ GP17"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50); srv.duty_ns(1500000); buz = PWM(Pin(15))",
        "en": "Catapult servo parked on GP16 + buzzer on GP15.",
        "th": "เซอร์โวแขนดีดที่ GP16 และลำโพงนับถอยหลังที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Launch control OLED.",
        "th": "หน้าจอศูนย์ควบคุมการยิง"
      },
      {
        "c": "shots = 0; dome.high(); oled.text(\"LOAD & PRESS!\", 10, 12); oled.show()",
        "en": "Lights dome button ready for Shot #1.",
        "th": "เปิดไฟปุ่มสว่างรอพร้อมยิงลูกแรก"
      },
      {
        "c": "while True:",
        "en": "Catapult fire-control loop!",
        "th": "ลูปควบคุมเครื่องดีดลูกบอลกระดาษ!"
      },
      {
        "c": "    if btn.value() == 0:",
        "en": "Launch button slammed! Start 3-2-1 sequence!",
        "th": "ตบปุ่มยิงแล้ว! เริ่มลำดับนับถอยหลัง 3-2-1!"
      },
      {
        "c": "        for c in range(3, 0, {{1}}):",
        "en": "Counts down 3... 2... 1...!",
        "th": "วนนับถอยหลัง 3... 2... 1...!",
        "cp": "cp1"
      },
      {
        "c": "            oled.fill(0); oled.text(\"LAUNCH IN: \" + str(c), 14, 12); oled.show()",
        "en": "Displays big countdown second.",
        "th": "โชว์ตัวเลขนับถอยหลังบนจอ"
      },
      {
        "c": "            dome.high(); buz.freq(900); buz.duty_u16(22000); time.sleep_ms(220)",
        "en": "Flashes dome & sounds countdown beep.",
        "th": "กะพริบไฟปุ่มพร้อมเสียงปี๊บนับจังหวะ"
      },
      {
        "c": "            dome.low(); buz.duty_u16(0); time.sleep_ms(580)",
        "en": "Completes 800-ms countdown beat.",
        "th": "เว้นจังหวะก่อนวินาทีถัดไป"
      },
      {
        "c": "        shots += 1; oled.fill(0); oled.text(\"FIRE! SHOT #\" + str(shots), 8, 12); oled.show()",
        "en": "FIRE! Logs shot counter!",
        "th": "ยิงออกไปเลย! บวกจำนวนนัดที่ยิง"
      },
      {
        "c": "        buz.freq(1750); buz.duty_u16(25000); srv.duty_ns({{2}}); time.sleep_ms(180)",
        "en": "Whips spoon forward at full 2000 µs torque for 180 ms!",
        "th": "สะบัดแขนช้อนไปข้างหน้าเต็มแรงนาน 180 ms!",
        "cp": "cp2"
      },
      {
        "c": "        buz.duty_u16(0); srv.duty_ns(1500000); time.sleep_ms(450)",
        "en": "Stops cleanly at 45° release angle!",
        "th": "หยุดกึกที่มุมปล่อยกระสุน 45° ให้ลูกกระดาษพุ่งลอยออกไป!"
      },
      {
        "c": "        srv.duty_ns(1320000); time.sleep_ms(330); srv.duty_ns({{3}})",
        "en": "Gently winds arm back down and locks neutral brake!",
        "th": "ค่อย ๆ ดึงแขนช้อนกลับลงมาพักในจุดบรรจุแล้วล็อกเบรก!",
        "cp": "cp3"
      },
      {
        "c": "        dome.high(); oled.fill(0); oled.text(\"READY SHOT #\" + str(shots+1), 8, 12); oled.show()",
        "en": "Ready to load next paper ball!",
        "th": "พร้อมบรรจุกระสุนลูกถัดไป!"
      },
      {
        "c": "    time.sleep_ms(30)",
        "en": "Button poll.",
        "th": "รอกดปุ่มยิงนัดต่อไป"
      }
    ],
    "states": {
      "aTop": "BUTTON SLAMMED!",
      "aScreen": "LAUNCH IN: 3.. 2.. 1..",
      "aEn": "Flashing Dome + Beeps",
      "aTh": "นับถอยหลัง 3..2..1 • เอามือหลบ!",
      "bTop": "180 ms WHIP IMPULSE!",
      "bScreen": "FIRE! SHOT #1 → RELOAD",
      "bEn": "45° Release + Auto-Return!",
      "bTh": "ดีดลูกกระดาษพุ่งโค้ง • ดึงช้อนกลับเอง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Spoon doesn't return to the exact same resting angle? Adjust return `330` ms on line 16 up/down by `20 ms` (`310..360 ms`) so forward whip &amp; gentle return cancel 1:1!",
        "th": "หากแขนช้อนดึงกลับมาสูงหรือต่ำกว่าจุดเดิมเล็กน้อย ปรับตัวเลขเวลาดึงกลับ `330` ในบรรทัดที่ 16 เพิ่ม-ลดทีละ `20 ms` ให้กลับมาเข้าที่เดิมเป๊ะได้เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Stick a small bottle cap onto the end of your popsicle stick as a snug paper-ball basket!",
        "th": "แปะฝาขวดน้ำพลาสติกเล็ก ๆ ที่ปลายไม้ไอศกรีมเป็นถ้วยวางก้อนกระดาษ จะวางกระสุนได้นิ่งไม่กลิ้งตกก่อนยิง!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Variable Power Dial (<span class=\"hl-en\">Box #04 Knob</span>) — Twist Rotary Knob to dial whip duration `100..240 ms` to hit Close, Mid, and Far cups!",
        "th": "พ่วงปุ่มหมุน <span class=\"hl-th\">Box #04</span> ปรับความแรงการดีด เล็งยิงเข้าถ้วยระยะใกล้ กลาง ไกล!"
      },
      {
        "color": "green",
        "en": "2. Electronic Cup Target (<span class=\"hl-en\">Box #10 IR</span>) — Place IR sensor inside the target cup so landing a paper ball inside scores `+100 PTS` automatically!",
        "th": "วางเซนเซอร์ <span class=\"hl-th\">IR Box #10</span> ไว้ก้นถ้วยเป้าหมาย พอยิงลูกกระดาษลงถ้วยปุ๊บ เสียงเฮฉลองคะแนนดังขึ้นอัตโนมัติ!"
      },
      {
        "color": "amber",
        "en": "3. Motion-Triggered Trap (<span class=\"hl-en\">Box #13 Sonar</span>) — Auto-launch confetti paper when someone walks within `30 cm`!",
        "th": "พ่วงโซนาร์วัดระยะ พอมีคนเดินเข้าใกล้ระยะ 30 ซม. ให้ยิงกระดาษสายรุ้งเซอร์ไพรส์!"
      }
    ]
  },
  {
    "id": "I-36",
    "level": "Intermediate",
    "coverPill": "Delta-T Thermal Lab",
    "titleEn": "Dual-Sensor Chip-vs-Probe Delta-T Thermal Lab!",
    "titleTh": "ห้องแล็บเทียบผลต่างอุณหภูมิ ΔT ระหว่างชิปในบอร์ดกับหัววัดภายนอก!",
    "theme": "dual-zone-therm",
    "oledPreview": "T1:31.2 T2:12.4 dT:-18.8",
    "callout": "ΔT -18.8°C!",
    "introEn": "Every RP2040 silicon chip hides an internal temperature sensor on <span class=\"hl-en\">ADC Channel 4</span>! Read Pico's own <span class=\"hl-en\">Silicon Die Temp (`T1`)</span> simultaneously alongside your <span class=\"hl-en\">Waterproof DS18B20 Probe (`T2`, #08)</span> to compute real-time <span class=\"hl-en\">Thermal Differential `ΔT = T2 - T1`</span> on <span class=\"hl-en\">OLED (#11)</span> and <span class=\"hl-en\">8-LED Bi-Directional Gradient Bar (#12)</span>!",
    "introTh": "รู้ไหมว่าในตัวชิป RP2040 มีเซนเซอร์วัดความร้อนซิลิคอนซ่อนอยู่ที่ช่องลับ <span class=\"hl-th\">ADC(4)</span>! มาอ่านค่า <span class=\"hl-th\">อุณหภูมิภายในชิป (`T1`)</span> พร้อมกับ <span class=\"hl-th\">หัววัดสแตนเลสกันน้ำภายนอก (`T2`, #08)</span> เพื่อคำนวณผลต่างอุณหภูมิ <span class=\"hl-th\">`ΔT = T2 - T1`</span> โชว์บนจอ <span class=\"hl-th\">OLED (#11)</span> พร้อมกราฟไฟสองฝั่ง ร้อนสีส้ม / เย็นสีฟ้าไอซ์บลู บน <span class=\"hl-th\">แถบไฟ 8 ดวง (#12)</span>!",
    "buddyEn": "\"Heat Transfer Engineering (`Q = h·A·ΔT`) depends on `ΔT`—the temperature DIFFERENCE between two zones, not just one thermometer alone! That's how laptop heat-pipes and car radiators are tested!\"",
    "buddyTh": "\"วิศวกรรมการถ่ายเทความร้อน (`Q = h·A·ΔT`) ขึ้นอยู่กับค่า `ΔT` หรือผลต่างอุณหภูมิระหว่าง 2 จุด ไม่ใช่อุณหภูมิเดี่ยว ๆ นี่คือวิธีที่วิศวกรใช้วัดประสิทธิภาพซิงก์ระบายความร้อนคอมพิวเตอร์และหม้อน้ำรถยนต์จริง!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">RP2040 Internal ADC(4) Diode</span> — Converts silicon bandgap voltage `27 - (V - 0.706)/0.001721` into °C!",
        "th": "<span class=\"hl-th\">เซนเซอร์วัดความร้อนในเนื้อชิป RP2040</span> อ่านแรงดันไดโอดซิลิคอนช่อง `ADC(4)` ตามสมการดาต้าชีต"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Differential ΔT Telemetry</span> — Computes signed `dt = t_probe - t_chip` (`+°C` warmer vs `-°C` colder).",
        "th": "<span class=\"hl-th\">การวัดผลต่างอุณหภูมิมีเครื่องหมาย</span> แยกชัดเจนว่าวัตถุที่จุ่มวัดร้อนกว่า (`+`) หรือเย็นกว่า (`-`) ตัวบอร์ดกี่องศา"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Center-Zero Diverging Bar</span> — Pixels `3←0` grow Ice-Blue for `-ΔT`, while Pixels `4→7` grow Flame-Orange for `+ΔT`!",
        "th": "<span class=\"hl-th\">กราฟไฟแยกซ้าย-ขวาจากจุดศูนย์กลาง</span> เย็นกว่าบอร์ดไฟวิ่งออกซ้ายสีฟ้าไอซ์บลู ร้อนกว่าบอร์ดไฟวิ่งออกขวาสีส้มเพลิง!"
      }
    ],
    "parts": [
      "b01",
      "b08",
      "b02",
      "b11",
      "b12"
    ],
    "concept": {
      "inLabel": "ADC(4) + DS18B20 #8",
      "inSub": "ชิป T1 เทียบหัววัด T2",
      "mcuLabel": "dT = T2 - T1",
      "mcuSub": "คำนวณผลต่างความร้อน",
      "outLabel": "OLED + Diverge LED",
      "outSub": "ฟ้า (-ΔT) ↔ ส้ม (+ΔT)!",
      "formula": "T_chip = 27 - (V_adc4 - 0.706) / 0.001721  •  ΔT = T_probe - T_chip"
    },
    "conceptEn": "Dip your waterproof stainless probe (#08) into iced water (`ΔT ≈ -22°C`, 4 Ice-Blue LEDs left!) then hold it in your warm palm (`ΔT ≈ +5°C`, Orange LEDs right)!",
    "conceptTh": "ลองจุ่มปลายสแตนเลสกันน้ำ (#08) ลงในแก้วน้ำเย็น (`ΔT ≈ -22°C` ไฟสีฟ้าวิ่งออกซ้ายสุด!) แล้วสลับมากำอุ่นในฝ่ามือ (`ΔT ≈ +5°C` ไฟสีส้มวิ่งออกขวา!) เห็นทิศทางการไหลของความร้อนชัดเจนสุด ๆ!",
    "gogglesEn": "Remember the `4.7kΩ` pull-up resistor (#02) between `GP22` (DS18B20 Data) and `3V3`!",
    "gogglesTh": "อย่าลืมเสียบตัวต้านทาน `4.7kΩ` (#02) คร่อมระหว่างขาสัญญาณ `GP22` ของหัววัด DS18B20 กับไฟ `3V3` เหมือนเดิมนะคะ!",
    "sim": {
      "labelEn": "Test Probe-vs-Chip Temperature Difference ΔT (-25°C to +25°C):",
      "labelTh": "ลองเลื่อนผลต่างอุณหภูมิ ΔT (ติดลบ = เย็นกว่าบอร์ดไฟฟ้าซ้าย, บวก = ร้อนกว่าบอร์ดไฟส้มขวา):",
      "min": -25,
      "max": 25,
      "init": -18,
      "unit": "°C",
      "cut": 0,
      "op": "<",
      "btnA": "🧊 Ice Bath (-19°C ΔT)",
      "valA": -19,
      "btnB": "☕ Warm Mug (+18°C ΔT)",
      "valB": 18,
      "alertTxt": "NEGATIVE ΔT (< 0°C)! Heat Flows Into Probe • Ice-Blue Left Bar!",
      "safeTxt": "POSITIVE ΔT (>= 0°C)! Probe Warmer Than Chip • Flame-Orange Right Bar!"
    },
    "hookupModules": [
      {
        "name": "DS18B20 #8+4.7k",
        "pin": "DATA → GP22",
        "picoPin": "GP22",
        "color": "#38bdf8"
      },
      {
        "name": "DIVERGE LED #12",
        "pin": "DIN → GP28",
        "picoPin": "GP28",
        "color": "#f97316"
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
        "txt": "● EXTERNAL PROBE (#08 + #02): Red → <span class=\"pin-hl\">3V3</span> | Black → GND | Data → <span class=\"pin-hl\">GP22</span> (+ <span class=\"hl-en\">4.7kΩ</span> to 3V3)"
      },
      {
        "cls": "wire-purple",
        "txt": "● BI-DIRECTIONAL BAR (#12): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DIN → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span> (Chip T1 is internal ADC 4!)"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Hidden Silicon Temp Channel",
        "qEn": "Which internal RP2040 ADC channel (`0..4`) connects directly to the silicon die temperature diode (`ADC(...)`)?",
        "qTh": "เซนเซอร์วัดความร้อนภายในเนื้อชิป RP2040 เชื่อมต่ออยู่กับช่องสัญญาณ `ADC(...)` หมายเลขใด?",
        "opts": [
          {
            "v": "4",
            "lbl": "ADC(4)",
            "ok": true,
            "en": "Datasheet secret unlocked! ADC0..2 are GP26..28, ADC3 is VSYS, and ADC4 is the internal silicon temperature sensor!",
            "th": "รู้ลึกถึงดาต้าชีตชิปเลยค่ะ! ADC(4) คือช่องวัดอุณหภูมิภายในซิลิคอน RP2040 โดยไม่ต้องต่อสายไฟแม้แต่เส้นเดียว"
          },
          {
            "v": "0",
            "lbl": "ADC(0)",
            "ok": false,
            "en": "ADC(0) is external pin GP26!",
            "th": "ADC(0) คือขาภายนอก GP26 ค่ะ"
          },
          {
            "v": "99",
            "lbl": "ADC(99)",
            "ok": false,
            "en": "ADC(99) raises ValueError!",
            "th": "ไม่มีช่อง ADC 99 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Thermal Differential Formula",
        "qEn": "Compute how much warmer/colder the external probe `t2` is relative to the chip `t1` (`dt = t2 ... t1`):",
        "qTh": "คำนวณผลต่างอุณหภูมิ `ΔT` ของหัววัดภายนอก `t2` เทียบกับชิป `t1` ด้วยเครื่องหมายใด?",
        "opts": [
          {
            "v": "-",
            "lbl": "t2 - t1",
            "ok": true,
            "en": "Exact ΔT! Ice water (10°C) minus Chip (30°C) = -20.0°C!",
            "th": "ถูกต้องค่ะ! t2 - t1 ได้ค่าผลต่างพร้อมเครื่องหมายบวก/ลบครบถ้วน"
          },
          {
            "v": "*",
            "lbl": "t2 * t1",
            "ok": false,
            "en": "Multiplying temperatures gives 300 °C², not difference!",
            "th": "การคูณไม่ได้บอกผลต่างอุณหภูมิค่ะ"
          },
          {
            "v": "**",
            "lbl": "t2 ** t1",
            "ok": false,
            "en": "10 ** 30 overflows into astronomical numbers!",
            "th": "ยกกำลังจะได้ตัวเลขมหาศาลไม่ใช่ ΔT ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • 1-Wire Conversion Wait",
        "qEn": "After `ds.convert_temp()`, wait `750` ms (`time.sleep_ms(...)`) so DS18B20 finishes its 12-bit conversion cleanly:",
        "qTh": "หลังสั่ง `ds.convert_temp()` ต้องรอเวลากี่มิลลิวินาทีเพื่อให้หัววัด DS18B20 แปลงค่าความละเอียด 12 บิตเสร็จสมบูรณ์?",
        "opts": [
          {
            "v": "750",
            "lbl": "750",
            "ok": true,
            "en": "Datasheet gold standard! 750 ms guarantees 0.0625°C 12-bit precision!",
            "th": "ตามสเปกเป๊ะค่ะ! 750 ms ได้ความละเอียดสูงสุด 0.0625°C ไม่เจอค่าเก่าค้าง"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 ms reads stale un-converted register data!",
            "th": "0 ms หัววัดจะยังคำนวณค่าใหม่ไม่ทันค่ะ"
          },
          {
            "v": "-10",
            "lbl": "-10",
            "ok": false,
            "en": "Sleep durations cannot be negative!",
            "th": "เวลาหน่วงติดลบไม่ได้ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C",
        "en": "Imports Pin, internal ADC, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ADC ภายในชิป และจอ I2C"
      },
      {
        "c": "import onewire, ds18x20, ssd1306, neopixel, time",
        "en": "Imports 1-Wire DS18B20, OLED, 8-LED bar, and clock.",
        "th": "นำเข้าไดรเวอร์หัววัดกันน้ำ จอภาพ แถบไฟ และเวลา"
      },
      {
        "c": "chip_adc = ADC({{1}})",
        "en": "Opens RP2040 internal silicon die sensor on ADC(4)!",
        "th": "เปิดเซนเซอร์วัดความร้อนภายในเนื้อชิปที่ช่อง ADC(4)!",
        "cp": "cp1"
      },
      {
        "c": "ds = ds18x20.DS18X20(onewire.OneWire(Pin(22))); roms = ds.scan()",
        "en": "Scans external waterproof DS18B20 on GP22.",
        "th": "ค้นหาหัววัดสแตนเลสภายนอกที่ขา GP22"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "8-LED center-zero ΔT bar on GP28.",
        "th": "แถบไฟแสดงผลต่างซ้าย-ขวา 8 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Thermal lab telemetry screen.",
        "th": "หน้าจอห้องแล็บความร้อน"
      },
      {
        "c": "while True:",
        "en": "Dual-zone thermal sampling loop!",
        "th": "ลูปวัดเทียบอุณหภูมิ 2 โซนพร้อมกัน!"
      },
      {
        "c": "    ds.convert_temp(); time.sleep_ms({{3}})",
        "en": "Waits 750 ms for 12-bit DS18B20 measurement!",
        "th": "สั่งแปลงค่าและรอ 750 ms ให้ความละเอียด 12 บิตพร้อมอ่าน!",
        "cp": "cp3"
      },
      {
        "c": "    v = chip_adc.read_u16() * (3.3 / 65535)",
        "en": "Converts internal diode ADC reading into Volts.",
        "th": "แปลงค่าจากไดโอดภายในชิปเป็นแรงดันโวลต์"
      },
      {
        "c": "    t1 = 27.0 - (v - 0.706) / 0.001721",
        "en": "RP2040 datasheet silicon temperature equation (°C)!",
        "th": "สมการคำนวณอุณหภูมิชิปตามคู่มือ RP2040 (°C)!"
      },
      {
        "c": "    t2 = ds.read_temp(roms[0]) if roms else t1",
        "en": "Reads external waterproof probe temperature (°C).",
        "th": "อ่านอุณหภูมิจากปลายหัววัดสแตนเลสภายนอก"
      },
      {
        "c": "    dt = t2 {{2}} t1; strip.fill((0,0,0))",
        "en": "Computes signed temperature differential ΔT = T2 - T1!",
        "th": "คำนวณผลต่างอุณหภูมิ ΔT = T2 - T1!",
        "cp": "cp2"
      },
      {
        "c": "    n = min(4, int(abs(dt) // 3) + 1)",
        "en": "Scales |ΔT| into 1..4 diverging pixels (3°C per LED).",
        "th": "แปลงขนาดผลต่างเป็นจำนวนหลอด 1..4 ดวง (ดวงละ 3°C)"
      },
      {
        "c": "    for k in range(n):",
        "en": "Lights Ice-Blue left (<0) or Flame-Orange right (>=0)!",
        "th": "จุดไฟสีฟ้าออกซ้ายเมื่อเย็นกว่า หรือสีส้มออกขวาเมื่อร้อนกว่า!"
      },
      {
        "c": "        if dt < -0.5: strip[3 - k] = (0, 55, 95)",
        "en": "Colder than chip → grows leftward 3,2,1,0 in Ice Blue!",
        "th": "ถ้าหัววัดเย็นกว่าชิป → ไฟสีฟ้าวิ่งจากกลางไปทางซ้าย"
      },
      {
        "c": "        elif dt > 0.5: strip[4 + k] = (95, 25, 0)",
        "en": "Warmer than chip → grows rightward 4,5,6,7 in Flame Orange!",
        "th": "ถ้าหัววัดร้อนกว่าชิป → ไฟสีส้มวิ่งจากกลางไปทางขวา"
      },
      {
        "c": "    strip.write(); oled.fill(0)",
        "en": "Updates diverging bar & clears screen.",
        "th": "แสดงแถบไฟและล้างจอภาพ"
      },
      {
        "c": "    oled.text(\"C:{:.1f} P:{:.1f}\".format(t1, t2), 2, 2)",
        "en": "Row 1: Chip °C and Probe °C side by side.",
        "th": "บรรทัดบนเทียบอุณหภูมิชิป C และหัววัด P คู่กัน"
      },
      {
        "c": "    oled.text(\"dT: {:+.1f} C\".format(dt), 14, 18); oled.show()",
        "en": "Row 2: Signed + / - ΔT readout!",
        "th": "บรรทัดล่างโชว์ค่า ΔT พร้อมเครื่องหมาย + หรือ - ชัดเจน!"
      }
    ],
    "states": {
      "aTop": "PROBE IN ICE WATER",
      "aScreen": "C:31.0 P:9.5 | dT: -21.5 C",
      "aEn": "4 Ice-Blue LEDs Left!",
      "aTh": "เย็นกว่าชิป • ไฟฟ้าไอซ์บลูพุ่งซ้าย",
      "bTop": "PROBE IN WARM TEA",
      "bScreen": "C:31.0 P:46.2 | dT: +15.2 C",
      "bEn": "4 Flame-Orange LEDs Right!",
      "bTh": "ร้อนกว่าชิป • ไฟส้มเพลิงพุ่งขวา!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice `{:+.1f}` in Python `.format()`—the `+` flag automatically prints `+15.2` for positive numbers AND `-21.5` for negative numbers!",
        "th": "เกร็ด Python น่ารู้: รหัสจัดรูปแบบ `{:+.1f}` จะใส่เครื่องหมาย `+` นำหน้าค่าบวกและ `-` นำหน้าค่าลบให้อัตโนมัติ ดูเป็นเครื่องมือห้องแล็บมืออาชีพมากค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. `roms` empty (`C:` equals `P:`)? Check the `4.7kΩ` resistor between `GP22` and `3V3`!",
        "th": "หากค่า `P:` เท่ากับ `C:` ตลอด ให้เช็กว่าขา `4.7kΩ` เสียบแน่นระหว่าง `GP22` กับ `3V3` แล้วนะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Newton's Law of Cooling Graph — Plot `dt` shrinking exponentially over 5 minutes as a hot mug cools toward room temp!",
        "th": "พล็อตกราฟเส้นโค้งการเย็นตัวของนิวตันบนจอ OLED ขณะตั้งแก้วน้ำอุ่นทิ้งไว้!"
      },
      {
        "color": "green",
        "en": "2. CPU Stress-Test Heater — Run a heavy math loop on button hold and watch `T1` (`ADC 4`) warm up `+2°C` inside the silicon!",
        "th": "ลองกดปุ่มสั่งชิปคำนวณเลขหนัก ๆ แล้วสังเกตอุณหภูมิซิลิคอน `C:` ขยับอุ่นขึ้นจริง!"
      },
      {
        "color": "amber",
        "en": "3. Equilibrium Chime (<span class=\"hl-en\">Box #05</span>) — Ding when `abs(dt) < 0.5°C` (thermal equilibrium reached)!",
        "th": "ส่งเสียงติ๊งเมื่อวัตถุทั้งสองปรับอุณหภูมิจนเข้าสู่สมดุลความร้อนเท่ากัน (`|ΔT| < 0.5°C`)!"
      }
    ]
  },
  {
    "id": "I-37",
    "level": "Intermediate",
    "coverPill": "PIR Activity Histogram",
    "titleEn": "PIR Room Activity 8-Bin Histogram Logger!",
    "titleTh": "เครื่องบันทึกกราฟแท่งสถิติความเคลื่อนไหวในห้อง 8 ช่วงเวลา!",
    "theme": "pir-people-logger",
    "oledPreview": "LOG [||.|###|] TOT:19",
    "callout": "CHARTED!",
    "introEn": "Turn your <span class=\"hl-en\">HC-SR505 Mini PIR (#07)</span> and <span class=\"hl-en\">OLED (#11)</span> into an automated <span class=\"hl-en\">Data-Science Activity Logger</span>! Every time period advances to the next bar in an 8-column histogram on screen—recording when your room, hallway, or pet corner is busiest, with a <span class=\"hl-en\">Reset/Shift Button (#03)</span>!",
    "introTh": "เปลี่ยน <span class=\"hl-th\">เซนเซอร์ตรวจจับความเคลื่อนไหว PIR (#07)</span> และจอ <span class=\"hl-th\">OLED (#11)</span> ให้เป็น <span class=\"hl-th\">เครื่องเก็บข้อมูลกราฟแท่งสถิติ (Histogram Data Logger)</span>! หน้าจอจะวาดกราฟแท่ง 8 ช่วงเวลาเปรียบเทียบกันว่าช่วงไหนมีคนเดินผ่านห้องหรือสัตว์เลี้ยงขยับตัวคึกคักที่สุด พร้อมปุ่ม <span class=\"hl-th\">เลื่อนช่อง/รีเซ็ตข้อมูล (#03)</span>!",
    "buddyEn": "\"Scientists and smart-building engineers use Histograms (bar charts grouped into time bins `bins[0..7]`) to spot peak traffic patterns at a single glance!\"",
    "buddyTh": "\"นักวิทยาศาสตร์ข้อมูลและวิศวกรอาคารอัจฉริยะใช้กราฟแท่ง Histogram (แบ่งนับเหตุการณ์ลงในช่องเวลา `bins[0..7]`) เพื่อมองเห็นช่วงเวลาพีคที่มีผู้คนใช้งานหนาแน่นที่สุดได้ทันทีในภาพเดียว!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">8-Bin Time-Series Array</span> — Accumulates rising-edge PIR motion events into `bins[slot]`.",
        "th": "<span class=\"hl-th\">อาร์เรย์เก็บข้อมูลอนุกรมเวลา 8 ช่อง</span> นับสะสมจำนวนครั้งการเคลื่อนไหวแยกตามช่วงเวลา"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Auto-Scaled Vertical Bar Plot</span> — Scales bar heights proportionally against `max(bins)` so tall counts never clip off-screen!",
        "th": "<span class=\"hl-th\">กราฟแท่งปรับสเกลความสูงอัตโนมัติ</span> คำนวณสัดส่วนเทียบค่าสูงสุดในกราฟ ไม่ให้แท่งทะลุขอบจอ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Sliding Window Rotation</span> — Shifts `bins = bins[1:] + [0]` seamlessly as each window completes!",
        "th": "<span class=\"hl-th\">หน้าต่างข้อมูลเลื่อนต่อเนื่อง</span> เมื่อครบช่วงเวลา กราฟจะขยับเลื่อนซ้ายเปิดแท่งใหม่ด้านขวาอัตโนมัติ!"
      }
    ],
    "parts": [
      "b01",
      "b07",
      "b11",
      "b03"
    ],
    "concept": {
      "inLabel": "PIR Motion #07",
      "inSub": "จับความเคลื่อนไหว +1",
      "mcuLabel": "bins[7] += 1",
      "mcuSub": "สะสมลงแท่งเวลาปัจจุบัน",
      "outLabel": "8-Bar OLED Chart",
      "outSub": "พล็อตกราฟแท่งอัตโนมัติ!",
      "formula": "h = (bins[i] * 20) // max(1, max(bins))  •  Shift: bins[1:] + [0]"
    },
    "conceptEn": "In demo mode each bar represents `10 seconds` (covering the last 80s live!)—change `10000` to `600000` (`10 minutes/bar`) to chart 80 minutes of room activity!",
    "conceptTh": "ในโหมดทดลอง 1 แท่งกราฟแทนเวลา `10 วินาที` เพื่อให้ลองโบกมือปั้นกราฟสูง-ต่ำเล่นได้ทันที (เวลาตั้งเฝ้าห้องจริง แก้เลข `10000` เป็น `600000` จะเก็บสถิติแท่งละ `10 นาที` รวม 80 นาทีเต็ม)!",
    "gogglesEn": "Power HC-SR505 PIR (#07) `+` pin from `VBUS (5V)`—its output pin stays safely at `3.3V` for `GP16`!",
    "gogglesTh": "ต่อขาไฟบวก `+` ของเซนเซอร์ PIR (#07) เข้าช่อง `VBUS (5V)` ส่วนขาสัญญาณกลางส่งไฟ `3.3V` เข้าขา `GP16` ได้ปลอดภัย 100% ค่ะ!",
    "sim": {
      "labelEn": "Simulate Motion Events Logged In Current Time Bin (0 – 15):",
      "labelTh": "ลองเลื่อนจำนวนครั้งความเคลื่อนไหวในแท่งเวลาปัจจุบันเทียบกับช่วงพีค:",
      "min": 0,
      "max": 15,
      "init": 9,
      "unit": "moves",
      "cut": 6,
      "op": ">=",
      "btnA": "🏃 Busy Rush Hour! (12 moves)",
      "valA": 12,
      "btnB": "😴 Quiet Study Period (2 moves)",
      "valB": 2,
      "alertTxt": "PEAK TRAFFIC BIN (>= 6 Moves)! Tallest Histogram Bar Plotted!",
      "safeTxt": "Low-Activity Bin (< 6 Moves) • Short Baseline Bar"
    },
    "hookupModules": [
      {
        "name": "MINI PIR #07",
        "pin": "OUT → GP16 (5V)",
        "picoPin": "GP16",
        "color": "#10b981"
      },
      {
        "name": "OLED CHART #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      },
      {
        "name": "CLEAR BTN #03",
        "pin": "LEG → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      }
    ],
    "wires": [
      {
        "cls": "wire-green",
        "txt": "● MINI PIR (#07): + → <span class=\"pin-hl\">VBUS (5V)</span> | – → GND | OUT (Middle) → <span class=\"pin-hl\">GP16</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● HISTOGRAM OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-red",
        "txt": "● CLEAR LOG BUTTON (#03): Leg 1 → <span class=\"pin-hl\">GP14</span> | Leg 2 → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Rising-Edge Event Count",
        "qEn": "Count `+1` motion event ONLY on a fresh rising edge (`if m == 1 and prev == ...:`) so one 3-second PIR hold counts as 1 visit, not 60!",
        "qTh": "นับจำนวนครั้ง `+1` เฉพาะจังหวะขอบขาขึ้นใหม่ (`m == 1 and prev == ...`) เพื่อไม่ให้นับซ้ำรัวระหว่างสัญญาณค้าง:",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Clean edge detection! Transition 0 → 1 logs exactly 1 motion event.",
            "th": "แม่นเป๊ะค่ะ! ดักจังหวะเปลี่ยนจาก 0 เป็น 1 ทำให้การเดินผ่าน 1 ครั้งถูกนับเป็น 1 เหตุการณ์พอดี"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "prev == 1 counts dozens of times during a single PIR pulse!",
            "th": "ถ้าเทียบกับ 1 จะนับซ้ำรัวเป็นสิบครั้งจากการขยับแค่ทีเดียวค่ะ"
          },
          {
            "v": "9",
            "lbl": "9",
            "ok": false,
            "en": "Digital pins are never 9!",
            "th": "ขาดิจิทัลไม่มีค่า 9 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Slide Histogram Window",
        "qEn": "Every 10 seconds, shift out `bins[0]` and append a fresh `0` bin on the right using `bins = bins[1:] + [...]`:",
        "qTh": "เมื่อครบช่วงเวลา ให้เลื่อนกราฟไปทางซ้ายและเปิดแท่งใหม่ค่า `0` ทางขวาสุดด้วย `bins[1:] + [...]`:",
        "opts": [
          {
            "v": "0",
            "lbl": "[0]",
            "ok": true,
            "en": "Smooth scrolling chart! Oldest bin drops off the left and fresh [0] opens on the right!",
            "th": "กราฟเลื่อนสวยงามค่ะ! แท่งเก่าสุดหลุดออกซ้าย และเปิดแท่งใหม่เริ่มต้นที่ [0] ทางขวา"
          },
          {
            "v": "99",
            "lbl": "[99]",
            "ok": false,
            "en": "[99] puts a giant fake 99-event spike into every empty bin!",
            "th": "[99] จะมีค่าปลอม 99 โผล่ทุกช่องเลยค่ะ"
          },
          {
            "v": "-10",
            "lbl": "[-10]",
            "ok": false,
            "en": "Event counts start at 0, never negative!",
            "th": "ตัวนับเหตุการณ์ต้องเริ่มที่ 0 ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Auto-Scale Peak Denominator",
        "qEn": "Avoid dividing by zero when all bins are empty by computing `pk = max(1, ...(bins))`:",
        "qTh": "หาค่าสูงสุดของทุกแท่งใน `bins` เพื่อใช้ปรับสเกลความสูงกราฟอัตโนมัติ (`max(1, ...(bins))`):",
        "opts": [
          {
            "v": "max",
            "lbl": "max(bins)",
            "ok": true,
            "en": "Smart auto-ranging chart! Whether the peak bin has 3 events or 300, the tallest bar always fits 20 px neatly!",
            "th": "ปรับสเกลอัตโนมัติฉลาดมากค่ะ! ไม่ว่ายอดสูงสุดจะเป็น 3 หรือ 300 ครั้ง แท่งสูงสุดจะพอดี 20 พิกเซลไม่ล้นจอ"
          },
          {
            "v": "min",
            "lbl": "min(bins)",
            "ok": false,
            "en": "Dividing by min(bins) overflows tall bars way past the top of the screen!",
            "th": "หารด้วยค่าต่ำสุดจะทำให้แท่งอื่นสูงทะลุเพดานจอค่ะ"
          },
          {
            "v": "len",
            "lbl": "len(bins)",
            "ok": false,
            "en": "len(bins) is fixed at 8 and doesn't auto-scale tall traffic!",
            "th": "len(bins) ได้ 8 คงที่ ไม่ช่วยย่อสเกลเมื่อยอดพุ่งสูงค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, I2C",
        "en": "Imports Pin and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED graphics and millisecond clock.",
        "th": "นำเข้ากราฟิกจอ OLED และเวลา"
      },
      {
        "c": "pir = Pin(16, Pin.IN); clr = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "PIR sensor on GP16 and Clear-Log button on GP14.",
        "th": "เซนเซอร์ PIR ที่ GP16 และปุ่มล้างสถิติที่ GP14"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "8-bar histogram canvas.",
        "th": "หน้าจอวาดกราฟแท่ง 8 ช่องเวลา"
      },
      {
        "c": "bins = [0]*8; tot = 0; prev = 0; t_bin = time.ticks_ms()",
        "en": "8 empty time bins + running total motion counter.",
        "th": "สร้างถังเก็บข้อมูล 8 ช่วงเวลาและยอดรวมทั้งหมด"
      },
      {
        "c": "while True:",
        "en": "Continuous room-activity data logger!",
        "th": "ลูปบันทึกข้อมูลความเคลื่อนไหวต่อเนื่อง!"
      },
      {
        "c": "    m = pir.value()",
        "en": "Reads live PIR state (0 or 1).",
        "th": "อ่านสัญญาณจากเซนเซอร์ PIR"
      },
      {
        "c": "    if m == 1 and prev == {{1}}: bins[7] += 1; tot += 1",
        "en": "Rising edge! Logs +1 event into newest rightmost bin[7]!",
        "th": "พบความเคลื่อนไหวครั้งใหม่! บวก +1 ลงแท่งขวาสุด!",
        "cp": "cp1"
      },
      {
        "c": "    prev = m",
        "en": "Updates edge detector state.",
        "th": "จำสถานะล่าสุดไว้เทียบขอบสัญญาณ"
      },
      {
        "c": "    if clr.value() == 0: bins = [0]*8; tot = 0; time.sleep_ms(220)",
        "en": "Button clears all 8 histogram bars & total.",
        "th": "กดปุ่มเพื่อล้างกราฟและยอดรวมเริ่มเก็บใหม่"
      },
      {
        "c": "    if time.ticks_diff(time.ticks_ms(), t_bin) >= 10000:",
        "en": "10s bin complete → scroll chart left & open fresh bin!",
        "th": "ครบ 10 วินาที → เลื่อนกราฟไปทางซ้ายแล้วเปิดแท่งเวลาใหม่!"
      },
      {
        "c": "        bins = bins[1:] + [{{2}}]; t_bin = time.ticks_ms()",
        "en": "Drops oldest bin[0] and appends [0] at bin[7]!",
        "th": "ตัดช่องเก่าสุดออกและต่อท้ายช่องใหม่ [0]!",
        "cp": "cp2"
      },
      {
        "c": "    pk = max(1, {{3}}(bins)); oled.fill(0)",
        "en": "Computes auto-scale peak so tallest bar = 19 px!",
        "th": "หาค่าสูงสุดเพื่อปรับสเกลความสูงกราฟอัตโนมัติ!",
        "cp": "cp3"
      },
      {
        "c": "    oled.text(\"TOT:\" + str(tot) + \" NOW:\" + str(bins[7]), 0, 0)",
        "en": "Header shows total visits & active bin count.",
        "th": "แถบบนแสดงยอดรวมทั้งหมดและยอดในช่องปัจจุบัน"
      },
      {
        "c": "    oled.hline(0, 31, 128, 1)",
        "en": "Draws X-axis baseline across bottom.",
        "th": "วาดเส้นแกนนอนฐานกราฟ"
      },
      {
        "c": "    for i in range(8):",
        "en": "Draws all 8 time-bin histogram columns!",
        "th": "วาดแท่งกราฟทั้ง 8 ช่วงเวลา!"
      },
      {
        "c": "        h = (bins[i] * 19) // pk",
        "en": "Proportional bar height (0..19 px).",
        "th": "คำนวณความสูงแท่งตามสัดส่วน"
      },
      {
        "c": "        if h > 0: oled.fill_rect(i * 16 + 2, 31 - h, 11, h, 1)",
        "en": "Draws crisp 11-px wide bar above baseline!",
        "th": "วาดแท่งกราฟกว้าง 11 พิกเซลตั้งเหนือเส้นฐาน"
      },
      {
        "c": "    oled.show(); time.sleep_ms(60)",
        "en": "Refreshes live data chart!",
        "th": "อัปเดตกราฟสดบนหน้าจอ!"
      }
    ],
    "states": {
      "aTop": "QUIET INTERVALS",
      "aScreen": "TOT:4 NOW:0 | [ _ . _ _ ]",
      "aEn": "Low Baseline Bars",
      "aTh": "ช่วงห้องเงียบ • กราฟแท่งเตี้ยติดฐาน",
      "bTop": "ACTIVE MOVEMENT!",
      "bScreen": "TOT:19 NOW:5 | [ . | # # ]",
      "bEn": "Auto-Scaled Bars Scroll!",
      "bTh": "คนเดินคึกคัก • แท่งกราฟพุ่งสูงเทียบชัด!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Note HC-SR505 PIR (#07) holds its output `HIGH` for ~`3–5 seconds` per trigger—so within a 10-second demo bin you'll log `1–3` triggers; lengthen `10000` to `60000` (`1 min/bar`) for dense tall bars!",
        "th": "เซนเซอร์ PIR #07 จะค้างสถานะ HIGH ประมาณ 3–5 วินาทีต่อการขยับ 1 รอบ หากตั้ง `60000` (แท่งละ 1 นาที) จะสะสมความสูงแท่งเปรียบเทียบกันได้ละเอียดสุด ๆ เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Run untethered from `Box #16 (4×AA + 1N4002)` to leave the logger by a doorway or cat bed for an hour!",
        "th": "ต่อรางถ่าน `Box #16` วางทิ้งไว้ริมประตูห้องหรือมุมที่แมวชอบเดินผ่าน แล้วกลับมาดูกราฟสถิติย้อนหลังได้จริง!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Save CSV to Pico Flash — Append `bins` to `activity.csv` every hour so you can open it in Excel / Google Sheets!",
        "th": "บันทึกค่าลงไฟล์ `.csv` ในบอร์ดเพื่อดึงข้อมูลไปเปิดทำกราฟโครงงานวิทยาศาสตร์ในคอมพิวเตอร์!"
      },
      {
        "color": "green",
        "en": "2. Dual-Sensor Traffic Counter (<span class=\"hl-en\">Box #10 IR + #07 PIR</span>) — Compare wide-room PIR activity against close-desk IR hand waves!",
        "th": "เทียบสถิติการเดินในห้องกว้าง (PIR) คู่กับการขยับมือบนโต๊ะทำงาน (IR)!"
      },
      {
        "color": "amber",
        "en": "3. Quiet-Focus Streak (<span class=\"hl-en\">Box #17 Ring</span>) — Light calm green LEDs for consecutive quiet study bins!",
        "th": "จุดไฟสีเขียวสะสมแต้มสมาธิเมื่อนั่งอ่านหนังสือนิ่งต่อเนื่องหลายช่องเวลา!"
      }
    ]
  },
  {
    "id": "I-38",
    "level": "Intermediate",
    "coverPill": "Joystick Cheat-Code Lock",
    "titleEn": "Joystick Up-Up-Down-Down Cheat-Code Vault!",
    "titleTh": "ตู้เซฟรหัสลับสูตรเกม โยกจอย ขึ้น-ขึ้น-ลง-ลง-ซ้าย-ขวา ปลดล็อก!",
    "theme": "joystick-lock-combo",
    "oledPreview": "COMBO: U-U-D-D [OPEN!]",
    "callout": "SECRET UNLOCKED!",
    "introEn": "Forget boring number pads—protect your secret box with the legendary gamer <span class=\"hl-en\">Directional Cheat-Code Combo (`↑ ↑ ↓ ↓ ← →`)</span>! Flick your <span class=\"hl-en\">2-Axis Joystick (#14)</span> in the exact 6-step sequence (returning to center between flicks) to unlock a spinning rainbow <span class=\"hl-en\">12-LED Halo (#17)</span> and victory fanfare on <span class=\"hl-en\">Buzzer (#05)</span>!",
    "introTh": "ลืมรหัสตัวเลขแบบเดิม ๆ แล้วมาสร้างตู้เซฟรหัสลับสายเกมเมอร์ระดับตำนาน <span class=\"hl-th\">สูตรโยกจอย 6 จังหวะ (`ขึ้น ขึ้น ล่าง ล่าง ซ้าย ขวา`)</span>! ดันก้าน <span class=\"hl-th\">จอยสติ๊ก (#14)</span> แล้วปล่อยกลับตรงกลางทีละจังหวะให้ถูกลำดับ เพื่อปลดล็อกไฟสีรุ้งหมุนฉลองบน <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> พร้อมข้อความลับบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Kazuhisa Hashimoto created the `Up, Up, Down, Down, Left, Right` cheat code in 1986 while testing Gradius on NES—and state-machine sequence recognizers still power gesture locks today!\"",
    "buddyTh": "\"คาซึฮิสะ ฮาชิโมโตะ คิดค้นสูตรลับ `ขึ้น ขึ้น ล่าง ล่าง ซ้าย ขวา` ในปี 1986 ตอนทดสอบเกมยานยิง Gradius และอัลกอริทึมตรวจจับลำดับท่าทาง (Sequence Recognizer) แบบนี้ก็ยังคงใช้ในระบบปลดล็อกสมัยใหม่ด้วย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Return-to-Center Gesture Latch</span> — Requires stick neutral between flicks so holding `UP` counts as one clean `\"U\"`, not ten!",
        "th": "<span class=\"hl-th\">การล็อกจังหวะปล่อยจอยกลับศูนย์กลาง</span> ช่วยให้นับการดัน `ขึ้น-ขึ้น` 2 ครั้งแยกกันได้อย่างแม่นยำไม่เบิ้ลรัว"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Masked Progress Stars</span> — Shows `* * * _ _ _` on OLED + lights 2 Halo LEDs per step without leaking your directions!",
        "th": "<span class=\"hl-th\">การซ่อนรหัสเป็นดวงดาวความคืบหน้า</span> โชว์จำนวนขั้นที่กดไปแล้วโดยไม่เฉลยทิศทางให้คนข้าง ๆ แอบดู"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Click-to-Relock Button</span> — Pressing thumbstick `SW` arms the vault right back into Crimson Guard Mode!",
        "th": "<span class=\"hl-th\">กดคลิกก้านจอยเพื่อล็อกตู้ใหม่</span> สลับกลับเข้าโหมดเฝ้ายามไฟสีแดงได้ในคลิกเดียว!"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "b17",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "Joystick #14 4-Way",
      "inSub": "โยก U-U-D-D-L-R",
      "mcuLabel": "seq == SECRET",
      "mcuSub": "เทียบลำดับ 6 ทิศทาง",
      "outLabel": "Halo #17 + Fanfare",
      "outSub": "ปลดล็อกรุ้ง / แดงเตือน!",
      "formula": "SECRET = [\"U\",\"U\",\"D\",\"D\",\"L\",\"R\"]  (Wait neutral between steps!)"
    },
    "conceptEn": "Customize `SECRET` on line 5 to your own private 6-direction signature combo (e.g. `[\"L\",\"R\",\"L\",\"R\",\"U\",\"D\"]`) that only YOU know!",
    "conceptTh": "แก้ลิสต์ `SECRET` ในบรรทัดที่ 5 เป็นสูตรโยกจอย 6 ทิศทางเฉพาะตัวที่มีแค่คุณคนเดียวที่รู้ได้เลย!",
    "gogglesEn": "If your joystick sits sideways on the breadboard so `\"U\"` feels like `\"L\"`, either rotate the module 90° or swap `ADC(26)` and `ADC(27)`!",
    "gogglesTh": "วางหันด้านขั้วสาย 5 ขาของจอยสติ๊กให้ตรงทิศ (หรือลองโยกดูสักครั้ง ถ้าแกนสลับกันให้หมุนโมดูล 90° ทิศ `ขึ้น-ลง-ซ้าย-ขวา` จะตรงกับมือเป๊ะค่ะ)!",
    "sim": {
      "labelEn": "Enter Secret 6-Flick Joystick Combo Progress (0 – 6 steps):",
      "labelTh": "ลองเลื่อนดูความคืบหน้าการโยกรหัสลับ 6 จังหวะ (↑ ↑ ↓ ↓ ← →):",
      "min": 0,
      "max": 6,
      "init": 6,
      "unit": "steps",
      "cut": 6,
      "op": ">=",
      "btnA": "🎮 Full 6-Step Combo! (UNLOCKED!)",
      "valA": 6,
      "btnB": "🕹️ Entering Step 3/6 (* * *)",
      "valB": 3,
      "alertTxt": "CHEAT CODE MATCHED (6/6)! Rainbow Halo Spin + Power-Up Jingle!",
      "safeTxt": "Combo In Progress (< 6/6) • Partial Gold Arc Glowing"
    },
    "hookupModules": [
      {
        "name": "JOYSTICK #14",
        "pin": "X:26 Y:27 SW:22",
        "picoPin": "GP22/26/27",
        "color": "#a855f7"
      },
      {
        "name": "VAULT HALO #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#10b981"
      },
      {
        "name": "OLED + BUZ #5",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-purple",
        "txt": "● JOYSTICK (#14): +5V → <span class=\"pin-hl\">3V3</span> | GND → GND | VRx → <span class=\"pin-hl\">GP26</span> | VRy → <span class=\"pin-hl\">GP27</span> | SW → <span class=\"pin-hl\">GP22</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● 12-LED HALO (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11) &amp; BUZZER (#05): OLED → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Return-to-Center Ready Flag",
        "qEn": "When `d is None` (thumbstick released back to center), set `ready = ...` (`True`) so the next flick can be recorded!",
        "qTh": "เมื่อปล่อยก้านจอยกลับมาอยู่ตรงกลาง (`d is None`) ต้องเซตตัวแปร `ready = ...` เพื่อเปิดรับการโยกจังหวะถัดไป?",
        "opts": [
          {
            "v": "True",
            "lbl": "True",
            "ok": true,
            "en": "Crisp gesture separation! Returning to center re-arms ready = True for the second 'UP' flick!",
            "th": "แยกจังหวะคมกริบค่ะ! พอปล่อยจอยกลับกลางปุ๊บ ready = True พร้อมรับจังหวะ 'ขึ้น' ครั้งที่สองทันที"
          },
          {
            "v": "False",
            "lbl": "False",
            "ok": false,
            "en": "False locks out all future flicks after your very first move!",
            "th": "ถ้าเป็น False พอโยกครั้งแรกเสร็จ จอยจะกดต่อไม่ได้อีกเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 is falsy and disables further input!",
            "th": "0 มีค่าเป็นเท็จ จะรับจังหวะต่อไปไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Full 6-Step Length Check",
        "qEn": "Check the secret combo once `len(seq) == ...` (`6` flicks entered):",
        "qTh": "เริ่มตรวจรหัสลับเมื่อผู้เล่นโยกจอยครบความยาวกี่จังหวะ (`if len(seq) == ...:`)?",
        "opts": [
          {
            "v": "6",
            "lbl": "6",
            "ok": true,
            "en": "Exact! U-U-D-D-L-R has 6 directional steps!",
            "th": "ครบ 6 จังหวะ U-U-D-D-L-R พอดีเป๊ะค่ะ!"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 grades after a single flick—a 6-step code could never match!",
            "th": "ถ้าตรวจตั้งแต่ 1 จังหวะ จะไม่มีทางตรงกับรหัส 6 ตัวได้เลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "Nobody wants to flick a joystick 99 times to open their desk box!",
            "th": "99 ครั้งนิ้วเมื่อยก่อนเปิดกล่องแน่นอนค่ะ!"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Verify Secret Sequence",
        "qEn": "Unlock the vault if `seq == ...` (`SECRET`), else flash red and reset!",
        "qTh": "สั่งปลดล็อกตู้เซฟเมื่อลิสต์ท่าทางที่โยกมาตรงกับรหัสลับ (`if seq == ...:`):",
        "opts": [
          {
            "v": "SECRET",
            "lbl": "SECRET",
            "ok": true,
            "en": "ACCESS GRANTED! Python compares full lists element-by-element in exact order!",
            "th": "ปลดล็อกสำเร็จค่ะ! Python เทียบสมาชิกในลิสต์เรียงตามลำดับครบทั้ง 6 ตัวอัตโนมัติ"
          },
          {
            "v": "[]",
            "lbl": "[]",
            "ok": false,
            "en": "seq has 6 items here, so it never equals []!",
            "th": "ตอนตรวจ seq มี 6 ตัว จะไม่เท่ากับลิสต์ว่าง [] ค่ะ"
          },
          {
            "v": "[\"X\"]",
            "lbl": "[\"X\"]",
            "ok": false,
            "en": "Directions are U, D, L, R—never X!",
            "th": "รหัสทิศทางเป็น U, D, L, R ไม่ใช่ X ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Imports Pin, ADC joystick, PWM audio, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, จอย ADC, เสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Halo Ring, and timing.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ 12 ดวง และเวลา"
      },
      {
        "c": "jx = ADC(26); jy = ADC(27); sw = Pin(22, Pin.IN, Pin.PULL_UP)",
        "en": "Joystick X/Y/Click on GP26, GP27, GP22.",
        "th": "จอยสติ๊กแกน X/Y และปุ่มคลิกที่ GP26, GP27, GP22"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12); buz = PWM(Pin(15))",
        "en": "Halo Ring GP28 and buzzer GP15.",
        "th": "วงแหวนไฟที่ GP28 และลำโพงที่ GP15"
      },
      {
        "c": "SECRET = [\"U\",\"U\",\"D\",\"D\",\"L\",\"R\"]",
        "en": "6-step directional cheat-code combination!",
        "th": "รหัสลับ 6 ทิศทาง ขึ้น-ขึ้น-ลง-ลง-ซ้าย-ขวา!"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Vault status screen.",
        "th": "หน้าจอแสดงสถานะตู้เซฟ"
      },
      {
        "c": "def read_dir():",
        "en": "Classifies stick push into U/D/L/R or None (centered).",
        "th": "ฟังก์ชันอ่านทิศการดันจอย หรือ None เมื่อปล่อยตรงกลาง"
      },
      {
        "c": "    x, y = jx.read_u16(), jy.read_u16()",
        "en": "Reads 16-bit X and Y.",
        "th": "อ่านค่าแกน X และ Y"
      },
      {
        "c": "    if y < 14000: return \"U\"",
        "en": "Stick pushed Up.",
        "th": "ดันขึ้น (U)"
      },
      {
        "c": "    if y > 51000: return \"D\"",
        "en": "Stick pushed Down.",
        "th": "ดันลง (D)"
      },
      {
        "c": "    if x < 14000: return \"L\"",
        "en": "Stick pushed Left.",
        "th": "ดันซ้าย (L)"
      },
      {
        "c": "    if x > 51000: return \"R\"",
        "en": "Stick pushed Right.",
        "th": "ดันขวา (R)"
      },
      {
        "c": "    if 24000 < x < 42000 and 24000 < y < 42000: return None",
        "en": "Stick centered cleanly inside neutral box.",
        "th": "ก้านจอยกลับมาอยู่ตรงกลาง"
      },
      {
        "c": "    return \"\"",
        "en": "In transition zone.",
        "th": "ช่วงก้ำกึ่ง"
      },
      {
        "c": "seq = []; ready = True; open_ok = False",
        "en": "Starts locked & armed.",
        "th": "เริ่มต้นในสถานะล็อกพร้อมรับรหัส"
      },
      {
        "c": "while True:",
        "en": "Gesture combo recognizer loop!",
        "th": "ลูปตรวจจับสูตรโยกจอยปลดล็อก!"
      },
      {
        "c": "    if sw.value() == 0: seq = []; open_ok = False; time.sleep_ms(220)",
        "en": "Clicking thumbstick relocks vault anytime!",
        "th": "กดคลิกก้านจอยเพื่อล็อกตู้เซฟใหม่"
      },
      {
        "c": "    d = read_dir()",
        "en": "Samples current stick direction.",
        "th": "อ่านทิศทางจอยปัจจุบัน"
      },
      {
        "c": "    if d is None: ready = {{1}}",
        "en": "Stick returned to center → re-arm for next flick!",
        "th": "ปล่อยจอยกลับกลางแล้ว → พร้อมรับจังหวะถัดไป!",
        "cp": "cp1"
      },
      {
        "c": "    elif d in (\"U\",\"D\",\"L\",\"R\") and ready and not open_ok:",
        "en": "Fresh directional flick entered!",
        "th": "ตรวจพบการโยกทิศทางจังหวะใหม่!"
      },
      {
        "c": "        seq.append(d); ready = False",
        "en": "Records step & waits for center release.",
        "th": "บันทึกทิศทางและรอให้ปล่อยกลับกลางก่อนนับตัวต่อไป"
      },
      {
        "c": "        buz.freq(1200); buz.duty_u16(18000); time.sleep_ms(45); buz.duty_u16(0)",
        "en": "Crisp step blip.",
        "th": "เสียงติ๊ดยืนยันรับจังหวะ"
      },
      {
        "c": "        if len(seq) == {{2}}:",
        "en": "All 6 flicks entered—verify secret combo!",
        "th": "โยกครบ 6 จังหวะแล้ว → ตรวจรหัสลับ!",
        "cp": "cp2"
      },
      {
        "c": "            if seq == {{3}}:",
        "en": "CHEAT CODE MATCHED! Unlock vault!",
        "th": "สูตรถูกต้องเป๊ะ! เปิดตู้เซฟสำเร็จ!",
        "cp": "cp3"
      },
      {
        "c": "                open_ok = True",
        "en": "Latches unlocked state.",
        "th": "เข้าสู่สถานะปลดล็อก"
      },
      {
        "c": "                for f in (523,659,784,1047): buz.freq(f); buz.duty_u16(22000); time.sleep_ms(95)",
        "en": "Plays 4-note secret power-up fanfare!",
        "th": "บรรเลงดนตรีพาวเวอร์อัป 4 โน้ต!"
      },
      {
        "c": "                buz.duty_u16(0)",
        "en": "Ends fanfare.",
        "th": "จบเสียงดนตรีฉลอง"
      },
      {
        "c": "            else:",
        "en": "Wrong combo! Flash Crimson alert & reset!",
        "th": "โยกผิดสูตร! กะพริบไฟแดงเตือนแล้วล้างรหัสใหม่!"
      },
      {
        "c": "                np.fill((95,0,0)); np.write(); buz.freq(190); buz.duty_u16(24000); time.sleep_ms(450); buz.duty_u16(0); seq = []",
        "en": "Error buzz & wipe.",
        "th": "เสียงทุ้มปฏิเสธและล้างลำดับ"
      },
      {
        "c": "    for i in range(12): np[i] = (0,85,35) if open_ok else ((85,60,0) if i < len(seq)*2 else (14,0,4))",
        "en": "Green when open, else 2 Gold LEDs per entered step!",
        "th": "ปลดล็อก=สีเขียวมรกต หรือจุดไฟสีทองเพิ่มทีละ 2 ดวงตามขั้นที่โยก!"
      },
      {
        "c": "    np.write(); oled.fill(0)",
        "en": "Updates Halo & screen.",
        "th": "อัปเดตไฟวงแหวนและจอภาพ"
      },
      {
        "c": "    oled.text(\"VAULT: \" + (\"UNLOCKED!\" if open_ok else \"LOCKED\"), 4, 2)",
        "en": "Shows vault lock state.",
        "th": "แสดงสถานะล็อกหรือปลดล็อก"
      },
      {
        "c": "    oled.text(\"STEPS: \" + (\"* \"*len(seq)), 4, 18); oled.show(); time.sleep_ms(25)",
        "en": "Shows masked progress stars * * *!",
        "th": "โชว์ดาวความคืบหน้าโดยไม่เปิดเผยทิศรหัสลับ!"
      }
    ],
    "states": {
      "aTop": "ENTERING 6-STEP CODE",
      "aScreen": "VAULT: LOCKED | * * * *",
      "aEn": "8 Gold Halo LEDs Lit",
      "aTh": "กำลังโยกสูตรลับ • ไฟทองสว่างตามขั้น",
      "bTop": "U-U-D-D-L-R MATCH!",
      "bScreen": "VAULT: UNLOCKED! * * * * * *",
      "bEn": "Emerald Halo + Power-Up!",
      "bTh": "ปลดล็อกสำเร็จ • เพลงพาวเวอร์อัปดัง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Up &amp; Down feel swapped? Swap `\"U\"` and `\"D\"` on lines 9–10 to match your joystick's orientation on the board!",
        "th": "หากดันขึ้นแล้วกลายเป็นลง เพียงสลับตัวอักษร `\"U\"` กับ `\"D\"` ในบรรทัดที่ 9–10 ให้ตรงกับทิศการวางจอยของคุณได้เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Add a physical <span class=\"hl-en\">SG90 Servo Latch</span> on `GP16` (`Box #16` power) to swing open a real cardboard treasure chest lid when `open_ok` turns `True`!",
        "th": "ต่อ <span class=\"hl-th\">เซอร์โว SG90</span> เพิ่มที่ขา `GP16` เพื่อสับกลอนเปิดฝากล่องสมบัติจริงทันทีที่โยกสูตรลับถูก!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Full Konami Code + Buttons (<span class=\"hl-en\">2× Box #03</span>) — Add `B` and `A` tactile buttons on `GP14/GP17` for the full `↑ ↑ ↓ ↓ ← → ← → B A`!",
        "th": "ต่อปุ่มกด `B` และ `A` เพิ่มอีก 2 ปุ่ม ให้ครบสูตรในตำนาน `ขึ้น ขึ้น ล่าง ล่าง ซ้าย ขวา ซ้าย ขวา B A`!"
      },
      {
        "color": "green",
        "en": "2. Record-New-Combo Mode — Hold thumbstick `SW` for 2 seconds while unlocked to record a brand-new custom 6-step sequence!",
        "th": "กดก้านจอยค้าง 2 วินาทีตอนปลดล็อกอยู่ เพื่อตั้งรหัสท่าโยกชุดใหม่ได้ด้วยตัวเอง!"
      },
      {
        "color": "amber",
        "en": "3. 3-Strike Alarm Lockout — Freeze input with a police siren for 10 seconds after 3 wrong combo attempts!",
        "th": "หากมีคนแอบเดารหัสผิดครบ 3 ครั้ง ให้ล็อกระบบพร้อมเปิดไซเรนเตือนภัย 10 วินาที!"
      }
    ]
  },
  {
    "id": "I-39",
    "level": "Intermediate",
    "coverPill": "Stage Lighting Console",
    "titleEn": "Concert Stage Light-Show & Dual-Control Console!",
    "titleTh": "แผงควบคุมไฟเวทีคอนเสิร์ตคู่ รูดสไลเดอร์ความสว่างและหมุนเปลี่ยนเฉดสี!",
    "theme": "audio-vu-spectrum",
    "oledPreview": "STAGE: 20 LEDS FULL!",
    "callout": "SHOWTIME!",
    "introEn": "Chain BOTH addressable RGB modules—your <span class=\"hl-en\">8-LED Bar (#12)</span> AND <span class=\"hl-en\">12-LED Halo Ring (#17)</span> (`20 RGB LEDs` at once!)—into a live <span class=\"hl-en\">DMX-Style Concert Lighting Desk</span>! Slide <span class=\"hl-en\">Linear Fader (#20)</span> to pump wave height &amp; master dimmer while twisting <span class=\"hl-en\">Rotary Knob (#04)</span> to morph stage palette + synth bass on <span class=\"hl-en\">Buzzer (#05)</span>!",
    "introTh": "ขับไฟเวทีทั้ง 2 ชุดพร้อมกัน ทั้ง <span class=\"hl-th\">แถบไฟ 8 ดวง (#12)</span> และ <span class=\"hl-th\">วงแหวนสปอตไลต์ 12 ดวง (#17)</span> รวม `20 ดวง` เปลี่ยนโต๊ะให้เป็น <span class=\"hl-th\">แผงควบคุมไฟคอนเสิร์ต DMX</span>! มือหนึ่งรูด <span class=\"hl-th\">สไลเดอร์เฟดเดอร์ (#20)</span> ดันกราฟคลื่นแสงและความสว่างสปอตไลต์ อีกมือหมุน <span class=\"hl-th\">ปุ่มหมุน (#04)</span> เปลี่ยนโทนสีเวทีพร้อมเสียงซินธ์เบสกระหึ่ม!",
    "buddyEn": "\"At real concerts, a Lighting Designer (LD) rides linear faders for intensity/VU punch while turning rotary encoders for colour hue—running two separate PIO NeoPixel buses on `GP28` and `GP16` simultaneously!\"",
    "buddyTh": "\"ในคอนเสิร์ตใหญ่ ผู้ออกแบบแสง (Lighting Designer) จะรูดสไลเดอร์คุมความแรงคลื่นแสงควบคู่กับหมุนปุ่มเลือกโทนสี โดยบอร์ด RP2040 ของเราสามารถขับสัญญาณไฟ NeoPixel แยก 2 เส้น (`GP28` และ `GP16`) พร้อมกันได้อย่างลื่นไหล!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Dual-Bus 20-Pixel Orchestra</span> — Drives `8-LED Strip (GP16)` + `12-LED Ring (GP28)` in tandem.",
        "th": "<span class=\"hl-th\">การขับไฟ RGB 2 โมดูลแยกสายพร้อมกัน</span> คุมทั้งแถบกราฟ 8 ดวงและสปอตไลต์วงกลม 12 ดวงรวม 20 ดวง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">3-Zone Colour Wheel Morph</span> — Smoothly blends Cyan-Blue, Magenta-Purple, and Flame-Gold palettes.",
        "th": "<span class=\"hl-th\">วงล้อผสมเฉดสีเวทีไร้รอยต่อ</span> หมุนเปลี่ยนอารมณ์สีคอนเสิร์ตได้ครบทุกเฉด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Master Fader Strobe Drop</span> — Slamming the fader past `92%` triggers festival drop strobe + synth sweep!",
        "th": "<span class=\"hl-th\">เอฟเฟกต์ท่อนฮุกคอนเสิร์ต (Beat Drop)</span> ดันสไลเดอร์สุดซอยเพื่อปลดปล่อยไฟสโตรบและเสียงดรอปสุดมัน!"
      }
    ],
    "parts": [
      "b01",
      "b20",
      "b04",
      "b12",
      "b17",
      "b05"
    ],
    "concept": {
      "inLabel": "Fader #20 + Knob #04",
      "inSub": "ดันความแรง + หมุนเฉดสี",
      "mcuLabel": "Dual NeoPixel Bus",
      "mcuSub": "ขับไฟ 8+12 = 20 ดวง!",
      "outLabel": "Bar + Ring + Synth",
      "outSub": "เวทีแสงสีเสียง 20 ดวง!",
      "formula": "Bar = 0..8 VU LEDs  •  Ring = Rotating Spotlight × Fader %"
    },
    "conceptEn": "Stand the 12-LED Ring upright behind the flat 8-LED Strip like a festival mainstage arch behind the front footlights!",
    "conceptTh": "ตั้งวงแหวนไฟ 12 ดวงขึ้นเป็นซุ้มไฟหลังเวที แล้ววางแถบไฟ 8 ดวงนอนด้านหน้าเป็นไฟขอบเวที ปิดไฟห้องลงนิดนึงจะได้มินิคอนเสิร์ตสุดอลังการบนโต๊ะเลย!",
    "gogglesEn": "Keep per-channel RGB values capped around `0..95` (`~38%`) when powering 20 NeoPixels together from USB `VBUS` so total current stays well under `350 mA`!",
    "gogglesTh": "คุมความสว่างสูงสุดแต่ละแม่สีไว้ไม่เกิน `95` เมื่อต่อหลอดไฟรวม 20 ดวงผ่านสาย USB เพื่อให้กินกระแสรวมปลอดภัยไม่เกิน `350 mA` แต่สว่างสดใสเต็มตาค่ะ!",
    "sim": {
      "labelEn": "Push Concert Master Fader Intensity (0 – 100%):",
      "labelTh": "ลองดันสไลเดอร์ Master Fader คุมไฟเวที 20 ดวง (ทะลุ 92% = ท่อนฮุก Festival Strobe!):",
      "min": 0,
      "max": 100,
      "init": 95,
      "unit": "%",
      "cut": 92,
      "op": ">=",
      "btnA": "🎆 Festival Beat Drop! (96%)",
      "valA": 96,
      "btnB": "🎶 Mid-Verse Groove (55%)",
      "valB": 55,
      "alertTxt": "BEAT DROP (>= 92%)! All 20 Stage LEDs Strobe + Synth Lead!",
      "safeTxt": "Smooth Rotating Halo + VU Footlight Bar Active"
    },
    "hookupModules": [
      {
        "name": "FADER #20+KNOB #4",
        "pin": "GP26 & GP27",
        "picoPin": "GP26/27",
        "color": "#ec4899"
      },
      {
        "name": "8-LED BAR #12",
        "pin": "DIN → GP16",
        "picoPin": "GP16",
        "color": "#38bdf8"
      },
      {
        "name": "12-RING #17+BUZ",
        "pin": "GP28 & GP15",
        "picoPin": "GP15/28",
        "color": "#a855f7"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● CONSOLE CONTROLS (#20 &amp; #04): Fader → <span class=\"pin-hl\">GP26</span> (`3V3`/GND) | Knob → <span class=\"pin-hl\">GP27</span> (`3V3`/GND)"
      },
      {
        "cls": "wire-amber",
        "txt": "● FRONT 8-LED BAR (#12): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DIN → <span class=\"pin-hl\">GP16</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● BACKSTAGE 12-LED HALO (#17) &amp; SYNTH (#05): Ring DI → <span class=\"pin-hl\">GP28</span> (`VBUS`/GND) | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 8-LED VU Bar Count",
        "qEn": "Map 16-bit `fader.read_u16()` into `0..8` lit footlight LEDs using `(lv * ...) // 65536`:",
        "qTh": "แปลงระดับสไลเดอร์ `lv` (`0..65535`) ให้เป็นจำนวนหลอดไฟหน้าเวที `0..8` ดวงด้วย `(lv * ...) // 65536`:",
        "opts": [
          {
            "v": "9",
            "lbl": "9",
            "ok": true,
            "en": "Exact scaling! At full 65535, (65535 * 9) // 65536 = 8 lit LEDs (and at 0 = 0 LEDs)!",
            "th": "คำนวณสเกลเป๊ะมากค่ะ! ที่ค่าสูงสุดจะได้ 8 ดวงครบทุกหลอด และที่ค่าต่ำสุดดับสนิท 0 ดวง"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "* 0 leaves the 8-LED bar dark forever!",
            "th": "คูณ 0 แถบไฟหน้าเวทีจะไม่ติดเลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "99 overflows an 8-pixel strip!",
            "th": "99 เกินจำนวนหลอด 8 ดวงค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 12-LED Rotating Beam Index",
        "qEn": "Spin the mainstage spotlight beam smoothly around all `12` ring pixels using `(step + k) % ...`:",
        "qTh": "หมุนลำแสงสปอตไลต์วนครบรอบวงแหวนไฟ `12` ดวงด้วยมอดูโล `% ...`:",
        "opts": [
          {
            "v": "12",
            "lbl": "12",
            "ok": true,
            "en": "Seamless 360° spotlight rotation around pixels 0..11!",
            "th": "ถูกต้องค่ะ! % 12 หมุนลำแสงวนรอบวงแหวน 0..11 อย่างต่อเนื่อง"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "% 1 freezes on pixel 0 only!",
            "th": "% 1 จะติดค้างแค่หลอดที่ 0 ดวงเดียวค่ะ"
          },
          {
            "v": "25",
            "lbl": "25",
            "ok": false,
            "en": "np[12..24] crashes with IndexError on a 12-LED ring!",
            "th": "เกิน 11 จะเกิด IndexError ทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Beat-Drop Strobe Threshold",
        "qEn": "Trigger the high-energy white strobe + synth drop when master fader `lv` exceeds `60000` (`~92%` of 65535, `if lv > ...:`):",
        "qTh": "สั่งปลดปล่อยเอฟเฟกต์ไฟสโตรบท่อนฮุกเมื่อดันสไลเดอร์ทะลุค่า `60000` (`> 92%`):",
        "opts": [
          {
            "v": "60000",
            "lbl": "60000",
            "ok": true,
            "en": "SHOWTIME DROP! Pushing the fader to the top unleashes concert strobes!",
            "th": "มันสุดเหวี่ยงค่ะ! ดันสไลเดอร์ขึ้นสุดซอยเกิน 60000 ปล่อยไฟสโตรบและเสียงซินธ์ทันที"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "> 0 strobes nonstop even with the fader all the way down!",
            "th": "> 0 ไฟสโตรบจะกระพริบตลอดเวลาแม้ดึงสไลเดอร์ลงสุดค่ะ"
          },
          {
            "v": "99999",
            "lbl": "99999",
            "ok": false,
            "en": "16-bit ADC maxes out at 65535, so 99999 can never trigger!",
            "th": "ค่าสูงสุดของ ADC คือ 65535 ถ้าตั้ง 99999 จะไม่มีวันติดเลยค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM",
        "en": "Imports Pin, dual ADC controls, and PWM synth.",
        "th": "ดึงคำสั่งขา Pin, ตัวควบคุม ADC คู่ และเสียงซินธ์ PWM"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports dual NeoPixel driver and timing.",
        "th": "นำเข้าไดรเวอร์ไฟ RGB และเวลา"
      },
      {
        "c": "fader = ADC(26); knob = ADC(27); buz = PWM(Pin(15))",
        "en": "Master Fader GP26, Colour Knob GP27, Synth GP15.",
        "th": "สไลเดอร์ความแรงที่ GP26 ปุ่มหมุนเฉดสีที่ GP27 และลำโพงที่ GP15"
      },
      {
        "c": "bar = neopixel.NeoPixel(Pin(16), 8); ring = neopixel.NeoPixel(Pin(28), 12)",
        "en": "8-LED front bar on GP16 + 12-LED arch ring on GP28!",
        "th": "แถบไฟหน้าเวที 8 ดวงที่ GP16 และซุ้มไฟวงแหวน 12 ดวงที่ GP28!"
      },
      {
        "c": "PAL = [(0,80,95), (90,0,85), (95,45,0), (0,90,35)]",
        "en": "4 concert palettes: Cyber-Cyan, Neon-Magenta, Solar-Gold, Emerald!",
        "th": "4 โทนสีคอนเสิร์ต: ฟ้านีออน ม่วงมาเจนต้า ทองโซลาร์ และเขียวมรกต!"
      },
      {
        "c": "step = 0",
        "en": "Spotlight rotation angle counter.",
        "th": "ตัวแปรหมุนมุมลำแสงสปอตไลต์"
      },
      {
        "c": "while True:",
        "en": "Live concert lighting desk loop!",
        "th": "ลูปแผงควบคุมไฟคอนเสิร์ตสด!"
      },
      {
        "c": "    lv = fader.read_u16(); c = PAL[(knob.read_u16() * 4) // 65536]",
        "en": "Reads fader intensity & selects stage colour palette!",
        "th": "อ่านความแรงสไลเดอร์และเลือกโทนสีจากปุ่มหมุน"
      },
      {
        "c": "    lit = (lv * {{1}}) // 65536; bar.fill((0,0,0)); ring.fill((0,0,0))",
        "en": "Computes 0..8 VU footlights & clears buffers.",
        "th": "คำนวณจำนวนหลอดแถบหน้าเวที 0..8 ดวง!",
        "cp": "cp1"
      },
      {
        "c": "    for i in range(lit): bar[i] = c",
        "en": "Fills front 8-LED bar up to fader height.",
        "th": "จุดแถบไฟหน้าเวทีตามความสูงที่รูดสไลเดอร์"
      },
      {
        "c": "    sc = lv / 65535; dc = (int(c[0]*sc), int(c[1]*sc), int(c[2]*sc))",
        "en": "Scales ring brightness smoothly by fader %.",
        "th": "ปรับความสว่างของวงแหวนตามระดับสไลเดอร์"
      },
      {
        "c": "    for k in (0, 1, 6, 7): ring[(step + k) % {{2}}] = dc",
        "en": "Spins twin opposite spotlight beams around 12-LED ring!",
        "th": "หมุนลำแสงสปอตไลต์คู่ตรงข้ามวนรอบวงแหวน 12 ดวง!",
        "cp": "cp2"
      },
      {
        "c": "    if lv > {{3}} and step % 2 == 0:",
        "en": "Fader slammed > 92%! Unleash Beat-Drop White Strobe!",
        "th": "ดันสไลเดอร์สุดซอยทะลุ 92%! ปล่อยไฟสโตรบสีขาวท่อนฮุก!",
        "cp": "cp3"
      },
      {
        "c": "        bar.fill((90,90,90)); ring.fill((90,90,90)); buz.freq(110 + (knob.read_u16() >> 6)); buz.duty_u16(20000)",
        "en": "All 20 LEDs flash + knob-pitched synth lead!",
        "th": "ไฟทั้ง 20 ดวงสว่างวาบพร้อมเสียงซินธ์เปลี่ยนคีย์ตามปุ่มหมุน!"
      },
      {
        "c": "    else: buz.duty_u16(0)",
        "en": "Clean audio release below drop zone.",
        "th": "ตัดเสียงซินธ์เมื่อดึงสไลเดอร์ลง"
      },
      {
        "c": "    bar.write(); ring.write(); step += 1; time.sleep_ms(45)",
        "en": "Outputs simultaneous 20-LED light show at 22 FPS!",
        "th": "ส่งสัญญาณไฟเวทีทั้ง 20 ดวงพร้อมกันอย่างเร้าใจ!"
      }
    ],
    "states": {
      "aTop": "GROOVE FADER (60%)",
      "aScreen": "6 BAR LEDS + TWIN RING BEAMS",
      "aEn": "Knob Morphs Stage Hue",
      "aTh": "ลำแสงคู่หมุนวน • หมุนปุ่มเปลี่ยนสีเวที",
      "bTop": "FADER SLAMMED (98%!)",
      "bScreen": "ALL 20 LEDS STROBE + SYNTH!",
      "bEn": "Festival Beat-Drop Climax!",
      "bTh": "ไฟ 20 ดวงสโตรบพร้อมกัน • มันระดับคอนเสิร์ต!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Perform along to your favorite song! Ride the Fader up on drum builds and slam past `92%` right when the chorus drops!",
        "th": "ลองเปิดเพลงโปรดในห้องแล้วสวมบท Lighting Designer รูดสไลเดอร์ปั้นอารมณ์ตามท่อนบิลด์ แล้วดันสุดซอยตรงท่อนฮุก สนุกสุด ๆ เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Want an OLED stage monitor too? Add `#11 OLED` on `GP0/GP1`—none of those pins conflict with `GP15, 16, 26, 27, 28`!",
        "th": "ขา `GP0/GP1` ยังว่างอยู่ สามารถเสียบจอ `OLED #11` เพิ่มเป็นจอมอนิเตอร์บอกชื่อโทนสีหลังเวทีได้ทันทีโดยไม่ชนขาใดเลยค่ะ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Cue Preset Buttons (<span class=\"hl-en\">Box #19 1×4 Keypad</span>) — Program 4 instant concert lighting scenes (`Verse`, `Build`, `Drop`, `Blackout`)!",
        "th": "ต่อแผงปุ่ม `1×4 Box #19` ตั้งซีนไฟล่วงหน้า 4 รูปแบบ กดสลับซีนท่อนฮุกในคลิกเดียว!"
      },
      {
        "color": "green",
        "en": "2. Moving-Head Laser Servo (<span class=\"hl-en\">SG90</span>) — Sweep a servo mirror or spotlight left-right in sync with `step`!",
        "th": "พ่วงเซอร์โวส่ายโคมไฟซ้าย-ขวาเหมือนไฟ Moving Head บนเวทีคอนเสิร์ตจริง!"
      },
      {
        "color": "amber",
        "en": "3. MP3 Backing Track (<span class=\"hl-en\">Box #21</span>) — Play real EDM MP3 beats out the 8Ω speaker while performing your light show!",
        "th": "เปิดบีตเพลงจากโมดูล `MP3 Box #21` ออกลำโพงในตัว กลายเป็นเวทีมินิคอนเสิร์ตครบวงจร!"
      }
    ]
  },
  {
    "id": "I-40",
    "level": "Intermediate",
    "coverPill": "Start-to-IR Sprint Gate",
    "titleEn": "Two-Gate Start-Button to IR-Finish Sprint Timer!",
    "titleTh": "เครื่องจับเวลาแข่งความเร็ว 2 จุด กดปุ่มปล่อยตัวเข้าเส้นชัยเลเซอร์ IR!",
    "theme": "stopwatch-gate-pair",
    "oledPreview": "FINISH: 1.428 s [PB!]",
    "callout": "1.428 SEC!",
    "introEn": "Time real toy-car drag races, marble ramps, or hallway sprints to <span class=\"hl-en\">1-millisecond (`0.001 s`) Olympic precision</span>! Press your <span class=\"hl-en\">Arcade Starter Pistol Button (#18)</span> at the start line to launch the race—the clock stops automatically the exact microsecond the racer breaks your <span class=\"hl-en\">IR Finish-Line Beam (#10)</span> and logs Personal Best (`PB`) on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "จับเวลาปล่อยรถของเล่นรางสโลป กลิ้งลูกแก้ว หรือวิ่งสปรินต์ระยะสั้นด้วยความละเอียดระดับโอลิมปิก <span class=\"hl-th\">1 มิลลิวินาที (`0.001 วินาที`)</span>! กด <span class=\"hl-th\">ปุ่มอาเขตปล่อยตัว (#18)</span> ที่จุดสตาร์ทพร้อมเสียงสัญญาณออกตัว แล้วนาฬิกาจะหยุดอัตโนมัติในเสี้ยววินาทีที่ผู้เข้าแข่งขันพุ่งตัดลำแสง <span class=\"hl-th\">เซนเซอร์ IR ที่เส้นชัย (#10)</span> พร้อมบันทึกสถิติเร็วที่สุด (`PB`) บนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Why is a 2-point electronic gate (`Start Switch → Optical Finish Sensor`) 100× fairer than a human thumb on a phone stopwatch? Because human thumb reaction adds `±180 ms` error, while RP2040 responds in `< 1 ms`!\"",
    "buddyTh": "\"ทำไมระบบจับเวลาอิเล็กทรอนิกส์ 2 จุด (`ปุ่มปล่อยตัว → ลำแสงเส้นชัย`) ถึงยุติธรรมกว่าคนกดนาฬิกามือถือถึง 100 เท่า? เพราะนิ้วคนมีดีเลย์ปฏิกิริยา `±180 มิลลิวินาที` แต่ชิป RP2040 หยุดเวลาทันทีที่ตัดลำแสงในเวลาน้อยกว่า `1 มิลลิวินาที`!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Split Start / Optical Finish Architecture</span> — Separate physical triggers eliminate human stop-thumb error.",
        "th": "<span class=\"hl-th\">สถาปัตยกรรมแยกจุดปล่อยตัวและลำแสงเส้นชัย</span> ตัดความคลาดเคลื่อนจากนิ้วคนกดหยุดเวลาเป็นศูนย์"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Millisecond Stopwatch Resolution</span> — `ticks_diff(ticks_ms(), t0)` measures exact `0.001 s` splits.",
        "th": "<span class=\"hl-th\">ความละเอียดระดับ 1 ใน 1,000 วินาที</span> ตัดสินแพ้ชนะที่เฉือนกันแค่เสี้ยววินาทีได้อย่างเป็นเอกฉันท์"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Personal-Best (`PB`) Record Tracker</span> — `pb = min(pb, ms)` celebrates new track records!",
        "th": "<span class=\"hl-th\">ระบบบันทึกสถิติเวลาดีที่สุดของสนาม</span> ส่งเสียงแฟนแฟร์พิเศษทันทีที่ทำลายสถิติเก่าสำเร็จ!"
      }
    ],
    "parts": [
      "b01",
      "b18",
      "b10",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Start #18 → IR #10",
      "inSub": "กดปล่อยตัว → ตัดเส้นชัย",
      "mcuLabel": "dt = t_fin - t_go",
      "mcuSub": "จับเวลา 0.001 วินาที",
      "outLabel": "OLED Split + PB",
      "outSub": "โชว์เวลา + สถิติสนาม!",
      "formula": "Time_sec = ticks_diff(t_finish, t_start) / 1000.0  •  PB = min(PB, dt)"
    },
    "conceptEn": "Use your extra 20 cm Male-to-Female jumper ribbon cables together so the IR Finish Gate (#10) reaches the bottom of a cardboard Hot-Wheels ramp while the Start Button (#18) sits at the top!",
    "conceptTh": "นำสายจัมเปอร์ผู้-เมียและผู้-ผู้ยาว 20 ซม. มาต่อพ่วงกันให้ยาว 40–60 ซม. เพื่อวางเซนเซอร์เส้นชัย IR (#10) ไว้ปลายรางสโลปกล่องลัง และถือปุ่มปล่อยตัว (#18) ไว้ที่จุดปล่อยรถด้านบนได้เลย!",
    "gogglesEn": "Pressing Start plays `\"READY.. SET.. GO!\"` tones and starts `t0` right on the high `1600 Hz` `\"GO!\"` beep—release your car on `\"GO!\"`!",
    "gogglesTh": "พอกดปุ่มจะส่งเสียงสัญญาณปล่อยตัว `\"ระวัง.. เตรียม.. ไป!\"` และเริ่มจับเวลา `t0` ตรงเสียงแหลม `\"ไป!\"` พอดี ปล่อยรถออกจากมือตรงจังหวะเสียงแหลมได้เลย!",
    "sim": {
      "labelEn": "Simulate Racer Sprint Time To IR Finish Line (400 – 3500 ms):",
      "labelTh": "ลองเลื่อนเวลาที่รถแข่งพุ่งเข้าตัดลำแสงเส้นชัยเทียบกับสถิติสนาม 1,500 ms:",
      "min": 400,
      "max": 3500,
      "init": 1428,
      "unit": "ms",
      "cut": 1500,
      "op": "<=",
      "btnA": "🏎️ Track Record! (1185 ms)",
      "valA": 1185,
      "btnB": "🐢 Heavy Truck Run (2450 ms)",
      "valB": 2450,
      "alertTxt": "NEW TRACK RECORD (<= 1.500 s)! Victory Fanfare + PB Updated!",
      "safeTxt": "Clean Finish Logged • Tune Ramp Angle To Beat PB!"
    },
    "hookupModules": [
      {
        "name": "START BTN #18",
        "pin": "SW:14 LED:17",
        "picoPin": "GP14/17",
        "color": "#22c55e"
      },
      {
        "name": "FINISH IR #10",
        "pin": "OUT → GP16",
        "picoPin": "GP16",
        "color": "#f43f5e"
      },
      {
        "name": "OLED + HORN #05",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-green",
        "txt": "● START GATE (#18): Switch → <span class=\"pin-hl\">GP14</span> &amp; GND | Dome LED+ → <span class=\"pin-hl\">GP17</span>, LED– → GND"
      },
      {
        "cls": "wire-red",
        "txt": "● FINISH LINE IR (#10): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OUT → <span class=\"pin-hl\">GP16</span> (extend down ramp with 20cm jumpers!)"
      },
      {
        "cls": "wire-line",
        "txt": "● RACE CLOCK OLED (#11) &amp; HORN (#05): OLED → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • IR Finish Beam Broken",
        "qEn": "While the race is running, stop the clock the instant a car crosses in front of IR Sensor `#10` (`ir.value() == ...`):",
        "qTh": "ขณะกำลังจับเวลา ให้หยุดนาฬิกาทันทีที่รถแข่งวิ่งผ่านหน้าเซนเซอร์เส้นชัย IR (`ir.value() == ...`):",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "PHOTO FINISH! IR #10 drops LOW (0) in microseconds when the car nose crosses the sensor!",
            "th": "เข้าเส้นชัยเป๊ะระดับเสี้ยววินาทีค่ะ! หัวรถสะท้อนแสงปุ๊บ ขา IR ลงเป็น 0 หยุดเวลาทันที"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 is an empty finish line—it would stop at 0.000 s before the car even moves!",
            "th": "1 คือเส้นชัยยังว่าง ถ้าเช็ก 1 เวลาจะหยุดเป็น 0.000 วิทันทีตั้งแต่เพิ่งออกตัวค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "Digital pins only output 0 or 1!",
            "th": "ขาดิจิทัลมีค่าแค่ 0 กับ 1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Fastest Time Record (`PB`)",
        "qEn": "In racing, a *faster* record is a *smaller* elapsed time! Update Personal Best using `pb = ...(pb, dt)`:",
        "qTh": "ในการแข่งความเร็ว สถิติที่ดีที่สุดคือเวลาที่ *น้อยที่สุด*! ต้องใช้ฟังก์ชันใดอัปเดตสถิติ `pb = ...(pb, dt)`?",
        "opts": [
          {
            "v": "min",
            "lbl": "min",
            "ok": true,
            "en": "Champion timing logic! 1.18 s beats 1.45 s because min(1450, 1180) = 1180 ms!",
            "th": "ตรรกะนักแข่งแม่นเป๊ะค่ะ! เวลาที่เร็วกว่าคือตัวเลขที่น้อยกว่า ใช้ min(pb, dt) เก็บสถิติเร็วสุด"
          },
          {
            "v": "max",
            "lbl": "max",
            "ok": false,
            "en": "max() would keep the SLOWEST run ever (99999 ms)!",
            "th": "max() จะกลายเป็นเก็บสถิติรอบที่วิ่งช้าที่สุดแทนค่ะ!"
          },
          {
            "v": "len",
            "lbl": "len",
            "ok": false,
            "en": "len() doesn't compare integers!",
            "th": "len() ใช้เปรียบเทียบตัวเลขไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Milliseconds to Seconds",
        "qEn": "Format milliseconds `dt` as seconds with 3 decimals (`1.428 s`) by dividing `dt / ...`:",
        "qTh": "แปลงหน่วยมิลลิวินาที `dt` เป็นวินาทีทศนิยม 3 ตำแหน่ง (`1.428 s`) ต้องหารด้วยตัวเลขใด?",
        "opts": [
          {
            "v": "1000",
            "lbl": "1000",
            "ok": true,
            "en": "Exact! 1428 / 1000 = 1.428 seconds!",
            "th": "ถูกต้องค่ะ! 1428 ÷ 1000 = 1.428 วินาที มาตรฐานจับเวลาสากล"
          },
          {
            "v": "60",
            "lbl": "60",
            "ok": false,
            "en": "60 converts seconds to minutes, not ms to seconds!",
            "th": "60 ใช้แปลงวินาทีเป็นนาที ไม่ใช่มิลลิวินาทีค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Dividing by 0 crashes Python!",
            "th": "หารด้วย 0 โปรแกรมจะแครชค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM race horn, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, แตรปล่อยตัว PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED display and 1-ms precision timer.",
        "th": "นำเข้าจอภาพและตัวจับเวลาความละเอียด 1 มิลลิวินาที"
      },
      {
        "c": "go_btn = Pin(14, Pin.IN, Pin.PULL_UP); dome = Pin(17, Pin.OUT)",
        "en": "Start button GP14 and dome lamp GP17.",
        "th": "ปุ่มปล่อยตัวที่ GP14 และไฟโดมปุ่มที่ GP17"
      },
      {
        "c": "fin_ir = Pin(16, Pin.IN); buz = PWM(Pin(15))",
        "en": "Finish-line IR sensor GP16 and race horn GP15.",
        "th": "เซนเซอร์เส้นชัย IR ที่ GP16 และลำโพงสัญญาณที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Race timing scoreboard.",
        "th": "ป้ายสกอร์บอร์ดจับเวลาการแข่งขัน"
      },
      {
        "c": "pb = 99999; dome.high(); oled.text(\"PRESS TO RACE!\", 8, 12); oled.show()",
        "en": "Arms start button for Race #1.",
        "th": "เปิดไฟปุ่มสว่างพร้อมเริ่มการแข่งขันรอบแรก"
      },
      {
        "c": "while True:",
        "en": "Sprint race gate controller!",
        "th": "ลูปควบคุมสนามแข่งความเร็ว!"
      },
      {
        "c": "    if go_btn.value() == 0:",
        "en": "Start pressed → run Mario-Kart style 3-tone start tree!",
        "th": "กดปุ่มสตาร์ท → ส่งสัญญาณเสียงปล่อยตัว 3 จังหวะเหมือนเกมแข่งรถ!"
      },
      {
        "c": "        for lbl, f in ((\"READY...\", 660), (\"SET...\", 660)):",
        "en": "Two low 660 Hz staging tones.",
        "th": "เสียงเตรียมตัว 2 จังหวะแรก"
      },
      {
        "c": "            oled.fill(0); oled.text(lbl, 30, 12); oled.show()",
        "en": "Shows READY... SET...",
        "th": "แสดงข้อความเตรียมปล่อยตัว"
      },
      {
        "c": "            dome.low(); buz.freq(f); buz.duty_u16(20000); time.sleep_ms(180); buz.duty_u16(0); time.sleep_ms(420)",
        "en": "600 ms cadence per light.",
        "th": "จังหวะไฟและเสียงเตรียมตัว"
      },
      {
        "c": "        dome.high(); buz.freq(1320); buz.duty_u16(24000); t0 = time.ticks_ms()",
        "en": "HIGH 1320 Hz GO HORN! Starts millisecond clock t0!",
        "th": "เสียงแตรสูง 1320 Hz ปล่อยตัว! เริ่มจับเวลา t0 ทันที!"
      },
      {
        "c": "        oled.fill(0); oled.text(\"GO!! RACING...\", 10, 12); oled.show(); time.sleep_ms(180); buz.duty_u16(0)",
        "en": "Race is live!",
        "th": "กำลังพุ่งทะยานสู่เส้นชัย!"
      },
      {
        "c": "        while fin_ir.value() != {{1}}:",
        "en": "Tight sub-ms loop waiting for Finish IR beam break (0)!",
        "th": "วนเช็กความเร็วสูงพิเศษ รอจังหวะรถตัดลำแสงเส้นชัย (0)!",
        "cp": "cp1"
      },
      {
        "c": "            if go_btn.value() == 0: break",
        "en": "Allows pressing Start again to abort a DNF run.",
        "th": "กดปุ่มซ้ำได้หากต้องการยกเลิกรอบที่รถหลุดราง"
      },
      {
        "c": "        dt = time.ticks_diff(time.ticks_ms(), t0); pb = {{2}}(pb, dt)",
        "en": "Captures exact finish time in ms & updates Personal Best!",
        "th": "ล็อกเวลาเข้าเส้นชัยระดับมิลลิวินาที และอัปเดตสถิติเร็วสุด PB!",
        "cp": "cp2"
      },
      {
        "c": "        for f in (1047, 1319, 1568): buz.freq(f); buz.duty_u16(22000); time.sleep_ms(80)",
        "en": "Checkered-flag finish fanfare!",
        "th": "เพลงธงหมากรุกฉลองเข้าเส้นชัย!"
      },
      {
        "c": "        buz.duty_u16(0); oled.fill(0)",
        "en": "Prepares results screen.",
        "th": "เตรียมแสดงผลเวลา"
      },
      {
        "c": "        oled.text(\"TIME: {:.3f} s\".format(dt / {{3}}), 4, 2)",
        "en": "Displays exact 0.001 s race time!",
        "th": "แสดงเวลาเข้าเส้นชัยทศนิยม 3 ตำแหน่ง!",
        "cp": "cp3"
      },
      {
        "c": "        oled.text(\"BEST: {:.3f} s\".format(pb / 1000), 4, 18); oled.show(); time.sleep_ms(500)",
        "en": "Displays all-time fastest track record!",
        "th": "แสดงสถิติเวลาที่เร็วที่สุดของสนาม!"
      },
      {
        "c": "    time.sleep_ms(25)",
        "en": "Ready for next heat!",
        "th": "รอแข่งรอบถัดไป"
      }
    ],
    "states": {
      "aTop": "START TREE → GO!!",
      "aScreen": "READY.. SET.. GO!!",
      "aEn": "1320 Hz Horn Starts t0",
      "aTh": "สัญญาณไฟเสียงปล่อยตัว • เริ่มจับเวลา",
      "bTop": "FINISH IR BROKEN!",
      "bScreen": "TIME: 1.185s | BEST: 1.185s",
      "bEn": "0.001s Split + Fanfare!",
      "bTh": "ตัดเส้นชัย • บันทึกสถิติระดับ 0.001 วิ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Look at line 14 (`while fin_ir.value() != 0:`): there is ZERO `sleep_ms` inside that loop and ZERO slow OLED redraws—so RP2040 checks the finish beam tens of thousands of times per second!",
        "th": "จุดเด่นวิศวกรรมในบรรทัดที่ 14: ระหว่างที่รถกำลังวิ่ง เราไม่สั่งวาดจอและไม่ใส่ `sleep` ในลูปเช็กเส้นชัยเลย ทำให้ชิปตรวจลำแสงเส้นชัยได้หลายหมื่นครั้งต่อวินาที แม่นระดับนาฬิกาสนามแข่งจริง!"
      },
      {
        "color": "rose",
        "en": "2. Know your ramp length (`L` cm with Ruler `#22`)? Average speed is `v = (L / 100) / (dt / 1000)` m/s!",
        "th": "วัดความยาวรางเป็นเซนติเมตรด้วยไม้บรรทัด #22 แล้วนำมาหารด้วยเวลา จะคำนวณความเร็วรถของเล่นเป็น เมตร/วินาที หรือ กม./ชม. ได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Servo Mechanical Starting Gate (<span class=\"hl-en\">SG90</span>) — Hold a popsicle barrier across the ramp and drop it open automatically right on `\"GO!!\"`!",
        "th": "ติดแขนเซอร์โวกั้นหน้ารถไว้ พอสิ้นเสียง `\"GO!!\"` แขนกั้นเปิดปล่อยรถไหลลงรางพร้อมเริ่มจับเวลาอัตโนมัติ 100%!"
      },
      {
        "color": "green",
        "en": "2. F1 5-Red-Lights Tree (<span class=\"hl-en\">Box #12 Strip</span>) — Light 5 red LEDs `1..2..3..4..5` then `\"LIGHTS OUT AND AWAY WE GO!\"`!",
        "th": "พ่วงแถบไฟจำลองสัญญาณไฟแดง 5 ดวงแบบสนามแข่งรถ Formula 1!"
      },
      {
        "color": "amber",
        "en": "3. Speed Display (`km/h`) — Print `\"SPD: {:.1f} km/h\".format((0.60 / (dt/1000)) * 3.6)` for a 60-cm track!",
        "th": "ให้หน้าจอคำนวณความเร็วเฉลี่ยออกมาเป็น `กม./ชม.` โชว์คู่กับเวลาเข้าเส้นชัย!"
      }
    ]
  }
];

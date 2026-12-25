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
  }
];

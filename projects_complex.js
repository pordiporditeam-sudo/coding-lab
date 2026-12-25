window.PROJECTS_COMPLEX = [
  {
    "id": "C-01",
    "level": "Complex",
    "coverPill": "Sonar Radar Map",
    "titleEn": "Sonar Radar Sweep & Live OLED Map!",
    "titleTh": "ป้อมเรดาร์โซนาร์กวาดสแกนพร้อมแผนที่สดบนจอ OLED!",
    "theme": "radar-map",
    "oledPreview": "RADAR ||..||.|..",
    "callout": "SWEEP!",
    "introEn": "Mount <span class=\"hl-en\">HC-SR04 Sonar</span> atop your <span class=\"hl-en\">SG90 Servo</span> and steer with <span class=\"hl-en\">Joystick #14</span> to plot a live scrolling radar terrain map on OLED!",
    "introTh": "ติดตั้ง <span class=\"hl-th\">เซนเซอร์โซนาร์</span> บนหัวหมุน <span class=\"hl-th\">เซอร์โว SG90</span> บังคับสแกนซ้าย-ขวาด้วย <span class=\"hl-th\">จอยสติ๊ก #14</span> พร้อมวาดกราฟแผนที่ระยะวัตถุสดบนจอ OLED!",
    "buddyEn": "\"Real air-traffic and ship radars rotate a transceiver while plotting echo distance against sweep column—now you have one on your desk!\"",
    "buddyTh": "\"เรดาร์สนามบินและเรือเดินสมุทรหมุนหัวส่งคลื่นไปพร้อมกับวาดกราฟระยะสะท้อนลงบนจอ วันนี้เรามาย่อส่วนระบบเรดาร์จริงมาไว้บนโต๊ะกัน!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Proportional Turret Control</span> — Joystick X-axis steers 360° servo speed &amp; direction.",
        "th": "<span class=\"hl-th\">การบังคับป้อมเรดาร์ตามแกนจอย</span> โยกซ้าย-ขวาเพื่อกวาดหัวสแกนและปล่อยกลางเพื่อหยุดนิ่ง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Rolling Framebuffer Graph</span> — Stores 32 distance columns and draws live terrain bars.",
        "th": "<span class=\"hl-th\">กราฟแผนที่เลื่อนต่อเนื่อง</span> เก็บประวัติระยะวัตถุ 32 แท่งวาดลงบนจอ 128×32 พิกเซล"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Proximity Inversion</span> — Closer targets draw TALLER radar blips (`32 - cm // 2`)!",
        "th": "<span class=\"hl-th\">การกลับสเกลความสูงกราฟ</span> วัตถุที่อยู่ใกล้จะโชว์เป็นแท่งเรดาร์สูงเด่นเห็นชัดทันที!"
      }
    ],
    "parts": [
      "b01",
      "b13",
      "b02",
      "b14",
      "servo",
      "b11",
      "b16"
    ],
    "concept": {
      "inLabel": "Joystick + Sonar",
      "inSub": "บังคับทิศ + วัดซม.",
      "mcuLabel": "32-Bar Buffer",
      "mcuSub": "คำนวณกราฟเรดาร์",
      "outLabel": "SG90 + OLED",
      "outSub": "หมุนป้อม + วาดแผนที่",
      "formula": "bar_h = max(2, 30 - int(cm // 2))"
    },
    "conceptEn": "Tape HC-SR04 gently onto the SG90 plastic horn (leave slack in the 4 jumper wires so the turret turns freely left and right!).",
    "conceptTh": "ติดเซนเซอร์โซนาร์ไว้บนแขนพลาสติกเซอร์โว โดยเผื่อความยาวสายจัมเปอร์ทั้ง 4 เส้นให้หย่อนพอดี ป้อมเรดาร์จะได้หันซ้าย-ขวาได้อย่างอิสระ!",
    "gogglesEn": "When the joystick rests near center (`26000..39000`), send `1500000 ns` (`1.5 ms`) so the 360° servo holds rock-steady!",
    "gogglesTh": "เมื่อปล่อยก้านจอยไว้ตรงกลาง (`26000..39000`) โค้ดจะส่งพัลส์หยุดนิ่ง `1500000 ns` เพื่อให้หัวเรดาร์หยุดล็อกเป้าหมายนิ่งสนิท!",
    "sim": {
      "labelEn": "Sweep Radar Across Target (5 – 60 cm):",
      "labelTh": "ลองจำลองกวาดเรดาร์เจอวัตถุที่ระยะต่าง ๆ (5 – 60 ซม.):",
      "min": 5,
      "max": 60,
      "init": 18,
      "unit": "cm",
      "cut": 25,
      "op": "<",
      "btnA": "🎯 Close Target (12 cm → Tall Bar!)",
      "valA": 12,
      "btnB": "🌌 Open Space (52 cm → Low Baseline)",
      "valB": 52,
      "alertTxt": "TARGET LOCKED (< 25 cm)! Tall Radar Blip Plotted!",
      "safeTxt": "Sector Clear (>= 25 cm) • Low Horizon Bar"
    },
    "hookupModules": [
      {
        "name": "JOYSTICK #14",
        "pin": "VRx → GP26",
        "picoPin": "GP26",
        "color": "#0284c7"
      },
      {
        "name": "SONAR #13+#02",
        "pin": "GP2 / GP3",
        "picoPin": "GP2/GP3",
        "color": "#f59e0b"
      },
      {
        "name": "SG90 + OLED",
        "pin": "GP16 & GP0/1",
        "picoPin": "GP0/1/16",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Sonar VCC &amp; Servo Red | (–) → GND"
      },
      {
        "cls": "wire-line",
        "txt": "● JOYSTICK (#14) &amp; OLED (#11): Joy +5V → <span class=\"pin-hl\">3V3</span>, VRx → <span class=\"pin-hl\">GP26</span> | OLED SDA/SCL → <span class=\"pin-hl\">GP0/GP1</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● SONAR (#13 + #02) &amp; SERVO: Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ/2kΩ → <span class=\"pin-hl\">GP3</span> | Servo Orange → <span class=\"pin-hl\">GP16</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Servo Neutral",
        "qEn": "Which nanosecond pulse stops a 360° continuous servo when the joystick is centered?",
        "qTh": "ค่าความกว้างพัลส์กี่นาโนวินาทีที่เป็นจุดศูนย์กลางสั่งให้เซอร์โว 360° หยุดหมุนนิ่ง?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Exact! 1,500,000 ns (1.5 ms) is universal servo neutral stop!",
            "th": "ถูกต้องค่ะ! 1,500,000 ns (1.5 มิลลิวินาที) คือสัญญาณเบรกหยุดนิ่งของเซอร์โว 360°"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "1.5 ms (1500000 ns) holds active neutral center!",
            "th": "จุดกึ่งกลางมาตรฐานของเซอร์โวคือ 1500000 ns ค่ะ"
          },
          {
            "v": "9000000",
            "lbl": "9000000",
            "ok": false,
            "en": "9 ms is way outside the 1–2 ms servo protocol!",
            "th": "9 ล้าน ns เกินช่วงสัญญาณมาตรฐาน 1–2 ms ของเซอร์โวค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Rolling History",
        "qEn": "Keep the newest `32` bars in `bars` by slicing `bars[1:] + [h]`. What index drops the oldest item?",
        "qTh": "เลื่อนกราฟแผนที่โดยตัดแท่งเก่าสุดตัวแรกทิ้งด้วย `bars[...:] + [h]` ต้องใส่เลขใด?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Yes! bars[1:] drops index 0 and shifts all 31 bars left!",
            "th": "แม่นมากค่ะ! bars[1:] จะตัดข้อมูลเก่าสุดช่องที่ 0 ออก แล้วเติมค่าใหม่ต่อท้าย"
          },
          {
            "v": "32",
            "lbl": "32",
            "ok": false,
            "en": "bars[32:] empties the entire history list!",
            "th": "ถ้าตัดที่ 32 ข้อมูลเก่าจะหายหมดทั้งลิสต์เลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "99 removes everything!",
            "th": "99 จะทำให้กราฟว่างเปล่าค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Bottom-Up Bar",
        "qEn": "On a `32`-pixel tall OLED (`y=0` top), a bar of height `b` starts at `y = 32 - ...`:",
        "qTh": "จอ OLED สูง `32` พิกเซล (y=0 อยู่ขอบบน) แท่งกราฟสูง `b` ต้องเริ่มวาดจากพิกัด `y = 32 - ...`?",
        "opts": [
          {
            "v": "b",
            "lbl": "32 - b",
            "ok": true,
            "en": "Spot on! Starting at 32 - b anchors every bar cleanly on the bottom floor!",
            "th": "เก่งมากค่ะ! 32 - b ทำให้ฐานของแท่งเรดาร์ทุกแท่งตั้งอยู่ติดขอบล่างของจอสวยงาม"
          },
          {
            "v": "0",
            "lbl": "32 - 0",
            "ok": false,
            "en": "y = 32 draws off the bottom edge of the 0..31 screen!",
            "th": "y = 32 จะหลุดขอบล่างของจอออกไปเลยค่ะ"
          },
          {
            "v": "128",
            "lbl": "32 - 128",
            "ok": false,
            "en": "128 is screen width, not height!",
            "th": "128 คือความกว้างแนวนอนของจอค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, ADC, I2C, time_pulse_us",
        "en": "Imports Pin, PWM servo, ADC joystick, I2C OLED, and sonar timer.",
        "th": "ดึงคำสั่งครบชุดทั้ง Pin, PWM, ADC, จอ I2C และตัวจับเวลาโซนาร์"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED graphics driver and timing tools.",
        "th": "นำเข้าไลบรารีวาดกราฟจอ OLED และหน่วงเวลา"
      },
      {
        "c": "joy = ADC(26); srv = PWM(Pin(16)); srv.freq(50)",
        "en": "Joystick X on GP26 and 50 Hz turret servo on GP16.",
        "th": "อ่านจอยแกน X ที่ GP26 และคุมเซอร์โวป้อมเรดาร์ที่ GP16"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN)",
        "en": "Ultrasonic radar transceiver on GP2 and GP3.",
        "th": "โซนาร์ยิงและรับคลื่นสะท้อนที่ขา GP2 และ GP3"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED radar display.",
        "th": "เปิดหน้าจอเรดาร์ OLED ขนาด 128×32"
      },
      {
        "c": "bars = [2] * 32",
        "en": "Initializes 32 radar terrain columns (each 4 px wide = 128 px!).",
        "th": "สร้างลิสต์เก็บความสูงกราฟเรดาร์ 32 ช่อง (ช่องละ 4 พิกเซล เต็มความกว้าง 128 พอดี!)"
      },
      {
        "c": "while True:",
        "en": "Main radar sweep & plot loop!",
        "th": "ลูปหลักบังคับป้อมเรดาร์และวาดแผนที่สด!"
      },
      {
        "c": "    x = joy.read_u16()",
        "en": "Reads joystick steering angle (0..65535).",
        "th": "อ่านตำแหน่งการโยกจอยสติ๊กซ้าย-ขวา"
      },
      {
        "c": "    ns = 1320000 if x < 24000 else (1680000 if x > 41000 else {{1}})",
        "en": "Pans left, pans right, or holds neutral stop (1500000 ns)!",
        "th": "หันซ้าย หันขวา หรือเบรกหยุดนิ่งเมื่อปล่อยจอยตรงกลาง!",
        "cp": "cp1"
      },
      {
        "c": "    srv.duty_ns(ns)",
        "en": "Updates turret rotation smoothly.",
        "th": "ส่งสัญญาณพัลส์ไปขับเซอร์โว"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Fires 40 kHz sonar ping.",
        "th": "ยิงคลื่นโซนาร์วัดระยะเป้าหมาย"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 20000)",
        "en": "Measures echo return time.",
        "th": "จับเวลาคลื่นสะท้อนกลับ"
      },
      {
        "c": "    cm = 60 if t < 0 else min(60, int((t * 0.0343) / 2))",
        "en": "Converts to 0..60 cm radar range.",
        "th": "แปลงเป็นระยะทางช่วง 0..60 เซนติเมตร"
      },
      {
        "c": "    h = max(2, 24 - (cm * 22) // 60)",
        "en": "Inverts distance so close objects create tall blips!",
        "th": "แปลงระยะใกล้ให้เป็นแท่งกราฟสูงเด่นสูงสุด 24 พิกเซล"
      },
      {
        "c": "    bars = bars[{{2}}:] + [h]",
        "en": "Scrolls map left by 1 column and appends newest reading!",
        "th": "เลื่อนแผนที่ไปทางซ้าย 1 ช่องแล้วเติมแท่งล่าสุดต่อท้าย!",
        "cp": "cp2"
      },
      {
        "c": "    oled.fill(0); oled.text(\"RADAR:\" + str(cm) + \"cm\", 0, 0)",
        "en": "Draws live numerical range header on top row.",
        "th": "แสดงตัวเลขระยะห่างจริงที่ขอบบนสุดของจอ"
      },
      {
        "c": "    for i, b in enumerate(bars): oled.fill_rect(i * 4, 32 - {{3}}, 3, b, 1)",
        "en": "Draws all 32 vertical radar bars across the 128 px screen!",
        "th": "วาดแท่งเรดาร์ทั้ง 32 แท่งเรียงเต็มหน้าจอ!",
        "cp": "cp3"
      },
      {
        "c": "    oled.show(); time.sleep_ms(70)",
        "en": " Crisp ~14 FPS radar scan!",
        "th": "อัปเดตภาพเรดาร์ลื่นไหลต่อเนื่อง!"
      }
    ],
    "states": {
      "aTop": "OPEN SECTOR (60 cm)",
      "aScreen": "RADAR:60cm _ _ _ _",
      "aEn": "Low Horizon Baseline",
      "aTh": "พื้นที่โล่ง • กราฟเส้นฐานต่ำ",
      "bTop": "OBJECT DETECTED (12 cm)",
      "bScreen": "RADAR:12cm _||██||_",
      "bEn": "Tall Terrain Spike!",
      "bTh": "พบเป้าหมายใกล้ • แท่งกราฟพุ่งสูง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Prevent wire tangling! Sweep left &amp; right with the joystick—don't spin 10 full turns in one direction!",
        "th": "เวลาโยกจอยสแกน ให้กวาดซ้ายสลับขวาเหมือนป้อมเรดาร์ สายไฟโซนาร์จะได้ไม่พันรอบแกนมอเตอร์"
      },
      {
        "color": "rose",
        "en": "2. Turret creeps slowly when joystick is untouched? Nudge `1500000` to `1480000` or `1520000` to match your servo's exact deadband!",
        "th": "ถ้าปล่อยจอยแล้วป้อมยังขยับเอื่อย ๆ ให้ปรับเลข `1500000` ขึ้นหรือลงทีละ `20000` เพื่อจูนจุดหยุดนิ่งเฉพาะตัวของมอเตอร์"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Auto-Sweep Patrol Mode (<span class=\"hl-en\">Joystick SW</span>) — Click the stick down to toggle hands-free left-right radar sweeping!",
        "th": "กดปุ่มกลางจอยสติ๊กเพื่อสลับเข้าโหมดป้อมเรดาร์หันกวาดซ้าย-ขวาอัตโนมัติ!"
      },
      {
        "color": "green",
        "en": "2. Sonar Ping Sound (<span class=\"hl-en\">Box #05</span>) — Play a submarine `1400 Hz` sonar ping whenever `cm < 20`!",
        "th": "พ่วงลำโพง <span class=\"hl-th\">Box #05</span> ส่งเสียงปิ๊งเหมือนเรือดำน้ำทันทีที่เรดาร์จับเป้าในระยะ 20 ซม.!"
      },
      {
        "color": "amber",
        "en": "3. Threat Halo (<span class=\"hl-en\">Box #17</span>) — Light ONLY the LED direction matching where the turret is pointing!",
        "th": "พ่วงวงแหวนไฟ <span class=\"hl-th\">Box #17</span> ให้สว่างชี้ทิศตามมุมที่ป้อมเรดาร์กำลังหันไป!"
      }
    ]
  },
  {
    "id": "C-02",
    "level": "Complex",
    "coverPill": "2.4 GHz RF Scanner",
    "titleEn": "2.4 GHz Wi-Fi & Bluetooth Spectrum Scanner!",
    "titleTh": "เครื่องสแกนคลื่นวิทยุไร้สาย 2.4 GHz 126 ช่องความถี่!",
    "theme": "rf-scanner",
    "oledPreview": "2.40G ..||.|||.. 2.52G",
    "callout": "2.4 GHz!",
    "introEn": "Turn your single <span class=\"hl-en\">NRF24L01+ Radio Module (#15)</span> into a real 126-channel <span class=\"hl-en\">2.4 GHz Spectrum Analyzer</span> that sees invisible Wi-Fi &amp; Bluetooth waves on OLED!",
    "introTh": "เปลี่ยนโมดูลวิทยุ <span class=\"hl-th\">NRF24L01+ (#15)</span> เพียงตัวเดียว ให้กลายเป็น <span class=\"hl-th\">เครื่องวิเคราะห์สเปกตรัมคลื่น 2.4 GHz</span> มองเห็นคลื่น Wi-Fi และ Bluetooth ที่ล่องลอยในอากาศบนจอ OLED!",
    "buddyEn": "\"Even with just ONE radio module, sweeping registers `0..125` (`2400–2525 MHz`) and reading the hardware Received Power Detector (`RPD`) reveals live wireless traffic all around your room!\"",
    "buddyTh": "\"แม้ใช้โมดูลวิทยุแค่ 1 ชิ้น เราก็สั่งกวาดความถี่ 126 ช่อง (2400–2525 MHz) เพื่ออ่านตัวตรวจจับพลังงานคลื่น (RPD) ทำให้มองเห็นคลื่นไร้สายรอบห้องได้เหมือนตาวิเศษ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">High-Speed SPI Bus</span> — Talks directly to NRF24L01+ silicon registers at 4 MHz.",
        "th": "<span class=\"hl-th\">การสื่อสารความเร็วสูง SPI</span> คุยกับรีจิสเตอร์ในชิปวิทยุโดยตรงไม่ต้องพึ่งไลบรารีภายนอก"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">2.4 ISM Band Physics</span> — Scans `2400` to `2525 MHz` (1 MHz per OLED pixel column!).",
        "th": "<span class=\"hl-th\">ฟิสิกส์ย่านความถี่ 2.4 GHz</span> กวาดครบ 126 ช่องความถี่ (1 ช่อง = 1 พิกเซลแนวนอนบนจอ OLED!)"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">3.3V Power Discipline</span> — Protects delicate RF silicon by powering VCC strictly from `3V3`.",
        "th": "<span class=\"hl-th\">วินัยไฟเลี้ยง 3.3V</span> ปกป้องชิปความถี่สูงด้วยการต่อขา VCC เข้าช่อง `3V3` เท่านั้น"
      }
    ],
    "parts": [
      "b01",
      "b15",
      "b11",
      "b03"
    ],
    "concept": {
      "inLabel": "NRF24L01+ #15",
      "inSub": "กวาด 2400-2525MHz",
      "mcuLabel": "SPI Register 0x09",
      "mcuSub": "อ่านบิต RPD > -64dBm",
      "outLabel": "128×32 OLED",
      "outSub": "กราฟสเปกตรัม 126 ช่อง",
      "formula": "Freq (MHz) = 2400 + channel (0..125)"
    },
    "conceptEn": "Watch channels `1–80` spike when you stream a video or turn on Bluetooth headphones near the zigzag PCB antenna!",
    "conceptTh": "ลองเปิดคลิปวิดีโอบนมือถือหรือเปิดหูฟังบลูทูธใกล้ ๆ เสาอากาศลายซิกแซกของโมดูล จะเห็นกราฟความถี่ช่วงช่อง `1–80` พุ่งขึ้นมาสด ๆ เลย!",
    "gogglesEn": "CRITICAL RULE: Wire NRF24L01+ <span class=\"hl-en\">VCC to Pico `3V3` ONLY</span> (NEVER `VBUS` 5V)! Use Female-to-Male jumpers since NRF24L01+ has a 2×4 pin header.",
    "gogglesTh": "กฎเหล็กสำคัญที่สุด: ขา <span class=\"hl-th\">VCC ของ NRF24L01+ ต้องต่อเข้าไฟ `3V3` เท่านั้น</span> (ห้ามเสียบ 5V เด็ดขาด!) และใช้สายจัมเปอร์เมีย-ผู้เสียบจากขา 2×4 ของโมดูลเข้าบอร์ด",
    "sim": {
      "labelEn": "Tune Virtual RF Scanner Across 2400 – 2525 MHz:",
      "labelTh": "ลองเลื่อนสแกนย่านความถี่ 2400 – 2525 MHz ดูช่องสัญญาณ Wi-Fi:",
      "min": 2400,
      "max": 2525,
      "init": 2437,
      "unit": "MHz",
      "cut": 2484,
      "op": "<=",
      "btnA": "📶 Wi-Fi Ch.6 Peak (2437 MHz)",
      "valA": 2437,
      "btnB": "🛰️ Upper Band (2510 MHz)",
      "valB": 2510,
      "alertTxt": "ACTIVE WI-FI / BLE BAND (2400–2484 MHz)! RPD Hits Detected!",
      "safeTxt": "Quiet Upper ISM Band (> 2484 MHz) • Low RF Noise"
    },
    "hookupModules": [
      {
        "name": "NRF24 #15 (3V3!)",
        "pin": "SPI0 GP4..7,14",
        "picoPin": "GP4..7/14",
        "color": "#f59e0b"
      },
      {
        "name": "HOLD BTN #03",
        "pin": "BTN → GP13",
        "picoPin": "GP13",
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
        "cls": "wire-red",
        "txt": "● NRF24L01+ POWER (#15): VCC → <span class=\"pin-hl\">3V3 ONLY!</span> | GND → Blue GND Rail (NEVER 5V!)"
      },
      {
        "cls": "wire-amber",
        "txt": "● NRF24L01+ SPI (#15): CE → <span class=\"pin-hl\">GP14</span> | CSN → <span class=\"pin-hl\">GP5</span> | SCK → <span class=\"pin-hl\">GP6</span> | MOSI → <span class=\"pin-hl\">GP7</span> | MISO → <span class=\"pin-hl\">GP4</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11) &amp; FREEZE BTN (#03): OLED → <span class=\"pin-hl\">GP0/GP1</span> | Button → <span class=\"pin-hl\">GP13</span> &amp; GND"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 126 RF Channels",
        "qEn": "NRF24L01+ covers `2400..2525 MHz` in 1 MHz steps (`0..125`). Loop `for ch in range(...)`:",
        "qTh": "ชิป NRF24L01+ สแกนความถี่ตั้งแต่ช่อง `0` ถึง `125` รวม 126 ช่อง ต้องใช้ `range(...)` เท่าใด?",
        "opts": [
          {
            "v": "126",
            "lbl": "126",
            "ok": true,
            "en": "Exact! range(126) sweeps channels 0 through 125 (126 MHz of spectrum)!",
            "th": "ถูกต้องค่ะ! range(126) จะไล่สแกนครบตั้งแต่ช่อง 0 ถึง 125 พอดีกับความกว้างจอ 128 พิกเซล"
          },
          {
            "v": "2",
            "lbl": "2",
            "ok": false,
            "en": "range(2) would only check 2400 and 2401 MHz!",
            "th": "range(2) จะสแกนแค่ 2 ช่องแรกเท่านั้นค่ะ"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "RF_CH register only supports channels 0..125!",
            "th": "รีจิสเตอร์ความถี่ของชิปรองรับสูงสุดแค่ช่อง 125 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • RPD Register",
        "qEn": "Register `0x09` is the Received Power Detector (`RPD`). Mask bit 0 with `& 1`:",
        "qTh": "รีจิสเตอร์ `0x09` เก็บค่าตรวจจับพลังงานคลื่นไว้ที่บิตสุดท้าย (`& ...`) ต้องใช้เลขใด?",
        "opts": [
          {
            "v": "1",
            "lbl": "& 1",
            "ok": true,
            "en": "Yes! Bit 0 equals 1 whenever RF energy > -64 dBm is present on that channel!",
            "th": "แม่นมากค่ะ! บิตที่ 0 จะเป็น 1 ทันทีที่มีคลื่นวิทยุแรงกว่า -64 dBm ในช่องความถี่นั้น"
          },
          {
            "v": "0",
            "lbl": "& 0",
            "ok": false,
            "en": "Anything & 0 is always 0!",
            "th": "& 0 จะได้ผลลัพธ์เป็น 0 เสมอ กราฟจะไม่ขึ้นเลยค่ะ"
          },
          {
            "v": "256",
            "lbl": "& 256",
            "ok": false,
            "en": "A single SPI byte only holds bits up to 128 (0..255)!",
            "th": "ข้อมูล 1 ไบต์มีค่าไม่ถึง 256 ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Decay Persistence",
        "qEn": "Fade old peaks smoothly each frame using integer decay `lvl[ch] = lvl[ch] * 3 // ...`:",
        "qTh": "ทำให้ยอดกราฟค่อย ๆ ลดระดับลงอย่างนุ่มนวลเหมือนเครื่องมือวัดจริง (`* 3 // ...`) ด้วยเลขใด?",
        "opts": [
          {
            "v": "4",
            "lbl": "// 4",
            "ok": true,
            "en": "Classic DSP persistence! Keeping 3/4 (75%) lets fast Wi-Fi bursts stay visible to human eyes!",
            "th": "เทคนิคเครื่องมือวัดมืออาชีพเลยค่ะ! คงค่าไว้ 3 ใน 4 ส่วน ทำให้เรามองเห็นพัลส์ Wi-Fi สั้น ๆ ได้ชัดเจน"
          },
          {
            "v": "1",
            "lbl": "// 1",
            "ok": false,
            "en": "* 3 // 1 triples the height until every bar pegs at max forever!",
            "th": "คูณ 3 หาร 1 กราฟจะพุ่งค้างเต็มจอไม่ยอมลงเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "// 0",
            "ok": false,
            "en": "Dividing by zero raises ZeroDivisionError!",
            "th": "หารด้วย 0 จะเกิด Error ทันทีค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, SPI, I2C",
        "en": "Imports Pin, high-speed SPI bus, and I2C OLED bus.",
        "th": "ดึงคำสั่งขา Pin, บัสความเร็วสูง SPI และบัสจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED display driver and microsecond delays.",
        "th": "นำเข้าชุดคำสั่งจอ OLED และตัวหน่วงเวลา"
      },
      {
        "c": "spi = SPI(0, baudrate=4000000, sck=Pin(6), mosi=Pin(7), miso=Pin(4))",
        "en": "Opens 4 MHz hardware SPI0 talking to NRF24L01+!",
        "th": "เปิดช่องสื่อสาร SPI0 ความเร็ว 4 MHz เชื่อมกับชิปวิทยุ"
      },
      {
        "c": "csn = Pin(5, Pin.OUT, value=1); ce = Pin(14, Pin.OUT, value=0)",
        "en": "Chip-Select (GP5) and Radio-Enable (GP14) control lines.",
        "th": "ตั้งขาเลือกชิป CSN (GP5) และขาเปิดวงจรรับคลื่นวิทยุ CE (GP14)"
      },
      {
        "c": "hold = Pin(13, Pin.IN, Pin.PULL_UP)",
        "en": "Freeze-frame button on GP13 to inspect peaks!",
        "th": "ปุ่มกดหยุดภาพกราฟที่ขา GP13 เพื่อวิเคราะห์ยอดคลื่น"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED spectrum analyzer display.",
        "th": "จอแสดงผลกราฟสเปกตรัมความถี่ 128×32"
      },
      {
        "c": "def wreg(r, v): csn(0); spi.write(bytes([0x20 | r, v])); csn(1)",
        "en": "Writes value 'v' into NRF24L01+ configuration register 'r'.",
        "th": "ฟังก์ชันเขียนค่าตั้งค่าลงรีจิสเตอร์ภายในชิป NRF24L01+"
      },
      {
        "c": "def rreg(r): csn(0); spi.write(bytes([r])); b = spi.read(1)[0]; csn(1); return b",
        "en": "Reads 1 status byte back from NRF24L01+ register 'r'.",
        "th": "ฟังก์ชันอ่านค่าสถานะ 1 ไบต์กลับมาจากรีจิสเตอร์ของชิป"
      },
      {
        "c": "wreg(0x00, 0x03); wreg(0x01, 0x00); time.sleep_ms(5)",
        "en": "Powers up radio in pure RX mode with auto-ack off (raw carrier listening!).",
        "th": "ปลุกชิปขึ้นทำงานในโหมดรับคลื่นล้วน (Pure RX) เพื่อดักฟังพลังงานคลื่นทุกชนิด"
      },
      {
        "c": "lvl = [0] * 126",
        "en": "Stores signal activity height for all 126 MHz channels.",
        "th": "สร้างลิสต์เก็บความแรงคลื่นทั้ง 126 ช่องความถี่"
      },
      {
        "c": "while True:",
        "en": "Continuous 2.4 GHz band sweep!",
        "th": "วนกวาดสแกนสเปกตรัม 2.4 GHz ต่อเนื่อง!"
      },
      {
        "c": "    if hold.value() == 1:",
        "en": "Sweeps live unless you hold the Freeze button!",
        "th": "สแกนคลื่นสดต่อเนื่อง ยกเว้นตอนกดปุ่มค้างเพื่อหยุดดูภาพ"
      },
      {
        "c": "        for ch in range({{1}}):",
        "en": "Steps from 2400 MHz (ch 0) to 2525 MHz (ch 125)!",
        "th": "ไล่เปลี่ยนความถี่ทีละ 1 MHz ครบทั้ง 126 ช่อง!",
        "cp": "cp1"
      },
      {
        "c": "            wreg(0x05, ch); ce(1); time.sleep_us(170); ce(0)",
        "en": "Tunes synthesizer to 'ch' and listens for 170 microseconds.",
        "th": "จูนวงจรรับคลื่นไปที่ช่อง ch แล้วเปิดฟังคลื่นในอากาศ 170 ไมโครวินาที"
      },
      {
        "c": "            hit = rreg(0x09) & {{2}}",
        "en": "Checks RPD bit 0 (1 = strong 2.4 GHz packet caught!).",
        "th": "อ่านบิต RPD จากรีจิสเตอร์ 0x09 ว่ามีคลื่นแรงตัดผ่านหรือไม่!",
        "cp": "cp2"
      },
      {
        "c": "            lvl[ch] = min(22, (lvl[ch] * 3 // {{3}}) + hit * 10)",
        "en": "Boosts bar on hit and decays smoothly over frames.",
        "th": "ดันยอดกราฟพุ่งขึ้นเมื่อเจอคลื่น และค่อย ๆ ลดระดับลงอย่างนุ่มนวล",
        "cp": "cp3"
      },
      {
        "c": "    oled.fill(0); oled.text(\"2.40G   RF   2.52G\", 0, 0)",
        "en": "Draws frequency scale header across top of screen.",
        "th": "เขียนสเกลบอกความถี่ 2.40 GHz ถึง 2.52 GHz ด้านบนจอ"
      },
      {
        "c": "    for x in range(126): oled.vline(x + 1, 31 - lvl[x], lvl[x] + 1, 1)",
        "en": "Plots all 126 spectrum analyzer columns!",
        "th": "วาดเส้นกราฟสเปกตรัมเรียงครบทั้ง 126 ความถี่!"
      },
      {
        "c": "    oled.show()",
        "en": "Renders live wireless activity!",
        "th": "แสดงผลคลื่นไร้สายในอากาศออกสู่สายตา!"
      }
    ],
    "states": {
      "aTop": "QUIET AIRWAVES",
      "aScreen": "2.40G ____________ 2.52G",
      "aEn": "Flat 1 px Baseline",
      "aTh": "คลื่นสงบ • เส้นฐานราบเรียบ",
      "bTop": "WI-FI / BT STREAMING",
      "bScreen": "2.40G ..||█||..|.. 2.52G",
      "bEn": "Live 2.4 GHz Spikes!",
      "bTh": "จับคลื่น Wi-Fi / บลูทูธได้สด ๆ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. All bars maxed out or dead flat? Double-check the 2×4 pinout map on your <span class=\"hl-en\">Box #15</span> fold-sheet (`MISO=GP4, CSN=GP5, SCK=GP6, MOSI=GP7, CE=GP14`).",
        "th": "กราฟนิ่งสนิทหรือค้างเต็มจอ? เปิดเทียบผังขา 2×4 ในแผ่นพับคู่มือ <span class=\"hl-th\">Box #15</span> ให้ตรงครบทั้ง 7 เส้นนะคะ"
      },
      {
        "color": "rose",
        "en": "2. Double-check <span class=\"hl-en\">VCC is on 3V3</span> before plugging in USB-C!",
        "th": "ตรวจซ้ำก่อนเสียบสาย USB ทุกครั้งว่าขา VCC ของโมดูลวิทยุเสียบอยู่ที่ช่อง <span class=\"hl-th\">3V3</span> เท่านั้น"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Peak Channel Finder — Print which Wi-Fi channel (`2400 + best_ch MHz`) is busiest in your house!",
        "th": "ให้โค้ดหาค่าสูงสุดแล้วโชว์ตัวเลขว่าความถี่กี่ MHz มีการใช้งานหนาแน่นที่สุดในบ้าน!"
      },
      {
        "color": "green",
        "en": "2. RF Geiger Counter (<span class=\"hl-en\">Box #05</span>) — Click the piezo buzzer every time `hit == 1` like a radio detective!",
        "th": "พ่วงบัซเซอร์ <span class=\"hl-th\">Box #05</span> ให้ส่งเสียงคลิกเหมือนเครื่องตรวจคลื่นนักสืบทุกครั้งที่ดักจับสัญญาณได้!"
      },
      {
        "color": "amber",
        "en": "3. Microwave &amp; Router Hunt — Walk around with 4×AA battery power (#16) to map Wi-Fi strength in different rooms!",
        "th": "ต่อรางถ่านพกพา <span class=\"hl-th\">Box #16</span> เดินสำรวจเทียบความแรงสัญญาณ Wi-Fi ในแต่ละห้องของบ้าน!"
      }
    ]
  },
  {
    "id": "C-03",
    "level": "Complex",
    "coverPill": "MP3 Jukebox & Pads",
    "titleEn": "Talking MP3 Jukebox & 16-Key Soundboard!",
    "titleTh": "ตู้เพลงดิจิทัล MP3 และซาวด์บอร์ด 16 ปุ่มออกลำโพงจริง!",
    "theme": "mp3-jukebox",
    "oledPreview": "TRACK #03 VOL:22",
    "callout": "STEREO!",
    "introEn": "Command your <span class=\"hl-en\">DFPlayer Mini MP3 &amp; 8Ω 2W Magnetic Speaker (#21)</span> over UART using the <span class=\"hl-en\">4×4 Matrix Keypad (#19)</span> and <span class=\"hl-en\">Slide Fader (#20)</span>!",
    "introTh": "สั่งงานโมดูลเครื่องเล่น <span class=\"hl-th\">MP3 และลำโพงแม่เหล็ก 8Ω 2W (#21)</span> ผ่านพอร์ตซีเรียล UART กดเลือกเสียงเอฟเฟกต์และเพลงได้ถึง 16 ปุ่มจาก <span class=\"hl-th\">คีย์แพด 4×4 (#19)</span> พร้อมเฟดเดอร์เลื่อนปรับความดัง!",
    "buddyEn": "\"Pico sends 10-byte serial command packets (`0x7E ... 0xEF`) at 9600 baud to tell the DFPlayer chip which MP3 file (`0001.mp3`–`0016.mp3`) on a microSD card to play!\"",
    "buddyTh": "\"ชิปสมองกลจะส่งแพ็กเก็ตคำสั่ง 10 ไบต์ (`0x7E ... 0xEF`) ความเร็ว 9600 บอด ไปสั่งชิปถอดรหัสเสียง MP3 ให้เล่นไฟล์ `0001.mp3`–`0016.mp3` ออกลำโพงแม่เหล็กเสียงใสกังวาน!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">UART Serial Protocol</span> — Asynchronous `9600 bps` binary framing (`0x7E` start, `0xEF` end).",
        "th": "<span class=\"hl-th\">โปรโตคอลสื่อสารซีเรียล UART</span> ส่งชุดคำสั่งไบนารีความเร็ว 9600 บิตต่อวินาที"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Full 4×4 Matrix Multiplexing</span> — Scans 16 soundboard pads using 8 GPIO pins.",
        "th": "<span class=\"hl-th\">การสแกนเมทริกซ์ 16 ปุ่มเต็มระบบ</span> เลือกเล่นเพลงหรือเสียงพากย์ได้ 16 แทร็กทันที"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Hardware Audio Amp</span> — Drives the 8Ω 2W magnetic speaker cone directly from `SPK_1 / SPK_2`!",
        "th": "<span class=\"hl-th\">ภาคขยายเสียงในตัว</span> ขับกรวยลำโพงแม่เหล็ก 8Ω 2W จากขา `SPK_1 / SPK_2` เสียงดังฟังชัด!"
      }
    ],
    "parts": [
      "b01",
      "b21",
      "b19",
      "b20",
      "b11",
      "b12"
    ],
    "concept": {
      "inLabel": "4×4 Pad + Fader",
      "inSub": "เลือกแทร็ก + วอลลุ่ม",
      "mcuLabel": "UART1 (9600)",
      "mcuSub": "แพ็กเก็ต 0x7E..0xEF",
      "outLabel": "MP3 + 8Ω Speaker",
      "outSub": "เล่นเพลงออกลำโพง!",
      "formula": "Packet = [0x7E, 0xFF, 0x06, cmd, 0, hi, lo, 0xEF]"
    },
    "conceptEn": "Put any MP3 songs or recorded voice clips named `0001.mp3` through `0016.mp3` inside an `/mp3` folder (or root) on a FAT32 microSD card slotted into Box #21!",
    "conceptTh": "ใส่ไฟล์เสียงพูด เสียงเอฟเฟกต์การ์ตูน หรือเพลงโปรดตั้งชื่อ `0001.mp3` ถึง `0016.mp3` ลงในการ์ด microSD (FAT32) เสียบเข้าโมดูล Box #21 ได้เลย!",
    "gogglesEn": "Put a <span class=\"hl-en\">1kΩ resistor</span> in series between Pico `GP8 (TX)` and DFPlayer `RX` to eliminate digital hum in the speaker!",
    "gogglesTh": "เคล็ดลับเสียงใสไร้เสียงจี่: ต่อตัวต้านทาน <span class=\"hl-th\">1kΩ คั่นกลาง</span> ระหว่างขา `GP8 (TX)` ของบอร์ดไปเข้าขา `RX` ของโมดูล MP3!",
    "sim": {
      "labelEn": "Slide Master Volume Fader (0 – 30):",
      "labelTh": "ลองเลื่อนเฟดเดอร์ความดังลำโพง MP3 (ระดับ 0 – 30):",
      "min": 0,
      "max": 30,
      "init": 22,
      "unit": "Vol",
      "cut": 15,
      "op": ">=",
      "btnA": "🔊 Party Volume (Vol 26)",
      "valA": 26,
      "btnB": "🔉 Chill Background (Vol 10)",
      "valB": 10,
      "alertTxt": "STAGE VOLUME (>= 15)! 8Ω Speaker Pumping + EQ Strip!",
      "safeTxt": "Soft Lounge Volume (< 15) • Gentle EQ Glow"
    },
    "hookupModules": [
      {
        "name": "MP3 + SPK #21",
        "pin": "RX ← GP8 (1kΩ)",
        "picoPin": "GP8",
        "color": "#0284c7"
      },
      {
        "name": "4x4 PAD #19",
        "pin": "R:10-13 C:18-21",
        "picoPin": "GP10..21",
        "color": "#f59e0b"
      },
      {
        "name": "FADER + OLED",
        "pin": "GP26 & GP0/1",
        "picoPin": "GP0/1/26",
        "color": "#9333ea"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● DFPLAYER MP3 (#21): VCC → <span class=\"pin-hl\">VBUS (5V)</span> | GND → GND | RX ← 1kΩ ← <span class=\"pin-hl\">GP8 (UART1 TX)</span> | SPK_1 &amp; SPK_2 → 8Ω Speaker"
      },
      {
        "cls": "wire-amber",
        "txt": "● 4×4 KEYPAD (#19): Rows 1..4 → <span class=\"pin-hl\">GP10..GP13</span> | Cols 1..4 → <span class=\"pin-hl\">GP18..GP21</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● FADER (#20), OLED (#11) &amp; STRIP (#12): Fader → <span class=\"pin-hl\">GP26</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span> | Strip → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • DFPlayer Baud",
        "qEn": "Standard DFPlayer Mini UART listens at what serial <span class=\"hl-en\">baudrate</span>?",
        "qTh": "ชิป DFPlayer Mini สื่อสารผ่านพอร์ต UART ด้วยความเร็วมาตรฐานกี่บอด (baudrate)?",
        "opts": [
          {
            "v": "9600",
            "lbl": "9600",
            "ok": true,
            "en": "Exact datasheet spec! DFPlayer Mini always communicates at 9600 bps.",
            "th": "ตรงตามสเปกเป๊ะค่ะ! DFPlayer Mini ใช้ความเร็วมาตรฐาน 9600 bps เสมอ"
          },
          {
            "v": "50",
            "lbl": "50",
            "ok": false,
            "en": "50 Hz is servo PWM frequency, not UART baudrate!",
            "th": "50 คือความถี่เซอร์โวค่ะ ไม่ใช่ความเร็วพอร์ตซีเรียล"
          },
          {
            "v": "9999999",
            "lbl": "9999999",
            "ok": false,
            "en": "Way too fast for the MP3 decoder UART!",
            "th": "เร็วเกินกว่าชิป MP3 จะอ่านทันค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Volume Scale",
        "qEn": "DFPlayer volume ranges `0..30`. Scale `read_u16()` using `(fader.read_u16() * ...) // 65536`:",
        "qTh": "ระดับความดังของโมดูล MP3 มีช่วง `0..30` ต้องคูณค่าเฟดเดอร์ด้วยเลขใดก่อนหาร 65536?",
        "opts": [
          {
            "v": "31",
            "lbl": "31",
            "ok": true,
            "en": "Smart integer math! 65535 * 31 // 65536 reaches full volume 30 cleanly!",
            "th": "คำนวณเฉียบคมค่ะ! คูณ 31 แล้วหารตัดเศษ 65536 จะได้ค่าตั้งแต่ 0 ถึง 30 ครบทุกระดับ"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "* 1 // 65536 is always 0 (muted)!",
            "th": "คูณ 1 หาร 65536 จะได้ 0 เสียงเงียบตลอดค่ะ"
          },
          {
            "v": "1000",
            "lbl": "1000",
            "ok": false,
            "en": "DFPlayer ignores volume numbers above 30!",
            "th": "ชิป MP3 รับค่าความดังสูงสุดแค่ 30 เท่านั้นค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Play Track Cmd",
        "qEn": "In DFPlayer protocol, command `0x06` sets Volume and command `0x03` plays Track `1..16`! Pass `0x03`:",
        "qTh": "รหัสคำสั่ง `0x06` ใช้ปรับเสียง ส่วนรหัสคำสั่งเล่นแทร็กเพลงที่เลือกคือรหัสฐานสิบหกใด?",
        "opts": [
          {
            "v": "0x03",
            "lbl": "0x03",
            "ok": true,
            "en": "Spot on! Command 0x03 plays track index 1..16 immediately!",
            "th": "ถูกต้องค่ะ! คำสั่ง 0x03 คือคำสั่งสั่งเล่นแทร็กตามหมายเลขปุ่ม 1..16 ทันที"
          },
          {
            "v": "0x00",
            "lbl": "0x00",
            "ok": false,
            "en": "0x00 is a no-op null command!",
            "th": "0x00 ไม่มีคำสั่งทำงานค่ะ"
          },
          {
            "v": "0xFF",
            "lbl": "0xFF",
            "ok": false,
            "en": "0xFF is the version byte, not Play Track!",
            "th": "0xFF เป็นไบต์เวอร์ชัน ไม่ใช่คำสั่งเล่นเพลงค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, UART, ADC, I2C",
        "en": "Imports Pin, UART serial, ADC fader, and I2C screen.",
        "th": "ดึงคำสั่งขา Pin, พอร์ตซีเรียล UART, ADC และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, RGB stage strip, and timing tools.",
        "th": "นำเข้าชุดคำสั่งจอ แถบไฟเวที และเวลา"
      },
      {
        "c": "uart = UART(1, baudrate={{1}}, tx=Pin(8), rx=Pin(9))",
        "en": "Opens 9600-baud UART1 on GP8 to command DFPlayer Mini!",
        "th": "เปิดพอร์ตสื่อสาร UART1 ความเร็ว 9600 บอดที่ขา GP8",
        "cp": "cp1"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "4 keypad row drivers (GP10–GP13).",
        "th": "ตั้งขาแถวแนวนอนของคีย์แพด 4 แถว"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "4 keypad column readers (GP18–GP21).",
        "th": "ตั้งขาคอลัมน์แนวตั้งของคีย์แพด 4 คอลัมน์"
      },
      {
        "c": "fader = ADC(26); strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "Volume fader on GP26 and 8-LED stage visualizer on GP28.",
        "th": "สไลเดอร์ความดังที่ GP26 และไฟจังหวะ 8 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Jukebox OLED display.",
        "th": "หน้าจอแสดงชื่อแทร็กและระดับเสียง"
      },
      {
        "c": "def df_cmd(cmd, par): uart.write(bytes([0x7E,0xFF,0x06,cmd,0,par>>8,par&0xFF,0xEF]))",
        "en": "Sends standard 8-byte DFPlayer packet (no checksum required!).",
        "th": "ฟังก์ชันแพ็กคำสั่งมาตรฐานส่งให้ชิปเล่น MP3"
      },
      {
        "c": "last_v = -1; trk = 1; time.sleep_ms(500)",
        "en": "Waits 500 ms for DFPlayer SD card boot.",
        "th": "รอ 0.5 วินาทีให้โมดูล MP3 อ่านการ์ดหน่วยความจำพร้อมใช้งาน"
      },
      {
        "c": "while True:",
        "en": "Main jukebox scan loop!",
        "th": "ลูปหลักสแกนปุ่มกดและเฟดเดอร์เสียง!"
      },
      {
        "c": "    v = (fader.read_u16() * {{2}}) // 65536",
        "en": "Scales slide fader smoothly into volume 0..30.",
        "th": "แปลงตำแหน่งสไลเดอร์เป็นระดับเสียง 0 ถึง 30",
        "cp": "cp2"
      },
      {
        "c": "    if abs(v - last_v) >= 1: df_cmd(0x06, v); last_v = v",
        "en": "Updates hardware amplifier volume whenever fader moves!",
        "th": "ส่งคำสั่งปรับความดังทันทีที่เลื่อนเฟดเดอร์"
      },
      {
        "c": "    for r in range(4):",
        "en": "Scans all 4×4 = 16 soundboard pads.",
        "th": "ไล่สแกนแป้นกดทั้ง 16 ปุ่ม"
      },
      {
        "c": "        rows[r].low()",
        "en": "Pulls current row LOW.",
        "th": "ดึงไฟแถวที่ตรวจลง LOW"
      },
      {
        "c": "        for c in range(4):",
        "en": "Checks each column in that row.",
        "th": "เช็กปุ่มทั้ง 4 คอลัมน์"
      },
      {
        "c": "            if cols[c].value() == 0:",
        "en": "Pad pressed! Computes track number 1..16!",
        "th": "พบการกดปุ่ม! คำนวณเป็นหมายเลขแทร็ก 1 ถึง 16"
      },
      {
        "c": "                trk = r * 4 + c + 1; df_cmd({{3}}, trk); time.sleep_ms(220)",
        "en": "Fires Play Track (0x03) command for MP3 #1..#16!",
        "th": "สั่งชิป MP3 เล่นไฟล์เสียงหมายเลขนั้นออกลำโพงทันที!",
        "cp": "cp3"
      },
      {
        "c": "        rows[r].high()",
        "en": "Restores row HIGH.",
        "th": "คืนไฟแถวกลับเป็น HIGH"
      },
      {
        "c": "    lit = (v * 8) // 31; strip.fill((0,0,0))",
        "en": "Maps volume onto 8 RGB VU-meter pixels.",
        "th": "คำนวณกราฟไฟตามระดับความดัง"
      },
      {
        "c": "    for i in range(lit): strip[i] = (15 + i*8, 70 - i*7, 50)",
        "en": "Colors the glowing jukebox bar.",
        "th": "ระบายสีแถบไฟตู้เพลง"
      },
      {
        "c": "    strip.write(); oled.fill(0); oled.text(\"JUKEBOX TRK #\" + str(trk), 0, 2)",
        "en": "Updates strip and top OLED line.",
        "th": "อัปเดตแถบไฟและชื่อแทร็กบนหน้าจอ"
      },
      {
        "c": "    oled.text(\"VOL: \" + str(v) + \" / 30\", 0, 18); oled.show(); time.sleep_ms(40)",
        "en": "Shows live volume level!",
        "th": "แสดงระดับความดังสดบนจอ!"
      }
    ],
    "states": {
      "aTop": "STANDBY / LOW VOL",
      "aScreen": "JUKEBOX TRK #1 VOL:8",
      "aEn": "Ready for 16 Pads",
      "aTh": "พร้อมกดเลือกเสียง 16 ปุ่ม",
      "bTop": "PAD #7 PRESSED!",
      "bScreen": "PLAYING 0007.mp3 VOL:25",
      "bEn": "Real MP3 Out 8Ω Speaker!",
      "bTh": "เสียงเพลง/เอฟเฟกต์ดังออกลำโพงจริง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Red LED on DFPlayer doesn't light when track plays? Format microSD as <span class=\"hl-en\">FAT32</span> and name files `0001.mp3`, `0002.mp3`...",
        "th": "ไฟบนโมดูล MP3 ไม่ติดตอนกดเล่น? เช็กว่าฟอร์แมตการ์ด microSD เป็น <span class=\"hl-th\">FAT32</span> และตั้งชื่อไฟล์เป็น `0001.mp3`, `0002.mp3` เรียงลำดับนะคะ"
      },
      {
        "color": "rose",
        "en": "2. Speaker resets Pico at max volume `30`? Power DFPlayer `VCC` from your <span class=\"hl-en\">4×AA + 1N4002 Rail (#16)</span> for extra bass current!",
        "th": "ถ้าเปิดดังสุดแล้วไฟตก ให้จ่ายไฟเลี้ยงโมดูล MP3 จากรางถ่าน <span class=\"hl-th\">4×AA + ไดโอด (#16)</span> เสียงเบสจะแน่นไม่มีตกเลยค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Talking Monster Upgrade — Connect this DFPlayer trigger into <span class=\"hl-en\">I-01 Chompy</span> so Chompy shouts real recorded words!",
        "th": "นำชุดลำโพง MP3 นี้ไปพ่วงกับโปรเจกต์ <span class=\"hl-th\">เจ้าชอมปี้ (I-01)</span> ให้ตะโกนเป็นเสียงพูดจริงตอนมีคนแอบหยิบขนม!"
      },
      {
        "color": "green",
        "en": "2. Quiz Show Buzzer Soundboard — Load applause, drumroll, and buzzer SFX onto keys 1–4 for family game night!",
        "th": "ใส่เสียงปรบมือ เสียงรัวกลอง และเสียงตลก ๆ ไว้จัดรายการเกมโชว์ในครอบครัว!"
      },
      {
        "color": "amber",
        "en": "3. Motion Greeting Doorbell (<span class=\"hl-en\">Box #07 PIR</span>) — Auto-play a welcome voice message whenever someone enters your room!",
        "th": "พ่วงเซนเซอร์ <span class=\"hl-th\">PIR Box #07</span> ให้กล่าวต้อนรับอัตโนมัติเมื่อมีคนเดินเข้าห้อง!"
      }
    ]
  },
  {
    "id": "C-04",
    "level": "Complex",
    "coverPill": "Joystick 2-Wheel Rover",
    "titleEn": "Dual-Servo Differential Desktop Rover!",
    "titleTh": "หุ่นยนต์รถสำรวจขับเคลื่อน 2 ล้อบังคับด้วยจอยสติ๊ก!",
    "theme": "joystick-rover",
    "oledPreview": "L:+300  R:-300 FWD",
    "callout": "DRIVE!",
    "introEn": "Team up <span class=\"hl-en\">BOTH SG90 360° Continuous Servos</span> on a cardboard rover chassis and drive forward, reverse, and 360° tank-spin with <span class=\"hl-en\">Joystick #14</span>!",
    "introTh": "ประกอบ <span class=\"hl-th\">เซอร์โวมอเตอร์ 360° ทั้ง 2 ตัว</span> เป็นล้อขับเคลื่อนซ้าย-ขวาบนโครงรถกระดาษแข็ง บังคับเดินหน้า ถอยหลัง และหมุนดริฟต์รอบตัวด้วย <span class=\"hl-th\">จอยสติ๊ก #14</span>!",
    "buddyEn": "\"Because the Left and Right servos face opposite sides of your rover body, spinning forward means Left turns Counter-Clockwise (`>1500 µs`) while Right turns Clockwise (`<1500 µs`)!\"",
    "buddyTh": "\"เพราะมอเตอร์ล้อซ้ายและล้อขวาหันหน้าออกคนละฝั่งของตัวรถ เวลาวิ่งเดินหน้า ล้อซ้ายจะหมุนทวนเข็ม (`>1500 µs`) ส่วนล้อขวาต้องหมุนตามเข็ม (`<1500 µs`) นั่นเอง!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Differential Tank Mixing</span> — Blends `throttle` (Y) and `turn` (X) into independent wheel speeds.",
        "th": "<span class=\"hl-th\">สมการขับเคลื่อนสองล้ออิสระ</span> ผสมค่าคันเร่งและค่าเลี้ยวเป็นความเร็วล้อซ้าย-ขวาแบบรถถัง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Mirror-Axis Kinematics</span> — Compensates opposite motor mounting via `1500 - right`.",
        "th": "<span class=\"hl-th\">จลนศาสตร์มอเตอร์วางกลับด้าน</span> กลับเครื่องหมายพัลส์ล้อขวาเพื่อให้รถพุ่งตรงไปข้างหน้า"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Deadzone Stabilization</span> — Ignores tiny center thumb jitter (`±35 µs`) so the rover parks cleanly.",
        "th": "<span class=\"hl-th\">โซนปลอดสัญญาณรบกวนตรงกลาง</span> ป้องกันล้อขยับเองเวลาปล่อยนิ้วจากก้านจอย"
      }
    ],
    "parts": [
      "b01",
      "servo2",
      "b14",
      "b16",
      "b17",
      "craft"
    ],
    "concept": {
      "inLabel": "Joystick X & Y",
      "inSub": "คันเร่ง + พวงมาลัย",
      "mcuLabel": "L=Y+X, R=Y-X",
      "mcuSub": "ผสมความเร็ว 2 ล้อ",
      "outLabel": "2× SG90 360°",
      "outSub": "เดินหน้า/เลี้ยว/ดริฟต์!",
      "formula": "L_us = 1500 + (fwd + turn) | R_us = 1500 - (fwd - turn)"
    },
    "conceptEn": "Cut two round cardboard wheels (`6 cm` diameter using your <span class=\"hl-en\">PCB Ruler #22</span>!), tape them onto the round/cross servo horns, and add a smooth bottle-cap front caster!",
    "conceptTh": "ตัดกระดาษแข็งเป็นล้อกลมคู่ขนาดเส้นผ่านศูนย์กลาง `6 ซม.` แปะติดกับแขนพลาสติกของเซอร์โวทั้ง 2 ข้าง และใช้ฝาขวดน้ำลื่น ๆ รองใต้ท้องด้านหน้าเป็นล้อประคอง!",
    "gogglesEn": "Long ribbon jumper wires (`20 cm` from your kit) make a neat handheld tethered remote joystick while the 4×AA pack rides on the rover!",
    "gogglesTh": "ใช้สายแพจัมเปอร์ยาว `20 ซม.` ต่อแยกตัวจอยสติ๊กออกมาถือในมือเป็นรีโมตบังคับ ส่วนรางถ่าน 4×AA วางบรรทุกไว้บนหลังรถได้เลย!",
    "sim": {
      "labelEn": "Push Rover Throttle Stick (-100% Reverse .. +100% Forward):",
      "labelTh": "ลองดันคันเร่งจอยสติ๊ก (-100% ถอยหลัง ถึง +100% เดินหน้า):",
      "min": -100,
      "max": 100,
      "init": 75,
      "unit": "%",
      "cut": 15,
      "op": ">=",
      "btnA": "🚀 Full Forward (+85%)",
      "valA": 85,
      "btnB": "🛑 Center Brake (0%)",
      "valB": 0,
      "alertTxt": "ROVER DRIVING FORWARD! Left=1800µs, Right=1200µs + Headlights!",
      "safeTxt": "Rover Parked / Reversing • Brake Taillights Active"
    },
    "hookupModules": [
      {
        "name": "JOYSTICK #14",
        "pin": "X:GP26 Y:GP27",
        "picoPin": "GP26/27",
        "color": "#0284c7"
      },
      {
        "name": "LEFT/RIGHT SG90",
        "pin": "L:GP16 R:GP17",
        "picoPin": "GP16/17",
        "color": "#ea580c"
      },
      {
        "name": "HALO LIGHTS #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#9333ea"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● ROVER POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; BOTH Servos Red | (–) → GND"
      },
      {
        "cls": "wire-orange",
        "txt": "● DUAL 360° SERVOS: Left Servo Orange → <span class=\"pin-hl\">GP16</span> | Right Servo Orange → <span class=\"pin-hl\">GP17</span> | Both Brown → GND"
      },
      {
        "cls": "wire-line",
        "txt": "● JOYSTICK (#14) &amp; HALO (#17): Joy +5V → <span class=\"pin-hl\">3V3</span>, VRx → <span class=\"pin-hl\">GP26</span>, VRy → <span class=\"pin-hl\">GP27</span> | Ring DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Arcade Mix Left",
        "qEn": "For differential steering, Left wheel combines forward throttle `fwd` <span class=\"hl-en\">plus</span> steering `turn`:",
        "qTh": "สมการผสมความเร็วล้อซ้าย ให้นำค่าเดินหน้า `fwd` มา <span class=\"hl-th\">บวก</span> กับค่าเลี้ยว `turn`:",
        "opts": [
          {
            "v": "+",
            "lbl": "fwd + turn",
            "ok": true,
            "en": "Yes! Pushing right (+turn) speeds up the Left wheel so the rover turns right!",
            "th": "ถูกต้องค่ะ! เมื่อโยกเลี้ยวขวา ล้อซ้ายจะหมุนเร็วขึ้นเพื่อพารถเลี้ยวโค้งไปทางขวา"
          },
          {
            "v": "*",
            "lbl": "fwd * turn",
            "ok": false,
            "en": "Multiplying would freeze the wheels whenever turn == 0 (driving straight)!",
            "th": "ถ้านำมาคูณกัน เวลาไม่ได้เลี้ยว (turn = 0) รถจะวิ่งตรงไม่ได้เลยค่ะ"
          },
          {
            "v": "//",
            "lbl": "fwd // turn",
            "ok": false,
            "en": "Dividing by turn=0 crashes with ZeroDivisionError!",
            "th": "หารด้วย 0 ตอนวิ่งตรงจะเกิด Error ทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Mirror Right Wheel",
        "qEn": "Because the Right servo faces the opposite side, subtract `(fwd - turn)` from `1500`:",
        "qTh": "เนื่องจากมอเตอร์ล้อขาวางหันหลังชนกับล้อซ้าย ต้องนำค่าความเร็วไป <span class=\"hl-th\">ลบ</span> ออกจากจุดกึ่งกลาง `1500`:",
        "opts": [
          {
            "v": "-",
            "lbl": "1500 - r_spd",
            "ok": true,
            "en": "Exact robotics kinematics! Left > 1500 and Right < 1500 rolls both wheels forward!",
            "th": "แม่นยำเหมือนวิศวกรหุ่นยนต์ค่ะ! ล้อซ้าย > 1500 และล้อขวา < 1500 จะหมุนพารถพุ่งไปข้างหน้าพร้อมกัน"
          },
          {
            "v": "+",
            "lbl": "1500 + r_spd",
            "ok": false,
            "en": "1500 + r_spd would make the rover spin in circles instead of driving straight!",
            "th": "ถ้าบวกเหมือนกันทั้งสองล้อ รถจะหมุนควงสว่านอยู่กับที่แทนการวิ่งตรงค่ะ"
          },
          {
            "v": "%",
            "lbl": "1500 % r_spd",
            "ok": false,
            "en": "Modulo breaks pulse width timing!",
            "th": "การใช้ % จะทำให้ค่าพัลส์ผิดเพี้ยนค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Safe Pulse Clamp",
        "qEn": "Clamp servo pulses inside safe bounds `1100..1900 µs`. Fill upper limit `min(..., ...)`:",
        "qTh": "จำกัดเพดานความกว้างพัลส์สูงสุดของเซอร์โวไว้ไม่ให้เกินกี่ไมโครวินาที (`1100..1900`)?",
        "opts": [
          {
            "v": "1900",
            "lbl": "1900",
            "ok": true,
            "en": "Great! 1100..1900 µs gives full torque without over-driving the servo controller.",
            "th": "เยี่ยมเลยค่ะ! ช่วง 1100..1900 µs ให้กำลังหมุนเต็มที่และปลอดภัยต่อวงจรเซอร์โว"
          },
          {
            "v": "10",
            "lbl": "10",
            "ok": false,
            "en": "10 µs is 100× too narrow for a servo!",
            "th": "10 µs สั้นเกินไป มอเตอร์จะไม่ทำงานค่ะ"
          },
          {
            "v": "65535",
            "lbl": "65535",
            "ok": false,
            "en": "65535 µs exceeds the 20,000 µs (50 Hz) frame period!",
            "th": "65535 µs เกินคาบเวลา 50 Hz ของเซอร์โวค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, ADC",
        "en": "Imports Pin, dual PWM servo drivers, and ADC joystick readers.",
        "th": "ดึงคำสั่งขา Pin, ตัวขับมอเตอร์ PWM และตัวอ่านจอย ADC"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports RGB headlight ring and loop timer.",
        "th": "นำเข้าชุดคำสั่งวงแหวนไฟหน้ารถและเวลา"
      },
      {
        "c": "jx = ADC(26); jy = ADC(27)",
        "en": "Joystick steering X on GP26 and throttle Y on GP27.",
        "th": "แกนเลี้ยว X ที่ขา GP26 และแกนคันเร่ง Y ที่ขา GP27"
      },
      {
        "c": "srvL = PWM(Pin(16)); srvR = PWM(Pin(17))",
        "en": "Left wheel servo on GP16 and Right wheel servo on GP17.",
        "th": "มอเตอร์ล้อซ้ายที่ GP16 และมอเตอร์ล้อขวาที่ GP17"
      },
      {
        "c": "srvL.freq(50); srvR.freq(50)",
        "en": "Sets standard 50 Hz servo pulse rate on both wheels.",
        "th": "ตั้งความถี่มาตรฐานเซอร์โว 50 Hz ทั้งสองล้อ"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Halo headlight/taillight ring on GP28.",
        "th": "วงแหวนไฟหน้ารถและไฟเบรก 12 ดวงที่ GP28"
      },
      {
        "c": "def clamp(u): return max(1100, min({{3}}, u))",
        "en": "Keeps microsecond pulses safely inside 1100..1900 µs.",
        "th": "คุมค่าสัญญาณพัลส์ให้อยู่ในช่วงปลอดภัย 1100..1900 µs",
        "cp": "cp3"
      },
      {
        "c": "while True:",
        "en": "50 Hz live rover drive loop!",
        "th": "ลูปบังคับหุ่นยนต์รถสำรวจแบบเรียลไทม์!"
      },
      {
        "c": "    turn = (jx.read_u16() - 32768) * 320 // 32768",
        "en": "Maps X stick into -320..+320 µs steering offset.",
        "th": "แปลงการโยกเลี้ยวเป็นค่าชดเชยความเร็ว -320 ถึง +320"
      },
      {
        "c": "    fwd = (32768 - jy.read_u16()) * 350 // 32768",
        "en": "Maps Y stick into -350..+350 µs throttle.",
        "th": "แปลงการดันคันเร่งเป็นความเร็วเดินหน้า/ถอยหลัง"
      },
      {
        "c": "    if abs(turn) < 40: turn = 0",
        "en": "Center deadzone keeps steering steady.",
        "th": "ตัดค่าสั่นเล็กน้อยตรงกลางจอยเพื่อให้รถหยุดนิ่งสนิท"
      },
      {
        "c": "    if abs(fwd) < 40: fwd = 0",
        "en": "Center deadzone prevents wheel creep when parked.",
        "th": "ป้องกันล้อไหลเองเมื่อปล่อยนิ้วจากคันเร่ง"
      },
      {
        "c": "    l_spd = fwd {{1}} turn; r_spd = fwd - turn",
        "en": "Differential tank mixing for Left and Right wheels!",
        "th": "คำนวณผสมความเร็วล้อซ้ายและล้อขวาแยกอิสระ!",
        "cp": "cp1"
      },
      {
        "c": "    srvL.duty_ns(clamp(1500 + l_spd) * 1000)",
        "en": "Drives Left wheel servo.",
        "th": "สั่งขับมอเตอร์ล้อซ้าย"
      },
      {
        "c": "    srvR.duty_ns(clamp(1500 {{2}} r_spd) * 1000)",
        "en": "Drives mirror-mounted Right wheel servo!",
        "th": "สั่งขับมอเตอร์ล้อขวาที่ติดตั้งหันฝั่งตรงข้าม!",
        "cp": "cp2"
      },
      {
        "c": "    np.fill((0,70,80) if fwd > 0 else ((85,0,10) if fwd < 0 else (15,20,0)))",
        "en": "Cyan headlights forward, Red taillights reversing, dim amber idle!",
        "th": "สว่างสีฟ้าเมื่อเดินหน้า สีแดงเมื่อถอยหลัง และสีส้มอ่อนตอนจอดพัก!"
      },
      {
        "c": "    np.write(); time.sleep_ms(20)",
        "en": "Smooth 50 updates per second!",
        "th": "ตอบสนองการบังคับลื่นไหล 50 ครั้งต่อวินาที!"
      }
    ],
    "states": {
      "aTop": "STICK CENTERED",
      "aScreen": "L:1500µs | R:1500µs",
      "aEn": "Parked • Idle Lights",
      "aTh": "ปล่อยจอย • รถจอดนิ่งสนิท",
      "bTop": "STICK FORWARD / TURN",
      "bScreen": "L:1820µs | R:1180µs",
      "bEn": "Full Torque Drive & Spin!",
      "bTh": "เดินหน้า เลี้ยวโค้ง และหมุนดริฟต์!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Cardboard wheels slipping on smooth tile? Wrap a <span class=\"hl-en\">rubber band</span> around each cardboard wheel rim for instant tire grip!",
        "th": "ล้อกระดาษแข็งลื่นบนพื้นกระเบื้อง? รัด <span class=\"hl-th\">หนังยางวง</span> รอบขอบล้อทั้ง 2 ข้าง จะกลายเป็นยางรถยนต์เกาะพื้นหนึบสุด ๆ!"
      },
      {
        "color": "rose",
        "en": "2. Pushing stick forward drives backward? Swap `32768 - jy.read_u16()` to `jy.read_u16() - 32768` (or rotate your joystick 180°)!",
        "th": "ดันจอยไปข้างหน้าแล้วรถถอยหลัง? หมุนตัวจอยสติ๊กในมือกลับ 180 องศา หรือสลับเครื่องหมายในบรรทัด `fwd` ได้เลยค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Horn Button (<span class=\"hl-en\">Joystick SW + Box #05</span>) — Press the thumbstick down to honk a dual-tone car horn!",
        "th": "กดปุ่มกลางก้านจอยเพื่อบีบแตรรถยนต์ผ่านลำโพง <span class=\"hl-th\">Box #05</span>!"
      },
      {
        "color": "green",
        "en": "2. Turn-Signal Blinkers — Flash left LEDs `0..5` amber when `turn < -80` and right LEDs `6..11` when `turn > 80`!",
        "th": "เขียนโค้ดแยกซีกวงแหวนไฟให้กะพริบไฟเลี้ยวซ้าย-ขวาเหมือนรถยนต์จริง!"
      },
      {
        "color": "amber",
        "en": "3. Turbo Gear Toggle (<span class=\"hl-en\">Box #18</span>) — Switch between Precision Slow Mode (`±160 µs`) and Turbo Drift Mode (`±380 µs`)!",
        "th": "เพิ่มปุ่มสลับเกียร์ความเร็วต่ำสำหรับจอดเข้าซอง และเกียร์เทอร์โบซิ่งเต็มสปีด!"
      }
    ]
  },
  {
    "id": "C-05",
    "level": "Complex",
    "coverPill": "Autopilot Explorer Bot",
    "titleEn": "Autonomous Obstacle-Avoiding Explorer Bot!",
    "titleTh": "หุ่นยนต์สำรวจไร้คนขับหลบสิ่งกีดขวางอัตโนมัติ!",
    "theme": "autopilot-bot",
    "oledPreview": "(O_O) AVOIDING!",
    "callout": "AUTOPILOT!",
    "introEn": "Give your 2-wheel rover its own <span class=\"hl-en\">AI Autopilot Brain</span> using <span class=\"hl-en\">HC-SR04 Sonar</span> + <span class=\"hl-en\">OLED Robot Eyes</span> + untethered <span class=\"hl-en\">4×AA Battery Power</span>!",
    "introTh": "อัปเกรดรถ 2 ล้อให้กลายเป็น <span class=\"hl-th\">หุ่นยนต์สำรวจไร้สายอัตโนมัติ</span> ใช้ดวงตาโซนาร์ <span class=\"hl-th\">HC-SR04</span> สแกนทางข้างหน้า พร้อมหน้าจอ OLED แสดงอารมณ์หุ่นยนต์ วิ่งหลบกำแพงเองทั่วห้องด้วยพลังงานถ่าน 4×AA!",
    "buddyEn": "\"Unplug the USB cable once `main.py` is saved onto Pico! Flip the 4×AA battery box switch ON, set your bot on the floor, and watch it explore all by itself!\"",
    "buddyTh": "\"พอเซฟไฟล์ชื่อ `main.py` ลงในบอร์ดแล้ว ถอดสาย USB ออกได้เลย! เปิดสวิตช์รางถ่าน 4×AA วางหุ่นลงบนพื้นห้อง แล้วดูเขาวิ่งสำรวจหลบสิ่งกีดขวางเองอัตโนมัติ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Untethered `main.py` Boot</span> — MicroPython runs `main.py` automatically on battery power!",
        "th": "<span class=\"hl-th\">การรันอัตโนมัติแบบไร้สาย</span> เมื่อบันทึกไฟล์ชื่อ `main.py` บอร์ดจะเริ่มทำงานเองทันทีที่เปิดสวิตช์รางถ่าน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Robotics State Machine</span> — Transitions cleanly: `CRUISE` → `BRAKE` → `REVERSE` → `PIVOT`.",
        "th": "<span class=\"hl-th\">เครื่องสถานะหุ่นยนต์อัตโนมัติ</span> เปลี่ยนจังหวะ วิ่งสำรวจ → เบรก → ถอยตั้งหลัก → หมุนหาทางเปิด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Expressive HRI Display</span> — OLED eyes shift from `(^ _ ^)` cruising to `(O _ O)!` dodging!",
        "th": "<span class=\"hl-th\">การสื่อสารระหว่างหุ่นยนต์กับมนุษย์</span> หน้าจอแสดงสีหน้าหุ่นยนต์เปลี่ยนตามสถานการณ์จริง"
      }
    ],
    "parts": [
      "b01",
      "servo2",
      "b13",
      "b02",
      "b11",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "Front Sonar #13",
      "inSub": "ตรวจสิ่งกีดขวาง",
      "mcuLabel": "Autopilot FSM",
      "mcuSub": "ถอย + หมุนเลี้ยวหลบ",
      "outLabel": "2× SG90 + OLED",
      "outSub": "วิ่งสำรวจทั่วห้อง!",
      "formula": "if cm < 22: reverse(350ms) → pivot_right(420ms)"
    },
    "conceptEn": "Mount HC-SR04 on the front bumper facing straight ahead, and OLED on top so you can read its expressions as it roams!",
    "conceptTh": "ติดเซนเซอร์โซนาร์ไว้ที่กันชนหน้ารถให้มองตรงไปข้างหน้า และวางจอ OLED ไว้ด้านบนหลังคาเพื่อดูสีหน้าของหุ่นยนต์ตอนวิ่งสำรวจ!",
    "gogglesEn": "Save your code in Thonny using `File → Save As → Raspberry Pi Pico → main.py` so it boots without a computer!",
    "gogglesTh": "เวลาบันทึกโค้ดใน Thonny ให้เลือก `Save As → Raspberry Pi Pico` แล้วตั้งชื่อว่า `main.py` หุ่นยนต์จะทำงานเองได้ทันทีเมื่อเปิดสวิตช์ถ่าน!",
    "sim": {
      "labelEn": "Simulate Wall Distance Ahead of Bot (5 – 80 cm):",
      "labelTh": "ลองเลื่อนจำลองระยะกำแพงด้านหน้าหุ่นยนต์ (5 – 80 ซม.):",
      "min": 5,
      "max": 80,
      "init": 48,
      "unit": "cm",
      "cut": 22,
      "op": "<",
      "btnA": "🧱 Wall Ahead! (14 cm)",
      "valA": 14,
      "btnB": "🛣️ Clear Hallway (55 cm)",
      "valB": 55,
      "alertTxt": "OBSTACLE (< 22 cm)! (O_O)! Reverse + Pivot Turn!",
      "safeTxt": "PATH CLEAR (>= 22 cm) • (^_^) Cruising Forward!"
    },
    "hookupModules": [
      {
        "name": "SONAR #13+#02",
        "pin": "GP2 / GP3",
        "picoPin": "GP2/GP3",
        "color": "#0284c7"
      },
      {
        "name": "DUAL SG90 360",
        "pin": "L:GP16 R:GP17",
        "picoPin": "GP16/17",
        "color": "#ea580c"
      },
      {
        "name": "OLED EYES #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● BATTERY PACK (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Sonar VCC &amp; Both Servos Red | (–) → GND"
      },
      {
        "cls": "wire-amber",
        "txt": "● FRONT SONAR (#13 + #02): Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ/2kΩ divider → <span class=\"pin-hl\">GP3</span>"
      },
      {
        "cls": "wire-orange",
        "txt": "● WHEELS &amp; OLED (#11): Left Servo → <span class=\"pin-hl\">GP16</span> | Right Servo → <span class=\"pin-hl\">GP17</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Dodge Distance",
        "qEn": "Trigger evasive maneuver when wall distance `cm` is <span class=\"hl-en\">closer than 22 cm</span>:",
        "qTh": "สั่งให้หุ่นยนต์เริ่มถอยและเลี้ยวหลบเมื่อระยะกำแพง `cm` <span class=\"hl-th\">ใกล้กว่า 22 ซม.</span>:",
        "opts": [
          {
            "v": "< 22",
            "lbl": "< 22",
            "ok": true,
            "en": "Smart safety margin! 22 cm gives plenty of room to brake and pivot before touching the wall!",
            "th": "ระยะกำลังดีเยี่ยมค่ะ! 22 ซม. มีพื้นที่ให้เบรกและหมุนตัวหลบก่อนชนกำแพงอย่างนุ่มนวล"
          },
          {
            "v": "> 200",
            "lbl": "> 200",
            "ok": false,
            "en": "> 200 cm would make the bot dodge wide-open empty rooms!",
            "th": "> 200 ซม. หุ่นจะตกใจถอยหลังกลางห้องโล่งเลยค่ะ"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "cm is never negative—the bot would crash straight into walls!",
            "th": "ระยะทางไม่ติดลบ หุ่นจะวิ่งชนกำแพงเต็ม ๆ ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Tank Pivot Spin",
        "qEn": "In `drive(l, r)`, setting `drive(1750, 1750)` spins BOTH servos the same pulse so the bot <span class=\"hl-en\">pivots in place</span>! Pick `1750`:",
        "qTh": "เนื่องจากล้อซ้าย-ขาวางหันตรงข้ามกัน การส่งค่า `1750` เท่ากันทั้งสองล้อจะทำให้รถเกิดการเคลื่อนที่แบบใด?",
        "opts": [
          {
            "v": "1750",
            "lbl": "1750",
            "ok": true,
            "en": "Yes! Left rolls forward while Right rolls backward = tight zero-radius tank spin!",
            "th": "ถูกต้องค่ะ! ล้อซ้ายเดินหน้าพร้อมล้อขวาถอยหลัง ทำให้หุ่นหมุนเลี้ยวรอบจุดศูนย์กลางตัวเองได้ทันที!"
          },
          {
            "v": "1500",
            "lbl": "1500",
            "ok": false,
            "en": "drive(1500, 1500) stops both wheels completely!",
            "th": "1500 ทั้งคู่คือสั่งเบรกหยุดนิ่ง ไม่เกิดการเลี้ยวค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 disables the servo pulse!",
            "th": "0 ไม่ใช่พัลส์หมุนของเซอร์โวค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Straight Cruise",
        "qEn": "When the path is clear (`else:`), roll straight ahead with `drive(1760, ...)`:",
        "qTh": "เมื่อทางข้างหน้าโล่ง ล้อซ้ายเดินหน้าด้วย `1760` (+260) ล้อขวาที่วางกลับด้านต้องใช้ค่าใด (-260 จาก 1500)?",
        "opts": [
          {
            "v": "1240",
            "lbl": "1240",
            "ok": true,
            "en": "1500 + 260 = 1760 (Left) and 1500 - 260 = 1240 (Right)—balanced straight cruise!",
            "th": "คำนวณสมมาตรเป๊ะค่ะ! 1500 - 260 = 1240 ล้อทั้งสองจะหมุนพารถวิ่งตรงไปข้างหน้าด้วยความเร็วเท่ากัน"
          },
          {
            "v": "1760",
            "lbl": "1760",
            "ok": false,
            "en": "1760 on both wheels spins in circles!",
            "th": "ถ้าใช้ 1760 ทั้งคู่ หุ่นจะหมุนติ้วอยู่กับที่ค่ะ"
          },
          {
            "v": "9999",
            "lbl": "9999",
            "ok": false,
            "en": "Out of 1000..2000 µs servo range!",
            "th": "เกินช่วงสัญญาณของเซอร์โวค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C, time_pulse_us",
        "en": "Imports Pin, PWM servos, I2C OLED, and microsecond sonar timer.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โว PWM, จอ I2C และตัวจับเวลาโซนาร์"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED screen driver and delays.",
        "th": "นำเข้าชุดคำสั่งจอ OLED และหน่วงเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN)",
        "en": "Front bumper sonar on GP2 and GP3.",
        "th": "เซนเซอร์โซนาร์หน้ารถที่ขา GP2 และ GP3"
      },
      {
        "c": "srvL = PWM(Pin(16)); srvR = PWM(Pin(17))",
        "en": "Left wheel on GP16 and Right wheel on GP17.",
        "th": "มอเตอร์ล้อซ้าย GP16 และล้อขวา GP17"
      },
      {
        "c": "srvL.freq(50); srvR.freq(50)",
        "en": "50 Hz servo control signal.",
        "th": "ตั้งความถี่เซอร์โว 50 Hz"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Robot face OLED screen on top deck.",
        "th": "หน้าจอแสดงสีหน้าหุ่นยนต์"
      },
      {
        "c": "def drive(l_us, r_us): srvL.duty_ns(l_us*1000); srvR.duty_ns(r_us*1000)",
        "en": "Sets Left and Right wheel microsecond pulses together.",
        "th": "ฟังก์ชันสั่งความเร็วล้อซ้ายและล้อขวาพร้อมกัน"
      },
      {
        "c": "def face(e, msg): oled.fill(0); oled.text(e, 28, 2); oled.text(msg, 12, 18); oled.show()",
        "en": "Draws cute robot eyes and status text!",
        "th": "ฟังก์ชันวาดตาหุ่นยนต์และสถานะการตัดสินใจ"
      },
      {
        "c": "time.sleep_ms(1500)",
        "en": "1.5-second startup countdown so you can set the bot on the floor!",
        "th": "หน่วงเวลาเริ่มต้น 1.5 วินาที ให้วางหุ่นลงบนพื้นอย่างสบาย ๆ"
      },
      {
        "c": "while True:",
        "en": "Autonomous exploration loop!",
        "th": "ลูปสมองกลขับเคลื่อนอัตโนมัติ!"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Fires ultrasonic ping ahead.",
        "th": "ยิงคลื่นเสียงตรวจทางข้างหน้า"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 22000)",
        "en": "Times echo return.",
        "th": "จับเวลาเสียงสะท้อน"
      },
      {
        "c": "    cm = 99 if t < 0 else int((t * 0.0343) / 2)",
        "en": "Computes obstacle distance in cm.",
        "th": "คำนวณระยะห่างสิ่งกีดขวางเป็นเซนติเมตร"
      },
      {
        "c": "    if cm {{1}}:",
        "en": "Obstacle closer than 22 cm! Engage dodge sequence!",
        "th": "พบกำแพงใกล้กว่า 22 ซม.! เริ่มขั้นตอนหลบหลีก!",
        "cp": "cp1"
      },
      {
        "c": "        face(\"( O _ O )!\", \"WALL! DODGING\"); drive(1500, 1500); time.sleep_ms(150)",
        "en": "Brakes to a halt and widens robot eyes!",
        "th": "เบรกหยุดรถทันทีพร้อมทำตาโตตกใจ!"
      },
      {
        "c": "        drive(1260, 1740); time.sleep_ms(350)",
        "en": "Reverses straight back for 0.35s to make turning room.",
        "th": "ถอยหลังตรง 0.35 วินาทีเพื่อเว้นระยะตีวงเลี้ยว"
      },
      {
        "c": "        drive({{2}}, 1750); time.sleep_ms(420); drive(1500, 1500)",
        "en": "Pivots ~90° right toward open space!",
        "th": "หมุนตัวเลี้ยวขวาประมาณ 90 องศาหาทางเดินใหม่!",
        "cp": "cp2"
      },
      {
        "c": "    else:",
        "en": "Hallway ahead is clear!",
        "th": "ทางข้างหน้าโล่งปลอดภัย!"
      },
      {
        "c": "        face(\"( ^ _ ^ )\", \"CRUISE \" + str(cm) + \"cm\"); drive(1760, {{3}})",
        "en": "Smiles and cruises smoothly forward!",
        "th": "ยิ้มอารมณ์ดีพร้อมวิ่งสำรวจไปข้างหน้า!",
        "cp": "cp3"
      },
      {
        "c": "    time.sleep_ms(60)",
        "en": "Checks sonar ~16 times every second.",
        "th": "ตรวจเช็กทางข้างหน้า 16 ครั้งต่อวินาที"
      }
    ],
    "states": {
      "aTop": "CLEAR PATH (>= 22 cm)",
      "aScreen": "( ^ _ ^ ) CRUISE 54cm",
      "aEn": "Rolling Straight Ahead",
      "aTh": "ทางโล่ง • วิ่งสำรวจหน้ายิ้ม",
      "bTop": "WALL AHEAD (< 22 cm)",
      "bScreen": "( O _ O )! WALL! DODGING",
      "bEn": "Brake → Reverse → Pivot!",
      "bTh": "เจอกำแพง • ถอยแล้วหมุนหลบเอง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Veers slightly left or right when cruising? Fine-tune `1240` by `±15` (e.g. `1225` or `1255`) to match both motors' exact speeds!",
        "th": "ถ้ารถวิ่งกินซ้ายหรือกินขวาเล็กน้อย ให้ปรับเลข `1240` ขึ้นหรือลงทีละ `15` เพื่อจูนความเร็วสองล้อให้เท่ากันเป๊ะ"
      },
      {
        "color": "rose",
        "en": "2. Always use fresh AA batteries in <span class=\"hl-en\">Box #16</span> so sonar + 2 servos get strong 5V power!",
        "th": "ใช้ถ่าน AA ที่มีไฟเต็มในรางถ่าน <span class=\"hl-th\">Box #16</span> เพื่อให้ทั้งโซนาร์และมอเตอร์คู่ทำงานเสถียรไม่รีเซ็ต"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Cliff / Table-Edge Stopper (<span class=\"hl-en\">Box #10 IR Sensor</span>) — Point IR sensor downward at the front bumper to brake before table edges!",
        "th": "ติดเซนเซอร์ <span class=\"hl-th\">IR Box #10</span> ก้มส่องพื้นหน้ารถ เพื่อเบรกอัตโนมัติทันทีที่เจอขอบโต๊ะ!"
      },
      {
        "color": "green",
        "en": "2. Random Left/Right Explorer — Import `random` to choose left `(1250,1250)` or right `(1750,1750)` turns randomly!",
        "th": "ใช้คำสั่ง `random.choice` สุ่มเลี้ยวซ้ายสลับขวาไม่ให้เดินซ้ำเส้นทางเดิม!"
      },
      {
        "color": "amber",
        "en": "3. Backup Beeper (<span class=\"hl-en\">Box #05</span>) — Beep `1000 Hz` like a delivery truck whenever the bot reverses!",
        "th": "พ่วงบัซเซอร์ <span class=\"hl-th\">Box #05</span> ให้ส่งเสียงติ๊ด-ติ๊ดเหมือนรถบรรทุกเวลาถอยหลัง!"
      }
    ]
  },
  {
    "id": "C-06",
    "level": "Complex",
    "coverPill": "Pico ↔ Nano UART Link",
    "titleEn": "Pico ↔ Arduino Nano Dual-Brain UART Link!",
    "titleTh": "เชื่อมต่อ 2 สมองกล Pico คุยกับ Arduino Nano ข้ามบอร์ด!",
    "theme": "dual-mcu-link",
    "oledPreview": "TX:74% -> RX:74%",
    "callout": "DUAL MCU!",
    "introEn": "Bridge your <span class=\"hl-en\">RP2040-S Pico (3.3V)</span> and <span class=\"hl-en\">Arduino Nano 3.0 (5V)</span> across two breadboards using a safe <span class=\"hl-en\">1kΩ + 2kΩ UART Level Shifter</span>!",
    "introTh": "เชื่อมต่อสมองกล 2 ตระกูล <span class=\"hl-th\">RP2040-S Pico (3.3V)</span> เข้ากับ <span class=\"hl-th\">Arduino Nano 3.0 (5V)</span> บนบอร์ดทดลองคู่ ส่งข้อความตัวเลขคุยกันข้ามชิปผ่าน <span class=\"hl-th\">วงจรลดระดับแรงดัน 1kΩ + 2kΩ</span>!",
    "buddyEn": "\"Real satellites and robots split jobs across multiple microcontrollers! You can test Pico's TX→RX loopback immediately, then plug in your Arduino Nano running a 4-line `Serial` sketch!\"",
    "buddyTh": "\"หุ่นยนต์ใหญ่และดาวเทียมจริงแบ่งงานให้ไมโครคอนโทรลเลอร์หลายตัวคุยกัน! โปรเจกต์นี้ทดสอบสาย Loopback บน Pico ได้ทันที แล้วเสียบเชื่อมกับบอร์ด Arduino Nano ที่รันโค้ด `Serial` 4 บรรทัดได้เลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Cross-Architecture UART</span> — 32-bit ARM RP2040 (`3.3V`) talks to 8-bit AVR ATmega328P (`5V`).",
        "th": "<span class=\"hl-th\">การสื่อสารข้ามสถาปัตยกรรมชิป</span> ให้ชิป 32 บิต 3.3V คุยภาษากลาง UART กับชิป 8 บิต 5V"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">5V → 3.3V Logic Level Shifting</span> — `1kΩ + 2kΩ` protects Pico `GP5 (RX)` from Nano's 5V `TX` pin!",
        "th": "<span class=\"hl-th\">การแปลงระดับลอจิกต่างแรงดัน</span> ใช้ `1kΩ + 2kΩ` ลดสัญญาณ 5V จากขา TX ของ Nano เหลือ 3.3V เข้า Pico"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Common Ground Reference</span> — Unites `GND` across both breadboards so voltages agree!",
        "th": "<span class=\"hl-th\">กราวด์อ้างอิงร่วมระหว่างบอร์ด</span> เชื่อมสาย GND ของทั้งสองบอร์ดเข้าด้วยกันเพื่อให้เข้าใจระดับไฟตรงกัน"
      }
    ],
    "parts": [
      "b01",
      "nano",
      "b02",
      "b04",
      "b11",
      "b17"
    ],
    "concept": {
      "inLabel": "Pico TX (GP4)",
      "inSub": "ส่งแพ็กเก็ต 9600",
      "mcuLabel": "Nano / Loopback",
      "mcuSub": "1kΩ+2kΩ ลด 5V→3.3V",
      "outLabel": "Pico RX + OLED",
      "outSub": "รับข้อมูลโชว์จอ+ไฟ!",
      "formula": "V_rx = 5.0V × 2kΩ / (1kΩ + 2kΩ) = 3.33V SAFE!"
    },
    "conceptEn": "Step 1 Test: Jumper `GP4 (TX)` → `GP5 (RX)` to verify live packet TX/RX! Step 2 Dual-Board: Wire `Pico GP4 → Nano RX0`, `Nano TX1 → 1kΩ/2kΩ → Pico GP5`, and `GND ↔ GND`!",
    "conceptTh": "ขั้นที่ 1 ทดสอบทันที: โยงสาย `GP4 → GP5` เช็กการรับส่งแพ็กเก็ตสด! ขั้นที่ 2 เชื่อม 2 สมองกล: ต่อ `Pico GP4 → Nano RX0`, `Nano TX1 → ตัวต้านทาน 1kΩ/2kΩ → Pico GP5` และเชื่อม `GND ↔ GND`!",
    "gogglesEn": "4-line Arduino IDE sketch for Nano: `void setup(){Serial.begin(9600);} void loop(){if(Serial.available()) Serial.write(Serial.read());}` (Echoes every byte back to Pico!).",
    "gogglesTh": "โค้ดสั้น 4 บรรทัดสำหรับอัปโหลดลง Arduino Nano: `void setup(){Serial.begin(9600);} void loop(){if(Serial.available()) Serial.write(Serial.read());}` เพื่อสะท้อนข้อมูลตอบกลับหา Pico!",
    "sim": {
      "labelEn": "Dial Telemetry Packet Value Sent Across UART (0 – 100%):",
      "labelTh": "ลองหมุนส่งค่าข้อมูลข้ามสาย UART ระหว่าง 2 บอร์ด (0 – 100%):",
      "min": 0,
      "max": 100,
      "init": 72,
      "unit": "%",
      "cut": 50,
      "op": ">=",
      "btnA": "📡 Send High Packet (88%)",
      "valA": 88,
      "btnB": "📡 Send Low Packet (20%)",
      "valB": 20,
      "alertTxt": "PACKET RECEIVED (>= 50%)! Dual-Brain Link Verified!",
      "safeTxt": "Low Packet Received (< 50%) • Clean 9600 Baud Stream"
    },
    "hookupModules": [
      {
        "name": "NANO 3.0 (5V)",
        "pin": "TX→1k/2k→GP5",
        "picoPin": "GP4/GP5",
        "color": "#1d4ed8"
      },
      {
        "name": "KNOB #04",
        "pin": "MID → GP26",
        "picoPin": "GP26",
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
        "cls": "wire-red",
        "txt": "● COMMON GROUND: Connect <span class=\"hl-en\">Pico GND</span> to <span class=\"hl-en\">Arduino Nano GND</span> across the 2 breadboards!"
      },
      {
        "cls": "wire-amber",
        "txt": "● UART LINK (#02): Pico <span class=\"pin-hl\">GP4 (TX)</span> → Nano `RX0` | Nano `TX1` → 1kΩ → Pico <span class=\"pin-hl\">GP5 (RX)</span> + 2kΩ to GND"
      },
      {
        "cls": "wire-green",
        "txt": "● KNOB (#04), OLED (#11) &amp; RING (#17): Knob → <span class=\"pin-hl\">GP26</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span> | Ring → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Matching Baud",
        "qEn": "Both microcontrollers MUST agree on the exact same UART speed (`9600` baud). Fill `baudrate=...`:",
        "qTh": "สมองกลทั้งสองบอร์ดต้องตั้งความเร็วการคุย UART ตรงกันที่ `9600` บอด:",
        "opts": [
          {
            "v": "9600",
            "lbl": "9600",
            "ok": true,
            "en": "Yes! Matching 9600 baud on both Pico and Nano prevents garbled characters!",
            "th": "ถูกต้องค่ะ! ความเร็ว 9600 บอดตรงกันทั้งสองฝั่ง ทำให้ถอดรหัสตัวอักษรได้แม่นยำ 100%"
          },
          {
            "v": "123",
            "lbl": "123",
            "ok": false,
            "en": "123 baud doesn't match Nano's Serial.begin(9600)!",
            "th": "ความเร็วไม่ตรงกันจะอ่านข้อความเป็นภาษาต่างดาวค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 baud cannot transmit any bits!",
            "th": "ความเร็ว 0 ส่งข้อมูลไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Newline Framing",
        "qEn": "End each transmitted number string with `\"\\n\"` so `uart.readline()` knows where the packet ends!",
        "qTh": "ปิดท้ายข้อความแต่ละชุดด้วยรหัสขึ้นบรรทัดใหม่ใด เพื่อให้ฝั่งรับรู้จุดจบแพ็กเก็ต?",
        "opts": [
          {
            "v": "\"\\n\"",
            "lbl": "\"\\n\"",
            "ok": true,
            "en": "Clean packet framing! '\\n' marks the exact end of each message!",
            "th": "ยอดเยี่ยมค่ะ! '\\n' เป็นตัวคั่นจบข้อความมาตรฐานของการสื่อสารซีเรียล"
          },
          {
            "v": "\"\"",
            "lbl": "\"\"",
            "ok": false,
            "en": "Without '\\n', numbers glue together like '747474'!",
            "th": "ถ้าไม่มีตัวคั่น ตัวเลขจะไหลติดกันหมดแยกไม่ออกค่ะ"
          },
          {
            "v": "\"999\"",
            "lbl": "\"999\"",
            "ok": false,
            "en": "Appending '999' corrupts your sensor number!",
            "th": "เติม '999' ต่อท้ายจะทำให้ค่าตัวเลขเพี้ยนค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Check RX Buffer",
        "qEn": "Which UART method checks how many incoming bytes have arrived in Pico's receive buffer?",
        "qTh": "คำสั่งใดใช้เช็กว่ามีข้อมูลตอบกลับส่งเข้ามาในกล่องรับสัญญาณ `uart` แล้วหรือยัง?",
        "opts": [
          {
            "v": "any",
            "lbl": "uart.any()",
            "ok": true,
            "en": "Spot on! uart.any() returns > 0 whenever reply bytes are waiting to be read!",
            "th": "แม่นมากค่ะ! uart.any() เช็กได้ทันทีโดยไม่ทำให้โปรแกรมค้างรอ"
          },
          {
            "v": "freq",
            "lbl": "uart.freq()",
            "ok": false,
            "en": ".freq() belongs to PWM, not UART!",
            "th": "freq() เป็นคำสั่งของ PWM ค่ะ"
          },
          {
            "v": "fill",
            "lbl": "uart.fill()",
            "ok": false,
            "en": ".fill() belongs to OLED/NeoPixel!",
            "th": "fill() เป็นคำสั่งระบายสีจอและหลอดไฟค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, UART, ADC, I2C",
        "en": "Imports Pin, UART1 bus, ADC knob, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, พอร์ต UART, ADC และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Halo Ring, and timer.",
        "th": "นำเข้าชุดคำสั่งจอ วงแหวนไฟ และเวลา"
      },
      {
        "c": "uart = UART(1, baudrate={{1}}, tx=Pin(4), rx=Pin(5))",
        "en": "Opens UART1 on GP4 (TX) and GP5 (RX) at 9600 baud!",
        "th": "เปิดช่องสื่อสารข้ามบอร์ดที่ขา GP4 (ส่ง) และ GP5 (รับ) ความเร็ว 9600",
        "cp": "cp1"
      },
      {
        "c": "pot = ADC(26); np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Command knob on GP26 and 12-LED Halo Ring on GP28.",
        "th": "ปุ่มหมุนสั่งค่าที่ GP26 และวงแหวนไฟแสดงผลรับกลับที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Dual-MCU link monitor screen.",
        "th": "จอแสดงสถานะการส่งและรับข้อมูลข้ามบอร์ด"
      },
      {
        "c": "rx_val = 0; status = \"WAITING...\"",
        "en": "Holds latest decoded value received on GP5.",
        "th": "ตัวแปรเก็บค่าล่าสุดที่รับกลับมาทางขา GP5"
      },
      {
        "c": "while True:",
        "en": "Continuous TX → Nano/Loopback → RX cycle!",
        "th": "ลูปส่งข้อมูลออกไปและรออ่านข้อมูลตอบกลับต่อเนื่อง!"
      },
      {
        "c": "    tx_val = (pot.read_u16() * 100) // 65536",
        "en": "Reads knob as 0..100%.",
        "th": "อ่านค่าปุ่มหมุนเป็น 0..100%"
      },
      {
        "c": "    uart.write(str(tx_val) + {{2}})",
        "en": "Transmits ASCII packet terminated by newline!",
        "th": "ส่งข้อความตัวเลขพร้อมตัวปิดท้ายบรรทัดออกไปทางขา GP4!",
        "cp": "cp2"
      },
      {
        "c": "    time.sleep_ms(60)",
        "en": "Gives remote MCU 60 ms to process and reply.",
        "th": "ให้เวลาอีกบอร์ดประมวลผลและตอบกลับ 60 มิลลิวินาที"
      },
      {
        "c": "    if uart.{{3}}():",
        "en": "Checks if reply bytes arrived in GP5 RX buffer!",
        "th": "เช็กว่ามีข้อมูลตอบกลับเข้ามาในบัฟเฟอร์ขา GP5 หรือไม่!",
        "cp": "cp3"
      },
      {
        "c": "        raw = uart.readline()",
        "en": "Reads complete reply packet.",
        "th": "อ่านข้อความตอบกลับขึ้นมา 1 บรรทัด"
      },
      {
        "c": "        try: rx_val = int(raw.decode().strip()); status = \"LINK OK!\"",
        "en": "Parses integer cleanly and confirms active link!",
        "th": "แปลงข้อความกลับเป็นตัวเลขและยืนยันการเชื่อมต่อสำเร็จ!"
      },
      {
        "c": "        except Exception: status = \"SYNC...\"",
        "en": "Ignores partial boot bytes safely.",
        "th": "ข้ามไบต์ขยะช่วงเสียบสายครั้งแรกอย่างปลอดภัย"
      },
      {
        "c": "    lit = (rx_val * 12) // 101; np.fill((0,0,0))",
        "en": "Maps RECEIVED value onto 0..11 Halo LEDs!",
        "th": "นำค่าที่รับกลับมาได้ไปสั่งเปิดจำนวนหลอดไฟบนวงแหวน!"
      },
      {
        "c": "    for i in range(lit): np[i] = (0, 65, 55)",
        "en": "Lights cyan-mint arc driven by the second brain's reply!",
        "th": "แสดงแถบไฟสีเขียวมิ้นต์ตามข้อมูลที่รับมาจากบอร์ดที่สอง"
      },
      {
        "c": "    np.write(); oled.fill(0); oled.text(\"TX:\" + str(tx_val) + \"% \" + status, 0, 2)",
        "en": "Shows transmitted value and link health.",
        "th": "โชว์ค่าที่ส่งออกและสถานะสายสัญญาณ"
      },
      {
        "c": "    oled.text(\"RX BACK: \" + str(rx_val) + \"%\", 0, 18); oled.show()",
        "en": "Displays verified round-trip value!",
        "th": "แสดงค่าที่รับสะท้อนกลับมาได้สำเร็จ!"
      }
    ],
    "states": {
      "aTop": "DISCONNECTED",
      "aScreen": "TX:74% WAITING... RX:0%",
      "aEn": "No Reply on GP5 Yet",
      "aTh": "ยังไม่เสียบสายรับ • รอสัญญาณ",
      "bTop": "DUAL-MCU LINK ACTIVE!",
      "bScreen": "TX:74% LINK OK! RX:74%",
      "bEn": "2 Brains Talking at 9600!",
      "bTh": "สองสมองกลคุยรับ-ส่งกันสมบูรณ์!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Remember to unplug Nano's `RX0` wire briefly while uploading a sketch from Arduino IDE over Nano's USB cable, then plug `RX0` back in!",
        "th": "ตอนกดอัปโหลดโค้ดลงบอร์ด Nano ผ่านสาย Mini-USB ให้ดึงสายที่ขา `RX0` ออกชั่วคราว พออัพโหลดเสร็จค่อยเสียบกลับนะคะ (เพราะ USB ของ Nano ใช้ขา RX0/TX1 ร่วมกันค่ะ)"
      },
      {
        "color": "rose",
        "en": "2. Always keep the <span class=\"hl-en\">1kΩ + 2kΩ divider</span> on `Nano TX1 → Pico GP5` so 5V steps down to 3.3V!",
        "th": "ห้ามลืมตัวต้านทานแบ่งแรงดัน <span class=\"hl-th\">1kΩ + 2kΩ</span> ก่อนเข้าขา `GP5` ของ Pico เด็ดขาด"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 8-Channel Analog Expansion — Nano has 8 analog pins (`A0–A7`)! Send all Nano sensor readings over UART to Pico's OLED!",
        "th": "ใช้บอร์ด Nano ช่วยอ่านเซนเซอร์แอนะล็อกเพิ่มได้อีกถึง 8 ช่อง (`A0–A7`) แล้วส่งค่ามารวมที่หน้าจอของ Pico!"
      },
      {
        "color": "green",
        "en": "2. Two-Desk Chat Messenger (<span class=\"hl-en\">Box #19 Keypad</span>) — Type secret code numbers on Nano's desk and read them on Pico's OLED!",
        "th": "กดรหัสข้อความจากอีกบอร์ดส่งข้ามสายไปขึ้นโชว์บนหน้าจอ OLED ของอีกฝั่ง!"
      },
      {
        "color": "amber",
        "en": "3. Dual-Nano + Pico 3-Brain Network — Chain your 2nd Arduino Nano into a 3-node ring token network!",
        "th": "พ่วง Arduino Nano ตัวที่ 2 เข้าไปสร้างเครือข่ายสมองกล 3 บอร์ดส่งข้อมูลต่อกันเป็นวงแหวน!"
      }
    ]
  },
  {
    "id": "C-07",
    "level": "Complex",
    "coverPill": "3-Zone Security Hub",
    "titleEn": "3-Zone Smart Home Security & PIN Alarm Hub!",
    "titleTh": "ศูนย์ควบคุมระบบรักษาความปลอดภัยบ้านอัจฉริยะ 3 โซนพร้อมรหัสปลดล็อก!",
    "theme": "security-hub",
    "oledPreview": "ARMED! Z1:OK Z2:OK",
    "callout": "3 ZONES!",
    "introEn": "Fuse <span class=\"hl-en\">PIR Motion (#07)</span>, <span class=\"hl-en\">IR Door Beam (#10)</span>, and <span class=\"hl-en\">Window Tilt (#09)</span> into a multi-zone alarm hub controlled by a secret <span class=\"hl-en\">Keypad PIN (#19)</span>!",
    "introTh": "รวมพลังเซนเซอร์ 3 ชนิด <span class=\"hl-th\">จับความเคลื่อนไหว PIR (#07)</span>, <span class=\"hl-th\">ลำแสงประตู IR (#10)</span> และ <span class=\"hl-th\">ตรวจหน้าต่างเอียง (#09)</span> เข้าเป็นศูนย์รักษาความปลอดภัย 3 โซน พร้อมระบบกดรหัส PIN เปิด-ปิดสัญญาณเตือนภัย!",
    "buddyEn": "\"Real smart-home panels tell you WHICH zone triggered (`HALL PIR`, `DOOR IR`, or `VAULT TILT`) AND latch the siren ON until an authorized user enters the disarm code!\"",
    "buddyTh": "\"ตู้ควบคุมกันขโมยบ้านจริงจะระบุได้ทันทีว่าผู้บุกรุกเข้ามาทางโซนไหน และจะล็อกเสียงไซเรนค้างไว้จนกว่าเจ้าของบ้านจะมากดรหัสลับปลดล็อก!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">3-Sensor Alarm Latch</span> — Monitors PIR (`HIGH`), IR Beam (`LOW`), and Tilt edge simultaneously.",
        "th": "<span class=\"hl-th\">การเฝ้าระวัง 3 เซนเซอร์พร้อมกัน</span> ตรวจจับทั้งความร้อนอินฟราเรด ลำแสงตัดผ่าน และการสั่นเอียง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">4-State Security Engine</span> — `DISARMED` → `ARMING` → `ARMED` → `BREACH_LATCHED`.",
        "th": "<span class=\"hl-th\">สถาปัตยกรรมระบบความปลอดภัย 4 สถานะ</span> แยกโหมดพัก โหมดเฝ้ายาม และโหมดล็อกสัญญาณเตือนภัย"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">PIN Authentication</span> — Secret sequence `[1, 3, 2, 4]` on `1×4 Keypad` arms or silences the hub!",
        "th": "<span class=\"hl-th\">การยืนยันตัวตนด้วยรหัส PIN</span> ต้องกดลำดับปุ่ม `[1, 3, 2, 4]` ถูกต้องเท่านั้นจึงจะปิดไซเรนได้!"
      }
    ],
    "parts": [
      "b01",
      "b07",
      "b10",
      "b09",
      "b19",
      "b11",
      "b05",
      "b12"
    ],
    "concept": {
      "inLabel": "PIR + IR + Tilt",
      "inSub": "เฝ้าระวัง 3 โซน",
      "mcuLabel": "Latch + PIN",
      "mcuSub": "รหัสปลดล็อก 1-3-2-4",
      "outLabel": "OLED + Siren + LED",
      "outSub": "ระบุโซนที่ถูกบุกรุก!",
      "formula": "Zones: Z1(PIR==1) or Z2(IR==0) or Z3(Tilt!=rest)"
    },
    "conceptEn": "Press `K1 → K3 → K2 → K4` on your 1×4 Keypad to ARM the system ( Strip glows blue), then test tripping any of the 3 zones!",
    "conceptTh": "กดรหัส `K1 → K3 → K2 → K4` บนแป้น 4 ปุ่มเพื่อเปิดระบบเฝ้ายาม (แถบไฟขึ้นสีน้ำเงิน) จากนั้นลองเดินผ่าน PIR บังลำแสง IR หรือขยับตัววัดเอียงเพื่อทดสอบไซเรนแต่ละโซน!",
    "gogglesEn": "Power HC-SR505 PIR (#07) from `VBUS (5V)` while IR (#10) and Tilt (#09) run right off `3V3`!",
    "gogglesTh": "จ่ายไฟเลี้ยงให้เซนเซอร์ PIR (#07) จากช่อง `VBUS (5V)` ส่วนเซนเซอร์ IR (#10) และ Tilt (#09) ใช้ไฟ `3V3` ได้เลย!",
    "sim": {
      "labelEn": "Simulate Security Hub State (0=Disarmed, 1=Armed, 2=Zone Breach!):",
      "labelTh": "ลองสลับสถานะศูนย์รักษาความปลอดภัย (0=ปลดล็อก, 1=เฝ้ายาม, 2=พบผู้บุกรุก!):",
      "min": 0,
      "max": 2,
      "init": 1,
      "unit": "State",
      "cut": 2,
      "op": ">=",
      "btnA": "🚨 Trip Zone 2 IR Door!",
      "valA": 2,
      "btnB": "🛡️ Armed & All Clear (1)",
      "valB": 1,
      "alertTxt": "BREACH LATCHED! ZONE 2: DOOR IR! Enter PIN 1-3-2-4!",
      "safeTxt": "System Armed / Disarmed • All 3 Zones Secure"
    },
    "hookupModules": [
      {
        "name": "3 ZONES #7/#10/#9",
        "pin": "GP16 / 17 / 22",
        "picoPin": "GP16/17/22",
        "color": "#f43f5e"
      },
      {
        "name": "1x4 PIN PAD #19",
        "pin": "K1..4→GP10..13",
        "picoPin": "GP10..13",
        "color": "#f59e0b"
      },
      {
        "name": "OLED+STRIP+BUZ",
        "pin": "GP0/1, 28, 15",
        "picoPin": "GP0/1/15/28",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● 3 SENSORS: PIR (#07, 5V) OUT → <span class=\"pin-hl\">GP16</span> | IR (#10, 3V3) OUT → <span class=\"pin-hl\">GP17</span> | Tilt (#09, 3V3) S → <span class=\"pin-hl\">GP22</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● 1×4 PIN KEYPAD (#19): GND → GND | K1..K4 → <span class=\"pin-hl\">GP10</span>, <span class=\"pin-hl\">GP11</span>, <span class=\"pin-hl\">GP12</span>, <span class=\"pin-hl\">GP13</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OUTPUTS: OLED (#11) → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer (#05) → <span class=\"pin-hl\">GP15</span> | RGB Strip (#12) → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Secret 4-Key PIN",
        "qEn": "Match `buf[-4:]` against our 4-key security code `[1, 3, 2, 4]`:",
        "qTh": "ตรวจเช็กลำดับปุ่ม 4 ตัวท้าย `buf[-4:]` เทียบกับรหัสลับเปิด-ปิดระบบชุดใด?",
        "opts": [
          {
            "v": "[1, 3, 2, 4]",
            "lbl": "[1,3,2,4]",
            "ok": true,
            "en": "Authenticated! Typing K1-K3-K2-K4 toggles ARMED / DISARMED cleanly!",
            "th": "รหัสถูกต้องค่ะ! กด K1-K3-K2-K4 เพื่อเปิดระบบหรือปลดล็อกไซเรน"
          },
          {
            "v": "[]",
            "lbl": "[]",
            "ok": false,
            "en": "An empty PIN would never match 4 digits!",
            "th": "ลิสต์ว่างเปล่าจะกดรหัสปลดล็อกไม่ได้เลยค่ะ"
          },
          {
            "v": "[9, 9, 9, 9]",
            "lbl": "[9,9,9,9]",
            "ok": false,
            "en": "A 1×4 keypad only has keys 1, 2, 3, and 4!",
            "th": "แป้น 1×4 มีเฉพาะปุ่มหมายเลข 1 ถึง 4 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Alarm Latch",
        "qEn": "Once ANY zone triggers while armed, set `breach` to what boolean so the alarm stays latched?",
        "qTh": "เมื่อตรวจพบผู้บุกรุกในโซนใดโซนหนึ่ง ต้องตั้งตัวแปร `breach` เป็นค่าใดเพื่อล็อกสัญญาณไซเรนค้างไว้?",
        "opts": [
          {
            "v": "True",
            "lbl": "True",
            "ok": true,
            "en": "Exact! Latching breach = True keeps sounding the alarm even after the intruder steps away!",
            "th": "ถูกต้องค่ะ! ล็อกค่า True ค้างไว้จนกว่าจะมีการกดรหัส PIN ที่ถูกต้องมาเคลียร์ระบบ"
          },
          {
            "v": "False",
            "lbl": "False",
            "ok": false,
            "en": "False would leave the alarm silent during a break-in!",
            "th": "ถ้าตั้งเป็น False สัญญาณกันขโมยจะไม่ดังเลยค่ะ"
          },
          {
            "v": "None",
            "lbl": "None",
            "ok": false,
            "en": "None is falsy so the siren wouldn't fire!",
            "th": "None จะทำให้เงื่อนไขไซเรนไม่ทำงานค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Police Strobe",
        "qEn": "Alternate the RGB strip between Red `(90,0,0)` and Blue `(0,0,90)` on each alarm tick! Pick `(0, 0, 90)`:",
        "qTh": "สั่งไฟไซเรนกะพริบสลับสีแดง `(90,0,0)` กับสีน้ำเงินคู่ใดเมื่อเกิดเหตุบุกรุก?",
        "opts": [
          {
            "v": "(0, 0, 90)",
            "lbl": "(0, 0, 90)",
            "ok": true,
            "en": "Classic Red/Blue emergency strobe + dual-pitch siren!",
            "th": "ไฟไซเรนแดงสลับน้ำเงินสมจริงสุด ๆ ค่ะ!"
          },
          {
            "v": "(0, 0, 0)",
            "lbl": "(0, 0, 0)",
            "ok": false,
            "en": "(0,0,0) turns half the strobe dark instead of blue!",
            "th": "(0,0,0) จะมืดดับแทนที่จะสลับสีน้ำเงินค่ะ"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "np.fill() requires an (R, G, B) tuple!",
            "th": "คำสั่ง fill ต้องใส่เป็นวงเล็บแม่สี (R, G, B) ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM siren, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ไซเรน PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, RGB strip, and timers.",
        "th": "นำเข้าชุดคำสั่งจอ แถบไฟ และเวลา"
      },
      {
        "c": "pir = Pin(16, Pin.IN); ir = Pin(17, Pin.IN); tilt = Pin(22, Pin.IN, Pin.PULL_UP)",
        "en": "Zone 1 PIR (GP16), Zone 2 IR Beam (GP17), Zone 3 Tilt (GP22).",
        "th": "ตั้งเซนเซอร์เฝ้าระวังทั้ง 3 โซนที่ขา GP16, GP17 และ GP22"
      },
      {
        "c": "keys = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (10,11,12,13)]",
        "en": "4 PIN entry keys K1..K4 on GP10..GP13.",
        "th": "ปุ่มกดรหัส PIN ทั้ง 4 ปุ่มที่ขา GP10..GP13"
      },
      {
        "c": "buz = PWM(Pin(15)); strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "Siren buzzer on GP15 and 8-LED alarm bar on GP28.",
        "th": "ลำโพงไซเรน GP15 และแถบไฟแจ้งสถานะ 8 ดวง GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Security control panel OLED.",
        "th": "หน้าจอศูนย์ควบคุมระบบความปลอดภัย"
      },
      {
        "c": "armed = False; breach = False; zone = \"ALL OK\"; buf = []; flip = 0",
        "en": "Starts disarmed with clean zone log.",
        "th": "เริ่มต้นในโหมดปลดล็อกพร้อมตัวแปรบันทึกโซน"
      },
      {
        "c": "t_rest = tilt.value()",
        "en": "Captures resting window tilt state.",
        "th": "จำสถานะปกติของเซนเซอร์เอียงตอนเริ่มต้น"
      },
      {
        "c": "while True:",
        "en": "Main 24/7 security monitoring loop!",
        "th": "ลูปเฝ้าระวังความปลอดภัยต่อเนื่อง!"
      },
      {
        "c": "    for i in range(4):",
        "en": "Checks keypad for PIN entry.",
        "th": "ตรวจการกดปุ่มรหัส PIN"
      },
      {
        "c": "        if keys[i].value() == 0:",
        "en": "Key K1..K4 pressed!",
        "th": "มีการกดปุ่มรหัส!"
      },
      {
        "c": "            buf = (buf + [i + 1])[-4:]; buz.freq(1400); buz.duty_u16(20000); time.sleep_ms(90); buz.duty_u16(0)",
        "en": "Appends digit 1..4 with crisp keypad beep.",
        "th": "เก็บตัวเลข 4 ตัวล่าสุดพร้อมเสียงติ๊ดยืนยันปุ่ม"
      },
      {
        "c": "            if buf == {{1}}:",
        "en": "Secret PIN 1-3-2-4 matched! Toggles Armed / Disarmed!",
        "th": "รหัส 1-3-2-4 ถูกต้อง! สลับเปิดเฝ้ายาม หรือปลดล็อกปิดไซเรนทันที!",
        "cp": "cp1"
      },
      {
        "c": "                armed = not armed; breach = False; zone = \"ALL OK\"; buf = []; t_rest = tilt.value()",
        "en": "Clears any latched breach and resets tilt baseline.",
        "th": "เคลียร์สัญญาณเตือนภัยค้างและรีเซ็ตค่าเริ่มต้นใหม่"
      },
      {
        "c": "            time.sleep_ms(140)",
        "en": "Key debounce.",
        "th": "หน่วงกันปุ่มเด้งซ้ำ"
      },
      {
        "c": "    if armed and not breach:",
        "en": "Checks all 3 perimeter sensors while armed!",
        "th": "เมื่ออยู่ในโหมดเฝ้ายาม ให้ตรวจเช็กเซนเซอร์ทั้ง 3 โซน!"
      },
      {
        "c": "        if pir.value() == 1: breach = {{2}}; zone = \"Z1: HALL PIR!\"",
        "en": "Zone 1 motion detected! Latches alarm!",
        "th": "โซน 1 ตรวจพบความเคลื่อนไหว! ล็อกสัญญาณเตือนภัย!",
        "cp": "cp2"
      },
      {
        "c": "        elif ir.value() == 0: breach = True; zone = \"Z2: DOOR IR!\"",
        "en": "Zone 2 doorway beam broken!",
        "th": "โซน 2 ลำแสงหน้าประตูถูกตัดผ่าน!"
      },
      {
        "c": "        elif tilt.value() != t_rest: breach = True; zone = \"Z3: TILT BOX!\"",
        "en": "Zone 3 window/box tilted!",
        "th": "โซน 3 หน้าต่างหรือกล่องสมบัติถูกขยับ!"
      },
      {
        "c": "    if breach:",
        "en": "Emergency strobe & dual-tone siren!",
        "th": "เมื่อเกิดเหตุบุกรุก เปิดไฟและเสียงไซเรนเต็มรูปแบบ!"
      },
      {
        "c": "        flip ^= 1; strip.fill((90,0,0) if flip else {{3}}); strip.write()",
        "en": "Flashes Red & Blue strobe!",
        "th": "กะพริบไฟสีแดงสลับน้ำเงิน!",
        "cp": "cp3"
      },
      {
        "c": "        buz.freq(1100 if flip else 750); buz.duty_u16(28000)",
        "en": "Alternates 1100 Hz / 750 Hz siren wail.",
        "th": "สลับเสียงไซเรนสูง-ต่ำ"
      },
      {
        "c": "    else:",
        "en": "Normal status display (Blue = Armed, Green = Disarmed).",
        "th": "สถานะปกติ (สีน้ำเงิน = เฝ้ายาม, สีเขียว = ปลดล็อกพักระบบ)"
      },
      {
        "c": "        buz.duty_u16(0); strip.fill((0,20,70) if armed else (0,45,10)); strip.write()",
        "en": "Silences siren and shows calm status bar.",
        "th": "ปิดเสียงไซเรนและโชว์สีสถานะระบบ"
      },
      {
        "c": "    oled.fill(0); oled.text(\"HUB: \" + (\"ARMED\" if armed else \"DISARMED\"), 0, 2)",
        "en": "Draws hub state on OLED row 1.",
        "th": "แสดงสถานะศูนย์ควบคุมบรรทัดบน"
      },
      {
        "c": "    oled.text(zone, 0, 18); oled.show(); time.sleep_ms(90)",
        "en": "Displays exact zone name!",
        "th": "ระบุชื่อโซนที่เกิดเหตุชัดเจนบนหน้าจอ!"
      }
    ],
    "states": {
      "aTop": "ARMED (PIN 1-3-2-4)",
      "aScreen": "HUB: ARMED | ALL OK",
      "aEn": "Blue Bar • Watching 3 Zones",
      "aTh": "ไฟน้ำเงิน • เฝ้าระวังครบ 3 โซน",
      "bTop": "INTRUDER TRIPPED Z2!",
      "bScreen": "Z2: DOOR IR! (LATCHED)",
      "bEn": "Red/Blue Strobe + Siren!",
      "bTh": "ระบุโซนบุกรุก • ล็อกไซเรนรอ PIN!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Zone 1 PIR triggers immediately on arming? Give <span class=\"hl-en\">HC-SR505</span> ~10 seconds after power-up to settle, and stand still when pressing K4!",
        "th": "รอให้เซนเซอร์ <span class=\"hl-th\">PIR (#07)</span> วอร์มอัปนิ่ง ~10 วินาทีหลังเสียบไฟ และยืนนิ่ง ๆ ตอนกดรหัสตัวสุดท้ายเพื่อเปิดโหมดเฝ้ายาม"
      },
      {
        "color": "rose",
        "en": "2. Zone 2 IR triggers without anyone passing? Twist the tiny brass screw on <span class=\"hl-en\">Box #10</span> slightly counter-clockwise so it doesn't bounce off your desk!",
        "th": "ถ้าโซน 2 (IR) ลั่นเอง ให้หมุนสกรูทองเหลืองบนโมดูล <span class=\"hl-th\">Box #10</span> ทวนเข็มเล็กน้อยไม่ให้ก้มจับเงาสะท้อนพื้นโต๊ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 5-Second Exit Countdown — Give yourself a 5-second beeping grace period to leave the room after typing the ARM PIN!",
        "th": "เพิ่มเวลานับถอยหลัง 5 วินาทีหลังกดเปิดระบบ ให้เจ้าของห้องเดินออกจากโซนตรวจจับได้ทันเหมือนกันขโมยบ้านจริง!"
      },
      {
        "color": "green",
        "en": "2. Servo Deadbolt Lock (<span class=\"hl-en\">SG90 Servo</span>) — Slide a cardboard door bolt closed automatically whenever `armed == True`!",
        "th": "พ่วง <span class=\"hl-th\">เซอร์โว SG90</span> เลื่อนกลอนล็อกประตูห้องอัตโนมัติทันทีที่กดรหัสเปิดโหมดเฝ้ายาม!"
      },
      {
        "color": "amber",
        "en": "3. Intruder Time Log — Record how many seconds ago the breach happened (`T+42s`) on OLED!",
        "th": "จับเวลาบนหน้าจอว่าเกิดเหตุบุกรุกมาแล้วกี่วินาที!"
      }
    ]
  },
  {
    "id": "C-08",
    "level": "Complex",
    "coverPill": "Smart Thermal Valve",
    "titleEn": "Closed-Loop Thermal Flap & Cooling Controller!",
    "titleTh": "ระบบควบคุมอุณหภูมิอัตโนมัติพร้อมบานพับระบายความร้อน!",
    "theme": "thermal-valve",
    "oledPreview": "NOW:34.2C SET:30.0C",
    "callout": "AUTO VENT!",
    "introEn": "Build an industrial-grade <span class=\"hl-en\">Closed-Loop Thermostat</span>! Dial your target temperature (`20–45°C`) on <span class=\"hl-en\">Knob #04</span> while <span class=\"hl-en\">DS18B20 (#08)</span> commands your <span class=\"hl-en\">SG90 Servo Vent Flap</span>!",
    "introTh": "สร้างระบบวิศวกรรม <span class=\"hl-th\">ควบคุมอุณหภูมิแบบวงปิด (Closed-Loop Control)</span> หมุนตั้งอุณหภูมิเป้าหมาย (`20–45°C`) ด้วย <span class=\"hl-th\">ปุ่มหมุน #04</span> ให้หัววัด <span class=\"hl-th\">DS18B20 (#08)</span> สั่งเปิด-ปิดบานพับระบายอากาศเซอร์โวอัตโนมัติ!",
    "buddyEn": "\"Smart greenhouses, 3D printers, and spacecraft use Hysteresis (`±0.5°C` buffer band) so cooling vents open decisively without fluttering back and forth!\"",
    "buddyTh": "\"โรงเรือนอัจฉริยะ เครื่องพิมพ์ 3 มิติ และยานอวกาศ ใช้หลักการ Hysteresis (เว้นช่วงต่าง `±0.5°C`) เพื่อให้บานพับเปิด-ปิดอย่างเด็ดขาด ไม่สั่นพับไปพับมาตรงจุดตัด!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Setpoint vs Process Variable</span> — Compares desired target (`set_c`) against real `DS18B20` temp.",
        "th": "<span class=\"hl-th\">การเปรียบเทียบค่าเป้าหมายกับค่าจริง</span> หัวใจสำคัญของวิศวกรรมระบบควบคุมอัตโนมัติ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Hysteresis Deadband (`±0.5°C`)</span> — Opens vent above `set + 0.5°C`, closes below `set - 0.5°C`.",
        "th": "<span class=\"hl-th\">แถบกันสวิง Hysteresis</span> ป้องกันมอเตอร์กระตุกเปิด-ปิดรัวเมื่ออุณหภูมิปริ่มขอบเกณฑ์"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Actuated Mechanical Flap</span> — Cardboard damper on SG90 physically vents warm air!",
        "th": "<span class=\"hl-th\">กลไกบานพับระบายความร้อน</span> เปลี่ยนคำสั่งโค้ดเป็นการเปิดช่องลมจริง"
      }
    ],
    "parts": [
      "b01",
      "b08",
      "b02",
      "b04",
      "servo",
      "b11",
      "b17",
      "b16"
    ],
    "concept": {
      "inLabel": "DS18B20 + Knob",
      "inSub": "ค่าจริง vs ค่าตั้ง",
      "mcuLabel": "Hysteresis ±0.5°C",
      "mcuSub": "กันมอเตอร์สวิงรัว",
      "outLabel": "SG90 Flap + Ring",
      "outSub": "เปิดช่องระบายอากาศ!",
      "formula": "Open if T > Set + 0.5°C | Close if T < Set - 0.5°C"
    },
    "conceptEn": "Warm the stainless DS18B20 probe in your fingers (or warm water cup) above your dialled setpoint—watch the SG90 vent flap swing open and the Halo Ring turn cooling-cyan!",
    "conceptTh": "ลองกำหัววัดสเตนเลสให้อุ่นด้วยฝ่ามือ (หรือจุ่มน้ำอุ่น) จนสูงกว่าค่าที่หมุนตั้งไว้ บานพับเซอร์โวจะกางเปิดช่องลมพร้อมไฟวงแหวนเปลี่ยนเป็นสีแดง-ฟ้าแสดงการทำงานทันที!",
    "gogglesEn": "Remember the <span class=\"hl-en\">4.7kΩ pull-up resistor</span> between `GP22` (DS18B20 Data) and `3V3`!",
    "gogglesTh": "อย่าลืมปักตัวต้านทานดึงไฟขึ้น <span class=\"hl-th\">4.7kΩ</span> คร่อมระหว่างขา `GP22` กับไฟ `3V3` สำหรับหัววัดอุณหภูมินะคะ!",
    "sim": {
      "labelEn": "Warm Probe vs 30°C Setpoint (20°C – 45°C):",
      "labelTh": "ลองเลื่อนอุณหภูมิจริงเทียบกับค่าตั้ง 30°C (20°C – 45°C):",
      "min": 20,
      "max": 45,
      "init": 34,
      "unit": "°C",
      "cut": 31,
      "op": ">=",
      "btnA": "🔥 Warm Up Probe (35°C → Vent OPEN!)",
      "valA": 35,
      "btnB": "❄️ Cool Down (26°C → Vent CLOSED)",
      "valB": 26,
      "alertTxt": "ABOVE SETPOINT! SG90 Cooling Flap OPEN + Active Halo!",
      "safeTxt": "Below Setpoint • Cooling Flap Closed • Comfy Green"
    },
    "hookupModules": [
      {
        "name": "DS18B20 #8+4.7k",
        "pin": "DATA → GP22",
        "picoPin": "GP22",
        "color": "#f59e0b"
      },
      {
        "name": "SET KNOB #04",
        "pin": "MID → GP26",
        "picoPin": "GP26",
        "color": "#0284c7"
      },
      {
        "name": "SG90+OLED+RING",
        "pin": "GP16, 0/1, 28",
        "picoPin": "GP0/1/16/28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Servo Red &amp; Ring 5V | (–) → GND"
      },
      {
        "cls": "wire-amber",
        "txt": "● DS18B20 (#08 + #02) &amp; KNOB (#04): Probe Data → <span class=\"pin-hl\">GP22</span> (+ 4.7kΩ to 3V3) | Knob → <span class=\"pin-hl\">GP26</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● SERVO, OLED (#11) &amp; RING (#17): Servo → <span class=\"pin-hl\">GP16</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span> | Ring → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Setpoint Range",
        "qEn": "Map knob `0..65535` onto `20.0°C .. 45.0°C` (`20.0 + val * 25.0 / 65535`). What span adds onto `20.0`?",
        "qTh": "ต้องการตั้งอุณหภูมิช่วง `20.0` ถึง `45.0` องศา (กว้าง `25.0` องศา) ต้องคูณด้วยเลขใด?",
        "opts": [
          {
            "v": "25.0",
            "lbl": "25.0",
            "ok": true,
            "en": "Exact! 20.0 + 0 = 20°C min, and 20.0 + 25.0 = 45°C max!",
            "th": "เป๊ะเลยค่ะ! เริ่มต้นที่ 20°C บวกเพิ่มสูงสุด 25°C ได้เพดาน 45°C พอดี"
          },
          {
            "v": "0.0",
            "lbl": "0.0",
            "ok": false,
            "en": "* 0.0 locks setpoint at 20.0°C forever!",
            "th": "คูณ 0 จะหมุนเปลี่ยนค่าเป้าหมายไม่ได้เลยค่ะ"
          },
          {
            "v": "500.0",
            "lbl": "500.0",
            "ok": false,
            "en": "520°C is pizza-oven temperature!",
            "th": "520°C ร้อนระดับเตาอบพิซซ่าเลยค่ะ!"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Upper Hysteresis",
        "qEn": "Open the cooling flap when `temp > set_c + 0.5` AND `not vent_open`! Pick `+ 0.5`:",
        "qTh": "สั่งเปิดบานพับเมื่ออุณหภูมิจริงสูงเกินค่าเป้าหมายบวกเผื่อกันสวิง `+ 0.5` องศา:",
        "opts": [
          {
            "v": "+ 0.5",
            "lbl": "+ 0.5",
            "ok": true,
            "en": "Smart engineering! Waiting for +0.5°C prevents tiny 0.06°C sensor noise from chattering the servo!",
            "th": "วิศวกรรมระบบควบคุมแท้ ๆ เลยค่ะ! บวกเผื่อ 0.5°C ช่วยกันมอเตอร์เปิด-ปิดรัวตอนค่าแกว่งเล็กน้อย"
          },
          {
            "v": "- 99",
            "lbl": "- 99",
            "ok": false,
            "en": "set_c - 99 would open the flap even inside a freezer!",
            "th": "ลบ 99 บานพับจะเปิดค้างตลอดแม้ในช่องแช่แข็งค่ะ"
          },
          {
            "v": "* 100",
            "lbl": "* 100",
            "ok": false,
            "en": "30 * 100 = 3000°C—the flap would never open!",
            "th": "3,000°C ไม่มีทางร้อนถึงแน่นอนค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Servo Stop Brake",
        "qEn": "After spinning the 360° servo for `180 ms` to open/close the flap, send `1500000` ns to brake:",
        "qTh": "หลังหมุนกางบานพับครบ 0.18 วินาที ต้องส่งพัลส์กี่นาโนวินาทีเพื่อเบรกเซอร์โว 360° ให้หยุด?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Yes! 1500000 ns (1.5 ms) holds the flap cleanly in its new position.",
            "th": "ถูกต้องค่ะ! ส่งสัญญาณหยุดนิ่ง 1500000 ns เพื่อคงตำแหน่งบานพับไว้"
          },
          {
            "v": "1800000",
            "lbl": "1800000",
            "ok": false,
            "en": "1800000 ns would keep spinning the flap non-stop!",
            "th": "1800000 ns จะสั่งหมุนต่อไปไม่ยอมหยุดค่ะ"
          },
          {
            "v": "1200000",
            "lbl": "1200000",
            "ok": false,
            "en": "1200000 ns spins full speed in reverse!",
            "th": "1200000 ns จะหมุนถอยหลังไม่หยุดค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, ADC, I2C",
        "en": "Imports Pin, PWM flap servo, ADC setpoint knob, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โว PWM, ปุ่มหมุน ADC และจอ I2C"
      },
      {
        "c": "import onewire, ds18x20, ssd1306, neopixel, time",
        "en": "Imports 1-Wire DS18B20 probe, OLED, and Halo Ring.",
        "th": "นำเข้าไดรเวอร์หัววัดอุณหภูมิ จอภาพ และวงแหวนไฟ"
      },
      {
        "c": "ds = ds18x20.DS18X20(onewire.OneWire(Pin(22))); rom = ds.scan()[0]",
        "en": "Connects to DS18B20 waterproof probe on GP22.",
        "th": "เชื่อมต่อหัววัดสเตนเลสที่ขา GP22"
      },
      {
        "c": "pot = ADC(26); srv = PWM(Pin(16)); srv.freq(50)",
        "en": "Setpoint dial on GP26 and cooling vent servo on GP16.",
        "th": "ปุ่มตั้งอุณหภูมิที่ GP26 และเซอร์โวบานพับที่ GP16"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED thermal status ring on GP28.",
        "th": "วงแหวนไฟบอกสถานะความร้อนที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Thermostat controller screen.",
        "th": "หน้าจอแสดงค่าจริงเทียบกับค่าเป้าหมาย"
      },
      {
        "c": "def flap(us): srv.duty_ns(us*1000); time.sleep_ms(180); srv.duty_ns({{3}})",
        "en": "Moves vent flap for 0.18s then locks neutral brake!",
        "th": "ขยับบานพับ 0.18 วินาทีแล้วเบรกหยุดนิ่ง!",
        "cp": "cp3"
      },
      {
        "c": "vent_open = False",
        "en": "Tracks whether the cooling vent is currently open.",
        "th": "ตัวแปรจำสถานะว่าบานพับเปิดระบายอากาศอยู่หรือไม่"
      },
      {
        "c": "while True:",
        "en": "Closed-loop thermal control cycle!",
        "th": "ลูปควบคุมอุณหภูมิอัตโนมัติแบบวงปิด!"
      },
      {
        "c": "    ds.convert_temp(); time.sleep_ms(750)",
        "en": "Measures high-precision 12-bit Celsius temperature.",
        "th": "อ่านค่าอุณหภูมิจริงความละเอียด 12 บิต"
      },
      {
        "c": "    temp = ds.read_temp(rom)",
        "en": "Gets current process temperature (°C).",
        "th": "รับค่าองศาเซลเซียสปัจจุบัน"
      },
      {
        "c": "    set_c = 20.0 + (pot.read_u16() * {{1}}) / 65535",
        "en": "Reads desired target temperature (20.0–45.0°C) from knob!",
        "th": "คำนวณอุณหภูมิเป้าหมายที่ตั้งจากปุ่มหมุน (20–45°C)!",
        "cp": "cp1"
      },
      {
        "c": "    if temp > set_c {{2}} and not vent_open:",
        "en": "Too warm! Crossed upper hysteresis band → Open cooling flap!",
        "th": "ร้อนเกินค่าเป้าหมาย +0.5°C → สั่งกางบานพับระบายความร้อน!",
        "cp": "cp2"
      },
      {
        "c": "        flap(1800); vent_open = True",
        "en": "Swings vent open and remembers state.",
        "th": "เปิดช่องลมระบายอากาศ"
      },
      {
        "c": "    elif temp < set_c - 0.5 and vent_open:",
        "en": "Cooled safely below lower hysteresis band → Close flap!",
        "th": "เย็นลงต่ำกว่าค่าเป้าหมาย -0.5°C → สั่งพับปิดบานพับเก็บความอุ่น!"
      },
      {
        "c": "        flap(1200); vent_open = False",
        "en": "Swings vent shut smoothly.",
        "th": "ปิดบานพับกลับเข้าที่"
      },
      {
        "c": "    np.fill((90,20,0) if vent_open else (0,55,25)); np.write()",
        "en": "Warm Orange-Red while venting, Comfy Emerald when balanced!",
        "th": "ไฟสีส้มแดงขณะระบายความร้อน และสีเขียวมิ้นต์เมื่ออุณหภูมิสมดุล"
      },
      {
        "c": "    oled.fill(0); oled.text(\"NOW:{:.1f} SET:{:.1f}\".format(temp, set_c), 0, 2)",
        "en": "Displays Process Variable vs Setpoint side-by-side!",
        "th": "โชว์อุณหภูมิจริงคู่กับค่าเป้าหมายบนบรรทัดแรก"
      },
      {
        "c": "    oled.text(\"VENT: \" + (\"OPEN!\" if vent_open else \"CLOSED\"), 0, 18); oled.show()",
        "en": "Shows live mechanical damper state!",
        "th": "แสดงสถานะบานพับเปิดหรือปิด!"
      }
    ],
    "states": {
      "aTop": "BALANCED (NOW < SET)",
      "aScreen": "NOW:27.4 SET:30.0 CLOSED",
      "aEn": "Flap Closed • Mint Ring",
      "aTh": "อุณหภูมิพอดี • บานพับปิดพัก",
      "bTop": "OVERHEAT (NOW > SET+0.5)",
      "bScreen": "NOW:33.8 SET:30.0 OPEN!",
      "bEn": "SG90 Opens Cooling Vent!",
      "bTh": "ร้อนเกินเกณฑ์ • กางบานพับระบายลม!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Use a folded cardboard card (`5 × 4 cm`) taped onto the SG90 horn as your miniature greenhouse roof window!",
        "th": "พับกระดาษแข็งขนาด `5 × 4 ซม.` ติดบนแขนเซอร์โวจำลองเป็นหน้าต่างหลังคาโรงเรือนอัจฉริยะ เห็นจังหวะเปิด-ปิดชัดเจนมากค่ะ"
      },
      {
        "color": "rose",
        "en": "2. `IndexError` on boot? Re-check the `4.7kΩ` resistor bridging `GP22` to `3V3`!",
        "th": "ถ้าขึ้น Error หาหัววัดไม่เจอ ให้เช็กตัวต้านทาน `4.7kΩ` ระหว่างขา `GP22` กับ `3V3` นะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Over-Temp Siren (<span class=\"hl-en\">Box #05</span>) — Sound an emergency alarm if `temp > set_c + 5.0°C`!",
        "th": "พ่วงลำโพง <span class=\"hl-th\">Box #05</span> ส่งเสียงเตือนฉุกเฉินหากความร้อนยังพุ่งเกินค่าตั้งไปมากกว่า 5°C!"
      },
      {
        "color": "green",
        "en": "2. Smart Coaster Mode — Set `set_c = 42.0°C` and let the flap wave a paper \"READY TO DRINK!\" flag when hot cocoa cools down!",
        "th": "ดัดแปลงเป็นที่รองแก้วอัจฉริยะ ชูธงบอกอัตโนมัติเมื่อโกโก้ร้อนเย็นลงถึงอุณหภูมิพร้อมดื่ม!"
      },
      {
        "color": "amber",
        "en": "3. Dual-Probe Differential — Compare ambient air (`ADC(4)`) vs water probe (`DS18B20`)!",
        "th": "วัดเทียบความต่างระหว่างอุณหภูมิอากาศในห้องกับอุณหภูมิน้ำ!"
      }
    ]
  },
  {
    "id": "C-09",
    "level": "Complex",
    "coverPill": "Safe-Cracker Game",
    "titleEn": "Vault Safe-Cracker Dial & Geiger Click Game!",
    "titleTh": "เกมไขรหัสตู้เซฟหมุนวงล้อฟังเสียงคลิกไกเกอร์!",
    "theme": "safe-cracker",
    "oledPreview": "LOCK 1/3 DIAL:47",
    "callout": "CRACK IT!",
    "introEn": "Twist your <span class=\"hl-en\">10K Vault Dial (#04)</span> (`0..99`) while listening to <span class=\"hl-en\">Geiger clicks (#05)</span> and watching <span class=\"hl-en\">hot-or-cold Halo cues (#17)</span>—slam <span class=\"hl-en\">Arcade Dome (#18)</span> to crack all 3 tumblers!",
    "introTh": "ค่อย ๆ หมุน <span class=\"hl-th\">ลูกบิดรหัสตู้เซฟ (#04)</span> (`0..99`) เงี่ยหูฟังจังหวะ <span class=\"hl-th\">เสียงคลิกกลไก (#05)</span> และสังเกตสีไฟร้อน-เย็นบนวงแหวน เมื่อเจอจุดรหัสลับให้ตบ <span class=\"hl-th\">ปุ่มอาเขต (#18)</span> สะเดาะสลักให้ครบทั้ง 3 ชั้น!",
    "buddyEn": "\"The closer `abs(dial - target)` gets to `0`, the hotter the RGB Ring glows and the louder the tumbler clicks—just like cracking a movie bank vault!\"",
    "buddyTh": "\"ยิ่งระยะห่าง `abs(dial - target)` เข้าใกล้ `0` มากเท่าไหร่ ไฟวงแหวนจะยิ่งเปลี่ยนจากสีฟ้าเย็นเป็นสีทองร้อนแรง พร้อมเสียงคลิกสลักดังชัดเหมือนฉากไขเซฟในหนังสายลับ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Absolute Error Metric (`abs`)</span> — Computes proximity distance `err = abs(dial - secret)`.",
        "th": "<span class=\"hl-th\">ค่าสัมบูรณ์ระยะห่างเป้าหมาย</span> คำนวณว่าลูกบิดอยู่ใกล้รหัสลับที่ซ่อนไว้แค่ไหน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Haptic-Audio Detent Clicks</span> — Fires a 2 ms mechanical tick every time `dial` changes integer!",
        "th": "<span class=\"hl-th\">การจำลองเสียงคลิกฟันเฟือง</span> ส่งพัลส์เสียงสั้น 2 ms ทุกครั้งที่หมุนข้ามตัวเลขเหมือนลูกบิดเซฟเหล็กจริง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">3-Stage Tumbler Progression</span> — Generates 3 fresh random targets (`0..99`) every game!",
        "th": "<span class=\"hl-th\">ระบบสลักนิรภัย 3 ชั้นแบบสุ่มใหม่ทุกตา</span> เล่นซ้ำได้ไม่รู้จบ ท้าดวลจับเวลากับคนในบ้านได้เลย!"
      }
    ],
    "parts": [
      "b01",
      "b04",
      "b18",
      "b17",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "Dial #04 + Dome #18",
      "inSub": "หมุนหา + กดสะเดาะ",
      "mcuLabel": "err = |dial - target|",
      "mcuSub": "คำนวณความใกล้สลัก",
      "outLabel": "Ring + Click + OLED",
      "outSub": "ฟ้า→ส้ม→เขียว ปลดเซฟ!",
      "formula": "Crack Tumbler when abs(dial - target) <= 2"
    },
    "conceptEn": "Watch the 12-LED Ring: <span class=\"hl-en\">Ice Blue</span> = far (`>15`), <span class=\"hl-en\">Warm Amber</span> = close (`<=15`), <span class=\"hl-en\"> emerald Green + High Click</span> = right on the sweet spot (`<=2`)—press the Arcade Button NOW!",
    "conceptTh": "สังเกตสีวงแหวนไฟ: <span class=\"hl-th\">สีฟ้า</span> = ยังห่าง (`>15`), <span class=\"hl-th\">สีส้มทอง</span> = เข้าใกล้แล้ว (`<=15`), <span class=\"hl-th\">สีเขียวสดพร้อมเสียงคลิกแหลม</span> = ตรงร่องสลักเป๊ะ (`<=2`) รีบกดปุ่มอาเขตล็อกสลักเลย!",
    "gogglesEn": "Use the smooth blue plastic knob cap on Box #04 so you can dial single numbers `0..99` with safe-cracker precision!",
    "gogglesTh": "สวมหัวหมุนสีน้ำเงินลงบนแกนปุ่มหมุน Box #04 จะช่วยให้ค่อย ๆ บิดหาตัวเลขทีละ `1` หน่วยได้นิ่งเหมือนนักไขเซฟมือฉมัง!",
    "sim": {
      "labelEn": "Turn Safe Dial Toward Hidden Secret #64 (0 – 99):",
      "labelTh": "ลองหมุนลูกบิดตู้เซฟ (0 – 99) เข้าหารหัสลับที่ซ่อนอยู่ที่เลข 64:",
      "min": 0,
      "max": 99,
      "init": 64,
      "unit": "Dial",
      "cut": 62,
      "op": ">=",
      "btnA": "🔓 Sweet Spot! (Dial 64)",
      "valA": 64,
      "btnB": "❄️ Far Away (Dial 18)",
      "valB": 18,
      "alertTxt": "TUMBLER ALIGNED! High Click + Emerald Ring → Press Dome!",
      "safeTxt": "Cold Blue Dial • Keep Turning Slowly..."
    },
    "hookupModules": [
      {
        "name": "SAFE DIAL #04",
        "pin": "MID → GP26",
        "picoPin": "GP26",
        "color": "#0284c7"
      },
      {
        "name": "ARCADE BTN #18",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      },
      {
        "name": "OLED+RING+BUZ",
        "pin": "GP0/1, 28, 15",
        "picoPin": "GP0/1/15/28",
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● VAULT DIAL (#04) &amp; DOME (#18): Knob → <span class=\"pin-hl\">GP26</span> (3V3 &amp; GND) | Arcade Switch → <span class=\"pin-hl\">GP14</span> &amp; GND"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB RING (#17) &amp; BUZZER (#05): Ring DI → <span class=\"pin-hl\">GP28</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 0..99 Dial Scale",
        "qEn": "Scale `pot.read_u16()` into vault numbers `0..99` using `(pot.read_u16() * ...) // 65536`:",
        "qTh": "แปลงค่าลูกบิดเป็นตัวเลขหน้าปัดตู้เซฟ `0..99` (รวม 100 ช่อง) ต้องคูณด้วยเลขใดก่อนหาร 65536?",
        "opts": [
          {
            "v": "100",
            "lbl": "100",
            "ok": true,
            "en": "Exact! 65535 * 100 // 65536 gives clean integers 0 through 99!",
            "th": "ถูกต้องค่ะ! คูณ 100 หารตัดเศษ 65536 จะได้เลขหน้าปัด 0 ถึง 99 ครบทุกช่อง"
          },
          {
            "v": "3",
            "lbl": "3",
            "ok": false,
            "en": "* 3 only gives 0, 1, 2!",
            "th": "คูณ 3 จะได้เลขแค่ 0 ถึง 2 ค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "* 0 freezes the dial at 0!",
            "th": "คูณ 0 หน้าปัดจะค้างที่ 0 ตลอดค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Proximity Distance",
        "qEn": "Which built-in Python function turns both `-4` and `+4` into positive distance `4` (`...(dial - target)`)?",
        "qTh": "ฟังก์ชันใดใน Python ใช้หาค่าสัมบูรณ์ระยะห่าง (`-4` และ `+4` กลายเป็นค่าบวก `4` เท่ากัน)?",
        "opts": [
          {
            "v": "abs",
            "lbl": "abs",
            "ok": true,
            "en": "Yes! abs(dial - target) measures distance equally from the left OR right side!",
            "th": "แม่นมากค่ะ! abs() วัดระยะความใกล้ได้เท่ากันไม่ว่าจะหมุนเข้ามาจากฝั่งซ้ายหรือขวา"
          },
          {
            "v": "str",
            "lbl": "str",
            "ok": false,
            "en": "str() turns numbers into text strings!",
            "th": "str() ใช้แปลงเป็นข้อความ ไม่ใช่ค่าสัมบูรณ์ค่ะ"
          },
          {
            "v": "len",
            "lbl": "len",
            "ok": false,
            "en": "len() counts list length and errors on integers!",
            "th": "len() ใช้กับตัวเลขไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Sweet-Spot Tolerance",
        "qEn": "Unlock the current tumbler when the player presses the button within `err <= 2` numbers of `target`:",
        "qTh": "ให้สะเดาะสลักสำเร็จเมื่อกดปุ่มอาเขตตอนระยะห่าง `err` อยู่ในช่วงความแม่นยำ `<= 2`:",
        "opts": [
          {
            "v": "<= 2",
            "lbl": "<= 2",
            "ok": true,
            "en": "Balanced gameplay! Tight enough to feel rewarding, smooth enough for analog pots!",
            "th": "สมดุลเกมสนุกกำลังดีเลยค่ะ! ท้าทายความนิ่งของมือและไม่โดนสัญญาณแกว่งรบกวน"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "abs() is never < 0—nobody could ever open the vault!",
            "th": "ค่าสัมบูรณ์ไม่ติดลบ ตู้เซฟจะไม่มีวันเปิดออกเลยค่ะ!"
          },
          {
            "v": ">= 90",
            "lbl": ">= 90",
            "ok": false,
            "en": ">= 90 unlocks when you're as FAR away as possible!",
            "th": ">= 90 จะกลายเป็นปลดล็อกตอนหมุนผิดไกลสุดแทนค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, ADC, I2C",
        "en": "Imports Pin, PWM clicker, ADC dial, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงคลิก PWM, ลูกบิด ADC และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, random, time",
        "en": "Imports OLED, Halo Ring, random code generator, and timer.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ ตัวสุ่มรหัสเซฟ และเวลา"
      },
      {
        "c": "pot = ADC(26); btn = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "Vault dial on GP26 and Arcade lock-in button on GP14.",
        "th": "ลูกบิดรหัสที่ GP26 และปุ่มตบปลดสลักที่ GP14"
      },
      {
        "c": "buz = PWM(Pin(15)); np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Mechanical clicker on GP15 and 12-LED Halo on GP28.",
        "th": "ลำโพงเสียงกลไกเซฟ GP15 และไฟบอกความใกล้ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Safe-cracker HUD display.",
        "th": "หน้าจอแสดงสลักตู้เซฟ"
      },
      {
        "c": "code = [random.randint(8, 92) for _ in range(3)]",
        "en": "Generates 3 secret vault numbers (08..92)!",
        "th": "สุ่มรหัสลับตู้เซฟ 3 ชั้นใหม่สด!"
      },
      {
        "c": "stg = 0; prev = -1",
        "en": "Starts on Tumbler 0 (1/3).",
        "th": "เริ่มสะเดาะสลักชั้นแรก (1/3)"
      },
      {
        "c": "while True:",
        "en": "Main safe-cracking loop!",
        "th": "ลูปเกมไขรหัสเซฟ!"
      },
      {
        "c": "    dial = (pot.read_u16() * {{1}}) // 65536",
        "en": "Reads current safe dial number 0..99.",
        "th": "อ่านตัวเลขหน้าปัดลูกบิด 0 ถึง 99",
        "cp": "cp1"
      },
      {
        "c": "    err = {{2}}(dial - code[stg])",
        "en": "Computes distance to current hidden tumbler!",
        "th": "คำนวณระยะห่างจากรหัสลับของสลักชั้นปัจจุบัน!",
        "cp": "cp2"
      },
      {
        "c": "    if dial != prev:",
        "en": "Fires mechanical tick sound each time dial steps 1 tick!",
        "th": "ส่งเสียงคลิกฟันเฟืองทุกครั้งที่หมุนลูกบิดเปลี่ยนตัวเลข!"
      },
      {
        "c": "        buz.freq(1700 if err <= 2 else (950 if err <= 12 else 450))",
        "en": "Higher-pitched metallic click right over the sweet spot!",
        "th": "เสียงคลิกจะแหลมใสเป็นพิเศษเมื่อหมุนตรงร่องสลักลับ!"
      },
      {
        "c": "        buz.duty_u16(22000); time.sleep_ms(6); buz.duty_u16(0); prev = dial",
        "en": "Crisp 6 ms tactile click pulse.",
        "th": "พัลส์เสียงคลิกสั้นคม 6 มิลลิวินาที"
      },
      {
        "c": "    col = (0,85,25) if err <= 2 else ((90,45,0) if err <= 12 else (0,20,75))",
        "en": "Emerald on target, Warm Gold nearby, Cold Blue far!",
        "th": "ไฟสีเขียวเมื่อตรงสลัก สีทองเมื่อเข้าใกล้ และสีฟ้าเมื่อยังอยู่ไกล"
      },
      {
        "c": "    np.fill(col); np.write()",
        "en": "Updates 12-LED Halo cue.",
        "th": "อัปเดตสีไฟใบ้คำตอบบนวงแหวน"
      },
      {
        "c": "    if btn.value() == 0:",
        "en": "Player slams the Arcade Button to test the lock!",
        "th": "ผู้เล่นตบปุ่มอาเขตเพื่อลองปลดสลัก!"
      },
      {
        "c": "        if err {{3}}: stg += 1",
        "en": "Sweet spot hit! Advances to next tumbler!",
        "th": "ตรงร่องสลัก! ปลดล็อกผ่านไปชั้นถัดไปทันที!",
        "cp": "cp3"
      },
      {
        "c": "        else: stg = 0",
        "en": "Wrong spot resets back to Tumbler 1—stay sharp!",
        "th": "ถ้ากดพลาด สลักจะดีดกลับไปเริ่มชั้นที่ 1 ใหม่ ตื่นเต้นสุด ๆ!"
      },
      {
        "c": "        time.sleep_ms(260)",
        "en": "Button debounce.",
        "th": "หน่วงเวลาปุ่มกด"
      },
      {
        "c": "    if stg == 3:",
        "en": "ALL 3 TUMBLERS CRACKED! VAULT OPEN!",
        "th": "ปลดสลักครบทั้ง 3 ชั้น! ตู้เซฟเปิดออกแล้ว!"
      },
      {
        "c": "        oled.fill(0); oled.text(\"VAULT CRACKED!!\", 4, 12); oled.show()",
        "en": "Displays victory banner!",
        "th": "ประกาศชัยชนะเปิดเซฟสำเร็จ!"
      },
      {
        "c": "        for f in (523,659,784,1047): buz.freq(f); buz.duty_u16(26000); time.sleep_ms(130)",
        "en": "Plays 4-note jackpot fanfare!",
        "th": "บรรเลงเพลงแจ็กพอต 4 โน้ต!"
      },
      {
        "c": "        buz.duty_u16(0); time.sleep_ms(2500); code = [random.randint(8,92) for _ in range(3)]; stg = 0",
        "en": "Generates a brand-new 3-number vault code!",
        "th": "สุ่มรหัสลับชุดใหม่พร้อมเล่นรอบต่อไป"
      },
      {
        "c": "    oled.fill(0); oled.text(\"LOCK \" + str(stg+1) + \"/3  [ ? ]\", 4, 2)",
        "en": "Shows current tumbler progress 1/3, 2/3, 3/3.",
        "th": "แสดงลำดับชั้นสลักปัจจุบัน"
      },
      {
        "c": "    oled.text(\"DIAL: {:02d}\".format(dial), 24, 18); oled.show(); time.sleep_ms(25)",
        "en": "Shows big 2-digit safe dial readout!",
        "th": "โชว์ตัวเลขหน้าปัดลูกบิด 2 หลักคมชัด!"
      }
    ],
    "states": {
      "aTop": "HUNTING TUMBLER 2/3",
      "aScreen": "LOCK 2/3 | DIAL: 41",
      "aEn": "Ticks + Hot/Cold Halo",
      "aTh": "ฟังเสียงคลิก + ดูไฟร้อนเย็น",
      "bTop": "ALL 3 LOCKS CRACKED!",
      "bScreen": "VAULT CRACKED!! ♫",
      "bEn": "Jackpot Melody & Reset!",
      "bTh": "เปิดตู้เซฟสำเร็จ • เพลงชัยชนะ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Hardcore Spy Mode! Comment out `np.fill(col)` so you crack the vault by <span class=\"hl-en\">EAR ALONE</span> listening only to the click pitch!",
        "th": "อยากอัปความท้าทายระดับสายลับ? ลองปิดไฟวงแหวนแล้วใช้ <span class=\"hl-th\">หูฟังเสียงคลิกสูง-ต่ำ</span> อย่างเดียวในการไขตู้เซฟดูสิ!"
      },
      {
        "color": "rose",
        "en": "2. Dial jitters between 2 numbers? Hold your fingers steady before tapping the Arcade Dome!",
        "th": "จับหัวหมุนสีน้ำเงินให้นิ่งก่อนกดปุ่มอาเขต จะล็อกสลักได้แม่นยำทุกรอบค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 30-Second Heist Countdown — Add a ticking 30s clock on OLED so players race against time!",
        "th": "เพิ่มเวลานับถอยหลัง 30 วินาทีบนหน้าจอ แข่งกันว่าใครไขเซฟเร็วที่สุดในบ้าน!"
      },
      {
        "color": "green",
        "en": "2. Real Vault Door (<span class=\"hl-en\">SG90 Servo</span>) — Pop open a cardboard treasure chest lid when `stg == 3`!",
        "th": "พ่วง <span class=\"hl-th\">เซอร์โว SG90</span> ให้ดีดฝาหีบสมบัติเปิดออกจริงทันทีที่ไขสลักครบ 3 ชั้น!"
      },
      {
        "color": "amber",
        "en": "3. Tilt Tamper Alarm (<span class=\"hl-en\">Box #09</span>) — Trigger a siren if anyone tries to shake or lift the safe!",
        "th": "ติดเซนเซอร์ <span class=\"hl-th\">Tilt Box #09</span> ร้องไซเรนทันทีถ้ามีคนแอบยกเขย่าตู้เซฟ!"
      }
    ]
  },
  {
    "id": "C-10",
    "level": "Complex",
    "coverPill": "OLED Oscilloscope",
    "titleEn": "Pocket Digital Storage Oscilloscope (DSO)!",
    "titleTh": "ออสซิลโลสโคปดิจิทัลพกพาวาดกราฟคลื่นสัญญาณสดบนจอ OLED!",
    "theme": "oled-scope",
    "oledPreview": "3.3V _|¯|_|¯|_|¯|_ RUN",
    "callout": "WAVEFORM!",
    "introEn": "Transform Pico + <span class=\"hl-en\">OLED (#11)</span> into a real <span class=\"hl-en\">128-Sample Digital Storage Oscilloscope</span> with built-in PWM test wave, <span class=\"hl-en\">Timebase Knob (#04)</span>, and <span class=\"hl-en\">Single-Shot Hold (#03)</span>!",
    "introTh": "เปลี่ยนบอร์ดและหน้าจอ <span class=\"hl-th\">OLED (#11)</span> ให้กลายเป็น <span class=\"hl-th\">เครื่องออสซิลโลสโคปดิจิทัล</span> เครื่องมือระดับห้องแล็บวิศวกรที่วาดรูปร่างคลื่นไฟฟ้า (Waveform) ออกมาเป็นกราฟสด พร้อมปุ่มปรับฐานเวลาและปุ่มแช่แข็งคลื่น!",
    "buddyEn": "\"Multimeters show ONE average voltage number, whereas an Oscilloscope plots Voltage vs Time so you can actually SEE square waves, fader ramps, and button bounces!\"",
    "buddyTh": "\"มัลติมิเตอร์โชว์ค่าโวลต์เฉลี่ยเป็นตัวเลขเดียว แต่ออสซิลโลสโคปวาดกราฟ แรงดันเทียบกับเวลา ทำให้เรามองเห็นรูปร่างคลื่นสี่เหลี่ยม PWM และคลื่นแอนะล็อกได้ด้วยตาเปล่า!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">High-Speed Waveform Capture</span> — Samples 128 voltage points into an array buffer.",
        "th": "<span class=\"hl-th\">การสุ่มเก็บตัวอย่างคลื่นความเร็วสูง</span> อ่านแรงดัน 128 จุดเรียงตามลำดับเวลา"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Rising-Edge Trigger Sync</span> — Waits for LOW→HIGH crossing so waves stand still on screen!",
        "th": "<span class=\"hl-th\">ระบบทริกเกอร์ล็อกขอบคลื่นขาขึ้น</span> ช่วยให้ภาพคลื่นสี่เหลี่ยมนิ่งคมชัดไม่วิ่งส่ายไปมา"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Built-In Calibration Generator</span> — GP15 outputs a `250 Hz` test square wave to probe right away!",
        "th": "<span class=\"hl-th\">เครื่องกำเนิดคลื่นทดสอบในตัว</span> ขา GP15 สร้างคลื่นมาตรฐาน 250 Hz ให้จิ้มวัดดูรูปคลื่นได้ทันที!"
      }
    ],
    "parts": [
      "b01",
      "b11",
      "b04",
      "b20",
      "b03"
    ],
    "concept": {
      "inLabel": "Probe GP26 (0-3.3V)",
      "inSub": "จิ้มวัดคลื่น GP15/Fader",
      "mcuLabel": "Trigger + 128 Pts",
      "mcuSub": "จับขอบคลื่น + เก็บค่า",
      "outLabel": "128×32 OLED Graph",
      "outSub": "วาดรูปคลื่นไฟฟ้าสด!",
      "formula": "y_pixel = 31 - (adc_u16 * 22) // 65536"
    },
    "conceptEn": "Test 1: Jumper `GP26 (Scope Probe)` to `GP15 (Cal Wave)` to see a crisp square wave &amp; twist `Knob #04` to zoom time! Test 2: Move `GP26` to `Slide Fader #20` to draw live mountain waves!",
    "conceptTh": "การทดลองที่ 1: โยงสายวัดจาก `GP26` ไปแตะขา `GP15` จะเห็นคลื่นสี่เหลี่ยม PWM บนจอ หมุนปุ่ม `#04` เพื่อซูมขยายลูกคลื่น! การทดลองที่ 2: ย้ายสาย `GP26` ไปแตะขากลางสไลเดอร์ `#20` แล้วรูดสร้างคลื่นภูเขาตามมือเลย!",
    "gogglesEn": "SAFE PROBE RULE: Only probe signals inside your `0V – 3.3V` Pico breadboard (for 5V signals, probe through a `1kΩ + 2kΩ` divider)!",
    "gogglesTh": "กฎความปลอดภัยสายวัดสโคป: ใช้จิ้มวัดสัญญาณในช่วง `0V – 3.3V` บนบอร์ดทดลอง (หากจะวัดสัญญาณ 5V ให้วัดผ่านตัวแบ่งแรงดัน `1kΩ + 2kΩ` เสมอค่ะ)!",
    "sim": {
      "labelEn": "Adjust Oscilloscope Timebase Zoom (µs/div):",
      "labelTh": "ลองหมุนปุ่มปรับสเกลเวลาแนวนอน (Timebase µs ต่อจุด):",
      "min": 20,
      "max": 400,
      "init": 120,
      "unit": "µs",
      "cut": 180,
      "op": "<=",
      "btnA": "🔍 Zoom In Fast Wave (60 µs)",
      "valA": 60,
      "btnB": "🔭 Wide Slow View (320 µs)",
      "valB": 320,
      "alertTxt": "FAST TIMEBASE (<= 180 µs)! Individual PWM Pulses Visible!",
      "safeTxt": "Wide Timebase (> 180 µs) • Multi-Cycle Wave Train"
    },
    "hookupModules": [
      {
        "name": "PROBE IN (GP26)",
        "pin": "TEST: GP15 / #20",
        "picoPin": "GP26/GP15",
        "color": "#f43f5e"
      },
      {
        "name": "TIME KNOB #04",
        "pin": "MID → GP27",
        "picoPin": "GP27",
        "color": "#f59e0b"
      },
      {
        "name": "HOLD #3 + OLED",
        "pin": "GP14 & GP0/1",
        "picoPin": "GP0/1/14",
        "color": "#2dd4bf"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● SCOPE PROBE &amp; CAL WAVE: Connect a long jumper to <span class=\"pin-hl\">GP26 (Probe)</span> → touch <span class=\"pin-hl\">GP15</span> (250 Hz test wave) or Fader (#20)!"
      },
      {
        "cls": "wire-amber",
        "txt": "● TIMEBASE KNOB (#04) &amp; HOLD BTN (#03): Knob → <span class=\"pin-hl\">GP27</span> (3V3/GND) | Hold Button → <span class=\"pin-hl\">GP14</span> &amp; GND"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED SCREEN (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 50% Square Wave",
        "qEn": "Create a clean 50% duty-cycle calibration square wave on `GP15` using `cal.duty_u16(...)` (half of 65535):",
        "qTh": "สร้างคลื่นสี่เหลี่ยมสมมาตร (HIGH ครึ่งหนึ่ง LOW ครึ่งหนึ่ง) ที่ขา `GP15` ด้วยค่า `duty_u16` เท่าใด?",
        "opts": [
          {
            "v": "32768",
            "lbl": "32768",
            "ok": true,
            "en": "Exact! 32768 / 65536 = 50.0% HIGH and 50.0% LOW square wave!",
            "th": "เป๊ะเลยค่ะ! 32768 คือครึ่งหนึ่งของ 65536 ได้ลูกคลื่นสี่เหลี่ยมกว้างเท่ากันสวยงาม"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 outputs a flat 0V line with no wave!",
            "th": "0 จะได้แค่เส้นตรง 0V ไม่มีลูกคลื่นให้วัดค่ะ"
          },
          {
            "v": "65535",
            "lbl": "65535",
            "ok": false,
            "en": "65535 outputs a flat 3.3V DC line!",
            "th": "65535 จะเป็นไฟตรง 3.3V ค้าง ไม่มีลูกคลื่นค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 128 X-Pixels",
        "qEn": "Capture one ADC reading for every horizontal pixel across our `128`-pixel wide OLED (`range(...)`):",
        "qTh": "เก็บค่าแรงดันให้เต็มความกว้างแนวนอนของหน้าจอ OLED ทั้ง `128` พิกเซล ต้องวนลูป `range(...)` เท่าใด?",
        "opts": [
          {
            "v": "128",
            "lbl": "128",
            "ok": true,
            "en": "Yes! 128 samples maps 1-to-1 across x = 0..127!",
            "th": "ถูกต้องค่ะ! เก็บ 128 จุด วาดเรียงจากซ้ายสุด x=0 ไปขวาสุด x=127 เต็มจอพอดี"
          },
          {
            "v": "4",
            "lbl": "4",
            "ok": false,
            "en": "4 samples would only draw 4 tiny dots on the far left!",
            "th": "4 จุดจะวาดกราฟได้แค่เสี้ยวเดียวทางซ้ายมือค่ะ"
          },
          {
            "v": "1000",
            "lbl": "1000",
            "ok": false,
            "en": "The OLED is only 128 pixels wide!",
            "th": "หน้าจอกว้างเพียง 128 พิกเซลค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Invert Screen Y",
        "qEn": "OLED `y=0` is at the TOP, so `3.3V` should appear HIGH up and `0V` at bottom row `31`: `31 - ...`!",
        "qTh": "พิกัด `y=0` อยู่ขอบบนสุดของจอ เพื่อให้ไฟ `3.3V` วาดอยู่ด้านบนและ `0V` อยู่ด้านล่าง (`31`) ต้องใช้เครื่องหมายใด?",
        "opts": [
          {
            "v": "-",
            "lbl": "31 - y",
            "ok": true,
            "en": "Graphics coordinate mastery! Subtracting from 31 puts 3.3V at the top and 0V on the floor!",
            "th": "เข้าใจพิกัดกราฟิกคอมพิวเตอร์ทะลุปรุโปร่งเลยค่ะ! ลบออกจาก 31 ทำให้แรงดันสูงอยู่ด้านบนถูกต้องตามหลักสโคป"
          },
          {
            "v": "+",
            "lbl": "31 + y",
            "ok": false,
            "en": "31 + y draws off-screen below row 31!",
            "th": "31 + y จะทะลุตกขอบล่างหน้าจอหายไปเลยค่ะ"
          },
          {
            "v": "*",
            "lbl": "31 * y",
            "ok": false,
            "en": "31 * y shoots way off screen!",
            "th": "คูณกันจะหลุดขอบจอไปไกลเลยค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Imports Pin, fast ADC probe, PWM cal generator, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, หัววัด ADC, ตัวสร้างคลื่นทดสอบ PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED graphics driver and microsecond delays.",
        "th": "นำเข้าชุดคำสั่งวาดเส้นกราฟและตัวหน่วงเวลาไมโครวินาที"
      },
      {
        "c": "probe = ADC(26); tknob = ADC(27)",
        "en": "Scope probe input on GP26 and Timebase zoom knob on GP27.",
        "th": "สายวัดสัญญาณสโคปที่ GP26 และปุ่มซูมเวลาที่ GP27"
      },
      {
        "c": "hold = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "RUN / HOLD freeze button on GP14.",
        "th": "ปุ่มกดหยุดแช่แข็งภาพคลื่นที่ขา GP14"
      },
      {
        "c": "cal = PWM(Pin(15)); cal.freq(250); cal.duty_u16({{1}})",
        "en": "Built-in 250 Hz 50% calibration square wave on GP15!",
        "th": "สร้างคลื่นสี่เหลี่ยมมาตรฐาน 250 Hz ที่ขา GP15 ไว้ให้จิ้มทดสอบทันที!",
        "cp": "cp1"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 Digital Storage Oscilloscope screen.",
        "th": "เปิดหน้าจอออสซิลโลสโคป 128×32"
      },
      {
        "c": "buf = [0] * 128; frozen = False",
        "en": "128-point sample memory and freeze state.",
        "th": "หน่วยความจำเก็บจุดคลื่น 128 จุด และสถานะหยุดภาพ"
      },
      {
        "c": "while True:",
        "en": "Main DSO acquisition & display loop!",
        "th": "ลูปสุ่มเก็บสัญญาณและวาดกราฟคลื่นสด!"
      },
      {
        "c": "    if hold.value() == 0: frozen = not frozen; time.sleep_ms(250)",
        "en": "Toggles RUN / HOLD mode when button pressed!",
        "th": "สลับโหมดวาดสด (RUN) กับโหมดหยุดวิเคราะห์คลื่น (HOLD)"
      },
      {
        "c": "    dt = 20 + (tknob.read_u16() * 350) // 65536",
        "en": "Timebase delay per sample (20..370 microseconds).",
        "th": "คำนวณช่วงเวลาห่างแต่ละจุดจากปุ่มหมุน (20..370 µs)"
      },
      {
        "c": "    if not frozen:",
        "en": "Captures fresh waveform when in RUN mode.",
        "th": "เก็บข้อมูลคลื่นชุดใหม่เมื่ออยู่ในโหมด RUN"
      },
      {
        "c": "        for _ in range(300):",
        "en": "Rising-edge trigger wait (locks wave steady!).",
        "th": "รอดักจับจังหวะคลื่นตัดขาขึ้น เพื่อให้ภาพคลื่นนิ่งไม่วิ่งส่าย"
      },
      {
        "c": "            if probe.read_u16() < 20000: break",
        "en": "Finds LOW valley first...",
        "th": "รอจังหวะสัญญาณลงต่ำก่อน"
      },
      {
        "c": "        for _ in range(300):",
        "en": "...then catches the exact upward jump!",
        "th": "แล้วจับจังหวะที่สัญญาณดีดตัวพุ่งขึ้น!"
      },
      {
        "c": "            if probe.read_u16() > 35000: break",
        "en": "Triggered! Start recording 128 samples!",
        "th": "ทริกเกอร์ทำงาน! เริ่มบันทึก 128 จุดทันที!"
      },
      {
        "c": "        for i in range({{2}}): buf[i] = probe.read_u16(); time.sleep_us(dt)",
        "en": "Captures 128 voltage samples spaced by 'dt' µs!",
        "th": "บันทึกแรงดันไฟฟ้า 128 จุดเรียงตามเวลา!",
        "cp": "cp2"
      },
      {
        "c": "    v_now = (buf[0] * 3.3) / 65535; oled.fill(0)",
        "en": "Computes live voltage and clears trace canvas.",
        "th": "คำนวณแรงดันเป็นโวลต์และล้างจอเตรียมวาดเส้นคลื่น"
      },
      {
        "c": "    oled.text(\"{:.1f}V {} {}us\".format(v_now, \"HOLD\" if frozen else \"RUN\", dt), 0, 0)",
        "en": "Top HUD bar: Volts, RUN/HOLD status, and µs/sample!",
        "th": "แถบข้อมูลด้านบน: แรงดันโวลต์, โหมด RUN/HOLD และสเกลเวลา µs!"
      },
      {
        "c": "    prev_y = 31 - (buf[0] * 21) // 65536",
        "en": "Computes starting pixel Y on row 10..31.",
        "th": "คำนวณพิกัดแนวตั้งจุดแรก"
      },
      {
        "c": "    for x in range(1, 128):",
        "en": "Connects all 128 samples into a continuous waveform trace!",
        "th": "ลากเส้นเชื่อมจุดทั้ง 128 จุดเป็นรูปคลื่นต่อเนื่องสวยงาม!"
      },
      {
        "c": "        y = 31 {{3}} (buf[x] * 21) // 65536; oled.line(x-1, prev_y, x, y, 1); prev_y = y",
        "en": "Draws crisp connected vertical edges and ramps!",
        "th": "วาดเส้นกราฟคลื่นคมชัดเหมือนหน้าจอสโคปจริง!",
        "cp": "cp3"
      },
      {
        "c": "    oled.show()",
        "en": "Renders live oscilloscope trace!",
        "th": "แสดงภาพคลื่นไฟฟ้าออกสู่หน้าจอ!"
      }
    ],
    "states": {
      "aTop": "PROBING GP15 (250 Hz)",
      "aScreen": "3.3V RUN 80us _|¯|_|¯|_",
      "aEn": "Crisp Square Wave Locked!",
      "aTh": "เห็นรูปคลื่นสี่เหลี่ยม PWM ชัดเจน!",
      "bTop": "PROBING SLIDE FADER #20",
      "bScreen": "1.8V HOLD 200us /\\__/\\_",
      "bEn": "Frozen Analog Mountain Wave!",
      "bTh": "วาดคลื่นแอนะล็อก + กด HOLD แช่ภาพ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Wave looks flat? Make sure your <span class=\"hl-en\">GP26 Probe jumper</span> is touching `GP15` (our built-in 250 Hz generator) or Fader `#20` middle pin!",
        "th": "ถ้าเส้นกราฟนิ่งเป็นเส้นตรง เช็กว่าปลายสายวัดจากขา <span class=\"hl-th\">GP26</span> เสียบแตะกับขา `GP15` หรือขากลางสไลเดอร์ `#20` แล้วนะคะ"
      },
      {
        "color": "rose",
        "en": "2. Want to inspect switch contact bounce? Touch GP26 to a pushbutton pin (`GP13`) and press rapidly!",
        "th": "อยากเห็นการสั่นของหน้าสัมผัสปุ่มกด? ลองเอาสายวัด GP26 ไปแตะขาปุ่มกดแล้วกดดูคลื่นเด้งสด ๆ ได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Optical Light-Wave Scope (<span class=\"hl-en\">Box #06 LDR</span>) — Probe an LDR divider to see indoor LED bulb flicker waves!",
        "th": "นำสายวัดไปจิ้มวงจรเซนเซอร์แสง <span class=\"hl-th\">LDR Box #06</span> เพื่อส่องดูการกะพริบความถี่สูงของหลอดไฟในห้อง!"
      },
      {
        "color": "green",
        "en": "2. Adjustable Signal Generator — Use <span class=\"hl-en\">Slide Fader #20</span> to sweep `cal.duty_u16()` from 10% to 90% and watch the pulse width stretch live on screen!",
        "th": "ใช้สไลเดอร์ <span class=\"hl-th\">Box #20</span> ปรับความกว้างพัลส์ PWM แล้วดูแท่งคลื่นยืด-หดบนหน้าจอสโคปแบบเห็นภาพ 100%!"
      },
      {
        "color": "amber",
        "en": "3. Min/Max Peak-to-Peak Readout — Compute `vpp = (max(buf) - min(buf)) * 3.3 / 65535`!",
        "th": "เพิ่มการคำนวณค่าแรงดันยอดคลื่นถึงท้องคลื่น (`Vpp`) บนแถบด้านบน!"
      }
    ]
  },
  {
    "id": "C-11",
    "level": "Complex",
    "coverPill": "Factory Sorting Gate",
    "titleEn": "Smart Factory Conveyor Counter & Diverter Gate!",
    "titleTh": "ประตูคัดแยกขนาดชิ้นงานอัตโนมัติจำลองสายพานโรงงานอัจฉริยะ!",
    "theme": "sorting-gate",
    "oledPreview": "TALL:04  SMALL:07",
    "callout": "SORTED!",
    "introEn": "Build a miniature <span class=\"hl-en\">Automated Factory Sorting Line</span>! Slide erasers or LEGO bricks down a cardboard chute past <span class=\"hl-en\">IR Beam (#10)</span> + <span class=\"hl-en\">Height Sonar (#13)</span> so <span class=\"hl-en\">SG90 Servo</span> diverts Tall vs Low items into Bin A or Bin B!",
    "introTh": "จำลอง <span class=\"hl-th\">สายพานคัดแยกสินค้าในโรงงานอัจฉริยะ</span>! ปล่อยชิ้นงานเลโก้หรือยางลบไหลลงรางกระดาษแข็งผ่าน <span class=\"hl-th\">ลำแสงตรวจจับ IR (#10)</span> และ <span class=\"hl-th\">โซนาร์วัดความสูง (#13)</span> สั่งแขนกล <span class=\"hl-th\">เซอร์โว SG90</span> ปัดแยกชิ้นงานสูง-เตี้ยลงตะกร้า A และ B พร้อมนับยอดผลิตบนจอ OLED!",
    "buddyEn": "\"Modern logistics warehouses sort thousands of parcels an hour using this exact 2-step sequence: Optical Trigger (`IR`) → Dimensional Scan (`Sonar`) → Mechanical Diverter (`Servo`)!\"",
    "buddyTh": "\"คลังสินค้าอัตโนมัติระดับโลกคัดแยกพัสดุนับพันชิ้นต่อชั่วโมงด้วยลำดับ 3 ขั้นตอนนี้เป๊ะเลย: ลำแสงตรวจว่าของมาถึง (`IR`) → สแกนวัดขนาด (`Sonar`) → แขนกลปัดคัดแยกเข้าช่อง (`Servo`)!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Event-Triggered Inspection</span> — IR beam triggers sonar measurement at the exact arrival moment.",
        "th": "<span class=\"hl-th\">การสแกนเมื่อชิ้นงานตัดผ่านจุดตรวจ</span> ใช้เซนเซอร์ IR สั่งให้โซนาร์วัดขนาดในจังหวะที่แม่นยำ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Overhead Clearance Math</span> — Overhead sonar at `14 cm` height sees Tall items (`< 10 cm` gap) vs Flat items!",
        "th": "<span class=\"hl-th\">คณิตศาสตร์วัดความสูงจากเพดานราง</span> ถ้าระยะห่างจากเพดานเหลือน้อย แปลว่าเป็นชิ้นงานทรงสูง!"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Live Production Telemetry</span> — Tracks Bin A &amp; Bin B batch counters with RGB lane lights!",
        "th": "<span class=\"hl-th\">ระบบนับยอดการผลิตแยกประเภท</span> บันทึกสถิติชิ้นงานช่อง A และ B แบบเรียลไทม์"
      }
    ],
    "parts": [
      "b01",
      "b10",
      "b13",
      "b02",
      "servo",
      "b11",
      "b12",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "IR Trigger + Sonar",
      "inSub": "ตรวจของ + วัดสูง",
      "mcuLabel": "gap_cm < 10 ?",
      "mcuSub": "แยกชิ้นสูง vs ชิ้นเตี้ย",
      "outLabel": "SG90 Gate + OLED",
      "outSub": "ปัดแยกเข้าช่อง A / B!",
      "formula": "item_height = chute_ceiling (14 cm) - sonar_gap_cm"
    },
    "conceptEn": "Fold a smooth cardboard slide ramp (`8 cm` wide), bridge HC-SR04 overhead pointing DOWN at the ramp (`14 cm` above), place IR sensor at the side wall, and SG90 swinging a cardboard diverter paddle below!",
    "conceptTh": "พับกระดาษแข็งเป็นรางสไลเดอร์กว้าง `8 ซม.` ทำซุ้มสะพานวางโซนาร์ก้มส่องลงมาที่พื้นราง (สูง `14 ซม.`) ติดเซนเซอร์ IR ไว้ขอบราง และวางเซอร์โวติดใบพัดกระดาษคอยสับรางแยกซ้าย-ขวาด้านปลายราง!",
    "gogglesEn": "Measure your bridge ceiling height precisely with your <span class=\"hl-en\">PCB Reference Ruler (#22)</span>!",
    "gogglesTh": "ใช้ไม้บรรทัดวิศวกร <span class=\"hl-th\">Box #22</span> วัดความสูงซุ้มสะพานโซนาร์ให้ได้ `14 ซม.` เป๊ะแบบมือโปร!",
    "sim": {
      "labelEn": "Simulate Overhead Sonar Gap When Parcel Passes (4 – 14 cm):",
      "labelTh": "ลองเลื่อนจำลองช่องว่างใต้ซุ้มโซนาร์เมื่อกล่องไหลผ่าน (ยิ่งค่าน้อย = กล่องยิ่งสูง!):",
      "min": 4,
      "max": 14,
      "init": 7,
      "unit": "cm",
      "cut": 10,
      "op": "<",
      "btnA": "📦 Tall LEGO Block (Gap 6 cm → Bin A!)",
      "valA": 6,
      "btnB": "🪙 Flat Coin / Eraser (Gap 12 cm → Bin B)",
      "valB": 12,
      "alertTxt": "TALL ITEM (Gap < 10 cm)! Gate Swings to BIN A + Cyan LEDs!",
      "safeTxt": "FLAT ITEM (Gap >= 10 cm) • Straight to BIN B + Gold LEDs"
    },
    "hookupModules": [
      {
        "name": "IR #10 + SONAR",
        "pin": "GP17 & GP2/3",
        "picoPin": "GP2/3/17",
        "color": "#0284c7"
      },
      {
        "name": "SG90 GATE",
        "pin": "SIG → GP16",
        "picoPin": "GP16",
        "color": "#ea580c"
      },
      {
        "name": "OLED + STRIP",
        "pin": "GP0/1 & GP28",
        "picoPin": "GP0/1/28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● FACTORY POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Sonar VCC, Servo Red &amp; Strip 5V"
      },
      {
        "cls": "wire-amber",
        "txt": "● SENSORS (#10, #13, #02): IR OUT → <span class=\"pin-hl\">GP17</span> | Sonar Trig → <span class=\"pin-hl\">GP2</span>, Echo → 1kΩ/2kΩ → <span class=\"pin-hl\">GP3</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● GATE &amp; DISPLAY (#11, #12): Servo → <span class=\"pin-hl\">GP16</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span> | RGB Strip → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Parcel Trigger",
        "qEn": "IR obstacle module (#10) pulls `ir.value()` to what digit when a parcel arrives in front of it?",
        "qTh": "เมื่อมีชิ้นงานไหลมาถึงหน้าเซนเซอร์ IR (#10) ขาสัญญาณจะส่งค่าดิจิทัลเลขใดออกมา?",
        "opts": [
          {
            "v": "0",
            "lbl": "== 0",
            "ok": true,
            "en": "Yes! Active-LOW IR trigger fires the exact instant the parcel enters the gate!",
            "th": "ถูกต้องค่ะ! เซนเซอร์ IR ส่งลอจิก 0 ทันทีที่มีชิ้นงานไหลผ่านจุดตรวจ"
          },
          {
            "v": "1",
            "lbl": "== 1",
            "ok": false,
            "en": "1 is the empty conveyor resting state!",
            "th": "เลข 1 คือสถานะรางว่างเปล่าไม่มีชิ้นงานค่ะ"
          },
          {
            "v": "99",
            "lbl": "== 99",
            "ok": false,
            "en": "Digital pins only read 0 or 1!",
            "th": "ขาดิจิทัลอ่านค่าได้แค่ 0 กับ 1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Tall Parcel Check",
        "qEn": "With ceiling at `14 cm`, a tall block leaves a smaller overhead gap (`gap < 10` cm)! Pick `< 10`:",
        "qTh": "เพดานซุ้มสูง `14 ซม.` ถ้าชิ้นงานมีความสูงมาก ช่องว่างที่เหลือด้านบน `gap` จะต้อง <span class=\"hl-th\">น้อยกว่า 10 ซม.</span>:",
        "opts": [
          {
            "v": "< 10",
            "lbl": "< 10",
            "ok": true,
            "en": "Great spatial geometry! 14 cm ceiling - 5 cm tall block = 9 cm gap (< 10 cm → Tall Bin A)!",
            "th": "คิดมิติรูปทรงเก่งมากค่ะ! เพดาน 14 ลบกล่องสูง 5 ซม. เหลือช่องว่าง 9 ซม. (< 10 ซม. คัดเข้าตะกร้า A!)"
          },
          {
            "v": "> 200",
            "lbl": "> 200",
            "ok": false,
            "en": "The ramp floor is only 14 cm away!",
            "th": "พื้นรางอยู่ห่างแค่ 14 ซม. เองค่ะ"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "Sonar distance is never negative!",
            "th": "ระยะทางโซนาร์ไม่ติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Return Gate",
        "qEn": "After swinging left (`1800 µs` for 170 ms) to guide a Tall block into Bin A, swing back (`1200 µs`) and brake at `1500000` ns:",
        "qTh": "หลังสับรางไปช่อง A แล้ว เมื่อชิ้นงานไหลผ่านไป ต้องสั่งเบรกหยุดนิ่งด้วยพัลส์กี่นาโนวินาที?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Clean return-to-home! Keeps the sorting paddle aligned for the next parcel.",
            "th": "แม่นยำค่ะ! พับแขนกั้นกลับเข้าตำแหน่งเดิมแล้วส่ง 1500000 ns ล็อกนิ่งรอชิ้นต่อไป"
          },
          {
            "v": "1900000",
            "lbl": "1900000",
            "ok": false,
            "en": "1900000 ns keeps the motor spinning non-stop!",
            "th": "1900000 ns จะทำให้แขนกั้นหมุนค้างไม่ยอมหยุดค่ะ"
          },
          {
            "v": "50",
            "lbl": "50",
            "ok": false,
            "en": "50 is Hz frequency, not nanosecond pulse width!",
            "th": "50 คือความถี่ Hz ไม่ใช่ค่าพัลส์นาโนวินาทีค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C, time_pulse_us",
        "en": "Imports Pin, PWM gate servo, I2C OLED, and sonar timer.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โวประตูคัดแยก, จอ I2C และตัวจับเวลา"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED counter display, RGB lane strip, and timer.",
        "th": "นำเข้าชุดคำสั่งจอ แถบไฟบอกช่องทาง และเวลา"
      },
      {
        "c": "ir = Pin(17, Pin.IN); trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN)",
        "en": "IR arrival sensor on GP17 and overhead height sonar on GP2/GP3.",
        "th": "เซนเซอร์ตรวจชิ้นงานมาถึงที่ GP17 และโซนาร์วัดความสูงที่ GP2/3"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50); strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "Diverter gate on GP16 and 8-LED factory status bar on GP28.",
        "th": "แขนกลสับรางที่ GP16 และแถบไฟสถานะสายพาน 8 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Factory batch counter OLED.",
        "th": "จอแสดงยอดนับชิ้นงานแยกประเภท"
      },
      {
        "c": "def swing(us): srv.duty_ns(us*1000); time.sleep_ms(170); srv.duty_ns({{3}})",
        "en": "Swings diverter paddle for 0.17s then brakes cleanly!",
        "th": "สับแขนกั้นราง 0.17 วินาทีแล้วเบรกหยุดนิ่ง!",
        "cp": "cp3"
      },
      {
        "c": "tall_a = 0; flat_b = 0",
        "en": "Batch counters for Bin A (Tall) and Bin B (Flat).",
        "th": "ตัวแปรนับยอดผลิตตะกร้า A (ทรงสูง) และตะกร้า B (ทรงแบน)"
      },
      {
        "c": "while True:",
        "en": "Automated factory inspection loop!",
        "th": "ลูปตรวจสอบสายพานอัตโนมัติ!"
      },
      {
        "c": "    if ir.value() == {{1}}:",
        "en": "Parcel arrived at inspection gate!",
        "th": "ตรวจพบชิ้นงานไหลเข้าสู่ซุ้มสแกน!",
        "cp": "cp1"
      },
      {
        "c": "        trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Fires overhead ultrasonic height measurement.",
        "th": "ยิงคลื่นเสียงจากด้านบนลงมาวัดความสูงชิ้นงาน"
      },
      {
        "c": "        t = time_pulse_us(echo, 1, 15000)",
        "en": "Times echo bounce off top of parcel.",
        "th": "จับเวลาเสียงสะท้อนจากหลังชิ้นงาน"
      },
      {
        "c": "        gap = 14 if t < 0 else int((t * 0.0343) / 2)",
        "en": "Calculates overhead gap in cm.",
        "th": "คำนวณระยะช่องว่างจากเพดานซุ้ม"
      },
      {
        "c": "        if gap {{2}}:",
        "en": "Small overhead gap (< 10 cm) = TALL PARCEL → Divert to Bin A!",
        "th": "ช่องว่างเหลือน้อย (< 10 ซม.) แปลว่าเป็นชิ้นงานทรงสูง → สับรางเข้าช่อง A!",
        "cp": "cp2"
      },
      {
        "c": "            tall_a += 1; strip.fill((0, 75, 85)); strip.write()",
        "en": "Increments Bin A count and lights cyan lane!",
        "th": "บวกยอดช่อง A และเปิดไฟสถานะสีฟ้า"
      },
      {
        "c": "            swing(1800); time.sleep_ms(650); swing(1200)",
        "en": "Holds diverter gate across chute for 0.65s, then returns home!",
        "th": "กางแขนปัดชิ้นงานลงตะกร้า A นาน 0.65 วินาที แล้วพับกลับตำแหน่งเดิม"
      },
      {
        "c": "        else:",
        "en": "Large overhead gap (>= 10 cm) = FLAT PARCEL → Straight to Bin B!",
        "th": "ชิ้นงานทรงเตี้ย → ปล่อยไหลตรงเข้าตะกร้า B!"
      },
      {
        "c": "            flat_b += 1; strip.fill((85, 55, 0)); strip.write(); time.sleep_ms(500)",
        "en": "Increments Bin B count and lights gold lane!",
        "th": "บวกยอดช่อง B พร้อมเปิดไฟสถานะสีทอง"
      },
      {
        "c": "    oled.fill(0); oled.text(\"FACTORY SORTER\", 8, 2)",
        "en": "Draws factory dashboard title.",
        "th": "แสดงหัวข้อระบบคัดแยกโรงงาน"
      },
      {
        "c": "    oled.text(\"A(TALL):\" + str(tall_a) + \" B:\" + str(flat_b), 2, 18); oled.show(); time.sleep_ms(40)",
        "en": "Live production totals on OLED!",
        "th": "อัปเดตยอดคัดแยกช่อง A และ B สดบนหน้าจอ!"
      }
    ],
    "states": {
      "aTop": "FLAT COIN (GAP 12 cm)",
      "aScreen": "A(TALL):04  B:08",
      "aEn": "Gate Straight → Bin B",
      "aTh": "ชิ้นงานเตี้ย • ไหลตรงลงช่อง B",
      "bTop": "TALL BLOCK (GAP 6 cm)",
      "bScreen": "A(TALL):05  B:08",
      "bEn": "SG90 Diverts → Bin A!",
      "bTh": "ชิ้นงานสูง • แขนกลปัดลงช่อง A!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Angle your cardboard slide ramp at ~`25°–30°` so LEGO blocks glide smoothly without tumbling too fast!",
        "th": "ตั้งความชันของรางกระดาษแข็งประมาณ `25–30 องศา` เพื่อให้ชิ้นงานไถลลงมาด้วยความเร็วพอดีให้แขนกลสับรางทัน"
      },
      {
        "color": "rose",
        "en": "2. Counts the same parcel twice? Increase `time.sleep_ms(500)` to `800` so the block clears the IR beam completely.",
        "th": "ถ้านับซ้ำ 2 ครั้งต่อชิ้น ให้เพิ่มเวลาหน่วง `500` เป็น `800` มิลลิวินาทีเพื่อรอให้ชิ้นงานไหลพ้นลำแสง IR ก่อนค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Batch Complete Chime (<span class=\"hl-en\">Box #05</span>) — Play a victory jingle whenever Bin A reaches a full box of `10` items!",
        "th": "พ่วงลำโพง <span class=\"hl-th\">Box #05</span> ส่งเสียงแจ้งเตือนเหมือนโรงงานจริงทุกครั้งที่คัดแยกสินค้าครบกล่องละ 10 ชิ้น!"
      },
      {
        "color": "green",
        "en": "2. Emergency Stop Button (<span class=\"hl-en\">Box #18 Arcade Dome</span>) — Big red industrial E-STOP button that pauses the gate instantly!",
        "th": "ต่อปุ่มอาเขตสีแดง <span class=\"hl-th\">Box #18</span> เป็นปุ่มฉุกเฉิน `E-STOP` กดหยุดสายพานโรงงานทันที!"
      },
      {
        "color": "amber",
        "en": "3. 2nd Motor Conveyor Belt (<span class=\"hl-en\">2nd SG90 360°</span>) — Use your second 360° servo to pull a paper belt loop!",
        "th": "นำเซอร์โว 360° ตัวที่ 2 มาทำเป็นลูกกลิ้งหมุนสายพานกระดาษเลื่อนชิ้นงานอัตโนมัติ!"
      }
    ]
  },
  {
    "id": "C-12",
    "level": "Complex",
    "coverPill": "12-Step DJ Sequencer",
    "titleEn": "12-Step Halo Loop DJ Beat Sequencer!",
    "titleTh": "เครื่องสร้างบีตดนตรีลูป 12 จังหวะสไตล์ดีเจซินธิไซเซอร์!",
    "theme": "dj-sequencer",
    "oledPreview": "BPM:165 STEP:08/12",
    "callout": "DROP BEAT!",
    "introEn": "Turn your <span class=\"hl-en\">12-LED RGB Halo Ring (#17)</span> into a spinning <span class=\"hl-en\">12-Step Music Loop Station</span>! Punch Bass, Lead, &amp; Hi-Tone notes live on <span class=\"hl-en\">Keypad (#19)</span>, warp BPM on <span class=\"hl-en\">Slide Fader (#20)</span>, and pitch-bend with <span class=\"hl-en\">Knob (#04)</span>!",
    "introTh": "เปลี่ยน <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> ให้เป็น <span class=\"hl-th\">เครื่องแต่งบีตดนตรีวนลูป 12 จังหวะ</span>! กดบันทึกเสียงเบส เมโลดี้ และเสียงสูงสด ๆ ด้วย <span class=\"hl-th\">แป้นกด (#19)</span> เร่งความเร็ว BPM ด้วย <span class=\"hl-th\">เฟดเดอร์สไลด์ (#20)</span> และดัดคีย์เสียงด้วยปุ่มหมุนเหมือนดีเจมืออาชีพ!",
    "buddyEn": "\"Electronic music producers build songs on step sequencers! As the white playhead spins around LEDs `0..11`, any step you paint Red, Cyan, or Gold fires its synth note automatically every loop!\"",
    "buddyTh": "\"โปรดิวเซอร์เพลงอิเล็กทรอนิกส์สร้างจังหวะเพลงด้วย Step Sequencer! ขณะที่หัวอ่านไฟสีขาววิ่งวนรอบหลอดที่ `0..11` จังหวะไหนที่เรากดระบายสีไว้ก็จะบรรเลงเสียงซินธ์ออกมาเองทุกรอบลูป!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Circular Pattern Array</span> — `seq[0..11]` stores 12 musical steps mapped 1-to-1 onto the Halo Ring.",
        "th": "<span class=\"hl-th\">อาร์เรย์ลูปดนตรีวงกลม 12 จังหวะ</span> จับคู่ข้อมูลโน้ตแต่ละจังหวะเข้ากับหลอดไฟทั้ง 12 ดวงบนวงแหวน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Real-Time Overdubbing</span> — Tap `K1/K2/K3` to record notes onto the moving playhead, `K4` to clear!",
        "th": "<span class=\"hl-th\">การอัดท่อนดนตรีทับสด (Live Overdub)</span> กดเพิ่มจังหวะเบสและเมโลดี้ซ้อนกันได้ทันทีโดยเพลงไม่หยุด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Dual Analog Performance Controls</span> — Fader controls Tempo (`BPM`) while Rotary Knob shifts Pitch!",
        "th": "<span class=\"hl-th\">คันบังคับดีเจแอนะล็อกคู่</span> มือหนึ่งรูดสไลเดอร์เร่งจังหวะ BPM อีกมือหมุนลูกบิดดัดระดับคีย์เสียง!"
      }
    ],
    "parts": [
      "b01",
      "b17",
      "b19",
      "b20",
      "b04",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "4 Pads+Fader+Knob",
      "inSub": "อัดโน้ต+BPM+ดัดคีย์",
      "mcuLabel": "12-Step Loop",
      "mcuSub": "step = (step+1)%12",
      "outLabel": "Halo Ring + Synth",
      "outSub": "ไฟหมุนวน + บีตดนตรี!",
      "formula": "step_ms = 60000 // (bpm * 2)  •  freq = base_hz + pitch_bend"
    },
    "conceptEn": "`K1` paints a <span class=\"hl-en\">Deep Bass Kick (Red)</span>, `K2` paints a <span class=\"hl-en\">Synth Arp Mid (Cyan)</span>, `K3` paints a <span class=\"hl-en\">High Lead Blip (Gold)</span>, and holding `K4` erases steps clean!",
    "conceptTh": "ปุ่ม `K1` วางจังหวะ <span class=\"hl-th\">เบสทุ้ม (ไฟสีแดง)</span>, ปุ่ม `K2` วาง <span class=\"hl-th\">ซินธ์กลาง (ไฟสีฟ้า)</span>, ปุ่ม `K3` วาง <span class=\"hl-th\">โน้ตลีดเสียงสูง (ไฟสีทอง)</span> และกดปุ่ม `K4` ค้างไว้เพื่อลบจังหวะแต่งใหม่ได้ตลอดเวลา!",
    "gogglesEn": "We preload a funky starter beat `[1,0,2,0, 1,0,3,0, 1,0,2,3]` so your DJ station drops a groove the very second it boots!",
    "gogglesTh": "โค้ดใส่จังหวะบีตตั้งต้นสุดมันส์ `[1,0,2,0, 1,0,3,0, 1,0,2,3]` มาให้พร้อมเล่นทันทีที่รัน แล้วกดปุ่มแต่งจังหวะของคุณเองทับลงไปได้เลย!",
    "sim": {
      "labelEn": "Slide DJ Tempo Fader (80 – 260 BPM):",
      "labelTh": "ลองรูดเฟดเดอร์เร่งจังหวะความเร็วเพลง (80 – 260 BPM):",
      "min": 80,
      "max": 260,
      "init": 168,
      "unit": "BPM",
      "cut": 150,
      "op": ">=",
      "btnA": "🎧 EDM Drop Tempo (190 BPM!)",
      "valA": 190,
      "btnB": "🎵 Chill Lo-Fi Groove (96 BPM)",
      "valB": 96,
      "alertTxt": "HIGH-ENERGY DROP (>= 150 BPM)! Halo Spinning Fast!",
      "safeTxt": "Chill Groove Tempo (< 150 BPM) • Smooth 12-Step Loop"
    },
    "hookupModules": [
      {
        "name": "1x4 PADS #19",
        "pin": "K1..4→GP10..13",
        "picoPin": "GP10..13",
        "color": "#f43f5e"
      },
      {
        "name": "FADER #20+KNOB #4",
        "pin": "GP26 & GP27",
        "picoPin": "GP26/27",
        "color": "#0284c7"
      },
      {
        "name": "RING+BUZ+OLED",
        "pin": "GP28, 15, 0/1",
        "picoPin": "GP0/1/15/28",
        "color": "#9333ea"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● DJ PADS (#19): GND → GND | K1 (Bass) → <span class=\"pin-hl\">GP10</span> | K2 (Mid) → <span class=\"pin-hl\">GP11</span> | K3 (Lead) → <span class=\"pin-hl\">GP12</span> | K4 (Clear) → <span class=\"pin-hl\">GP13</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● FADER (#20) &amp; PITCH KNOB (#04): Slide Fader → <span class=\"pin-hl\">GP26</span> | Rotary Knob → <span class=\"pin-hl\">GP27</span> (both powered by 3V3 &amp; GND)"
      },
      {
        "cls": "wire-purple",
        "txt": "● STAGE OUTPUTS: RGB Ring (#17) → <span class=\"pin-hl\">GP28</span> | Buzzer (#05) → <span class=\"pin-hl\">GP15</span> | OLED (#11) → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 12-Step Clock Wrap",
        "qEn": "Wrap playhead `step` around our `12`-LED Halo Ring (`0..11`) using `(step + 1) % ...`:",
        "qTh": "หมุนหัวอ่านจังหวะดนตรีวนรอบวงแหวนไฟ `12` ดวง (`0..11`) ต้องหารเอาเศษด้วยเลขใด?",
        "opts": [
          {
            "v": "12",
            "lbl": "% 12",
            "ok": true,
            "en": "Drop the beat! % 12 loops step 0 → 11 → 0 endlessly in a perfect circle!",
            "th": "จังหวะเป๊ะเลยค่ะ! % 12 จะหมุนหัวอ่านไฟวิ่งวนครบ 12 ดวงเป็นลูปดนตรีไม่รู้จบ"
          },
          {
            "v": "1",
            "lbl": "% 1",
            "ok": false,
            "en": "% 1 stays stuck on LED 0 forever!",
            "th": "% 1 หัวอ่านจะค้างอยู่ที่หลอดแรกดวงเดียวค่ะ"
          },
          {
            "v": "99",
            "lbl": "% 99",
            "ok": false,
            "en": "Index 12..98 would crash np[i] with IndexError!",
            "th": "เกินหลอดที่ 11 จะเกิด IndexError ทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • BPM Tempo Math",
        "qEn": "1 minute = `60000` milliseconds! Convert `bpm` eighth-notes to delay using `60000 // (bpm * 2)`:",
        "qTh": "1 นาทีมี `60,000` มิลลิวินาที แปลงความเร็ว BPM เป็นเวลาต่อครึ่งจังหวะด้วยตัวตั้งเลขใด?",
        "opts": [
          {
            "v": "60000",
            "lbl": "60000",
            "ok": true,
            "en": "Spot-on music math! Higher BPM divides 60,000 into shorter ms = faster beat!",
            "th": "คณิตศาสตร์ดนตรีแม่นยำค่ะ! ยิ่งดัน BPM สูง ตัวหารยิ่งมาก เวลาหน่วงยิ่งสั้น จังหวะจึงเร็วขึ้น"
          },
          {
            "v": "60",
            "lbl": "60",
            "ok": false,
            "en": "60 // 300 = 0 ms—the whole song would blur into ultrasonic noise!",
            "th": "ใช้ 60 หน่วยวินาทีมาหารตรง ๆ จะได้ 0 ms เพลงจะรัวเร็วเกินหูฟังทันค่ะ"
          },
          {
            "v": "1000000",
            "lbl": "1000000",
            "ok": false,
            "en": "1,000,000 ms is 16 minutes per minute—super slow motion!",
            "th": "1 ล้าน ms จังหวะจะช้ายืดเป็นเต่าคลานเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Live Clear Pad",
        "qEn": "When `K4` (`pads[3]`) is held down, erase `seq[step]` back to silence (`0`)!",
        "qTh": "เมื่อกดปุ่มลบจังหวะ `K4` ค้างไว้ ต้องเขียนค่าใดลงใน `seq[step]` เพื่อให้จังหวะนั้นเงียบว่างเปล่า?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Clean live-erasing! Hold K4 for 1 rotation to wipe the canvas and record a fresh beat!",
            "th": "เยี่ยมเลยค่ะ! เลข 0 คือจังหวะว่าง กด K4 ค้าง 1 รอบวงแหวนเพื่อล้างกระดานแต่งบีตใหม่สด ๆ ได้เลย"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "99 isn't in our tone dictionary (0, 1, 2, 3)!",
            "th": "99 ไม่อยู่ในชุดเสียง 0..3 ของเราค่ะ"
          },
          {
            "v": "-5",
            "lbl": "-5",
            "ok": false,
            "en": "Use 0 for an empty silent step!",
            "th": "ต้องใช้เลข 0 แทนจังหวะเงียบค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, ADC, I2C",
        "en": "Imports Pin, PWM synth, dual ADC controls, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ซินธิไซเซอร์ PWM, คันบังคับ ADC คู่ และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED screen, 12-LED Halo Ring, and timer.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ 12 จังหวะ และเวลา"
      },
      {
        "c": "pads = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (10,11,12,13)]",
        "en": "4 live beat pads: K1=Bass, K2=Arp, K3=Lead, K4=Erase!",
        "th": "แป้นกดดีเจ 4 ปุ่ม: K1=เบส, K2=ซินธ์กลาง, K3=โน้ตสูง, K4=ลบจังหวะ!"
      },
      {
        "c": "fader = ADC(26); knob = ADC(27)",
        "en": "BPM Tempo Fader on GP26 and Pitch-Bend Knob on GP27.",
        "th": "สไลเดอร์ความเร็ว BPM ที่ GP26 และปุ่มดัดคีย์เสียงที่ GP27"
      },
      {
        "c": "buz = PWM(Pin(15)); np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Synth voice on GP15 and 12-Step RGB Halo on GP28.",
        "th": "ลำโพงซินธ์ที่ GP15 และวงแหวนไฟแสดงลูป 12 จังหวะที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "DJ BPM & pattern HUD.",
        "th": "จอแสดงความเร็ว BPM และแพตเทิร์นจังหวะ"
      },
      {
        "c": "seq = [1,0,2,0, 1,0,3,0, 1,0,2,3]",
        "en": "Starter 12-step groove (1=Bass, 2=Arp, 3=Lead, 0=Rest)!",
        "th": "จังหวะบีตตั้งต้น 12 สเต็ป เปิดเครื่องปุ๊บมันส์ได้ทันที!"
      },
      {
        "c": "cols = [(0,0,0), (80,0,15), (0,65,80), (85,55,0)]",
        "en": "Step colours: Off, Bass Red, Arp Cyan, Lead Gold!",
        "th": "สีประจำเสียง: ว่าง=มืด, เบส=แดง, ซินธ์=ฟ้า, ลีด=ทอง"
      },
      {
        "c": "freqs = [0, 131, 330, 523]; step = 0",
        "en": "Base synth frequencies (C3 Bass, E4 Arp, C5 Lead).",
        "th": "ความถี่โน้ตหลักของทั้ง 3 เสียงดนตรี"
      },
      {
        "c": "while True:",
        "en": "Main live DJ performance loop!",
        "th": "ลูปบรรเลงบีตดีเจสด!"
      },
      {
        "c": "    bpm = 80 + (fader.read_u16() * 180) // 65536",
        "en": "Slides tempo smoothly from 80 BPM to 260 BPM!",
        "th": "แปลงตำแหน่งสไลเดอร์เป็นความเร็วเพลง 80 ถึง 260 BPM!"
      },
      {
        "c": "    bend = (knob.read_u16() * 240) // 65536",
        "en": "Reads pitch-bend offset (+0..+240 Hz) from knob!",
        "th": "อ่านค่าการหมุนดัดระดับเสียง (+0..+240 Hz)"
      },
      {
        "c": "    for k in range(3):",
        "en": "Checks K1, K2, K3 for live note overdubbing!",
        "th": "เช็กปุ่ม K1..K3 เพื่ออัดเสียงทับลงในจังหวะปัจจุบันสด ๆ!"
      },
      {
        "c": "        if pads[k].value() == 0: seq[step] = k + 1",
        "en": "Paints voice 1, 2, or 3 onto the current step!",
        "th": "บันทึกเสียงที่กดลงในช่องจังหวะที่หัวอ่านกำลังวิ่งผ่าน"
      },
      {
        "c": "    if pads[3].value() == 0: seq[step] = {{3}}",
        "en": "Holding K4 erases steps cleanly back to 0!",
        "th": "กดปุ่ม K4 เพื่อเคลียร์จังหวะนั้นให้ว่าง!",
        "cp": "cp3"
      },
      {
        "c": "    for i in range(12): np[i] = (90,90,90) if i == step else cols[seq[i]]",
        "en": "Draws painted pattern + bright white spinning playhead!",
        "th": "ระบายสีจังหวะทั้ง 12 ช่อง พร้อมหัวอ่านไฟสีขาววิ่งวนรอบวงแหวน!"
      },
      {
        "c": "    np.write(); v = seq[step]",
        "en": "Updates ring and fetches note at current playhead.",
        "th": "แสดงผลวงแหวนไฟและดึงโน้ตของจังหวะปัจจุบัน"
      },
      {
        "c": "    ms = {{2}} // (bpm * 2)",
        "en": "Calculates eighth-note step duration in ms from BPM!",
        "th": "คำนวณความยาวเวลาต่อสเต็ปจากค่า BPM!",
        "cp": "cp2"
      },
      {
        "c": "    if v > 0: buz.freq(freqs[v] + bend); buz.duty_u16(26000)",
        "en": "Fires synth note with live pitch bend!",
        "th": "บรรเลงเสียงซินธ์ผสมลูกเล่นดัดคีย์สด!"
      },
      {
        "c": "    time.sleep_ms(ms // 2); buz.duty_u16(0); time.sleep_ms(ms // 2)",
        "en": "Staccato 50% gate makes every beat punchy and crisp!",
        "th": "ตัดหางเสียงครึ่งจังหวะทำให้บีตกระชับมีมิติเหมือนกลองไฟฟ้า"
      },
      {
        "c": "    oled.fill(0); oled.text(\"DJ BPM:\" + str(bpm) + \" +\" + str(bend) + \"Hz\", 0, 2)",
        "en": "Shows live BPM and Pitch Bend on OLED!",
        "th": "โชว์ความเร็ว BPM และค่าดัดเสียงบนหน้าจอ"
      },
      {
        "c": "    oled.text(\"\".join(str(x) for x in seq), 16, 18); oled.show()",
        "en": "Displays all 12 pattern steps across row 2!",
        "th": "แสดงรหัสแพตเทิร์นทั้ง 12 จังหวะเรียงบนจอ!"
      },
      {
        "c": "    step = (step + 1) % {{1}}",
        "en": "Advances playhead around the 12-LED Halo circle!",
        "th": "ขยับหัวอ่านไปหลอดถัดไปวนครบรอบ 12 จังหวะ!",
        "cp": "cp1"
      }
    ],
    "states": {
      "aTop": "CHILL LO-FI (95 BPM)",
      "aScreen": "DJ BPM:95 | 102010301023",
      "aEn": "Groovy Spinning Halo",
      "aTh": "จังหวะชิลล์ • กดอัดโน้ตสด",
      "bTop": "EDM DROP (220 BPM + BEND!)",
      "bScreen": "DJ BPM:220 +180Hz | 12321323",
      "bEn": "Fast Synth Rave + Light Show!",
      "bTh": "เร่งเฟดเดอร์ + ดัดคีย์มันส์สุดเหวี่ยง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Want to record a brand-new beat from scratch? Hold <span class=\"hl-en\">K4</span> for 2 seconds until the whole ring clears dark, then tap `K1`, `K2`, `K3` in rhythm!",
        "th": "อยากแต่งเพลงเองตั้งแต่ศูนย์? กดปุ่ม <span class=\"hl-th\">K4 ค้างไว้ 2 วินาที</span> ให้หัวอ่านวิ่งลบไฟจนว่างทั้งวง แล้วเคาะจังหวะใหม่ตามใจชอบเลย!"
      },
      {
        "color": "rose",
        "en": "2. Upgrade stage volume by wiring your <span class=\"hl-en\">8Ω 2W Magnetic Speaker (#21)</span> through a `100Ω` series resistor (#02) on GP15!",
        "th": "อยากได้เสียงซินธ์แน่นขึ้น? ลองต่อลำโพงแม่เหล็ก <span class=\"hl-th\">8Ω 2W (#21)</span> ผ่านตัวต้านทานอนุกรม `100Ω` เข้าขา GP15 ดูสิคะ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Extra Stage Light Bar (<span class=\"hl-en\">Box #12 RGB Strip</span>) — Pulse the 8-LED strip in sync whenever a Bass Kick (`v == 1`) hits!",
        "th": "พ่วงแถบไฟ <span class=\"hl-th\">Box #12</span> ให้กระพริบเข้าจังหวะทุกครั้งที่เสียงกระเดื่องเบส (`v == 1`) ดังขึ้น!"
      },
      {
        "color": "green",
        "en": "2. Drop Freeze Stutter (<span class=\"hl-en\">Box #18 Arcade Dome</span>) — Hold the big Arcade Button to repeat the current step rapidly like a club DJ beat-roll!",
        "th": "ต่อปุ่มอาเขต <span class=\"hl-th\">Box #18</span> กดค้างเพื่อรัวจังหวะซ้ำ (Beat Roll) ก่อนเข้าท่อนฮุกเหมือนดีเจคอนเสิร์ต!"
      },
      {
        "color": "amber",
        "en": "3. Optical Theremin Filter (<span class=\"hl-en\">Box #06 LDR</span>) — Wave your hand over the LDR to bend synth pitch in mid-air while the beat loops!",
        "th": "ใช้เซนเซอร์แสง <span class=\"hl-th\">LDR Box #06</span> โบกมือกลางอากาศดัดคีย์เสียงซินธ์ไปพร้อมกับบีตที่กำลังวนลูป!"
      }
    ]
  },
  {
    "id": "C-13",
    "level": "Complex",
    "coverPill": "PIR + Sonar Sentry",
    "titleEn": "PIR + Sonar Smart Wake-Up Sentry Turret!",
    "titleTh": "ป้อมยามอัจฉริยะตื่นอัตโนมัติด้วย PIR พร้อมหันโซนาร์ล็อกเป้า!",
    "theme": "beacon-radar",
    "oledPreview": "WAKE! LOCK: 24 cm",
    "callout": "LOCK ON!",
    "introEn": "Engineer an energy-saving <span class=\"hl-en\">2-Stage Smart Sentry Turret</span>! Your system sleeps quietly at 0 mA motor load until <span class=\"hl-en\">PIR Motion (#07)</span> senses warm body heat, then wakes <span class=\"hl-en\">SG90 + Sonar (#13)</span> to sweep Left/Center/Right and lock onto the closest target!",
    "introTh": "ออกแบบวิศวกรรม <span class=\"hl-th\">ป้อมยามประหยัดพลังงาน 2 ขั้นตอน</span>! ระบบจะหลับเงียบกินไฟต่ำสุดจนกว่า <span class=\"hl-th\">เซนเซอร์ความร้อน PIR (#07)</span> จะตรวจพบคนเดินเข้ามา จึงปลุก <span class=\"hl-th\">เซอร์โวและโซนาร์ (#13)</span> กวาดสแกน 3 ทิศทางเพื่อหันล็อกระยะเป้าหมายที่ใกล้ที่สุด!",
    "buddyEn": "\"Battery-powered wildlife cameras and Mars rovers use this exact Wake-on-Motion architecture: a tiny microamp PIR sensor wakes up power-hungry motors & radars ONLY when needed!\"",
    "buddyTh": "\"กล้องดักถ่ายสัตว์ป่าและยานสำรวจดาวอังคารใช้สถาปัตยกรรมปลุกเมื่อมีความเคลื่อนไหว (Wake-on-Motion) แบบนี้เลย: ให้เซนเซอร์กินไฟต่ำเฝ้ายาม แล้วค่อยปลุกมอเตอร์และเรดาร์เฉพาะตอนมีเหตุการณ์จริง!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Hierarchical Sensor Fusion</span> — Passive IR (`#07`) wakes active Ultrasonic Sonar (`#13`).",
        "th": "<span class=\"hl-th\">การผสานเซนเซอร์แบบลำดับขั้น</span> ใช้เซนเซอร์พาสซีฟปลุกเรดาร์แอกทีฟช่วยยืดอายุแบตเตอรี่หลายเท่า"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">3-Sector Minimum Argmin Search</span> — Scans Left, Center, Right and aims back at `min(dists)`!",
        "th": "<span class=\"hl-th\">อัลกอริทึมหาทิศทางใกล้สุด</span> สแกนเทียบ 3 มุมแล้วหันหัวป้อมกลับไปล็อกมุมที่มีระยะใกล้ที่สุด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Directional Halo Spotlight</span> — Lights the exact Halo arc (`Left/Top/Right`) facing the visitor!",
        "th": "<span class=\"hl-th\">ไฟสปอตไลต์ชี้ทิศผู้มาเยือน</span> สว่างเฉพาะซีกของวงแหวนไฟที่ตรงกับมุมเป้าหมาย!"
      }
    ],
    "parts": [
      "b01",
      "b07",
      "b13",
      "b02",
      "servo",
      "b17",
      "b11",
      "b16"
    ],
    "concept": {
      "inLabel": "PIR #07 → Sonar #13",
      "inSub": "จับความร้อน → วัดระยะ",
      "mcuLabel": "best = min(L,C,R)",
      "mcuSub": "เลือกมุมเป้าใกล้สุด",
      "outLabel": "SG90 + Halo Arc",
      "outSub": "หันล็อกเป้า + ไฟชี้ทิศ!",
      "formula": "Sleep (PIR=0) → Wake (PIR=1) → Scan [L, C, R] → Lock Min!"
    },
    "conceptEn": "Walk past your desk—PIR (#07) wakes the sleeping `( - _ - )` OLED into `( O _ O ) SCANNING!`, sweeps the sonar turret across 3 sectors, and points straight at you!",
    "conceptTh": "ลองเดินผ่านหน้าโต๊ะ เซนเซอร์ PIR จะปลุกหน้าจอจากหลับ `( - _ - )` ให้ตื่นขึ้นกวาดป้อมโซนาร์ 3 มุม ซ้าย-กลาง-ขวา แล้วหันกลับมาจ้องล็อกระยะที่คุณยืนอยู่เป๊ะ!",
    "gogglesEn": "Leave slack in the 4 HC-SR04 jumper wires and keep the `1kΩ + 2kΩ` voltage divider on `Echo → GP3`!",
    "gogglesTh": "เผื่อความยาวสายไฟของหัวโซนาร์ให้หย่อนพอหมุนซ้าย-ขวาได้คล่อง และคงตัวต้านทาน `1kΩ + 2kΩ` ที่ขา `GP3` เสมอค่ะ!",
    "sim": {
      "labelEn": "Simulate Target Distance Found During Wake Sweep (8 – 80 cm):",
      "labelTh": "ลองเลื่อนจำลองระยะเป้าหมายที่ป้อมยามสแกนเจอหลังตื่น (8 – 80 ซม.):",
      "min": 8,
      "max": 80,
      "init": 22,
      "unit": "cm",
      "cut": 35,
      "op": "<=",
      "btnA": "🚶 Visitor Close! (18 cm)",
      "valA": 18,
      "btnB": "💤 Room Empty (75 cm)",
      "valB": 75,
      "alertTxt": "PIR WAKE + TARGET LOCKED (<= 35 cm)! Spotlight Arc Active!",
      "safeTxt": "Low-Power Sleep Standby • 0 mA Servo Draw"
    },
    "hookupModules": [
      {
        "name": "PIR #7 + SONAR",
        "pin": "GP17 & GP2/3",
        "picoPin": "GP2/3/17",
        "color": "#0284c7"
      },
      {
        "name": "SG90 TURRET",
        "pin": "SIG → GP16",
        "picoPin": "GP16",
        "color": "#ea580c"
      },
      {
        "name": "OLED + RING #17",
        "pin": "GP0/1 & GP28",
        "picoPin": "GP0/1/28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, PIR VCC, Sonar VCC &amp; Servo Red"
      },
      {
        "cls": "wire-amber",
        "txt": "● PIR (#07) &amp; SONAR (#13 + #02): PIR OUT → <span class=\"pin-hl\">GP17</span> | Trig → <span class=\"pin-hl\">GP2</span>, Echo → 1kΩ/2kΩ → <span class=\"pin-hl\">GP3</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● TURRET, RING (#17) &amp; OLED (#11): Servo → <span class=\"pin-hl\">GP16</span> | Ring → <span class=\"pin-hl\">GP28</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • PIR Wake Signal",
        "qEn": "HC-SR505 PIR outputs `1` (3.3V HIGH) when body motion enters view. Wake when `pir.value() == ...`:",
        "qTh": "เมื่อมีคนเดินผ่านหน้าเซนเซอร์ PIR ขาสัญญาณจะส่งค่าใดเพื่อปลุกป้อมยามให้ตื่น?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Yes! PIR = 1 wakes the sentry from low-power sleep!",
            "th": "ถูกต้องค่ะ! PIR ส่งลอจิก 1 ทันทีที่ตรวจพบรังสีความร้อนเคลื่อนไหว"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 is the empty-room sleep state!",
            "th": "0 คือสถานะห้องว่างตอนป้อมยามหลับพักค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "Digital pins only read 0 or 1!",
            "th": "ขาดิจิทัลอ่านค่าได้แค่ 0 กับ 1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Closest Sector",
        "qEn": "Given `d = [left_cm, mid_cm, right_cm]`, which function finds the <span class=\"hl-en\">closest</span> distance `best = ...(d)`?",
        "qTh": "จากลิสต์ระยะทาง 3 ทิศ `d` ต้องใช้ฟังก์ชันใดเพื่อหาเป้าหมายที่อยู่ <span class=\"hl-th\">ใกล้ที่สุด</span>?",
        "opts": [
          {
            "v": "min",
            "lbl": "min",
            "ok": true,
            "en": "Target acquired! min(d) picks the smallest cm reading (closest visitor)!",
            "th": "ล็อกเป้าแม่นยำค่ะ! min(d) เลือกระยะทางที่น้อยที่สุดซึ่งคือจุดที่คนยืนอยู่ใกล้สุด"
          },
          {
            "v": "max",
            "lbl": "max",
            "ok": false,
            "en": "max(d) would aim at the empty back wall instead of the visitor!",
            "th": "max(d) จะหันไปมองกำแพงไกลสุดแทนคนค่ะ"
          },
          {
            "v": "len",
            "lbl": "len",
            "ok": false,
            "en": "len(d) is always 3!",
            "th": "len(d) จะได้จำนวนสมาชิกคือ 3 เสมอค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Turret Brake",
        "qEn": "Inside `turn(us, ms)`, stop the 360° servo after `ms` milliseconds with `srv.duty_ns(...)`:",
        "qTh": "ในฟังก์ชัน `turn` หลังหมุนหัวป้อมครบเวลาแล้ว ต้องส่งพัลส์กี่นาโนวินาทีเพื่อเบรกหยุดล็อกเป้า?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Rock steady! 1,500,000 ns holds the turret locked on target.",
            "th": "ถูกต้องค่ะ! 1500000 ns หยุดมอเตอร์ให้นิ่งล็อกเป้าหมาย"
          },
          {
            "v": "1800000",
            "lbl": "1800000",
            "ok": false,
            "en": "1800000 ns keeps spinning forever!",
            "th": "1800000 ns ป้อมจะหมุนติ้วไม่ยอมหยุดค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Use 1500000 ns standard neutral pulse!",
            "th": "ใช้สัญญาณกลางมาตรฐาน 1500000 ns ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C, time_pulse_us",
        "en": "Imports Pin, PWM servo, I2C OLED, and sonar timer.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โว PWM, จอ I2C และตัวจับเวลาโซนาร์"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Halo Ring, and delays.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ 12 ดวง และเวลา"
      },
      {
        "c": "pir = Pin(17, Pin.IN); trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN)",
        "en": "PIR wake sensor on GP17 and Sonar on GP2/GP3.",
        "th": "เซนเซอร์ปลุก PIR ที่ GP17 และโซนาร์วัดระยะที่ GP2/3"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50); np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Turret servo on GP16 and 12-LED spotlight halo on GP28.",
        "th": "เซอร์โวป้อมเรดาร์ที่ GP16 และไฟสปอตไลต์วงแหวนที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Sentry HUD OLED.",
        "th": "หน้าจอแสดงสถานะป้อมยาม"
      },
      {
        "c": "def turn(us, ms): srv.duty_ns(us*1000); time.sleep_ms(ms); srv.duty_ns({{3}})",
        "en": "Pans turret for 'ms' and locks neutral brake!",
        "th": "หันหัวป้อมตามเวลาที่กำหนดแล้วเบรกหยุดนิ่ง!",
        "cp": "cp3"
      },
      {
        "c": "def ping():",
        "en": "Measures ultrasonic distance in cm.",
        "th": "ฟังก์ชันยิงโซนาร์วัดระยะเป็นซม."
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "10 µs sonar trigger.",
        "th": "ส่งพัลส์ยิงคลื่นเสียง 10 µs"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 22000); return 99 if t < 0 else int((t*0.0343)/2)",
        "en": "Returns distance cm (or 99 if open).",
        "th": "คำนวณระยะทางซม."
      },
      {
        "c": "while True:",
        "en": "2-Stage Sleep / Wake Sentry loop!",
        "th": "ลูปเฝ้ายาม 2 ขั้นตอน หลับประหยัดไฟ / ตื่นสแกนเป้า!"
      },
      {
        "c": "    if pir.value() == {{1}}:",
        "en": "STAGE 1 TRIGGERED! Motion detected → Wake turret!",
        "th": "ขั้นที่ 1 ทำงาน! พบความเคลื่อนไหว → ปลุกป้อมโซนาร์ตื่นทันที!",
        "cp": "cp1"
      },
      {
        "c": "        oled.fill(0); oled.text(\"(O_O) SCANNING!\", 4, 12); oled.show()",
        "en": "Opens wide sentry eyes on OLED!",
        "th": "ลืมตาโตเริ่มสแกนพื้นที่!"
      },
      {
        "c": "        turn(1250, 200); dL = ping()",
        "en": "Pans Left and pings Left distance.",
        "th": "หันซ้ายแล้ววัดระยะโซนซ้าย"
      },
      {
        "c": "        turn(1750, 200); dC = ping()",
        "en": "Pans Center and pings Center distance.",
        "th": "หันกลางแล้ววัดระยะโซนกลาง"
      },
      {
        "c": "        turn(1750, 200); dR = ping(); turn(1250, 200)",
        "en": "Pans Right, pings Right, and returns Center.",
        "th": "หันขวาวัดระยะโซนขวา แล้วกลับมาตั้งหลักตรงกลาง"
      },
      {
        "c": "        d = [dL, dC, dR]; best = {{2}}(d); sec = d.index(best)",
        "en": "Finds closest target sector (0=LEFT, 1=CENTER, 2=RIGHT)!",
        "th": "คำนวณหาทิศทางที่เป้าหมายอยู่ใกล้ที่สุด!",
        "cp": "cp2"
      },
      {
        "c": "        NAMES = [\"LEFT\", \"CENTER\", \"RIGHT\"]; ARCS = [(8,9,10), (11,0,1), (2,3,4)]",
        "en": "Maps sector to name and 3 directional Halo LEDs.",
        "th": "จับคู่ทิศทางเข้ากับกลุ่มหลอดไฟสปอตไลต์บนวงแหวน"
      },
      {
        "c": "        np.fill((0,0,0))",
        "en": "Clears ring before aiming spotlight.",
        "th": "ล้างไฟก่อนเปิดสปอตไลต์ชี้ทิศ"
      },
      {
        "c": "        for p in ARCS[sec]: np[p] = (95, 30, 0)",
        "en": "Lights bright orange-gold spotlight toward visitor!",
        "th": "ส่องไฟสีส้มทองชี้ไปทางทิศที่ผู้มาเยือนยืนอยู่!"
      },
      {
        "c": "        np.write(); oled.fill(0); oled.text(\"LOCK: \" + NAMES[sec], 14, 2)",
        "en": "Displays locked sector direction!",
        "th": "โชว์ทิศที่ล็อกเป้าสำเร็จ"
      },
      {
        "c": "        oled.text(\"DIST: \" + str(best) + \" cm\", 14, 18); oled.show(); time.sleep_ms(2200)",
        "en": "Holds target lock readout for 2.2 seconds!",
        "th": "แสดงระยะห่างเป้าหมายค้างไว้ 2.2 วินาที!"
      },
      {
        "c": "    else:",
        "en": "Room quiet—enter zero-motor Eco Sleep!",
        "th": "เมื่อห้องสงบ กลับเข้าโหมดหลับประหยัดพลังงาน!"
      },
      {
        "c": "        np.fill((0, 8, 6)); np.write(); oled.fill(0); oled.text(\"(-_-) ECO SLEEP\", 4, 12); oled.show()",
        "en": "Soft breathing standby face.",
        "th": "ขึ้นหน้าหลับพักผ่อนกินไฟต่ำสุด"
      },
      {
        "c": "        time.sleep_ms(200)",
        "en": "Low-power polling interval.",
        "th": "รอตรวจความเคลื่อนไหวรอบถัดไป"
      }
    ],
    "states": {
      "aTop": "EMPTY ROOM (PIR = 0)",
      "aScreen": "(-_-) ECO SLEEP",
      "aEn": "0 mA Motor • Calm Mint",
      "aTh": "หลับประหยัดไฟ • มอเตอร์พัก",
      "bTop": "VISITOR ENTERS (PIR = 1)",
      "bScreen": "LOCK: LEFT | DIST: 22 cm",
      "bEn": "3-Sector Sweep & Spotlight!",
      "bTh": "ตื่นกวาดโซนาร์ • ไฟชี้ทิศเป้า!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Give <span class=\"hl-en\">HC-SR505 PIR (#07)</span> 10 seconds to stabilize after turning on the 4×AA battery switch!",
        "th": "หลังเปิดสวิตช์รางถ่าน รอประมาณ 10 วินาทีให้เซนเซอร์ <span class=\"hl-th\">PIR (#07)</span> ปรับสมดุลอุณหภูมิห้องก่อนนะคะ"
      },
      {
        "color": "rose",
        "en": "2. Turret drifts off center after many sweeps? Fine-tune return `200` ms to `190` or `210` ms so CW and CCW match 1:1!",
        "th": "หากหันซ้าย-ขวาหลายรอบแล้วจุดกลางเคลื่อนเล็กน้อย ปรับเวลาขากลับจาก `200` เป็น `190` หรือ `210` ms ให้สมดุลได้เลยค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Voice Greeting Sentry (<span class=\"hl-en\">Box #21 MP3</span>) — Speak `\"Target locked on left sector!\"` out the 8Ω speaker!",
        "th": "พ่วงลำโพง <span class=\"hl-th\">MP3 Box #21</span> ให้พูดทักทายบอกทิศทางผู้มาเยือนเป็นเสียงพูดจริง!"
      },
      {
        "color": "green",
        "en": "2. Manual Override Button (<span class=\"hl-en\">Box #18</span>) — Press the Arcade Button to trigger an immediate 3-sector sweep anytime!",
        "th": "ต่อปุ่มอาเขตไว้กดสั่งสแกน 3 ทิศทางแบบแมนนวลได้ทันทีที่ต้องการ!"
      },
      {
        "color": "amber",
        "en": "3. Visitor Log Counter — Count total wake events while you're away from your desk!",
        "th": "บันทึกจำนวนครั้งที่มีคนเดินผ่านโต๊ะระหว่างไม่อยู่ห้อง!"
      }
    ]
  },
  {
    "id": "C-14",
    "level": "Complex",
    "coverPill": "Talking Voice Temp",
    "titleEn": "Talking MP3 Voice Thermometer & Drink Butler!",
    "titleTh": "เครื่องวัดอุณหภูมิพูดรายงานผลด้วยเสียง MP3 ออกลำโพงจริง!",
    "theme": "talking-temp",
    "oledPreview": "41.5C -> SPEAK #02!",
    "callout": "SPEAKING!",
    "introEn": "Combine <span class=\"hl-en\">DS18B20 Waterproof Probe (#08)</span> + <span class=\"hl-en\">DFPlayer Mini MP3 &amp; 8Ω Speaker (#21)</span> + <span class=\"hl-en\">Arcade Button (#18)</span> into an assistive <span class=\"hl-en\">Talking Drink Butler</span> that announces temperature zones out loud!",
    "introTh": "ผสานหัววัดกันน้ำ <span class=\"hl-th\">DS18B20 (#08)</span> เข้ากับชุดเครื่องเล่นเสียง <span class=\"hl-th\">MP3 และลำโพง 8Ω (#21)</span> เพียงจุ่มวัดแก้วเครื่องดื่มแล้วกด <span class=\"hl-th\">ปุ่มอาเขต (#18)</span> เครื่องจะพูดรายงานด้วยเสียงจริงทันทีว่าน้ำเย็นจัด อุ่นกำลังดี หรือร้อนเกินไป!",
    "buddyEn": "\"Assistive medical thermometers and smart kitchen gadgets help elders and visually impaired users by turning sensor numbers into clear spoken voice alerts!\"",
    "buddyTh": "\"เทอร์โมมิเตอร์ทางการแพทย์และเครื่องครัวอัจฉริยะเพื่อผู้สูงอายุหรือผู้พิการทางสายตา ใช้วิธีแปลงตัวเลขเซนเซอร์ให้เป็นเสียงพูดชัดเจนเพื่อป้องกันอันตรายจากน้ำร้อนลวก!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Dual-Protocol Orchestration</span> — Bridges `1-Wire` (`GP22`) input directly to `UART` (`GP8`) audio!",
        "th": "<span class=\"hl-th\">การประสานงาน 2 โปรโตคอลดิจิทัล</span> อ่านค่าความร้อนผ่าน `1-Wire` แล้วสั่งเล่นเสียงพูดผ่าน `UART`"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">4-Tier Voice Classification</span> — Selects Track 1 (`Ice <15°C`), Track 2 (`Room 15–36°C`), Track 3 (`Perfect Warm 36–46°C`), Track 4 (`Caution Hot >46°C`)!",
        "th": "<span class=\"hl-th\">ระบบคัดแยกเสียงพากย์ 4 ระดับ</span> เลือกไฟล์เสียงพูดให้ตรงกับช่วงอุณหภูมิเครื่องดื่มอัตโนมัติ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Synchronized Visual Halo</span> — Matches RGB Ring colour to the spoken voice announcement!",
        "th": "<span class=\"hl-th\">แสงสีประสานเสียงพูด</span> เปลี่ยนสีไฟวงแหวน 12 ดวงควบคู่ไปกับประโยคที่ลำโพงกำลังพูด!"
      }
    ],
    "parts": [
      "b01",
      "b08",
      "b02",
      "b21",
      "b18",
      "b11",
      "b17"
    ],
    "concept": {
      "inLabel": "DS18B20 + Btn #18",
      "inSub": "จุ่มวัดน้ำ + กดถาม",
      "mcuLabel": "1-Wire → UART1",
      "mcuSub": "เลือกไฟล์เสียง 1..4",
      "outLabel": "8Ω Speaker + OLED",
      "outSub": "พูดบอกผล + ไฟสี!",
      "formula": "0001=Ice • 0002=Cool • 0003=Warm Sip • 0004=Too Hot!"
    },
    "conceptEn": "Record 4 fun voice MP3s on your phone/PC (`0001.mp3`: *\"Brrr! Ice cold!\"*, `0002.mp3`: *\"Refreshing room temperature!\"*, `0003.mp3`: *\"Perfect warm drink, enjoy!\"*, `0004.mp3`: *\"Warning! Too hot to sip!\"*) onto microSD!",
    "conceptTh": "อัดเสียงพากย์สนุก ๆ ของตัวเอง 4 ไฟล์ลงการ์ด microSD (`0001.mp3`: *\"เย็นเจี๊ยบชื่นใจ!\"*, `0002.mp3`: *\"อุณหภูมิปกติพร้อมดื่มค่ะ\"*, `0003.mp3`: *\"อุ่นกำลังดีจิบได้เลย!\"*, `0004.mp3`: *\"ระวังร้อนนะคะ เป่าก่อนดื่ม!\"*)!",
    "gogglesEn": "Include BOTH key resistors from Box #02: `4.7kΩ` pull-up on `GP22` (DS18B20) AND `1kΩ` series hum-filter on `GP8 → DFPlayer RX`!",
    "gogglesTh": "ใช้ตัวต้านทานจาก Box #02 ครบทั้ง 2 จุด: `4.7kΩ` ดึงไฟขึ้นที่ขา `GP22` ของหัววัด และ `1kΩ` คั่นสาย `GP8 → RX` เพื่อให้เสียงพูดใสกิ๊งไร้เสียงรบกวน!",
    "sim": {
      "labelEn": "Dip Talking Probe & Press Speak Button (0°C – 65°C):",
      "labelTh": "ลองเลื่อนอุณหภูมิแก้วน้ำแล้วฟังว่าพ่อบ้านอัจฉริยะจะเลือกพูดแทร็กไหน:",
      "min": 0,
      "max": 65,
      "init": 41,
      "unit": "°C",
      "cut": 46,
      "op": ">",
      "btnA": "☕ Piping Hot Tea (54°C → Track #4!)",
      "valA": 54,
      "btnB": "🍵 Perfect Warm Cocoa (41°C → Track #3)",
      "valB": 41,
      "alertTxt": "SPEAKING 0004.mp3 (> 46°C)! 'Caution! Too Hot!' + Red Ring!",
      "safeTxt": "SPEAKING 0001–0003.mp3 (<= 46°C) • Safe Drink Temp!"
    },
    "hookupModules": [
      {
        "name": "DS18B20 #8+4.7k",
        "pin": "DATA → GP22",
        "picoPin": "GP22",
        "color": "#f59e0b"
      },
      {
        "name": "MP3 + SPK #21",
        "pin": "RX ← GP8 (1kΩ)",
        "picoPin": "GP8",
        "color": "#0284c7"
      },
      {
        "name": "BTN #18+OLED+RING",
        "pin": "GP14, 0/1, 28",
        "picoPin": "GP0/1/14/28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● DS18B20 (#08 + #02): Red → <span class=\"pin-hl\">3V3</span> | Black → GND | Data → <span class=\"pin-hl\">GP22</span> (+ <span class=\"hl-en\">4.7kΩ</span> pull-up to 3V3)"
      },
      {
        "cls": "wire-line",
        "txt": "● DFPLAYER MP3 (#21 + #02): VCC → <span class=\"pin-hl\">VBUS (5V)</span> | GND → GND | RX ← <span class=\"hl-en\">1kΩ</span> ← <span class=\"pin-hl\">GP8</span> | SPK_1/2 → 8Ω Speaker"
      },
      {
        "cls": "wire-green",
        "txt": "● BUTTON (#18), OLED (#11) &amp; RING (#17): Button → <span class=\"pin-hl\">GP14</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span> | Ring → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Set Voice Volume",
        "qEn": "DFPlayer command `0x06` sets speaker volume (`0..30`). Send crisp loud level `24` on startup:",
        "qTh": "ตั้งระดับความดังเสียงพูดตอนเปิดเครื่อง (`ช่วง 0..30`) ที่ความดังชัดเจนระดับ `24`:",
        "opts": [
          {
            "v": "24",
            "lbl": "24",
            "ok": true,
            "en": "Clear room-filling voice volume without distortion!",
            "th": "ความดังระดับ 24 ชัดแจ๋วกำลังดี ไม่แตกพร่าค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Volume 0 mutes the speaker completely!",
            "th": "ระดับ 0 ลำโพงจะเงียบไม่ได้ยินเสียงพูดเลยค่ะ"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "DFPlayer max volume is 30!",
            "th": "ชิป MP3 รับค่าความดังสูงสุดที่ 30 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Caution Hot Cut",
        "qEn": "Pick Track `4` (*\"Caution! Too Hot!\"*) whenever drink temperature `t > 46` °C:",
        "qTh": "ให้เลือกเล่นไฟล์เสียงเตือนน้ำร้อนจัด (แทร็ก `4`) เมื่ออุณหภูมิ `t` สูงกว่า `46` องศา:",
        "opts": [
          {
            "v": "> 46",
            "lbl": "> 46",
            "ok": true,
            "en": "Smart burn-prevention! Warns before sipping scalding hot drinks!",
            "th": "ช่วยเตือนป้องกันน้ำร้อนลวกปากได้อย่างปลอดภัยค่ะ!"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "< 0°C is solid frozen ice!",
            "th": "ต่ำกว่า 0°C คือน้ำแข็ง ไม่ใช่น้ำร้อนค่ะ"
          },
          {
            "v": "== -99",
            "lbl": "== -99",
            "ok": false,
            "en": "Water on your desk is never -99°C!",
            "th": "ไม่มีทางติดลบถึง -99°C ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Play Voice Cmd",
        "qEn": "When the user presses the Arcade Button (`btn.value() == 0`), send DFPlayer Play-Track command `0x03`:",
        "qTh": "เมื่อกดปุ่มอาเขตให้พูดรายงานผล ต้องส่งรหัสคำสั่งเล่นแทร็ก `0x03` ไปที่โมดูล MP3:",
        "opts": [
          {
            "v": "0x03",
            "lbl": "0x03",
            "ok": true,
            "en": "Spot on! df_cmd(0x03, trk) speaks the matching voice clip out the 8Ω speaker!",
            "th": "ถูกต้องค่ะ! คำสั่ง 0x03 สั่งเล่นไฟล์เสียงพูดตามโซนอุณหภูมิทันที"
          },
          {
            "v": "0x00",
            "lbl": "0x00",
            "ok": false,
            "en": "0x00 does not trigger playback!",
            "th": "0x00 ไม่ใช่คำสั่งเล่นไฟล์เสียงค่ะ"
          },
          {
            "v": "0x06",
            "lbl": "0x06",
            "ok": false,
            "en": "0x06 changes volume instead of playing a track!",
            "th": "0x06 เป็นคำสั่งปรับเสียง ไม่ใช่คำสั่งเริ่มพูดค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, UART, I2C",
        "en": "Imports Pin, UART1 voice bus, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, พอร์ตเสียง UART1 และจอ I2C"
      },
      {
        "c": "import onewire, ds18x20, ssd1306, neopixel, time",
        "en": "Imports 1-Wire probe, OLED, and Halo Ring.",
        "th": "นำเข้าไดรเวอร์หัววัดอุณหภูมิ จอภาพ และวงแหวนไฟ"
      },
      {
        "c": "ds = ds18x20.DS18X20(onewire.OneWire(Pin(22))); rom = ds.scan()[0]",
        "en": "Waterproof temperature probe on GP22.",
        "th": "เชื่อมต่อหัววัดสเตนเลสที่ขา GP22"
      },
      {
        "c": "uart = UART(1, baudrate=9600, tx=Pin(8), rx=Pin(9))",
        "en": "9600-baud UART1 talking to DFPlayer Mini on GP8.",
        "th": "เปิดช่องสื่อสารสั่งชิปเสียง MP3 ที่ขา GP8"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP); np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Speak button on GP14 and 12-LED Halo on GP28.",
        "th": "ปุ่มกดถามอุณหภูมิที่ GP14 และวงแหวนไฟ 12 ดวง GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Drink butler OLED screen.",
        "th": "หน้าจอแสดงองศาและคำแนะนำ"
      },
      {
        "c": "def df_cmd(c, p): uart.write(bytes([0x7E,0xFF,0x06,c,0,p>>8,p&0xFF,0xEF]))",
        "en": "Sends 8-byte binary packet to DFPlayer Mini.",
        "th": "ฟังก์ชันส่งแพ็กเก็ตคำสั่งไปที่โมดูล MP3"
      },
      {
        "c": "time.sleep_ms(500); df_cmd(0x06, {{1}})",
        "en": "Sets clear voice volume (24/30) after SD boot!",
        "th": "ตั้งระดับความดังลำโพงที่ 24 หลังอ่านการ์ดพร้อมใช้งาน!",
        "cp": "cp1"
      },
      {
        "c": "TAGS = [\"\", \"ICE COLD!\", \"COOL OK\", \"PERFECT SIP\", \"TOO HOT!!\"]",
        "en": "Labels matching voice tracks 0001..0004.mp3!",
        "th": "ข้อความสถานะคู่กับไฟล์เสียงพูด 1..4"
      },
      {
        "c": "COLS = [(0,0,0),(0,55,95),(0,75,30),(90,55,0),(95,0,10)]",
        "en": "Halo colours for Ice, Cool, Warm, and Hot!",
        "th": "สีไฟวงแหวนประจำแต่ละระดับความร้อน"
      },
      {
        "c": "while True:",
        "en": "Live measure + press-to-speak loop!",
        "th": "ลูปวัดอุณหภูมิสดและรอกดปุ่มสั่งพูด!"
      },
      {
        "c": "    ds.convert_temp(); time.sleep_ms(750); t = ds.read_temp(rom)",
        "en": "Reads exact liquid temperature in °C.",
        "th": "อ่านค่าองศาเซลเซียสปัจจุบัน"
      },
      {
        "c": "    trk = 1 if t < 15 else (4 if t {{2}} else (3 if t >= 36 else 2))",
        "en": "Classifies temperature into Voice Track 1, 2, 3, or 4!",
        "th": "คัดแยกช่วงอุณหภูมิเข้าสู่ไฟล์เสียงพูดแทร็ก 1, 2, 3 หรือ 4!",
        "cp": "cp2"
      },
      {
        "c": "    np.fill(COLS[trk]); np.write(); oled.fill(0)",
        "en": "Updates thermal halo colour.",
        "th": "แสดงสีไฟวงแหวนตามระดับความร้อน"
      },
      {
        "c": "    oled.text(\"{:.1f}C \".format(t) + TAGS[trk], 0, 2)",
        "en": "Shows °C and zone label on top row.",
        "th": "โชว์ตัวเลข °C คู่กับคำแนะนำบนหน้าจอ"
      },
      {
        "c": "    oled.text(\"PRESS BTN: SPEAK\", 0, 18); oled.show()",
        "en": "Invites user to press Arcade Dome for voice report.",
        "th": "แจ้งว่ากดปุ่มอาเขตเพื่อให้พูดรายงานผลได้ทันที"
      },
      {
        "c": "    if btn.value() == 0:",
        "en": "Button pressed! Announce out loud!",
        "th": "กดปุ่มแล้ว! สั่งพูดรายงานผลออกลำโพง!"
      },
      {
        "c": "        df_cmd({{3}}, trk); time.sleep_ms(1200)",
        "en": "Plays spoken voice MP3 #1..#4!",
        "th": "เล่นไฟล์เสียงพากย์ MP3 ที่ตรงกับอุณหภูมิน้ำ!",
        "cp": "cp3"
      }
    ],
    "states": {
      "aTop": "WARM COCOA (41.5°C)",
      "aScreen": "41.5C PERFECT SIP ♪ #03",
      "aEn": "Gold Ring + Warm Voice!",
      "aTh": "ไฟสีทอง • พูดบอกอุ่นพร้อมดื่ม!",
      "bTop": "BOILING TEA (56.0°C)",
      "bScreen": "56.0C TOO HOT!! ♪ #04",
      "bEn": "Red Ring + Caution Voice!",
      "bTh": "ไฟสีแดง • เสียงพูดเตือนระวังร้อน!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Remember FAT32 microSD naming: `0001.mp3` (Ice), `0002.mp3` (Cool), `0003.mp3` (Warm), `0004.mp3` (Hot)!",
        "th": "ตั้งชื่อไฟล์เสียงพากย์ในการ์ด microSD เรียงเป็น `0001.mp3` ถึง `0004.mp3` ให้ตรงกับทั้ง 4 โซนนะคะ"
      },
      {
        "color": "rose",
        "en": "2. Only dip the stainless steel tip into drinks—keep the breadboard &amp; speaker dry!",
        "th": "จุ่มเฉพาะปลายแท่งสเตนเลสลงในแก้วน้ำ ระวังอย่าให้น้ำกระเด็นโดนลำโพงและบอร์ดนะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Auto-Speak When Ready — Automatically speak *\"Your tea is ready to drink!\"* the moment hot tea cools from `>50°C` down into `42°C`!",
        "th": "ตั้งโหมดเฝ้าแก้วชา พูดเรียกเจ้าของแก้วอัตโนมัติทันทีที่ชาร้อนเย็นลงแตะ `42°C`!"
      },
      {
        "color": "green",
        "en": "2. Bilingual Voice Toggle (<span class=\"hl-en\">Box #03</span>) — Store Thai clips in `0001–0004.mp3` and English clips in `0005–0008.mp3` (`trk + 4`)!",
        "th": "เพิ่มปุ่มสลับภาษาเสียงพากย์ ไทย (`แทร็ก 1–4`) กับ อังกฤษ (`แทร็ก 5–8`)!"
      },
      {
        "color": "amber",
        "en": "3. Volume Knob (<span class=\"hl-en\">Box #04</span>) — Add live voice volume control via ADC(26)!",
        "th": "เพิ่มปุ่มหมุนปรับระดับเสียงพูดได้ตามต้องการ!"
      }
    ]
  },
  {
    "id": "C-15",
    "level": "Complex",
    "coverPill": "F1 Grand Prix Timer",
    "titleEn": "Grand Prix F1 Start Gantry & IR Lap Timer!",
    "titleTh": "ซุ้มไฟปล่อยตัว F1 และลำแสงจับเวลาต่อรอบสนามแข่งรถ!",
    "theme": "ir-lap-race",
    "oledPreview": "LAP 3: 2.418s BEST!",
    "callout": "LIGHTS OUT!",
    "introEn": "Build a full <span class=\"hl-en\">Formula-1 Race Control Gantry</span>! Press <span class=\"hl-en\">Arcade Button (#18)</span> for the dramatic 5-Red-Lights-Out start sequence on <span class=\"hl-en\">Halo Ring (#17)</span>, then clock every toy-car lap to `0.001s` with <span class=\"hl-en\">IR Beam (#10)</span> and track `BEST LAP` on OLED!",
    "introTh": "สร้างซุ้มควบคุมสนามแข่งรถ <span class=\"hl-th\">Formula-1 เต็มระบบ</span>! กด <span class=\"hl-th\">ปุ่มอาเขต (#18)</span> เริ่มสัญญาณไฟแดง 5 ดวงเรียงดับปล่อยตัว (`Lights Out and Away We Go!`) บน <span class=\"hl-th\">วงแหวนไฟ (#17)</span> แล้วใช้ <span class=\"hl-th\">ลำแสง IR (#10)</span> จับเวลาต่อรอบละเอียด `0.001 วินาที` พร้อมบันทึกสถิติ `BEST LAP`!",
    "buddyEn": "\"Official FIA Formula-1 start lights light 5 red pairs 1 second apart, then wait a RANDOM pause before all lights go out at once—testing pure driver reaction!\"",
    "buddyTh": "\"ไฟปล่อยตัวแข่งรถ Formula-1 ของจริงจะจุดไฟแดงเรียง 5 คู่ห่างกันวินาทีละคู่ แล้วสุ่มหน่วงเวลาสั้น ๆ ก่อนดับไฟทั้งหมดพร้อมกันพรึ่บเดียว เพื่อวัดปฏิกิริยานักแข่ง!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">FIA 5-Stage Start Sequence</span> — Lights pairs `(0,1)..(8,9)` red + random blackout GO!",
        "th": "<span class=\"hl-th\">ลำดับไฟปล่อยตัวมาตรฐาน F1</span> จุดไฟแดง 5 จังหวะพร้อมสุ่มจังหวะดับไฟปล่อยรถออกตัว"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Millisecond Lap Telemetry</span> — `ticks_diff()` clocks each circuit pass to `0.001 s`!",
        "th": "<span class=\"hl-th\">ระบบจับเวลาต่อรอบระดับพันละวินาที</span> วัดความเร็วแต่ละรอบละเอียดถึงทศนิยม 3 ตำแหน่ง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Purple Sector / Personal Best</span> — Flashes purple-green Halo whenever a new `best_ms` record is set!",
        "th": "<span class=\"hl-th\">ไฟม่วงฉลองสถิติเวลาดีที่สุด (Fastest Lap)</span> สว่างแจ้งเตือนทันทีที่ทำลายสถิติรอบเร็วสุด!"
      }
    ],
    "parts": [
      "b01",
      "b10",
      "b17",
      "b18",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "Start #18 + IR #10",
      "inSub": "ปล่อยตัว + ตัดเส้นชัย",
      "mcuLabel": "Lap & Best ms",
      "mcuSub": "เทียบสถิติ Fastest Lap",
      "outLabel": "F1 Halo + OLED",
      "outSub": "ไฟ 5 ดวง + เวลา 0.001s!",
      "formula": "lap_ms = ticks_diff(now, t_lap)  •  best = min(best, lap_ms)"
    },
    "conceptEn": "Arch a cardboard Grand Prix bridge over your Hot Wheels / slot-car track with the 12-LED Halo facing the driver and IR sensor (#10) aimed at track level!",
    "conceptTh": "ทำซุ้มสะพานโค้งคร่อมรางรถแข่ง Hot Wheels ติดวงแหวนไฟ 12 ดวงไว้ด้านบนซุ้มเป็นไฟปล่อยตัว และติดเซนเซอร์ IR (#10) ไว้ข้างรางระดับตัวรถเพื่อตัดเส้นชัยทุกรอบ!",
    "gogglesEn": "A `600 ms` minimum lap lockout (`if lap_ms > 600`) prevents a long toy car's front &amp; rear wheels from double-triggering the same lap!",
    "gogglesTh": "โค้ดใส่ตัวกรองขั้นต่ำ `600 ms` ต่อรอบ ป้องกันกรณีล้อหน้าและล้อหลังของรถคันเดียวกันตัดลำแสงซ้ำในรอบเดียวอย่างชาญฉลาด!",
    "sim": {
      "labelEn": "Simulate Race Car Lap Time vs 2500 ms Track Record:",
      "labelTh": "ลองจำลองเวลาวิ่งต่อรอบเทียบกับสถิติสนาม 2,500 ms (2.500 วินาที):",
      "min": 1200,
      "max": 5000,
      "init": 2180,
      "unit": "ms",
      "cut": 2500,
      "op": "<",
      "btnA": "🏎️ Purple Fastest Lap! (1940 ms)",
      "valA": 1940,
      "btnB": "🏁 Standard Lap (3200 ms)",
      "valB": 3200,
      "alertTxt": "NEW FASTEST LAP (< 2.500s)! Purple F1 Halo + Fanfare!",
      "safeTxt": "Lap Completed Cleanly • Keep Pushing for Track Record!"
    },
    "hookupModules": [
      {
        "name": "START BTN #18",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      },
      {
        "name": "IR FINISH #10",
        "pin": "OUT → GP16",
        "picoPin": "GP16",
        "color": "#0284c7"
      },
      {
        "name": "RING+OLED+BUZ",
        "pin": "GP28, 0/1, 15",
        "picoPin": "GP0/1/15/28",
        "color": "#a855f7"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● START BUTTON (#18) &amp; IR GATE (#10): Button → <span class=\"pin-hl\">GP14</span> &amp; GND | IR OUT → <span class=\"pin-hl\">GP16</span> (3V3/GND)"
      },
      {
        "cls": "wire-purple",
        "txt": "● F1 GANTRY RING (#17) &amp; HORN (#05): Ring DI → <span class=\"pin-hl\">GP28</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● RACE TIMING OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 5 F1 Light Pairs",
        "qEn": "Count out `5` F1 red light stages (`0, 1, 2, 3, 4`) before blackout GO using `range(...)`:",
        "qTh": "ไฟปล่อยตัวมาตรฐาน Formula-1 มีกี่จังหวะก่อนดับไฟออกตัว (`range(...)`)?",
        "opts": [
          {
            "v": "5",
            "lbl": "5",
            "ok": true,
            "en": "Lights 1.. 2.. 3.. 4.. 5.. and LIGHTS OUT AND AWAY WE GO!",
            "th": "ถูกต้องตามกติกา F1 เป๊ะค่ะ! ไฟแดงเรียงครบ 5 จังหวะก่อนดับปล่อยตัว"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "range(0) skips the entire countdown!",
            "th": "ใส่ 0 จะไม่มีไฟนับถอยหลังปล่อยตัวเลยค่ะ"
          },
          {
            "v": "50",
            "lbl": "50",
            "ok": false,
            "en": "50 stages would exceed our 12-LED ring!",
            "th": "50 จังหวะเกินจำนวนหลอดบนวงแหวนค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Debounce Car Body",
        "qEn": "Ignore double-triggers shorter than `600` ms (`if ms > ...:`) so one car = one clean lap:",
        "qTh": "กรองสัญญาณซ้ำที่สั้นกว่า `600` มิลลิวินาที เพื่อไม่ให้นับหัวรถและท้ายรถคันเดิมเป็น 2 รอบ:",
        "opts": [
          {
            "v": "600",
            "lbl": "600",
            "ok": true,
            "en": "Clean race telemetry! Gives the car 0.6s to clear the finish beam.",
            "th": "เยี่ยมเลยค่ะ! เว้นระยะ 0.6 วินาทีให้ตัวรถวิ่งพ้นลำแสงทั้งคันอย่างแม่นยำ"
          },
          {
            "v": "999999",
            "lbl": "999999",
            "ok": false,
            "en": "999,999 ms is 16 minutes—no lap would ever count!",
            "th": "นานถึง 16 นาที จะไม่นับรอบให้เลยค่ะ"
          },
          {
            "v": "-10",
            "lbl": "-10",
            "ok": false,
            "en": "ms > -10 lets instant 1-ms bounce count bogus laps!",
            "th": "-10 จะกันสัญญาณซ้ำไม่ได้เลยค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Fastest Lap Record",
        "qEn": "Check if the new lap beat the all-time track record (`if ms < ...:`):",
        "qTh": "เช็กว่ารอบล่าสุดทำเวลาเร็วกว่าสถิติเดิม (`best`) หรือไม่ด้วยเงื่อนไข `if ms < ...`:",
        "opts": [
          {
            "v": "best",
            "lbl": "best",
            "ok": true,
            "en": "PURPLE SECTOR! Faster lap means fewer milliseconds (< best)!",
            "th": "ทุบสถิติสนามค่ะ! ในการแข่งรถ เวลาน้อยกว่า `best` แปลว่าวิ่งเร็วกว่าเดิม!"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Lap time is never < 0 ms!",
            "th": "เวลาต่อรอบไม่มีทางติดลบค่ะ"
          },
          {
            "v": "laps",
            "lbl": "laps",
            "ok": false,
            "en": "laps is the lap count (1, 2, 3), not best time in ms!",
            "th": "ต้องเทียบกับตัวแปรสถิติเวลา `best` ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM race horn, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงแตรปล่อยตัว PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, random, time",
        "en": "Imports OLED, 12-LED F1 gantry, random pause, and timer.",
        "th": "นำเข้าจอภาพ วงแหวนซุ้มไฟ ตัวสุ่มเวลาดับไฟ และนาฬิกา"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP); ir = Pin(16, Pin.IN)",
        "en": "Race start button on GP14 and IR finish line on GP16.",
        "th": "ปุ่มเริ่มปล่อยตัวที่ GP14 และลำแสงเส้นชัยที่ GP16"
      },
      {
        "c": "buz = PWM(Pin(15)); np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Gantry horn on GP15 and 12-LED F1 start lights on GP28.",
        "th": "ลำโพงสัญญาณที่ GP15 และไฟปล่อยตัว 12 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "0.001s race telemetry screen.",
        "th": "จอแสดงเวลาต่อรอบและสถิติ Fastest Lap"
      },
      {
        "c": "laps = 0; best = 999999; t0 = 0; racing = False; oled.text(\"PRESS F1 START!\", 4, 12); oled.show()",
        "en": "Waits on grid for Race Director button!",
        "th": "รอสัญญาณกดปุ่มเริ่มการแข่งขันบนกริดสตาร์ต!"
      },
      {
        "c": "while True:",
        "en": "Grand Prix race control loop!",
        "th": "ลูปควบคุมการแข่งขัน Grand Prix!"
      },
      {
        "c": "    if btn.value() == 0:",
        "en": "Starts official 5-Red-Light F1 sequence!",
        "th": "เริ่มลำดับสัญญาณไฟแดง 5 ดวงแบบ Formula-1!"
      },
      {
        "c": "        np.fill((0,0,0)); laps = 0",
        "en": "Clears gantry and lap counter.",
        "th": "ล้างไฟซุ้มและเริ่มนับรอบใหม่"
      },
      {
        "c": "        for i in range({{1}}):",
        "en": "Lights 5 red pairs one second apart!",
        "th": "จุดไฟสีแดงเพิ่มทีละคู่ครบ 5 จังหวะ!",
        "cp": "cp1"
      },
      {
        "c": "            np[i*2] = (95,0,0); np[i*2+1] = (95,0,0); np.write()",
        "en": "Illuminates next red pair.",
        "th": "เปิดไฟแดงคู่ถัดไป"
      },
      {
        "c": "            buz.freq(660); buz.duty_u16(24000); time.sleep_ms(140); buz.duty_u16(0); time.sleep_ms(760)",
        "en": "F1 countdown beep every 0.9s.",
        "th": "เสียงบี๊บนับจังหวะไฟแดง"
      },
      {
        "c": "        time.sleep_ms(random.randint(500, 1800))",
        "en": "Random FIA hold before LIGHTS OUT!",
        "th": "สุ่มหน่วงเวลาลุ้นระทึกก่อนดับไฟปล่อยตัว!"
      },
      {
        "c": "        np.fill((0,90,20)); np.write(); buz.freq(1320); buz.duty_u16(28000)",
        "en": "GO!! Green flag flash + high race horn!",
        "th": "ออกตัวได้!! ไฟเขียวสว่างพร้อมเสียงสัญญาณ GO!"
      },
      {
        "c": "        t0 = time.ticks_ms(); racing = True; oled.fill(0); oled.text(\"GO! GO! GO!!\", 16, 12); oled.show()",
        "en": "Starts millisecond lap clock t0!",
        "th": "เริ่มจับเวลามิลลิวินาทีทันที!"
      },
      {
        "c": "        time.sleep_ms(350); buz.duty_u16(0)",
        "en": "Ends start horn.",
        "th": "ปิดเสียงแตรปล่อยตัว"
      },
      {
        "c": "    if racing and ir.value() == 0:",
        "en": "Race car crossed the IR finish beam!",
        "th": "รถแข่งวิ่งตัดลำแสงเข้าเส้นชัย!"
      },
      {
        "c": "        now = time.ticks_ms(); ms = time.ticks_diff(now, t0)",
        "en": "Computes exact lap duration in milliseconds.",
        "th": "คำนวณเวลาต่อรอบเป็นมิลลิวินาที"
      },
      {
        "c": "        if ms > {{2}}:",
        "en": "Valid complete lap (> 0.6s)!",
        "th": "ยืนยันครบรอบจริง (กรองการนับซ้ำจากล้อหลัง)!",
        "cp": "cp2"
      },
      {
        "c": "            laps += 1; t0 = now; rec = ms < {{3}}",
        "en": "Checks if this lap smashed the Fastest Lap record!",
        "th": "เช็กว่าทุบสถิติรอบเร็วที่สุดของสนามหรือไม่!",
        "cp": "cp3"
      },
      {
        "c": "            if rec: best = ms",
        "en": "Saves new personal-best lap record!",
        "th": "บันทึกสถิติ Fastest Lap ใหม่!"
      },
      {
        "c": "            np.fill((75,0,95) if rec else (0,60,80)); np.write()",
        "en": "Purple F1 fastest-lap halo or cyan lap flash!",
        "th": "เปิดไฟสีม่วง F1 ฉลองทำลายสถิติ หรือสีฟ้าเมื่อครบรอบปกติ!"
      },
      {
        "c": "            buz.freq(1568 if rec else 1047); buz.duty_u16(24000); time.sleep_ms(90); buz.duty_u16(0)",
        "en": "High chime on new record!",
        "th": "เสียงปิ๊งสูงพิเศษเมื่อทำลายสถิติ!"
      },
      {
        "c": "            oled.fill(0); oled.text(\"L{}:{:.3f}s\".format(laps, ms/1000), 0, 2)",
        "en": "Shows Lap # and 0.001s time!",
        "th": "แสดงรอบที่และเวลาละเอียดทศนิยม 3 ตำแหน่ง!"
      },
      {
        "c": "            oled.text(\"BEST:{:.3f}s\".format(best/1000), 0, 18); oled.show()",
        "en": "Shows all-time Fastest Lap below!",
        "th": "แสดงสถิติรอบดีที่สุดด้านล่าง!"
      }
    ],
    "states": {
      "aTop": "5 RED LIGHTS... GO!",
      "aScreen": "GO! GO! GO!!",
      "aEn": "1320 Hz Horn • Clock Live",
      "aTh": "ไฟปล่อยตัว 5 ดวง • เริ่มจับเวลา!",
      "bTop": "PURPLE FASTEST LAP!",
      "bScreen": "L3:1.942s | BEST:1.942s",
      "bEn": "0.001s Precision + Purple Halo!",
      "bTh": "ทุบสถิติสนาม • ไฟสีม่วง F1!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Aim <span class=\"hl-en\">Box #10 IR</span> across the lane ~`1 cm` above the track so low-profile Hot Wheels noses break/reflect it reliably!",
        "th": "ติดหัวเซนเซอร์ IR สูงจากพื้นรางประมาณ `1 ซม.` ให้ตรงระดับหน้ารถของเล่นพอดี จะจับเส้นชัยไม่พลาดแม้รถวิ่งเร็วจัดค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Press the Arcade Button anytime to restart a fresh race heat while keeping `best` track record alive!",
        "th": "กดปุ่มอาเขตเริ่มปล่อยตัวฮีตใหม่ได้ตลอด โดยสถิติ `BEST` สูงสุดของวันจะยังคงเก็บไว้ให้ท้าทำลายต่อ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 10-Lap Checkered Flag Finale — Play a victory anthem automatically when `laps == 10`!",
        "th": "ตั้งกติกาแข่งครบ 10 รอบแล้วบรรเลงเพลงธงหมากรุกจบการแข่งขันอัตโนมัติ!"
      },
      {
        "color": "green",
        "en": "2. Jump-Start Penalty — Check `if ir.value() == 0` DURING the 5 red lights to catch false starts!",
        "th": "ตรวจจับฟาวล์ Jump Start หากรถพุ่งตัดลำแสงก่อนไฟแดงทั้ง 5 ดวงดับลง!"
      },
      {
        "color": "amber",
        "en": "3. Pit-Stop Gate (<span class=\"hl-en\">SG90 Servo</span>) — Swing open a pit-lane barrier every 5th lap!",
        "th": "พ่วง <span class=\"hl-th\">เซอร์โว SG90</span> เปิดทางเข้าพิตสต็อปทุก ๆ 5 รอบสนาม!"
      }
    ]
  },
  {
    "id": "C-16",
    "level": "Complex",
    "coverPill": "4-Ch Logic Analyzer",
    "titleEn": "4-Channel Digital Logic Analyzer & Bus Spy!",
    "titleTh": "เครื่องวิเคราะห์สัญญาณลอจิกดิจิทัล 4 ช่องพร้อมกราฟไทม์มิ่ง!",
    "theme": "logic-analyzer",
    "oledPreview": "CH0 _¯_¯ CH1 __¯¯",
    "callout": "4 CHANNELS!",
    "introEn": "Build the secret weapon of digital hardware hackers: a <span class=\"hl-en\">4-Channel Digital Logic Analyzer</span>! Simultaneously record `CH0..CH3` (`GP10..GP13`) across 96 time slices and plot <span class=\"hl-en\">4 stacked digital timing diagrams</span> on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "สร้างเครื่องมือระดับวิศวกรออกแบบชิป <span class=\"hl-th\">เครื่องวิเคราะห์สัญญาณลอจิก 4 ช่อง (4-Channel Logic Analyzer)</span>! ดักจับสถานะดิจิทัล `0/1` พร้อมกัน 4 สาย (`CH0..CH3`) แล้ววาด <span class=\"hl-th\">กราฟไทม์มิ่งสี่เหลี่ยมซ้อนกัน 4 ชั้น</span> บนจอ OLED พร้อมตัวสร้างคลื่นไบนารีทดสอบในตัว!",
    "buddyEn": "\"While an oscilloscope views 1 analog wave, a Logic Analyzer watches 4+ digital wires side-by-side so you can SEE binary counters, keypad pulses, and UART/I2C bit patterns!\"",
    "buddyTh": "\"ออสซิลโลสโคปดูคลื่นแอนะล็อกทีละเส้น แต่ Logic Analyzer จับตาดูสายดิจิทัล 4 เส้นเทียบเวลาตรงกันเป๊ะ ทำให้เราเห็นรหัสไบนารีและจังหวะปุ่มกดเรียงซ้อนกัน 4 ชั้นเหมือนตำราวิศวกรรมคอมพิวเตอร์!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">4-Bit Parallel Bit-Packing</span> — Packs 4 channels into 1 nibble `(c3<<3)|(c2<<2)|(c1<<1)|c0`!",
        "th": "<span class=\"hl-th\">การแพ็กข้อมูลขนาน 4 บิต</span> รวมค่าทั้ง 4 ช่องสัญญาณเก็บไว้ในตัวเลขเดียวด้วยตัวเลื่อนบิต"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Stacked Timing Diagram UI</span> — Draws 4 crisp high/low tracks at `y = 6, 14, 22, 30`.",
        "th": "<span class=\"hl-th\">การวาดกราฟไทม์มิ่ง 4 ชั้น</span> แสดงระดับลอจิก HIGH/LOW เรียงแยกช่อง CH0 ถึง CH3 อ่านชัดเจน"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Built-In Binary Test Clock</span> — `GP16` &amp; `GP17` output `200 Hz` &amp; `100 Hz` clocks to probe right away!",
        "th": "<span class=\"hl-th\">สัญญาณนาฬิกาทดสอบคู่ในตัว</span> สร้างคลื่นความถี่หารสองไว้ให้โยงสายจิ้มดูความต่างเฟสได้ทันที!"
      }
    ],
    "parts": [
      "b01",
      "b11",
      "b19",
      "b03"
    ],
    "concept": {
      "inLabel": "CH0..CH3 (GP10-13)",
      "inSub": "จิ้มวัดปุ่ม/คลื่น GP16-17",
      "mcuLabel": "96 × 4-Bit Capture",
      "mcuSub": "แพ็กบิต + แช่ภาพ HOLD",
      "outLabel": "4-Track OLED Plot",
      "outSub": "กราฟดิจิทัล 4 ชั้น!",
      "formula": "word = c0 | (c1 << 1) | (c2 << 2) | (c3 << 3)"
    },
    "conceptEn": "Try TWO live experiments: (1) Jumper `GP10 → GP16` (`200 Hz`) and `GP11 → GP17` (`100 Hz`) to see frequency-division timing! (2) Plug your `1×4 Keypad (#19)` into `GP10..13` and press chord combinations!",
    "conceptTh": "ทดลองได้ 2 แบบทันที: (1) โยงสาย `GP10 → GP16` (`200 Hz`) คู่กับ `GP11 → GP17` (`100 Hz`) จะเห็นคลื่นบนเร็วเป็น 2 เท่าของคลื่นล่าง! หรือ (2) เสียบแป้น 4 ปุ่ม `#19` เข้า `GP10..13` แล้วกดปุ่มดูจังหวะลอจิกยุบตัวสด ๆ!",
    "gogglesEn": "Press the Freeze button (#03 on `GP14`) anytime to lock a snapshot of your 4-channel capture for close inspection!",
    "gogglesTh": "กดปุ่ม `#03` ที่ขา `GP14` เพื่อแช่แข็งภาพกราฟไทม์มิ่งทั้ง 4 ช่องไว้วิเคราะห์เปรียบเทียบจังหวะเวลาได้แบบมือโปร!",
    "sim": {
      "labelEn": "Inspect 4-Bit Binary Bus State (0000 = 0 .. 1111 = 15):",
      "labelTh": "ลองเลื่อนดูค่ารวมเลขฐานสอง 4 ช่องสัญญาณ (0 = 0000 ถึง 15 = 1111):",
      "min": 0,
      "max": 15,
      "init": 10,
      "unit": "Dec",
      "cut": 8,
      "op": ">=",
      "btnA": "🔢 Binary 1010 (Dec 10)",
      "valA": 10,
      "btnB": "🔢 Binary 0011 (Dec 3)",
      "valB": 3,
      "alertTxt": "CH3 MSB HIGH (>= 8)! 4-Track Timing Traces Active!",
      "safeTxt": "Lower Channels Active (< 8) • Press GP14 to Freeze Trace"
    },
    "hookupModules": [
      {
        "name": "4 PROBES GP10-13",
        "pin": "CH0..3 INPUTS",
        "picoPin": "GP10..13",
        "color": "#fde047"
      },
      {
        "name": "TEST CLK GP16/17",
        "pin": "200Hz & 100Hz",
        "picoPin": "GP16/17",
        "color": "#2dd4bf"
      },
      {
        "name": "HOLD #3 + OLED",
        "pin": "GP14 & GP0/1",
        "picoPin": "GP0/1/14",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● 4 LOGIC PROBES: <span class=\"pin-hl\">GP10 (CH0)</span>, <span class=\"pin-hl\">GP11 (CH1)</span>, <span class=\"pin-hl\">GP12 (CH2)</span>, <span class=\"pin-hl\">GP13 (CH3)</span> → connect to `GP16`, `GP17`, or Keypad (#19)!"
      },
      {
        "cls": "wire-red",
        "txt": "● FREEZE BUTTON (#03): Leg 1 → <span class=\"pin-hl\">GP14</span> | Leg 2 → Blue GND Rail"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Half-Speed Clock",
        "qEn": "`clkA` on `GP16` runs at `200 Hz`. Set `clkB` on `GP17` to half speed (`100` Hz) to see clean 2:1 binary division!",
        "qTh": "สัญญาณทดสอบแรกมีความถี่ `200 Hz` ตั้งสัญญาณที่สองเป็นครึ่งหนึ่ง (`100` Hz) เพื่อดูคลื่นหารสองเทียบกัน:",
        "opts": [
          {
            "v": "100",
            "lbl": "100",
            "ok": true,
            "en": "Textbook digital timing diagram! Two pulses on CH0 fit inside every one pulse on CH1!",
            "th": "เห็นภาพชัดเจนเหมือนในหนังสือเรียนดิจิทัลเลยค่ะ! คลื่น CH0 จะมี 2 ลูกต่อคลื่น CH1 1 ลูกพอดี"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "PWM freq cannot be 0 Hz!",
            "th": "ตั้งความถี่ PWM เป็น 0 ไม่ได้ค่ะ"
          },
          {
            "v": "99999999",
            "lbl": "99999999",
            "ok": false,
            "en": "Too fast for Python bit sampling!",
            "th": "ความถี่สูงเกินช่วงสุ่มสัญญาณค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 96 Time Columns",
        "qEn": "Labels `\"C0..C3\"` use left pixels `0..29`, leaving `96` pixels (`x = 30..125`) for traces! Capture `range(...)`:",
        "qTh": "ด้านซ้ายเว้นไว้เขียนชื่อช่อง `C0..C3` เหลือพื้นที่วาดเส้นกราฟแนวนอน `96` จุด ต้องวนลูปเก็บกี่จุด?",
        "opts": [
          {
            "v": "96",
            "lbl": "96",
            "ok": true,
            "en": "Exact layout! 30 px labels + 96 px waveform = 126 px neatly inside 128!",
            "th": "จัดวางเลย์เอาต์หน้าจอเป๊ะค่ะ! ป้ายชื่อ 30 พิกเซล + กราฟ 96 จุด เต็มจอสวยงาม"
          },
          {
            "v": "2",
            "lbl": "2",
            "ok": false,
            "en": "2 samples is way too short to see a wave!",
            "th": "2 จุดสั้นเกินไปจนมองไม่เห็นลูกคลื่นค่ะ"
          },
          {
            "v": "500",
            "lbl": "500",
            "ok": false,
            "en": "500 overflows the 128-px display!",
            "th": "500 จุดล้นขอบหน้าจอค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Extract Bit k",
        "qEn": "Unpack channel `k` (`0..3`) from packed 4-bit integer `w` using `(w >> k) & ...`:",
        "qTh": "ดึงค่าบิตของช่องสัญญาณที่ `k` ออกมาจากตัวเลขแพ็กรวม `w` ด้วยตัวกรองบิต `(w >> k) & ...`:",
        "opts": [
          {
            "v": "1",
            "lbl": "& 1",
            "ok": true,
            "en": "Bitwise ninja! Shifting right by k and masking & 1 isolates bit k (0 or 1)!",
            "th": "เซียนตัวดำเนินการระดับบิตเลยค่ะ! เลื่อนบิตมาขวาสุดแล้ว `& 1` จะได้ค่า 0 หรือ 1 ของช่องนั้นทันที"
          },
          {
            "v": "0",
            "lbl": "& 0",
            "ok": false,
            "en": "& 0 forces every trace flat 0!",
            "th": "& 0 จะได้ค่า 0 ตลอด เส้นกราฟจะเรียบสนิททุกช่องค่ะ"
          },
          {
            "v": "256",
            "lbl": "& 256",
            "ok": false,
            "en": "Bit 0 is value 1, not 256!",
            "th": "บิตขวาสุดมีค่าประจำหลักคือ 1 ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, dual PWM test clocks, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, สัญญาณนาฬิกาทดสอบ PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED graphics and microsecond delays.",
        "th": "นำเข้าชุดคำสั่งวาดกราฟจอและตัวหน่วงเวลา"
      },
      {
        "c": "ch = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (10,11,12,13)]",
        "en": "4 digital logic probe channels CH0..CH3 on GP10..GP13!",
        "th": "เปิดช่องวัดสัญญาณลอจิก 4 ช่องพร้อมกันที่ขา GP10..GP13!"
      },
      {
        "c": "hold = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "Single-shot HOLD freeze button on GP14.",
        "th": "ปุ่มกดหยุดแช่แข็งกราฟที่ขา GP14"
      },
      {
        "c": "clkA = PWM(Pin(16)); clkA.freq(200); clkA.duty_u16(32768)",
        "en": "Built-in 200 Hz test clock on GP16!",
        "th": "สร้างคลื่นดิจิทัลมาตรฐาน 200 Hz ที่ขา GP16"
      },
      {
        "c": "clkB = PWM(Pin(17)); clkB.freq({{1}}); clkB.duty_u16(32768)",
        "en": "Built-in 100 Hz half-speed test clock on GP17!",
        "th": "สร้างคลื่นความถี่ครึ่งหนึ่ง 100 Hz ที่ขา GP17 ไว้เทียบจังหวะ!",
        "cp": "cp1"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 4-track timing analyzer display.",
        "th": "หน้าจอแสดงไทม์มิ่งไดอะแกรม 4 ช่อง"
      },
      {
        "c": "buf = [0] * 96; frozen = False",
        "en": "96-slice 4-bit sample buffer.",
        "th": "บัฟเฟอร์เก็บข้อมูลลอจิก 96 ช่วงเวลา"
      },
      {
        "c": "while True:",
        "en": "Main logic capture & render loop!",
        "th": "ลูปดักจับสัญญาณดิจิทัลและวาดกราฟ 4 ชั้น!"
      },
      {
        "c": "    if hold.value() == 0: frozen = not frozen; time.sleep_ms(240)",
        "en": "Toggles live capture vs frozen inspection!",
        "th": "กดปุ่มสลับโหมดจับสัญญาณสดกับโหมดหยุดภาพวิเคราะห์"
      },
      {
        "c": "    if not frozen:",
        "en": "Captures 96 parallel 4-bit snapshots!",
        "th": "บันทึกสถานะทั้ง 4 ช่องพร้อมกัน 96 จุดต่อเนื่อง!"
      },
      {
        "c": "        for i in range({{2}}):",
        "en": "Samples across 96 time slices.",
        "th": "วนเก็บข้อมูลครบ 96 ช่องเวลา",
        "cp": "cp2"
      },
      {
        "c": "            buf[i] = ch[0].value() | (ch[1].value()<<1) | (ch[2].value()<<2) | (ch[3].value()<<3)",
        "en": "Packs all 4 pins into 1 integer nibble!",
        "th": "แพ็กค่า 0/1 จากทั้ง 4 ขาเข้าไว้ในตัวเลขเดียว!"
      },
      {
        "c": "            time.sleep_us(220)",
        "en": "220 µs per slice (~21 ms window).",
        "th": "เว้นระยะสุ่มจุดละ 220 ไมโครวินาที"
      },
      {
        "c": "    oled.fill(0)",
        "en": "Clears OLED screen.",
        "th": "ล้างหน้าจอเตรียมวาดกราฟ 4 ชั้น"
      },
      {
        "c": "    for k in range(4):",
        "en": "Draws stacked Track C0, C1, C2, and C3!",
        "th": "วนวาดกราฟแยกทีละช่องตั้งแต่ C0 ถึง C3!"
      },
      {
        "c": "        yb = 7 + k * 8; oled.text(str(k) + (\":H\" if frozen else \":\"), 0, yb - 6)",
        "en": "Labels track 0..3 on left margin.",
        "th": "เขียนหมายเลขช่องด้านซ้ายมือ"
      },
      {
        "c": "        py = yb - ((buf[0] >> k) & 1) * 4",
        "en": "Starting Y level (HIGH steps up 4 px!).",
        "th": "คำนวณระดับเส้นเริ่มต้น (ลอจิก 1 ยกเส้นสูงขึ้น 4 พิกเซล)"
      },
      {
        "c": "        for x in range(1, 96):",
        "en": "Connects crisp digital square edges across 96 slices!",
        "th": "ลากเส้นคลื่นสี่เหลี่ยมเชื่อมต่อกันครบ 96 จุด!"
      },
      {
        "c": "            b = (buf[x] >> k) & {{3}}; y = yb - b * 4",
        "en": "Unpacks bit k for slice x!",
        "th": "แกะค่าบิตของช่อง k ออกมาคำนวณความสูงเส้น!",
        "cp": "cp3"
      },
      {
        "c": "            oled.line(28 + x - 1, py, 28 + x, y, 1); py = y",
        "en": "Draws vertical rising/falling edges & flat plateaus!",
        "th": "วาดขอบขาขึ้น ขาลง และสันคลื่นดิจิทัลคมกริบ!"
      },
      {
        "c": "    oled.show()",
        "en": "Displays all 4 digital channels in sync!",
        "th": "แสดงกราฟไทม์มิ่งทั้ง 4 ช่องเทียบเวลากันสด ๆ!"
      }
    ],
    "states": {
      "aTop": "PROBING GP16 & GP17",
      "aScreen": "0: _|¯|_|¯|_  1: ___|¯¯¯|",
      "aEn": "200 Hz vs 100 Hz In Sync!",
      "aTh": "เห็นคลื่นความถี่หารสองซ้อนกันเป๊ะ!",
      "bTop": "HOLD FROZEN (GP14)",
      "bScreen": "0:H _|¯|_  1:H __|¯¯",
      "bEn": "Inspect Rising Edges!",
      "bTh": "หยุดภาพวิเคราะห์ขอบสัญญาณดิจิทัล!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Remember: ONLY probe `3.3V`-safe digital signals (or step 5V down with `1kΩ + 2kΩ` first)!",
        "th": "ใช้สายวัด `GP10..13` จิ้มเฉพาะสัญญาณดิจิทัล `3.3V` (ถ้าวัดจากบอร์ด 5V ต้องผ่านตัวแบ่งแรงดัน `1kΩ + 2kΩ` ก่อนเสมอค่ะ)"
      },
      {
        "color": "rose",
        "en": "2. Unconnected channels show a steady HIGH top line because `Pin.PULL_UP` holds idle probes cleanly at `1`!",
        "th": "ช่องที่ยังไม่ได้เสียบสายวัดจะแสดงเส้นตรงระดับบน (`1`) นิ่งสะอาดตา เพราะเปิด `PULL_UP` กันสัญญาณรบกวนไว้ให้แล้วค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Spy on Ultrasonic Trigger &amp; Echo — Connect `CH0 → Trig` and `CH1 → divided Echo` to visually see sonar pulse width grow with distance!",
        "th": "นำช่องวัดไปพ่วงดูสัญญาณ `Trig` เทียบกับ `Echo` ของโซนาร์ จะมองเห็นความกว้างพัลส์เสียงสะท้อนยืด-หดด้วยตาเปล่า!"
      },
      {
        "color": "green",
        "en": "2. Edge-Trigger Capture — Wait for `ch[0].value() == 0` before starting the 96-sample loop to catch brief IR beam breaks!",
        "th": "เพิ่มระบบรอดักขอบขาลงก่อนเริ่มอัด 96 จุด เพื่อจับภาพพัลส์สั้น ๆ ตอนวัตถุตัดลำแสง IR!"
      },
      {
        "color": "amber",
        "en": "3. Zoom Sample Rate (<span class=\"hl-en\">Box #04 Knob</span>) — Adjust `sleep_us(220)` from `30 µs` to `1000 µs` with a knob!",
        "th": "เพิ่มปุ่มหมุนปรับความละเอียดเวลาสุ่มเก็บข้อมูล!"
      }
    ]
  },
  {
    "id": "C-17",
    "level": "Complex",
    "coverPill": "3-Brain MCU Ring Net",
    "titleEn": "3-Brain Ring Network (Pico + 2× Arduino Nano)!",
    "titleTh": "เครือข่ายคอมพิวเตอร์ 3 สมองกลเชื่อม Pico และ Arduino Nano ทั้ง 2 บอร์ด!",
    "theme": "three-brain-net",
    "oledPreview": "TOKEN HOP:3 MSG:#4",
    "callout": "3 BRAINS!",
    "introEn": "Unite <span class=\"hl-en\">ALL THREE Microcontrollers</span> in your lab—<span class=\"hl-en\">RP2040-S Pico + Nano #1 + Nano #2</span> across 3 breadboards—into a real <span class=\"hl-en\">Token-Ring Computer Network</span> where packets hop Brain 1 → Brain 2 → Brain 3 and back!",
    "introTh": "รวมพลัง <span class=\"hl-th\">ไมโครคอนโทรลเลอร์ครบทั้ง 3 บอร์ดที่มี</span> (`RP2040-S Pico` + `Arduino Nano ตัวที่ 1` + `Arduino Nano ตัวที่ 2` บนโพรโทบอร์ด 3 แผ่น) สร้าง <span class=\"hl-th\">เครือข่ายคอมพิวเตอร์แบบวงแหวน (Token-Ring Network)</span> ส่งแพ็กเก็ตข้อมูลกระโดดข้ามสมองกลทีละทอดจนครบรอบวง!",
    "buddyEn": "\"How does the Internet route data across routers (`TTL / Hop Count`)? Each brain reads incoming packet `KEY:HOPS`, adds `+1` to `HOPS`, flashes its LED, and forwards it to the next brain!\"",
    "buddyTh": "\"อินเทอร์เน็ตส่งข้อมูลผ่านเราเตอร์หลายตัวได้อย่างไร? บอร์ดแต่ละตัวจะอ่านแพ็กเก็ต `รหัส:จำนวนก้าว (HOPS)` แล้วบวกจำนวนก้าวเพิ่ม `+1` ก่อนส่งต่อให้บอร์ดถัดไป พอกลับมาถึง Pico เราก็รู้ทันทีว่าข้อมูลเดินทางผ่านครบทั้ง 3 สมองกล!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Token-Ring Topology</span> — `Pico GP4 (TX)` → `Nano1` → `Nano2` → `1kΩ/2kΩ` → `Pico GP5 (RX)`.",
        "th": "<span class=\"hl-th\">โครงสร้างเครือข่ายแบบวงแหวน</span> ส่งข้อมูลวนทางเดียวผ่านโหนดสมองกลทุกตัวจนครบรอบกลับมาที่ต้นทาง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Packet Hop-Count Routing</span> — Verifies 1-hop (Loopback), 2-hop (1 Nano), or 3-hop (2 Nanos)!",
        "th": "<span class=\"hl-th\">การนับจำนวนทอดเราเตอร์ (Hop Count)</span> ตรวจพิสูจน์ได้ว่าข้อมูลวิ่งผ่านสมองกลกี่ตัวก่อนกลับมา"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Distributed LED Wave</span> — Watch onboard LEDs blink in sequence across all 3 boards!",
        "th": "<span class=\"hl-th\">คลื่นไฟสถานะวิ่งข้าม 3 บอร์ด</span> เห็นจังหวะข้อมูลวิ่งผ่านไฟกระพริบเรียงจากบอร์ดที่ 1 → 2 → 3!"
      }
    ],
    "parts": [
      "b01",
      "nano",
      "b02",
      "b19",
      "b11",
      "b12"
    ],
    "concept": {
      "inLabel": "1×4 Pad #19 + Pico",
      "inSub": "ปล่อยแพ็กเก็ต M1:0",
      "mcuLabel": "Nano #1 → Nano #2",
      "mcuSub": "บวก Hop +1 ทุกโหนด",
      "outLabel": "Pico RX + OLED + LED",
      "outSub": "รับคืน M1:2 ครบวง!",
      "formula": "Pico sends 'K1:0\\n' → Nano1 'K1:1\\n' → Nano2 'K1:2\\n' → Pico!"
    },
    "conceptEn": "Works in 3 progressive stages! Stage A: Jumper `GP4 → GP5` (`HOPS=0` self-test). Stage B: Insert 1 Nano (`HOPS=1`). Stage C: Chain BOTH Nanos (`Pico GP4 → Nano1 RX0`, `Nano1 TX1 → Nano2 RX0`, `Nano2 TX1 → 1kΩ/2kΩ → Pico GP5`, all `GND`s linked → `HOPS=2` = 3 Brains Active)!",
    "conceptTh": "ต่อเพิ่มทีละขั้นได้สนุกมาก! ขั้น A: โยงสาย `GP4 → GP5` ทดสอบตัวเอง (`HOP=0`), ขั้น B: คั่น Nano 1 ตัว (`HOP=1`), ขั้น C: พ่วง Nano ครบทั้ง 2 ตัว (`Pico GP4 → Nano1 RX0`, `Nano1 TX1 → Nano2 RX0`, `Nano2 TX1 → 1kΩ/2kΩ → Pico GP5` เชื่อม `GND` ทั้ง 3 บอร์ดถึงกัน → `HOP=2` ครบ 3 สมองกล)!",
    "gogglesEn": "6-line Arduino sketch for BOTH Nanos: `void setup(){Serial.begin(9600);pinMode(13,1);} void loop(){if(Serial.available()){String s=Serial.readStringUntil('\\n');int i=s.indexOf(':');if(i>0){digitalWrite(13,1);Serial.println(s.substring(0,i+1)+String(s.substring(i+1).toInt()+1));delay(40);digitalWrite(13,0);}}}`",
    "gogglesTh": "อัปโหลดโค้ดสั้นชุดเดียวกันนี้ลงใน Arduino Nano ทั้ง 2 บอร์ดได้เลย (อย่าลืมดึงสายขา `RX0` ออกชั่วคราวตอนกด Upload ผ่าน USB แล้วเสียบกลับเมื่อเสร็จนะคะ)!",
    "sim": {
      "labelEn": "Select Number of Active MCU Nodes in Ring (1 – 3 Brains):",
      "labelTh": "ลองเลื่อนดูจำนวนบอร์ดสมองกลที่เชื่อมต่อในวงแหวน (1 = Pico เดี่ยว .. 3 = Pico + 2 Nanos!):",
      "min": 1,
      "max": 3,
      "init": 3,
      "unit": "MCUs",
      "cut": 3,
      "op": ">=",
      "btnA": "🧠🧠🧠 Full 3-Brain Ring (3 MCUs)",
      "valA": 3,
      "btnB": "🔁 Loopback Test (1 MCU)",
      "valB": 1,
      "alertTxt": "3-MCU RING ONLINE! Packet Hopped Pico → Nano1 → Nano2 → Pico!",
      "safeTxt": "1 or 2 Nodes Active • Chain Next Nano into UART Ring"
    },
    "hookupModules": [
      {
        "name": "2x NANO RING",
        "pin": "GP4→N1→N2→GP5",
        "picoPin": "GP4/GP5",
        "color": "#2563eb"
      },
      {
        "name": "1x4 KEYS #19",
        "pin": "K1..4→GP10..13",
        "picoPin": "GP10..13",
        "color": "#f59e0b"
      },
      {
        "name": "OLED + STRIP",
        "pin": "GP0/1 & GP28",
        "picoPin": "GP0/1/28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● COMMON GND BUS: Link <span class=\"hl-en\">Pico GND ↔ Nano #1 GND ↔ Nano #2 GND</span> across all 3 breadboards!"
      },
      {
        "cls": "wire-amber",
        "txt": "● TOKEN RING (#02): Pico <span class=\"pin-hl\">GP4</span> → Nano1 `RX0` | Nano1 `TX1` → Nano2 `RX0` | Nano2 `TX1` → <span class=\"hl-en\">1kΩ/2kΩ</span> → Pico <span class=\"pin-hl\">GP5</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● KEYPAD (#19), OLED (#11) &amp; STRIP (#12): Keys → <span class=\"pin-hl\">GP10..13</span> | OLED → <span class=\"pin-hl\">GP0/1</span> | Strip → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Ring Packet Format",
        "qEn": "Send initial hop count `0` separated by a colon `\":\"` (`\"K\" + str(i+1) + \":0\\n\"`) so each Nano splits on `\":\"`!",
        "qTh": "ฟอร์แมตแพ็กเก็ตเริ่มต้นคั่นชื่อปุ่มกับตัวนับก้าว `0` ด้วยเครื่องหมายโคลอนชุดใด?",
        "opts": [
          {
            "v": "\":0\\n\"",
            "lbl": "\":0\\n\"",
            "ok": true,
            "en": "Clean protocol design! 'K1:0\\n' increments to 'K1:1\\n' at Nano #1 and 'K1:2\\n' at Nano #2!",
            "th": "ออกแบบโปรโตคอลได้ชัดเจนค่ะ! เริ่มที่ :0 พอผ่าน Nano สองตัวจะบวกกลับมาเป็น :2"
          },
          {
            "v": "\"\"",
            "lbl": "\"\"",
            "ok": false,
            "en": "Without ':0\\n', the Nanos won't see a colon or newline!",
            "th": "ถ้าไม่มี :0\\n บอร์ดถัดไปจะแยกตัวเลขก้าวไม่ออกค่ะ"
          },
          {
            "v": "\"999\"",
            "lbl": "\"999\"",
            "ok": false,
            "en": "Missing colon and newline delimiter!",
            "th": "ขาดตัวคั่นโคลอนและตัวจบข้อความค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Parse Colon Split",
        "qEn": "Split returned string `\"K2:2\"` into `[\"K2\", \"2\"]` using `msg.split(...)`:",
        "qTh": "แยกข้อความที่รับกลับมา `\"K2:2\"` ออกเป็นชื่อคำสั่งและจำนวนก้าวด้วย `msg.split(...)`:",
        "opts": [
          {
            "v": "\":\"",
            "lbl": "\":\"",
            "ok": true,
            "en": "Exact! Splitting on ':' gives tag = parts[0] ('K2') and hops = int(parts[1]) (2)!",
            "th": "แม่นเป๊ะค่ะ! แยกตรงเครื่องหมาย ':' ได้ทั้งชื่อปุ่มและจำนวนบอร์ดที่วิ่งผ่านมา"
          },
          {
            "v": "\"?\"",
            "lbl": "\"?\"",
            "ok": false,
            "en": "Our packet uses ':', not '?'!",
            "th": "แพ็กเก็ตของเราใช้เครื่องหมาย ':' คั่นค่ะ"
          },
          {
            "v": "\"K\"",
            "lbl": "\"K\"",
            "ok": false,
            "en": "Splitting on 'K' leaves '2:2' unsplit!",
            "th": "แยกด้วย 'K' จะยังไม่ได้แยกตัวเลขหลังโคลอนค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Total Brains Count",
        "qEn": "If a packet hopped through `hops` remote Nanos (`2`) plus Pico itself (`+ 1`), total brains = `hops + ...`:",
        "qTh": "ถ้าข้อมูลกระโดดผ่าน Nano มา `hops` ตัว รวมกับบอร์ดต้นทาง Pico อีก `1` ตัว จะเป็นสมองกลรวม `hops + ...` บอร์ด?",
        "opts": [
          {
            "v": "1",
            "lbl": "+ 1",
            "ok": true,
            "en": "0 hops = 1 MCU (Pico loopback); 2 hops = 3 MCUs (Pico + 2 Nanos)!",
            "th": "ถูกต้องค่ะ! ผ่าน Nano 2 ตัว + Pico 1 ตัว = เครือข่าย 3 สมองกลครบสมบูรณ์!"
          },
          {
            "v": "0",
            "lbl": "+ 0",
            "ok": false,
            "en": "+ 0 forgets to count Pico itself!",
            "th": "+ 0 จะลืมนับรวมตัวบอร์ด Pico ต้นทางค่ะ"
          },
          {
            "v": "100",
            "lbl": "+ 100",
            "ok": false,
            "en": "We don't have 102 microcontrollers on the desk!",
            "th": "บนโต๊ะของเรามี 3 บอร์ดค่ะ!"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, UART, I2C",
        "en": "Imports Pin, UART1 ring port, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, พอร์ตเครือข่าย UART1 และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 8-LED packet bar, and timers.",
        "th": "นำเข้าจอภาพ แถบไฟแสดงแพ็กเก็ต และเวลา"
      },
      {
        "c": "uart = UART(1, baudrate=9600, tx=Pin(4), rx=Pin(5))",
        "en": "Ring Out on GP4 (TX) and Ring Return on GP5 (RX)!",
        "th": "ส่งแพ็กเก็ตออกทางขา GP4 และรับแพ็กเก็ตวนครบรอบกลับทางขา GP5!"
      },
      {
        "c": "keys = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (10,11,12,13)]",
        "en": "Keys K1..K4 launch command tokens around the 3-MCU ring!",
        "th": "ปุ่ม K1..K4 สำหรับยิงคำสั่งวิ่งวนรอบเครือข่าย 3 บอร์ด!"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "8-LED network activity visualizer on GP28.",
        "th": "แถบไฟวิ่งโชว์การเดินทางของแพ็กเก็ตที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Network router monitor OLED.",
        "th": "หน้าจอมอนิเตอร์เครือข่ายสมองกล"
      },
      {
        "c": "tag = \"NONE\"; mcucnt = 0; COLS = [(85,0,20),(0,80,30),(0,60,95),(90,55,0)]",
        "en": "4 distinct packet colours for K1..K4.",
        "th": "สีประจำแพ็กเก็ตทั้ง 4 ปุ่ม"
      },
      {
        "c": "oled.text(\"3-MCU RING READY\", 0, 12); oled.show()",
        "en": "Ready banner on startup.",
        "th": "พร้อมเริ่มส่งข้อมูลรอบวงแหวน"
      },
      {
        "c": "while True:",
        "en": "Token-ring dispatch & receive loop!",
        "th": "ลูปปล่อยโทเคนและรับข้อมูลวนกลับ!"
      },
      {
        "c": "    for i in range(4):",
        "en": "Checks K1..K4 packet launch keys.",
        "th": "เช็กการกดปุ่มยิงแพ็กเก็ต K1..K4"
      },
      {
        "c": "        if keys[i].value() == 0:",
        "en": "Key pressed! Launch token into GP4 TX!",
        "th": "กดปุ่มแล้ว! ยิงแพ็กเก็ตเริ่มต้นออกจากขา GP4!"
      },
      {
        "c": "            uart.write(\"K\" + str(i + 1) + {{1}}); time.sleep_ms(180)",
        "en": "Sends 'K1:0\\n' around the ring!",
        "th": "ส่งรหัสปุ่มพร้อมตัวนับก้าวเริ่มต้น ':0\\n' ออกสู่วงแหวน!",
        "cp": "cp1"
      },
      {
        "c": "    if uart.any():",
        "en": "Token completed the full circle back into GP5 RX!",
        "th": "แพ็กเก็ตเดินทางครบรอบวงแหวนกลับมาเข้าขา GP5 แล้ว!"
      },
      {
        "c": "        raw = uart.readline()",
        "en": "Reads returned newline-framed packet.",
        "th": "อ่านแพ็กเก็ตที่วนกลับมา"
      },
      {
        "c": "        try:",
        "en": "Safely decodes ASCII token.",
        "th": "ถอดรหัสข้อความอย่างปลอดภัย"
      },
      {
        "c": "            pts = raw.decode().strip().split({{2}})",
        "en": "Splits 'K1:2' on ':' into ['K1', '2']!",
        "th": "แยกชื่อคำสั่งกับจำนวนก้าวตรงเครื่องหมาย ':'!",
        "cp": "cp2"
      },
      {
        "c": "            tag = pts[0]; hops = int(pts[1]); mcucnt = hops + {{3}}",
        "en": "Computes total active microcontrollers in the ring!",
        "th": "คำนวณจำนวนสมองกลทั้งหมดที่แพ็กเก็ตวิ่งผ่านมาสำเร็จ!",
        "cp": "cp3"
      },
      {
        "c": "            c = COLS[(int(tag[1]) - 1) % 4]",
        "en": "Picks colour matching K1..K4.",
        "th": "เลือกสีไฟตามหมายเลขปุ่มที่ส่งมา"
      },
      {
        "c": "            for p in range(8): strip.fill((0,0,0)); strip[p]=c; strip.write(); time.sleep_ms(25)",
        "en": "Animates high-speed packet streak across the 8-LED bar!",
        "th": "วิ่งไฟโชว์จังหวะข้อมูลพุ่งเข้าเส้นชัยบนแถบ RGB!"
      },
      {
        "c": "        except Exception: pass",
        "en": "Ignores partial noise bytes.",
        "th": "ข้ามข้อมูลรบกวนช่วงเสียบสาย"
      },
      {
        "c": "        oled.fill(0); oled.text(\"TOKEN: \" + tag + \" BACK!\", 0, 2)",
        "en": "Confirms token returned intact!",
        "th": "ยืนยันชื่อโทเคนที่เดินทางครบรอบสำเร็จ"
      },
      {
        "c": "        oled.text(\"BRAINS IN RING:\" + str(mcucnt), 0, 18); oled.show()",
        "en": "Displays 1, 2, or 3 active MCUs!",
        "th": "โชว์จำนวนสมองกลในเครือข่าย (สูงสุด 3 บอร์ด)!"
      },
      {
        "c": "    time.sleep_ms(20)",
        "en": "Fast router polling.",
        "th": "เฝ้าพอร์ตเครือข่ายต่อเนื่อง"
      }
    ],
    "states": {
      "aTop": "PICO LOOPBACK (GP4→GP5)",
      "aScreen": "TOKEN: K1 | BRAINS: 1",
      "aEn": "0 Remote Hops Verified",
      "aTh": "โหมดทดสอบตัวเอง • 1 สมองกล",
      "bTop": "PICO + NANO #1 + NANO #2!",
      "bScreen": "TOKEN: K3 | BRAINS: 3",
      "bEn": "Full 3-Board Token Ring!",
      "bTh": "ข้อมูลวิ่งครบทั้ง 3 สมองกล!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Note why `Nano1 TX1 → Nano2 RX0` needs NO divider (both Nanos are `5V`!), while the final `Nano2 TX1 → Pico GP5` MUST use `1kΩ + 2kΩ` (`5V → 3.3V`)!",
        "th": "ระหว่าง Nano ตัวที่ 1 ไป Nano ตัวที่ 2 ต่อสายตรงได้เลยเพราะเป็น `5V` เหมือนกัน แต่ขากลับจาก Nano ตัวที่ 2 เข้า `Pico GP5` ต้องผ่านตัวต้านทานแบ่งแรงดัน `1kΩ + 2kΩ` เสมอนะคะ!"
      },
      {
        "color": "rose",
        "en": "2. Power each Nano from its USB cable (or shared `5V VBUS` rail) and unite ALL three `GND` rails!",
        "th": "เชื่อมราง `GND` ของโพรโทบอร์ดทั้ง 3 แผ่นถึงกันเสมอ เพื่อให้ทั้ง 3 ชิปอ้างอิงระดับแรงดันตรงกันค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Distributed Sensor Packet — Have Nano #1 append `:A0_val` so 3 boards combine sensors into 1 master frame!",
        "th": "ให้บอร์ด Nano แต่ละตัวอ่านค่าเซนเซอร์บนบอร์ดตัวเองแล้วแนบข้อมูลพ่วงต่อท้ายแพ็กเก็ตส่งกลับมาที่หน้าจอหลักของ Pico!"
      },
      {
        "color": "green",
        "en": "2. Round-Trip Latency Ping — Measure `ticks_diff()` in milliseconds from `uart.write()` to `uart.any()`!",
        "th": "จับเวลา Ping หน่วยมิลลิวินาทีว่าข้อมูลวิ่งวนครบ 3 บอร์ดใช้เวลากี่ ms!"
      },
      {
        "color": "amber",
        "en": "3. Ring Break Watchdog — Sound an alarm if a sent token doesn't return within `500 ms` (broken cable detection)!",
        "th": "ทำระบบตรวจจับสายเครือข่ายหลุด หากโทเคนไม่วนกลับมาภายใน 0.5 วินาทีให้แจ้งเตือนทันที!"
      }
    ]
  },
  {
    "id": "C-18",
    "level": "Complex",
    "coverPill": "Auto Wire-Cut Feeder",
    "titleEn": "Automated Wire-Length Feeder & Cut Counter!",
    "titleTh": "เครื่องป้อนวัดความยาวสายไฟและนับจำนวนชิ้นอัตโนมัติ!",
    "theme": "cable-feeder",
    "oledPreview": "LEN:10cm QTY:3/5",
    "callout": "FEED 10cm!",
    "introEn": "Put your blue `24 AWG` wire spool, <span class=\"hl-en\">SG90 360° Drive Roller</span>, <span class=\"hl-en\">IR Wire-Out Sensor (#10)</span>, <span class=\"hl-en\">4×4 Keypad (#19)</span>, and <span class=\"hl-en\">PCB Ruler (#22)</span> together to build a miniature <span class=\"hl-en\">CNC Cable-Feeding Machine</span>!",
    "introTh": "สร้างเครื่องจักรอัตโนมัติย่อส่วน <span class=\"hl-th\">เครื่องป้อนวัดความยาวสายไฟ CNC</span>! กดป้อนความยาวที่ต้องการเป็นซม.บน <span class=\"hl-th\">คีย์แพด 4×4 (#19)</span> เช็กว่ามีสายไฟป้อนอยู่ด้วย <span class=\"hl-th\">เซนเซอร์ IR (#10)</span> แล้วสั่งลูกกลิ้ง <span class=\"hl-th\">เซอร์โว 360°</span> ดันสายไฟออกมาตามระยะที่สอบเทียบกับ <span class=\"hl-th\">ไม้บรรทัด #22</span> เป๊ะ!",
    "buddyEn": "\"How do factory wire-harness machines feed exact 10.0 cm jumpers? They calibrate Roller Circumference (`π × D`) and milliseconds-per-centimetre (`ms_per_cm`) using a precision reference ruler!\"",
    "buddyTh": "\"เครื่องตัดสายไฟในโรงงานป้อนสายยาว 10.0 ซม. เท่ากันทุกเส้นได้อย่างไร? เขาใช้การสอบเทียบเส้นรอบวงลูกกลิ้ง (`π × D`) เป็นค่าเวลาหมุนต่อ 1 เซนติเมตร (`ms_per_cm`) คู่กับไม้บรรทัดวิศวกรมาตรฐาน!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Mechatronic Feed Calibration</span> — Calibrates `MS_PER_CM` against your <span class=\"hl-en\">Box #22 Gold PCB Ruler</span>!",
        "th": "<span class=\"hl-th\">การสอบเทียบกลไกกับไม้บรรทัดจริง</span> จูนเวลาหมุนมอเตอร์ต่อระยะทาง 1 ซม. เทียบสเกลมิลลิเมตร"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Filament / Spool Runout Sensor</span> — IR (#10) halts feeding automatically if the wire spool runs empty!",
        "th": "<span class=\"hl-th\">เซนเซอร์ตรวจจับสายไฟหมดม้วน</span> หยุดเครื่องอัตโนมัติเหมือนเซนเซอร์เส้นพลาสติกเครื่องพิมพ์ 3 มิติ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Numeric Keypad CNC Entry</span> — Type any length (`1..50 cm`) and press `#` to dispense &amp; count pieces!",
        "th": "<span class=\"hl-th\">แป้นพิมพ์ตัวเลขสั่งงานเครื่องจักร</span> พิมพ์ระยะซม.แล้วกด `#` เพื่อป้อนสายและนับยอดชิ้นงานสะสม!"
      }
    ],
    "parts": [
      "b01",
      "servo",
      "b19",
      "b10",
      "b22",
      "b11",
      "b16"
    ],
    "concept": {
      "inLabel": "4×4 Pad + IR #10",
      "inSub": "พิมพ์ซม. + เช็กสายมีอยู่",
      "mcuLabel": "ms = cm * MS_PER_CM",
      "mcuSub": "คำนวณเวลาหมุนลูกกลิ้ง",
      "outLabel": "SG90 Roller + OLED",
      "outSub": "ป้อนสายเป๊ะ + นับชิ้น!",
      "formula": "feed_time_ms = target_cm × calibrated_ms_per_cm"
    },
    "conceptEn": "Wrap a thick rubber band around a bottle cap taped to your SG90 horn so it grips and pushes a wire (or paper ribbon strip!) through a folded cardboard guide tunnel!",
    "conceptTh": "รัดหนังยางรอบฝาขวดน้ำติดบนแขนเซอร์โวทำเป็นลูกกลิ้งยางฝืด ดันเส้นสายไฟ (หรือแถบริบบิ้นกระดาษ) ลอดผ่านอุโมงค์รางกระดาษแข็งออกมาเทียบความยาวกับไม้บรรทัด #22 ได้เลย!",
    "gogglesEn": "Run a `10 cm` test feed first, measure the actual dispensed strip on <span class=\"hl-en\">Ruler #22</span>, and adjust `MS_PER_CM = 140` proportionally for sub-millimetre accuracy!",
    "gogglesTh": "ลองสั่งป้อนทดสอบที่ `10 ซม.` ก่อน แล้วเอา <span class=\"hl-th\">ไม้บรรทัด Box #22</span> วัดระยะที่ออกมาจริง เพื่อจูนค่า `MS_PER_CM` ให้แม่นยำระดับมิลลิเมตร!",
    "sim": {
      "labelEn": "Dial Desired CNC Wire Feed Length (2 – 30 cm):",
      "labelTh": "ลองตั้งความยาวสายไฟที่ต้องการให้เครื่องป้อนออกมา (2 – 30 ซม.):",
      "min": 2,
      "max": 30,
      "init": 10,
      "unit": "cm",
      "cut": 10,
      "op": ">=",
      "btnA": "📏 Feed 15 cm Jumper",
      "valA": 15,
      "btnB": "📏 Short 5 cm Bridge",
      "valB": 5,
      "alertTxt": "FEEDING LONG JUMPER (>= 10 cm)! Roller Active + Piece +1!",
      "safeTxt": "Short Breadboard Bridge (< 10 cm) Dispensed Cleanly!"
    },
    "hookupModules": [
      {
        "name": "4x4 CNC PAD #19",
        "pin": "R:10-13 C:18-21",
        "picoPin": "GP10..21",
        "color": "#0284c7"
      },
      {
        "name": "IR RUNOUT #10",
        "pin": "OUT → GP17",
        "picoPin": "GP17",
        "color": "#f43f5e"
      },
      {
        "name": "SG90 + OLED #11",
        "pin": "GP16 & GP0/1",
        "picoPin": "GP0/1/16",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● MACHINE POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; Roller Servo Red | (–) → GND"
      },
      {
        "cls": "wire-line",
        "txt": "● 4×4 KEYPAD (#19): Rows → <span class=\"pin-hl\">GP10..13</span> | Cols → <span class=\"pin-hl\">GP18..21</span> (`0–9` digits, `*`=Clear, `#`=Feed!)"
      },
      {
        "cls": "wire-green",
        "txt": "● IR SENSOR (#10), SERVO &amp; OLED (#11): IR OUT → <span class=\"pin-hl\">GP17</span> | Servo → <span class=\"pin-hl\">GP16</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Wire Present Check",
        "qEn": "IR sensor (#10) outputs `0` when wire/ribbon is loaded in the guide chute. Check `ir.value() == ...`:",
        "qTh": "เมื่อมีเส้นสายไฟหรือแถบกระดาษสอดอยู่ในรางพร้อมป้อน เซนเซอร์ IR จะอ่านค่าได้เลขใด?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Material loaded! If ir.value() == 1 (empty), the machine safely refuses to dry-feed!",
            "th": "ถูกต้องค่ะ! เลข 0 ยืนยันว่ามีวัสดุอยู่ในราง ถ้าสายหมดม้วนเครื่องจะหยุดเตือนทันที"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 means the chute is empty (runout fault)!",
            "th": "1 แปลว่ารางว่างเปล่า สายไฟหมดม้วนค่ะ"
          },
          {
            "v": "50",
            "lbl": "50",
            "ok": false,
            "en": "Digital pin returns 0 or 1!",
            "th": "ขาดิจิทัลมีแค่ 0 กับ 1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Feed Duration Math",
        "qEn": "Multiply target length `cm` by calibrated `MS_PER_CM` (`cm * ...`) to compute exact roller spin milliseconds:",
        "qTh": "คำนวณเวลาหมุนลูกกลิ้งโดยนำความยาวเป้าหมาย `cm` ไปคูณกับตัวแปรสอบเทียบใด?",
        "opts": [
          {
            "v": "MS_PER_CM",
            "lbl": "MS_PER_CM",
            "ok": true,
            "en": "Exact CNC kinematics! 10 cm × 140 ms/cm = 1,400 ms roller drive!",
            "th": "สมการเครื่องจักร CNC เป๊ะค่ะ! ระยะซม. × เวลาต่อซม. = เวลาหมุนป้อนที่แม่นยำ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "cm * 0 spins for 0 ms (feeds nothing)!",
            "th": "คูณ 0 มอเตอร์จะไม่หมุนป้อนสายออกมาเลยค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "Negative milliseconds breaks sleep_ms()!",
            "th": "เวลาหน่วงติดลบไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Precision Brake",
        "qEn": "Stop the 360° drive roller cleanly right at the cut mark using `srv.duty_ns(...)`:",
        "qTh": "เมื่อป้อนสายออกมาครบความยาวแล้ว ต้องสั่งเบรกลูกกลิ้งหยุดทันทีเพื่อตัดสายด้วยค่าใด?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Dead-stop at the cut line! Ready for your Plato 170 flush cutters!",
            "th": "เบรกหยุดตรงรอยตัดเป๊ะ! ใช้คีมตัดสายไฟ Plato 170 ตัดตามระยะได้เลย"
          },
          {
            "v": "1850000",
            "lbl": "1850000",
            "ok": false,
            "en": "1850000 keeps unspooling the whole roll onto the floor!",
            "th": "1850000 ลูกกลิ้งจะดึงสายไหลออกหมดม้วนเลยค่ะ!"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "Use 1500000 ns servo neutral!",
            "th": "ต้องใช้ค่ากลางมาตรฐาน 1500000 ns ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM roller servo, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โวลูกกลิ้ง และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED screen and precision ms timer.",
        "th": "นำเข้าชุดคำสั่งจอ OLED และตัวจับเวลา"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "4×4 keypad rows (GP10–GP13).",
        "th": "ขาแถวคีย์แพด 4 แถว"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "4×4 keypad cols (GP18–GP21).",
        "th": "ขาคอลัมน์คีย์แพด 4 คอลัมน์"
      },
      {
        "c": "KEYS = [\"123A\",\"456B\",\"789C\",\"*0#D\"]",
        "en": "Standard 4×4 keypad layout (*=Clear, #=Feed!).",
        "th": "ผังปุ่มคีย์แพด (*=ล้างตัวเลข, #=สั่งป้อนสาย!)"
      },
      {
        "c": "ir = Pin(17, Pin.IN); srv = PWM(Pin(16)); srv.freq(50)",
        "en": "Spool runout sensor on GP17 and drive roller on GP16.",
        "th": "เซนเซอร์เช็กสายในรางที่ GP17 และลูกกลิ้งป้อนสายที่ GP16"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "CNC feeder HUD display.",
        "th": "หน้าจอควบคุมเครื่องป้อนสาย"
      },
      {
        "c": "MS_PER_CM = 140; txt = \"10\"; done = 0",
        "en": "Calibrate MS_PER_CM with your Box #22 PCB Ruler!",
        "th": "ค่าเวลาหมุนต่อ 1 ซม. (จูนเทียบกับไม้บรรทัดวิศวกร Box #22 ได้เลย!)"
      },
      {
        "c": "def get_key():",
        "en": "Scans 4×4 matrix for digit or command.",
        "th": "ฟังก์ชันสแกนปุ่มกด"
      },
      {
        "c": "    for r in range(4):",
        "en": "Loops rows.",
        "th": "ไล่ตรวจแถว"
      },
      {
        "c": "        rows[r].low()",
        "en": "Pulls row r LOW.",
        "th": "ดึงไฟแถวลง LOW"
      },
      {
        "c": "        for c in range(4):",
        "en": "Loops columns.",
        "th": "ไล่ตรวจคอลัมน์"
      },
      {
        "c": "            if cols[c].value() == 0: rows[r].high(); return KEYS[r][c]",
        "en": "Returns pressed key symbol.",
        "th": "คืนค่าปุ่มที่ถูกกด"
      },
      {
        "c": "        rows[r].high()",
        "en": "Restores row HIGH.",
        "th": "คืนไฟแถวเป็น HIGH"
      },
      {
        "c": "    return None",
        "en": "Idle.",
        "th": "ยังไม่กดปุ่ม"
      },
      {
        "c": "while True:",
        "en": "CNC feeder operator loop!",
        "th": "ลูปควบคุมเครื่องป้อนสายอัตโนมัติ!"
      },
      {
        "c": "    loaded = (ir.value() == {{1}})",
        "en": "Checks if wire/ribbon is loaded in the guide chute!",
        "th": "ตรวจว่ามีสายป้อนอยู่ในรางพร้อมทำงานหรือไม่!",
        "cp": "cp1"
      },
      {
        "c": "    k = get_key()",
        "en": "Reads operator keypad.",
        "th": "อ่านปุ่มสั่งงาน"
      },
      {
        "c": "    if k:",
        "en": "Processes keypad input.",
        "th": "ประมวลผลคำสั่งจากคีย์แพด"
      },
      {
        "c": "        if k in \"0123456789\": txt = (txt + k)[-2:]",
        "en": "Types 1–2 digit cm target length (up to 99 cm).",
        "th": "พิมพ์ตัวเลขความยาวซม. (สูงสุด 2 หลัก)"
      },
      {
        "c": "        elif k == \"*\": txt = \"\"",
        "en": "Clears length entry.",
        "th": "กด * เพื่อล้างค่าตั้งความยาวใหม่"
      },
      {
        "c": "        elif k == \"#\" and txt and loaded:",
        "en": "FEED COMMAND (#) + material verified!",
        "th": "กด # สั่งเดินเครื่องป้อนสายเมื่อตรวจแล้วว่ามีสายในราง!"
      },
      {
        "c": "            cm = max(1, int(txt))",
        "en": "Parses target centimetres.",
        "th": "แปลงเป็นจำนวนเซนติเมตร"
      },
      {
        "c": "            srv.duty_ns(1820000); time.sleep_ms(cm * {{2}}); srv.duty_ns({{3}})",
        "en": "Drives roller for exact calibrated ms then brakes!",
        "th": "หมุนลูกกลิ้งดันสายออกมาตามเวลาที่สอบเทียบไว้แล้วเบรกหยุดนิ่ง!",
        "cp": "cp2"
      },
      {
        "c": "            done += 1",
        "en": "Increments cut-piece production counter!",
        "th": "บวกจำนวนชิ้นที่ป้อนสำเร็จเพิ่ม 1 ชิ้น!"
      },
      {
        "c": "        time.sleep_ms(200)",
        "en": "Key debounce.",
        "th": "หน่วงกันปุ่มซ้ำ"
      },
      {
        "c": "    oled.fill(0); oled.text(\"LEN:\" + (txt or \"0\") + \"cm CUT:\" + str(done), 0, 2)",
        "en": "Shows set length cm and total pieces dispensed!",
        "th": "แสดงความยาวที่ตั้งและจำนวนชิ้นที่ตัดไปแล้ว"
      },
      {
        "c": "    oled.text(\"#=FEED\" if loaded else \"NO WIRE! LOAD IR\", 0, 18); oled.show(); time.sleep_ms(30)",
        "en": "Warns immediately if spool runs empty!",
        "th": "แจ้งเตือนทันทีหากสายหมดราง!"
      }
    ],
    "states": {
      "aTop": "SPOOL EMPTY (IR = 1)",
      "aScreen": "LEN:10cm | NO WIRE! LOAD",
      "aEn": "Safety Interlock Halts!",
      "aTh": "ไม่มีสายในราง • ล็อกมอเตอร์ปลอดภัย",
      "bTop": "PRESSED # (FEEDING!)",
      "bScreen": "LEN:10cm CUT:05 | #=FEED",
      "bEn": "Exact 10.0 cm Dispensed!",
      "bTh": "ป้อนสายยาวตรงสเกลไม้บรรทัด #22!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Calibration formula: if you typed `10 cm` and Ruler #22 measured `8 cm`, update `MS_PER_CM = int(140 * 10 / 8)` (`175`)!",
        "th": "สูตรจูนความแม่นยำ: ถ้าสั่ง `10 ซม.` แล้ววัดจริงด้วยไม้บรรทัด #22 ได้ `8 ซม.` ให้แก้ค่าเป็น `140 * 10 / 8 = 175` รอบหน้าจะออกมา `10.0 ซม.` เป๊ะเลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Test first with a `1 cm`-wide paper strip before feeding solid `24 AWG` jumper wire!",
        "th": "เริ่มทดลองป้อนด้วยแถบกระดาษกว้าง `1 ซม.` ก่อน จะเห็นการเคลื่อนผ่านลูกกลิ้งยางได้ชัดเจนและลื่นมากค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Batch Auto-Repeat (`A` Key) — Press `A` to dispense `5` pieces in a row pausing 2 seconds between each cut for your flush cutters!",
        "th": "กดปุ่ม `A` ให้เครื่องป้อนสายออกมาทีละชิ้นเว้นจังหวะ 2 วินาทีให้ใช้คีม Plato 170 ตัดต่อเนื่องครบ 5 เส้น!"
      },
      {
        "color": "green",
        "en": "2. Ready-to-Cut Beep (<span class=\"hl-en\">Box #05</span>) — Chirp twice right when the roller stops so the operator knows when to snip!",
        "th": "พ่วงบัซเซอร์ส่งเสียงติ๊ด-ติ๊ดบอกจังหวะให้หนีบตัดสายทันทีที่ลูกกลิ้งเบรกหยุด!"
      },
      {
        "color": "amber",
        "en": "3. 2nd Servo Chopper Arm — Use your 2nd SG90 servo to lower a cardboard marker pen that marks every cut line automatically!",
        "th": "ใช้เซอร์โวตัวที่ 2 กดหัวปากกาเมจิกแต้มจุดตัดลงบนสายอัตโนมัติ!"
      }
    ]
  },
  {
    "id": "C-19",
    "level": "Complex",
    "coverPill": "Starship Flight Deck",
    "titleEn": "Starship Flight Deck Simulator (Joystick + Fader + MP3)!",
    "titleTh": "ห้องนักบินอวกาศจำลอง คันเร่งสไลเดอร์ จอยบังคับ และเสียงเครื่องยนต์ MP3!",
    "theme": "space-cockpit",
    "oledPreview": "WARP:88%  [ + ] PEW!",
    "callout": "WARP 9!",
    "introEn": "Build a multi-control <span class=\"hl-en\">Starship Bridge Console</span>! Push <span class=\"hl-en\">Slide Fader (#20)</span> for Warp Thrusters (<span class=\"hl-en\">Halo Afterburner #17</span>), steer through a live <span class=\"hl-en\">3D Starfield on OLED (#11)</span> with <span class=\"hl-en\">Joystick (#14)</span>, and slam <span class=\"hl-en\">Arcade Dome (#18)</span> to fire <span class=\"hl-en\">MP3 Photon Torpedoes (#21)</span>!",
    "introTh": "เนรมิตโต๊ะเป็น <span class=\"hl-th\">แผงควบคุมห้องนักบินยานอวกาศ</span> เต็มรูปแบบ! ดันคันเร่ง <span class=\"hl-th\">สไลเดอร์ (#20)</span> เร่งไฟไอพ่นท้ายยานบน <span class=\"hl-th\">วงแหวน 12 ดวง (#17)</span> โยก <span class=\"hl-th\">จอยสติ๊ก (#14)</span> บินหลบทะเลดาว 3 มิติบนจอ OLED และตบ <span class=\"hl-th\">ปุ่มอาเขต (#18)</span> ยิงตอร์ปิโดแสงพร้อมเสียงเอฟเฟกต์ออก <span class=\"hl-th\">ลำโพง MP3 (#21)</span>!",
    "buddyEn": "\"Flight simulators synchronize 3 subsystems in a single 30-FPS real-time loop: Analog Cockpit Controls + 3D Particle Starfield Rendering + Hardware Audio & Lighting!\"",
    "buddyTh": "\"เครื่องจำลองการบินประสานงาน 3 ระบบไปพร้อมกันในลูปความเร็ว 30 เฟรมต่อวินาที: คันบังคับนักบิน + กราฟิกอวกาศ 3 มิติที่ดาวพุ่งแยกออกจากศูนย์กลางจอ + แสงไฟไอพ่นและเสียงลำโพงจริง!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">3D Radial Starfield Projection</span> — Stars stream outward from center `(64,16)` faster at high Warp!",
        "th": "<span class=\"hl-th\">กราฟิกทะเลดาวพุ่งทะลุมิติ</span> คำนวณดวงดาวขยายรัศมีออกจากกลางจอเร็วขึ้นตามคันเร่งวอร์ป"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">HOTAS Cockpit Ergonomics</span> — Hands-On Throttle (`#20`) And Stick (`#14`) just like real fighter jets!",
        "th": "<span class=\"hl-th\">ระบบบังคับการบิน HOTAS</span> มือซ้ายคุมคันเร่งสไลเดอร์ควบคู่มือขวาจับก้านจอยบังคับทิศทาง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Afterburner Halo + UART SFX</span> — Blends blue plasma to fiery orange thrust + MP3 laser blasts!",
        "th": "<span class=\"hl-th\">วงแหวนไฟไอพ่นและเสียงลำโพง</span> เปลี่ยนสีไฟไอพ่นจากฟ้าพลาสมาเป็นส้มเพลิงพร้อมเสียงยิงอาวุธ MP3!"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "b20",
      "b18",
      "b21",
      "b17",
      "b11"
    ],
    "concept": {
      "inLabel": "Stick + Fader + Dome",
      "inSub": "บังคับทิศ+คันเร่ง+ยิง",
      "mcuLabel": "30-FPS Star Sim",
      "mcuSub": "คำนวณดาว 3D + ไอพ่น",
      "outLabel": "OLED + Halo + MP3",
      "outSub": "จอห้องนักบิน+เสียงจริง!",
      "formula": "star_x += (star_x - cx) * warp_spd  (3D Perspective!)"
    },
    "conceptEn": "Put sci-fi sound effects on your microSD (`0001.mp3` = Laser Blast, `0002.mp3` = Warp Jump Boom) or enjoy the visual starfield &amp; afterburner right away even before inserting an SD card!",
    "conceptTh": "ใส่ไฟล์เสียงไซไฟเท่ ๆ ในการ์ด microSD (`0001.mp3` = เสียงปืนเลเซอร์, `0002.mp3` = เสียงวอร์ปทะลุจักรวาล) หรือรันเล่นภาพทะเลดาว 3 มิติกับไฟไอพ่นท้ายยานได้ทันทีแม้ยังไม่เสียบการ์ด!",
    "gogglesEn": "Power Joystick (#14) and Slide Fader (#20) from `3V3`, and DFPlayer (#21) + Halo Ring (#17) from `VBUS (5V)`!",
    "gogglesTh": "ต่อไฟเลี้ยงจอยสติ๊กและสไลเดอร์เข้าช่อง `3V3` ส่วนโมดูลเสียง MP3 และวงแหวนไฟไอพ่นต่อเข้าช่อง `VBUS (5V)` นะคะ!",
    "sim": {
      "labelEn": "Push Starship Warp Throttle Fader (0 – 100%):",
      "labelTh": "ลองดันคันเร่งความเร็ววอร์ปยานอวกาศ (0 – 100%):",
      "min": 0,
      "max": 100,
      "init": 88,
      "unit": "%",
      "cut": 75,
      "op": ">=",
      "btnA": "🚀 Engage Warp 9! (95%)",
      "valA": 95,
      "btnB": "🛸 Sub-Light Cruise (25%)",
      "valB": 25,
      "alertTxt": "HYPERSPACE WARP (>= 75%)! Fiery Afterburner + Fast Star Streaks!",
      "safeTxt": "Impulse Cruise (< 75%) • Cool Plasma Blue Thruster"
    },
    "hookupModules": [
      {
        "name": "STICK #14+FADER",
        "pin": "X:26 Y:27 T:28?",
        "picoPin": "GP26/27/22",
        "color": "#0284c7"
      },
      {
        "name": "FIRE #18+MP3 #21",
        "pin": "GP14 & GP8(TX)",
        "picoPin": "GP8/GP14",
        "color": "#f43f5e"
      },
      {
        "name": "RING #17+OLED #11",
        "pin": "GP15 & GP0/1",
        "picoPin": "GP0/1/15",
        "color": "#a855f7"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● HOTAS CONTROLS (#14 &amp; #20): Joy VRx → <span class=\"pin-hl\">GP26</span>, VRy → <span class=\"pin-hl\">GP27</span> | Fader OUT → <span class=\"pin-hl\">GP28 (ADC2)</span> (all 3V3/GND)"
      },
      {
        "cls": "wire-red",
        "txt": "● FIRE DOME (#18) &amp; MP3 (#21): Arcade Btn → <span class=\"pin-hl\">GP14</span> &amp; GND | DFPlayer RX ← 1kΩ ← <span class=\"pin-hl\">GP8</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● AFTERBURNER RING (#17) &amp; HUD (#11): Ring DI → <span class=\"pin-hl\">GP15</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 3rd ADC Channel",
        "qEn": "With Joystick X on `ADC(26)` and Y on `ADC(27)`, which Pico pin is `ADC2` for our Warp Fader (#20)?",
        "qTh": "เมื่อขา `GP26` และ `GP27` ใช้กับจอยสติ๊กไปแล้ว ช่องแอนะล็อกช่องที่ 3 (`ADC2`) ของชิปสำหรับต่อสไลเดอร์คันเร่งคือขาใด?",
        "opts": [
          {
            "v": "28",
            "lbl": "ADC(28)",
            "ok": true,
            "en": "All 3 external RP2040 ADCs in action at once: GP26, GP27, and GP28!",
            "th": "ใช้ช่องแอนะล็อกของ RP2040 ครบทั้ง 3 ช่องพร้อมกันเลยค่ะ: GP26, GP27 และ GP28!"
          },
          {
            "v": "15",
            "lbl": "ADC(15)",
            "ok": false,
            "en": "GP15 is digital-only (we moved our RGB Ring there)!",
            "th": "ขา GP15 เป็นขาดิจิทัลซึ่งเราใช้ขับวงแหวนไฟในโปรเจกต์นี้ค่ะ"
          },
          {
            "v": "0",
            "lbl": "ADC(0)",
            "ok": false,
            "en": "GP0 is OLED SDA!",
            "th": "ขา GP0 ใช้ส่งภาพจอ OLED ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 3D Star Expansion",
        "qEn": "Stars stream outward from vanishing point `(cx, cy)`. Respawn a star near center whenever it flies off-screen (`sx < 0 or sx > ...`):",
        "qTh": "เมื่อดวงดาวพุ่งขยายหลุดขอบขวาของจอความกว้าง `128` พิกเซล (`sx > ...`) ต้องสุ่มสร้างดาวดวงใหม่ตรงกลางจอ:",
        "opts": [
          {
            "v": "127",
            "lbl": "127",
            "ok": true,
            "en": "Endless hyperspace! Off-screen stars recycle cleanly back into the center nebula!",
            "th": "ถูกต้องค่ะ! พอดาวพุ่งพ้นพิกัด 127 ขอบจอขวา ก็จะวนกลับมาเกิดใหม่ตรงกลางอวกาศไม่รู้จบ"
          },
          {
            "v": "5",
            "lbl": "5",
            "ok": false,
            "en": "sx > 5 kills stars before they even reach the center!",
            "th": "ถ้าตั้งที่ 5 ดาวจะหายไปตั้งแต่ซ้ายสุดของจอเลยค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "Every positive pixel is > -1!",
            "th": "-1 จะทำให้ดาวถูกรีเซ็ตทุกเฟรมไม่พุ่งออกมาค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Torpedo Laser Cmd",
        "qEn": "When the pilot slams the Fire Dome (`fire.value() == 0`), send DFPlayer Play-Track `0x03` for Track `1`!",
        "qTh": "เมื่อนักบินตบปุ่มยิงตอร์ปิโด ให้ส่งรหัสคำสั่งเล่นเอฟเฟกต์เสียงแทร็ก 1 (`0x03`) ไปที่ลำโพง MP3:",
        "opts": [
          {
            "v": "0x03",
            "lbl": "0x03",
            "ok": true,
            "en": "PEW PEW!! Fires MP3 SFX #1 + bright white flash on the Afterburner Ring!",
            "th": "ปิ้ววว!! ยิงเลเซอร์บนจอพร้อมเสียงเอฟเฟกต์กระหึ่มออกลำโพงจริง!"
          },
          {
            "v": "0x00",
            "lbl": "0x00",
            "ok": false,
            "en": "0x00 doesn't play audio!",
            "th": "0x00 ไม่เล่นเสียงค่ะ"
          },
          {
            "v": "0x06",
            "lbl": "0x06",
            "ok": false,
            "en": "0x06 sets volume to 1 (whisper quiet)!",
            "th": "0x06 จะกลายเป็นหรี่เสียงเหลือ 1 แทนการยิงค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, UART, I2C",
        "en": "Imports Pin, all 3 ADCs, UART1 audio, and I2C HUD.",
        "th": "ดึงคำสั่งขา Pin, ADC ทั้ง 3 ช่อง, เสียง UART1 และจอ HUD"
      },
      {
        "c": "import ssd1306, neopixel, random, time",
        "en": "Imports OLED HUD, Halo afterburner, random stars, and timer.",
        "th": "นำเข้าจอห้องนักบิน วงแหวนไอพ่น สุ่มดวงดาว และเวลา"
      },
      {
        "c": "jx = ADC(26); jy = ADC(27); thr = ADC({{1}})",
        "en": "Stick X (GP26), Stick Y (GP27), and Warp Throttle Fader (GP28)!",
        "th": "จอยแกน X (GP26), แกน Y (GP27) และคันเร่งสไลเดอร์วอร์ป (GP28)!",
        "cp": "cp1"
      },
      {
        "c": "fire = Pin(14, Pin.IN, Pin.PULL_UP); np = neopixel.NeoPixel(Pin(15), 12)",
        "en": "Fire dome on GP14 and 12-LED Afterburner Ring on GP15!",
        "th": "ปุ่มยิงอาวุธที่ GP14 และวงแหวนไอพ่นท้ายยานที่ขา GP15!"
      },
      {
        "c": "uart = UART(1, baudrate=9600, tx=Pin(8), rx=Pin(9))",
        "en": "MP3 SFX engine on GP8.",
        "th": "เชื่อมต่อโมดูลเสียงเอฟเฟกต์ MP3 ที่ขา GP8"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 Starship HUD.",
        "th": "หน้าจอเรดาร์และเป้าเล็งห้องนักบิน"
      },
      {
        "c": "def sfx(c, p): uart.write(bytes([0x7E,0xFF,0x06,c,0,0,p,0xEF]))",
        "en": "Sends DFPlayer SFX packet.",
        "th": "ฟังก์ชันสั่งเล่นไฟล์เสียงเอฟเฟกต์"
      },
      {
        "c": "stars = [[random.randint(44,84), random.randint(8,24)] for _ in range(14)]",
        "en": "Spawns 14 3D stars around central nebula.",
        "th": "สร้างดวงดาว 3 มิติ 14 ดวงในอวกาศ"
      },
      {
        "c": "sfx(0x06, 25)",
        "en": "Sets cockpit speaker volume to 25.",
        "th": "ตั้งความดังเสียงเครื่องยนต์และเลเซอร์"
      },
      {
        "c": "while True:",
        "en": "30-FPS Starship Bridge simulation loop!",
        "th": "ลูปจำลองห้องนักบินอวกาศความเร็ว 30 FPS!"
      },
      {
        "c": "    cx = 64 + (jx.read_u16() - 32768) * 34 // 32768",
        "en": "Joystick X shifts crosshair & starfield vanishing point!",
        "th": "โยกจอยซ้าย-ขวาเลื่อนเป้าเล็งและมุมมองอวกาศ"
      },
      {
        "c": "    cy = 16 + (jy.read_u16() - 32768) * 10 // 32768",
        "en": "Joystick Y pitches nose up and down!",
        "th": "โยกจอยเชิดหัวหรือกดหัวยานขึ้น-ลง"
      },
      {
        "c": "    warp = 1 + (thr.read_u16() * 9) // 65536",
        "en": "Maps Slide Fader onto Warp Factor 1..10!",
        "th": "แปลงสไลเดอร์คันเร่งเป็นระดับความเร็ว Warp 1 ถึง 10!"
      },
      {
        "c": "    oled.fill(0)",
        "en": "Clears space viewport.",
        "th": "ล้างกระจกหน้าห้องนักบิน"
      },
      {
        "c": "    for s in stars:",
        "en": "Projects all 14 3D stars outward!",
        "th": "คำนวณดวงดาวทั้ง 14 ดวงพุ่งสวนเข้าหายาน!"
      },
      {
        "c": "        s[0] += ((s[0] - cx) * warp) // 12 or 1; s[1] += ((s[1] - cy) * warp) // 12",
        "en": "Radial perspective acceleration!",
        "th": "สมการเพอร์สเปกทีฟ 3 มิติ ยิ่งวอร์ปสูงดาวยิ่งพุ่งไว!"
      },
      {
        "c": "        if s[0] < 0 or s[0] > {{2}} or s[1] < 0 or s[1] > 31:",
        "en": "Recycles stars that flew past cockpit window!",
        "th": "เมื่อดาวพุ่งพ้นขอบกระจก ให้สุ่มเกิดใหม่ไกลโพ้นตรงกลาง!",
        "cp": "cp2"
      },
      {
        "c": "            s[0] = cx + random.choice((-4,-2,2,4)); s[1] = cy + random.choice((-3,3))",
        "en": "Respawns star near vanishing point.",
        "th": "สร้างดาวดวงใหม่ใกล้จุดศูนย์กลาง"
      },
      {
        "c": "        oled.pixel(s[0], s[1], 1)",
        "en": "Draws crisp starlight pixel.",
        "th": "วาดแสงดาวบนจอ"
      },
      {
        "c": "    oled.rect(cx - 5, cy - 5, 11, 11, 1); oled.text(\"W\" + str(warp), 0, 0)",
        "en": "Draws targeting reticle box and Warp Factor HUD!",
        "th": "วาดกรอบเป้าเล็งนักบินและระดับความเร็ววอร์ป!"
      },
      {
        "c": "    if fire.value() == 0:",
        "en": "PHOTON TORPEDO FIRED!",
        "th": "ตบปุ่มยิงตอร์ปิโดโฟตอน!"
      },
      {
        "c": "        oled.line(0, 31, cx, cy, 1); oled.line(127, 31, cx, cy, 1)",
        "en": "Draws twin converging laser beams from wingtips to reticle!",
        "th": "วาดลำแสงเลเซอร์คู่พุ่งจากปีกซ้าย-ขวาเข้าหาศูนย์กลางเป้าเล็ง!"
      },
      {
        "c": "        np.fill((95, 95, 95)); sfx({{3}}, 1)",
        "en": "White cannon flash + plays MP3 Laser Blast #1!",
        "th": "สว่างแสงแฟลชปืนใหญ่พร้อมเสียงยิงเลเซอร์ออกลำโพง!",
        "cp": "cp3"
      },
      {
        "c": "    else: np.fill((warp * 9, 25, 95 - warp * 9))",
        "en": "Shifts afterburner from Cool Blue (Warp 1) to Fiery Red-Orange (Warp 10)!",
        "th": "ไล่สีไฟไอพ่นจากฟ้าพลาสมา (Warp 1) ไปเป็นส้มเพลิงร้อนแรง (Warp 10)!"
      },
      {
        "c": "    np.write(); oled.show(); time.sleep_ms(30)",
        "en": "Silky 30-FPS flight deck!",
        "th": "แสดงผลลื่นไหลเหมือนห้องนักบินจริง!"
      }
    ],
    "states": {
      "aTop": "IMPULSE CRUISE (WARP 2)",
      "aScreen": "W2    .  [ ]  .   .",
      "aEn": "Plasma-Blue Afterburner",
      "aTh": "บินสำรวจ • ไฟไอพ่นสีฟ้าคราม",
      "bTop": "WARP 9 + LASER BLAST!!",
      "bScreen": "W9  \\ . [X] . /  PEW!",
      "bEn": "Twin Lasers + MP3 Cannon!",
      "bTh": "ดาวพุ่งทะลุมิติ + ยิงเลเซอร์คู่!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice we moved the RGB Halo Ring data wire to <span class=\"hl-en\">GP15</span> in this project so `GP26`, `GP27`, and `GP28` can ALL serve as analog cockpit axes!",
        "th": "โปรเจกต์นี้ย้ายสายสัญญาณวงแหวนไฟมาใช้ขา <span class=\"hl-th\">GP15</span> เพื่อให้ขาแอนะล็อกทั้ง 3 ช่อง (`GP26, GP27, GP28`) รับค่าจอยและสไลเดอร์คันเร่งได้ครบพร้อมกันค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. No microSD card handy yet? You can also connect <span class=\"hl-en\">Piezo Buzzer (#05)</span> on `GP22` for instant retro laser pew-pew tones!",
        "th": "ถ้ายังไม่ได้ใส่การ์ด microSD สามารถเสียบ <span class=\"hl-th\">บัซเซอร์ Box #05</span> เสริมทำเสียงเลเซอร์ 8 บิตเล่นคู่กันได้ทันทีเลยค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Hyperjump Shake (<span class=\"hl-en\">Box #09 Tilt</span>) — Warn `\"TURBULENCE!\"` whenever asteroid shockwaves shake the cockpit!",
        "th": "พ่วงเซนเซอร์ <span class=\"hl-th\">Tilt Box #09</span> แจ้งเตือนหลุมอากาศเมื่อแผงห้องนักบินสั่นสะเทือน!"
      },
      {
        "color": "green",
        "en": "2. Enemy Target Drone — Add a bouncing `[O]` alien saucer and score `+100` whenever you press Fire while `abs(cx - ex) < 8`!",
        "th": "เพิ่มจานบินเป้าหมายวิ่งไปมา ถ้ายิงเลเซอร์ตอนกรอบเป้าเล็งทาบตรงตัวจะได้คะแนนสะสม!"
      },
      {
        "color": "amber",
        "en": "3. Cardboard Flight Yoke Console — Mount Fader #20 on left, OLED center, Joystick right, and Arcade Dome top-right in a shoebox lid!",
        "th": "เจาะฝากล่องรองเท้าฝังสไลเดอร์ซ้าย หน้าจอกลาง จอยขวา และปุ่มยิงสีแดงเป็นแผงคอนโซลยานอวกาศเต็มใบ!"
      }
    ]
  },
  {
    "id": "C-20",
    "level": "Complex",
    "coverPill": "Smart AI Greenhouse",
    "titleEn": "Autonomous Smart Greenhouse (Light + Temp + Vent)!",
    "titleTh": "สถานีโรงเรือนเกษตรอัจฉริยะ คุมไฟปลูกต้นไม้ อุณหภูมิ และหน้าต่างระบายลม!",
    "theme": "smart-greenhouse",
    "oledPreview": "29.4C LUX:42% GROW:ON",
    "callout": "ECO FARM!",
    "introEn": "Our Grand-Finale #60 PBL Capstone! Build a self-regulating <span class=\"hl-en\">Autonomous Smart Greenhouse</span> that fuses <span class=\"hl-en\">LDR Sunlight (#06)</span> + <span class=\"hl-en\">DS18B20 Soil/Air Temp (#08)</span> to auto-switch <span class=\"hl-en\">Red+Blue Photosynthesis Grow-Lights (#12)</span> AND actuate a <span class=\"hl-en\">Servo Roof Vent</span>!",
    "introTh": "โปรเจกต์ที่ #60 สุดยอดโครงงาน PBL บูรณาการ! สร้าง <span class=\"hl-th\">โรงเรือนเกษตรอัจฉริยะดูแลต้นไม้อัตโนมัติ</span> ผสานข้อมูล <span class=\"hl-th\">วัดแสงอาทิตย์ LDR (#06)</span> และ <span class=\"hl-th\">อุณหภูมิดิน/อากาศ DS18B20 (#08)</span> เพื่อสั่งเปิด <span class=\"hl-th\">ไฟสังเคราะห์แสงสีม่วงแดง-น้ำเงิน (#12)</span> เมื่อฟ้าครึ้ม และสั่ง <span class=\"hl-th\">เซอร์โวเปิดหน้าต่างหลังคา</span> ระบายอากาศเมื่อโรงเรือนร้อนเกินไป!",
    "buddyEn": "\"Real AgriTech vertical farms use Red (`660 nm`) + Blue (`450 nm`) LEDs because plant chlorophyll absorbs those exact wavelengths best—while automated roof vents prevent leaf heat-stress!\"",
    "buddyTh": "\"ฟาร์มแนวตั้ง AgriTech ยุคใหม่ใช้ไฟสีแดงผสมสีน้ำเงิน (แสงสีม่วงชมพู) เพราะคลอโรฟิลล์ของพืชดูดซับความยาวคลื่นคู่นี้ไปสังเคราะห์แสงได้ดีที่สุด พร้อมเปิดช่องลมหลังคาอัตโนมัติไม่ให้ใบพืชเฉาความร้อน!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Dual-Loop Environmental Control</span> — Independent closed loops for Photoperiod (Light) &amp; Climate (Temp).",
        "th": "<span class=\"hl-th\">ระบบควบคุมสภาพแวดล้อม 2 วงจรคู่ขนาน</span> ดูแลทั้งปริมาณแสงและอุณหภูมิไปพร้อมกันอัตโนมัติ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Chlorophyll Grow-Spectrum</span> — Mixes `(85, 0, 75)` Red+Blue magenta photons on RGB Strip (#12)!",
        "th": "<span class=\"hl-th\">สเปกตรัมแสงเพื่อการสังเคราะห์ด้วยแสง</span> ผสมแม่สีแดงและน้ำเงินช่วยเสริมการเจริญเติบโตของต้นกล้า"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Hysteresis Roof Damper</span> — Opens SG90 skylight above `31.0°C` and seals warmth below `29.5°C`!",
        "th": "<span class=\"hl-th\">บานเกล็ดหลังคากันสวิงอัจฉริยะ</span> เปิดระบายความร้อนเหนือ 31°C และหุบเก็บความชื้นเมื่อเย็นลงต่ำกว่า 29.5°C!"
      }
    ],
    "parts": [
      "b01",
      "b06",
      "b08",
      "b02",
      "servo",
      "b12",
      "b11",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "LDR #06 + Probe #08",
      "inSub": "เช็กแดด + วัดองศา °C",
      "mcuLabel": "2-Loop AgriTech AI",
      "mcuSub": "คุมไฟปลูก + คุมหลังคา",
      "outLabel": "Grow Strip + SG90",
      "outSub": "ไฟม่วงสังเคราะห์แสง!",
      "formula": "GrowLED=(lux<40%)  •  RoofVent=(T>31.0°C .. <29.5°C)"
    },
    "conceptEn": "Place a real small sprout cup (bean or basil seedling!) under a clear plastic/cardboard mini-house frame with RGB Strip (#12) taped along the roof beam and DS18B20 nestled beside the pot!",
    "conceptTh": "นำต้นกล้าถั่วเขียวหรือกระถางต้นไม้เล็ก ๆ มาวางในโครงโรงเรือนจำลอง ติดแถบไฟ RGB (#12) ไว้ใต้คานหลังคา เสียบหัววัดกันน้ำ DS18B20 ลงข้างกระถาง และติดบานพับหน้าต่างเซอร์โวระบายอากาศด้านบนได้เลย!",
    "gogglesEn": "Uses 2 resistors from Box #02: `10kΩ` voltage divider for `LDR (#06)` on `GP27`, and `4.7kΩ` pull-up for `DS18B20 (#08)` on `GP22`!",
    "gogglesTh": "ใช้ตัวต้านทานจาก Box #02 สองจุด: `10kΩ` แบ่งแรงดันให้เซนเซอร์แสงที่ `GP27` และ `4.7kΩ` ดึงไฟขึ้นให้หัววัดอุณหภูมิกันน้ำที่ `GP22` ค่ะ!",
    "sim": {
      "labelEn": "Simulate Cloudy/Sunny Greenhouse Lux (0 – 100%):",
      "labelTh": "ลองจำลองระดับแสงธรรมชาติในโรงเรือน (ต่ำกว่า 40% จะเปิดไฟปลูกต้นไม้สีม่วงอัตโนมัติ!):",
      "min": 0,
      "max": 100,
      "init": 25,
      "unit": "%",
      "cut": 40,
      "op": "<",
      "btnA": "☁️ Cloudy Dusk (22% → Grow-LED ON!)",
      "valA": 22,
      "btnB": "☀️ Sunny Noon (84% → Save Power)",
      "valB": 84,
      "alertTxt": "LOW SUN (< 40%)! Red+Blue Photosynthesis Grow-Strip ACTIVE!",
      "safeTxt": "Abundant Natural Sunlight (>= 40%) • Grow-Lights Saving Energy"
    },
    "hookupModules": [
      {
        "name": "LDR #6 + TEMP #8",
        "pin": "GP27 & GP22",
        "picoPin": "GP22/27",
        "color": "#f59e0b"
      },
      {
        "name": "SG90 ROOF VENT",
        "pin": "SIG → GP16",
        "picoPin": "GP16",
        "color": "#ea580c"
      },
      {
        "name": "GROW #12 + OLED",
        "pin": "GP28 & GP0/1",
        "picoPin": "GP0/1/28",
        "color": "#a855f7"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● FARM POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Servo Red &amp; Grow-Strip 5V"
      },
      {
        "cls": "wire-amber",
        "txt": "● SENSORS (#06, #08, #02): LDR (`3V3`↔<span class=\"pin-hl\">GP27</span>) + 10kΩ to GND | DS18B20 Data → <span class=\"pin-hl\">GP22</span> (+ 4.7kΩ to 3V3)"
      },
      {
        "cls": "wire-purple",
        "txt": "● ACTUATORS (#12, SG90, #11): Grow Strip → <span class=\"pin-hl\">GP28</span> | Roof Servo → <span class=\"pin-hl\">GP16</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Grow-Light Trigger",
        "qEn": "Turn ON supplemental grow-lights when natural sunlight `lux` drops <span class=\"hl-en\">below 40%</span>:",
        "qTh": "สั่งเปิดไฟสังเคราะห์แสงเสริมเมื่อแสงธรรมชาติ `lux` ลดต่ำกว่า `40%`:",
        "opts": [
          {
            "v": "< 40",
            "lbl": "< 40",
            "ok": true,
            "en": "Smart energy efficiency! Uses free sun by day and purple grow-LEDs on cloudy/evening hours!",
            "th": "ประหยัดพลังงานเหมือนฟาร์มจริงค่ะ! ใช้แดดธรรมชาติตอนกลางวัน และเปิดไฟเสริมเฉพาะเมื่อแสงไม่พอ"
          },
          {
            "v": "> 200",
            "lbl": "> 200",
            "ok": false,
            "en": "lux is 0..100%, so > 200 would never turn on!",
            "th": "ค่าแสงมีช่วง 0..100% ถ้าตั้ง > 200 ไฟจะไม่เปิดเลยค่ะ"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "Percentage is never negative!",
            "th": "เปอร์เซ็นต์ไม่ติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Red+Blue Chlorophyll",
        "qEn": "Chlorophyll loves <span class=\"hl-en\">Red + Blue</span> (`Green = 0`)! Pick our magenta grow-light tuple `(85, 0, 75)`:",
        "qTh": "ใบพืชดูดซับแสง <span class=\"hl-th\">สีแดงผสมสีน้ำเงิน</span> ได้ดีที่สุดในการสังเคราะห์ด้วยแสง เลือกค่าสี `(R, G, B)` ชุดใด?",
        "opts": [
          {
            "v": "(85, 0, 75)",
            "lbl": "(85, 0, 75)",
            "ok": true,
            "en": "Real AgriTech spectrum! Red (85) + Blue (75) creates the signature pink-violet vertical-farm glow!",
            "th": "แสงสีม่วงชมพูเอกลักษณ์ของฟาร์มปลูกพืชระบบปิดของจริงเลยค่ะ!"
          },
          {
            "v": "(0, 0, 0)",
            "lbl": "(0, 0, 0)",
            "ok": false,
            "en": "(0,0,0) leaves the plants in total darkness!",
            "th": "(0,0,0) คือปิดไฟมืด ต้นไม้ไม่ได้รับแสงค่ะ"
          },
          {
            "v": "(0, 90, 0)",
            "lbl": "(0, 90, 0)",
            "ok": false,
            "en": "Green leaves REFLECT green light instead of absorbing it!",
            "th": "ความรู้วิทย์สุดเจ๋ง: ใบไม้มีสีเขียวเพราะสะท้อนแสงสีเขียวออก จึงดูดซับแดงกับน้ำเงินได้ดีกว่าค่ะ!"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Skylight Heat Limit",
        "qEn": "Swing the roof vent OPEN (`vent(1800)`) if greenhouse temperature `t` rises above `31.0` °C!",
        "qTh": "สั่งกางหน้าต่างหลังคาระบายอากาศเมื่ออุณหภูมิในโรงเรือน `t` สูงเกิน `31.0` องศาเซลเซียส:",
        "opts": [
          {
            "v": "31.0",
            "lbl": "31.0",
            "ok": true,
            "en": "Healthy plant climate! Vents excess heat above 31.0°C and closes cleanly below 29.5°C!",
            "th": "คุมอากาศในโรงเรือนได้เหมาะกับต้นกล้าสุด ๆ ค่ะ! เปิดระบายเมื่อเกิน 31°C และปิดเมื่อเย็นลง"
          },
          {
            "v": "-20.0",
            "lbl": "-20.0",
            "ok": false,
            "en": "-20°C is Arctic blizzard cold!",
            "th": "-20°C เย็นระดับขั้วโลกเลยค่ะ"
          },
          {
            "v": "999.0",
            "lbl": "999.0",
            "ok": false,
            "en": "Plants would wilt long before 999°C!",
            "th": "999°C สูงเกินไป หน้าต่างจะไม่ยอมเปิดระบายความร้อนค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, ADC, I2C",
        "en": "Imports Pin, PWM roof vent, ADC sun sensor, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โวหลังคา, เซนเซอร์แสง ADC และจอ I2C"
      },
      {
        "c": "import onewire, ds18x20, ssd1306, neopixel, time",
        "en": "Imports waterproof soil/air probe, OLED, and RGB grow-strip.",
        "th": "นำเข้าไดรเวอร์หัววัดอุณหภูมิกันน้ำ จอภาพ และแถบไฟปลูกต้นไม้"
      },
      {
        "c": "ds = ds18x20.DS18X20(onewire.OneWire(Pin(22))); rom = ds.scan()[0]",
        "en": "DS18B20 probe nestled in plant pot on GP22!",
        "th": "หัววัดสเตนเลสเสียบวัดอุณหภูมิในกระถางต้นกล้าที่ขา GP22!"
      },
      {
        "c": "ldr = ADC(27); srv = PWM(Pin(16)); srv.freq(50)",
        "en": "Sunlight sensor on GP27 and skylight servo on GP16.",
        "th": "เซนเซอร์วัดแดดที่ GP27 และเซอร์โวเปิดหน้าต่างหลังคาที่ GP16"
      },
      {
        "c": "grow = neopixel.NeoPixel(Pin(28), 8)",
        "en": "8-LED Red+Blue Photosynthesis Grow-Bar on GP28.",
        "th": "แถบไฟสังเคราะห์แสง 8 ดวงบนคานหลังคาที่ขา GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Smart Farm telemetry dashboard.",
        "th": "หน้าจอศูนย์ควบคุมฟาร์มอัจฉริยะ"
      },
      {
        "c": "def vent(us): srv.duty_ns(us*1000); time.sleep_ms(180); srv.duty_ns(1500000)",
        "en": "Actuates skylight damper for 0.18s then locks neutral brake.",
        "th": "สั่งเปิดหรือปิดหน้าต่างหลังคา 0.18 วินาทีแล้วเบรกหยุดนิ่ง"
      },
      {
        "c": "is_open = False",
        "en": "Tracks skylight state.",
        "th": "จำสถานะบานหน้าต่างหลังคา"
      },
      {
        "c": "while True:",
        "en": "24/7 Autonomous Greenhouse AI loop!",
        "th": "ลูปสมองกลดูแลโรงเรือนเกษตรอัตโนมัติ!"
      },
      {
        "c": "    ds.convert_temp(); time.sleep_ms(750); t = ds.read_temp(rom)",
        "en": "Measures real-time pot/canopy temperature (°C).",
        "th": "อ่านค่าอุณหภูมิจริงในโรงเรือน"
      },
      {
        "c": "    lux = (ldr.read_u16() * 101) // 65536",
        "en": "Measures natural sunlight level (0..100%).",
        "th": "วัดความเข้มแสงธรรมชาติ 0..100%"
      },
      {
        "c": "    lamp_on = lux {{1}}",
        "en": "CONTROL LOOP 1: Needs grow-light if sun < 40%!",
        "th": "วงจรควบคุมที่ 1: เช็กว่าแสงธรรมชาติต่ำกว่า 40% หรือไม่!",
        "cp": "cp1"
      },
      {
        "c": "    grow.fill({{2}} if lamp_on else (0, 0, 0)); grow.write()",
        "en": "Shines Red+Blue chlorophyll spectrum or saves energy!",
        "th": "เปิดไฟสังเคราะห์แสงสีม่วงแดง-น้ำเงิน หรือปิดพักเมื่อแดดจ้า!",
        "cp": "cp2"
      },
      {
        "c": "    if t > {{3}} and not is_open: vent(1800); is_open = True",
        "en": "CONTROL LOOP 2: Too hot (>31.0°C) → Open skylight!",
        "th": "วงจรควบคุมที่ 2: ร้อนเกิน 31.0°C → สั่งกางหน้าต่างหลังคาระบายลม!",
        "cp": "cp3"
      },
      {
        "c": "    elif t < 29.5 and is_open: vent(1200); is_open = False",
        "en": "Cooled safely (<29.5°C) → Close skylight!",
        "th": "เย็นลงต่ำกว่า 29.5°C → ปิดหน้าต่างรักษาความอบอุ่น!"
      },
      {
        "c": "    oled.fill(0)",
        "en": "Refreshes AgriTech dashboard.",
        "th": "ล้างหน้าจอเตรียมแสดงค่าใหม่"
      },
      {
        "c": "    oled.text(\"{:.1f}C SUN:{}%\".format(t, lux), 0, 2)",
        "en": "Top row: live Celsius & Sunlight %!",
        "th": "บรรทัดบนโชว์องศาความร้อนคู่กับเปอร์เซ็นต์แสงแดด"
      },
      {
        "c": "    oled.text(\"LED:\" + (\"ON \" if lamp_on else \"OFF\") + \" V:\" + (\"OPEN\" if is_open else \"SHUT\"), 0, 18)",
        "en": "Bottom row: Grow-Lamp & Roof-Vent actuator states!",
        "th": "บรรทัดล่างโชว์สถานะไฟปลูกต้นไม้และบานหน้าต่างหลังคา!"
      },
      {
        "c": "    oled.show()",
        "en": "Complete autonomous farm cycle!",
        "th": "อัปเดตข้อมูลฟาร์มอัจฉริยะครบสมบูรณ์!"
      }
    ],
    "states": {
      "aTop": "SUNNY & COOL (27°C, 80%)",
      "aScreen": "27.0C SUN:80% | LED:OFF V:SHUT",
      "aEn": "Zero-Energy Eco Mode",
      "aTh": "แดดดีอากาศเย็น • ประหยัดไฟ",
      "bTop": "CLOUDY & WARM (32°C, 20%)",
      "bScreen": "32.1C SUN:20% | LED:ON V:OPEN",
      "bEn": "Purple Grow-LED + Skylight!",
      "bTh": "เปิดไฟสีม่วง + กางหลังคาระบายลม!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Place the `LDR (#06)` outside or above the purple `Grow-Strip (#12)` so the grow-light doesn't trick its own sun sensor into turning off-and-on!",
        "th": "วางหัววัดแสง `LDR (#06)` ไว้ด้านบนหลังคาเหนือแถบไฟสีม่วง เพื่อไม่ให้แสงจากหลอดไฟในโรงเรือนไปหลอกเซนเซอร์ว่าแดดออกแล้ว (หลักการวางเซนเซอร์จริงของวิศวกรเลยค่ะ!)"
      },
      {
        "color": "rose",
        "en": "2. Waterproof `DS18B20` steel tip can be pushed gently right into damp potting soil to monitor real root-zone temperature!",
        "th": "ปลายสเตนเลสของ `DS18B20` กันน้ำ 100% สามารถปักลงในดินชื้นข้างรากต้นกล้าเพื่อวัดอุณหภูมิดินจริงได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. School PBL Science Fair Showcase — Grow TWO bean cups side-by-side (1 Automated Smart Greenhouse vs 1 Control Cup) and measure stem height with <span class=\"hl-en\">Ruler #22</span> over 7 days!",
        "th": "นำไปจัดแสดงโครงงาน PBL ที่โรงเรียนได้เลย! ปลูกต้นถั่วเขียว 2 กระถางเทียบกัน (ในโรงเรือนอัจฉริยะ vs กระถางปกติ) แล้วใช้ไม้บรรทัด #22 วัดความสูงเทียบกัน 7 วัน!"
      },
      {
        "color": "green",
        "en": "2. Watering Reminder Chime (<span class=\"hl-en\">Box #05 / #21</span>) — Announce a daily watering reminder every 12 hours!",
        "th": "ตั้งเวลาส่งเสียงเพลงเตือนรดน้ำต้นไม้ทุก 12 ชั่วโมง!"
      },
      {
        "color": "amber",
        "en": "3. Dual-Brain Farm Telemetry (<span class=\"hl-en\">C-06 UART Link</span>) — Stream greenhouse Temp &amp; Lux across UART to a desktop monitor board!",
        "th": "เชื่อมสาย UART ส่งข้อมูลจากโรงเรือนริมหน้าต่างเข้ามาโชว์บนจอที่โต๊ะอ่านหนังสือ!"
      }
    ]
  },
  {
    "id": "C-21",
    "level": "Complex",
    "coverPill": "Photovore Light Rover",
    "titleEn": "Braitenberg Light-Seeking Photovore Rover!",
    "titleTh": "หุ่นยนต์รถสำรวจไล่ตามลำแสงไฟฉายอัตโนมัติ (Photovore Rover)!",
    "theme": "photovore-rover",
    "oledPreview": "LUX:84% -> CHARGE!",
    "callout": "LIGHT LOCKED!",
    "introEn": "Bring cyberneticist Valentino Braitenberg's famous <span class=\"hl-en\">Light-Loving Creature (\"Photovore\")</span> to life! Mount <span class=\"hl-en\">LDR Eye (#06)</span> on the nose of your <span class=\"hl-en\">Dual-360°-Servo Rover</span> with a <span class=\"hl-en\">12-LED Halo Ring (#17)</span>—your robot spins slowly scanning the room until it spots your flashlight beam, then locks on and charges straight toward the light!",
    "introTh": "ปลุกชีวิตหุ่นยนต์สิ่งมีชีวิตไซเบอร์เนติกส์ตามทฤษฎีของ Braitenberg <span class=\"hl-th\">หุ่นยนต์นักล่าแสง (Photovore Rover)</span>! ติดดวงตารับแสง <span class=\"hl-th\">LDR (#06)</span> ไว้หน้ารถ <span class=\"hl-th\">เซอร์โวล้อคู่ 360°</span> พร้อม <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> หุ่นยนต์จะหมุนตัวสแกนหาแหล่งกำเนิดแสงรอบห้องช้า ๆ และทันทีที่ส่องไฟฉายล่อ หุ่นจะล็อกเป้าหมายเปลี่ยนไฟเป็นสีทองแล้วพุ่งตรงเข้าหาลำแสงทันที!",
    "buddyEn": "\"Notice how Left & Right wheels mount mirrored on opposite sides of a rover chassis: to drive straight forward, Left wheel spins `1500 + spd` (`CW`) while Right wheel spins `1500 - spd` (`CCW`)!\"",
    "buddyTh": "\"สังเกตการวางมอเตอร์ล้อซ้ายและล้อขวาที่หันหลังชนกันบนตัวถังรถนะ: เวลาจะสั่งให้รถวิ่งตรงไปข้างหน้า ล้อซ้ายต้องหมุน `1500 + spd` ส่วนล้อขวาต้องหมุนสวนทาง `1500 - spd` ล้อทั้งสองจึงจะพารถพุ่งไปทิศเดียวกัน!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Seek-and-Charge Phototaxis</span> — Transitions autonomously between `SCAN_SPIN` (low lux) and `FORWARD_CHARGE` (beam locked!).",
        "th": "<span class=\"hl-th\">พฤติกรรมเคลื่อนที่เข้าหาแสง (Positive Phototaxis)</span> หมุนกวาดหาแสงเมื่อมืด และพุ่งเข้าหาเมื่อพบลำแสงไฟฉาย"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Proportional Photovore Throttle</span> — Brighter beam (`lux`) accelerates wheel torque smoothly up to full speed!",
        "th": "<span class=\"hl-th\">ความเร็วแปรผันตามความสว่างแสง</span> ยิ่งส่องไฟฉายใกล้และสว่าง หุ่นยิ่งเร่งสปีดวิ่งเข้าหาเร็วขึ้น"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Mirrored Differential Kinematics</span> — Pairs `(1500+v, 1500-v)` for straight drive vs `(1500+v, 1500+v)` for zero-radius pivot spin!",
        "th": "<span class=\"hl-th\">จลนศาสตร์ล้อคู่ขับเคลื่อนอิสระ</span> สั่งหมุนตัวอยู่กับที่ 360° และพุ่งตรงด้วยสมการพัลส์คู่ตรงข้าม!"
      }
    ],
    "parts": [
      "b01",
      "servo2",
      "b06",
      "b02",
      "b17",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "Nose LDR #06+10kΩ",
      "inSub": "สแกนหาลำแสงไฟฉาย",
      "mcuLabel": "Spin vs Charge FSM",
      "mcuSub": "มืด=หมุนหา / สว่าง=พุ่ง!",
      "outLabel": "2× 360° Wheels+Halo",
      "outSub": "ล่อด้วยไฟฉายเดินตาม!",
      "formula": "Pivot Spin: L=1630, R=1630  •  Forward Charge: L=1500+v, R=1500-v"
    },
    "conceptEn": "Roll a 2-cm black paper tube hood forward around the nose LDR (#06) so it gains directional tunnel-vision—locking onto your flashlight beam with laser accuracy!",
    "conceptTh": "ม้วนปลอกกระดาษสีเข้มยาว 2 ซม. สวมรอบหัว LDR ด้านหน้ารถเหมือนกล้องส่องทางไกล จะช่วยให้หุ่นมองเห็นเฉพาะทิศที่ไฟฉายส่องตรงหน้า เลี้ยวตามไฟฉายแม่นเหมือนลูกสุนัขเดินตามเลย!",
    "gogglesEn": "Power `VSYS` and BOTH wheel servos from `Box #16 (4×AA + 1N4002)` on the breadboard red rail, and glue a smooth plastic bottle-cap caster under the rear tail!",
    "gogglesTh": "ใช้ไฟจากรางถ่าน `Box #16 + ไดโอด 1N4002` เลี้ยงมอเตอร์ล้อคู่ให้วิ่งไร้สายได้ทั่วห้อง และแปะฝาขวดน้ำพลาสติกลื่น ๆ ไว้ใต้ท้ายรถแทนล้อประคองหลังนะคะ!",
    "sim": {
      "labelEn": "Shine Flashlight Beam Into Rover Nose LDR (0 – 65000 Lux):",
      "labelTh": "ลองส่องไฟฉายล่อด้านหน้าหุ่นยนต์ (เกิน 34000 = ล็อกเป้าพุ่งเดินหน้า!):",
      "min": 0,
      "max": 65000,
      "init": 48000,
      "unit": "ADC",
      "cut": 34000,
      "op": ">=",
      "btnA": "🔦 Flashlight Locked! (52000 → Charge!)",
      "valA": 52000,
      "btnB": "🌑 Searching Room (19000 → Spin)",
      "valB": 19000,
      "alertTxt": "BEAM LOCKED (>= 34000)! Golden Halo + Charging Toward Light!",
      "safeTxt": "Scanning Mode (< 34000) • Cyan Radar Spin Searching For Torch"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/SRVs",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "L/R WHEELS (2x)",
        "pin": "L:GP16 R:GP17",
        "picoPin": "GP16/17",
        "color": "#ea580c"
      },
      {
        "name": "LDR #6 + RING #17",
        "pin": "GP27 & GP28",
        "picoPin": "GP27/28",
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● ROVER POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Left/Right Servos &amp; Ring 5V"
      },
      {
        "cls": "wire-amber",
        "txt": "● NOSE EYE (#06 + #02): LDR (`3V3` ↔ <span class=\"pin-hl\">GP27</span>) | `10kΩ` (<span class=\"pin-hl\">GP27</span> ↔ GND)"
      },
      {
        "cls": "wire-green",
        "txt": "● WHEELS &amp; HALO (#17): Left Servo → <span class=\"pin-hl\">GP16</span> | Right Servo → <span class=\"pin-hl\">GP17</span> | Ring DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Light-Lock Threshold",
        "qEn": "Switch from searching spin into forward charge when `lux >= ...` (`34000`, bright flashlight beam):",
        "qTh": "สั่งเปลี่ยนจากโหมดหมุนสแกนเป็นพุ่งเดินหน้าเข้าหาไฟฉายเมื่อค่าแสง `lux >= ...`:",
        "opts": [
          {
            "v": "34000",
            "lbl": "34000",
            "ok": true,
            "en": "Locked onto the beam! Above ambient room light (~20k), 34000 triggers only on aimed torch beams!",
            "th": "ล็อกเป้าแม่นยำค่ะ! ค่า 34000 สูงกว่าแสงห้องทั่วไป ทำให้หุ่นพุ่งเฉพาะตอนส่องไฟฉายล่อ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": ">= 0 charges blindly into walls even in pitch darkness!",
            "th": ">= 0 หุ่นจะวิ่งชนกำแพงมั่วแม้ในห้องมืดสนิทค่ะ"
          },
          {
            "v": "99999",
            "lbl": "99999",
            "ok": false,
            "en": "16-bit ADC max is 65535, so 99999 would spin forever!",
            "th": "เกินค่าสูงสุด 65535 หุ่นจะหมุนติ้วไม่ยอมวิ่งเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Mirrored Right-Wheel Forward",
        "qEn": "Left wheel drives forward with `(1500 + v)`. Since Right wheel faces the opposite side of the chassis, drive it forward with `(1500 ... v)`:",
        "qTh": "ล้อซ้ายหมุนเดินหน้าด้วย `1500 + v` ส่วนล้อขวาที่ติดหันหลังชนกันต้องสั่งด้วยเครื่องหมายใดเพื่อให้รถพุ่งตรงไปข้างหน้า?",
        "opts": [
          {
            "v": "-",
            "lbl": "1500 - v",
            "ok": true,
            "en": "Robotics Rule #1! Mirrored wheels need opposite +/- signs around 1500 µs to roll straight!",
            "th": "กฎเหล็กหุ่นยนต์ล้อคู่เลยค่ะ! มอเตอร์วางสลับซ้าย-ขวา ต้องใช้ 1500 + v คู่กับ 1500 - v จึงจะวิ่งตรง"
          },
          {
            "v": "+",
            "lbl": "1500 + v",
            "ok": false,
            "en": "Giving both mirrored wheels +v makes the rover spin in circles instead of rolling forward!",
            "th": "ถ้าบวกทั้งคู่ ล้อจะหมุนสวนทางกันทำให้รถหมุนติ้วอยู่กับที่ค่ะ"
          },
          {
            "v": "*",
            "lbl": "1500 * v",
            "ok": false,
            "en": "1500 * 300 overflows servo pulse bounds!",
            "th": "การคูณจะทำให้ค่าพัลส์ทะลุสเปกเซอร์โวค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Zero-Radius Search Spin",
        "qEn": "When no beam is seen (`else:`), give BOTH wheels the same `1630000` ns pulse so the rover pivots smoothly on the spot!",
        "qTh": "ในโหมดหมุนตัวหาแสง (`else:`) เมื่อสั่งล้อซ้าย `1630000` ns ต้องสั่งล้อขวาเท่าไหร่เพื่อให้รถหมุนรอบจุดศูนย์กลางตัวเอง?",
        "opts": [
          {
            "v": "1630000",
            "lbl": "1630000",
            "ok": true,
            "en": "Equal pulses on mirrored wheels = pure zero-radius radar pivot!",
            "th": "ถูกต้องค่ะ! พัลส์ค่าเดียวกันบนมอเตอร์ที่หันตรงข้าม จะทำให้ล้อหนึ่งเดินหน้า-ล้อหนึ่งถอยหลัง หมุนตัวสแกนอยู่กับที่เป๊ะ"
          },
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": false,
            "en": "Stopping the right wheel makes a wide circle instead of a tight center pivot.",
            "th": "ถ้าล้อขวาหยุดนิ่ง รถจะตีวงกว้างแทนการหมุนรอบจุดศูนย์กลางค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 disables right wheel PWM!",
            "th": "0 มอเตอร์ล้อขวาจะไม่ทำงานค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM",
        "en": "Imports Pin, ADC nose eye, and dual-wheel PWM.",
        "th": "ดึงคำสั่งขา Pin, ตารับแสง ADC และ PWM ล้อคู่"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports 12-LED Halo Ring and timer.",
        "th": "นำเข้าวงแหวนไฟ 12 ดวงและเวลา"
      },
      {
        "c": "ldr = ADC(27); np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Directional LDR nose on GP27 and Halo on GP28.",
        "th": "หัววัดแสงหน้ารถที่ GP27 และวงแหวนไฟที่ GP28"
      },
      {
        "c": "wL = PWM(Pin(16)); wR = PWM(Pin(17)); wL.freq(50); wR.freq(50)",
        "en": "Left wheel servo GP16 and Right wheel servo GP17 (50 Hz).",
        "th": "มอเตอร์ล้อซ้ายที่ GP16 และล้อขวาที่ GP17"
      },
      {
        "c": "time.sleep_ms(1500)",
        "en": "1.5s startup pause so you can set rover on the floor!",
        "th": "หน่วงเวลา 1.5 วินาทีหลังเปิดสวิตช์ให้วางหุ่นลงบนพื้นได้ทัน"
      },
      {
        "c": "ang = 0",
        "en": "Radar animation counter.",
        "th": "ตัวแปรหมุนไฟเรดาร์ตอนค้นหา"
      },
      {
        "c": "while True:",
        "en": "Autonomous photovore behavior loop!",
        "th": "ลูปสมองกลหุ่นยนต์นักล่าแสง!"
      },
      {
        "c": "    lux = ldr.read_u16()",
        "en": "Reads forward light intensity (0..65535).",
        "th": "อ่านความเข้มแสงตรงหน้ารถ"
      },
      {
        "c": "    if lux >= {{1}}:",
        "en": "FLASHLIGHT SPOTTED! Charge forward toward beam!",
        "th": "ตรวจพบลำแสงไฟฉาย! ล็อกเป้าพุ่งเดินหน้าเข้าหาแสง!",
        "cp": "cp1"
      },
      {
        "c": "        v = min(380, 140 + (lux - 34000) // 90)",
        "en": "Brighter light → faster forward wheel speed!",
        "th": "แสงยิ่งจ้า ยิ่งเร่งความเร็วล้อพุ่งเข้าหา!"
      },
      {
        "c": "        wL.duty_ns((1500 + v) * 1000); wR.duty_ns((1500 {{2}} v) * 1000)",
        "en": "Drives mirrored Left (+v) & Right (-v) wheels straight!",
        "th": "ขับล้อซ้าย (+v) และล้อขวา (-v) พุ่งตรงไปข้างหน้า!",
        "cp": "cp2"
      },
      {
        "c": "        np.fill((95, 65, 0)); np.write()",
        "en": "Glows triumphant Solar-Gold while charging!",
        "th": "เปล่งแสงสีทองสว่างสดใสขณะวิ่งตามไฟฉาย"
      },
      {
        "c": "    else:",
        "en": "No bright beam ahead → pivot-spin slowly to scan 360°!",
        "th": "ยังไม่เจอลำแสงตรงหน้า → หมุนตัวช้า ๆ สแกนหา 360°!"
      },
      {
        "c": "        wL.duty_ns(1630000); wR.duty_ns({{3}})",
        "en": "Pivots rover smoothly on the spot!",
        "th": "หมุนตัวรอบจุดศูนย์กลางเพื่อกวาดตารับแสงหาไฟฉาย!",
        "cp": "cp3"
      },
      {
        "c": "        np.fill((0, 0, 0)); np[ang % 12] = (0, 75, 95); np[(ang+1) % 12] = (0, 35, 60); np.write(); ang += 1",
        "en": "Spins Cyan radar search-dot around Halo!",
        "th": "หมุนไฟเรดาร์สีฟ้าวนรอบวงแหวนขณะค้นหา"
      },
      {
        "c": "    time.sleep_ms(45)",
        "en": "22 Hz sensor-motor reflex loop!",
        "th": "ตอบสนองไว 22 ครั้งต่อวินาที!"
      }
    ],
    "states": {
      "aTop": "ROOM AMBIENT (< 34k)",
      "aScreen": "PIVOT SPIN • CYAN RADAR",
      "aEn": "Scanning 360° For Light",
      "aTh": "หมุนตัวกวาดหาแสง • ไฟเรดาร์สีฟ้า",
      "bTop": "TORCH SHINED (>= 34k!)",
      "bScreen": "LOCKED! FORWARD CHARGE!",
      "bEn": "Follows Your Flashlight!",
      "bTh": "ล็อกเป้าไฟฉาย • พุ่งเดินตามทันที!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Rover drives backwards away from your flashlight? Swap the `GP16` and `GP17` servo plugs!",
        "th": "ถ้าส่องไฟแล้วรถถอยหลังหนี เพียงสลับสายสัญญาณเซอร์โวคู่ซ้าย-ขวาระหว่างขา `GP16` กับ `GP17` รถจะพุ่งเดินหน้าเข้าหาไฟฉายทันทีค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Bright sunny room triggers charge without a flashlight? Raise `34000` (`{{1}}`) to `46000`!",
        "th": "หากเล่นในห้องที่แดดสว่างมาก ให้เพิ่มเกณฑ์ `34000` เป็น `46000` เพื่อให้หุ่นตอบสนองเฉพาะแสงจ้าจากไฟฉายนะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Photophobe (\"Cockroach Bot\") — Flip the logic! Sit still in the dark, and scurry away at full speed whenever someone turns on the room light!",
        "th": "สลับนิสัยเป็นหุ่นยนต์กลัวแสง! อยู่นิ่งในที่มืด พอเปิดไฟหรือเอาไฟฉายส่องปุ๊บ รีบวิ่งหนีเข้ามุมมืดทันที!"
      },
      {
        "color": "green",
        "en": "2. Auto-Stop Nose Bumper (<span class=\"hl-en\">Box #10 IR</span>) — Add IR obstacle sensor so your rover stops politely 5 cm in front of your shoes!",
        "th": "ติดเซนเซอร์ <span class=\"hl-th\">IR Box #10</span> กันชนหน้ารถ พอวิ่งมาถึงหน้าเท้าเราในระยะ 5 ซม. ให้เบรกหยุดอ้อนน่ารัก ๆ!"
      },
      {
        "color": "amber",
        "en": "3. Happy Bark Chime (<span class=\"hl-en\">Box #05</span>) — Chirp an excited puppy arpeggio each time it locks onto your torch!",
        "th": "พ่วงลำโพงส่งเสียงร้องดีใจเหมือนลูกสุนัขทุกครั้งที่หันมาเจอไฟฉาย!"
      }
    ]
  },
  {
    "id": "C-22",
    "level": "Complex",
    "coverPill": "IR Line-Follower Bot",
    "titleEn": "Autonomous IR Track-Edge Line-Follower Robot!",
    "titleTh": "หุ่นยนต์รถวิ่งเดินตามเส้นเทปดำอัตโนมัติ (IR Line-Follower)!",
    "theme": "line-follower-bot",
    "oledPreview": "TRACK: ON EDGE -> ARC",
    "callout": "ON TRACK!",
    "introEn": "Stick a loop of black electrical tape onto white posterboard and unleash a factory-style <span class=\"hl-en\">Autonomous Guided Vehicle (AGV)</span>! Point <span class=\"hl-en\">IR Reflectance Sensor (#10)</span> straight down `8 mm` above the floor between your <span class=\"hl-en\">2× 360° Wheel Servos</span>—your robot hugs the black-white border around curves automatically while reporting telemetry on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "แปะเทปพันสายไฟสีดำเป็นสนามแข่งบนกระดาษแข็งสีขาว แล้วปล่อย <span class=\"hl-th\">หุ่นยนต์ขนส่งเดินตามเส้นอัตโนมัติ (AGV Line-Follower)</span>! ติดหัววัด <span class=\"hl-th\">เซนเซอร์สะท้อนแสงอินฟราเรด (#10)</span> ก้มมองพื้นห่าง `8 มม.` ด้านหน้ารถ <span class=\"hl-th\">เซอร์โวล้อคู่ 360°</span> หุ่นยนต์จะเลี้ยวเกาะขอบเส้นสีดำไปตามทางโค้งได้เองรอบสนาม พร้อมรายงานสถานะสดบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"How can ONE single IR sensor follow a curved track without getting lost? Follow the LEFT EDGE of the tape! White floor (`0`) → steer gently Right onto tape; Black tape (`1`) → steer gently Left off tape!\"",
    "buddyTh": "\"ความลับวิศวกรรมของการใช้เซนเซอร์ IR ตัวเดียวเดินตามเส้นโค้งได้โดยไม่หลุดรางคือ การเกาะขอบเส้น (Edge-Following)! พอเจอพื้นขาว (`0`) ให้เลี้ยวขวาเข้าหาเทปดำ พอเหยียบเทปดำ (`1`) ให้เลี้ยวซ้ายออกหาขอบขาว รถจะซิกแซ็กเนียนกริบไหลไปตามเส้นโค้งรอบสนามเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">IR Albedo Physics</span> — White paper reflects 940 nm IR (`OUT = 0`), while matte black tape absorbs IR (`OUT = 1`)!",
        "th": "<span class=\"hl-th\">ฟิสิกส์การสะท้อนและดูดกลืนรังสีอินฟราเรด</span> พื้นขาวสะท้อนแสงกลับ (`0`) ส่วนเทปสีดำดูดกลืนแสงไว้ (`1`)"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Single-Sensor Edge-Tracking Control</span> — Differential arc turns `(fast, slow)` hug the boundary continuously.",
        "th": "<span class=\"hl-th\">อัลกอริทึมเกาะแนวรอยต่อขาว-ดำ</span> ปรับความเร็วล้อซ้าย-ขวาต่างกันให้เลี้ยวโค้งนุ่มนวลไม่สะบัดหลุดเส้น"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Lost-Track Safety Timeout</span> — Stops motors safely if lifted off the floor for `> 3 seconds`!",
        "th": "<span class=\"hl-th\">ระบบตัดมอเตอร์นิรภัยเมื่อยกขึ้นจากพื้น</span> หยุดล้ออัตโนมัติหากหลุดออกนอกสนามนานเกิน 3 วินาที!"
      }
    ],
    "parts": [
      "b01",
      "servo2",
      "b10",
      "b11",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "Downward IR #10",
      "inSub": "0=พื้นขาว / 1=เทปดำ!",
      "mcuLabel": "Edge-Hug Steering",
      "mcuSub": "ขาว→โค้งขวา / ดำ→โค้งซ้าย",
      "outLabel": "2× Wheels + OLED",
      "outSub": "วิ่งวนรอบสนามเทปดำ!",
      "formula": "White (0): L=1720, R=1450 (Arc R)  •  Black (1): L=1550, R=1280 (Arc L)"
    },
    "conceptEn": "Use wide black electrical tape (`18–25 mm` wide, or 2 strips side-by-side) with gentle sweeping curves (`radius >= 15 cm`) for velvety-smooth laps!",
    "conceptTh": "ติดเทปดำความกว้างประมาณ `2–3 ซม.` (แปะคู่ 2 เส้นชิดกันยิ่งเกาะแน่น) และทำโค้งมนรัศมีกว้าง `15 ซม.` ขึ้นไป รถจะวิ่งวนครบรอบสนามได้เนียนสุด ๆ!",
    "gogglesEn": "Tune the tiny blue Philips trimmer pot on IR Sensor (#10) with the tip of a small screwdriver so its green LED lights over white paper and turns OFF over black tape at 8 mm height!",
    "gogglesTh": "หมุนจูนตัวต้านทานสีฟ้าเล็ก ๆ บนโมดูล IR (#10) ที่ความสูงเหนือพื้น 8 มม. ให้ไฟสถานะบนบอร์ดติดเมื่อส่องพื้นขาว และดับลงเมื่อเลื่อนมาเหนือเทปสีดำก่อนปล่อยวิ่งนะคะ!",
    "sim": {
      "labelEn": "Slide Downward IR Sensor Across Floor (0 = White Paper, 1 = Black Tape):",
      "labelTh": "ลองเลื่อนหัววัด IR ข้ามรอยต่อพื้นกระดาษขาว (0) กับเส้นเทปสีดำ (1):",
      "min": 0,
      "max": 1,
      "init": 1,
      "unit": "IR",
      "cut": 1,
      "op": ">=",
      "btnA": "⬛ Over Black Tape (IR = 1 → Arc Left)",
      "valA": 1,
      "btnB": "⬜ Over White Floor (IR = 0 → Arc Right)",
      "valB": 0,
      "alertTxt": "BLACK TAPE ABSORBS IR (1)! Left Slow / Right Fast → Arcing Left!",
      "safeTxt": "WHITE PAPER REFLECTS IR (0)! Left Fast / Right Slow → Arcing Right!"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/SRVs",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "DOWNWARD IR #10",
        "pin": "OUT → GP18",
        "picoPin": "GP18",
        "color": "#0284c7"
      },
      {
        "name": "WHEELS + OLED",
        "pin": "GP16,17 & 0/1",
        "picoPin": "GP0/1/16/17",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● AGV BATTERY (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; Both Wheel Servos Red"
      },
      {
        "cls": "wire-line",
        "txt": "● FLOOR IR SENSOR (#10): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OUT → <span class=\"pin-hl\">GP18</span> (aimed down 8mm off floor!)"
      },
      {
        "cls": "wire-green",
        "txt": "● WHEELS &amp; OLED (#11): Left Servo → <span class=\"pin-hl\">GP16</span> | Right Servo → <span class=\"pin-hl\">GP17</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Black Tape IR Reading",
        "qEn": "Matte black tape absorbs IR light (no reflection), so IR Sensor `#10` outputs `...` (`1` HIGH):",
        "qTh": "เทปสีดำด้านจะดูดกลืนแสงอินฟราเรดไม่สะท้อนกลับ ทำให้ขา `OUT` ของเซนเซอร์ IR ส่งค่าลอจิกใดออกมา?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Exact optics! White reflects → 0; Black absorbs → 1!",
            "th": "ฟิสิกส์แสงเป๊ะค่ะ! พื้นขาวสะท้อนแสงได้ 0 ส่วนเทปดำดูดกลืนแสงได้ 1"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 means bright white reflection!",
            "th": "0 คือตอนส่องโดนพื้นสีขาวค่ะ"
          },
          {
            "v": "255",
            "lbl": "255",
            "ok": false,
            "en": "Digital pins output 0 or 1!",
            "th": "ขาดิจิทัลส่งค่าแค่ 0 หรือ 1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Arc Left Off Black Tape",
        "qEn": "When on black tape (`ir == 1`), steer gently Left by running Left wheel slower (`1550000` ns) and Right wheel faster forward (`...` ns = `1.28 ms` mirrored):",
        "qTh": "เมื่อเหยียบเทปดำ ต้องเลี้ยวซ้ายด้วยการชะลอล้อซ้าย (`1550000`) และเร่งล้อขวาเดินหน้า (`1280000` ns):",
        "opts": [
          {
            "v": "1280000",
            "lbl": "1280000",
            "ok": true,
            "en": "Smooth left arc! Right wheel (1500 - 220 = 1280 µs) outpaces Left wheel (1500 + 50 = 1550 µs)!",
            "th": "เลี้ยวโค้งซ้ายนุ่มนวลค่ะ! ล้อขวาหมุนเร็วกว่าล้อซ้าย พาหัวรถเบนกลับหาขอบเส้นพอดี"
          },
          {
            "v": "1720000",
            "lbl": "1720000",
            "ok": false,
            "en": "1720000 reverses the mirrored right wheel sharply right off the tape!",
            "th": "1720000 ล้อขวาจะหมุนถอยหลัง หักขวาหลุดออกจากเส้นเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 turns right servo off!",
            "th": "0 มอเตอร์ล้อขวาจะดับค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Arc Right Back to Tape",
        "qEn": "When over white paper (`else:`), steer gently Right back toward the tape with Left wheel fast forward (`...` ns = `1.72 ms`) and Right wheel slow (`1450000` ns):",
        "qTh": "เมื่ออยู่บนพื้นขาว ต้องเลี้ยวขวากลับเข้าหาเส้นด้วยการเร่งล้อซ้ายเดินหน้าด้วยพัลส์เท่าไหร่ (`1.72 ms`)?",
        "opts": [
          {
            "v": "1720000",
            "lbl": "1720000",
            "ok": true,
            "en": "Hugs the edge like rails! Left wheel (1500 + 220 = 1720 µs) arcs smoothly back onto the black line!",
            "th": "เกาะรางหนึบเลยค่ะ! ล้อซ้ายเร่ง 1720000 ns พาหัวรถโค้งขวากลับมาแตะขอบเทปดำต่อเนื่อง"
          },
          {
            "v": "1280000",
            "lbl": "1280000",
            "ok": false,
            "en": "1280000 drives the left wheel backwards!",
            "th": "1280000 ล้อซ้ายจะถอยหลังค่ะ"
          },
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": false,
            "en": "1500000 stops the left wheel so it turns Left instead of Right!",
            "th": "ถ้าล้อซ้ายหยุดนิ่ง รถจะยิ่งเบนซ้ายหนีห่างจากเส้นค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, dual-wheel PWM, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ล้อคู่ PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED telemetry driver and clock.",
        "th": "นำเข้าจอภาพและเวลา"
      },
      {
        "c": "ir = Pin(18, Pin.IN)",
        "en": "Downward floor IR reflectance sensor on GP18.",
        "th": "เซนเซอร์ IR ก้มส่องเส้นที่ขา GP18"
      },
      {
        "c": "wL = PWM(Pin(16)); wR = PWM(Pin(17)); wL.freq(50); wR.freq(50)",
        "en": "Left wheel GP16 & Right wheel GP17.",
        "th": "เซอร์โวล้อซ้าย GP16 และล้อขวา GP17"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "AGV status display.",
        "th": "หน้าจอบอกสถานะการเกาะเส้น"
      },
      {
        "c": "oled.text(\"SET ON TAPE EDGE\", 0, 12); oled.show(); time.sleep_ms(1800)",
        "en": "1.8s countdown to place nose on left edge of black tape!",
        "th": "ให้เวลา 1.8 วินาทีวางหัวรถคร่อมขอบซ้ายของเส้นเทปดำ"
      },
      {
        "c": "step = 0",
        "en": "Frame divider so OLED updates don't slow steering reflex!",
        "th": "ตัวแปรแบ่งจังหวะวาดจอไม่ให้หน่วงความเร็วการเลี้ยว"
      },
      {
        "c": "while True:",
        "en": "High-speed AGV edge-following loop!",
        "th": "ลูปควบคุมหุ่นยนต์เกาะขอบเส้นความเร็วสูง!"
      },
      {
        "c": "    on_tape = (ir.value() == {{1}})",
        "en": "True (1) over black tape, False (0) over white floor!",
        "th": "เป็นจริง (1) เมื่อเจอเทปสีดำ และเท็จ (0) เมื่อเจอพื้นขาว!",
        "cp": "cp1"
      },
      {
        "c": "    if on_tape:",
        "en": "Over black tape → arc smoothly Left toward edge!",
        "th": "เหยียบเส้นดำ → โค้งซ้ายเบา ๆ หาขอบขาว!"
      },
      {
        "c": "        wL.duty_ns(1550000); wR.duty_ns({{2}})",
        "en": "Left slow (1550 µs), Right fast forward (1280 µs)!",
        "th": "ชะลอล้อซ้าย เร่งล้อขวาพารถเบนซ้าย!",
        "cp": "cp2"
      },
      {
        "c": "    else:",
        "en": "Over white floor → arc smoothly Right back onto tape!",
        "th": "ออกพื้นขาว → โค้งขวากลับเข้าหาเส้นดำ!"
      },
      {
        "c": "        wL.duty_ns({{3}}); wR.duty_ns(1450000)",
        "en": "Left fast forward (1720 µs), Right slow (1450 µs)!",
        "th": "เร่งล้อซ้าย ชะลอล้อขวาพารถเกาะเข้าเส้น!",
        "cp": "cp3"
      },
      {
        "c": "    step += 1",
        "en": "Counts control cycles.",
        "th": "นับรอบการควบคุม"
      },
      {
        "c": "    if step % 12 == 0:",
        "en": "Refreshes OLED every 12th cycle to keep steering snappy!",
        "th": "วาดจอทุก 12 รอบเพื่อให้ลูปคุมมอเตอร์ไวสูงสุด"
      },
      {
        "c": "        oled.fill(0); oled.text(\"AGV LINE BOT\", 16, 2)",
        "en": "AGV header.",
        "th": "หัวข้อหุ่นยนต์ AGV"
      },
      {
        "c": "        oled.text(\"TAPE -> ARC L\" if on_tape else \"WHITE -> ARC R\", 8, 18); oled.show()",
        "en": "Shows live steering decision!",
        "th": "แสดงจังหวะการตัดสินใจเลี้ยวซ้าย/ขวา!"
      },
      {
        "c": "    time.sleep_ms(12)",
        "en": "83 Hz steering reflex!",
        "th": "ตอบสนองเส้นโค้งไว 83 ครั้งต่อวินาที!"
      }
    ],
    "states": {
      "aTop": "NOSE OVER BLACK TAPE",
      "aScreen": "IR = 1 • TAPE -> ARC L",
      "aEn": "Right Wheel Outpaces Left",
      "aTh": "เจอเทปดำ • โค้งซ้ายหาแนวขอบ",
      "bTop": "NOSE OVER WHITE FLOOR",
      "bScreen": "IR = 0 • WHITE -> ARC R",
      "bEn": "Left Wheel Hugs Back In!",
      "bTh": "เจอพื้นขาว • โค้งขวากลับเกาะเส้น!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Place your robot's nose on the <span class=\"hl-en\">LEFT edge</span> of the black tape facing forward (for clockwise tracks, or right edge if servos are swapped)!",
        "th": "วางหัวเซนเซอร์เริ่มต้นตรง <span class=\"hl-th\">ขอบด้านซ้าย</span> ของเส้นเทปดำ รถจะเกาะแนวรอยต่อขาว-ดำวิ่งวนรอบสนามได้ทันทีค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Overshooting tight hairpins? Change `1720000`/`1280000` to `1660000`/`1340000` for gentler cruising speed on tight tracks!",
        "th": "หากสนามตีโค้งหักศอกแคบมาก ลดความเร็วจาก `1720000/1280000` เป็น `1660000/1340000` รถจะเข้าโค้งแคบได้เนียนไม่มีหลุดเลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Warehouse Obstacle Pause (<span class=\"hl-en\">Box #13 Sonar</span>) — Mount HC-SR04 facing forward so the AGV pauses politely if a toy blocks the track!",
        "th": "ติดโซนาร์วัดระยะไว้หน้ารถเหมือนหุ่นยนต์ขนของในโรงงาน พอมีสิ่งกีดขวางขวางรางให้เบรกหยุดรอจนทางโล่งแล้ววิ่งต่อเอง!"
      },
      {
        "color": "green",
        "en": "2. Turn-Signal Strip (<span class=\"hl-en\">Box #12</span>) — Light left amber LEDs during `ARC L` and right amber LEDs during `ARC R`!",
        "th": "พ่วงแถบไฟท้ายแสดงไฟเลี้ยวซ้าย-ขวาตามจังหวะการหักเลี้ยวเกาะเส้น!"
      },
      {
        "color": "amber",
        "en": "3. Station Stop Delivery — Lay a perpendicular black cross-strip where the bot pauses 3 seconds to unload cargo!",
        "th": "สร้างป้ายสถานีจอดส่งของรอบสนามเหมือนรถไฟรางอัตโนมัติ!"
      }
    ]
  },
  {
    "id": "C-23",
    "level": "Complex",
    "coverPill": "Ultrasonic Air Harp",
    "titleEn": "8-String Contactless Ultrasonic Air Harp!",
    "titleTh": "พิณเลเซอร์ไร้สาย 8 เสียง โบกมือกลางอากาศดีดโน้ตครบบันไดเสียง!",
    "theme": "ultrasonic-air-harp",
    "oledPreview": "STRING 5: G4 (392 Hz)",
    "callout": "AIR HARP!",
    "introEn": "Play melodies in thin air without touching a single wire! Unlike a sliding theremin that can sound off-pitch, your <span class=\"hl-en\">Quantized Ultrasonic Air Harp</span> divides `6..38 cm` above <span class=\"hl-en\">HC-SR04 (#13)</span> into <span class=\"hl-en\">8 invisible 4-cm Harp Strings (`C4 D4 E4 F4 G4 A4 B4 C5`)</span>, lighting the plucked rainbow string on <span class=\"hl-en\">8-LED Strip (#12)</span> and showing concert pitch on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "บรรเลงเพลงไพเราะกลางอากาศโดยไม่ต้องสัมผัสสายพิณแม้แต่เส้นเดียว! ต่างจากเครื่องเทเรมินที่เสียงไหลเพี้ยนได้ <span class=\"hl-th\">พิณอากาศอัลตราโซนิก 8 สาย (Quantized Air Harp)</span> ของเราจะแบ่งอากาศระยะ `6..38 ซม.` เหนือหัววัด <span class=\"hl-th\">โซนาร์ (#13)</span> ออกเป็น <span class=\"hl-th\">สายพิณล่องหน 8 เสียงตรงคีย์เป๊ะ (`โด เร มี ฟา ซอล ลา ที โดสูง`)</span> พร้อมจุดไฟสีรุ้งประจำสายบน <span class=\"hl-th\">แถบไฟ 8 ดวง (#12)</span> และโชว์ชื่อโน้ตบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Pitch Quantization (`idx = (cm - 6) // 4`) snaps continuous hand height onto discrete concert scale frequencies—the sameDSP magic behind Auto-Tune and Jean-Michel Jarre's famous Laser Harp!\"",
    "buddyTh": "\"การควอนไทซ์ระดับเสียง (`idx = (cm - 6) // 4`) คือการล็อกระยะมือต่อเนื่องให้ลงล็อกความถี่โน้ตดนตรีมาตรฐานเป๊ะ ๆ ซึ่งเป็นหลักการเดียวกับระบบ Auto-Tune และพิณเลเซอร์บนเวทีคอนเสิร์ตระดับโลก!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">8-Zone Pitch Quantization</span> — Maps `6..37 cm` in `4-cm` steps onto `C4 (262 Hz) .. C5 (523 Hz)`.",
        "th": "<span class=\"hl-th\">การแบ่งโซนความสูงล็อกคีย์ดนตรี 8 ขั้น</span> ช่วงละ 4 ซม. ทำให้เล่นเพลงเป็นทำนองตรงคีย์ทุกตัวโน้ต"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Hand-Out Auto-Mute Gate</span> — Pulling your hand past `38 cm` silences the harp cleanly between phrases!",
        "th": "<span class=\"hl-th\">ระบบตัดเสียงอัตโนมัติเมื่อชักมือออก</span> ยกมือพ้นระยะ 38 ซม. เพื่อหยุดเว้นจังหวะเพลงได้อย่างอิสระ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">1:1 Spatial Rainbow String Bar</span> — Lights LED `0..7` matching the exact invisible air string your palm is plucking!",
        "th": "<span class=\"hl-th\">แถบไฟสายพิณสีรุ้ง 8 ตำแหน่ง</span> มืออยู่สายไหน ไฟสีรุ้งดวงนั้นสว่างตอบสนองทันที!"
      }
    ],
    "parts": [
      "b01",
      "b13",
      "b02",
      "b05",
      "b12",
      "b11"
    ],
    "concept": {
      "inLabel": "Hand 6..38cm (#13)",
      "inSub": "ขยับมือดีดสายล่องหน",
      "mcuLabel": "idx = (cm - 6) // 4",
      "mcuSub": "ล็อกคีย์โน้ต 0..7",
      "outLabel": "Buzzer+Strip+OLED",
      "outSub": "เสียงตรงคีย์ + ไฟสายรุ้ง!",
      "formula": "6–9cm=C4 • 10–13=D4 • 14–17=E4 • 18–21=F4 • 22–25=G4 .. 34–37=C5"
    },
    "conceptEn": "Face your HC-SR04 straight UP toward the ceiling so you can hover your flat palm up and down vertically like playing an invisible staircase of light!",
    "conceptTh": "เสียบตั้งหัวโซนาร์ HC-SR04 ให้เงยหน้าชี้ขึ้นเพดานห้อง แล้วคว่ำฝ่ามือขยับขึ้น-ลงแนวดิ่งเหนือหัววัดเหมือนกดขั้นบันไดเสียงกลางอากาศ จะคุมตัวโน้ตได้นิ่งและแม่นที่สุดเลย!",
    "gogglesEn": "Always include the `1kΩ + 2kΩ` voltage divider (#02) on `Echo → GP3` while powering HC-SR04 `VCC` from `VBUS (5V)`!",
    "gogglesTh": "ต่อวงจรแบ่งแรงดัน `1kΩ + 2kΩ` (#02) คั่นสาย `Echo → GP3` ทุกครั้งเมื่อจ่ายไฟ 5V `VBUS` ให้หัวโซนาร์นะคะ!",
    "sim": {
      "labelEn": "Hover Palm Height Above Ultrasonic Air Harp (6 – 48 cm):",
      "labelTh": "ลองขยับความสูงฝ่ามือเหนือพิณอากาศ (6–37 ซม. = ดีดสายโน้ต 1–8, เกิน 38 ซม. = ปล่อยมือเงียบเสียง):",
      "min": 6,
      "max": 48,
      "init": 23,
      "unit": "cm",
      "cut": 37,
      "op": "<=",
      "btnA": "🤚 Pluck String #5 G4 (23 cm)",
      "valA": 23,
      "btnB": "✋ Hand Lifted Away (44 cm = Mute)",
      "valB": 44,
      "alertTxt": "AIR STRING PLUCKED (<= 37 cm)! Concert Scale Note + Rainbow LED!",
      "safeTxt": "Hand Outside Harp Zone (> 37 cm) • Strings Quiet"
    },
    "hookupModules": [
      {
        "name": "SONAR #13 + 1k/2k",
        "pin": "T:GP2 E:GP3",
        "picoPin": "GP2/GP3",
        "color": "#0284c7"
      },
      {
        "name": "8-STRING LED #12",
        "pin": "DIN → GP28",
        "picoPin": "GP28",
        "color": "#a855f7"
      },
      {
        "name": "OLED + VOICE #5",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● UPWARD SONAR (#13 + #02): VCC → <span class=\"pin-hl\">VBUS</span> | GND → GND | Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ/2kΩ → <span class=\"pin-hl\">GP3</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● 8-STRING BAR (#12): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DIN → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● HARP VOICE (#05) &amp; OLED (#11): Buzzer S → <span class=\"pin-hl\">GP15</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 4-cm String Spacing",
        "qEn": "Quantize hand distance `cm` (`6..37`) into string index `0..7` (`8` strings, each `4` cm tall) with `s = (cm - 6) // ...`:",
        "qTh": "แบ่งช่วงความสูง `6..37 ซม.` ออกเป็นสายพิณ `8` สาย สายละ `4` ซม. ต้องหารตัดเศษด้วยเลขใด (`(cm - 6) // ...`)?",
        "opts": [
          {
            "v": "4",
            "lbl": "4",
            "ok": true,
            "en": "Musical geometry! (6-6)//4 = 0 (C4), and (37-6)//4 = 7 (C5)—all 8 strings fit comfortably!",
            "th": "ลงตัวเป๊ะค่ะ! ระยะห่างสายละ 4 ซม. วางฝ่ามือค้างโน้ตแต่ละตัวได้สบายไม่แกว่งข้ามสาย"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "// 0 crashes Python!",
            "th": "หารด้วย 0 โปรแกรมจะค้างทันทีค่ะ"
          },
          {
            "v": "100",
            "lbl": "100",
            "ok": false,
            "en": "// 100 collapses every hand height onto index 0 (only note C4)!",
            "th": "หาร 100 จะเล่นได้แค่โน้ตโดตัวเดียวทั้งช่วงแขนค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Active Harp Zone Check",
        "qEn": "Only sound a note when `0 <= s < ...` (`8` strings, indices `0..7`); mute cleanly outside that range!",
        "qTh": "สั่งบรรเลงเสียงโน้ตเฉพาะเมื่อหมายเลขสาย `s` อยู่ในช่วง `0 <= s < ...` (มีทั้งหมด 8 สาย คือ `0..7`):",
        "opts": [
          {
            "v": "8",
            "lbl": "8",
            "ok": true,
            "en": "Safe array bounds! Indices 0..7 match HZ[s], NM[s], and strip[s] 1:1 without IndexError!",
            "th": "ปลอดภัยไม่เกิด IndexError ค่ะ! สาย 0 ถึง 7 ตรงกับลิสต์โน้ตและหลอดไฟทั้ง 8 ดวงพอดี"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "< 1 mutes 7 of your 8 harp strings!",
            "th": "< 1 สายพิณอีก 7 เส้นจะเงียบหมดเลยค่ะ"
          },
          {
            "v": "50",
            "lbl": "50",
            "ok": false,
            "en": "s = 12 crashes HZ[12] with IndexError!",
            "th": "ถ้าเกิน 7 คำสั่ง HZ[s] จะแครชด้วย IndexError ทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Mute When Hand Lifted",
        "qEn": "When your hand lifts out of the beam (`else:`), silence the piezo harp cleanly with `buz.duty_u16(...)`:",
        "qTh": "เมื่อยกมือออกจากลำแสงพิณ (`else:`) ต้องสั่ง `buz.duty_u16(...)` เป็นค่าใดเพื่อตัดเสียงให้เงียบสนิท?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Concert silence! 0% duty cycle cuts the note cleanly between musical phrases.",
            "th": "เงียบกริบค่ะ! ค่า 0 ตัดหางเสียงทันทีที่ชักมือออก"
          },
          {
            "v": "32768",
            "lbl": "32768",
            "ok": false,
            "en": "32768 drones the last note endlessly even after you walk away!",
            "th": "32768 เสียงโน้ตตัวสุดท้ายจะดังค้างไม่ยอมหยุดค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "duty_u16 expects unsigned 0..65535!",
            "th": "duty_u16 ห้ามใส่ค่าติดลบค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C, time_pulse_us",
        "en": "Imports Pin, PWM harp voice, I2C OLED, and echo timer.",
        "th": "ดึงคำสั่งขา Pin, เสียงพิณ PWM, จอ I2C และตัวจับเวลาโซนาร์"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 8-LED string bar, and timing.",
        "th": "นำเข้าจอภาพ แถบไฟสายพิณ 8 ดวง และเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN); buz = PWM(Pin(15))",
        "en": "Upward sonar GP2/3 and harp piezo GP15.",
        "th": "โซนาร์ที่ GP2/3 และลำโพงพิณที่ GP15"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "8 rainbow string LEDs on GP28.",
        "th": "ไฟแสดงสายพิณ 8 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Note & cm HUD.",
        "th": "หน้าจอแสดงชื่อตัวโน้ตและความสูงมือ"
      },
      {
        "c": "HZ = [262, 294, 330, 349, 392, 440, 494, 523]",
        "en": "Concert C-Major scale C4..C5!",
        "th": "ความถี่เสียงบันไดเสียง C เมเจอร์ครบ 8 โน้ต!"
      },
      {
        "c": "NM = [\"C4 DO\",\"D4 RE\",\"E4 MI\",\"F4 FA\",\"G4 SOL\",\"A4 LA\",\"B4 TI\",\"C5 DO+\"]",
        "en": "Bilingual solfege labels.",
        "th": "ป้ายชื่อโน้ตสากลและโด-เร-มี"
      },
      {
        "c": "CL = [(95,0,15),(95,35,0),(85,75,0),(0,90,20),(0,80,85),(0,30,95),(55,0,95),(95,0,80)]",
        "en": "8 rainbow colours.",
        "th": "8 เฉดสีรุ้ง"
      },
      {
        "c": "while True:",
        "en": "Real-time air harp performance loop!",
        "th": "ลูปบรรเลงพิณอากาศแบบเรียลไทม์!"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Fires 10 µs ultrasonic beam upward.",
        "th": "ยิงคลื่นเสียงขึ้นไปยังฝ่ามือ"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 15000); cm = 99 if t < 0 else int((t * 0.0343) / 2)",
        "en": "Computes palm height in cm.",
        "th": "คำนวณความสูงของฝ่ามือเป็นซม."
      },
      {
        "c": "    s = (cm - 6) // {{1}}; strip.fill((0,0,0))",
        "en": "Quantizes 6..37 cm into 8 discrete 4-cm harp strings!",
        "th": "แปลงระยะมือเป็นสายพิณล่องหน 0..7 (สายละ 4 ซม.)!",
        "cp": "cp1"
      },
      {
        "c": "    if 0 <= s < {{2}}:",
        "en": "Palm is inside the 8-string air harp beam!",
        "th": "ฝ่ามืออยู่ในเขตสายพิณทั้ง 8 สาย!",
        "cp": "cp2"
      },
      {
        "c": "        buz.freq(HZ[s]); buz.duty_u16(22000); strip[s] = CL[s]; strip.write()",
        "en": "Plays pure concert note & lights matching string LED!",
        "th": "ส่งเสียงโน้ตตรงคีย์พร้อมจุดไฟสีรุ้งประจำสาย!"
      },
      {
        "c": "        oled.fill(0); oled.text(\"STR #\" + str(s+1) + \" (\" + str(cm) + \"cm)\", 4, 2)",
        "en": "Shows active string # and hand height.",
        "th": "แสดงหมายเลขสายและระยะความสูงฝ่ามือ"
      },
      {
        "c": "        oled.text(\"NOTE: \" + NM[s], 4, 18); oled.show()",
        "en": "Shows big musical note name!",
        "th": "โชว์ชื่อตัวโน้ตชัดเจน!"
      },
      {
        "c": "    else:",
        "en": "Hand pulled out of beam → mute cleanly.",
        "th": "ยกมือออกจากลำแสง → หยุดเสียงพักจังหวะ"
      },
      {
        "c": "        buz.duty_u16({{3}}); strip.write(); oled.fill(0); oled.text(\"HOVER PALM 6-37\", 4, 12); oled.show()",
        "en": "Silences harp until next gesture!",
        "th": "ตัดเสียงเงียบสนิทรอจังหวะดีดตัวถัดไป!",
        "cp": "cp3"
      },
      {
        "c": "    time.sleep_ms(35)",
        "en": "Responsive 28 Hz plucking rate!",
        "th": "ตอบสนองมือไวลื่นไหล!"
      }
    ],
    "states": {
      "aTop": "PALM AT 15 cm",
      "aScreen": "STR #3 (15cm) | NOTE: E4 MI",
      "aEn": "Yellow String #3 Glowing",
      "aTh": "วางมือระยะ 15 ซม. • ดีดสายเสียง มี!",
      "bTop": "HAND PULLED AWAY",
      "a2": "",
      "bScreen": "HOVER PALM 6-37",
      "bEn": "Clean Articulated Rest!",
      "bTh": "ชักมือออกข้าง • ตัดจังหวะเงียบกริบ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Hold a flat hardcover book or stiff card in your hand for ultra-crisp acoustic reflections!",
        "th": "เทคนิคเสียงนิ่งกริบ: ลองถือสมุดปกแข็งแบน ๆ ขยับขึ้น-ลงแทนนิ้วมือ คลื่นโซนาร์จะสะท้อนแผ่นเรียบได้นิ่งสนิทไม่มีแกว่งเลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Move your hand SIDEWAYS out of the cone (instead of lifting straight up through higher notes) to articulate staccato repeats of the same note!",
        "th": "เวลาจะดีดโน้ตตัวเดิมซ้ำ (เช่น โด-โด) ให้ขยับมือเฉียงออกด้านข้างลำแสงแล้วสอดกลับเข้ามาที่ความสูงเดิม จะได้จังหวะโน้ตซ้ำคมชัดเหมือนดีดสายพิณจริง!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Pentatonic Scale Mode — Swap `HZ` to `[262, 294, 330, 392, 440, 523, 587, 659]` so ANY random hand wave sounds like an ancient Zen melody!",
        "th": "เปลี่ยนตารางความถี่เป็นบันไดเสียงเพนทาโทนิก โบกมือแบบไหนก็ออกมาเป็นทำนองเพลงเอเชียสุดไพเราะทุกโน้ต!"
      },
      {
        "color": "green",
        "en": "2. Octave Shift Pedal (<span class=\"hl-en\">Box #18 Button</span>) — Hold the Arcade Button with your left hand to double `HZ[s] * 2` into the sparkling high octave!",
        "th": "ใช้มือซ้ายกดปุ่มอาเขตค้างเพื่อยกเสียงสูงขึ้น 1 ออกเทฟ (`× 2`) เล่นได้กว้างถึง 16 ตัวโน้ต!"
      },
      {
        "color": "amber",
        "en": "3. Vibrato Knob (<span class=\"hl-en\">Box #04</span>) — Add gentle `±6 Hz` pitch shimmer controlled by your rotary knob!",
        "th": "พ่วงปุ่มหมุนใส่ลูกคอสั่นเสียง Vibrato ให้หางเสียงพริ้วไหวเหมือนไวโอลิน!"
      }
    ]
  },
  {
    "id": "C-24",
    "level": "Complex",
    "coverPill": "2-Factor PIN+Knock Vault",
    "titleEn": "2-Factor Security Vault (PIN + Secret Knock)!",
    "titleTh": "ตู้เซฟนิรภัย 2 ชั้น (2FA) กดรหัส PIN คู่กับจังหวะเคาะลับเปิดสลักเซอร์โว!",
    "theme": "two-factor-vault",
    "oledPreview": "2FA OK! BOLT OPEN!",
    "callout": "2FA VERIFIED!",
    "introEn": "Real bank vaults and online accounts require <span class=\"hl-en\">Two-Factor Authentication (2FA)</span>! Engineer a physical vault where an intruder who steals your 4-digit <span class=\"hl-en\">Keypad PIN (`#19`)</span> STILL gets blocked unless they also tap 3 rhythmic <span class=\"hl-en\">Physical Secret Knocks (`#09 Tilt/Vibration`)</span> within 4 seconds to retract the <span class=\"hl-en\">SG90 Servo Deadbolt</span>!",
    "introTh": "ระบบธนาคารและบัญชีดิจิทัลยุคใหม่ใช้ <span class=\"hl-th\">การยืนยันตัวตน 2 ขั้นตอน (Two-Factor Authentication: 2FA)</span>! มาสร้างตู้เซฟนิรภัยจริงที่ต่อให้คนแอบรู้รหัสผ่าน 4 หลักบน <span class=\"hl-th\">คีย์แพด (#19)</span> ก็ยังเปิดไม่ได้ ถ้าไม่เคาะรหัสกายภาพขั้นที่ 2 บน <span class=\"hl-th\">เซนเซอร์ตรวจจับแรงสั่น/เอียง (#09)</span> ให้ครบ 3 ครั้งภายในเวลา 4 วินาที เพื่อสั่ง <span class=\"hl-th\">เซอร์โว SG90</span> ถอนสลักกลอนประตู!",
    "buddyEn": "\"Cybersecurity defines 2FA as combining TWO independent factors: Factor 1 = Something You KNOW (your secret PIN `2580`), plus Factor 2 = A Physical Action at the Vault (3 timed knocks)!\"",
    "buddyTh": "\"หลักความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity) นิยาม 2FA ว่าต้องผ่าน 2 ปัจจัยที่แยกจากกัน: ปัจจัยที่ 1 = สิ่งที่คุณรู้ (รหัส PIN `2580`) บวกกับปัจจัยที่ 2 = การยืนยันทางกายภาพหน้าตู้ (เคาะสัญญาณลับ 3 ครั้งภายในเวลาที่กำหนด)!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">3-Stage Security FSM</span> — Enforces strict progression `STAGE_1_PIN → STAGE_2_KNOCK (4s timeout) → UNLOCKED`.",
        "th": "<span class=\"hl-th\">ไฟไนต์สเตตแมชชีนนิรภัย 3 สถานะ</span> บังคับผ่านด่านรหัส PIN ก่อนจึงจะเปิดหน้าต่างเวลารับจังหวะเคาะ 4 วินาที"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Time-Window Challenge Expiry</span> — If 3 knocks aren't completed before `4000 ms`, Stage 2 expires back to LOCKED!",
        "th": "<span class=\"hl-th\">ระบบหมดเวลา OTP/Challenge อัตโนมัติ</span> หากไม่เคาะยืนยันภายใน 4 วินาที ระบบจะตัดกลับไปล็อกขั้นที่ 1 ใหม่ทันที"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Motorized Deadbolt Throw</span> — Retracts SG90 bolt on 2FA pass and re-throws bolt when `*` is pressed!",
        "th": "<span class=\"hl-th\">กลอนสลักไฟฟ้าเซอร์โว</span> ดึงสลักเปิดฝากล่องเมื่อผ่านครบ 2 ด่าน และกด `*` สับกลอนล็อกกลับ!"
      }
    ],
    "parts": [
      "b01",
      "b19",
      "b09",
      "servo",
      "b11",
      "b05",
      "b16"
    ],
    "concept": {
      "inLabel": "PIN #19 → Knock #09",
      "inSub": "ด่าน 1 รหัส → ด่าน 2 เคาะ",
      "mcuLabel": "2FA State Machine",
      "mcuSub": "เช็ก PIN + จับเวลา 4 วิ",
      "outLabel": "SG90 Bolt + OLED",
      "outSub": "ถอนกลอนเปิดตู้เซฟ!",
      "formula": "PIN == '2580' → 4s Window: 3 Knocks on #09 → Retract Deadbolt!"
    },
    "conceptEn": "Tape Tilt/Vibration Switch (#09) upright against your cardboard vault door so tapping the door 3 times jiggles the internal contact cleanly!",
    "conceptTh": "แปะเซนเซอร์เอียง/สั่นสะเทือน (#09) แนบกับบานประตูลังตู้เซฟ เวลาใช้นิ้วเคาะประตูตู้ก๊อก-ก๊อก-ก๊อก 3 ครั้ง ลูกกลิ้งโลหะข้างในจะส่งพัลส์ยืนยันตัวตนขั้นที่ 2 สุดเท่!",
    "gogglesEn": "Power your deadbolt servo from `Box #16 (4×AA + 1N4002)` so mechanical latch friction never resets your security processor!",
    "gogglesTh": "จ่ายไฟเลี้ยงเซอร์โวกลอนประตูผ่านรางถ่าน `Box #16 + ไดโอด 1N4002` เพื่อให้มอเตอร์ดึงสลักกลอนได้แน่นหนาโดยไฟเลี้ยงสมองกลไม่ตกค่ะ!",
    "sim": {
      "labelEn": "Complete 2FA Knocks Within 4-Second Window (0 – 3 knocks):",
      "labelTh": "หลังกดรหัส PIN 2580 ถูกแล้ว ลองเคาะยืนยันขั้นที่ 2 ให้ครบ 3 ครั้ง:",
      "min": 0,
      "max": 3,
      "init": 3,
      "unit": "knocks",
      "cut": 3,
      "op": ">=",
      "btnA": "🔓 3 Secret Knocks! (2FA PASS!)",
      "valA": 3,
      "btnB": "⏳ Only 1 Knock (Timeout -> Relock)",
      "valB": 1,
      "alertTxt": "2FA VERIFIED (PIN + 3 KNOCKS)! Servo Deadbolt Retracted!",
      "safeTxt": "Awaiting Physical Factor 2 (< 3 Knocks) • Vault Still Locked"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/SRV",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "KEYPAD #19+KNOCK #9",
        "pin": "10..13,18..21,22",
        "picoPin": "GP10..22",
        "color": "#7c3aed"
      },
      {
        "name": "BOLT+OLED+BUZ",
        "pin": "GP16, 0/1 & 15",
        "picoPin": "GP0/1/15/16",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● VAULT POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; Servo Red"
      },
      {
        "cls": "wire-purple",
        "txt": "● FACTOR 1 (#19) &amp; FACTOR 2 (#09): Keypad Rows <span class=\"pin-hl\">GP10..13</span>, Cols <span class=\"pin-hl\">GP18..21</span> | Tilt/Knock S → <span class=\"pin-hl\">GP22</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● DEADBOLT, OLED (#11) &amp; ALARM (#05): Servo → <span class=\"pin-hl\">GP16</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Factor 1 PIN Check",
        "qEn": "Advance from Stage 1 (`st == 0`) to Stage 2 (`st = 1`) only when `pin == ...` (`\"2580\"`):",
        "qTh": "ผ่านจากด่านที่ 1 ไปยังด่านที่ 2 เฉพาะเมื่อรหัสที่กดตรงกับ `\"2580\"` (`if pin == ...:`):",
        "opts": [
          {
            "v": "\"2580\"",
            "lbl": "\"2580\"",
            "ok": true,
            "en": "Factor 1 verified! Now opening the 4-second physical knock window!",
            "th": "ผ่านด่านที่ 1 ค่ะ! เปิดหน้าต่างเวลา 4 วินาทีรอรับจังหวะเคาะยืนยันขั้นที่ 2"
          },
          {
            "v": "\"\"",
            "lbl": "\"\"",
            "ok": false,
            "en": "\"\" unlocks Factor 1 with zero digits typed!",
            "th": "\"\" จะผ่านด่านแรกโดยไม่ต้องกดรหัสเลยค่ะ"
          },
          {
            "v": "2580",
            "lbl": "2580",
            "ok": false,
            "en": "pin is a string, so comparing to integer 2580 is always False!",
            "th": "pin เป็นข้อความ (String) ต้องมีเครื่องหมายคำพูด \"2580\" ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 4-Second 2FA Timeout",
        "qEn": "Expire Stage 2 back to locked (`st = 0`) if `time.ticks_diff(time.ticks_ms(), t2) > ...` (`4000` ms = 4s):",
        "qTh": "หากเกินเวลากี่มิลลิวินาที (`4 วินาที`) แล้วยังเคาะไม่ครบ ให้หมดเวลาและตัดกลับไปล็อกด่านแรกใหม่?",
        "opts": [
          {
            "v": "4000",
            "lbl": "4000",
            "ok": true,
            "en": "Strict 4-second 2FA window! Prevents leaving a half-unlocked vault unattended!",
            "th": "ปลอดภัยระดับธนาคารค่ะ! ครบ 4000 ms (4 วินาที) ไม่ยืนยันตัวตน ระบบล็อกกลับอัตโนมัติ"
          },
          {
            "v": "5",
            "lbl": "5",
            "ok": false,
            "en": "5 ms expires before any human hand can knock even once!",
            "th": "5 ms สั้นเกินไป ยกมือมาเคาะไม่ทันแน่นอนค่ะ"
          },
          {
            "v": "-100",
            "lbl": "-100",
            "ok": false,
            "en": "Elapsed time is always > -100, expiring immediately!",
            "th": "-100 จะหมดเวลาทันทีตั้งแต่เฟรมแรกค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Factor 2 Knock Count",
        "qEn": "Retract the servo deadbolt (`st = 2`) once `knocks >= ...` (`3` verified knocks):",
        "qTh": "สั่งถอนกลอนเซอร์โวเปิดตู้เซฟเมื่อนับจังหวะเคาะประตูครบกี่ครั้ง (`if knocks >= ...:`)?",
        "opts": [
          {
            "v": "3",
            "lbl": "3",
            "ok": true,
            "en": "Knock-knock-knock → 2FA PASSED! Deadbolt retracts!",
            "th": "ก๊อก-ก๊อก-ก๊อก ครบ 3 ครั้ง ผ่าน 2FA เปิดสลักตู้เซฟทันทีค่ะ!"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": ">= 0 skips Factor 2 completely without any knock!",
            "th": ">= 0 จะข้ามด่านที่ 2 ไปเลยโดยไม่ต้องเคาะค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "Nobody can knock 99 times in 4 seconds!",
            "th": "เคาะ 99 ครั้งใน 4 วินาทีไม่ทันแน่นอนค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM deadbolt & alarm, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โวกลอนและลำโพง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED display and clock.",
        "th": "นำเข้าจอภาพและเวลา"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "Keypad rows GP10–GP13.",
        "th": "ขาแถวคีย์แพด GP10–GP13"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "Keypad columns GP18–GP21.",
        "th": "ขาคอลัมน์คีย์แพด GP18–GP21"
      },
      {
        "c": "KEYS = [\"123A\",\"456B\",\"789C\",\"*0#D\"]",
        "en": "16-key security pad layout.",
        "th": "ผังปุ่มคีย์แพด"
      },
      {
        "c": "tilt = Pin(22, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Knock/tilt sensor GP22 and buzzer GP15.",
        "th": "เซนเซอร์รับแรงเคาะที่ GP22 และลำโพงที่ GP15"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50); srv.duty_ns(1500000)",
        "en": "Deadbolt servo on GP16.",
        "th": "เซอร์โวกลอนประตูที่ GP16"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "2FA vault console OLED.",
        "th": "หน้าจอศูนย์รักษาความปลอดภัย 2FA"
      },
      {
        "c": "def bolt(us): srv.duty_ns(us*1000); time.sleep_ms(260); srv.duty_ns(1500000)",
        "en": "Throws or retracts 360° bolt cleanly.",
        "th": "ฟังก์ชันเลื่อนกลอนเปิดหรือล็อกแล้วเบรกหยุดนิ่ง"
      },
      {
        "c": "def scan():",
        "en": "Scans matrix keypad.",
        "th": "สแกนปุ่มที่กด"
      },
      {
        "c": "    for r in range(4):",
        "en": "Tests rows.",
        "th": "ไล่ตรวจแถว"
      },
      {
        "c": "        rows[r].low()",
        "en": "Row LOW.",
        "th": "ส่ง LOW"
      },
      {
        "c": "        for c in range(4):",
        "en": "Tests cols.",
        "th": "ตรวจคอลัมน์"
      },
      {
        "c": "            if cols[c].value() == 0: rows[r].high(); return KEYS[r][c]",
        "en": "Returns pressed key.",
        "th": "คืนค่าปุ่มที่กด"
      },
      {
        "c": "        rows[r].high()",
        "en": "Row HIGH.",
        "th": "คืนค่า HIGH"
      },
      {
        "c": "    return None",
        "en": "No key.",
        "th": "ว่าง"
      },
      {
        "c": "st = 0; pin = \"\"; knocks = 0; t2 = 0; lt = tilt.value()",
        "en": "st: 0=Enter PIN, 1=Await 3 Knocks, 2=Unlocked!",
        "th": "สถานะ 0=รอรหัส PIN, 1=รอเคาะ 3 ครั้ง, 2=เปิดตู้เซฟ!"
      },
      {
        "c": "while True:",
        "en": "2FA security state-machine loop!",
        "th": "ลูปตรวจความปลอดภัย 2 ขั้นตอน!"
      },
      {
        "c": "    k = scan()",
        "en": "Reads keypad.",
        "th": "อ่านคีย์แพด"
      },
      {
        "c": "    if st == 0 and k:",
        "en": "STAGE 1: Collecting secret 4-digit PIN.",
        "th": "ด่านที่ 1: รับรหัส PIN 4 หลัก"
      },
      {
        "c": "        buz.freq(1200); buz.duty_u16(18000); time.sleep_ms(40); buz.duty_u16(0)",
        "en": "Key click.",
        "th": "เสียงกดปุ่ม"
      },
      {
        "c": "        if k == \"*\": pin = \"\"",
        "en": "Clears PIN entry.",
        "th": "กด * ล้างรหัส"
      },
      {
        "c": "        elif k == \"#\":",
        "en": "Submit PIN!",
        "th": "กด # ยืนยันรหัส PIN!"
      },
      {
        "c": "            if pin == {{1}}: st = 1; knocks = 0; t2 = time.ticks_ms(); lt = tilt.value()",
        "en": "Factor 1 OK! Starts 4-second Factor 2 knock timer!",
        "th": "รหัสถูก! เปิดเวลา 4 วินาทีเข้าสู่ด่านเคาะประตู!",
        "cp": "cp1"
      },
      {
        "c": "            else: buz.freq(200); buz.duty_u16(24000); time.sleep_ms(400); buz.duty_u16(0)",
        "en": "Wrong PIN alarm buzz!",
        "th": "รหัสผิด ส่งเสียงเตือนทุ้ม"
      },
      {
        "c": "            pin = \"\"",
        "en": "Wipes PIN from RAM immediately.",
        "th": "ล้างรหัสออกจากหน่วยความจำทันที"
      },
      {
        "c": "        else: pin = (pin + k)[-4:]",
        "en": "Buffers up to 4 digits.",
        "th": "เก็บตัวเลข 4 หลัก"
      },
      {
        "c": "        time.sleep_ms(180)",
        "en": "Key debounce.",
        "th": "กันปุ่มเบิ้ล"
      },
      {
        "c": "    elif st == 1:",
        "en": "STAGE 2: Counting physical knocks before 4s timeout!",
        "th": "ด่านที่ 2: จับจังหวะเคาะยืนยันภายใน 4 วินาที!"
      },
      {
        "c": "        if tilt.value() != lt:",
        "en": "Physical knock / shake transition detected!",
        "th": "ตรวจพบแรงเคาะหรือเขย่ารหัสกายภาพ!"
      },
      {
        "c": "            lt = tilt.value(); knocks += 1",
        "en": "Counts +1 knock.",
        "th": "นับจังหวะเคาะเพิ่ม +1"
      },
      {
        "c": "            buz.freq(1500); buz.duty_u16(20000); time.sleep_ms(80); buz.duty_u16(0); time.sleep_ms(120)",
        "en": "Confirms knock registered.",
        "th": "เสียงติ๊งรับจังหวะเคาะ"
      },
      {
        "c": "        if knocks >= {{3}}:",
        "en": "3 knocks verified! 2FA COMPLETE → Retract Deadbolt!",
        "th": "เคาะครบ 3 ครั้ง! ผ่าน 2FA ถอนสลักเปิดตู้เซฟ!",
        "cp": "cp3"
      },
      {
        "c": "            st = 2; bolt(1850)",
        "en": "Retracts servo deadbolt!",
        "th": "หมุนเซอร์โวดึงกลอนเปิดออก"
      },
      {
        "c": "        elif time.ticks_diff(time.ticks_ms(), t2) > {{2}}: st = 0",
        "en": "4s expired without 3 knocks → auto-relock!",
        "th": "เกิน 4 วินาที → หมดเวลา ตัดกลับไปล็อกด่าน 1 ทันที!",
        "cp": "cp2"
      },
      {
        "c": "    elif st == 2 and k == \"*\": st = 0; bolt(1150); time.sleep_ms(220)",
        "en": "Press '*' while open to throw deadbolt LOCKED again!",
        "th": "กด * เพื่อสับกลอนล็อกตู้เซฟกลับเหมือนเดิม"
      },
      {
        "c": "    oled.fill(0)",
        "en": "Clears console.",
        "th": "ล้างหน้าจอ"
      },
      {
        "c": "    if st == 0: oled.text(\"1/2 ENTER PIN:\", 4, 2); oled.text(\"*\" * len(pin) + \"_\", 4, 18)",
        "en": "Masked PIN prompt.",
        "th": "แสดงหน้าจอรอรหัส PIN ด่านที่ 1"
      },
      {
        "c": "    elif st == 1: oled.text(\"2/2 KNOCK x3!\", 8, 2); oled.text(\"KNOCKS: \" + str(knocks) + \"/3\", 8, 18)",
        "en": "Live knock counter!",
        "th": "แสดงตัวนับจังหวะเคาะด่านที่ 2"
      },
      {
        "c": "    else: oled.text(\"2FA VERIFIED!\", 10, 2); oled.text(\"OPEN (*=LOCK)\", 10, 18)",
        "en": "Unlocked banner!",
        "th": "ยืนยัน 2 ขั้นตอนสำเร็จ เปิดตู้แล้ว!"
      },
      {
        "c": "    oled.show(); time.sleep_ms(20)",
        "en": "Crisp 50 Hz security poll.",
        "th": "อัปเดตหน้าจอไวคมชัด"
      }
    ],
    "states": {
      "aTop": "FACTOR 1 PASSED (PIN)",
      "aScreen": "2/2 KNOCK x3! | KNOCKS: 2/3",
      "aEn": "4-Second Challenge Active",
      "aTh": "รหัสผ่าน! รอเคาะยืนยันใน 4 วิ",
      "bTop": "FACTOR 2 PASSED!",
      "bScreen": "2FA VERIFIED! OPEN (*=LOCK)",
      "bEn": "Servo Deadbolt Retracts!",
      "bTh": "ผ่านครบ 2 ด่าน • ถอนกลอนเปิดตู้!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Door knock too subtle to flip `#09`? Tilt the vault box gently 3 times (`Left-Right-Left`)—ball switch `#09` responds 100% every tilt!",
        "th": "หากฝาลังหนาจนเคาะเบา ๆ แล้วลูกกลิ้งไม่ขยับ สามารถใช้วิธีเอียงกล่องซ้าย-ขวา-ซ้าย 3 จังหวะเป็นท่าปลดล็อกลับแทนได้ชัวร์ 100% เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Change `\"2580\"` (`{{1}}`) to your own secret 4-digit code before closing the lid!",
        "th": "เปลี่ยนรหัส `\"2580\"` เป็นรหัสลับ 4 ตัวของคุณเองก่อนประกอบเข้ากล่องสมบัตินะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Three-Factor Vault (`3FA` + <span class=\"hl-en\">Box #06 LDR</span>) — Require PIN + 3 Knocks + shining a flashlight beam onto an optical keyhole!",
        "th": "อัปเกรดเป็นเซฟ 3 ชั้น (3FA)! ต้องกดรหัส + เคาะ 3 ที + ส่องรูกุญแจแสงด้วยไฟฉาย!"
      },
      {
        "color": "green",
        "en": "2. Intruder Photo Trap (<span class=\"hl-en\">Box #21 MP3</span>) — Play a loud guard-dog bark MP3 if someone enters 3 wrong PINs!",
        "th": "พ่วงลำโพง MP3 เปิดเสียงสุนัขเฝ้ายามเห่าเตือนทันทีที่มีคนกดรหัสผิดครบ 3 ครั้ง!"
      },
      {
        "color": "amber",
        "en": "3. Rolling One-Time PIN (`OTP`) — Display a math puzzle `\"OTP: 7x8=?\"` so the PIN changes every single time!",
        "th": "สุ่มโจทย์คูณเลขเป็นรหัสผ่านใช้ครั้งเดียว (One-Time Password) เปลี่ยนใหม่ทุกรอบ!"
      }
    ]
  },
  {
    "id": "C-25",
    "level": "Complex",
    "coverPill": "MP3 Queue Ticket Caller",
    "titleEn": "MP3 Voice Clinic & Cafe Queue Ticket Caller!",
    "titleTh": "ระบบกดเรียกคิวอัจฉริยะ ประกาศเสียงพูด MP3 พร้อมป้ายไฟหน้าเคาน์เตอร์!",
    "theme": "mp3-queue-caller",
    "oledPreview": "SERVING: A-014 [DESK 1]",
    "callout": "NOW SERVING!",
    "introEn": "Build a real hospital, bank, or bubble-tea shop <span class=\"hl-en\">Automated Voice Queue System</span>! Press `A` (`Next Ticket`), `B` (`Recall Current`), or type any custom ticket number + `#` on <span class=\"hl-en\">4×4 Keypad (#19)</span>—your <span class=\"hl-en\">8-LED Counter Sign (#12)</span> flashes attention green, <span class=\"hl-en\">OLED (#11)</span> displays `\"SERVING: A-014\"`, and <span class=\"hl-en\">DFPlayer Mini MP3 (#21)</span> announces the voice track out your `8Ω 2W` speaker!",
    "introTh": "จำลองระบบคิวอัจฉริยะเหมือนในโรงพยาบาล ธนาคาร หรือร้านชานมไข่มุก! กดปุ่ม `A` (`เรียกคิวถัดไป`), ปุ่ม `B` (`ประกาศเรียกซ้ำ`), หรือพิมพ์เลขคิวที่ต้องการแล้วกด `#` บน <span class=\"hl-th\">คีย์แพด 16 ปุ่ม (#19)</span> <span class=\"hl-th\">ป้ายไฟเคาน์เตอร์ 8 ดวง (#12)</span> จะกะพริบสีเขียวเรียกสายตา หน้าจอ <span class=\"hl-th\">OLED (#11)</span> ขึ้นป้าย `\"SERVING: A-014\"` พร้อมสั่ง <span class=\"hl-th\">โมดูล MP3 (#21)</span> ประกาศเสียงพูดออกลำโพงจริง!",
    "buddyEn": "\"Real queue dispensers map integer ticket numbers `1..99` onto pre-recorded audio phrases (`0001.mp3 = Ding-dong! Ticket number 1, please proceed to counter!`) over a 9600-baud UART packet bus!\"",
    "buddyTh": "\"ระบบเรียกคิวของจริงจับคู่หมายเลขคิว `1..99` เข้ากับไฟล์เสียงประกาศในเมมโมรีการ์ด (`0001.mp3 = ติ๊งต่อง! ขอเชิญหมายเลข 1 ที่ช่องบริการค่ะ`) แล้วสั่งเล่นผ่านแพ็กเก็ตข้อมูลซีเรียล UART 9600 bps!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">10-Byte UART Packet Framing</span> — Builds `[0x7E, 0xFF, 0x06, cmd, 0, hi, lo, chkH, chkL, 0xEF]` with 16-bit two's-complement checksum!",
        "th": "<span class=\"hl-th\">การประกอบเฟรมข้อมูล UART 10 ไบต์พร้อม Checksum</span> สั่งเลือกเล่นไฟล์เสียงตามหมายเลขคิวได้อย่างแม่นยำ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">3-Mode Counter Workflow</span> — Supports `Next (+1)`, `Recall Repeat`, and `Direct Jump-to-Number`!",
        "th": "<span class=\"hl-th\">ฟังก์ชันเคาน์เตอร์บริการครบ 3 โหมด</span> กดคิวถัดไป กดเรียกซ้ำ และพิมพ์ข้ามไปเรียกเลขคิวพิเศษได้จริง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Zero-Pad Ticket Formatter</span> — `A-{:03d}` formats `14` cleanly as `\"A-014\"`!",
        "th": "<span class=\"hl-th\">การจัดรูปแบบรหัสบัตรคิวมาตรฐาน</span> เติมเลขศูนย์นำหน้าอัตโนมัติเป็น `A-001` ถึง `A-099` สวยงาม!"
      }
    ],
    "parts": [
      "b01",
      "b19",
      "b21",
      "b02",
      "b11",
      "b12"
    ],
    "concept": {
      "inLabel": "Counter Pad #19",
      "inSub": "A=ถัดไป B=ซ้ำ #=ไปเลข",
      "mcuLabel": "UART1 0x7E..0xEF",
      "mcuSub": "สั่งแทร็กเสียง + ป้ายคิว",
      "outLabel": "8Ω Voice+OLED+LED",
      "outSub": "พูดเรียกคิว + ไฟกะพริบ!",
      "formula": "A: q += 1 → df_play(q)  •  B: df_play(q)  •  Digits + #: q = typed!"
    },
    "conceptEn": "Put MP3 tracks `0001.mp3 .. 0020.mp3` on a FAT32 microSD card in DFPlayer (#21)—recording your own polite cafe voice announcements makes family role-play hilarious!",
    "conceptTh": "อัดเสียงประกาศเรียกคิวสนุก ๆ ของตัวเองเป็นไฟล์ `0001.mp3` ถึง `0020.mp3` ใส่การ์ด microSD เสียบเข้าโมดูล #21 เอาไว้เล่นบทบาทสมมติเปิดร้านคาเฟ่หรือคลินิกที่บ้านได้สมจริงสุด ๆ!",
    "gogglesEn": "Place a `1kΩ` resistor (#02) in series between Pico `GP8 (UART1 TX)` and DFPlayer `RX` (Pin 2) to eliminate digital buzz in the 8Ω speaker!",
    "gogglesTh": "คั่นตัวต้านทาน `1kΩ` (#02) ระหว่างขา `GP8` ของบอร์ด Pico กับขา `RX` ของโมดูล DFPlayer เพื่อให้เสียงประกาศออกลำโพง 8Ω ใสสะอาดไร้เสียงจี่กวนค่ะ!",
    "sim": {
      "labelEn": "Call Next Queue Ticket Number At Counter (1 – 30):",
      "labelTh": "ลองเลื่อนกดเรียกหมายเลขบัตรคิวหน้าเคาน์เตอร์ (A-001 ถึง A-030):",
      "min": 1,
      "max": 30,
      "init": 14,
      "unit": "Ticket",
      "cut": 10,
      "op": ">=",
      "btnA": "📢 Call Ticket A-015 (Next!)",
      "valA": 15,
      "btnB": "🔔 Opening Ticket A-001",
      "valB": 1,
      "alertTxt": "ANNOUNCING TICKET A-010+! Green Counter Strobe + MP3 Voice!",
      "safeTxt": "Announcing Early Queue A-001..009 • Speaker Playing Track!"
    },
    "hookupModules": [
      {
        "name": "4x4 KEYPAD #19",
        "pin": "R:10-13 C:18-21",
        "picoPin": "GP10..21",
        "color": "#10b981"
      },
      {
        "name": "DFPLAYER+SPK #21",
        "pin": "RX ← GP8 (1kΩ)",
        "picoPin": "GP8",
        "color": "#0284c7"
      },
      {
        "name": "OLED + SIGN #12",
        "pin": "GP0/1 & GP28",
        "picoPin": "GP0/1/28",
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-green",
        "txt": "● STAFF KEYPAD (#19): Rows 1..4 → <span class=\"pin-hl\">GP10..GP13</span> | Cols 1..4 → <span class=\"pin-hl\">GP18..GP21</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● DFPLAYER MP3 (#21 + #02): VCC → <span class=\"pin-hl\">VBUS</span> | GND → GND | RX ← `1kΩ` ← <span class=\"pin-hl\">GP8</span> | SPK1/SPK2 → 8Ω Speaker"
      },
      {
        "cls": "wire-amber",
        "txt": "● COUNTER SIGN (#11 &amp; #12): OLED → <span class=\"pin-hl\">GP0/GP1</span> | 8-LED Strip DIN → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • DFPlayer Standard Baud Rate",
        "qEn": "Initialize `UART(1, baudrate=..., tx=Pin(8), rx=Pin(9))` at DFPlayer Mini's factory serial speed (`9600` bps):",
        "qTh": "โมดูลเสียง DFPlayer Mini สื่อสารผ่านพอร์ต UART ด้วยความเร็วมาตรฐานโรงงานกี่บิตต่อวินาที (`baudrate=...`)?",
        "opts": [
          {
            "v": "9600",
            "lbl": "9600",
            "ok": true,
            "en": "Exact datasheet match! DFPlayer Mini always listens at 9600 baud 8N1.",
            "th": "ตรงสเปกดาต้าชีตเป๊ะค่ะ! DFPlayer Mini รับคำสั่งที่ความเร็ว 9600 bps เสมอ"
          },
          {
            "v": "115200",
            "lbl": "115200",
            "ok": false,
            "en": "115200 is 12× too fast—DFPlayer ignores garbled packets!",
            "th": "115200 เร็วเกินไป 12 เท่า โมดูลเสียงจะอ่านคำสั่งไม่ออกค่ะ"
          },
          {
            "v": "50",
            "lbl": "50",
            "ok": false,
            "en": "50 Hz is servo PWM frequency, not UART baud!",
            "th": "50 คือความถี่เซอร์โว ไม่ใช่ความเร็ว UART ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Next-Ticket Increment",
        "qEn": "When counter staff presses `\"A\"` (`Next Customer`), advance ticket number `q` by `+1` (`q = min(99, q + ...)`):",
        "qTh": "เมื่อพนักงานกดปุ่ม `\"A\"` เพื่อเรียกคิวถัดไป ต้องเพิ่มหมายเลขคิว `q` ขึ้นทีละเท่าไหร่?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Ding-dong! Advances smoothly A-001 → A-002 → A-003 and announces the voice track!",
            "th": "ถูกต้องค่ะ! เลื่อนคิวถัดไปทีละ +1 พร้อมส่งเสียงประกาศเรียกทันที"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "+ 0 stays stuck on the same customer forever!",
            "th": "+ 0 เลขคิวจะไม่ขยับไปคนถัดไปเลยค่ะ"
          },
          {
            "v": "-5",
            "lbl": "-5",
            "ok": false,
            "en": "-5 jumps backwards in line!",
            "th": "-5 คิวจะถอยหลังย้อนกลับค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Zero-Padded 3-Digit Format",
        "qEn": "Format ticket `14` as `\"A-014\"` using Python format spec `\"A-{:...}\".format(q)`:",
        "qTh": "จัดรูปแบบตัวเลข `14` ให้มีเลขศูนย์นำหน้าครบ 3 หลักเป็น `\"A-014\"` ด้วยรหัสใด?",
        "opts": [
          {
            "v": "03d",
            "lbl": "03d",
            "ok": true,
            "en": "Crisp airport/clinic formatting! 03d pads integers with leading zeros to width 3!",
            "th": "สวยงามระดับป้ายไฟสนามบินและคลินิกจริงเลยค่ะ! 03d เติมเลข 0 นำหน้าให้ครบ 3 หลักเสมอ"
          },
          {
            "v": ".5f",
            "lbl": ".5f",
            "ok": false,
            "en": ".5f prints 'A-14.00000' with 5 decimal places!",
            "th": ".5f จะกลายเป็นทศนิยม 5 ตำแหน่ง A-14.00000 ค่ะ"
          },
          {
            "v": "x",
            "lbl": "x",
            "ok": false,
            "en": "x prints hexadecimal 'A-e' instead of 'A-014'!",
            "th": "x จะแปลงเป็นเลขฐานสิบหก A-e ลูกค้าดูป้ายคิวงงแน่นอนค่ะ!"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, UART, I2C",
        "en": "Imports Pin, UART1 MP3 bus, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, พอร์ตเสียง UART1 และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 8-LED counter sign, and clock.",
        "th": "นำเข้าจอภาพ ป้ายไฟเคาน์เตอร์ 8 ดวง และเวลา"
      },
      {
        "c": "uart = UART(1, baudrate={{1}}, tx=Pin(8), rx=Pin(9))",
        "en": "Opens 9600-baud serial link to DFPlayer Mini!",
        "th": "เปิดพอร์ตสื่อสาร 9600 bps ไปยังโมดูล MP3!",
        "cp": "cp1"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "Keypad rows GP10–GP13.",
        "th": "ขาแถวคีย์แพด GP10–GP13"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "Keypad cols GP18–GP21.",
        "th": "ขาคอลัมน์คีย์แพด GP18–GP21"
      },
      {
        "c": "KEYS = [\"123A\",\"456B\",\"789C\",\"*0#D\"]",
        "en": "A=Next, B=Recall, *=Clear, #=Call Typed!",
        "th": "ปุ่ม A=คิวถัดไป, B=เรียกซ้ำ, *=ล้าง, #=เรียกเลขที่พิมพ์!"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "8-LED overhead counter sign on GP28.",
        "th": "ป้ายไฟเหนือช่องบริการ 8 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Queue display board.",
        "th": "หน้าจอแสดงหมายเลขคิวปัจจุบัน"
      },
      {
        "c": "def df_cmd(cmd, p=0):",
        "en": "Sends 10-byte packet + 16-bit checksum to DFPlayer.",
        "th": "ส่งคำสั่ง 10 ไบต์พร้อมคำนวณ Checksum เข้าโมดูล MP3"
      },
      {
        "c": "    hi, lo = (p >> 8) & 0xFF, p & 0xFF; ck = (- (0xFF + 0x06 + cmd + hi + lo)) & 0xFFFF",
        "en": "Two's-complement checksum math.",
        "th": "คำนวณรหัสตรวจสอบความถูกต้อง 16 บิต"
      },
      {
        "c": "    uart.write(bytes([0x7E,0xFF,0x06,cmd,0,hi,lo,(ck>>8)&0xFF,ck&0xFF,0xEF]))",
        "en": "Transmits binary frame.",
        "th": "ส่งแพ็กเก็ตไบนารีออกไปทางขา GP8"
      },
      {
        "c": "def scan():",
        "en": "Scans 4×4 keypad.",
        "th": "ฟังก์ชันสแกนปุ่มกด"
      },
      {
        "c": "    for r in range(4):",
        "en": "Loops rows.",
        "th": "ตรวจทีละแถว"
      },
      {
        "c": "        rows[r].low()",
        "en": "Row LOW.",
        "th": "ส่งสัญญาณ LOW"
      },
      {
        "c": "        for c in range(4):",
        "en": "Loops cols.",
        "th": "ตรวจคอลัมน์"
      },
      {
        "c": "            if cols[c].value() == 0: rows[r].high(); return KEYS[r][c]",
        "en": "Returns key character.",
        "th": "คืนตัวอักษรปุ่มที่กด"
      },
      {
        "c": "        rows[r].high()",
        "en": "Row HIGH.",
        "th": "คืนค่า HIGH"
      },
      {
        "c": "    return None",
        "en": "No key.",
        "th": "ว่าง"
      },
      {
        "c": "def call_q(n):",
        "en": "Flashes counter LEDs & plays spoken ticket track n!",
        "th": "ฟังก์ชันกะพริบไฟเรียกสายตาพร้อมประกาศเสียงคิวที่ n!"
      },
      {
        "c": "    df_cmd(0x03, n)",
        "en": "Command 0x03 plays track n (0001.mp3..0099.mp3)!",
        "th": "สั่งเล่นไฟล์เสียงลำดับที่ n ออกลำโพง"
      },
      {
        "c": "    for _ in range(3): strip.fill((0,90,30)); strip.write(); time.sleep_ms(110); strip.fill((0,0,0)); strip.write(); time.sleep_ms(90)",
        "en": "3 attention flashes in Emerald Green!",
        "th": "กะพริบไฟสีเขียวเรียกความสนใจ 3 ครั้ง"
      },
      {
        "c": "    strip.fill((0,30,10)); strip.write()",
        "en": "Holds steady counter-open glow.",
        "th": "เปิดไฟเขียวอ่อนแสดงสถานะช่องบริการว่างพร้อมรับลูกค้า"
      },
      {
        "c": "time.sleep_ms(600); df_cmd(0x06, 22); q = 1; buf = \"\"",
        "en": "Sets comfortable speaker volume 22/30.",
        "th": "ตั้งระดับความดังลำโพงที่ 22 จาก 30"
      },
      {
        "c": "while True:",
        "en": "Service counter loop!",
        "th": "ลูปเคาน์เตอร์เรียกคิวอัจฉริยะ!"
      },
      {
        "c": "    k = scan()",
        "en": "Checks staff keypad.",
        "th": "อ่านปุ่มจากพนักงาน"
      },
      {
        "c": "    if k == \"A\": q = min(99, q + {{2}}); call_q(q); time.sleep_ms(220)",
        "en": "A = NEXT TICKET (+1) + voice announcement!",
        "th": "กด A = เรียกคิวถัดไป (+1) พร้อมประกาศเสียง!",
        "cp": "cp2"
      },
      {
        "c": "    elif k == \"B\": call_q(q); time.sleep_ms(220)",
        "en": "B = RECALL current ticket voice announcement!",
        "th": "กด B = ประกาศเรียกหมายเลขปัจจุบันซ้ำอีกครั้ง"
      },
      {
        "c": "    elif k == \"*\": buf = \"\"; time.sleep_ms(180)",
        "en": "Clears typed jump number.",
        "th": "กด * ลบตัวเลขที่พิมพ์ค้าง"
      },
      {
        "c": "    elif k == \"#\" and buf: q = max(1, int(buf)); buf = \"\"; call_q(q)",
        "en": "# = Jump directly to typed ticket number!",
        "th": "กด # ข้ามไปเรียกหมายเลขคิวที่พิมพ์ระบุทันที"
      },
      {
        "c": "    elif k and k in \"0123456789\": buf = (buf + k)[-2:]; time.sleep_ms(180)",
        "en": "Types 1..2 digit ticket number.",
        "th": "พิมพ์ตัวเลขคิว 1-2 หลัก"
      },
      {
        "c": "    oled.fill(0); oled.text(\"NOW SERVING:\", 14, 2)",
        "en": "Queue board header.",
        "th": "ป้ายหัวข้อกำลังให้บริการ"
      },
      {
        "c": "    oled.text(\"A-{:{{3}}}\".format(q) + (\" >\" + buf if buf else \"\"), 20, 18); oled.show(); time.sleep_ms(30)",
        "en": "Displays zero-padded A-014 ticket!",
        "th": "โชว์รหัสคิว A-014 คมชัดหน้าเคาน์เตอร์!",
        "cp": "cp3"
      }
    ],
    "states": {
      "aTop": "PRESSED 'A' (NEXT!)",
      "aScreen": "NOW SERVING: A-014",
      "aEn": "3 Green Flashes + Voice!",
      "aTh": "ไฟกะพริบเรียก • ลำโพงพูดเชิญคิว!",
      "bTop": "TYPED '25' + '#'",
      "bScreen": "NOW SERVING: A-025",
      "bEn": "Direct VIP Queue Jump!",
      "bTh": "กระโดดเรียกคิวที่ระบุพร้อมเสียงทันที!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Copy MP3 files onto your microSD card in numerical order (`0001.mp3`, `0002.mp3`, `0003.mp3`...) inside `/mp3/` or root!",
        "th": "ตั้งชื่อไฟล์เสียงใน microSD เรียงตามลำดับ `0001.mp3`, `0002.mp3` เพื่อให้ตรงกับหมายเลขคิวที่กดเรียกนะคะ!"
      },
      {
        "color": "rose",
        "en": "2. Speaker resets Pico on loud bass peaks? Power DFPlayer `VCC` from `Box #16 (4×AA + 1N4002)` for punchy 2-Watt room-filling sound!",
        "th": "หากเปิดเสียงดังสุดแล้วอยากได้พลังเสียงแน่นเต็ม 2 วัตต์ ต่อไฟเลี้ยงโมดูล MP3 จากรางถ่าน `Box #16` ได้เลยค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Customer Take-a-Ticket Button (<span class=\"hl-en\">Box #18</span>) — Let customers press the big Arcade Button to issue `\"YOUR TICKET: A-019\"` while staff calls `\"SERVING: A-014\"`!",
        "th": "ต่อปุ่มอาเขตเพิ่มเป็นตู้กดรับบัตรคิวฝั่งลูกค้า แสดงทั้งคิวที่รอและคิวที่กำลังเรียก!"
      },
      {
        "color": "green",
        "en": "2. Multi-Counter C/D Desks — Let keys `C` and `D` call `\"A-015 -> DESK 2\"` in Blue vs `\"DESK 1\"` in Green!",
        "th": "แยกสีป้ายไฟและหน้าจอเป็นช่องบริการที่ 1 (สีเขียว) และช่องบริการที่ 2 (สีฟ้า)!"
      },
      {
        "color": "amber",
        "en": "3. Wait-Time Estimator — Measure average seconds between `\"A\"` presses and show `\"EST WAIT: 2m\"`!",
        "th": "คำนวณเวลารอคอยโดยเฉลี่ยต่อคิวโชว์บอกลูกค้าอัตโนมัติ!"
      }
    ]
  },
  {
    "id": "C-26",
    "level": "Complex",
    "coverPill": "4-Bit R-2R DAC Synth",
    "titleEn": "4-Bit R-2R Resistor-Ladder DAC Waveform Lab!",
    "titleTh": "ห้องแล็บสร้างวงจรแปลงดิจิทัลเป็นแอนะล็อก R-2R DAC 4 บิตพล็อตคลื่นสด!",
    "theme": "r2r-dac-synth",
    "oledPreview": "4-BIT DAC: 2.06V [10]",
    "callout": "16 STEPS!",
    "introEn": "RP2040 has 3 ADCs (`Analog → Digital`)—but ZERO built-in true DAC (`Digital → Analog`) pins! Build your own real hardware <span class=\"hl-en\">4-Bit R-2R Resistor-Ladder DAC</span> using only `10kΩ` and `20kΩ` resistors from <span class=\"hl-en\">Box #02</span> across `GP10..GP13`, loop its smooth analog output into `GP26 (ADC0)` AND <span class=\"hl-en\">DT-830B (#23)</span>, and watch a live 16-step staircase / triangle wave plot across <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "รู้ไหมว่าชิป RP2040 มีขาแปลงแอนะล็อกเป็นดิจิทัล (ADC) แต่ไม่มีวงจรแปลงดิจิทัลกลับเป็นแรงดันแอนะล็อกแท้ (DAC) มาให้! วันนี้เราจะสร้างฮาร์ดแวร์ <span class=\"hl-th\">R-2R Resistor Ladder DAC ขนาด 4 บิต</span> ขึ้นมาเองจากตัวต้านทาน `10kΩ (R)` และ `20kΩ (2R)` ใน <span class=\"hl-th\">Box #02</span> เพื่อผสมบิต `0/1` จากขา `GP10..GP13` ให้กลายเป็นแรงดันขั้นบันได 16 ระดับ (`0.00V .. 3.09V`) วัดจริงด้วย <span class=\"hl-th\">มิเตอร์ (#23)</span> พร้อมพล็อตกราฟคลื่นสดบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"By Thevenin's Theorem, every rung of an `R` (`10kΩ`) and `2R` (`20kΩ`) ladder halves the weight of the previous bit (`1/2, 1/4, 1/8, 1/16` of 3.3V)—turning 4 binary GPIO pins into 16 precise analog voltages!\"",
    "buddyTh": "\"ตามทฤษฎีบทของเทวินิน (Thevenin's Theorem) โครงข่ายตัวต้านทาน `R (10kΩ)` สลับกับ `2R (20kΩ)` จะแบ่งน้ำหนักแรงดันของแต่ละบิตลดลงครึ่งหนึ่งพอดี (`1/2, 1/4, 1/8, 1/16` ของ 3.3V) เปลี่ยนขาดิจิทัล 4 ขาที่มีแค่ 0 กับ 1 ให้สร้างแรงดันแอนะล็อกแท้ได้ถึง 16 ระดับ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Thevenin Binary-Weighted Superposition</span> — `V_out = 3.3V × (8·b3 + 4·b2 + 2·b1 + 1·b0) / 16`.",
        "th": "<span class=\"hl-th\">หลักการซ้อนทับแรงดันถ่วงน้ำหนักฐานสอง</span> บิตสูงสุดมีน้ำหนักครึ่งหนึ่งของแรงดันเต็ม 3.3V"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Loopback Self-Oscilloscope</span> — Feeds your homemade DAC output directly into `ADC(26)` to verify every voltage step live!",
        "th": "<span class=\"hl-th\">ออสซิลโลสโคปตรวจคลื่นในตัว</span> ส่งแรงดันแอนะล็อกที่สร้างขึ้นย้อนเข้าขา `GP26` เพื่อวาดรูปคลื่นพิสูจน์ผลจริง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">1% Precision Metal-Film Ladder</span> — Your `Box #02` 1% tolerance `10kΩ` &amp; `20kΩ` (`or two 10kΩ in series!`) produce textbook-straight steps!",
        "th": "<span class=\"hl-th\">ความแม่นยำระดับ 1% จากชุดตัวต้านทานฟิล์มโลหะ</span> ให้กราฟขั้นบันไดเรียบตรงตามทฤษฎีเป๊ะ!"
      }
    ],
    "parts": [
      "b01",
      "b02",
      "b11",
      "b23"
    ],
    "concept": {
      "inLabel": "GP10..13 (4 Bits)",
      "inSub": "ส่งรหัส 0000..1111",
      "mcuLabel": "10kΩ/20kΩ R-2R",
      "mcuSub": "ผสมแรงดัน 16 ระดับ",
      "outLabel": "GP26 Scope + #23",
      "outSub": "กราฟขั้นบันได + วัดโวลต์!",
      "formula": "V_out = 3.30 V × (code / 16)  (Step = 0.206 V per count, 0..15)"
    },
    "conceptEn": "Ladder wiring (4 nodes `N0, N1, N2, N3`): `GND ← 20kΩ ← N0 ← 10kΩ ← N1 ← 10kΩ ← N2 ← 10kΩ ← N3 (= DAC_OUT → GP26)`, and connect `GP10..GP13` into `N0..N3` each through its own `20kΩ` resistor! (No `20kΩ` bag handy? Two `10kΩ` in series = `20kΩ` exact!)",
    "conceptTh": "วิธีเรียงขั้นบันไดบนบอร์ดทดลอง (จุดร่วม 4 จุด `N0..N3`): ต่อ `20kΩ` จาก `GND` เข้า `N0` แล้วคั่นระหว่าง `N0—N1—N2—N3` ด้วยตัวละ `10kΩ` จากนั้นต่อขา `GP10, GP11, GP12, GP13` ผ่านตัวต้านทานขาละ `20kΩ` เข้าจุด `N0, N1, N2, N3` ตามลำดับ แล้วดึงสายผลลัพธ์จาก `N3` เข้าขา `GP26` ได้เลย! (ถ้าหาซอง 20kΩ ไม่เจอ ใช้ `10kΩ` 2 ตัวต่ออนุกรมกันได้ 20kΩ เป๊ะ!)",
    "gogglesEn": "Touch your DT-830B Multimeter (#23, `20V DC`) red probe to node `N3` (`GP26`) and black to `GND` to watch the real analog voltage climb `0.00V → 0.21V → ... → 3.09V`!",
    "gogglesTh": "นำสายสีแดงของมัลติมิเตอร์ #23 (ย่าน `20V DC`) แตะที่จุด `N3 (GP26)` และสายดำแตะ `GND` ดูเข็มตัวเลขโวลต์จริงไต่ขึ้นทีละ `~0.21V` ตรงกับกราฟขั้นบันไดบนจอ OLED เป๊ะ!",
    "sim": {
      "labelEn": "Step 4-Bit Digital Code Into R-2R Ladder (0 = 0000 to 15 = 1111):",
      "labelTh": "ลองเลื่อนค่ารหัสดิจิทัล 4 บิต (0 ถึง 15) เพื่อดูแรงดันแอนะล็อกที่ออกจากวงจร R-2R:",
      "min": 0,
      "max": 15,
      "init": 10,
      "unit": "/15",
      "cut": 8,
      "op": ">=",
      "btnA": "📈 Code 12 (1100 = 2.48 V)",
      "valA": 12,
      "btnB": "📉 Code 4 (0100 = 0.83 V)",
      "valB": 4,
      "alertTxt": "MSB BIT-3 HIGH (Code >= 8)! Output >= 1.65 V Half-Scale!",
      "safeTxt": "Lower Half-Scale (Code 0..7) • Output 0.00 V .. 1.44 V"
    },
    "hookupModules": [
      {
        "name": "4-BIT GPIO 10..13",
        "pin": "20kΩ → N0..N3",
        "picoPin": "GP10..13",
        "color": "#f59e0b"
      },
      {
        "name": "R-2R LADDER #02",
        "pin": "N3 → GP26 (ADC)",
        "picoPin": "GP26",
        "color": "#38bdf8"
      },
      {
        "name": "OLED #11 + DMM #23",
        "pin": "GP0/1 & Probe N3",
        "picoPin": "GP0/GP1",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● 2R INPUT RUNGS (#02): <span class=\"pin-hl\">GP10..GP13</span> → each through `20kΩ` → ladder nodes `N0, N1, N2, N3` (+ `20kΩ` from `N0` to GND)"
      },
      {
        "cls": "wire-line",
        "txt": "● R SPINE &amp; SCOPE: `10kΩ` between `N0-N1`, `N1-N2`, `N2-N3` | Output node `N3` → <span class=\"pin-hl\">GP26</span> &amp; Multimeter #23 Red Probe"
      },
      {
        "cls": "wire-green",
        "txt": "● WAVEFORM OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Extract Bit b From Code",
        "qEn": "Write bit `b` (`0..3`) of `val` (`0..15`) onto `bits[b]` using bitwise shift-and-mask `(val >> b) & ...`:",
        "qTh": "ดึงค่าบิตลำดับที่ `b` (`0` หรือ `1`) ออกจากตัวเลข `val` เพื่อสั่งขา GPIO ด้วย `(val >> b) & ...`:",
        "opts": [
          {
            "v": "1",
            "lbl": "& 1",
            "ok": true,
            "en": "Clean bit extraction! Shifting right by b and masking & 1 isolates each bit 0..3!",
            "th": "แม่นเป๊ะค่ะ! เลื่อนบิตขวา b ตำแหน่งแล้ว & 1 จะแยกค่า 0 หรือ 1 ของแต่ละขาออกมาพอดี"
          },
          {
            "v": "0",
            "lbl": "& 0",
            "ok": false,
            "en": "& 0 forces every pin to 0V forever!",
            "th": "& 0 ทุกขาจะกลายเป็น 0V ตลอดเวลาค่ะ"
          },
          {
            "v": "255",
            "lbl": "& 255",
            "ok": false,
            "en": "Pin.value() expects 1-bit truth, and & 1 isolates strictly bit b!",
            "th": "ต้องใช้ & 1 เพื่อคัดเฉพาะบิตหลักหน่วยตัวเดียวค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 4-Bit Triangle Wave Table",
        "qEn": "A 4-bit unsigned DAC ranges from `0` (`0000`) up to maximum code `...` (`1111` in binary = `2⁴ - 1`):",
        "qTh": "วงจร DAC ขนาด 4 บิต (`0000` ถึง `1111`) มีค่าตัวเลขสูงสุดอยู่ที่เลขฐานสิบเท่าไหร่ (`2⁴ - 1`)?",
        "opts": [
          {
            "v": "15",
            "lbl": "15",
            "ok": true,
            "en": "Exact! 0..15 gives 16 evenly spaced analog voltage steps (0.00V .. 3.09V)!",
            "th": "ถูกต้องค่ะ! 4 บิตแทนค่าได้ 0 ถึง 15 รวม 16 ขั้นแรงดันแอนะล็อก"
          },
          {
            "v": "3",
            "lbl": "3",
            "ok": false,
            "en": "3 is only 2-bit (00..11)!",
            "th": "3 ใช้แค่ 2 บิตค่ะ"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "4 bits cannot exceed 15!",
            "th": "4 บิตเก็บค่าสูงสุดได้แค่ 15 ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Measure Real DAC Voltage",
        "qEn": "Convert `adc.read_u16()` into real measured Volts using `raw * (... / 65535)`:",
        "qTh": "แปลงค่าที่วัดย้อนกลับทาง `adc.read_u16()` เป็นแรงดันโวลต์จริงด้วยตัวคูณอ้างอิงใด?",
        "opts": [
          {
            "v": "3.3",
            "lbl": "3.3",
            "ok": true,
            "en": "Matches your DT-830B multimeter within millivolts!",
            "th": "ตรงกับตัวเลขบนจอมัลติมิเตอร์ #23 ระดับทศนิยมเลยค่ะ!"
          },
          {
            "v": "12.0",
            "lbl": "12.0",
            "ok": false,
            "en": "Pico reference voltage is 3.3V, not 12V!",
            "th": "แรงดันอ้างอิงของบอร์ด Pico คือ 3.3V ไม่ใช่ 12V ค่ะ"
          },
          {
            "v": "0.0",
            "lbl": "0.0",
            "ok": false,
            "en": "0.0 reports 0.00V for every step!",
            "th": "0.0 จะอ่านได้ 0 โวลต์ตลอดค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C",
        "en": "Imports 4-bit GPIO outputs, loopback ADC, and I2C OLED.",
        "th": "ดึงคำสั่งขา GPIO 4 บิต, ขาวัดแรงดันย้อนกลับ ADC และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED oscilloscope canvas and clock.",
        "th": "นำเข้าจอวาดกราฟคลื่นและเวลา"
      },
      {
        "c": "bits = [Pin(p, Pin.OUT) for p in (10, 11, 12, 13)]",
        "en": "GP10=LSB (Bit 0) .. GP13=MSB (Bit 3) driving R-2R!",
        "th": "ขา GP10 (บิตต่ำสุด) ถึง GP13 (บิตสูงสุด) ป้อนเข้าโครงข่าย R-2R!"
      },
      {
        "c": "scope = ADC(26)",
        "en": "Loopback oscilloscope input measuring node N3 on GP26!",
        "th": "ใช้ออสซิลโลสโคปขา GP26 วัดแรงดันผลลัพธ์จากจุด N3"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 live waveform plotter.",
        "th": "หน้าจอพล็อตกราฟขั้นบันไดสด"
      },
      {
        "c": "WAVE = list(range(0, {{2}})) + list(range({{2}}, -1, -1))",
        "en": "31-point symmetric 0→15→0 triangle staircase wave!",
        "th": "สร้างตารางคลื่นสามเหลี่ยมขั้นบันได 0→15→0!",
        "cp": "cp2"
      },
      {
        "c": "trace = [31]*128; idx = 0",
        "en": "128-pixel rolling oscilloscope trace buffer.",
        "th": "บัฟเฟอร์เก็บเส้นกราฟ 128 จุดเต็มความกว้างจอ"
      },
      {
        "c": "while True:",
        "en": "DAC synthesis & live scope capture loop!",
        "th": "ลูปสร้างแรงดันแอนะล็อกและวาดรูปคลื่นสด!"
      },
      {
        "c": "    val = WAVE[idx % len(WAVE)]; idx += 1",
        "en": "Fetches next 4-bit code (0..15).",
        "th": "ดึงรหัสตัวเลข 4 บิตลำดับถัดไป"
      },
      {
        "c": "    for b in range(4): bits[b].value((val >> b) & {{1}})",
        "en": "Outputs 4 binary bits onto GP10..GP13 simultaneously!",
        "th": "ส่งสัญญาณดิจิทัล 4 บิตออกขา GP10..GP13 พร้อมกัน!",
        "cp": "cp1"
      },
      {
        "c": "    time.sleep_ms(2); raw = scope.read_u16()",
        "en": "Lets ladder settle, then samples true analog output!",
        "th": "อ่านค่าแรงดันแอนะล็อกจริงที่ผสมออกจากวงจรตัวต้านทาน!"
      },
      {
        "c": "    volts = raw * ({{3}} / 65535)",
        "en": "Computes measured Volts (0.00..3.09 V)!",
        "th": "คำนวณเป็นค่าแรงดันโวลต์จริง!",
        "cp": "cp3"
      },
      {
        "c": "    y = 31 - ((raw * 21) // 65535)",
        "en": "Maps analog voltage to vertical pixel Y (10..31).",
        "th": "แปลงแรงดันเป็นความสูงกราฟบนจอ"
      },
      {
        "c": "    trace = trace[1:] + [y]; oled.fill(0)",
        "en": "Scrolls staircase trace 1 px left.",
        "th": "เลื่อนกราฟคลื่นไปทางซ้ายต่อเนื่อง"
      },
      {
        "c": "    oled.text(\"C:{:02d} V:{:.2f}V\".format(val, volts), 4, 0)",
        "en": "Header shows 4-bit code & live measured voltage!",
        "th": "แถบบนแสดงรหัส 0..15 คู่กับแรงดันโวลต์ที่วัดได้จริง!"
      },
      {
        "c": "    for x in range(127): oled.line(x, trace[x], x+1, trace[x+1], 1)",
        "en": "Connects continuous staircase waveform across screen!",
        "th": "ลากเส้นกราฟคลื่นขั้นบันได 16 ระดับต่อเนื่องเต็มจอ!"
      },
      {
        "c": "    oled.show(); time.sleep_ms(140)",
        "en": "Paced so Multimeter #23 & human eyes track every rung!",
        "th": "จังหวะพอดีให้มิเตอร์ #23 และสายตาอ่านทันทุกขั้นบันได!"
      }
    ],
    "states": {
      "aTop": "RISING STAIRCASE",
      "aScreen": "C:08 V:1.65V | _.-'\"'-.",
      "aEn": "16 Crisp Voltage Rungs!",
      "aTh": "กราฟไต่ขึ้น 16 ขั้นเรียบเป๊ะตามทฤษฎี!",
      "bTop": "PEAK CODE 15 (1111)",
      "bScreen": "C:15 V:3.09V | 15/16×3.3V",
      "bEn": "Verified On Multimeter #23!",
      "bTh": "แตะยอดคลื่น 3.09V ตรงกับจอมิเตอร์!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. One step jumps uneven on the staircase? Check that `GP13` (MSB) is connected to the `N3` output end (`GP26`) and `GP10` (LSB) is at the `GND`-terminated `N0` end!",
        "th": "หากขั้นบันไดกระโดดไม่เรียงลำดับ เช็กว่าขา `GP13` (บิตสูงสุด) ต่ออยู่ฝั่งปลายเอาต์พุต `N3 (GP26)` และขา `GP10` (บิตต่ำสุด) อยู่ฝั่งปลายที่มี `20kΩ` ลง `GND` นะคะ!"
      },
      {
        "color": "rose",
        "en": "2. Notice why Code `15` (`1111`) equals `15/16 × 3.30V = 3.09V`—every true R-2R DAC has a full-scale of `(2^N - 1) / 2^N × V_ref`!",
        "th": "ความรู้วิศวกรรมระดับมหาวิทยาลัย: ที่รหัสสูงสุด `15 (1111)` แรงดันจะได้ `15/16 × 3.30V = 3.09V` เสมอ ตามสูตรมาตรฐานของวงจร R-2R DAC ทั่วโลก!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Sine-Wave Table Generator — Replace `WAVE` with `import math; [int(7.5 + 7.5*math.sin(i*0.3)) for i in range(21)]` to see a smooth analog sine wave!",
        "th": "เปลี่ยนตาราง `WAVE` เป็นสมการ `math.sin()` เพื่อสังเคราะห์คลื่นไซน์โค้งมนบนจอออสซิลโลสโคป!"
      },
      {
        "color": "green",
        "en": "2. High-Speed Audio Synth (<span class=\"hl-en\">Box #21 8Ω Speaker + 220Ω</span>) — Remove `sleep_ms` &amp; OLED updates inside a tight loop to hear real 4-bit chiptune waveforms!",
        "th": "รันลูปความเร็วระดับไมโครวินาทีเพื่อฟังเสียงคลื่นสามเหลี่ยมและคลื่นฟันเลื่อย 4 บิตสไตล์เกมบอยยุคคลาสสิก!"
      },
      {
        "color": "amber",
        "en": "3. 8-Bit R-2R Upgrade — Add `GP6..GP9` (`4` more rungs from Box #02) for `256` ultra-smooth voltage steps!",
        "th": "ขยายบันไดตัวต้านทานเพิ่มอีก 4 ขาเป็น 8 บิต สร้างแรงดันละเอียดถึง 256 ระดับ!"
      }
    ]
  },
  {
    "id": "C-27",
    "level": "Complex",
    "coverPill": "2.4GHz Wi-Fi Advisor",
    "titleEn": "2.4 GHz Clean Wi-Fi Channel Advisor (Ch 1 / 6 / 11)!",
    "titleTh": "เครื่องสแกนคลื่นรบกวน 2.4 GHz แนะนำช่องสัญญาณ Wi-Fi ที่โล่งที่สุด!",
    "theme": "rf-interference-guard",
    "oledPreview": "C1:42 C6:08 C11:31 ->#6",
    "callout": "BEST: CH 6!",
    "introEn": "Lagging home Wi-Fi? Turn your standalone <span class=\"hl-en\">NRF24L01+ 2.4 GHz Radio Transceiver (#15)</span> into a network engineer's <span class=\"hl-en\">Wi-Fi Channel Congestion Analyzer</span>! It sweeps the 3 non-overlapping 2.4 GHz Wi-Fi bands (`Wi-Fi Ch 1 = 2412 MHz`, `Ch 6 = 2437 MHz`, `Ch 11 = 2462 MHz`), compares live RF collision counts on <span class=\"hl-en\">OLED (#11)</span>, and recommends the cleanest channel with a <span class=\"hl-en\">Green/Amber/Red Halo (#17)</span>!",
    "introTh": "เน็ตบ้านกระตุกเพราะคลื่น Wi-Fi เพื่อนบ้านชนกันอยู่หรือเปล่า? เปลี่ยนโมดูลวิทยุ <span class=\"hl-th\">NRF24L01+ 2.4 GHz (#15)</span> ตัวเดี่ยวของเราให้เป็น <span class=\"hl-th\">เครื่องวิเคราะห์ความหนาแน่นช่องสัญญาณ Wi-Fi</span>! กวาดตรวจจับพลังงานคลื่นรบกวนจริงใน 3 ช่องหลักที่ไม่ซ้อนทับกัน (`Ch 1 = 2412 MHz`, `Ch 6 = 2437 MHz`, `Ch 11 = 2462 MHz`) เทียบกราฟ 3 แท่งสดบนจอ <span class=\"hl-th\">OLED (#11)</span> พร้อมสรุปฟันธงว่าควรตั้งเราเตอร์บ้านเราไว้ที่ช่องไหนและแสดงสีสุขภาพคลื่นบน <span class=\"hl-th\">วงแหวนไฟ (#17)</span>!",
    "buddyEn": "\"NRF24L01+ tunes to `2400 + RF_CH MHz`! That means `RF_CH = 12` hits `2412 MHz` (Wi-Fi Channel 1 center), `RF_CH = 37` hits `2437 MHz` (Channel 6), and `RF_CH = 62` hits `2462 MHz` (Channel 11)!\"",
    "buddyTh": "\"ชิป NRF24L01+ ตั้งความถี่ตามสูตร `2400 + RF_CH MHz`! ดังนั้นค่า `RF_CH = 12` จึงตรงกับ `2412 MHz` (กึ่งกลาง Wi-Fi ช่อง 1), `RF_CH = 37` ตรงกับ `2437 MHz` (ช่อง 6) และ `RF_CH = 62` ตรงกับ `2462 MHz` (ช่อง 11) เป๊ะเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">IEEE 802.11 Band Sweep</span> — Samples `±8 MHz` around `2412 / 2437 / 2462 MHz` via SPI `RPD` register `0x09`.",
        "th": "<span class=\"hl-th\">การกวาดวัดพลังงานคลื่นตามมาตรฐาน IEEE 802.11</span> อ่านรีจิสเตอร์ตรวจจับพาหะคลื่น `0x09` ครอบคลุมความกว้างแต่ละช่อง Wi-Fi"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Argmin Clean-Channel Optimizer</span> — Picks the channel with the lowest RF hit score (`min(scores)`).",
        "th": "<span class=\"hl-th\">อัลกอริทึมเลือกช่องสัญญาณคลื่นรบกวนต่ำสุด</span> เปรียบเทียบทั้ง 3 ย่านแล้วชี้เป้าช่องที่โล่งที่สุดอัตโนมัติ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Airwave Health Halo</span> — Glows Emerald when best channel is quiet, Amber when busy, Red under heavy microwave/router congestion!",
        "th": "<span class=\"hl-th\">ไฟวงแหวนบอกสุขภาพอากาศไร้สาย</span> เขียวคลื่นโล่ง เหลืองปานกลาง แดงคลื่นแน่นหนา!"
      }
    ],
    "parts": [
      "b01",
      "b15",
      "b11",
      "b17"
    ],
    "concept": {
      "inLabel": "NRF24L01+ #15 (3V3)",
      "inSub": "กวาด 2412/2437/2462MHz",
      "mcuLabel": "SPI RPD Reg 0x09",
      "mcuSub": "นับความหนาแน่น 3 ช่อง",
      "outLabel": "OLED Advisor+Halo",
      "outSub": "ชี้เป้าช่อง Wi-Fi โล่งสุด!",
      "formula": "Ch1 = RF 12  •  Ch6 = RF 37  •  Ch11 = RF 62  →  Pick min(hits)!"
    },
    "conceptEn": "Walk next to your Wi-Fi router while downloading a video on your phone—watch your router's active channel bar surge upward in real time!",
    "conceptTh": "ลองถือบอร์ดเดินไปใกล้ ๆ เราเตอร์ Wi-Fi ที่บ้านแล้วกดโหลดคลิปบนมือถือ จะเห็นตัวเลขคลื่นความหนาแน่นของช่องที่เราเตอร์ใช้อยู่พุ่งสูงขึ้นสด ๆ ต่อหน้าต่อตาเลย!",
    "gogglesEn": "CRITICAL SAFETY: NRF24L01+ (#15) `VCC` pin MUST connect ONLY to Pico `3V3` (`Pin 36`)—NEVER `5V / VBUS` (5V destroys the RF silicon chip)!",
    "gogglesTh": "กฎความปลอดภัยสำคัญที่สุด: ขาไฟเลี้ยง `VCC` ของโมดูล NRF24L01+ (#15) ต้องเสียบเข้าช่อง `3V3` เท่านั้น ห้ามต่อเข้า 5V/VBUS เด็ดขาดนะคะ (ส่วนขาสัญญาณ SPI 3.3V ทนทานปลอดภัย 100%)!",
    "sim": {
      "labelEn": "Simulate RF Interference Hits Detected On Channel 1 (0 – 60 hits):",
      "labelTh": "ลองจำลองปริมาณคลื่นรบกวนที่สแกนเจอบน Wi-Fi ช่อง 1 (เทียบกับช่อง 6 ที่มีแค่ 8 hits):",
      "min": 0,
      "max": 60,
      "init": 42,
      "unit": "hits",
      "cut": 25,
      "op": ">=",
      "btnA": "📡 Crowded Ch 1 (45 hits → Pick Ch 6!)",
      "valA": 45,
      "btnB": "🌿 Quiet Airwaves (5 hits → Ch 1 OK!)",
      "valB": 5,
      "alertTxt": "CHANNEL 1 CONGESTED (>= 25 Hits)! Advisor Recommends Clean CH 6!",
      "safeTxt": "Low RF Congestion (< 25 Hits) • Smooth High-Speed Wi-Fi!"
    },
    "hookupModules": [
      {
        "name": "NRF24 #15 (3V3!)",
        "pin": "SPI1:10-14 (3V3)",
        "picoPin": "GP10..14",
        "color": "#38bdf8"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      },
      {
        "name": "HEALTH HALO #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● NRF24L01+ (#15 — <span class=\"hl-en\">3.3V ONLY!</span>): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SCK → <span class=\"pin-hl\">GP10</span>, MOSI → <span class=\"pin-hl\">GP11</span>, MISO → <span class=\"pin-hl\">GP12</span>, CSN → <span class=\"pin-hl\">GP13</span>, CE → <span class=\"pin-hl\">GP14</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● ADVISOR OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● HEALTH HALO (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Wi-Fi Channel 6 Center Offset",
        "qEn": "Wi-Fi Channel 6 centers at `2437 MHz` (`2400 + 37`). What RF channel offset belongs in `CENTERS = [12, ..., 62]`?",
        "qTh": "Wi-Fi ช่อง 6 มีความถี่กลางที่ `2437 MHz` (`2400 + ...`) ต้องใส่ค่าช่อง RF ใดลงในลิสต์ `CENTERS = [12, ..., 62]`?",
        "opts": [
          {
            "v": "37",
            "lbl": "37",
            "ok": true,
            "en": "Exact RF engineering! 2400 + 37 = 2437 MHz (IEEE 802.11 Channel 6 center)!",
            "th": "คำนวณความถี่วิทยุแม่นเป๊ะค่ะ! 2400 + 37 = 2437 MHz ตรงกึ่งกลาง Wi-Fi ช่อง 6"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "2400 + 0 = 2400 MHz (below Wi-Fi Channel 1)!",
            "th": "0 คือ 2400 MHz อยู่นอกย่านช่อง 6 ค่ะ"
          },
          {
            "v": "125",
            "lbl": "125",
            "ok": false,
            "en": "2525 MHz is way above the Wi-Fi band!",
            "th": "125 คือ 2525 MHz ทะลุย่าน Wi-Fi ไปไกลเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Carrier Detect Register (`RPD`)",
        "qEn": "Which NRF24L01+ register (`0x09`) reports `1` whenever incoming RF power exceeds `-64 dBm` (`rd(...) & 1`)?",
        "qTh": "รีจิสเตอร์หมายเลขใดของชิป NRF24L01+ ใช้ตรวจจับว่ามีความแรงคลื่นวิทยุสูงกว่า `-64 dBm` ในอากาศ (`RPD`)?",
        "opts": [
          {
            "v": "0x09",
            "lbl": "0x09",
            "ok": true,
            "en": "Register 0x09 is RPD (Received Power Detector)—the secret behind standalone NRF24 spectrum analyzers!",
            "th": "ถูกต้องค่ะ! รีจิสเตอร์ 0x09 (RPD) ใช้สแกนพลังงานคลื่นในอากาศได้ด้วยโมดูลตัวเดียวโดยไม่ต้องมีตัวส่งคู่"
          },
          {
            "v": "0x00",
            "lbl": "0x00",
            "ok": false,
            "en": "0x00 is CONFIG, which stays constant!",
            "th": "0x00 คือรีจิสเตอร์ตั้งค่า CONFIG ไม่ใช่ตัววัดความแรงคลื่นค่ะ"
          },
          {
            "v": "0xFF",
            "lbl": "0xFF",
            "ok": false,
            "en": "0xFF is NOP status read!",
            "th": "0xFF คือคำสั่ง NOP ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Recommend Quietest Channel",
        "qEn": "To recommend the *cleanest* Wi-Fi channel with the *least* interference, pick `best = sc.index(...(sc))`:",
        "qTh": "การเลือกช่อง Wi-Fi ที่โล่งและสัญญาณกวน *น้อยที่สุด* ต้องหาค่าใดจากลิสต์คะแนนคลื่นกวน `sc`?",
        "opts": [
          {
            "v": "min",
            "lbl": "min",
            "ok": true,
            "en": "Optimal network advice! Lowest RF collision count = fastest, cleanest Wi-Fi channel!",
            "th": "วิศวกรเครือข่ายตัวจริงเลยค่ะ! ช่องที่มีคลื่นรบกวน min(sc) ต่ำที่สุดคือช่องที่เน็ตจะวิ่งลื่นที่สุด"
          },
          {
            "v": "max",
            "lbl": "max",
            "ok": false,
            "en": "max(sc) picks the MOST crowded, jammed channel!",
            "th": "max(sc) จะกลายเป็นเลือกช่องที่คลื่นชนกันหนักที่สุดแทนค่ะ!"
          },
          {
            "v": "sum",
            "lbl": "sum",
            "ok": false,
            "en": "sum(sc) isn't an element in sc and raises ValueError!",
            "th": "sum(sc) ไม่ใช่ค่าของช่องใดช่องหนึ่ง จะเกิด ValueError ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, SPI, I2C",
        "en": "Imports Pin, hardware SPI1 radio bus, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, บัสวิทยุ SPI1 และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Halo Ring, and timing.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ 12 ดวง และเวลา"
      },
      {
        "c": "spi = SPI(1, baudrate=4000000, sck=Pin(10), mosi=Pin(11), miso=Pin(12))",
        "en": "4 MHz SPI1 link to NRF24L01+.",
        "th": "เปิดบัส SPI1 ความเร็ว 4 MHz เชื่อมชิปวิทยุ"
      },
      {
        "c": "csn = Pin(13, Pin.OUT, value=1); ce = Pin(14, Pin.OUT, value=0)",
        "en": "Chip-Select GP13 and RF-Enable GP14.",
        "th": "ขาเลือกชิป GP13 และขาเปิดวงจรรับคลื่น GP14"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED airwave health ring on GP28.",
        "th": "วงแหวนไฟบอกสุขภาพคลื่นที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Wi-Fi advisor OLED.",
        "th": "หน้าจอแนะนำช่อง Wi-Fi"
      },
      {
        "c": "def wr(r, v): csn.low(); spi.write(bytes([0x20|r, v])); csn.high()",
        "en": "Writes NRF24 register r.",
        "th": "ฟังก์ชันเขียนค่ารีจิสเตอร์ชิป NRF24"
      },
      {
        "c": "def rd(r): csn.low(); b = spi.read(2, r); csn.high(); return b[1]",
        "en": "Reads NRF24 register r.",
        "th": "ฟังก์ชันอ่านค่ารีจิสเตอร์ชิป NRF24"
      },
      {
        "c": "wr(0x00, 0x03); wr(0x01, 0x00); time.sleep_ms(5)",
        "en": "Powers up radio in PRX listening mode (Auto-ACK off).",
        "th": "เปิดชิปในโหมดฟังคลื่นวิทยุกว้าง (ปิด Auto-ACK)"
      },
      {
        "c": "CENTERS = [12, {{1}}, 62]; NAMES = [1, 6, 11]",
        "en": "2412 MHz (Ch 1), 2437 MHz (Ch 6), 2462 MHz (Ch 11)!",
        "th": "ความถี่กึ่งกลาง Wi-Fi ช่อง 1 (12), ช่อง 6 (37), ช่อง 11 (62)!",
        "cp": "cp1"
      },
      {
        "c": "while True:",
        "en": "2.4 GHz band sweep & advisor loop!",
        "th": "ลูปสแกนเทียบความหนาแน่นคลื่นทั้ง 3 ช่องหลัก!"
      },
      {
        "c": "    sc = [0, 0, 0]",
        "en": "Resets collision counters for Ch 1, Ch 6, Ch 11.",
        "th": "รีเซ็ตตัวนับคลื่นรบกวนของช่อง 1, 6 และ 11"
      },
      {
        "c": "    for _ in range(12):",
        "en": "12 sweeps across each 16-MHz Wi-Fi channel width.",
        "th": "วนกวาดซ้ำ 12 รอบเพื่อให้จับแพ็กเก็ต Wi-Fi ได้ครบถ้วน"
      },
      {
        "c": "        for i, c in enumerate(CENTERS):",
        "en": "Tests Band 0 (Ch1), Band 1 (Ch6), Band 2 (Ch11).",
        "th": "ไล่ตรวจทีละช่องสัญญาณ"
      },
      {
        "c": "            for off in (-6, -2, 0, 2, 6):",
        "en": "Samples 5 sub-frequencies across the 20-MHz Wi-Fi band.",
        "th": "สุ่มตรวจ 5 ความถี่ย่อยครอบคลุมความกว้างช่อง Wi-Fi"
      },
      {
        "c": "                wr(0x05, c + off); ce.high(); time.sleep_us(170); ce.low()",
        "en": "Tunes synthesizer & listens 170 µs.",
        "th": "จูนความถี่และเปิดฟังคลื่นนาน 170 ไมโครวินาที"
      },
      {
        "c": "                if rd({{2}}) & 1: sc[i] += 1",
        "en": "Reads RPD register 0x09 (> -64 dBm RF hit)!",
        "th": "อ่านรีจิสเตอร์ 0x09 หากพบคลื่นแรงเกิน -64 dBm ให้บวกแต้มกวน!",
        "cp": "cp2"
      },
      {
        "c": "    best = sc.index({{3}}(sc))",
        "en": "Finds index of the cleanest Wi-Fi channel!",
        "th": "เลือกช่องสัญญาณที่มีคลื่นรบกวนต่ำที่สุด!",
        "cp": "cp3"
      },
      {
        "c": "    col = (0,85,25) if sc[best] < 8 else ((90,55,0) if sc[best] < 22 else (95,0,10))",
        "en": "Green = Clean, Amber = Moderate, Red = Crowded!",
        "th": "เขียว=คลื่นโล่งมาก เหลือง=ปานกลาง แดง=คลื่นหนาแน่น!"
      },
      {
        "c": "    np.fill(col); np.write(); oled.fill(0)",
        "en": "Updates Halo & clears OLED.",
        "th": "อัปเดตสีไฟวงแหวนและล้างจอ"
      },
      {
        "c": "    oled.text(\"1:{} 6:{} 11:{}\".format(sc[0],sc[1],sc[2]), 0, 2)",
        "en": "Top row compares live RF hits on Ch 1, 6, 11.",
        "th": "บรรทัดบนเทียบจำนวนคลื่นชนกันของช่อง 1, 6 และ 11"
      },
      {
        "c": "    oled.text(\"BEST WIFI: CH \" + str(NAMES[best]), 4, 18); oled.show()",
        "en": "Bottom row recommends your optimal router channel!",
        "th": "บรรทัดล่างฟันธงช่อง Wi-Fi ที่โล่งที่สุดให้ทันที!"
      }
    ],
    "states": {
      "aTop": "CH 1 BUSY • CH 6 QUIET",
      "aScreen": "1:34 6:2 11:19 | BEST: CH 6",
      "aEn": "Emerald Halo Recommends #6",
      "aTh": "ชี้เป้าช่อง 6 โล่งสุด • ไฟเขียวสดใส!",
      "bTop": "HEAVY 2.4GHz TRAFFIC!",
      "bScreen": "1:41 6:28 11:39 | BEST: CH 6",
      "bEn": "Crimson Congestion Warning!",
      "bTh": "คลื่นแน่นทุกช่อง • ไฟแดงเตือนย้ายไป 5GHz!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. All three counters stay `0` even right next to your Wi-Fi router? Re-verify `MISO=GP12, MOSI=GP11, SCK=GP10, CSN=GP13, CE=GP14` and `VCC → 3V3`!",
        "th": "หากค่าทั้ง 3 ช่องเป็น `0` ตลอดแม้วางติดเราเตอร์ ให้เช็กการเรียงสาย SPI 8 ขาของโมดูล NRF24L01+ และยืนยันว่า `VCC` ต่อเข้า `3V3` แน่นดีแล้วนะคะ"
      },
      {
        "color": "rose",
        "en": "2. Notice Bluetooth headphones hop across all 3 bands randomly, while a Wi-Fi router lights up ONE specific band (`1`, `6`, or `11`) steadily!",
        "th": "ข้อสังเกตนักวิทยุ: หูฟังบลูทูธจะกระโดดข้ามความถี่กระจายทั้ง 3 ช่อง (Frequency Hopping) แต่เราเตอร์ Wi-Fi จะปักหลักดันคะแนนพุ่งเฉพาะช่องของมันช่องเดียวชัดเจน!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Microwave-Oven Leak Detector — Stand 2 meters from the kitchen microwave (`~2450 MHz`) and watch `Ch 6` &amp; `Ch 11` spike when heating popcorn!",
        "th": "ยืนห่างไมโครเวฟในครัว 2 เมตรตอนอุ่นอาหาร จะเห็นคลื่นความถี่ ~2450 MHz ดันค่าช่อง 6 และ 11 พุ่งขึ้นจริง!"
      },
      {
        "color": "green",
        "en": "2. Directional 3-Sector Halo — Light Left 4 LEDs for Ch 1, Top 4 LEDs for Ch 6, and Right 4 LEDs for Ch 11!",
        "th": "แบ่งวงแหวนไฟ 12 ดวงเป็น 3 โซน (โซนละ 4 ดวง) แสดงความแรงคลื่นของช่อง 1, 6, 11 แยกกันเป็นเรดาร์ 3 ทิศ!"
      },
      {
        "color": "amber",
        "en": "3. Interference Alert Chime (<span class=\"hl-en\">Box #05</span>) — Beep whenever RF congestion exceeds `35` hits during online gaming!",
        "th": "พ่วงลำโพงเตือนเมื่อมีคลื่นรบกวนกระชากสูงระหว่างเล่นเกมออนไลน์!"
      }
    ]
  },
  {
    "id": "C-28",
    "level": "Complex",
    "coverPill": "Follow-Me P-Control Bot",
    "titleEn": "Proportional Follow-Me Rover (20 cm Force-Field)!",
    "titleTh": "หุ่นยนต์รักษาระยะห่างอัตโนมัติ (P-Controller) เดินตามมือและถอยหนีที่ 20 ซม.!",
    "theme": "pid-distance-keeper",
    "oledPreview": "D:28cm ERR:+8 -> FWD",
    "callout": "20 cm LOCK!",
    "introEn": "Program the exact <span class=\"hl-en\">Closed-Loop Proportional (`P`) Cruise-Control Algorithm</span> inside modern self-driving cars! Mount <span class=\"hl-en\">HC-SR04 Sonar (#13)</span> on the front of your <span class=\"hl-en\">2× 360° Wheel Rover</span>—hold your palm in front of it: pull your hand back (`> 20 cm`) and the rover rolls forward to follow you; push your hand closer (`< 20 cm`) and it reverses smoothly to keep an invisible `20 cm` force-field!",
    "introTh": "เขียนอัลกอริทึมเดียวกับระบบ Adaptive Cruise Control ในรถยนต์ไร้คนขับยุคใหม่ <span class=\"hl-th\">ระบบควบคุมป้อนกลับแบบสัดส่วน (Proportional Closed-Loop Control)</span>! ติดหัววัด <span class=\"hl-th\">โซนาร์ (#13)</span> ไว้หน้ารถ <span class=\"hl-th\">เซอร์โวล้อคู่ 360°</span> ลองยื่นฝ่ามือไปล่อข้างหน้า: พอดึงมือถอยห่าง (`> 20 ซม.`) หุ่นจะวิ่งเดินหน้าตามมือมา แต่พอดันมือเข้าไปใกล้ (`< 20 ซม.`) หุ่นจะถอยหลังรักษาระยะห่างคงที่ `20 ซม.` เหมือนมีสนามพลังที่มองไม่เห็นเชื่อมอยู่กับมือเรา!",
    "buddyEn": "\"Look at the elegance of Proportional Control (`u = Kp * (dist - 20)`): ONE single equation handles Forward (`err > 0`), Stop (`err == 0`), AND Reverse (`err < 0`), slowing down gently as error approaches zero!\"",
    "buddyTh": "\"ดูความงดงามของสมการควบคุมแบบสัดส่วนสิ (`u = Kp * (dist - 20)`): สมการบรรทัดเดียวคุมได้ครบทั้ง เดินหน้า (`err > 0`), หยุดนิ่ง (`err == 0`) และ ถอยหลัง (`err < 0`) แถมยังค่อย ๆ ชะลอเบรกอย่างนุ่มนวลเมื่อเข้าใกล้จุดสมดุล 20 ซม. โดยไม่กระตุก!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Signed Setpoint Error (`e = y - r`)</span> — Computes `err = dist - 20` around the `20 cm` target.",
        "th": "<span class=\"hl-th\">การคำนวณค่าความคลาดเคลื่อนจากจุดเป้าหมาย</span> เทียบระยะจริงกับค่าอ้างอิง Setpoint 20 ซม."
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Proportional Gain (`u = Kp · e`)</span> — Multiplies error by `Kp = 18 µs/cm`, clamped safely to `±360 µs`.",
        "th": "<span class=\"hl-th\">อัตราขยายแบบสัดส่วน Kp</span> ยิ่งห่างจาก 20 ซม. มาก ยิ่งเร่งล้อเร็ว พอใกล้ถึง 20 ซม. จะชะลอจอดนุ่มนวล"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">±2 cm Stability Deadband</span> — Parks motors smoothly inside `18..22 cm` with zero oscillation!",
        "th": "<span class=\"hl-th\">แถบเสถียรภาพ ±2 ซม.</span> หยุดล้อนิ่งสนิทเมื่ออยู่ในช่วง 18–22 ซม. ป้องกันรถสั่นเดินหน้า-ถอยหลังยึกยัก!"
      }
    ],
    "parts": [
      "b01",
      "servo2",
      "b13",
      "b02",
      "b11",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "Front Sonar #13",
      "inSub": "วัดระยะฝ่ามือ (ซม.)",
      "mcuLabel": "u = 18 * (d - 20)",
      "mcuSub": "สมการ P-Controller",
      "outLabel": "2× Wheels + OLED",
      "outSub": "เดินตาม / ถอยรักษาระยะ!",
      "formula": "Setpoint = 20 cm  •  err = d - 20  •  Throttle u = clamp(18 * err, ±360)"
    },
    "conceptEn": "If your hand steps completely away (`d > 65 cm`), the rover enters `\"STANDBY\"` brake instead of chasing distant walls across the house!",
    "conceptTh": "หากเราชักมือออกไปไกลเกิน `65 ซม.` หุ่นยนต์จะเข้าโหมด `\"STANDBY\"` จอดรออย่างรู้ใจ ไม่วิ่งเตลิดไปตามกำแพงไกลสุดห้อง!",
    "gogglesEn": "Power `VSYS`, HC-SR04 `VCC`, and BOTH wheel servos from `Box #16 (4×AA + 1N4002)` AND keep the `1kΩ + 2kΩ` divider on `Echo → GP3`!",
    "gogglesTh": "จ่ายไฟเลี้ยงจากรางถ่าน `Box #16 + ไดโอด 1N4002` ให้ทั้งบอร์ด โซนาร์ และล้อคู่ พร้อมต่อตัวต้านทานแบ่งแรงดัน `1kΩ + 2kΩ` ที่สาย `Echo → GP3` เสมอค่ะ!",
    "sim": {
      "labelEn": "Move Your Hand In Front Of Follow-Me Rover (6 – 55 cm):",
      "labelTh": "ลองขยับฝ่ามือเข้าใกล้หรือถอยห่างจากจุดสมดุล 20 ซม. ดูทิศการวิ่งของหุ่น:",
      "min": 6,
      "max": 55,
      "init": 32,
      "unit": "cm",
      "cut": 22,
      "op": ">",
      "btnA": "🤚 Pull Hand Back (34 cm → Follow FWD!)",
      "valA": 34,
      "btnB": "✋ Push Hand Close (10 cm → Back Up REV!)",
      "valB": 10,
      "alertTxt": "POSITIVE ERROR (> 22 cm)! Rover Accelerates Forward To Catch Up!",
      "safeTxt": "Close / At Setpoint (<= 22 cm) • Holding 20 cm Or Backing Up Gently!"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/ALL",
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
        "name": "WHEELS + OLED",
        "pin": "GP16,17 & 0/1",
        "picoPin": "GP0/1/16/17",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● ROVER BATTERY (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Sonar VCC &amp; Both Servos Red"
      },
      {
        "cls": "wire-line",
        "txt": "● FRONT SONAR (#13 + #02): Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ → <span class=\"pin-hl\">GP3</span> (+ 2kΩ from GP3 to GND)"
      },
      {
        "cls": "wire-green",
        "txt": "● WHEELS &amp; TELEMETRY (#11): Left → <span class=\"pin-hl\">GP16</span> | Right → <span class=\"pin-hl\">GP17</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Setpoint Error Equation",
        "qEn": "Compute signed distance error around our `20` cm target setpoint (`err = d - ...`):",
        "qTh": "คำนวณค่าความคลาดเคลื่อน `err` รอบระยะเป้าหมาย `20` ซม. ด้วย `err = d - ...`:",
        "opts": [
          {
            "v": "20",
            "lbl": "20",
            "ok": true,
            "en": "Control theory 101! At d=30 cm, err=+10 (forward); at d=12 cm, err=-8 (reverse); at d=20 cm, err=0 (parked)!",
            "th": "ทฤษฎีระบบควบคุมเป๊ะค่ะ! ห่างเกิน 20 ได้ค่าบวก (เดินตาม) ใกล้กว่า 20 ได้ค่าลบ (ถอยหนี) พอดี 20 ได้ 0 (หยุดนิ่ง)"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "d - 0 is always positive—the rover would crash straight into your hand instead of backing up!",
            "th": "ลบ 0 ค่าจะเป็นบวกเสมอ รถจะพุ่งชนมือไม่ยอมถอยรักษาระยะค่ะ"
          },
          {
            "v": "500",
            "lbl": "500",
            "ok": false,
            "en": "d - 500 is always negative—it would reverse endlessly!",
            "th": "ลบ 500 ค่าจะติดลบตลอด รถจะถอยหลังหนีอย่างเดียวค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Proportional Gain `Kp`",
        "qEn": "Multiply `err` by proportional gain `18` (`u = err * ...`) so a 10-cm error commands a smooth `180 µs` wheel drive:",
        "qTh": "คูณค่าความคลาดเคลื่อน `err` ด้วยอัตราขยาย `Kp = 18` (`u = err * ...`) เพื่อแปลงระยะห่างเป็นความเร็วล้ออย่างนุ่มนวล:",
        "opts": [
          {
            "v": "18",
            "lbl": "18",
            "ok": true,
            "en": "Well-damped P-gain! Fast catch-up at 20 cm error (360 µs) and feather-gentle docking near 3 cm error (54 µs)!",
            "th": "จูนค่า Kp ได้นุ่มนวลมากค่ะ! ห่างมากวิ่งตามไว พอใกล้จุด 20 ซม. ค่อย ๆ แตะเบรกจอดนิ่ม ๆ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Kp = 0 gives zero motor effort forever!",
            "th": "คูณ 0 มอเตอร์จะไม่หมุนเลยค่ะ"
          },
          {
            "v": "-18",
            "lbl": "-18",
            "ok": false,
            "en": "Negative Kp creates positive-feedback instability—running away when you pull back and ramming when close!",
            "th": "เครื่องหมายติดลบจะสลับทิศ กลายเป็นยิ่งใกล้ยิ่งพุ่งชนค่ะ!"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Mirrored Wheel Drive",
        "qEn": "Drive Left wheel `(1500 + u)` and mirrored Right wheel `(1500 ... u)` so `+u` rolls forward and `-u` rolls backward!",
        "qTh": "ขับล้อซ้ายด้วย `1500 + u` และล้อขวาที่ติดสลับด้านด้วย `1500 ... u` เพื่อให้ทั้งเดินหน้าและถอยหลังตรงทิศ:",
        "opts": [
          {
            "v": "-",
            "lbl": "1500 - u",
            "ok": true,
            "en": "Works for BOTH directions automatically! When u < 0 (reverse), 1500 - (-200) = 1700 reverses the right wheel too!",
            "th": "ฉลาดสุด ๆ ค่ะ! สมการเดียวรองรับทั้งตอน u เป็นบวก (เดินตาม) และตอน u ติดลบ (ถอยหลัง) อัตโนมัติ"
          },
          {
            "v": "+",
            "lbl": "1500 + u",
            "ok": false,
            "en": "1500 + u spins in circles instead of translating forward/back!",
            "th": "ถ้าบวกเหมือนกัน รถจะหมุนเป็นวงกลมแทนการเดินหน้า-ถอยหลังค่ะ"
          },
          {
            "v": "//",
            "lbl": "1500 // u",
            "ok": false,
            "en": "// u crashes with ZeroDivisionError when u == 0!",
            "th": "หารด้วย u จะแครชทันทีที่ u เป็น 0 ตอนจอดนิ่งค่ะ!"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C, time_pulse_us",
        "en": "Imports Pin, dual-wheel PWM, I2C OLED, and sonar timer.",
        "th": "ดึงคำสั่งขา Pin, ล้อคู่ PWM, จอ I2C และตัวจับเวลาโซนาร์"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED display and timing.",
        "th": "นำเข้าจอภาพและเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN)",
        "en": "Front HC-SR04 sonar on GP2/GP3.",
        "th": "โซนาร์วัดระยะหน้ารถที่ GP2/GP3"
      },
      {
        "c": "wL = PWM(Pin(16)); wR = PWM(Pin(17)); wL.freq(50); wR.freq(50)",
        "en": "Left wheel GP16 & Right wheel GP17.",
        "th": "มอเตอร์ล้อซ้าย GP16 และล้อขวา GP17"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "P-Controller telemetry HUD.",
        "th": "หน้าจอแสดงค่าตัวแปรระบบควบคุม P-Control"
      },
      {
        "c": "time.sleep_ms(1500); cyc = 0",
        "en": "1.5s startup grace pause.",
        "th": "รอ 1.5 วินาทีก่อนเริ่มทำงาน"
      },
      {
        "c": "while True:",
        "en": "25 Hz closed-loop P-controller!",
        "th": "ลูปควบคุมป้อนกลับความเร็ว 25 ครั้งต่อวินาที!"
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Pings ultrasonic distance ahead.",
        "th": "ยิงคลื่นเสียงวัดระยะฝ่ามือข้างหน้า"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 12000); d = 99 if t < 0 else int((t * 0.0343) / 2)",
        "en": "Computes distance d in cm.",
        "th": "คำนวณระยะทางเป็นซม."
      },
      {
        "c": "    if d > 65:",
        "en": "No hand in range (> 65 cm) → park cleanly in Standby.",
        "th": "ไม่มีมืออยู่ในระยะ 65 ซม. → จอดรอนิ่ง ๆ"
      },
      {
        "c": "        u = 0; err = 0",
        "en": "Zero throttle.",
        "th": "คันเร่งเป็น 0"
      },
      {
        "c": "    else:",
        "en": "Hand locked in tractor beam! Compute P-control!",
        "th": "ล็อกเป้าหมายฝ่ามือ! คำนวณสมการ P-Controller!"
      },
      {
        "c": "        err = d - {{1}}",
        "en": "Signed error from 20 cm setpoint (+far / -close)!",
        "th": "หาค่าความคลาดเคลื่อนเทียบระยะเป้าหมาย 20 ซม.!",
        "cp": "cp1"
      },
      {
        "c": "        u = 0 if abs(err) <= 2 else max(-360, min(360, err * {{2}}))",
        "en": "±2 cm deadband + proportional gain Kp = 18 clamped ±360!",
        "th": "คูณอัตราขยาย Kp = 18 พร้อมโซนนิ่ง ±2 ซม.!",
        "cp": "cp2"
      },
      {
        "c": "    wL.duty_ns((1500 + u) * 1000); wR.duty_ns((1500 {{3}} u) * 1000)",
        "en": "Applies smooth forward (+u) or reverse (-u) drive!",
        "th": "ส่งสัญญาณขับล้อเดินหน้าตามหรือถอยหลังรักษาระยะ!",
        "cp": "cp3"
      },
      {
        "c": "    cyc += 1",
        "en": "Frame divider.",
        "th": "ตัวนับรอบ"
      },
      {
        "c": "    if cyc % 4 == 0:",
        "en": "Updates OLED telemetry 6 times/sec.",
        "th": "อัปเดตตัวเลขบนจอ 6 ครั้งต่อวินาที"
      },
      {
        "c": "        oled.fill(0); oled.text(\"D:\" + str(d) + \"cm E:\" + (\"{:+}\".format(err)), 2, 2)",
        "en": "Shows distance & signed error E.",
        "th": "แสดงระยะจริง D และค่าความคลาดเคลื่อน E"
      },
      {
        "c": "        oled.text(\"U:\" + str(u) + (\" FWD\" if u>0 else (\" REV\" if u<0 else \" HOLD\")), 2, 18); oled.show()",
        "en": "Shows control effort U & motion state!",
        "th": "แสดงค่ากำลังขับ U และสถานะ FWD / REV / HOLD!"
      },
      {
        "c": "    time.sleep_ms(35)",
        "en": "Smooth 25 Hz control loop.",
        "th": "จังหวะลูปควบคุมเสถียร"
      }
    ],
    "states": {
      "aTop": "HAND AT 34 cm (+14 ERR)",
      "aScreen": "D:34cm E:+14 | U:252 FWD",
      "aEn": "Rolls Forward To Follow!",
      "aTh": "ดึงมือถอย • หุ่นวิ่งตามมารักษาระยะ",
      "bTop": "HAND AT 11 cm (-9 ERR!)",
      "bScreen": "D:11cm E:-9 | U:-162 REV",
      "bEn": "Backs Up Smoothly To 20 cm!",
      "bTh": "ดันมือเข้าใกล้ • หุ่นถอยหลังหนีกลับไปที่ 20 ซม.!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Rover pushes INTO your hand instead of backing away? Swap the `GP16` and `GP17` wheel servo connectors so forward/reverse polarity matches!",
        "th": "หากยื่นมือเข้าใกล้แล้วรถพุ่งเข้าหาแทนที่จะถอยหนี เพียงสลับสายเซอร์โวล้อซ้าย-ขวาที่ขา `GP16` กับ `GP17` ทิศทางป้อนกลับจะถูกต้องทันทีค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Experiment with Control Engineering! Try `Kp = 8` (super gentle glide) vs `Kp = 35` (aggressive sports-car bounce that overshoots 20 cm)!",
        "th": "ทดลองวิชาวิศวกรรมระบบควบคุมจริง: ลองเปลี่ยนค่า `Kp` จาก `18` เป็น `8` (เบรกนุ่มช้า) เทียบกับ `35` (พุ่งแรงจนเลยจุด 20 ซม. เกิดอาการ Overshoot แกว่งไป-มา)!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Adjustable Setpoint Knob (<span class=\"hl-en\">Box #04</span>) — Twist Rotary Knob to dial follow distance anywhere from `10 cm` to `45 cm`!",
        "th": "ต่อปุ่มหมุนไว้ปรับระยะห่างสนามพลังที่ต้องการตั้งแต่ 10 ถึง 45 ซม.!"
      },
      {
        "color": "green",
        "en": "2. Full `PD` Controller (`Kp·e + Kd·de`) — Add derivative damping `10 * (err - prev_err)` to brake even sharper without overshoot!",
        "th": "เพิ่มพจน์อนุพันธ์ `Kd * (err - prev_err)` อัปเกรดเป็นระบบควบคุม `PD Controller` เต็มตัว!"
      },
      {
        "color": "amber",
        "en": "3. Force-Field Halo (<span class=\"hl-en\">Box #17 Ring</span>) — Glow Green at `HOLD`, Cyan during `FWD`, and Magenta during `REV`!",
        "th": "พ่วงวงแหวนไฟแสดงสีสถานะสนามพลัง เขียว=สมดุล ฟ้า=เดินตาม ม่วง=ถอยรักษาระยะ!"
      }
    ]
  },
  {
    "id": "C-29",
    "level": "Complex",
    "coverPill": "Space Invaders Arcade",
    "titleEn": "OLED Space Invaders Alien Fleet Arcade!",
    "titleTh": "เกมยานอวกาศยิงเลเซอร์สกัดกองทัพเอเลี่ยนบุกโลกพร้อมไฟเกราะวงแหวน!",
    "theme": "oled-space-invaders",
    "oledPreview": "[W] [W] [W]  |  /^\\ 12",
    "callout": "PEW! PEW!",
    "introEn": "Build a deluxe handheld <span class=\"hl-en\">1978 Space Invaders Arcade Cabinet</span>! Strafe your defender starfighter left &amp; right across the bottom of <span class=\"hl-en\">128×32 OLED (#11)</span> with <span class=\"hl-en\">Joystick (#14)</span>, slam your glowing <span class=\"hl-en\">Arcade Fire Button (#18)</span> to blast plasma bolts (`PEW!` on <span class=\"hl-en\">Buzzer #05</span>) into a marching formation of 6 alien invaders before they reach Earth, while <span class=\"hl-en\">12-LED Halo (#17)</span> displays your live planetary shield energy!",
    "introTh": "สร้างเครื่องเกมอาร์เคดระดับตำนานปี 1978 <span class=\"hl-th\">Space Invaders ยานรบพิทักษ์โลก</span>! โยก <span class=\"hl-th\">จอยสติ๊ก (#14)</span> บังคับยานสไลด์หลบซ้าย-ขวาที่ขอบล่างจอ <span class=\"hl-th\">OLED (#11)</span> แล้วกดตบ <span class=\"hl-th\">ปุ่มยิงอาเขต (#18)</span> ยิงกระสุนพลาสมาพร้อมเสียงเลเซอร์ `ปิ้ว!` บน <span class=\"hl-th\">ลำโพง (#05)</span> สกัดฝูงเอเลี่ยนทั้ง 6 ลำที่เคลื่อนขบวนซ้าย-ขวาบุกลงมาหาโลก โดยมี <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> แสดงพลังเกราะป้องกันดาวเคราะห์สด ๆ!",
    "buddyEn": "\"Taito's 1978 Space Invaders accidentally invented dynamic difficulty: as fewer aliens remain, the fleet marches faster! Let's code Fleet Formation Marching + Projectile Collision + Wave Respawn!\"",
    "buddyTh": "\"เกม Space Invaders ต้นฉบับปี 1978 มีกลไกสุดคลาสสิกคือ กองทัพเอเลี่ยนจะเดินขบวนซ้าย-ขวาพร้อมกันทั้งฝูง พอชนขอบจอก็จะก้าวบุกต่ำลงมา 1 ขั้น วันนี้เราเขียนระบบขบวนทัพ + กระสุนพลาสมา + เกราะไฟ RGB ครบในเครื่องเดียวเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Synchronized Fleet Kinematics</span> — Moves all surviving aliens together `ax += adir`, dropping `ay += 3` at screen walls!",
        "th": "<span class=\"hl-th\">การเคลื่อนขบวนทัพเอเลี่ยนพร้อมกันทั้งฝูง</span> เลื่อนซ้าย-ขวาเป็นแถวและก้าวต่ำลงมาทุกครั้งที่แตะขอบจอ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Laser Projectile State &amp; Hitbox</span> — Tracks live bolt `(lx, ly)` flying upward at `-4 px/frame` against active alien slots.",
        "th": "<span class=\"hl-th\">ระบบวิถีกระสุนเลเซอร์และการเช็กชน</span> ตรวจจับกระสุนเจาะเข้าลำเอเลี่ยนให้ระเบิดหายไปทีละลำ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">12-LED Planetary Shield Ring</span> — Displays 3 shield sectors (`12 → 8 → 4 → 0` LEDs) &amp; flashes Gold on wave victory!",
        "th": "<span class=\"hl-th\">วงแหวนไฟพลังเกราะพิทักษ์โลก 12 ดวง</span> ลดลงทีละ 4 ดวงเมื่อเอเลี่ยนบุกถึงพื้น และสว่างสีทองเมื่อเคลียร์ทั้งฝูง!"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "b18",
      "b11",
      "b05",
      "b17"
    ],
    "concept": {
      "inLabel": "Stick #14 + Fire #18",
      "inSub": "เลื่อนยาน + ตบปุ่มยิง!",
      "mcuLabel": "Fleet + Bolt Engine",
      "mcuSub": "ขบวนทัพ + เช็กโดนยิง",
      "outLabel": "OLED + Halo + SFX",
      "outSub": "สนามอวกาศ + เกราะ 12 ดวง!",
      "formula": "Fire: lx=sx+3, ly=26  •  Hit Alien[i]: alive[i]=0; Wave Clear if sum==0!"
    },
    "conceptEn": "Watch the Arcade Dome LED (#18) flash bright like a cannon muzzle flash every single time you launch a plasma bolt!",
    "conceptTh": "ทุกครั้งที่ตบปุ่มยิงกระสุนพลาสมา ไฟใต้ฝาโดมปุ่มอาเขต (#18) จะสว่างวาบเหมือนแสงปากกระบอกปืนใหญ่ยานอวกาศพร้อมเสียงเลเซอร์ มันสะใจสุด ๆ!",
    "gogglesEn": "Power Joystick `#14` from `3V3` (`VRx → GP26`) and 12-LED Shield Halo `#17` from `VBUS (5V)` (`DI → GP28`)!",
    "gogglesTh": "จ่ายไฟบวกให้จอยสติ๊ก `#14` จากช่อง `3V3` (`VRx → GP26`) และจ่ายไฟวงแหวนเกราะ `#17` จาก `VBUS` (`DI → GP28`) นะคะ!",
    "sim": {
      "labelEn": "Blast Remaining Alien Invaders In Wave (0 – 6 Aliens Left):",
      "labelTh": "ลองยิงสกัดฝูงเอเลี่ยนทั้ง 6 ลำในด่านให้เหลือ 0 ลำเพื่อเคลียร์เวฟ:",
      "min": 0,
      "max": 6,
      "init": 1,
      "unit": "aliens",
      "cut": 0,
      "op": "<=",
      "btnA": "💥 Blast Final Alien! (0 left → WAVE CLEAR!)",
      "valA": 0,
      "btnB": "👾 Full Alien Fleet (6 invaders)",
      "valB": 6,
      "alertTxt": "WAVE CLEARED (0 Aliens Left)! Golden Halo + Next Fleet Incoming!",
      "safeTxt": "Alien Formation Marching Sideways • Aim & Slam Fire Button!"
    },
    "hookupModules": [
      {
        "name": "STICK #14+FIRE #18",
        "pin": "X:26 SW:14 LED:17",
        "picoPin": "GP14/17/26",
        "color": "#e11d48"
      },
      {
        "name": "SHIELD HALO #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#a855f7"
      },
      {
        "name": "OLED #11 + BUZ #5",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#38bdf8"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● CONTROLS (#14 &amp; #18): Joystick VRx → <span class=\"pin-hl\">GP26</span> (`3V3`/GND) | Fire Switch → <span class=\"pin-hl\">GP14</span> &amp; GND, Dome LED → <span class=\"pin-hl\">GP17</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● SHIELD HALO (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● SPACE SCREEN (#11) &amp; LASER SFX (#05): OLED → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Upward Laser Speed",
        "qEn": "Remember OLED `Y = 0` is at the top of space! Move an active laser bolt upward fast by subtracting `4` pixels (`ly -= ...`):",
        "qTh": "ด้านบนอวกาศคือ `Y = 0` ต้องลบค่า `ly` ลงเฟรมละกี่พิกเซลเพื่อให้ลำแสงเลเซอร์พุ่งสวนขึ้นไปหาฝูงเอเลี่ยน?",
        "opts": [
          {
            "v": "4",
            "lbl": "4",
            "ok": true,
            "en": "PEW! Laser streaks upward across the 32-px sky in 8 crisp frames!",
            "th": "ปิ้ว!! เลเซอร์พุ่งทะยานขึ้นฟ้าอย่างรวดเร็วใน 8 เฟรม"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 freezes the laser stuck on your ship's nose!",
            "th": "ลบ 0 กระสุนจะค้างอยู่ปลายจมูกยานไม่พุ่งออกไปค่ะ"
          },
          {
            "v": "-4",
            "lbl": "-4",
            "ok": false,
            "en": "Subtracting -4 shoots downward into your own feet!",
            "th": "ลบด้วย -4 กระสุนจะยิงลงพื้นข้างล่างค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Alien Fleet Wall Bounce",
        "qEn": "When the alien formation hits the left/right screen edge (`ax <= 2 or ax >= 34`), reverse march direction (`ad = -ad`) and descend `ay += ...` (`2` px closer to Earth!):",
        "qTh": "เมื่อขบวนเอเลี่ยนเดินชนขอบซ้ายหรือขวาของจอ ให้กลับทิศทางเดินและก้าวบุกต่ำลงมาหาโลกทีละกี่พิกเซล (`ay += ...`)?",
        "opts": [
          {
            "v": "2",
            "lbl": "2",
            "ok": true,
            "en": "Classic Space Invaders tension! Every wall turn drops the fleet 2 pixels closer to your starfighter!",
            "th": "ลุ้นระทึกเหมือนเกมตู้ต้นฉบับเลยค่ะ! ชนขอบทีไร กองทัพเอเลี่ยนขยับต่ำลงมาใกล้โลกอีก 2 พิกเซล"
          },
          {
            "v": "-20",
            "lbl": "-20",
            "ok": false,
            "en": "-20 sends the aliens retreating off the top of the screen!",
            "th": "-20 เอเลี่ยนจะถอยหนีทะลุขอบบนหายไปเลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "+99 teleports them past Earth on the very first turn!",
            "th": "+99 แค่เลี้ยวทีเดียวก็ทะลุโลกจบเกมทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Wave Victory Check",
        "qEn": "Spawn a fresh alien wave with a golden Halo celebration as soon as `sum(al) == ...` (all 6 invaders blasted to `0`):",
        "qTh": "สั่งฉลองเคลียร์ด่านและปล่อยเอเลี่ยนระลอกใหม่ทันทีที่ยิงกำจัดครบทั้ง 6 ลำ (`if sum(al) == ...:`):",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "WAVE CLEARED! All 6 slots are 0 → bonus fanfare + next fleet warp-in!",
            "th": "ปกป้องโลกสำเร็จค่ะ! เมื่อเอเลี่ยนทั้ง 6 ลำเป็น 0 ผลรวมเท่ากับ 0 เข้าสู่เวฟต่อไปทันที"
          },
          {
            "v": "6",
            "lbl": "6",
            "ok": false,
            "en": "6 is a full untouched alien fleet!",
            "th": "6 คือตอนเอเลี่ยนยังอยู่ครบทั้ง 6 ลำค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "sum of 0s and 1s is never -1!",
            "th": "ผลรวมของ 0 กับ 1 ไม่มีค่าติดลบค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Imports Pin, ADC joystick, PWM laser SFX, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, จอย ADC, เสียงเลเซอร์ PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Shield Halo, and timer.",
        "th": "นำเข้าจอภาพ วงแหวนเกราะ 12 ดวง และเวลา"
      },
      {
        "c": "jx = ADC(26); fire = Pin(14, Pin.IN, Pin.PULL_UP); dome = Pin(17, Pin.OUT)",
        "en": "Joystick X GP26, Fire button GP14, Muzzle LED GP17.",
        "th": "จอยแกน X ที่ GP26 ปุ่มยิงที่ GP14 และไฟปุ่มที่ GP17"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12); buz = PWM(Pin(15))",
        "en": "Shield Halo GP28 and arcade audio GP15.",
        "th": "วงแหวนพลังเกราะที่ GP28 และลำโพงที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 space battleground.",
        "th": "สมรภูมิอวกาศ 128×32"
      },
      {
        "c": "sx, lx, ly = 60, -1, -1; al = [1]*6; ax, ay, ad = 10, 2, 2; sh, sc = 3, 0",
        "en": "Ship X=60, 6 aliens at (10,2), 3 shields, score=0.",
        "th": "ตั้งยานรบ ฝูงเอเลี่ยน 6 ลำ เกราะป้องกัน 3 ชั้น และคะแนน"
      },
      {
        "c": "while True:",
        "en": "Space Invaders battle loop!",
        "th": "ลูปสมรภูมิยานอวกาศพิทักษ์โลก!"
      },
      {
        "c": "    x = jx.read_u16(); sx = max(2, min(118, sx + (-4 if x<20000 else (4 if x>46000 else 0))))",
        "en": "Strafes starfighter Left/Right smoothly.",
        "th": "บังคับยานรบสไลด์หลบซ้าย-ขวา"
      },
      {
        "c": "    if fire.value() == 0 and ly < 0:",
        "en": "Fire slammed & cannon ready → launch plasma bolt!",
        "th": "ตบปุ่มยิงขณะที่ปืนพร้อม → ยิงลำแสงพลาสมา!"
      },
      {
        "c": "        lx, ly = sx + 3, 25; dome.high(); buz.freq(1600); buz.duty_u16(18000)",
        "en": "Spawns bolt at ship nose + muzzle flash + PEW!",
        "th": "สร้างกระสุนหน้ายาน เปิดไฟปุ่มวาบ และส่งเสียงปิ้ว!"
      },
      {
        "c": "    else: dome.low(); buz.duty_u16(0)",
        "en": "Clears muzzle flash.",
        "th": "ดับไฟปากกระบอกปืน"
      },
      {
        "c": "    if ly >= 0: ly -= {{1}}",
        "en": "Streaks active plasma bolt 4 px upward!",
        "th": "ส่งกระสุนพุ่งขึ้นฟ้าเฟรมละ 4 พิกเซล!",
        "cp": "cp1"
      },
      {
        "c": "    ax += ad",
        "en": "Marches alien formation sideways.",
        "th": "ขยับขบวนทัพเอเลี่ยนเดินซ้าย-ขวาพร้อมกัน"
      },
      {
        "c": "    if ax <= 2 or ax >= 34: ad = -ad; ay += {{2}}",
        "en": "Reverses fleet at wall & drops 2 px toward Earth!",
        "th": "ชนขอบจอแล้วสลับทิศ พร้อมบุกต่ำลงมาอีก 2 พิกเซล!",
        "cp": "cp2"
      },
      {
        "c": "    for i in range(6):",
        "en": "Checks laser hit against each alien 0..5.",
        "th": "ตรวจการชนระหว่างกระสุนกับเอเลี่ยนทั้ง 6 ลำ"
      },
      {
        "c": "        ix = ax + i * 16",
        "en": "Alien i X position in formation.",
        "th": "พิกัด X ของเอเลี่ยนลำที่ i"
      },
      {
        "c": "        if al[i] and ly >= 0 and ix - 1 <= lx <= ix + 9 and ay <= ly <= ay + 6:",
        "en": "DIRECT HIT! Plasma bolt Vaporized Alien i!",
        "th": "เข้าเป้าเต็ม ๆ! เลเซอร์สอยเอเลี่ยนลำที่ i ระเบิด!"
      },
      {
        "c": "            al[i] = 0; ly = -1; sc += 10",
        "en": "Removes alien, clears bolt, adds +10 pts.",
        "th": "ลบเอเลี่ยนลำนั้นและบวกคะแนน +10"
      },
      {
        "c": "            buz.freq(420); buz.duty_u16(22000); time.sleep_ms(30); buz.duty_u16(0)",
        "en": "Retro explosion thump!",
        "th": "เสียงระเบิดตูมสไตล์เรโทร"
      },
      {
        "c": "    if sum(al) == {{3}}:",
        "en": "All 6 aliens defeated → spawn next wave!",
        "th": "กำจัดหมดทั้ง 6 ลำ → ฉลองเคลียร์เวฟและปล่อยฝูงใหม่!",
        "cp": "cp3"
      },
      {
        "c": "        np.fill((95,70,0)); np.write(); al = [1]*6; ax, ay = 10, 2; time.sleep_ms(350)",
        "en": "Golden Halo wave-clear flash!",
        "th": "วงแหวนสว่างสีทองฉลองชัยชนะ"
      },
      {
        "c": "    if ay >= 22:",
        "en": "Aliens breached Earth defense line → lose 1 shield!",
        "th": "เอเลี่ยนบุกถึงแนวป้องกันโลก → เสียเกราะ 1 ชั้น!"
      },
      {
        "c": "        sh -= 1; ay = 2; al = [1]*6",
        "en": "Pushes fleet back; resets game if shields hit 0.",
        "th": "หักเกราะและตั้งขบวนใหม่"
      },
      {
        "c": "        if sh <= 0: sh, sc = 3, 0",
        "en": "Restores 3 shields for a fresh campaign.",
        "th": "หากเกราะหมด รีเซ็ตเริ่มภารกิจใหม่"
      },
      {
        "c": "    for p in range(12): np[p] = (0,75,45) if p < sh*4 else (15,0,0)",
        "en": "Lights 12, 8, or 4 Emerald Shield LEDs on Halo!",
        "th": "แสดงแถบพลังเกราะสีเขียวมรกต 12 / 8 / 4 ดวงบนวงแหวน!"
      },
      {
        "c": "    np.write(); oled.fill(0); oled.fill_rect(sx, 27, 8, 4, 1); oled.fill_rect(sx+3, 25, 2, 2, 1)",
        "en": "Draws starfighter turret.",
        "th": "วาดรูปทรงยานรบพิทักษ์โลก"
      },
      {
        "c": "    if ly >= 0: oled.vline(lx, ly, 4, 1)",
        "en": "Draws flying plasma bolt.",
        "th": "วาดเส้นกระสุนเลเซอร์"
      },
      {
        "c": "    for i in range(6):",
        "en": "Draws surviving alien invaders.",
        "th": "วาดฝูงเอเลี่ยนที่ยังเหลืออยู่"
      },
      {
        "c": "        if al[i]: oled.rect(ax + i*16, ay, 8, 5, 1); oled.pixel(ax+i*16+2, ay+2, 1); oled.pixel(ax+i*16+5, ay+2, 1)",
        "en": "Draws cute 8×5 pixel space invader with glowing eyes!",
        "th": "วาดตัวเอเลี่ยนพิกเซลมีตาสองข้างสุดน่ารัก!"
      },
      {
        "c": "    oled.text(str(sc), 104, 0); oled.show(); time.sleep_ms(35)",
        "en": "Renders score & 28 FPS arcade action!",
        "th": "โชว์คะแนนและรันเกมลื่นไหล!"
      }
    ],
    "states": {
      "aTop": "STRAFE & FIRE BOLTS",
      "aScreen": "[oo] [oo]  |   /^\\  40",
      "aEn": "12 Emerald Shield LEDs",
      "aTh": "โยกหลบตบปุ่มยิง • เกราะเขียวเต็มวง",
      "bTop": "ALL 6 INVADERS BLASTED!",
      "bScreen": "WAVE CLEAR! -> NEXT FLEET",
      "bEn": "Golden Halo Victory Flash!",
      "bTh": "กวาดเรียบยกฝูง • ไฟทองฉลองขึ้นเวฟใหม่!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice only ONE bolt can be in flight at a time (`ly < 0`)—just like the original 1978 arcade ROM, so aiming carefully rewards rapid-fire point-blank hits!",
        "th": "เหมือนเกมตู้ต้นฉบับปี 1978 เป๊ะ: ยิงกระสุนได้ทีละนัด (`ly < 0`) ดังนั้นถ้าบินเข้าไปยิงระยะประชิด กระสุนจะโดนเร็วและรัวกระสุนนัดถัดไปได้ไวขึ้น!"
      },
      {
        "color": "rose",
        "en": "2. Joystick strafes backwards? Swap `-4` and `4` on line 8!",
        "th": "ถ้าโยกซ้ายแล้วยานไปขวา สลับเลข `-4` กับ `4` ในบรรทัดที่ 8 ได้เลยค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Dynamic Taito Acceleration — Set `ad_speed = 1 + (6 - sum(al))` so the last surviving alien zips fast across the sky!",
        "th": "ยิ่งเหลือเอเลี่ยนน้อยลำ ความเร็วเดินขบวนยิ่งพุ่งเร็วขึ้นเหมือนบั๊กในตำนานของเกมต้นฉบับ!"
      },
      {
        "color": "green",
        "en": "2. UFO Mystery Bonus Ship — Fly a bonus saucer across `Y = 0` every 15 seconds worth `+100 PTS`!",
        "th": "ปล่อยจานบินลึกลับ UFO บินผ่านขอบบนสุดทุก 15 วินาที ยิงโดนรับโบนัส +100 แต้ม!"
      },
      {
        "color": "amber",
        "en": "3. Destructible Bunker Shields — Add 3 pixel bunkers at `Y = 21` that absorb alien drops!",
        "th": "สร้างบังเกอร์กำบังหน้ายาน 3 ป้อมเหมือนตู้เกมอาร์เคดคลาสสิก!"
      }
    ]
  },
  {
    "id": "C-30",
    "level": "Complex",
    "coverPill": "Pico ↔ Nano Telegraph",
    "titleEn": "Dual-Board Morse Telegraph Transceiver (Pico ↔ Nano)!",
    "titleTh": "สถานีรับ-ส่งโทรเลขข้าม 2 บอร์ดสมองกล (RP2040 Pico ↔ Arduino Nano)!",
    "theme": "morse-transceiver-uart",
    "oledPreview": "TX:HI -> NANO ACK:OK!",
    "callout": "DUAL-MCU LINK!",
    "introEn": "Wire TWO completely different CPU architectures together—your <span class=\"hl-en\">3.3V Dual-Core ARM RP2040 Pico (#01)</span> and your <span class=\"hl-en\">5V AVR ATmega328P Arduino Nano 3.0</span>! Tap Morse words on your <span class=\"hl-en\">Arcade Telegraph Key (#18)</span>; Pico decodes each letter, transmits it over cross-board <span class=\"hl-en\">UART Serial</span> to the Nano co-processor, and displays live RX replies from Nano on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "เชื่อมต่อไมโครคอนโทรลเลอร์ต่างสถาปัตยกรรม 2 ตระกูลให้คุยกันข้ามบอร์ด! ระหว่าง <span class=\"hl-th\">RP2040 Pico 3.3V (#01)</span> กับบอร์ด <span class=\"hl-th\">Arduino Nano 3.0 5V</span> บนเบรดบอร์ดแผ่นที่สอง! เคาะรหัสมอร์สบน <span class=\"hl-th\">ปุ่มอาเขต (#18)</span> ให้บอร์ด Pico แปลเป็นตัวอักษรส่งผ่านสายสัญญาณ <span class=\"hl-th\">UART ข้ามบอร์ด</span> ไปยังบอร์ด Nano และรับข้อความตอบกลับจาก Nano มาโชว์สดบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Rule #1 of Mixed-Voltage Multi-MCU Engineering: Pico's `3.3V TX (GP4)` drives Nano's `5V RX (D0)` directly (`3.3V > 3.0V VIH`), while Nano's `5V TX (D1)` MUST pass through our `1kΩ + 2kΩ` voltage divider (`3.33V`) into Pico `GP5`!\"",
    "buddyTh": "\"กฎทองของวิศวกรรมเชื่อมชิปต่างแรงดัน (3.3V ↔ 5V): ขาส่ง `GP4 (3.3V)` ของ Pico ต่อเข้าขารับ `RX` ของ Nano ได้ตรง ๆ เพราะ 3.3V สูงเกินเกณฑ์ลอจิก 1 ของ 5V แล้ว แต่ขาส่ง `TX (5V)` ของ Nano ต้องผ่านตัวต้านทานแบ่งแรงดัน `1kΩ + 2kΩ` ลดลงเหลือ `3.33V` ก่อนเข้าขา `GP5` ของ Pico เสมอ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">3.3V ↔ 5V Logic-Level Shifting</span> — Safe cross-board UART using `1kΩ + 2kΩ` (#02) + shared `GND`.",
        "th": "<span class=\"hl-th\">การแปลงระดับแรงดันลอจิกข้ามบอร์ด</span> เชื่อมชิป 3.3V กับ 5V อย่างปลอดภัยพร้อมกราวด์ร่วม (Common GND)"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Full-Duplex Asynchronous UART</span> — Transmits decoded Morse bytes on `GP4` while polling `uart.any()` on `GP5`!",
        "th": "<span class=\"hl-th\">การสื่อสารสองทิศทางพร้อมกัน Full-Duplex</span> ส่งตัวอักษรขาไปและรอรับข้อความตอบกลับขามาในเวลาเดียวกัน"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Loopback Test Jumper Mode</span> — Even before flashing Nano, jumper `GP4 → GP5` to test full TX→RX live!",
        "th": "<span class=\"hl-th\">โหมดสายจัมเปอร์ทดสอบตัวเอง (Loopback)</span> เสียบสายโยง `GP4 → GP5` ทดสอบภาคส่งและวงจรรับคลื่นข้อมูลได้ทันที!"
      }
    ],
    "parts": [
      "b01",
      "nano",
      "b02",
      "b18",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Morse Key #18",
      "inSub": "เคาะรหัสส่งตัวอักษร",
      "mcuLabel": "Pico GP4/5 ↔ Nano",
      "mcuSub": "UART 9600 + 1k/2k",
      "outLabel": "OLED TX & RX Log",
      "outSub": "โชว์ข้อความส่ง-รับ 2 บอร์ด!",
      "formula": "Pico GP4 (3.3V) → Nano RX  •  Nano TX (5V) → 1kΩ/2kΩ → Pico GP5"
    },
    "conceptEn": "Instant Solo Test Tip: plug one jumper wire directly from `GP4` (`TX`) to `GP5` (`RX`) first—every Morse letter you tap transmits out `GP4`, flies across the wire, and arrives in `RX:` on Row 2!",
    "conceptTh": "เคล็ดลับทดสอบขั้นแรกสุดเจ๋ง: ลองเสียบสายจัมเปอร์โยงจากขา `GP4 (TX)` เข้าขา `GP5 (RX)` ดูก่อนได้เลย ทุกตัวอักษรมอร์สที่คุณเคาะจะถูกส่งออกพอร์ตซีเรียล วิ่งผ่านสายไฟ แล้วรับกลับมาขึ้นโชว์ที่บรรทัด `RX:` ทันที จากนั้นค่อยต่อข้ามไปหาบอร์ด Arduino Nano บนเบรดบอร์ดแผ่นที่ 2!",
    "gogglesEn": "ALWAYS connect a `Common GND` wire between the Pico breadboard Blue Rail and the Arduino Nano `GND` pin so both boards share the exact same 0V reference!",
    "gogglesTh": "ต้องโยงสาย `GND ร่วม (Common GND)` เชื่อมระหว่างรางลบของบอร์ด Pico กับขา `GND` ของบอร์ด Arduino Nano เสมอ เพื่อให้ทั้งสองบอร์ดอ้างอิงระดับ 0 โวลต์เดียวกันนะคะ!",
    "sim": {
      "labelEn": "Tap Morse Characters Across Dual-Board Serial Link (1 – 12 chars):",
      "labelTh": "ลองเคาะส่งตัวอักษรมอร์สข้ามสายสื่อสาร UART ระหว่าง 2 บอร์ด:",
      "min": 1,
      "max": 12,
      "init": 5,
      "unit": "chars",
      "cut": 3,
      "op": ">=",
      "btnA": "📡 Send 'SOS' Packet (3+ chars)",
      "valA": 5,
      "btnB": "🔹 Single Letter 'E' (1 char)",
      "valB": 1,
      "alertTxt": "MULTI-BYTE MESSAGE SENT & ACKED! Full-Duplex 9600-Baud Link!",
      "safeTxt": "First Byte Transmitted Cleanly • Awaiting Next Morse Letter"
    },
    "hookupModules": [
      {
        "name": "TELEGRAPH KEY #18",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f59e0b"
      },
      {
        "name": "NANO + 1k/2k #02",
        "pin": "TX:GP4 RX:GP5",
        "picoPin": "GP4/GP5",
        "color": "#10b981"
      },
      {
        "name": "OLED #11 + BUZ #5",
        "pin": "GP0/1 & GP15",
        "picoPin": "GP0/1/15",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-green",
        "txt": "● DUAL-MCU LINK (`nano` + #02): Common GND ↔ Nano GND | Pico <span class=\"pin-hl\">GP4</span> → Nano RX | Nano TX → `1kΩ` → <span class=\"pin-hl\">GP5</span> (+ `2kΩ` to GND)"
      },
      {
        "cls": "wire-amber",
        "txt": "● MORSE KEY (#18) &amp; SIDETONE (#05): Switch → <span class=\"pin-hl\">GP14</span> &amp; GND | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● TRANSCEIVER OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Shared UART Baud Rate",
        "qEn": "Both Pico `UART(1)` and Arduino Nano `Serial.begin(9600)` MUST agree on the exact same baud rate (`baudrate=...`):",
        "qTh": "ทั้งบอร์ด Pico และบอร์ด Nano ต้องตั้งความเร็วรับ-ส่งข้อมูล `baudrate` ให้ตรงกันที่ค่ามาตรฐานใด?",
        "opts": [
          {
            "v": "9600",
            "lbl": "9600",
            "ok": true,
            "en": "Synchronized bit clocks! 9600 bps (104 µs per bit) matches Arduino Serial.begin(9600) 1:1!",
            "th": "ซิงก์ตรงกันเป๊ะค่ะ! 9600 bps ตรงกับคำสั่ง Serial.begin(9600) ของฝั่ง Arduino Nano"
          },
          {
            "v": "300",
            "lbl": "300",
            "ok": false,
            "en": "Mismatched baud rates turn letters into garbled symbols!",
            "th": "ถ้าความเร็วไม่ตรงกัน ตัวอักษรที่รับได้จะเพี้ยนเป็นภาษาต่างดาวค่ะ"
          },
          {
            "v": "50",
            "lbl": "50",
            "ok": false,
            "en": "50 is not a standard UART baud rate!",
            "th": "50 ไม่ใช่ความเร็วมาตรฐานของ UART ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Transmit Decoded Byte",
        "qEn": "Once a Morse letter `ch` is decoded, transmit it over UART1 onto the wire using `uart....(ch)`:",
        "qTh": "เมื่อแปลจังหวะมอร์สเป็นตัวอักษร `ch` แล้ว ต้องใช้เมธอดใดส่งตัวอักษรนั้นออกไปทางสาย UART?",
        "opts": [
          {
            "v": "write",
            "lbl": "uart.write(ch)",
            "ok": true,
            "en": "Packet on the wire! uart.write(ch) clocks out start-bit, 8 ASCII bits, and stop-bit on GP4!",
            "th": "ส่งออกสายสำเร็จค่ะ! uart.write(ch) แปลงตัวอักษรเป็นคลื่นบิตส่งออกขา GP4 ทันที"
          },
          {
            "v": "read",
            "lbl": "uart.read(ch)",
            "ok": false,
            "en": "read() listens on RX instead of transmitting on TX!",
            "th": "read() ใช้สำหรับอ่านค่าขาเข้า ไม่ใช่ส่งค่าขาออกค่ะ"
          },
          {
            "v": "freq",
            "lbl": "uart.freq(ch)",
            "ok": false,
            "en": "UART has no .freq() method!",
            "th": "UART ไม่มีเมธอด freq() ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Check Incoming RX Buffer",
        "qEn": "Poll non-blockingly whether bytes have arrived from Nano on `GP5` using `if uart....():`",
        "qTh": "เช็กแบบไม่ค้างลูปว่ามีข้อมูลตัวอักษรตอบกลับมาจากบอร์ด Nano รออยู่ในบัฟเฟอร์หรือไม่ ด้วยเมธอดใด?",
        "opts": [
          {
            "v": "any",
            "lbl": "uart.any()",
            "ok": true,
            "en": "Non-blocking serial mastery! uart.any() returns the byte count waiting in the hardware FIFO!",
            "th": "ยอดเยี่ยมค่ะ! uart.any() เช็กจำนวนไบต์ในบัฟเฟอร์ฮาร์ดแวร์โดยไม่ทำให้ปุ่มเคาะมอร์สค้าง"
          },
          {
            "v": "deinit",
            "lbl": "uart.deinit()",
            "ok": false,
            "en": "deinit() shuts down the UART port!",
            "th": "deinit() คือคำสั่งปิดพอร์ตสื่อสารค่ะ"
          },
          {
            "v": "init",
            "lbl": "uart.init()",
            "ok": false,
            "en": "init() resets configuration instead of checking RX bytes!",
            "th": "init() ใช้ตั้งค่าพอร์ตใหม่ ไม่ใช่เช็กข้อมูลขาเข้าค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, UART, I2C",
        "en": "Imports Pin, PWM sidetone, UART1 transceiver, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงโทรเลข PWM, พอร์ตสื่อสาร UART1 และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED driver and millisecond clock.",
        "th": "นำเข้าจอภาพและเวลา"
      },
      {
        "c": "uart = UART(1, baudrate={{1}}, tx=Pin(4), rx=Pin(5))",
        "en": "Cross-board 9600-baud link on GP4 (TX) & GP5 (RX)!",
        "th": "เปิดช่องสื่อสารข้ามบอร์ด 9600 bps ที่ขา GP4 (ส่ง) และ GP5 (รับ)!",
        "cp": "cp1"
      },
      {
        "c": "key = Pin(14, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Morse telegraph key GP14 and 700 Hz sidetone GP15.",
        "th": "แป้นเคาะมอร์สที่ GP14 และลำโพงโทนเสียงที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Dual-channel TX / RX message display.",
        "th": "หน้าจอแสดงข้อความส่งออก (TX) และรับเข้า (RX)"
      },
      {
        "c": "M = {\".-\":\"A\",\"-...\":\"B\",\"-.-.\":\"C\",\"-..\":\"D\",\".\":\"E\",\"..-.\":\"F\",\"--.\":\"G\",\"....\":\"H\",\"..\":\"I\",\".---\":\"J\",\"-.-\":\"K\",\".-..\":\"L\",\"--\":\"M\",\"-.\":\"N\",\"---\":\"O\",\".--.\":\"P\",\"--.-\":\"Q\",\".-.\":\"R\",\"...\":\"S\",\"-\":\"T\",\"..-\":\"U\",\"...-\":\"V\",\".--\":\"W\",\"-..-\":\"X\",\"-.--\":\"Y\",\"--..\":\"Z\"}",
        "en": "A–Z Morse code table.",
        "th": "ตารางรหัสมอร์ส A ถึง Z"
      },
      {
        "c": "code = \"\"; tx_log = \"\"; rx_log = \"\"; t_up = time.ticks_ms()",
        "en": "Buffers live dots/dashes, sent text, and received text.",
        "th": "ตัวแปรพักจุด-ขีด ข้อความขาไป และข้อความขากลับ"
      },
      {
        "c": "while True:",
        "en": "Full-duplex telegraph transceiver loop!",
        "th": "ลูปสถานีรับ-ส่งโทรเลขสองทิศทาง!"
      },
      {
        "c": "    if key.value() == 0:",
        "en": "Telegraph key pressed!",
        "th": "กดแป้นเคาะโทรเลข!"
      },
      {
        "c": "        t0 = time.ticks_ms(); buz.freq(700); buz.duty_u16(20000)",
        "en": "Starts pulse timer & 700 Hz tone.",
        "th": "เริ่มจับเวลาพร้อมส่งเสียงโทน 700 Hz"
      },
      {
        "c": "        while key.value() == 0: time.sleep_ms(10)",
        "en": "Waits for key release.",
        "th": "รอจนปล่อยปุ่ม"
      },
      {
        "c": "        dt = time.ticks_diff(time.ticks_ms(), t0); buz.duty_u16(0)",
        "en": "Measures hold ms.",
        "th": "วัดความยาวเวลาที่กด"
      },
      {
        "c": "        if dt > 25: code += \".\" if dt < 220 else \"-\"",
        "en": "Appends Dit '.' or Dah '-'.",
        "th": "แยกจังหวะสั้น '.' และยาว '-'"
      },
      {
        "c": "        t_up = time.ticks_ms()",
        "en": "Marks release time.",
        "th": "บันทึกเวลาปล่อยนิ้ว"
      },
      {
        "c": "    if code and time.ticks_diff(time.ticks_ms(), t_up) > 600:",
        "en": "Letter pause > 600 ms → decode & TRANSMIT over UART!",
        "th": "เว้นวรรคเกิน 0.6 วิ → แปลอักษรและส่งข้ามสายไปบอร์ด Nano!"
      },
      {
        "c": "        ch = M.get(code, \"?\"); code = \"\"; tx_log = (tx_log + ch)[-12:]",
        "en": "Decodes letter & appends to TX log.",
        "th": "แปลตัวอักษรเก็บลงประวัติขาไป"
      },
      {
        "c": "        uart.{{2}}(ch)",
        "en": "Transmits ASCII byte out GP4 to Nano!",
        "th": "ส่งตัวอักษรออกทางขา GP4 ไปยังอีกบอร์ด!",
        "cp": "cp2"
      },
      {
        "c": "    if uart.{{3}}():",
        "en": "Incoming byte(s) arrived on GP5!",
        "th": "มีข้อมูลตอบกลับมาทางขา GP5!",
        "cp": "cp3"
      },
      {
        "c": "        raw = uart.read(); rx_log = (rx_log + \"\".join(chr(b) for b in raw if 32 <= b < 127))[-12:]",
        "en": "Appends printable ASCII reply to RX log & chirps!",
        "th": "นำข้อความตอบกลับมาต่อท้ายบรรทัด RX"
      },
      {
        "c": "        buz.freq(1250); buz.duty_u16(16000); time.sleep_ms(35); buz.duty_u16(0)",
        "en": "Incoming-mail notification chirp!",
        "th": "เสียงติ๊งแจ้งเตือนข้อความเข้า!"
      },
      {
        "c": "    oled.fill(0); oled.text(\"TX:\" + (code or tx_log), 0, 2)",
        "en": "Row 1: Live Morse symbols or sent message.",
        "th": "บรรทัดบนแสดงข้อความที่ส่งออก"
      },
      {
        "c": "    oled.text(\"RX:\" + rx_log, 0, 18); oled.show(); time.sleep_ms(20)",
        "en": "Row 2: Live characters received over UART!",
        "th": "บรรทัดล่างแสดงข้อความที่รับเข้ามาจากอีกบอร์ด!"
      }
    ],
    "states": {
      "aTop": "MORSE SENT ON GP4",
      "aScreen": "TX:HI | RX:",
      "aEn": "9600-Baud ASCII Frame",
      "aTh": "เคาะมอร์สส่งตัวอักษรข้ามสาย UART",
      "bTop": "REPLY ON GP5 (1k/2k)!",
      "bScreen": "TX:HI | RX:HI",
      "bEn": "1250 Hz Incoming Chirp!",
      "bTh": "รับข้อความตอบกลับขึ้นจอพร้อมเสียงเตือน!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Test instantly with a 1-wire loopback (`GP4 ↔ GP5`), then upload a 6-line Arduino Nano sketch (`Serial.begin(9600); if(Serial.available()) Serial.write(Serial.read());`) to echo or transform letters (`+1 Caesar Cipher!`) on your Nano!",
        "th": "เริ่มทดสอบไวด้วยสายจัมเปอร์ `GP4 ↔ GP5` ก่อนได้เลย แล้วค่อยอัปโหลดโค้ดสั้น ๆ ลงบอร์ด Arduino Nano ให้ช่วยเข้ารหัสลับบวกตัวอักษร (`A → B`) ส่งกลับมาหา Pico!"
      },
      {
        "color": "rose",
        "en": "2. Never connect Nano `5V TX` directly to Pico `GP5` without the `1kΩ + 2kΩ` divider (#02)!",
        "th": "สายส่ง `TX` จากฝั่ง Nano (5V) ต้องผ่านตัวต้านทานแบ่งแรงดัน `1kΩ + 2kΩ` ก่อนเข้าขา `GP5` ของ Pico ทุกครั้งนะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 2-Desk Chat Room (`2× Nano` or `Pico + Nano`) — Let a friend type replies from the Arduino Serial Monitor on a laptop while you tap back in Morse!",
        "th": "คุยแชตโต้ตอบกัน 2 คน! อีกฝั่งพิมพ์จากหน้าจอคอมผ่านบอร์ด Nano ส่วนเราเคาะรหัสมอร์สตอบกลับจากบอร์ด Pico!"
      },
      {
        "color": "green",
        "en": "2. Hardware Caesar Cipher Co-Processor — Make Arduino Nano shift every letter `+3` (`\"HELLO\" → \"KHOOR\"`) as a dedicated hardware encryption chip!",
        "th": "ใช้บอร์ด Nano เป็นชิปเข้ารหัสลับฮาร์ดแวร์ แปลงข้อความที่เราส่งไปเป็นรหัสซีซาร์ส่งกลับมาโชว์บนจอ!"
      },
      {
        "color": "amber",
        "en": "3. Remote Servo Command — Tap `\"O\"` (`---`) to command the second board to open a remote servo gate across a long wire!",
        "th": "เคาะรหัสมอร์ส `\"O\"` ส่งคำสั่งข้ามสายยาวไปเปิดประตูเซอร์โวที่บอร์ดปลายทาง!"
      }
    ]
  },
  {
    "id": "C-31",
    "level": "Complex",
    "coverPill": "Automated Drawbridge",
    "titleEn": "Automated Ship-Detecting Canal Drawbridge!",
    "titleTh": "สะพานยกเปิดทางเรืออัตโนมัติ ตรวจจับเรือด้วยโซนาร์พร้อมไฟจราจร!",
    "theme": "smart-drawbridge",
    "oledPreview": "SHIP 14cm -> BRIDGE UP!",
    "callout": "BRIDGE RISING!",
    "introEn": "Engineer London's famous Tower Bridge in miniature! Aim <span class=\"hl-en\">HC-SR04 Canal Sonar (#13)</span> down the waterway—when a toy boat sails within `18 cm`, your smart civil-engineering controller switches <span class=\"hl-en\">8-LED Traffic Signals (#12)</span> from <span class=\"hl-en\">Road Green → Flashing Red</span>, sounds marine warning bells (<span class=\"hl-en\">#05</span>), winches the <span class=\"hl-en\">SG90 Drawbridge Deck</span> up `60°`, waits until the ship clears, and lowers the roadway safely!",
    "introTh": "สร้างแบบจำลองวิศวกรรมโยธา <span class=\"hl-th\">สะพานยกข้ามคลองอัตโนมัติ</span> เหมือนสะพานทาวเวอร์บริดจ์ในลอนดอน! ส่องหัววัด <span class=\"hl-th\">โซนาร์ (#13)</span> เฝ้าร่องน้ำ เมื่อเรือของเล่นแล่นเข้ามาในระยะ `18 ซม.` ระบบจะสลับ <span class=\"hl-th\">สัญญาณไฟจราจร 8 ดวง (#12)</span> จากไฟเขียวให้รถหยุดเป็นไฟแดงกะพริบ ส่งเสียงระฆังเตือนภัย (<span class=\"hl-th\">#05</span>) แล้วสั่ง <span class=\"hl-th\">เซอร์โวรอกสลิง</span> ดึงพื้นสะพานยกเปิดทางให้เรือผ่าน จนเมื่อร่องน้ำโล่งจึงค่อยหย่อนสะพานลงและเปิดไฟเขียวให้รถยนต์วิ่งต่อ!",
    "buddyEn": "\"Safety-Critical Interlocks! Notice a real drawbridge NEVER lifts the deck instantly—it MUST turn road traffic lights RED and ring warning bells for 2 full seconds BEFORE moving heavy bridge motors!\"",
    "buddyTh": "\"หลักวิศวกรรมความปลอดภัย (Safety Interlock)! สะพานยกของจริงจะไม่ดึงพื้นสะพานขึ้นทันทีเด็ดขาด แต่ต้องเปลี่ยนสัญญาณไฟบนถนนเป็นสีแดงและตีระฆังเตือนล่วงหน้า 2 วินาทีให้รถหยุดสนิทก่อนเสมอ จึงจะเริ่มเดินมอเตอร์ยกสะพาน!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">4-Phase Civil Interlock Sequence</span> — `ROAD_OPEN → WARN_TRAFFIC (2s) → LIFT_HOLD_SHIP → LOWER_DECK`.",
        "th": "<span class=\"hl-th\">ลำดับนิรภัย 4 ขั้นตอน</span> เปิดถนน → ไฟแดงตีระฆังกั้นรถ → ยกสะพานรอเรือพ้น → หย่อนสะพานคืนไฟเขียว"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Clear-Channel Hold Loop</span> — Keeps bridge raised (`while ping() < 22:`) until the entire boat hull sails safely past!",
        "th": "<span class=\"hl-th\">ระบบค้างสะพานจนกว่าเรือจะพ้นร่องน้ำ</span> เช็กโซนาร์ต่อเนื่องป้องกันสะพานพับลงมาทับกลางลำเรือ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Cable-Stayed Drawbridge Mechanics</span> — Uses thread from SG90 spool to lift a hinged cardboard bridge deck smoothly!",
        "th": "<span class=\"hl-th\">กลไกสายสลิงดึงพื้นสะพานบานพับ</span> ใช้เส้นด้ายผูกปลายสะพานกระดาษลังดึงยกขึ้น-หย่อนลงสมจริง!"
      }
    ],
    "parts": [
      "b01",
      "b13",
      "b02",
      "servo",
      "b12",
      "b05",
      "b11",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "Canal Sonar #13",
      "inSub": "ตรวจเรือใกล้ < 18 ซม.",
      "mcuLabel": "4-Stage Interlock",
      "mcuSub": "ไฟแดง 2วิ → ยก → รอพ้น",
      "outLabel": "Winch+Traffic+Bell",
      "outSub": "ยกสะพานเปิดคลองอัตโนมัติ!",
      "formula": "Ship < 18cm → Red Warn 2s → Hoist 500ms → Wait >22cm → Lower 480ms"
    },
    "conceptEn": "Hinge a cardboard bridge deck to a cereal-box tower with masking tape, and tie 25 cm of thread from the outer bridge tip up to your SG90 winch horn!",
    "conceptTh": "ใช้เทปกาวติดแผ่นกระดาษลังทำเป็นบานพับพื้นสะพานเข้ากับเสาหอคอยกล่องขนม แล้วผูกเส้นด้ายจากปลายสะพานโยงขึ้นไปพันกับแขนเซอร์โวด้านบน เวลาเซอร์โวม้วนด้าย สะพานจะยกเปิดขึ้นสวยงามเหมือนของจริงเลย!",
    "gogglesEn": "Power `VSYS`, Sonar `VCC`, Strip `5V`, and Winch Servo from `Box #16 (4×AA + 1N4002)` and step down `Echo → GP3` with `1kΩ + 2kΩ` (#02)!",
    "gogglesTh": "จ่ายไฟเลี้ยงระบบจากรางถ่าน `Box #16 + ไดโอด 1N4002` และต่อตัวต้านทาน `1kΩ + 2kΩ` คั่นสาย `Echo → GP3` ทุกครั้งนะคะ!",
    "sim": {
      "labelEn": "Sail Toy Ship Distance Toward Canal Drawbridge (6 – 45 cm):",
      "labelTh": "ลองแล่นเรือของเล่นเข้ามาในร่องน้ำหน้าสะพาน (ใกล้กว่า 18 ซม. = สั่งปิดถนนและยกสะพาน!):",
      "min": 6,
      "max": 45,
      "init": 14,
      "unit": "cm",
      "cut": 18,
      "op": "<=",
      "btnA": "🚢 Tall Ship Approaching! (12 cm)",
      "valA": 12,
      "btnB": "🚗 Clear Waterway (36 cm = Road Green)",
      "valB": 36,
      "alertTxt": "SHIP DETECTED (<= 18 cm)! Flashing Red Road Signal + Raising Deck!",
      "safeTxt": "Waterway Clear (> 18 cm) • Bridge Down & Road Traffic Green"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/ALL",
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
        "name": "WINCH+LED#12+OLED",
        "pin": "GP16,28,15,0/1",
        "picoPin": "GP0/1/15/16/28",
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● BRIDGE POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Sonar, Strip &amp; Servo Red"
      },
      {
        "cls": "wire-line",
        "txt": "● CANAL SONAR (#13 + #02): Trig → <span class=\"pin-hl\">GP2</span> | Echo → 1kΩ → <span class=\"pin-hl\">GP3</span> (+ 2kΩ from GP3 to GND)"
      },
      {
        "cls": "wire-amber",
        "txt": "● WINCH, SIGNALS (#12), BELL (#05) &amp; OLED (#11): Servo → <span class=\"pin-hl\">GP16</span> | Strip → <span class=\"pin-hl\">GP28</span> | Buzzer → <span class=\"pin-hl\">GP15</span> | OLED → <span class=\"pin-hl\">GP0/1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Ship Arrival Trigger",
        "qEn": "Initiate the bridge-opening sequence when `ping()` detects an approaching ship within `18` cm (`if d <= ...:`):",
        "qTh": "เริ่มขั้นตอนกั้นถนนและยกสะพานเมื่อโซนาร์ตรวจพบเรือเข้ามาในระยะไม่เกิน `18` ซม. (`if d <= ...:`):",
        "opts": [
          {
            "v": "18",
            "lbl": "18",
            "ok": true,
            "en": "Early harbor detection! Gives plenty of time for 2-second road warning bells before raising the span!",
            "th": "ระยะปลอดภัยพอดีค่ะ! มีเวลาตีระฆังกั้นรถบนสะพาน 2 วินาทีก่อนเรือมาถึงตัวสะพาน"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Sonar minimum is 2 cm, so <= 0 never opens for any ship!",
            "th": "<= 0 สะพานจะไม่ยอมเปิดให้เรือลำไหนเลยค่ะ"
          },
          {
            "v": "300",
            "lbl": "300",
            "ok": false,
            "en": "300 cm triggers on your bedroom wall across the room nonstop!",
            "th": "300 ซม. ไกลถึงกำแพงห้อง สะพานจะยกค้างตลอดเวลาค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Hold Raised Until Ship Clears",
        "qEn": "Keep the drawbridge safely raised (`while ping() < ...:`) until the boat moves past `22` cm (hysteresis margin > 18 cm!):",
        "qTh": "ค้างสะพานเปิดไว้ในลูป `while ping() < ...:` จนกว่าเรือจะแล่นพ้นระยะปลอดภัย `22` ซม.:",
        "opts": [
          {
            "v": "22",
            "lbl": "22",
            "ok": true,
            "en": "Smart engineering hysteresis! Opening at <= 18 cm and closing only past >= 22 cm prevents chattering on wave ripples!",
            "th": "มีระยะเผื่อ Hysteresis ฉลาดมากค่ะ! เปิดที่ 18 ซม. และรอพ้น 22 ซม. ค่อยหย่อนสะพานลง ไม่พับทับท้ายเรือแน่นอน"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "< 1 exits immediately and drops the bridge right onto the boat!",
            "th": "< 1 สะพานจะพับลงมาทับกลางลำเรือทันทีเลยค่ะ!"
          },
          {
            "v": "999",
            "lbl": "999",
            "ok": false,
            "en": "< 999 is always True—the bridge would stay stuck up forever!",
            "th": "< 999 เป็นจริงตลอด สะพานจะค้างอยู่ข้างบนไม่ยอมลงเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Stop Winch Drum Motor",
        "qEn": "Inside `winch(us, ms)`, brake the 360° cable drum rock-still at the end of travel with `srv.duty_ns(...)`:",
        "qTh": "เมื่อดึงหรือหย่อนสายสลิงสะพานครบเวลา `ms` แล้ว ต้องส่งพัลส์กี่นาโนวินาทีเพื่อหยุดล็อกรอกให้นิ่ง?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "1,500,000 ns locks the winch cable securely at full height or road level!",
            "th": "ถูกต้องค่ะ! 1500000 ns ล็อกแกนรอกสลิงให้นิ่งสนิททั้งตอนยกค้างและตอนวางราบ"
          },
          {
            "v": "1900000",
            "lbl": "1900000",
            "ok": false,
            "en": "1900000 ns keeps winding until the thread snaps!",
            "th": "1900000 ns มอเตอร์จะม้วนไม่หยุดจนเชือกขาดค่ะ!"
          },
          {
            "v": "1100000",
            "lbl": "1100000",
            "ok": false,
            "en": "1100000 ns unwinds continuously!",
            "th": "1100000 ns เชือกจะคลายออกไม่หยุดค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C, time_pulse_us",
        "en": "Imports Pin, PWM winch & bell, I2C OLED, and sonar timer.",
        "th": "ดึงคำสั่งขา Pin, รอกและระฆัง PWM, จอ I2C และตัวจับเวลาโซนาร์"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 8-LED road signals, and clock.",
        "th": "นำเข้าจอภาพ ไฟจราจร 8 ดวง และเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN); buz = PWM(Pin(15))",
        "en": "Canal sonar GP2/3 and harbor warning bell GP15.",
        "th": "โซนาร์เฝ้าคลองที่ GP2/3 และระฆังเตือนภัยที่ GP15"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50); srv.duty_ns(1500000)",
        "en": "360° cable winch servo on GP16.",
        "th": "เซอร์โวม้วนสลิงยกสะพานที่ GP16"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "8-LED bridge traffic signal bar on GP28.",
        "th": "แถบสัญญาณไฟจราจรบนสะพาน 8 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Harbor control tower OLED.",
        "th": "หน้าจอหอควบคุมการจราจรทางน้ำ"
      },
      {
        "c": "def winch(us, ms): srv.duty_ns(us*1000); time.sleep_ms(ms); srv.duty_ns({{3}})",
        "en": "Runs cable drum for ms and brakes at 1,500,000 ns!",
        "th": "เดินรอกสลิงตามเวลาแล้วเบรกล็อกนิ่งที่ 1,500,000 ns!",
        "cp": "cp3"
      },
      {
        "c": "def ping():",
        "en": "Measures distance to approaching vessel in cm.",
        "th": "ฟังก์ชันวัดระยะเรือในคลองเป็นซม."
      },
      {
        "c": "    trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "10 µs ultrasonic ping.",
        "th": "ส่งคลื่นเสียง 10 µs"
      },
      {
        "c": "    t = time_pulse_us(echo, 1, 18000); return 99 if t < 0 else int((t*0.0343)/2)",
        "en": "Returns distance cm.",
        "th": "คำนวณระยะซม."
      },
      {
        "c": "while True:",
        "en": "Automated Tower Bridge controller loop!",
        "th": "ลูปควบคุมสะพานยกอัตโนมัติ!"
      },
      {
        "c": "    d = ping()",
        "en": "Scans canal waterway.",
        "th": "สแกนตรวจร่องน้ำ"
      },
      {
        "c": "    if d <= {{1}}:",
        "en": "SHIP APPROACHING (<= 18 cm)! Start safety interlock!",
        "th": "ตรวจพบเรือแล่นเข้าใกล้ (<= 18 ซม.)! เริ่มขั้นตอนกั้นถนน!",
        "cp": "cp1"
      },
      {
        "c": "        oled.fill(0); oled.text(\"STOP ROAD! BELL!\", 0, 12); oled.show()",
        "en": "Phase 1: Warn road cars 2 seconds BEFORE moving deck!",
        "th": "ขั้นที่ 1: เปิดไฟแดงกะพริบและตีระฆังกั้นรถล่วงหน้า 2 วินาที!"
      },
      {
        "c": "        for _ in range(4):",
        "en": "4 alternating railway-style red flashes + bell dings.",
        "th": "สลับไฟแดงซ้าย-ขวา 4 จังหวะพร้อมเสียงระฆัง"
      },
      {
        "c": "            strip.fill((95,0,0)); strip.write(); buz.freq(1100); buz.duty_u16(20000); time.sleep_ms(250)",
        "en": "Red flash + ding!",
        "th": "ไฟแดงสว่าง + ติ๊ง!"
      },
      {
        "c": "            strip.fill((20,0,0)); strip.write(); buz.duty_u16(0); time.sleep_ms(250)",
        "en": "Dim pulse.",
        "th": "สลับจังหวะเตือน"
      },
      {
        "c": "        oled.fill(0); oled.text(\"RAISING BRIDGE!\", 4, 12); oled.show(); winch(1820, 500)",
        "en": "Phase 2: Hoists drawbridge cable up for 500 ms!",
        "th": "ขั้นที่ 2: ม้วนสลิงดึงพื้นสะพานยกเปิดขึ้น!"
      },
      {
        "c": "        while ping() < {{2}}:",
        "en": "Phase 3: Holds bridge UP until boat clears past 22 cm!",
        "th": "ขั้นที่ 3: ค้างสะพานไว้จนกว่าตัวเรือจะแล่นผ่านพ้นระยะ 22 ซม.!",
        "cp": "cp2"
      },
      {
        "c": "            oled.fill(0); oled.text(\"SHIP PASSING...\", 4, 12); oled.show(); time.sleep_ms(250)",
        "en": "Monitors vessel clearance.",
        "th": "เฝ้าดูจนเรือพ้นช่องคลองอย่างปลอดภัย"
      },
      {
        "c": "        oled.fill(0); oled.text(\"LOWERING DECK...\", 0, 12); oled.show(); winch(1180, 480)",
        "en": "Phase 4: Gently lowers roadway back down!",
        "th": "ขั้นที่ 4: ค่อย ๆ คลายสลิงหย่อนพื้นสะพานกลับลงมาวางราบ!"
      },
      {
        "c": "    strip.fill((0, 75, 20)); strip.write()",
        "en": "Roadway locked flat → Green traffic lights!",
        "th": "สะพานปิดสนิทปลอดภัย → เปิดไฟเขียวให้รถยนต์วิ่งผ่านได้!"
      },
      {
        "c": "    oled.fill(0); oled.text(\"ROAD: GREEN OPEN\", 0, 2); oled.text(\"CANAL: \" + str(d) + \" cm\", 0, 18); oled.show(); time.sleep_ms(150)",
        "en": "Displays live waterway radar!",
        "th": "โชว์สถานะถนนเปิดและระยะร่องน้ำสด!"
      }
    ],
    "states": {
      "aTop": "CANAL CLEAR (38 cm)",
      "aScreen": "ROAD: GREEN | CANAL: 38cm",
      "aEn": "Deck Down • 8 Green LEDs",
      "aTh": "ร่องน้ำโล่ง • สะพานราบไฟเขียว",
      "bTop": "BOAT AT 12 cm!",
      "bScreen": "RED BELL → BRIDGE UP!",
      "bEn": "2s Interlock + Auto-Hoist!",
      "bTh": "กั้นรถ 2 วิ • ยกสะพานรอจนเรือพ้น!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice `winch(1820, 500)` up vs `winch(1180, 480)` down: gravity helps the cardboard deck descend slightly faster, so `480 ms` lands slack-free! Fine-tune `480` for your bridge weight.",
        "th": "สังเกตว่าขาลดสะพานลงใช้เวลา `480 ms` น้อยกว่าขาขึ้น `500 ms` เล็กน้อยเพราะมีแรงโน้มถ่วงช่วยดึงแผ่นสะพานลง สามารถปรับตัวเลข `480` ให้เชือกตึงพอดีกับน้ำหนักสะพานของคุณได้เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Manual Harbor-Master Override: add <span class=\"hl-en\">Arcade Button (#18)</span> in parallel (`if d <= 18 or btn.value() == 0:`) to open for VIP yachts on command!",
        "th": "พ่วงปุ่มอาเขตเพิ่มเป็นปุ่มกดเปิดสะพานฉุกเฉินของนายท่าได้ด้วย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Twin-Leaf Tower Bridge (<span class=\"hl-en\">2× SG90 Servos</span>) — Lift Left and Right halves of the bridge symmetrically from opposite banks!",
        "th": "ใช้เซอร์โวทั้ง 2 ตัวดึงแผ่นสะพานฝั่งซ้ายและฝั่งขวาเปิดขึ้นพร้อมกันตรงกลางคลองเหมือนสะพานลอนดอนจริง!"
      },
      {
        "color": "green",
        "en": "2. Road Barrier Gate + Bridge — Use Servo #1 to drop the car crossing barrier first, then Servo #2 to hoist the bridge deck!",
        "th": "เซอร์โวตัวแรกพับไม้กั้นรถยนต์ลงก่อน แล้วเซอร์โวตัวที่สองค่อยดึงพื้นสะพานยกขึ้น!"
      },
      {
        "color": "amber",
        "en": "3. Voice Harbor PA (<span class=\"hl-en\">Box #21 MP3</span>) — Announce *\"Attention! Drawbridge opening for vessel traffic!\"* over the 8Ω speaker!",
        "th": "ประกาศเสียงตามสายออกลำโพงเตือนรถยนต์ก่อนยกสะพาน!"
      }
    ]
  },
  {
    "id": "C-32",
    "level": "Complex",
    "coverPill": "Polyrhythm Groovebox",
    "titleEn": "Dual-Track Polyrhythm Drum & Bass Groovebox!",
    "titleTh": "เครื่องสร้างจังหวะดนตรี 2 แทร็กซ้อน (Polyrhythm Drum & Bass Sequencer)!",
    "theme": "multi-track-looper",
    "oledPreview": "BPM:132  3-ON-4 GROOVE!",
    "callout": "DROP THE BEAT!",
    "introEn": "Perform live electronic music like Daft Punk! Run a <span class=\"hl-en\">12-Step Circular Sequencer</span> around your <span class=\"hl-en\">12-LED Halo Ring (#17)</span> where <span class=\"hl-en\">Track A (4-Beat Kick Pulse: steps 0,3,6,9)</span> collides with <span class=\"hl-en\">Track B (3-Beat Polyrhythm Bass: steps 0,4,8)</span>! Toggle live notes on <span class=\"hl-en\">4×4 Keypad (#19)</span>, ride master BPM with <span class=\"hl-en\">Slide Fader (#20)</span>, and bend bass synth pitch with <span class=\"hl-en\">Rotary Knob (#04)</span>!",
    "introTh": "แสดงดนตรีอิเล็กทรอนิกส์สดเหมือนโปรดิวเซอร์ EDM! รัน <span class=\"hl-th\">ซีเควนเซอร์วงกลม 12 จังหวะ</span> หมุนรอบ <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> ผสานจังหวะซ้อน <span class=\"hl-th\">Polyrhythm 4 ต่อ 3</span> (`แทร็กกลอง 4 จังหวะที่ช่อง 0,3,6,9` ซ้อนกับ `แทร็กเบส 3 จังหวะที่ช่อง 0,4,8`)! กดสลับเปิด/ปิดจังหวะสด ๆ บน <span class=\"hl-th\">คีย์แพด (#19)</span> รูด <span class=\"hl-th\">สไลเดอร์ (#20)</span> เร่งความเร็ว BPM และบิด <span class=\"hl-th\">ปุ่มหมุน (#04)</span> จูนคีย์เสียงเบสโชว์สดบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Why does a 12-LED ring make the ultimate Polyrhythm Visualizer? Because `12` is the Least Common Multiple (`LCM(3, 4) = 12`)—so you can SEE a 4-beat square and a 3-beat triangle spinning inside the same circle!\"",
    "buddyTh": "\"ทำไมวงแหวนไฟ 12 ดวงถึงเหมาะกับการเรียนเรื่องจังหวะซ้อน Polyrhythm ที่สุด? เพราะ `12` คือ ค.ร.น. (`LCM`) ของ `3` และ `4`! เราจึงมองเห็นจังหวะ 4 (สี่เหลี่ยมช่อง 0,3,6,9 สีฟ้า) ซ้อนทับกับจังหวะ 3 (สามเหลี่ยมช่อง 0,4,8 สีม่วง) และมาบรรจบกันตรงช่อง 0 สีทองทุกรอบอย่างงดงาม!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">LCM(3, 4) = 12 Circular Sequencer</span> — Visualizes Euclidean &amp; 3-against-4 polyrhythms geometrically on 12 LEDs.",
        "th": "<span class=\"hl-th\">คณิตศาสตร์ดนตรี ค.ร.น. 12 จังหวะ</span> มองเห็นเรขาคณิตของจังหวะ 3 ซ้อน 4 บนวงกลม 12 ดวงชัดเจน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Live Step Pattern Mutation</span> — Keys `1..9, 0, A, B` toggle any of the 12 steps ON/OFF mid-performance without stopping the beat!",
        "th": "<span class=\"hl-th\">การแก้ไขแพตเทิร์นสดโดยเพลงไม่สะดุด</span> กดปุ่มเปิด-ปิดจังหวะแต่ละช่องเพิ่มลูกเล่นกลองได้ทันทีขณะบีตกำลังวิ่ง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Dual Analog Performance Controls</span> — Simultaneous Fader Tempo (`80..200 BPM`) + Knob Bass Root Frequency (`110..440 Hz`)!",
        "th": "<span class=\"hl-th\">ควบคุมความเร็วและคีย์เสียงสดพร้อมกัน 2 มือ</span> รูดสไลเดอร์เร่งจังหวะควบคู่กับบิดปุ่มหมุนดัดคีย์ซินธ์!"
      }
    ],
    "parts": [
      "b01",
      "b19",
      "b20",
      "b04",
      "b17",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "Pad#19+Fader+Knob",
      "inSub": "สลับช่อง+BPM+คีย์เบส",
      "mcuLabel": "12-Step Polyrhythm",
      "mcuSub": "แทร็ก A(4) + แทร็ก B(3)",
      "outLabel": "Halo #17+Synth+OLED",
      "outSub": "วงล้อบีต 12 ดวง + ซินธ์!",
      "formula": "Track A: step % 3 == 0 (4 hits)  •  Track B: step % 4 == 0 (3 hits)"
    },
    "conceptEn": "Keypad keys `1..9, 0, A, B` toggle steps `0..11` on Track B, `*` resets the classic 3-against-4 groove, and `#` fills an energetic 12-step drum roll build-up!",
    "conceptTh": "กดปุ่ม `1..9, 0, A, B` เพื่อเปิด/ปิดโน้ตเบสในช่อง `0..11` ตามใจชอบ กด `*` คืนค่าจังหวะ 3 ซ้อน 4 สุดเท่ หรือกด `#` รัวบีตเต็มทั้ง 12 ดวงช่วงบิลด์เข้าท่อนฮุกได้เลย!",
    "gogglesEn": "Wire Fader `#20` to `GP26`, Knob `#04` to `GP27` (both powered from `3V3`), and Halo `#17` to `GP28` (`VBUS`)!",
    "gogglesTh": "ต่อสไลเดอร์ `#20` เข้า `GP26` ปุ่มหมุน `#04` เข้า `GP27` (ใช้ไฟ `3V3`) และวงแหวนไฟ `#17` เข้า `GP28` (`VBUS`) นะคะ!",
    "sim": {
      "labelEn": "Slide Groovebox Master Tempo Fader (80 – 200 BPM):",
      "labelTh": "ลองรูดสไลเดอร์เร่งความเร็วบีตดนตรีอิเล็กทรอนิกส์ 2 แทร็ก (80 – 200 BPM):",
      "min": 80,
      "max": 200,
      "init": 132,
      "unit": "BPM",
      "cut": 128,
      "op": ">=",
      "btnA": "🎛️ Techno Club Groove (138 BPM)",
      "valA": 138,
      "btnB": "🎹 Chill Hip-Hop (92 BPM)",
      "valB": 92,
      "alertTxt": "HIGH-ENERGY TECHNO (>= 128 BPM)! 3-on-4 Halo Spinning Fast!",
      "safeTxt": "Laid-Back Polyrhythm Pocket (< 128 BPM) • Crisp Step Separation"
    },
    "hookupModules": [
      {
        "name": "4x4 PAD #19",
        "pin": "R:10-13 C:18-21",
        "picoPin": "GP10..21",
        "color": "#ec4899"
      },
      {
        "name": "FADER#20 + KNOB#4",
        "pin": "GP26 & GP27",
        "picoPin": "GP26/27",
        "color": "#38bdf8"
      },
      {
        "name": "RING#17+BUZ+OLED",
        "pin": "GP28, 15 & 0/1",
        "picoPin": "GP0/1/15/28",
        "color": "#a855f7"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● STEP PAD (#19): Rows 1..4 → <span class=\"pin-hl\">GP10..GP13</span> | Cols 1..4 → <span class=\"pin-hl\">GP18..GP21</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● ANALOG DECK (#20 &amp; #04): Slide Fader → <span class=\"pin-hl\">GP26</span> (`3V3`/GND) | Pitch Knob → <span class=\"pin-hl\">GP27</span> (`3V3`/GND)"
      },
      {
        "cls": "wire-purple",
        "txt": "● HALO (#17), SYNTH (#05) &amp; OLED (#11): Ring → <span class=\"pin-hl\">GP28</span> | Buzzer → <span class=\"pin-hl\">GP15</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 12-Step Circular Wrap",
        "qEn": "Advance playhead `st` around all `12` LEDs of the circular sequencer using `st = (st + 1) % ...`:",
        "qTh": "เลื่อนเข็มจังหวะ `st` วนรอบวงแหวนไฟครบทั้ง `12` ช่อง (`0..11`) ด้วยมอดูโล `% ...`:",
        "opts": [
          {
            "v": "12",
            "lbl": "12",
            "ok": true,
            "en": "LCM(3, 4) = 12! Divides evenly into both 4-beat kicks and 3-beat bass triangles!",
            "th": "ลงตัวตามคณิตศาสตร์ดนตรีเป๊ะค่ะ! วนครบ 12 ช่อง รองรับทั้งจังหวะ 4 และจังหวะ 3"
          },
          {
            "v": "8",
            "lbl": "8",
            "ok": false,
            "en": "% 8 leaves LEDs 8..11 dark and breaks the 3-beat triangle!",
            "th": "% 8 ไฟอีก 4 ดวงจะไม่ติดและหาร 3 ไม่ลงตัวค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "% 0 crashes with ZeroDivisionError!",
            "th": "% 0 โปรแกรมจะแครชค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Toggle Step Pattern Bit",
        "qEn": "Flip `trkB[idx]` between `0` (Rest) and `1` (Active Hit) whenever key `idx` is tapped using `trkB[idx] ^= ...`:",
        "qTh": "สลับเปิด/ปิดจังหวะในช่อง `trkB[idx]` ระหว่าง `0` กับ `1` ทุกครั้งที่กดปุ่มด้วย `^= ...`:",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Live beat programming! XOR 1 toggles silent steps ON and active steps OFF!",
            "th": "โปรดิวเซอร์ตัวจริงเลยค่ะ! ^= 1 กดครั้งที่หนึ่งเปิดโน้ต กดซ้ำอีกครั้งปิดโน้ตทันใจ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "^= 0 never changes any step!",
            "th": "^= 0 กดแล้วจังหวะจะไม่เปลี่ยนเลยค่ะ"
          },
          {
            "v": "9",
            "lbl": "9",
            "ok": false,
            "en": "Use 1 for clean 0/1 boolean toggle!",
            "th": "ใช้เลข 1 เพื่อสลับ 0 กับ 1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Sub-Step Duration From BPM",
        "qEn": "With `3` sub-steps per quarter-note beat (`4 beats × 3 = 12 steps`), each step lasts `(60000 // bpm) // ...` milliseconds:",
        "qTh": "ใน 1 ห้องมี 4 จังหวะหลัก แบ่งเป็น 12 ช่องย่อย (`1 จังหวะหลัก = 3 ช่องย่อย`) ดังนั้นเวลาต่อช่องย่อยคือ `(60000 // bpm) // ...`:",
        "opts": [
          {
            "v": "3",
            "lbl": "3",
            "ok": true,
            "en": "Exact triplet grid! At 120 BPM (500 ms/beat), each of the 12 steps lasts 166 ms (2.0s full bar)!",
            "th": "คำนวณกริดดนตรีแม่นเป๊ะค่ะ! 1 จังหวะหลักแบ่งเป็น 3 ช่องย่อย รวม 4 จังหวะครบ 12 ดวงพอดี"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "// 0 crashes Python!",
            "th": "หาร 0 โปรแกรมจะแครชทันทีค่ะ"
          },
          {
            "v": "1000",
            "lbl": "1000",
            "ok": false,
            "en": "// 1000 collapses step delay to 0 ms!",
            "th": "หาร 1000 เพลงจะวิ่งรัวในพริบตาจนฟังไม่เป็นจังหวะค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Imports Pin, dual ADC controls, PWM synth, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ตัวควบคุม ADC คู่, ซินธ์ PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED sequencer ring, and clock.",
        "th": "นำเข้าจอภาพ วงแหวนซีเควนเซอร์ 12 ดวง และเวลา"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "Keypad rows GP10–GP13.",
        "th": "ขาแถวคีย์แพด GP10–GP13"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "Keypad cols GP18–GP21.",
        "th": "ขาคอลัมน์คีย์แพด GP18–GP21"
      },
      {
        "c": "KEYS = [\"123A\",\"456B\",\"789C\",\"*0#D\"]; KMAP = \"1234567890AB\"",
        "en": "Maps 12 keys (1..9,0,A,B) to ring steps 0..11!",
        "th": "จับคู่ปุ่ม 12 ปุ่มเข้ากับช่องจังหวะ 0..11 รอบวงแหวน!"
      },
      {
        "c": "fader = ADC(26); knob = ADC(27); buz = PWM(Pin(15))",
        "en": "Tempo Fader GP26, Bass Knob GP27, Synth GP15.",
        "th": "สไลเดอร์ความเร็วที่ GP26 ปุ่มคีย์เบสที่ GP27 และลำโพงที่ GP15"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED circular groove ring on GP28.",
        "th": "วงแหวนไฟ 12 จังหวะที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Groovebox HUD.",
        "th": "หน้าจอแสดงความเร็วและคีย์ซินธ์"
      },
      {
        "c": "def scan():",
        "en": "Non-blocking keypad scan.",
        "th": "สแกนปุ่มกดแบบไม่ค้างลูป"
      },
      {
        "c": "    for r in range(4):",
        "en": "Loops rows.",
        "th": "ตรวจแถว"
      },
      {
        "c": "        rows[r].low()",
        "en": "Row LOW.",
        "th": "ส่ง LOW"
      },
      {
        "c": "        for c in range(4):",
        "en": "Loops cols.",
        "th": "ตรวจคอลัมน์"
      },
      {
        "c": "            if cols[c].value() == 0: rows[r].high(); return KEYS[r][c]",
        "en": "Returns pressed key.",
        "th": "คืนค่าปุ่มที่กด"
      },
      {
        "c": "        rows[r].high()",
        "en": "Row HIGH.",
        "th": "คืนค่า HIGH"
      },
      {
        "c": "    return None",
        "en": "No key.",
        "th": "ว่าง"
      },
      {
        "c": "trkA = [1,0,0, 1,0,0, 1,0,0, 1,0,0]; trkB = [1,0,0,0, 1,0,0,0, 1,0,0,0]; st = 0",
        "en": "Track A = 4-beat pulse (0,3,6,9); Track B = 3-beat polyrhythm (0,4,8)!",
        "th": "ตั้งต้นแทร็ก A จังหวะ 4 (0,3,6,9) ซ้อนกับแทร็ก B จังหวะ 3 (0,4,8)!"
      },
      {
        "c": "while True:",
        "en": "Live groovebox performance loop!",
        "th": "ลูปบรรเลงบีตซ้อน Polyrhythm สด!"
      },
      {
        "c": "    k = scan()",
        "en": "Checks live remix keys.",
        "th": "เช็กปุ่มปรับแต่งจังหวะสด"
      },
      {
        "c": "    if k and k in KMAP: trkB[KMAP.index(k)] ^= {{2}}",
        "en": "Toggles step 0..11 ON/OFF live on Track B!",
        "th": "สลับเปิด/ปิดโน้ตซินธ์ในช่องที่กดแบบเรียลไทม์!",
        "cp": "cp2"
      },
      {
        "c": "    elif k == \"*\": trkB = [1,0,0,0, 1,0,0,0, 1,0,0,0]",
        "en": "'*' restores 3-against-4 polyrhythm.",
        "th": "กด * คืนจังหวะ 3 ซ้อน 4 มาตรฐาน"
      },
      {
        "c": "    elif k == \"#\": trkB = [1]*12",
        "en": "'#' triggers full 12-step synth build-up roll!",
        "th": "กด # เปิดโน้ตเต็มทั้ง 12 ช่องสำหรับท่อนบิลด์อัป!"
      },
      {
        "c": "    bpm = 80 + (fader.read_u16() * 120) // 65535",
        "en": "Fader sets tempo 80..200 BPM.",
        "th": "สไลเดอร์คุมความเร็ว 80..200 BPM"
      },
      {
        "c": "    root = 130 + (knob.read_u16() * 390) // 65535",
        "en": "Knob sweeps bass synth frequency 130..520 Hz!",
        "th": "ปุ่มหมุนกวาดคีย์เสียงซินธ์ 130..520 Hz!"
      },
      {
        "c": "    for i in range(12): np[i] = (0,25,35) if trkA[i] else ((28,0,32) if trkB[i] else (0,0,0))",
        "en": "Draws Cyan 4-square & Magenta 3-triangle pattern!",
        "th": "แสดงผังจังหวะ 4 สีฟ้า และจังหวะ 3 สีม่วงบนวงแหวน"
      },
      {
        "c": "    np[st] = (95, 75, 0); np.write()",
        "en": "Bright Gold playhead sweeps current step!",
        "th": "เข็มหัวอ่านสีทองสว่างวิ่งวนรอบวงแหวน"
      },
      {
        "c": "    if trkA[st] and trkB[st]: buz.freq(root * 2); buz.duty_u16(24000)",
        "en": "Both tracks collide (Step 0!) → octave accent!",
        "th": "จังหวะที่ทั้ง 2 แทร็กชนกัน → ดีดเสียงเน้นสูงขึ้น 1 ออกเทฟ!"
      },
      {
        "c": "    elif trkA[st]: buz.freq(95); buz.duty_u16(24000)",
        "en": "Track A hit → punchy 95 Hz bass kick thump!",
        "th": "แทร็ก A → เสียงกระเดื่องกลองทุ้มแน่น 95 Hz!"
      },
      {
        "c": "    elif trkB[st]: buz.freq(root); buz.duty_u16(20000)",
        "en": "Track B hit → knob-tuned synth bass note!",
        "th": "แทร็ก B → เสียงเบสซินธ์ตามคีย์ปุ่มหมุน!"
      },
      {
        "c": "    oled.fill(0); oled.text(\"BPM:\" + str(bpm) + \" F:\" + str(root), 2, 2)",
        "en": "Shows live BPM & synth Hz.",
        "th": "แสดงค่า BPM และความถี่ซินธ์สด"
      },
      {
        "c": "    oled.text(\"STEP \" + str(st+1) + \"/12 POLY\", 2, 18); oled.show()",
        "en": "Shows active circular step 1..12.",
        "th": "แสดงจังหวะปัจจุบัน 1..12"
      },
      {
        "c": "    dt = (60000 // bpm) // {{3}}; time.sleep_ms(45); buz.duty_u16(0); time.sleep_ms(max(15, dt - 45))",
        "en": "Articulates crisp 45-ms note & waits remainder of triplet step!",
        "th": "คุมความยาวจังหวะย่อย (1 บีตแบ่ง 3 ช่อง) แม่นยำ!",
        "cp": "cp3"
      },
      {
        "c": "    st = (st + 1) % {{1}}",
        "en": "Advances playhead around the 12-LED circle!",
        "th": "หมุนเข็มจังหวะวนรอบวงแหวนครบ 12 ดวง!",
        "cp": "cp1"
      }
    ],
    "states": {
      "aTop": "3-ON-4 POLYRHYTHM",
      "aScreen": "BPM:128 F:220 | STEP 4/12",
      "aEn": "Cyan Square × Magenta Triangle",
      "aTh": "จังหวะกลอง 4 ซ้อนซินธ์เบส 3 สุดล้ำ",
      "bTop": "PRESSED '#' + KNOB SWEEP!",
      "bScreen": "BPM:165 F:440 | 12-STEP ROLL!",
      "bEn": "Live Filter-Style Synth Drop!",
      "bTh": "รัวครบ 12 ดวงพร้อมกวาดความถี่เสียง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Listen closely to `3-against-4` (`\"PASS THE GOD-DAMN BUT-TER\"` rhythm mnemonic used by conservatory drummers!): Step `0` lands together, then Steps `3, 4, 6, 8, 9` interlock!",
        "th": "ลองฟังจังหวะซ้อน 3 ต่อ 4 ที่นักดนตรีทั่วโลกใช้ฝึกหูกันดูสิคะ: ช่อง `0` ตกพร้อมกัน แล้วช่อง `3, 4, 6, 8, 9` จะสอดรับสลับฟันปลากันไปจนครบรอบที่ `0` ใหม่อีกครั้ง!"
      },
      {
        "color": "rose",
        "en": "2. Use keys `C` and `D` to mute/unmute Track A (`Kick Mute` before dropping the kick back in)!",
        "th": "สามารถเขียนเพิ่มให้ปุ่ม `C` ใช้ตัดเสียงกระเดื่องกลองชั่วคราว (Mute Kick) แล้วกดปล่อยกลองกลับมาตึ้บในท่อนฮุกเหมือนดีเจได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Euclidean `5-on-12` Afro-Cuban Bell — Set `trkB = [1,0,1,0,1,0,0,1,0,1,0,0]` for authentic 12/8 clave groove!",
        "th": "ลองเปลี่ยนแพตเทิร์นเป็นจังหวะ `5 ใน 12` สไตล์ละติน/แอฟริกันสุดคึกคัก!"
      },
      {
        "color": "green",
        "en": "2. MP3 Drum Sample Trigger (<span class=\"hl-en\">Box #21</span>) — Fire real acoustic snare &amp; hi-hat MP3 hits out the 8Ω speaker while buzzer plays acid bass!",
        "th": "สั่งโมดูล MP3 ตีเสียงกลองสแนร์จริงออกลำโพง 8Ω ประสานกับเสียงซินธ์จาก Buzzer!"
      },
      {
        "color": "amber",
        "en": "3. Dual-Ring + Bar Master Visualizer (<span class=\"hl-en\">Box #12</span>) — Add the 8-LED strip as a bouncing pitch meter beside the 12-LED clock!",
        "th": "พ่วงแถบไฟ 8 ดวงขึ้นลงตามระดับความถี่เสียงซินธ์ข้างวงล้อจังหวะ!"
      }
    ]
  },
  {
    "id": "C-33",
    "level": "Complex",
    "coverPill": "Thermal Safety Breaker",
    "titleEn": "Smart Industrial Over-Temp Safety Circuit Breaker!",
    "titleTh": "เบรกเกอร์นิรภัยโรงงาน ตัดสวิตช์เซอร์โวเมื่อร้อนเกินและต้องใส่รหัสปลดล็อก!",
    "theme": "thermal-runaway-breaker",
    "oledPreview": "TRIP 38.4C! PIN RESET",
    "callout": "BREAKER TRIPPED!",
    "introEn": "Battery factories, nuclear plants, and EV chargers rely on <span class=\"hl-en\">Latching Thermal Safety Breakers</span> that NEVER auto-restart blindly after an overheat fault! Monitor temperature with <span class=\"hl-en\">DS18B20 Probe (#08)</span>: if it exceeds `34.0°C`, <span class=\"hl-en\">SG90 Breaker Lever</span> snaps to `OFF`, <span class=\"hl-en\">Halo (#17)</span> flashes Crimson + <span class=\"hl-en\">Alarm (#05)</span>, and an engineer MUST verify cooldown AND enter supervisor PIN `\"1234\"` on <span class=\"hl-en\">Keypad (#19)</span> to re-energize!",
    "introTh": "โรงงานแบตเตอรี่รถยนต์ไฟฟ้าและระบบพลังงานต้องมี <span class=\"hl-th\">เบรกเกอร์ตัดวงจรความร้อนแบบล็อกค้าง (Latching Safety Breaker)</span> ที่ห้ามต่อไฟกลับเองโดยพลการหลังเกิดเหตุร้อนจัด! วัดความร้อนด้วยหัววัด <span class=\"hl-th\">DS18B20 (#08)</span> ทันทีที่อุณหภูมิสูงเกิน `34.0°C` <span class=\"hl-th\">คันโยกเบรกเกอร์เซอร์โว</span> จะดีดตัดลงตำแหน่ง `OFF` พร้อม <span class=\"hl-th\">วงแหวนไฟแดง (#17)</span> และเสียงเตือน โดยวิศวกรต้องรอให้เครื่องเย็นลงต่ำกว่าเกณฑ์ และกดรหัสหัวหน้างาน `\"1234\"` บน <span class=\"hl-th\">คีย์แพด (#19)</span> จึงจะสับเบรกเกอร์เปิดเดินเครื่องใหม่ได้!",
    "buddyEn": "\"In IEC 61508 Functional Safety Engineering, this is called a Manual-Reset Interlock (`Lockout / Tagout`): even after the sensor cools back down, `tripped` stays latched `True` until BOTH `tc < 32.0` AND `pin == '1234'`!\"",
    "buddyTh": "\"ในมาตรฐานวิศวกรรมความปลอดภัยโรงงานสากล (IEC 61508) ระบบนี้เรียกว่า Lockout Interlock: ต่อให้อุณหภูมิลดลงกลับมาเย็นแล้ว สถานะ `tripped` ก็ต้องล็อกตัดไฟค้างไว้เสมอ จนกว่าจะผ่านครบทั้ง 2 เงื่อนไข คือ `อุณหภูมิเย็นลง < 32°C` และ `วิศวกรกดรหัสยืนยัน 1234`!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Latching Fault Interlock</span> — Once `tc >= 34.0` trips the breaker, cooling alone CANNOT restart the machine.",
        "th": "<span class=\"hl-th\">วงจรล็อกสถานะตัดไฟนิรภัย</span> ป้องกันเครื่องจักรติดขึ้นมาเองโดยไม่คาดคิดหลังเครื่องเริ่มเย็นลง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Dual-Condition Supervisor Reset</span> — Requires safe cooldown hysteresis (`tc < 32.0°C`) PLUS valid PIN `\"1234\"`.",
        "th": "<span class=\"hl-th\">เงื่อนไขคู่ก่อนสับไฟกลับ</span> ถ้าร้อนค้างอยู่ ต่อให้กดรหัสถูกระบบก็จะไม่อนุญาตให้สับเบรกเกอร์ขึ้นเด็ดขาด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Physical Breaker Toggle Arm</span> — Drives SG90 lever visibly between `ON (Green)` and `TRIPPED OFF (Red)`!",
        "th": "<span class=\"hl-th\">ก้านเบรกเกอร์กลไกเซอร์โว</span> ดีดคันโยกสับตัดวงจรให้เห็นสถานะทางกายภาพชัดเจนเหมือนตู้ไฟโรงงาน!"
      }
    ],
    "parts": [
      "b01",
      "b08",
      "b02",
      "servo",
      "b19",
      "b11",
      "b05",
      "b17",
      "b16"
    ],
    "concept": {
      "inLabel": "DS18B20 #8 + Pad #19",
      "inSub": "วัดร้อน + รหัสรีเซ็ต",
      "mcuLabel": "Lockout Interlock",
      "mcuSub": ">=34°C ตัด! <32+PIN ต่อ",
      "outLabel": "SG90 Breaker+Halo",
      "outSub": "ดีดคันโยก OFF / สับ ON!",
      "formula": "Trip: T >= 34.0°C  •  Reset: tripped and (T < 32.0°C) and (PIN == '1234')"
    },
    "conceptEn": "Pinch the stainless DS18B20 probe tightly in your warm fingers (`~35°C`) to trigger a dramatic live thermal-runaway trip—then dip it in cool air/water and type `1234#` to restore plant power!",
    "conceptTh": "ทดสอบสะดวกและปลอดภัยสุด ๆ: กำปลายหัววัดสแตนเลสด้วยมืออุ่น ๆ จนทะลุ `34.0°C` เบรกเกอร์จะดีดตัด `TRIP!` ทันที ลองแกล้งกดรหัส `1234#` ตอนยังกำร้อนอยู่ระบบจะปฏิเสธ (`STILL HOT!`) ต้องปล่อยให้เย็นต่ำกว่า `32°C` แล้วกด `1234#` ก้านเบรกเกอร์จึงจะสับกลับเป็น `ON`!",
    "gogglesEn": "Use `4.7kΩ` pull-up (#02) on `DS18B20 Data → GP22`, and power your breaker servo from `Box #16 (4×AA + 1N4002)`!",
    "gogglesTh": "ต่อตัวต้านทาน `4.7kΩ` ดึงไฟขึ้นที่ขา `GP22` ของหัววัดอุณหภูมิ และจ่ายไฟเลี้ยงเซอร์โวผ่านรางถ่าน `Box #16 + ไดโอด 1N4002` นะคะ!",
    "sim": {
      "labelEn": "Heat Industrial Reactor Probe Temperature (24°C – 45°C):",
      "labelTh": "ลองเลื่อนอุณหภูมิหัววัดเครื่องจักร (แตะ 34°C = เบรกเกอร์ดีดตัดล็อกค้างทันที!):",
      "min": 24,
      "max": 45,
      "init": 38,
      "unit": "°C",
      "cut": 34,
      "op": ">=",
      "btnA": "🔥 Thermal Runaway! (38°C → TRIP!)",
      "valA": 38,
      "btnB": "❄️ Cooled Safe (<32°C → Ready PIN)",
      "valB": 28,
      "alertTxt": "THERMAL TRIP (>= 34°C)! Servo Lever OFF + Lockout Engaged!",
      "safeTxt": "Safe Operating Temp (< 34°C) • Cool Enough For Supervisor PIN Reset"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/SRV",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "DS18B20#8 + PAD#19",
        "pin": "GP22 & 10-13/18-21",
        "picoPin": "GP10..22",
        "color": "#f59e0b"
      },
      {
        "name": "SRV+RING+OLED+BUZ",
        "pin": "GP16,28,0/1,15",
        "picoPin": "GP0/1/15/16/28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● PLANT POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Ring 5V &amp; Breaker Servo Red"
      },
      {
        "cls": "wire-amber",
        "txt": "● PROBE (#08 + 4.7kΩ) &amp; KEYPAD (#19): DS18B20 Data → <span class=\"pin-hl\">GP22</span> (+4.7kΩ to 3V3) | Keypad → <span class=\"pin-hl\">GP10..13 / GP18..21</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● BREAKER, HALO (#17), OLED (#11) &amp; ALARM (#05): Servo → <span class=\"pin-hl\">GP16</span> | Ring → <span class=\"pin-hl\">GP28</span> | OLED → <span class=\"pin-hl\">GP0/1</span> | Buzzer → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Over-Temp Trip Limit",
        "qEn": "Snap the breaker OFF (`trip = True`) the instant probe temperature `tc` reaches `34.0` °C (`if not trip and tc >= ...:`):",
        "qTh": "สั่งดีดเบรกเกอร์ตัดวงจรทันทีที่อุณหภูมิ `tc` พุ่งแตะ `34.0` องศาเซลเซียส (`tc >= ...`):",
        "opts": [
          {
            "v": "34.0",
            "lbl": "34.0",
            "ok": true,
            "en": "Safe finger-warmth demo threshold! Pinching the stainless tip trips the breaker reliably in seconds!",
            "th": "เหมาะกับการทดลองมากค่ะ! แค่กำปลายหัววัดด้วยนิ้วมืออุ่น ๆ ก็ทดสอบระบบดีดตัดไฟได้จริงโดยไม่ต้องใช้น้ำร้อนจัด"
          },
          {
            "v": "500.0",
            "lbl": "500.0",
            "ok": false,
            "en": "DS18B20 maxes out at 125°C—500°C would melt the machine before tripping!",
            "th": "500°C เครื่องจักรละลายก่อนเบรกเกอร์ตัดแน่นอนค่ะ!"
          },
          {
            "v": "0.0",
            "lbl": "0.0",
            "ok": false,
            "en": "Room temp (~27°C) is always >= 0.0, so it could never run!",
            "th": "0.0°C จะตัดทันทีตั้งแต่อุณหภูมิห้องปกติค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Safe Cooldown Hysteresis",
        "qEn": "Only allow PIN `\"1234\"` to re-close the breaker AFTER `tc` has cooled below `32.0` °C (`if pin == \"1234\" and tc < ...:`):",
        "qTh": "อนุญาตให้รหัส `\"1234\"` สับเบรกเกอร์เปิดใหม่ได้เฉพาะเมื่ออุณหภูมิเย็นลงต่ำกว่า `32.0` °C (`and tc < ...`):",
        "opts": [
          {
            "v": "32.0",
            "lbl": "32.0",
            "ok": true,
            "en": "2.0°C cooldown margin! Prevents re-closing into a still-overheated reactor!",
            "th": "ปลอดภัยสองชั้นค่ะ! ต้องรอให้เครื่องเย็นลงต่ำกว่า 32.0°C ก่อน รหัสหัวหน้างานจึงจะสับไฟขึ้นได้"
          },
          {
            "v": "-50.0",
            "lbl": "-50.0",
            "ok": false,
            "en": "Your room never reaches -50°C, permanently locking out the plant!",
            "th": "-50°C ในห้องปกติไม่มีทางเย็นถึง จะปลดล็อกไม่ได้เลยค่ะ"
          },
          {
            "v": "99.0",
            "lbl": "99.0",
            "ok": false,
            "en": "99.0 lets someone force power back ON while still dangerously hot!",
            "th": "99.0 จะเผลอสับไฟเปิดทั้งที่เครื่องยังร้อนจัดอยู่ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Servo Stop After Throw",
        "qEn": "Inside `lever(us)`, stop the 360° breaker arm cleanly after `260 ms` travel with `srv.duty_ns(...)`:",
        "qTh": "หลังสับก้านเซอร์โวไปยังตำแหน่ง ON หรือ OFF ครบ 260 ms แล้ว ต้องส่งพัลส์ใดเพื่อหยุดมอเตอร์?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Crisp mechanical snap & hold at 1,500,000 ns!",
            "th": "ถูกต้องค่ะ! 1500000 ns หยุดก้านเบรกเกอร์นิ่งตรงตำแหน่ง"
          },
          {
            "v": "2000000",
            "lbl": "2000000",
            "ok": false,
            "en": "2000000 ns spins continuously!",
            "th": "2000000 ns ก้านจะหมุนวนไม่หยุดค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Use standard 1,500,000 ns neutral pulse!",
            "th": "ใช้พัลส์หยุดมาตรฐาน 1500000 ns ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM breaker/alarm, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โวและลำโพง PWM และจอ I2C"
      },
      {
        "c": "import onewire, ds18x20, ssd1306, neopixel, time",
        "en": "Imports 1-Wire probe, OLED, 12-LED Halo, and clock.",
        "th": "นำเข้าหัววัดความร้อน จอภาพ วงแหวนไฟ และเวลา"
      },
      {
        "c": "ds = ds18x20.DS18X20(onewire.OneWire(Pin(22))); roms = ds.scan()",
        "en": "DS18B20 temperature probe on GP22.",
        "th": "หัววัดความร้อนที่ขา GP22"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "Supervisor keypad rows GP10–GP13.",
        "th": "ขาแถวคีย์แพด GP10–GP13"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "Supervisor keypad cols GP18–GP21.",
        "th": "ขาคอลัมน์คีย์แพด GP18–GP21"
      },
      {
        "c": "KEYS = [\"123A\",\"456B\",\"789C\",\"*0#D\"]",
        "en": "16-key supervisor pad.",
        "th": "ผังปุ่มคีย์แพด"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50); srv.duty_ns(1500000); buz = PWM(Pin(15))",
        "en": "Breaker lever servo GP16 and alarm GP15.",
        "th": "เซอร์โวก้านเบรกเกอร์ที่ GP16 และสัญญาณเตือนที่ GP15"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Plant status Halo on GP28.",
        "th": "วงแหวนไฟสถานะเครื่องจักรที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Safety HMI display.",
        "th": "หน้าจอควบคุมความปลอดภัยโรงงาน"
      },
      {
        "c": "def lever(us): srv.duty_ns(us*1000); time.sleep_ms(260); srv.duty_ns({{3}})",
        "en": "Snaps breaker lever ON/OFF and locks neutral!",
        "th": "สับก้านเบรกเกอร์ขึ้น/ลงแล้วล็อกหยุดนิ่ง!",
        "cp": "cp3"
      },
      {
        "c": "def scan():",
        "en": "Scans keypad.",
        "th": "สแกนปุ่มกด"
      },
      {
        "c": "    for r in range(4):",
        "en": "Loops rows.",
        "th": "ตรวจแถว"
      },
      {
        "c": "        rows[r].low()",
        "en": "Row LOW.",
        "th": "ส่ง LOW"
      },
      {
        "c": "        for c in range(4):",
        "en": "Loops cols.",
        "th": "ตรวจคอลัมน์"
      },
      {
        "c": "            if cols[c].value() == 0: rows[r].high(); return KEYS[r][c]",
        "en": "Returns key.",
        "th": "คืนค่าปุ่ม"
      },
      {
        "c": "        rows[r].high()",
        "en": "Row HIGH.",
        "th": "คืนค่า HIGH"
      },
      {
        "c": "    return None",
        "en": "Idle.",
        "th": "ว่าง"
      },
      {
        "c": "trip = False; tc = 27.0; pin = \"\"; t_conv = 0; ds.convert_temp()",
        "en": "Starts non-blocking 1-Wire conversion so keypad stays snappy!",
        "th": "เริ่มแปลงค่าอุณหภูมิแบบไม่บล็อกเพื่อให้กดคีย์แพดได้ลื่นตลอดเวลา!"
      },
      {
        "c": "while True:",
        "en": "Non-blocking industrial safety PLC loop!",
        "th": "ลูปสมองกล PLC นิรภัยโรงงาน!"
      },
      {
        "c": "    if time.ticks_diff(time.ticks_ms(), t_conv) >= 760:",
        "en": "Reads fresh temperature every 760 ms without freezing keys!",
        "th": "อ่านอุณหภูมิใหม่ทุก 0.76 วินาทีโดยไม่ทำให้ปุ่มค้าง!"
      },
      {
        "c": "        if roms: tc = ds.read_temp(roms[0]); ds.convert_temp()",
        "en": "Fetches °C and queues next conversion.",
        "th": "ดึงค่าองศาและสั่งวัดรอบต่อไปทันที"
      },
      {
        "c": "        t_conv = time.ticks_ms()",
        "en": "Updates sample clock.",
        "th": "จำเวลาอ่านล่าสุด"
      },
      {
        "c": "    if not trip and tc >= {{1}}:",
        "en": "OVER-TEMP FAULT (>= 34.0°C)! Snap breaker OFF & latch!",
        "th": "ความร้อนเกินพิกัด (>= 34.0°C)! ดีดเบรกเกอร์ตัดไฟและล็อกค้างทันที!",
        "cp": "cp1"
      },
      {
        "c": "        trip = True; lever(1150); buz.freq(1400); buz.duty_u16(24000); time.sleep_ms(400); buz.duty_u16(0)",
        "en": "Throws lever OFF + loud trip siren!",
        "th": "สับก้านลงตำแหน่ง OFF พร้อมเสียงไซเรนเตือนภัย"
      },
      {
        "c": "    k = scan()",
        "en": "Polls supervisor keypad.",
        "th": "อ่านรหัสจากวิศวกรผู้ดูแล"
      },
      {
        "c": "    if trip and k:",
        "en": "Collects supervisor reset PIN while tripped.",
        "th": "รับรหัสปลดล็อกขณะเบรกเกอร์ตัดอยู่"
      },
      {
        "c": "        if k == \"*\": pin = \"\"",
        "en": "Clears digits.",
        "th": "กด * ล้างรหัส"
      },
      {
        "c": "        elif k == \"#\":",
        "en": "Supervisor reset requested!",
        "th": "กด # ขออนุมัติสับไฟกลับ!"
      },
      {
        "c": "            if pin == \"1234\" and tc < {{2}}: trip = False; lever(1850)",
        "en": "BOTH PIN OK AND cooled < 32.0°C → Re-energize ON!",
        "th": "รหัสถูกต้อง และ เครื่องเย็นต่ำกว่า 32.0°C แล้ว → สับเบรกเกอร์ ON!",
        "cp": "cp2"
      },
      {
        "c": "            else: buz.freq(220); buz.duty_u16(24000); time.sleep_ms(300); buz.duty_u16(0)",
        "en": "Rejects reset if still too hot or wrong PIN!",
        "th": "ปฏิเสธการต่อไฟหากเครื่องยังร้อนค้างหรือรหัสผิด!"
      },
      {
        "c": "            pin = \"\"",
        "en": "Clears PIN buffer.",
        "th": "ล้างบัฟเฟอร์รหัส"
      },
      {
        "c": "        else: pin = (pin + k)[-4:]",
        "en": "Appends digit.",
        "th": "ต่อตัวเลขรหัส"
      },
      {
        "c": "        time.sleep_ms(180)",
        "en": "Debounce.",
        "th": "กันปุ่มเบิ้ล"
      },
      {
        "c": "    np.fill((95,0,10) if trip else (0,75,25)); np.write(); oled.fill(0)",
        "en": "Crimson Halo when tripped; Emerald when running!",
        "th": "ไฟแดงเมื่อตัดวงจร / ไฟเขียวเมื่อเดินเครื่องปกติ"
      },
      {
        "c": "    oled.text((\"TRIP! \" if trip else \"RUN OK \") + \"{:.1f}C\".format(tc), 2, 2)",
        "en": "Row 1: Breaker state & live °C.",
        "th": "บรรทัดบนโชว์สถานะ TRIP/RUN และอุณหภูมิสด"
      },
      {
        "c": "    oled.text((\"PIN:\" + \"*\"*len(pin) if tc<32 else \"COOL <32C!\") if trip else \"SYSTEM SAFE\", 2, 18); oled.show(); time.sleep_ms(30)",
        "en": "Row 2: Guides engineer to cool <32°C then enter PIN!",
        "th": "บรรทัดล่างแจ้งเตือนให้รอเครื่องเย็นก่อนกดรหัสรีเซ็ต!"
      }
    ],
    "states": {
      "aTop": "NORMAL RUN (28.5°C)",
      "aScreen": "RUN OK 28.5C | SYSTEM SAFE",
      "aEn": "Lever ON • Emerald Halo",
      "aTh": "เดินเครื่องปกติ • ก้าน ON ไฟเขียว",
      "bTop": "OVERHEAT TRIP (35.2°C!)",
      "bScreen": "TRIP! 35.2C | COOL <32C!",
      "bEn": "Lever Snaps OFF • PIN Locked!",
      "bTh": "ดีดตัดไฟทันที • ต้องเย็น+ใส่รหัสจึงต่อใหม่ได้!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Look at lines 20–22: instead of blocking for `750 ms` inside `sleep_ms(750)`, we check `ticks_diff >= 760` asynchronously so the 4×4 keypad responds in `< 30 ms` on every press!",
        "th": "เทคนิคเขียนเฟิร์มแวร์ขั้นสูงในบรรทัด 20–22: เราอ่านหัววัดความร้อนแบบไม่บล็อกเวลา (`ticks_diff >= 760`) ทำให้กดปุ่มคีย์แพดติดไวทุกเสี้ยววินาทีไม่มีหน่วงเลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Attach a bright red cardboard flag `\"OFF / ON\"` onto your SG90 horn for dramatic visual switching!",
        "th": "ติดป้ายกระดาษชี้บอกตำแหน่ง `\"ON / TRIP OFF\"` บนแขนเซอร์โว จะเห็นจังหวะดีดสับคัตเอาต์สมจริงสุด ๆ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Emergency Mushroom E-Stop (<span class=\"hl-en\">Box #18 Arcade Button</span>) — Slamming the red Arcade Button manually trips `trip = True` anytime!",
        "th": "พ่วงปุ่มอาเขตเป็นปุ่มฉุกเฉิน Emergency Stop ตบตัดเครื่องจักรได้ทันทีเหมือนในโรงงานจริง!"
      },
      {
        "color": "green",
        "en": "2. Pre-Trip Amber Warning (`32.5..33.9°C`) — Pulse Halo Amber before hitting the critical `34.0°C` shutdown!",
        "th": "เพิ่มโซนไฟเหลืองเตือนล่วงหน้าก่อนถึงจุดตัดไฟฉุกเฉิน!"
      },
      {
        "color": "amber",
        "en": "3. Fault Counter Log — Record how many thermal trips occurred + peak fault temperature (`max_tc`)!",
        "th": "บันทึกประวัติจำนวนครั้งที่เกิดเหตุความร้อนเกินและอุณหภูมิสูงสุดที่ตรวจพบ!"
      }
    ]
  },
  {
    "id": "C-34",
    "level": "Complex",
    "coverPill": "2-Axis Solar Heliostat",
    "titleEn": "Dual-Servo 2-Axis Pan-Tilt Solar Heliostat!",
    "titleTh": "แผงโซลาร์เซลล์จำลองหมุนตามดวงอาทิตย์ 2 แกน (ก้ม-เงย และ หันซ้าย-ขวา)!",
    "theme": "solar-dual-axis-sim",
    "oledPreview": "PAN:+1 L:91% [LOCKED!]",
    "callout": "SUN LOCKED!",
    "introEn": "Real solar farms boost clean electricity output by `+35%` using <span class=\"hl-en\">2-Axis Heliostat Sun Trackers</span>! Stack your <span class=\"hl-en\">2× SG90 Servos</span> into a <span class=\"hl-en\">Pan (Azimuth) + Tilt (Elevation) Gimbal</span> carrying a cardboard solar panel &amp; <span class=\"hl-en\">LDR Sun Sensor (#06)</span>—it hill-climbs automatically toward your moving flashlight sun, OR click <span class=\"hl-en\">Joystick (#14)</span> to steer both axes manually while watching live solar harvest % on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "โรงไฟฟ้าพลังงานแสงอาทิตย์เพิ่มการผลิตไฟสะอาดได้ถึง `+35%` ด้วย <span class=\"hl-th\">ระบบหมุนแผงตามดวงอาทิตย์ 2 แกน (2-Axis Solar Tracker)</span>! นำ <span class=\"hl-th\">เซอร์โว 2 ตัว</span> มาประกอบซ้อนตั้งฉากกันเป็นฐานหมุน <span class=\"hl-th\">หันซ้าย-ขวา (Pan) และ ก้ม-เงย (Tilt)</span> ยึดแผงโซลาร์จำลองพร้อม <span class=\"hl-th\">ตาค้นหาดวงอาทิตย์ LDR (#06)</span> ให้หันตามไฟฉายอัตโนมัติ หรือกดคลิก <span class=\"hl-th\">จอยสติ๊ก (#14)</span> สลับมาบังคับหันแผงเองทั้ง 2 แกนพร้อมดูเปอร์เซ็นต์รับแสงสดบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"How can a single LDR find the brightest direction in space? Perturb-and-Observe (`Hill-Climbing MPPT`): nudge slightly in direction `dir`; if sunlight DROPS (`lux < prev_lux`), flip `dir = -dir` to climb back toward the peak!\"",
    "buddyTh": "\"เซนเซอร์แสงตัวเดียวรู้ได้อย่างไรว่าดวงอาทิตย์ขยับไปทางไหน? ใช้อัลกอริทึมไต่ยอดเขา (Perturb-and-Observe Hill-Climbing): ลองขยับหันแผงไปนิดนึง ถ้าค่าแสงเพิ่มขึ้นแปลว่ามาถูกทาง แต่ถ้าแสงลดลง (`lux < prev`) ให้กลับทิศ `dir = -dir` ทันที แผงจะวิ่งเข้าหาจุดที่แสงจ้าที่สุดเสมอ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Perturb &amp; Observe Hill-Climbing</span> — Same optimization logic used inside real Solar MPPT inverters!",
        "th": "<span class=\"hl-th\">อัลกอริทึมไต่หาจุดพลังงานสูงสุด (Hill-Climbing)</span> หลักการเดียวกับอินเวอร์เตอร์โซลาร์เซลล์ MPPT ของจริง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">2-DOF Pan-Tilt Gimbal Kinematics</span> — Base servo sweeps Azimuth (`GP16`) while upper servo pitches Elevation (`GP17`).",
        "th": "<span class=\"hl-th\">กลไกกิมบอล 2 องศาอิสระ (2-DOF)</span> ฐานล่างหมุนกวาดแนวราบ ตัวบนก้ม-เงยรับมุมสูงดวงอาทิตย์"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Auto ↔ Manual Joystick Mode</span> — Click `SW` (`GP22`) to compare manual aiming against automatic sun-seeking!",
        "th": "<span class=\"hl-th\">สลับโหมดอัตโนมัติและบังคับมือได้ทันที</span> ทดลองแข่งหันแผงรับแสงกับสมองกลดูว่าใครได้ % แสงสูงกว่ากัน!"
      }
    ],
    "parts": [
      "b01",
      "servo2",
      "b06",
      "b02",
      "b14",
      "b11",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "LDR #06 + Stick #14",
      "inSub": "วัดแสงแดด / โยก 2 แกน",
      "mcuLabel": "Hill-Climb Optimizer",
      "mcuSub": "แสงลด→กลับทิศ / >85% ล็อก",
      "outLabel": "Pan+Tilt Servos+OLED",
      "outSub": "หันแผงรับแสงสูงสุด!",
      "formula": "If lux >= 85%: Lock Peak!  •  Else if lux < prev: dir = -dir"
    },
    "conceptEn": "Double-sided-tape Servo #2 sideways on top of Servo #1's horn to form an L-bracket 2-axis gimbal, and tape your blue grid-drawn cardboard solar panel + LDR on Servo #2!",
    "conceptTh": "ติดเทปสองหน้ายึดตัวถังเซอร์โวตัวที่ 2 ตะแคงบนแขนหมุนของเซอร์โวตัวที่ 1 ตั้งฉากกันเป็นข้อต่อ 2 แกน แล้วติดแผ่นกระดาษวาดตารางแผงโซลาร์เซลล์สีน้ำเงินพร้อมหัว LDR ไว้ด้านบน เท่เหมือนจานดาวเทียม NASA เลย!",
    "gogglesEn": "Leave gentle wire loops on Servo #2 and LDR so turning doesn't tug tight, and power both servos from `Box #16 (4×AA + 1N4002)`!",
    "gogglesTh": "เผื่อความโค้งสายไฟของเซอร์โวตัวบนและสาย LDR ให้หมุนได้คล่องไม่ตึงรั้ง และใช้ไฟจากรางถ่าน `Box #16 + ไดโอด 1N4002` เลี้ยงเซอร์โวทั้ง 2 ตัวนะคะ!",
    "sim": {
      "labelEn": "Aim Artificial Sun Flashlight Onto Solar Panel (0 – 100% Harvest):",
      "labelTh": "ลองส่องไฟฉายดวงอาทิตย์เข้าหน้าแผงโซลาร์เซลล์ (เกิน 85% = ล็อกมุมรับพลังงานสูงสุด!):",
      "min": 0,
      "max": 100,
      "init": 91,
      "unit": "%",
      "cut": 85,
      "op": ">=",
      "btnA": "☀️ Direct Sun Lock! (92% Harvest)",
      "valA": 92,
      "btnB": "🌤️ Off-Angle Sun (54% → Hill-Climb!)",
      "valB": 54,
      "alertTxt": "PEAK SOLAR HARVEST (>= 85%)! Gimbal Locked Dead-On Sun!",
      "safeTxt": "Sub-Optimal Angle (< 85%) • Hill-Climbing Gimbal Seeking Brighter Peak!"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/SRVs",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "PAN & TILT (2x)",
        "pin": "PAN:16 TILT:17",
        "picoPin": "GP16/17",
        "color": "#0284c7"
      },
      {
        "name": "LDR#6+JOY#14+OLED",
        "pin": "28, 26/27/22, 0/1",
        "picoPin": "GP0/1/22/26..28",
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● GIMBAL POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; Pan/Tilt Servos Red"
      },
      {
        "cls": "wire-amber",
        "txt": "● PANEL LDR (#06 + 10kΩ) &amp; STICK (#14): LDR Divider → <span class=\"pin-hl\">GP28 (ADC2)</span> | Stick X/Y/SW → <span class=\"pin-hl\">GP26 / GP27 / GP22</span> (`3V3`)"
      },
      {
        "cls": "wire-line",
        "txt": "● 2-AXIS SERVOS &amp; OLED (#11): Pan → <span class=\"pin-hl\">GP16</span> | Tilt → <span class=\"pin-hl\">GP17</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Peak Sun Lock Cutoff",
        "qEn": "When solar harvest `pct >= ...` (`85%`), park both gimbal motors still (`pan=0, tlt=0`) because we are aimed straight at the sun!",
        "qTh": "เมื่อแผงรับแสงอาทิตย์ได้เข้มถึง `85%` ขึ้นไป (`pct >= ...`) ให้ล็อกหยุดกิมบอลทั้ง 2 แกนเพื่อเก็บเกี่ยวพลังงานเต็มที่:",
        "opts": [
          {
            "v": "85",
            "lbl": "85",
            "ok": true,
            "en": "Zero wasted motor power! Once aimed into the sun core (>= 85%), the panel locks rock-steady!",
            "th": "ประหยัดพลังงานมอเตอร์เหมือนโซลาร์ฟาร์มจริงค่ะ! พอหันตรงดวงอาทิตย์ (>= 85%) ก็ล็อกแผงรับแสงนิ่งสนิท"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": ">= 0 parks forever even in complete shadow!",
            "th": ">= 0 แผงจะไม่ยอมขยับหาแสงเลยแม้จะมืดอยู่ค่ะ"
          },
          {
            "v": "150",
            "lbl": "150",
            "ok": false,
            "en": "Percentage never exceeds 100%, so 150 would hunt endlessly without locking!",
            "th": "เปอร์เซ็นต์เต็มแค่ 100% ถ้าตั้ง 150 มอเตอร์จะขยับไม่ยอมหยุดพักค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Hill-Climb Direction Flip",
        "qEn": "If our last nudge made sunlight WORSE (`pct < prev - 1`), reverse search direction using `d_pan = ...d_pan`:",
        "qTh": "หากขยับแผงไปนิดนึงแล้วค่าแสงกลับลดลง (`pct < prev - 1`) แปลว่าหันผิดฝั่ง ต้องกลับทิศทางด้วยเครื่องหมายใด (`d_pan = ...d_pan`)?",
        "opts": [
          {
            "v": "-",
            "lbl": "-d_pan",
            "ok": true,
            "en": "Gradient ascent! Flipping +1 → -1 immediately climbs back up the brightness slope toward your flashlight!",
            "th": "หัวใจของ Hill-Climbing เลยค่ะ! กลับเครื่องหมาย -d_pan เพื่อหันย้อนกลับขึ้นไปหายอดความสว่าง"
          },
          {
            "v": "+",
            "lbl": "+d_pan",
            "ok": false,
            "en": "+d_pan keeps turning deeper into darkness away from the sun!",
            "th": "+d_pan ทิศจะไม่เปลี่ยน แผงจะยิ่งหันหนีดวงอาทิตย์เข้าเงามืดค่ะ"
          },
          {
            "v": "0 *",
            "lbl": "0 * d_pan",
            "ok": false,
            "en": "0 * permanently kills pan tracking!",
            "th": "คูณ 0 ตัวแปรทิศจะกลายเป็น 0 และหยุดหมุนถาวรค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Gimbal Pulse Brake",
        "qEn": "Inside `nudge(s, off, ms)`, stop 360° servo `s` cleanly after each short `65 ms` micro-step with `s.duty_ns(...)`:",
        "qTh": "หลังขยับเซอร์โวก้าวสั้น ๆ `65 ms` แล้ว ต้องส่งพัลส์หยุดนิ่งกี่นาโนวินาทีเพื่อไม่ให้สายไฟพันกัน?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Gentle 65-ms micro-steps + 1,500,000 ns brake keep gimbal wires safe and precise!",
            "th": "ปลอดภัยต่อสายไฟ 100% ค่ะ! ขยับทีละก้าวสั้น ๆ แล้วเบรกที่ 1500000 ns แม่นยำไม่บิดสายพันกัน"
          },
          {
            "v": "2000000",
            "lbl": "2000000",
            "ok": false,
            "en": "2000000 ns spins full speed and twists your LDR wires!",
            "th": "2000000 ns จะหมุนครบรอบต่อเนื่องจนดึงสาย LDR หลุดค่ะ!"
          },
          {
            "v": "1000000",
            "lbl": "1000000",
            "ok": false,
            "en": "1000000 ns spins full speed reverse!",
            "th": "1000000 ns จะหมุนย้อนไม่หยุดค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C",
        "en": "Imports Pin, 3 ADCs (Stick X/Y + LDR), 2 PWMs, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ADC ทั้ง 3 ช่อง (จอย X/Y + แสง), PWM คู่ และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED telemetry driver and clock.",
        "th": "นำเข้าจอภาพและเวลา"
      },
      {
        "c": "jx = ADC(26); jy = ADC(27); ldr = ADC(28); sw = Pin(22, Pin.IN, Pin.PULL_UP)",
        "en": "Stick X=GP26, Y=GP27, Click=GP22, Panel LDR=GP28!",
        "th": "ใช้ช่อง ADC ครบทั้ง 3 ช่องของบอร์ด Pico (GP26, GP27, GP28)!"
      },
      {
        "c": "pan = PWM(Pin(16)); tlt = PWM(Pin(17)); pan.freq(50); tlt.freq(50)",
        "en": "Azimuth Pan servo GP16 & Elevation Tilt servo GP17.",
        "th": "เซอร์โวฐานหมุนซ้าย-ขวา GP16 และตัวบนก้ม-เงย GP17"
      },
      {
        "c": "pan.duty_ns(1500000); tlt.duty_ns(1500000)",
        "en": "Parks both axes neutral on startup.",
        "th": "หยุดกิมบอลทั้ง 2 แกนนิ่งตอนเริ่ม"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Solar harvest monitor OLED.",
        "th": "หน้าจอแสดงพลังงานแสงที่เก็บเกี่ยวได้"
      },
      {
        "c": "def nudge(s, off, ms=65): s.duty_ns((1500+off)*1000); time.sleep_ms(ms); s.duty_ns({{3}})",
        "en": "Moves gimbal axis one crisp micro-step then brakes!",
        "th": "ขยับแกนกิมบอลทีละก้าวสั้น 65 ms แล้วเบรกหยุดทันที!",
        "cp": "cp3"
      },
      {
        "c": "auto = True; d_pan = 1; prev = 0",
        "en": "Starts in Automatic MPPT Hill-Climb Sun-Seeking mode!",
        "th": "เริ่มต้นในโหมดค้นหาดวงอาทิตย์อัตโนมัติ!"
      },
      {
        "c": "while True:",
        "en": "2-Axis Heliostat control loop!",
        "th": "ลูปควบคุมแผงโซลาร์เซลล์ 2 แกน!"
      },
      {
        "c": "    if sw.value() == 0: auto = not auto; time.sleep_ms(250)",
        "en": "Click thumbstick to toggle AUTO TRACK ↔ MANUAL AIM!",
        "th": "กดคลิกก้านจอยสลับโหมดอัตโนมัติ ↔ บังคับมือ!"
      },
      {
        "c": "    pct = (ldr.read_u16() * 100) // 65535",
        "en": "Measures live solar panel irradiance (0..100%).",
        "th": "วัดเปอร์เซ็นต์ความเข้มแสงที่ตกตั้งฉากบนหน้าแผง"
      },
      {
        "c": "    if auto:",
        "en": "AUTOMATIC HILL-CLIMB SUN TRACKER:",
        "th": "โหมดไต่หาจุดแสงสูงสุดอัตโนมัติ:"
      },
      {
        "c": "        if pct < {{1}}:",
        "en": "Below 85% peak → nudge pan toward brighter sky!",
        "th": "ความสว่างยังไม่ถึง 85% → ขยับหันหน้าแผงค้นหาไฟฉาย!",
        "cp": "cp1"
      },
      {
        "c": "            if pct < prev - 1: d_pan = {{2}}d_pan",
        "en": "Brightness dropped → flip direction back up the hill!",
        "th": "ถ้าหันแล้วแสงมืดลง → กลับทิศหันย้อนขึ้นหายอดแสงทันที!",
        "cp": "cp2"
      },
      {
        "c": "            prev = pct; nudge(pan, d_pan * 150, 65)",
        "en": "Takes one gentle azimuth step toward the light.",
        "th": "ก้าวหมุนฐานหาทิศดวงอาทิตย์อย่างนุ่มนวล"
      },
      {
        "c": "    else:",
        "en": "MANUAL 2-AXIS JOYSTICK GIMBAL:",
        "th": "โหมดบังคับด้วยจอยสติ๊ก 2 แกนอิสระ:"
      },
      {
        "c": "        px = ((jx.read_u16() - 32768) * 200) // 32768",
        "en": "Joystick X aims Pan left/right.",
        "th": "โยกซ้าย-ขวาหันแกนฐาน Pan"
      },
      {
        "c": "        py = ((jy.read_u16() - 32768) * 180) // 32768",
        "en": "Joystick Y aims Tilt up/down.",
        "th": "โยกขึ้น-ลงปรับมุมเงย Tilt"
      },
      {
        "c": "        pan.duty_ns((1500 + (0 if abs(px)<35 else px))*1000)",
        "en": "Smooth deadband pan.",
        "th": "ขับแกนฐานพร้อมโซนนิ่งตรงกลาง"
      },
      {
        "c": "        tlt.duty_ns((1500 + (0 if abs(py)<35 else py))*1000)",
        "en": "Smooth deadband tilt.",
        "th": "ขับแกนก้ม-เงยพร้อมโซนนิ่งตรงกลาง"
      },
      {
        "c": "    oled.fill(0); oled.text((\"AUTO \" if auto else \"MAN  \") + (\"LOCK!\" if pct>=85 else \"SEEK\"), 2, 2)",
        "en": "Shows mode & sun-lock status.",
        "th": "แสดงโหมดและสถานะล็อกดวงอาทิตย์"
      },
      {
        "c": "    oled.text(\"SOLAR PWR: \" + str(pct) + \"%\", 2, 18); oled.show(); time.sleep_ms(120)",
        "en": "Displays live % solar power harvest!",
        "th": "แสดงเปอร์เซ็นต์พลังงานแสงอาทิตย์สดบนหน้าจอ!"
      }
    ],
    "states": {
      "aTop": "TORCH MOVED SIDEWAYS",
      "aScreen": "AUTO SEEK | SOLAR PWR: 58%",
      "aEn": "Hill-Climbs Toward Torch!",
      "aTh": "ย้ายไฟฉายหนี • แผงหันตามหาแสงเอง!",
      "bTop": "PERPENDICULAR BEAM!",
      "bScreen": "AUTO LOCK! | SOLAR PWR: 93%",
      "bEn": "90° Incidence • Motors Parked!",
      "bTh": "แสงตกตั้งฉาก 90° • ล็อกรับพลังเต็ม 93%!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice we used ALL THREE external analog pins on Pico at once (`GP26 = ADC0`, `GP27 = ADC1`, `GP28 = ADC2`)—every analog channel doing real aerospace work!",
        "th": "โปรเจกต์นี้ดึงพลังขาแอนะล็อกภายนอกของ RP2040 มาใช้ครบทั้ง 3 ช่องพร้อมกัน (`GP26, GP27, GP28`) คุ้มค่าทุกขาเหมือนระบบดาวเทียมจริงเลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. In `MANUAL` mode, steer carefully so your upper Tilt panel doesn't wrap its jumper wires more than `±90°`!",
        "th": "เวลาสลับเป็นโหมด `MAN` โยกก้ม-เงยพอประมาณไม่ให้หมุนพันสายไฟครบรอบนะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Alternating 2D Hill-Climb — Alternate 3 steps on `pan` then 2 steps on `tlt` so AUTO mode climbs both Azimuth AND Elevation!",
        "th": "สลับไต่ยอดเขาทั้งแกนหันซ้าย-ขวาและแกนก้ม-เงยในโหมดอัตโนมัติ!"
      },
      {
        "color": "green",
        "en": "2. Watt-Hour Energy Integrator — Accumulate `wh += pct * 0.01` over 60 seconds: compare Fixed Flat Panel total vs Tracking Panel total!",
        "th": "ทดลองวิทย์จับเวลา 1 นาที เปรียบเทียบผลรวมพลังงานสะสมระหว่างแผงวางนอนนิ่ง ๆ กับแผงหมุนตามไฟฉาย!"
      },
      {
        "color": "amber",
        "en": "3. Night Stow Return — When `pct < 8%` (sunset!), return panel flat to rest for tomorrow's dawn!",
        "th": "เมื่อมืดค่ำแสงต่ำกว่า 8% ให้พักมอเตอร์เข้าโหมดจำศีลรอรุ่งเช้า!"
      }
    ]
  },
  {
    "id": "C-35",
    "level": "Complex",
    "coverPill": "RP2040 PIO Silicon Lab",
    "titleEn": "RP2040 Hardware PIO (@rp2.asm_pio) State-Machine Lab!",
    "titleTh": "ห้องแล็บเขียนภาษาแอสเซมบลีระดับฮาร์ดแวร์ PIO ขับไฟสีรุ้งด้วยชิปโดยตรง!",
    "theme": "pio-neopixel-prism",
    "oledPreview": "PIO SM0: 8.0MHz 60FPS",
    "callout": "SILICON ASM!",
    "introEn": "Peek beneath Python straight into RP2040's famous superpower: <span class=\"hl-en\">Programmable I/O (`@rp2.asm_pio`)</span>! Instead of importing `neopixel`, write your OWN <span class=\"hl-en\">7-instruction Silicon State-Machine Assembly Program</span> clocking at `8.000 MHz` (`125 ns` per cycle!) that streams 24-bit `GRB` colour words out a hardware FIFO onto your <span class=\"hl-en\">12-LED Halo Prism (#17)</span> while <span class=\"hl-en\">Knob (#04)</span> &amp; <span class=\"hl-en\">OLED (#11)</span> control prism hue at silky 60 FPS!",
    "introTh": "เจาะลึกความลับระดับซิลิคอนที่ทำให้ชิป RP2040 โด่งดังไปทั่วโลก: <span class=\"hl-th\">Programmable I/O (`@rp2.asm_pio`)</span>! แทนที่จะพึ่งไลบรารีสำเร็จรูป `neopixel` วันนี้เราจะเขียน <span class=\"hl-th\">ชุดคำสั่งแอสเซมบลีฮาร์ดแวร์ 7 บรรทัด</span> สั่งเครื่องจักรสถานะแยกอิสระในชิปที่ความถี่ `8.000 MHz` (แม่นระดับ `125 นาโนวินาที` ต่อจังหวะ!) ยิงคลื่นรหัสแสง 24 บิตขับ <span class=\"hl-th\">วงแหวนไฟปริซึม 12 ดวง (#17)</span> โดยตรง พร้อมหมุน <span class=\"hl-th\">ปุ่มหมุน (#04)</span> กวาดสเปกตรัมแสงลื่น 60 เฟรมต่อวินาทีโชว์บนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"WS2812B LEDs demand brutal nanosecond timing (`T1H = 875 ns`, `T0H = 375 ns`)—impossible in pure interpreted Python! RP2040's 8 dedicated PIO State Machines execute 1 assembly instruction per clock tick completely independent of the main ARM CPU!\"",
    "buddyTh": "\"หลอดไฟ WS2812B ต้องการสัญญาณพัลส์ที่แม่นระดับนาโนวินาที (`บิต 1 กว้าง 875 ns`, `บิต 0 กว้าง 375 ns`) ซึ่งภาษา Python ปกติทำเองไม่ทัน! แต่ในชิป RP2040 มีหน่วยประมวลผลฮาร์ดแวร์จิ๋ว PIO 8 ตัวที่รันคำสั่งแอสเซมบลีตรงจังหวะนาฬิกาเป๊ะโดยไม่กินแรง CPU หลักเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">8 MHz Nanosecond Bit-Waveform</span> — `10 cycles × 125 ns = 1,250 ns` (`800 kHz` exact WS2812B carrier!).",
        "th": "<span class=\"hl-th\">การสร้างรูปคลื่นระดับ 125 นาโนวินาที</span> ครบ 10 จังหวะนาฬิกาได้คลื่นพาหะ 800 kHz ตรงดาต้าชีต WS2812B เป๊ะ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">24-Bit GRB Bit-Packing</span> — Packs `(G << 16) | (R << 8) | B` into 32-bit DMA/FIFO words (`<< 8` left-aligned!).",
        "th": "<span class=\"hl-th\">การแพ็กข้อมูลสี 24 บิตระดับรีจิสเตอร์</span> เรียงลำดับแม่สี เขียว-แดง-น้ำเงิน ส่งเข้าท่อฮาร์ดแวร์ FIFO"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Zero-CPU Hardware Offload</span> — `sm.put(ar, 8)` streams all 12 pixels in 360 µs while Python draws OLED freely!",
        "th": "<span class=\"hl-th\">แยกงานฮาร์ดแวร์ไม่หน่วง CPU</span> ส่งอาร์เรย์สีเข้าท่อ PIO ครั้งเดียว ชิปยิงสัญญาณไฟให้อัตโนมัติ!"
      }
    ],
    "parts": [
      "b01",
      "b17",
      "b04",
      "b11"
    ],
    "concept": {
      "inLabel": "Prism Knob #04",
      "inSub": "หมุนมุมสเปกตรัมแสง",
      "mcuLabel": "@rp2.asm_pio 8MHz",
      "mcuSub": "แอสเซมบลีซิลิคอน 125ns!",
      "outLabel": "FIFO → Halo #17",
      "outSub": "ไฟสีรุ้งปริซึม 60 FPS!",
      "formula": "8 MHz = 125 ns/cyc  •  '1' = 7H+3L (875/375ns)  •  '0' = 2H+8L"
    },
    "conceptEn": "Count the `[delay]` cycles in our PIO assembly: for a `1`-bit, `.side(1)[1]` (2 cyc) + `.side(1)[4]` (5 cyc) = `7 cycles HIGH (875 ns)` and `.side(0)[2]` = `3 cycles LOW (375 ns)` = `10 cycles = 1.25 µs`!",
    "conceptTh": "ลองบวกจำนวนจังหวะนาฬิกาในโค้ดแอสเซมบลีดูสิ: บิต `1` ปล่อยไฟสูง `2 + 5 = 7 จังหวะ (875 ns)` และไฟต่ำ `3 จังหวะ (375 ns)` รวม `10 จังหวะ × 125 ns = 1.25 ไมโครวินาที` ตรงตามสเปกโรงงานหลอดไฟระดับนาโนวินาที!",
    "gogglesEn": "This project uses ZERO `import neopixel`—YOU are the author of the hardware driver itself!",
    "gogglesTh": "สังเกตว่าโปรเจกต์นี้ไม่มีบรรทัด `import neopixel` เลย เพราะเราเป็นคนเขียนไดรเวอร์ระดับฮาร์ดแวร์ควบคุมชิปเองตั้งแต่ศูนย์ น่าภูมิใจสุด ๆ!",
    "sim": {
      "labelEn": "Twist Prism Wavelength Hue Angle (0° – 360° Spectrum):",
      "labelTh": "ลองหมุนมุมหักเหปริซึมแสงขาวออกเป็นสเปกตรัมสีรุ้ง 0° – 360° ผ่านท่อฮาร์ดแวร์ PIO:",
      "min": 0,
      "max": 360,
      "init": 210,
      "unit": "deg",
      "cut": 180,
      "op": ">=",
      "btnA": "🌈 Violet-Cyan Band (240°)",
      "valA": 240,
      "btnB": "🔥 Red-Gold Band (45°)",
      "valB": 45,
      "alertTxt": "COOL SPECTRUM (180°..360°)! 8 MHz PIO Streaming Cyan-Blue-Violet!",
      "safeTxt": "WARM SPECTRUM (0°..179°)! 8 MHz PIO Streaming Red-Gold-Emerald!"
    },
    "hookupModules": [
      {
        "name": "PRISM KNOB #04",
        "pin": "MID → GP26",
        "picoPin": "GP26",
        "color": "#38bdf8"
      },
      {
        "name": "PIO0 HALO #17",
        "pin": "DI ← GP28 (SM0)",
        "picoPin": "GP28",
        "color": "#10b981"
      },
      {
        "name": "OLED #11",
        "pin": "I2C → GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#a855f7"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● PRISM KNOB (#04): Left → GND | Middle → <span class=\"pin-hl\">GP26</span> | Right → <span class=\"pin-hl\">3V3</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● PIO DRIVEN HALO (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI ← <span class=\"pin-hl\">GP28</span> (Driven directly by RP2040 PIO StateMachine 0!)"
      },
      {
        "cls": "wire-purple",
        "txt": "● SILICON LAB OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 24-Bit Autoshift Threshold",
        "qEn": "Each RGB LED consumes `3` colour bytes (`8 × 3 = 24` bits: Green, Red, Blue). Set `pull_thresh=...` so PIO auto-fetches the next pixel every 24 bits:",
        "qTh": "หลอดไฟ RGB 1 ดวงใช้ข้อมูลสี 3 ไบต์ (`8 × 3 = 24` บิต) ต้องตั้งค่า `pull_thresh=...` ให้ท่อฮาร์ดแวร์ดึงข้อมูลหลอดถัดไปอัตโนมัติทุกกี่บิต?",
        "opts": [
          {
            "v": "24",
            "lbl": "24",
            "ok": true,
            "en": "Exact silicon framing! 8 bits Green + 8 bits Red + 8 bits Blue = 24 bits per WS2812B pixel!",
            "th": "แม่นระดับบิตเลยค่ะ! เขียว 8 + แดง 8 + น้ำเงิน 8 = 24 บิตต่อหลอดพอดี"
          },
          {
            "v": "2",
            "lbl": "2",
            "ok": false,
            "en": "2 bits discards 22 bits of every colour word!",
            "th": "2 บิตจะทำให้รหัสสีแหว่งหายไป 22 บิตค่ะ"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "PIO shift registers are 32 bits wide max!",
            "th": "รีจิสเตอร์เลื่อนบิตของ PIO กว้างสูงสุด 32 บิตค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 8.000 MHz PIO Clock",
        "qEn": "With `10` clock cycles per `800 kHz` bit (`800,000 × 10`), run `StateMachine(0, ws2812, freq=..., sideset_base=Pin(28))` at `8,000,000` Hz:",
        "qTh": "1 บิตความถี่ `800 kHz` ใช้เวลา `10` จังหวะนาฬิกา (`800,000 × 10`) ต้องตั้งความถี่ `freq=...` ของเครื่องจักร PIO ที่กี่เฮิรตซ์?",
        "opts": [
          {
            "v": "8000000",
            "lbl": "8000000",
            "ok": true,
            "en": "8,000,000 Hz = 125 nanoseconds per cycle! Hits WS2812B datasheet timing right down the center!",
            "th": "เป๊ะที่สุดค่ะ! 8,000,000 Hz (8 MHz) ให้ความละเอียดคาบละ 125 นาโนวินาที ตรงสเปก WS2812B 100%"
          },
          {
            "v": "50",
            "lbl": "50",
            "ok": false,
            "en": "50 Hz is 160,000× too slow for WS2812B optical data!",
            "th": "50 Hz ช้าเกินไปแสนกว่าเท่า หลอดไฟอ่านสัญญาณไม่ได้ค่ะ"
          },
          {
            "v": "9600",
            "lbl": "9600",
            "ok": false,
            "en": "9600 Hz is UART serial speed, way below 8 MHz!",
            "th": "9600 Hz ช้าเกินไปสำหรับโปรโตคอล 800 kHz ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • GRB Hardware Bit-Pack",
        "qEn": "WS2812B shifts <span class=\"hl-en\">Green first</span> (`bits 23..16`), Red second (`15..8`), Blue last (`7..0`). Shift `g` left by `...` bits in `(g << ...) | (r << 8) | b`:",
        "qTh": "ชิป WS2812B รับสีเขียวก่อนในไบต์บนสุด (`บิต 23..16`) ตามด้วยแดง (`<< 8`) และน้ำเงิน ต้องเลื่อนบิตตัวแปรสีเขียว `g << ...` ไปทางซ้ายกี่บิต?",
        "opts": [
          {
            "v": "16",
            "lbl": "16",
            "ok": true,
            "en": "Low-level driver mastery! g << 16 places Green in bits 23..16, r << 8 in 15..8, and b in 7..0!",
            "th": "เขียนไดรเวอร์ระดับฮาร์ดแวร์ได้เฉียบขาดมากค่ะ! g << 16 วางแม่สีเขียวไว้ไบต์บนสุดตรงลำดับ GRB"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "g << 0 collides Green right on top of Blue in bits 7..0!",
            "th": "เลื่อน 0 สีเขียวจะไปทับปนกับสีน้ำเงินในไบต์ล่างสุดค่ะ"
          },
          {
            "v": "64",
            "lbl": "64",
            "ok": false,
            "en": "64 overflows a 32-bit unsigned array word!",
            "th": "64 เกินขนาดคำข้อมูล 32 บิตค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C",
        "en": "Imports Pin, ADC knob, and I2C OLED (NO neopixel library!).",
        "th": "ดึงคำสั่งขา Pin, ปุ่มหมุน ADC และจอ I2C (ไม่ต้องพึ่งไลบรารี neopixel!)"
      },
      {
        "c": "import rp2, array, ssd1306, time",
        "en": "Imports RP2040 silicon PIO assembler & typed 32-bit C-array!",
        "th": "นำเข้าตัวแปลภาษาแอสเซมบลีฮาร์ดแวร์ rp2 และอาร์เรย์ 32 บิตความเร็วสูง!"
      },
      {
        "c": "@rp2.asm_pio(sideset_init=rp2.PIO.OUT_LOW, out_shiftdir=rp2.PIO.SHIFT_LEFT, autopull=True, pull_thresh={{1}})",
        "en": "Configures hardware PIO to auto-pull 24-bit GRB pixels MSB-first!",
        "th": "ตั้งค่าท่อฮาร์ดแวร์ PIO ให้ดึงรหัสสีทีละ 24 บิตอัตโนมัติ!",
        "cp": "cp1"
      },
      {
        "c": "def ws2812():",
        "en": "7-instruction silicon state-machine program!",
        "th": "โปรแกรมภาษาแอสเซมบลีระดับซิลิคอน 7 คำสั่ง!"
      },
      {
        "c": "    wrap_target(); label(\"bit\")",
        "en": "Top of zero-overhead hardware bit loop.",
        "th": "จุดเริ่มต้นลูปส่งบิตระดับฮาร์ดแวร์"
      },
      {
        "c": "    out(x, 1)               .side(0) [2]",
        "en": "Shifts 1 bit into X while holding GP28 LOW for 3 cycles (375 ns).",
        "th": "ดึงข้อมูล 1 บิตเข้า X พร้อมคงไฟ LOW นาน 3 จังหวะ (375 ns)"
      },
      {
        "c": "    jmp(not_x, \"zero\")      .side(1) [1]",
        "en": "Drives GP28 HIGH for 2 cycles (250 ns); jumps if bit == 0!",
        "th": "ยกสัญญาณ HIGH 2 จังหวะ หากบิตเป็น 0 ให้กระโดดไปป้าย zero"
      },
      {
        "c": "    jmp(\"bit\")              .side(1) [4]",
        "en": "Bit == 1: holds HIGH 5 more cycles (total 7 cyc = 875 ns)!",
        "th": "กรณีบิตเป็น 1: ค้าง HIGH ต่ออีก 5 จังหวะ (รวม 875 ns)!"
      },
      {
        "c": "    label(\"zero\"); nop()    .side(0) [4]; wrap()",
        "en": "Bit == 0: drops LOW 5 cycles early (250 ns HIGH / 1000 ns LOW)!",
        "th": "กรณีบิตเป็น 0: ตบลง LOW เร็วขึ้น 5 จังหวะ แยกบิต 0 กับ 1 ชัดเจน!"
      },
      {
        "c": "sm = rp2.StateMachine(0, ws2812, freq={{2}}, sideset_base=Pin(28)); sm.active(1)",
        "en": "Boots StateMachine 0 at 8.000 MHz on GP28!",
        "th": "ปลุกเครื่องจักรสถานะตัวที่ 0 รันความเร็ว 8 MHz ที่ขา GP28!",
        "cp": "cp2"
      },
      {
        "c": "pot = ADC(26); buf = array.array(\"I\", [0]*12)",
        "en": "Hue knob GP26 + 12-word 32-bit unsigned DMA buffer.",
        "th": "ปุ่มหมุนเฉดสีที่ GP26 และบัฟเฟอร์ 32 บิต 12 ช่อง"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "PIO telemetry OLED.",
        "th": "หน้าจอแสดงสถานะเครื่องจักร PIO"
      },
      {
        "c": "def wheel(p):",
        "en": "Converts 0..255 hue angle into smooth (R, G, B) prism spectrum.",
        "th": "ฟังก์ชันแปลงมุมสี 0..255 เป็นสเปกตรัมแสงรุ้ง (R, G, B)"
      },
      {
        "c": "    p &= 255",
        "en": "Wraps 0..255.",
        "th": "วนค่าในช่วง 0..255"
      },
      {
        "c": "    if p < 85: return (85 - p, p, 0)",
        "en": "Red → Green prism zone.",
        "th": "ช่วงไล่เฉด แดง → เขียว"
      },
      {
        "c": "    if p < 170: p -= 85; return (0, 85 - p, p)",
        "en": "Green → Blue prism zone.",
        "th": "ช่วงไล่เฉด เขียว → น้ำเงิน"
      },
      {
        "c": "    p -= 170; return (p, 0, 85 - p)",
        "en": "Blue → Red prism zone.",
        "th": "ช่วงไล่เฉด น้ำเงิน → แดง"
      },
      {
        "c": "spin = 0",
        "en": "60 FPS animation phase.",
        "th": "ตัวแปรหมุนเฟสสเปกตรัม 60 FPS"
      },
      {
        "c": "while True:",
        "en": "60 FPS zero-flicker PIO streaming loop!",
        "th": "ลูปสตรีมแสงสีรุ้งผ่านท่อฮาร์ดแวร์ 60 เฟรมต่อวินาที!"
      },
      {
        "c": "    base = pot.read_u16() >> 8; spin = (spin + 2) & 255",
        "en": "Reads knob hue offset + smooth continuous rotation.",
        "th": "อ่านมุมสีจากปุ่มหมุนบวกการหมุนวนอย่างนุ่มนวล"
      },
      {
        "c": "    for i in range(12):",
        "en": "Computes rainbow prism across all 12 ring pixels.",
        "th": "คำนวณสีรุ้งรอบวงแหวนทั้ง 12 ดวง"
      },
      {
        "c": "        r, g, b = wheel(base + spin + i * 21)",
        "en": "Spreads 256 hue wheel evenly (12 × 21 ≈ 252).",
        "th": "กระจายเฉดสีรุ้งครบ 360° รอบวงกลม"
      },
      {
        "c": "        buf[i] = (g << {{3}}) | (r << 8) | b",
        "en": "Packs 24-bit GRB word into hardware buffer!",
        "th": "แพ็กรหัสสี 24 บิต GRB เตรียมส่งเข้าท่อซิลิคอน!",
        "cp": "cp3"
      },
      {
        "c": "    sm.put(buf, 8)",
        "en": "Blasts all 12 pixels out hardware FIFO (<<8 left-aligned)!",
        "th": "ยิงข้อมูลทั้ง 12 ดวงเข้าท่อ FIFO ฮาร์ดแวร์ในคำสั่งเดียว!"
      },
      {
        "c": "    if spin % 16 == 0:",
        "en": "Updates OLED telemetry without slowing 60 FPS ring.",
        "th": "อัปเดตหน้าจอเป็นระยะเพื่อคงความลื่น 60 FPS ของวงแหวน"
      },
      {
        "c": "        oled.fill(0); oled.text(\"PIO0 SM0 @ 8MHz\", 2, 2)",
        "en": "Confirms hardware PIO engine active.",
        "th": "ยืนยันการทำงานของเครื่องจักร PIO ความถี่ 8 MHz"
      },
      {
        "c": "        oled.text(\"HUE OFFSET: \" + str(base), 2, 18); oled.show()",
        "en": "Displays live prism hue angle!",
        "th": "แสดงมุมเฉดสีปริซึมสด!"
      },
      {
        "c": "    time.sleep_ms(16)",
        "en": "Silky 60 FPS (16 ms/frame)!",
        "th": "ลื่นไหลระดับ 60 เฟรมต่อวินาที!"
      }
    ],
    "states": {
      "aTop": "PIO SM0 RUNNING 8 MHz",
      "aScreen": "PIO0 SM0 @ 8MHz | HUE: 42",
      "aEn": "125 ns Silicon Waveform!",
      "aTh": "ชิป PIO ยิงคลื่น 125ns แม่นยำสูงสุด!",
      "bTop": "TWIST PRISM KNOB!",
      "bScreen": "PIO0 SM0 @ 8MHz | HUE: 215",
      "bEn": "60 FPS Zero-CPU Rainbow!",
      "bTh": "หมุนบิดสเปกตรัมรุ้งลื่นเนียน 60 FPS!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Look at `sm.put(buf, 8)`: why `8`? Because PIO's 32-bit OSR shifts from the <span class=\"hl-en\">leftmost bit 31</span> (`SHIFT_LEFT`), so shifting our 24-bit GRB value left by `8` aligns bit 23 right onto bit 31!",
        "th": "เกร็ดสถาปัตยกรรมชิป: เลข `8` ใน `sm.put(buf, 8)` สั่งเลื่อนข้อมูล 24 บิตไปชิดขอบซ้ายสุดของรีจิสเตอร์ 32 บิต (`24 + 8 = 32`) เพื่อให้บิตแรกถูกดึงออกไปทันทีโดยไม่มีบิตว่างนำหน้าค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. You now understand one of the most celebrated embedded-systems features of the Raspberry Pi RP2040!",
        "th": "ตอนนี้เข้าใจหัวใจระดับฮาร์ดแวร์ที่วิศวกรสมองกลฝังตัวทั่วโลกยกย่องที่สุดในชิป RP2040 แล้ว สุดยอดมากค่ะ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Dual State-Machine Lab (`SM0` + `SM1` + <span class=\"hl-en\">Box #12</span>) — Spawn a SECOND `StateMachine(1, ws2812, ...)` on `GP16` driving your 8-LED strip in parallel silicon hardware!",
        "th": "ปลุกเครื่องจักร `StateMachine(1)` ตัวที่สองในชิปขึ้นมาขับแถบไฟ 8 ดวงคู่ขนานไปพร้อมกับตัวแรกแบบฮาร์ดแวร์แท้!"
      },
      {
        "color": "green",
        "en": "2. PIO Ultrasonic Timer or Frequency Counter — Explore how `@rp2.asm_pio` can also generate square waves up to `62.5 MHz`!",
        "th": "ต่อยอดใช้ PIO สร้างคลื่นความถี่สูงระดับเมกะเฮิรตซ์สำหรับการทดลองฟิสิกส์!"
      },
      {
        "color": "amber",
        "en": "3. Fader Brightness Scaler (<span class=\"hl-en\">Box #20</span>) — Scale `(r, g, b)` live with your linear slide fader at 60 FPS!",
        "th": "พ่วงสไลเดอร์หรี่ความสว่างปริซึมสด ๆ ที่ความลื่น 60 เฟรมต่อวินาที!"
      }
    ]
  },
  {
    "id": "C-36",
    "level": "Complex",
    "coverPill": "Coin-Op Vending Machine",
    "titleEn": "Mini Coin-Slot Snack Vending Machine!",
    "titleTh": "ตู้กดขนมหยอดเหรียญจำลอง ตรวจเหรียญด้วย IR กดรหัสหมุนเกลียวจ่ายของ!",
    "theme": "smart-vending-machine",
    "oledPreview": "CREDIT:10B -> PICK A/B",
    "callout": "DISPENSING!",
    "introEn": "Build a working tabletop <span class=\"hl-en\">Automated Coin-Op Vending Machine</span> out of a shoebox! Drop a real 10-Baht coin down a cardboard coin chute past <span class=\"hl-en\">IR Coin Sensor (#10)</span> to add `+10 Credits` on <span class=\"hl-en\">OLED (#11)</span>, press snack code `A1` or `A2` on <span class=\"hl-en\">4×4 Keypad (#19)</span>, and watch your <span class=\"hl-en\">360° Spiral Auger Servo</span> spin 1 full revolution to push a wrapped candy into the pickup tray!",
    "introTh": "ประดิษฐ์ <span class=\"hl-th\">ตู้กดขนมหยอดเหรียญอัตโนมัติ</span> ที่ใช้งานได้จริงจากกล่องรองเท้า! หยอดเหรียญ 10 บาทไหลผ่านรางกระดาษตัดหน้า <span class=\"hl-th\">เซนเซอร์ตรวจเหรียญ IR (#10)</span> เพื่อเติมยอดเงิน `+10 CREDITS` บนหน้าจอ <span class=\"hl-th\">OLED (#11)</span> จากนั้นกดเลือกรหัสช่องขนม `1` หรือ `2` บน <span class=\"hl-th\">คีย์แพด (#19)</span> เครื่องจะหักเครดิตและสั่ง <span class=\"hl-th\">เซอร์โวหมุนขดลวด 360°</span> ดันลูกอมหรือขนมหล่นลงช่องรับสินค้าด้านล่างพร้อมเสียงติ๊งขอบคุณ!",
    "buddyEn": "\"Every commercial vending machine runs a Transaction State Machine: `IDLE (0 Credits) → COIN_CREDITED (>= Price) → ITEM_SELECTED → AUGER_DISPENSE → DEDUCT_BALANCE`—preventing free dispenses when balance is too low!\"",
    "buddyTh": "\"ตู้เวนดิ้งแมชชีนของจริงทำงานด้วย Transaction State Machine: `รอหยอดเหรียญ → สะสมเครดิตครบราคา → กดเลือกรหัสสินค้า → หมุนเกลียวปล่อยของ → หักยอดเงินคงเหลือ` ถ้าหยอดเงินยังไม่ถึงราคาแล้วเผลอกดซื้อ เครื่องจะแจ้งเตือนยอดเงินไม่พอโดยไม่หมุนปล่อยของ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Optical Coin-Chute Pulse Counter</span> — Detects fast coin drops (`ir.value() == 0`) with anti-double-count debounce.",
        "th": "<span class=\"hl-th\">ช่องตรวจเหรียญลำแสงอินฟราเรด</span> นับจำนวนเหรียญที่กลิ้งผ่านรางลงกล่องเก็บเงินด้านในแม่นยำ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Multi-Price Inventory Catalog</span> — Prices Item `1` (`10B`), Item `2` (`20B`), Item `3` (`30B`) &amp; computes exact change balance!",
        "th": "<span class=\"hl-th\">ระบบฐานข้อมูลราคาสินค้าและทอนเครดิตคงเหลือ</span> รองรับสินค้าหลายระดับราคาและคำนวณเครดิตที่เหลืออัตโนมัติ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">360° Helical Auger Dispenser</span> — Twist thick craft wire or paper spiral onto your 360° servo to push wrapped treats forward!",
        "th": "<span class=\"hl-th\">กลไกขดลวดเกลียวหมุนดันสินค้า 360°</span> หมุนครบ 1 รอบดันขนม 1 ชิ้นตกลงถาดรับของเหมือนตู้กดในห้าง!"
      }
    ],
    "parts": [
      "b01",
      "b10",
      "b19",
      "servo",
      "b11",
      "b05",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "Coin IR#10 + Pad#19",
      "inSub": "หยอดเหรียญ + กดรหัส",
      "mcuLabel": "cred >= PRICE[item]",
      "mcuSub": "เช็กยอดเงิน + หักเครดิต",
      "outLabel": "360° Auger + OLED",
      "outSub": "หมุนเกลียวจ่ายขนม!",
      "formula": "Coin Drop → cred += 10  •  If cred >= price: cred -= price; spin_360()"
    },
    "conceptEn": "Coil a stiff pipe-cleaner or bent wire paperclip into a 3-turn spiral taped to your 360° servo horn—each `650 ms` spin advances the spiral 1 pitch to drop 1 wrapped candy!",
    "conceptTh": "ดัดลวดกำมะหยี่หรือคลิปหนีบกระดาษอันใหญ่เป็นขดสปริงเกลียว 3 รอบยึดติดกับแขนเซอร์โว 360° แล้ววางลูกอมห่อเล็ก ๆ คั่นในร่องเกลียว ทุกครั้งที่เซอร์โวหมุน `650 ms` เกลียวจะดันลูกอมตกลงถาดรับทีละ 1 เม็ดเป๊ะ!",
    "gogglesEn": "Power your dispenser auger servo from `Box #16 (4×AA + 1N4002)` so pushing heavy snacks has full torque!",
    "gogglesTh": "ต่อไฟเลี้ยงเซอร์โวหมุนเกลียวจากรางถ่าน `Box #16 + ไดโอด 1N4002` เพื่อให้มีแรงบิดดันห่อขนมเต็มกำลังนะคะ!",
    "sim": {
      "labelEn": "Insert 10-Baht Coins Into Vending Chute (0 – 40 Baht Credit):",
      "labelTh": "ลองหยอดเหรียญสะสมเครดิตในตู้กดขนมเพื่อซื้อสินค้าช่อง #2 (ราคา 20 บาท):",
      "min": 0,
      "max": 40,
      "init": 20,
      "unit": "Baht",
      "cut": 20,
      "op": ">=",
      "btnA": "🪙 2 Coins Inserted (20B → Dispense!)",
      "valA": 20,
      "btnB": "🪙 Only 1 Coin (10B → Need +10B)",
      "valB": 10,
      "alertTxt": "CREDIT SUFFICIENT (>= 20B)! Auger Spins 360° — Enjoy Your Snack!",
      "safeTxt": "Insufficient Credit (< 20B) • Insert More Coins Or Pick Item #1 (10B)!"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/SRV",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "COIN IR#10+PAD#19",
        "pin": "GP17 & 10-13/18-21",
        "picoPin": "GP10..21",
        "color": "#f59e0b"
      },
      {
        "name": "AUGER+OLED+BUZ",
        "pin": "GP16, 0/1 & 15",
        "picoPin": "GP0/1/15/16",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● VENDING POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span> &amp; Auger Servo Red"
      },
      {
        "cls": "wire-amber",
        "txt": "● COIN CHUTE IR (#10) &amp; KEYPAD (#19): IR OUT → <span class=\"pin-hl\">GP17</span> (`3V3`/GND) | Keypad → <span class=\"pin-hl\">GP10..13 / GP18..21</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● AUGER SERVO, OLED (#11) &amp; CHIME (#05): Servo → <span class=\"pin-hl\">GP16</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span> | Buzzer → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Add 10-Baht Coin Credit",
        "qEn": "Whenever a coin glides past the chute IR beam (`coin_ir.value() == 0`), add `+10` Baht to `cred` (`cred += ...`):",
        "qTh": "ทุกครั้งที่มีเหรียญ 10 บาทกลิ้งตัดหน้าเซนเซอร์ช่องหยอดเหรียญ ให้บวกยอดเครดิตเพิ่มเท่าไหร่ (`cred += ...`)?",
        "opts": [
          {
            "v": "10",
            "lbl": "10",
            "ok": true,
            "en": "Ka-ching! +10 Baht added to customer wallet with an arcade coin sound!",
            "th": "กริ๊ง! เติมเครดิต +10 บาทเข้ากระเป๋าพร้อมเสียงหยอดเหรียญสุดคลาสสิกค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "+= 0 swallows the customer's coin for 0 credit!",
            "th": "+= 0 ตู้จะกินเหรียญฟรีโดยยอดเงินไม่ขึ้นเลยค่ะ!"
          },
          {
            "v": "-10",
            "lbl": "-10",
            "ok": false,
            "en": "-10 subtracts money when inserting a coin!",
            "th": "-10 ยิ่งหยอดเหรียญเงินยิ่งติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Sufficient Balance Check",
        "qEn": "Only dispense item `k` if customer `cred` is greater than or equal to `PRICE[k]` (`if cred ... PRICE[k]:`):",
        "qTh": "อนุญาตให้หมุนเกลียวจ่ายขนมเฉพาะเมื่อยอดเงิน `cred` มากกว่าหรือเท่ากับราคาสินค้า `PRICE[k]` ด้วยเครื่องหมายใด?",
        "opts": [
          {
            "v": ">=",
            "lbl": ">=",
            "ok": true,
            "en": "Exact commercial logic! Both exact change (==) and overpayment (>) dispense cleanly and leave remaining credit!",
            "th": "ตรรกะการค้าแม่นเป๊ะค่ะ! >= รองรับทั้งกรณีหยอดเงินพอดีราคาและหยอดเกิน (เก็บเครดิตทอนไว้ซื้อชิ้นต่อไปได้)"
          },
          {
            "v": "<",
            "lbl": "<",
            "ok": false,
            "en": "< gives free candy ONLY when you haven't paid enough!",
            "th": "< จะกลายเป็นจ่ายของเฉพาะตอนเงินไม่พอค่ะ!"
          },
          {
            "v": "!=",
            "lbl": "!=",
            "ok": false,
            "en": "!= refuses to sell when the customer inserts exact change!",
            "th": "!= ถ้าลูกค้าหยอดเงินพอดีเป๊ะ ตู้จะไม่ยอมขายของให้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Stop Spiral After 1 Turn",
        "qEn": "After spinning the 360° spiral auger for `650 ms` (`1 revolution`), brake it cleanly at neutral `srv.duty_ns(...)` so ONLY 1 snack drops!",
        "qTh": "เมื่อหมุนขดลวดเกลียวครบ 1 รอบ (`650 ms`) ดันขนมหล่น 1 ชิ้นแล้ว ต้องส่งพัลส์ใดเพื่อหยุดเกลียวไม่ให้ขนมไหลออกหมดตู้?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Stops right at 1 full turn! Keeps the rest of your candy inventory safe!",
            "th": "เบรกกึกตรงครบ 1 รอบเป๊ะค่ะ! ขนมชิ้นถัดไปไม่หล่นแถมฟรีหมดตู้แน่นอน"
          },
          {
            "v": "2000000",
            "lbl": "2000000",
            "ok": false,
            "en": "2000000 ns jackpots the entire candy shelf onto the floor!",
            "th": "2000000 ns เกลียวจะหมุนเทขนมไหลออกหมดทั้งรางเลยค่ะ!"
          },
          {
            "v": "1000000",
            "lbl": "1000000",
            "ok": false,
            "en": "1000000 ns spins backwards nonstop!",
            "th": "1000000 ns จะหมุนถอยหลังไม่หยุดค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM auger & coin chime, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เซอร์โวเกลียวและเสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED driver and timing.",
        "th": "นำเข้าจอภาพและเวลา"
      },
      {
        "c": "coin_ir = Pin(17, Pin.IN); buz = PWM(Pin(15))",
        "en": "Coin-chute IR detector GP17 and chime buzzer GP15.",
        "th": "เซนเซอร์ตรวจเหรียญที่ GP17 และลำโพงที่ GP15"
      },
      {
        "c": "rows = [Pin(p, Pin.OUT, value=1) for p in (10,11,12,13)]",
        "en": "Selection keypad rows GP10–GP13.",
        "th": "ขาแถวคีย์แพด GP10–GP13"
      },
      {
        "c": "cols = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18,19,20,21)]",
        "en": "Selection keypad cols GP18–GP21.",
        "th": "ขาคอลัมน์คีย์แพด GP18–GP21"
      },
      {
        "c": "KEYS = [\"123A\",\"456B\",\"789C\",\"*0#D\"]",
        "en": "1=10B Mint, 2=20B Choco, 3=30B Gummy, *=Coin Return!",
        "th": "1=ลูกอม 10บ., 2=ช็อกโก 20บ., 3=เยลลี่ 30บ., *=คืนเงิน!"
      },
      {
        "c": "PRICE = {\"1\": 10, \"2\": 20, \"3\": 30}; NAME = {\"1\":\"MINT\",\"2\":\"CHOCO\",\"3\":\"GUMMY\"}",
        "en": "Product price & name catalog.",
        "th": "ตารางราคาและชื่อขนมแต่ละรหัส"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50); srv.duty_ns(1500000)",
        "en": "360° spiral auger servo on GP16.",
        "th": "เซอร์โวหมุนขดลวดปล่อยขนมที่ GP16"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Vending storefront OLED.",
        "th": "หน้าจอแสดงยอดเงินและรายการขนม"
      },
      {
        "c": "def scan():",
        "en": "Scans selection keypad.",
        "th": "ฟังก์ชันสแกนปุ่มเลือกสินค้า"
      },
      {
        "c": "    for r in range(4):",
        "en": "Loops rows.",
        "th": "ตรวจแถว"
      },
      {
        "c": "        rows[r].low()",
        "en": "Row LOW.",
        "th": "ส่ง LOW"
      },
      {
        "c": "        for c in range(4):",
        "en": "Loops cols.",
        "th": "ตรวจคอลัมน์"
      },
      {
        "c": "            if cols[c].value() == 0: rows[r].high(); return KEYS[r][c]",
        "en": "Returns key.",
        "th": "คืนตัวอักษรปุ่ม"
      },
      {
        "c": "        rows[r].high()",
        "en": "Row HIGH.",
        "th": "คืนค่า HIGH"
      },
      {
        "c": "    return None",
        "en": "Idle.",
        "th": "ว่าง"
      },
      {
        "c": "cred = 0",
        "en": "Customer wallet starts at 0 Baht.",
        "th": "เริ่มต้นยอดเงินเครดิต 0 บาท"
      },
      {
        "c": "while True:",
        "en": "Coin-op vending transaction loop!",
        "th": "ลูปตู้ขายขนมหยอดเหรียญอัตโนมัติ!"
      },
      {
        "c": "    if coin_ir.value() == 0:",
        "en": "Coin detected sliding down chute!",
        "th": "ตรวจพบเหรียญหยอดไหลผ่านราง!"
      },
      {
        "c": "        cred += {{1}}",
        "en": "Adds +10 Baht credit!",
        "th": "เพิ่มยอดเงินเครดิต +10 บาท!",
        "cp": "cp1"
      },
      {
        "c": "        for f in (988, 1319): buz.freq(f); buz.duty_u16(20000); time.sleep_ms(65)",
        "en": "Plays classic 1-UP coin-insert ding!",
        "th": "ส่งเสียงหยอดเหรียญสุดคลาสสิก"
      },
      {
        "c": "        buz.duty_u16(0)",
        "en": "Silences ding.",
        "th": "จบเสียงเหรียญ"
      },
      {
        "c": "        while coin_ir.value() == 0: time.sleep_ms(15)",
        "en": "Waits until coin clears sensor (anti-double-count!).",
        "th": "รอจนเหรียญไหลพ้นหัววัด ป้องกันการนับเหรียญเดียวซ้ำ"
      },
      {
        "c": "        time.sleep_ms(120)",
        "en": "Clean coin settle delay.",
        "th": "หน่วงเวลาสั้น ๆ"
      },
      {
        "c": "    k = scan()",
        "en": "Checks customer item selection.",
        "th": "อ่านรหัสสินค้าที่ลูกค้ากด"
      },
      {
        "c": "    if k in PRICE:",
        "en": "Valid snack button 1, 2, or 3 pressed!",
        "th": "กดเลือกขนมช่อง 1, 2 หรือ 3!"
      },
      {
        "c": "        if cred {{2}} PRICE[k]:",
        "en": "Checks if wallet credit covers item price!",
        "th": "ตรวจว่ามียอดเงินเครดิตเพียงพอกับราคาหรือไม่!",
        "cp": "cp2"
      },
      {
        "c": "            cred -= PRICE[k]",
        "en": "Deducts item price from wallet.",
        "th": "หักยอดเครดิตตามราคาสินค้า"
      },
      {
        "c": "            oled.fill(0); oled.text(\"VENDING \" + NAME[k], 6, 12); oled.show()",
        "en": "Shows dispensing message!",
        "th": "ขึ้นข้อความกำลังส่งมอบขนม!"
      },
      {
        "c": "            srv.duty_ns(1850000); time.sleep_ms(650); srv.duty_ns({{3}})",
        "en": "Spins spiral 1 full turn (650 ms) then brakes at 1,500,000 ns!",
        "th": "หมุนขดลวดครบ 1 รอบดันขนมหล่นแล้วเบรกหยุดนิ่ง!",
        "cp": "cp3"
      },
      {
        "c": "            buz.freq(1568); buz.duty_u16(20000); time.sleep_ms(180); buz.duty_u16(0)",
        "en": "Thank-you pickup chime!",
        "th": "เสียงติ๊งขอบคุณพร้อมหยิบขนม"
      },
      {
        "c": "        else:",
        "en": "Not enough coins yet → polite reminder!",
        "th": "ยอดเงินยังไม่พอ → แจ้งราคาที่ต้องหยอดเพิ่ม!"
      },
      {
        "c": "            oled.fill(0); oled.text(\"NEED \" + str(PRICE[k]) + \" BAHT!\", 10, 12); oled.show()",
        "en": "Shows required price.",
        "th": "แจ้งราคาของช่องนั้นบนจอ"
      },
      {
        "c": "            buz.freq(220); buz.duty_u16(22000); time.sleep_ms(350); buz.duty_u16(0)",
        "en": "Low insufficient-funds buzz.",
        "th": "เสียงเตือนยอดเงินไม่พอ"
      },
      {
        "c": "    elif k == \"*\": cred = 0; time.sleep_ms(200)",
        "en": "'*' cancels & resets credit counter.",
        "th": "กด * ยกเลิกรายการคืนเครดิต"
      },
      {
        "c": "    oled.fill(0); oled.text(\"CREDIT: \" + str(cred) + \" B\", 10, 2)",
        "en": "Top row: live Baht credit balance.",
        "th": "บรรทัดบนโชว์ยอดเงินสะสมปัจจุบัน"
      },
      {
        "c": "    oled.text(\"1:10 2:20 3:30\", 8, 18); oled.show(); time.sleep_ms(30)",
        "en": "Bottom row: menu prices!",
        "th": "บรรทัดล่างแสดงเมนูราคาสินค้า!"
      }
    ],
    "states": {
      "aTop": "DROPPED 2 COINS (20B)",
      "aScreen": "CREDIT: 20 B | 1:10 2:20 3:30",
      "aEn": "1-UP Chime • Ready To Buy",
      "aTh": "หยอดเหรียญครบ 20 บาท • พร้อมกดซื้อ",
      "bTop": "PRESSED '2' (CHOCO!)",
      "bScreen": "VENDING CHOCO → 0 B LEFT",
      "bEn": "360° Spiral Drops Candy!",
      "bTh": "เกลียวหมุนปล่อยขนมหล่นลงถาดรับทันที!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Calibrate `650` ms on line 30 (`550..750 ms`) so your 360° servo completes ONE exact `360°` turn per vend!",
        "th": "ปรับจูนตัวเลข `650` ในบรรทัดที่ 30 ให้แขนเซอร์โวหมุนครบรอบ `360 องศา` พอดีกับระยะเกลียวขดลวดของคุณได้เลยค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Angle your cardboard coin ramp so the coin slides close (`~1 cm`) past the two IR LED eyes of `#10`!",
        "th": "ทำรางกระดาษบังคับให้เหรียญไหลเฉียดหน้าหลอดคู่ของเซนเซอร์ IR (#10) ในระยะประมาณ 1 ซม. จะตรวจจับเหรียญแม่นยำ 100% ทุกเหรียญเลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Dual-Shelf Vending (<span class=\"hl-en\">2× SG90 Servos</span>) — Wire Servo #1 on `GP16` for Shelf `1` (`Mint`) and Servo #2 on `GP14` for Shelf `2` (`Choco`)!",
        "th": "ใช้เซอร์โวครบทั้ง 2 ตัวแยกหมุนรางขนมชั้นบน (ช่อง 1) และชั้นล่าง (ช่อง 2) คนละชนิดกันจริง!"
      },
      {
        "color": "green",
        "en": "2. Drop-Verify Optical Sensor — Put a second sensor in the pickup bin so if a wrapper snags, the auger nudges extra until the candy drops!",
        "th": "ระบบรับประกันของหล่นจริงเหมือนตู้สมัยใหม่ ถ้าของติดเกลียวจะขยับซ้ำให้อัตโนมัติ!"
      },
      {
        "color": "amber",
        "en": "3. Voice Cashier (<span class=\"hl-en\">Box #21 MP3</span>) — Speak *\"Thank you! Please collect your snack below!\"* on every purchase!",
        "th": "พ่วงลำโพง MP3 พูดขอบคุณลูกค้าทุกครั้งที่จ่ายขนมเสร็จ!"
      }
    ]
  },
  {
    "id": "C-37",
    "level": "Complex",
    "coverPill": "Voice Trivia Game Host",
    "titleEn": "4-Player MP3 Voice Trivia Quiz Game Master!",
    "titleTh": "พิธีกรเกมโชว์ควิซ 4 ผู้เล่น พูดคำถามด้วยเสียง MP3 พร้อมแย่งกดชิงตอบ!",
    "theme": "talking-game-master",
    "oledPreview": "Q#3 -> P2 LOCKED! 40PT",
    "callout": "PLAYER 2 IN!",
    "introEn": "Host a family TV-studio quiz show right in your living room! <span class=\"hl-en\">DFPlayer Mini MP3 (#21)</span> speaks each numbered trivia question out the `8Ω 2W` speaker (`0001.mp3 .. 0010.mp3`), 4 players race to buzz in FIRST on <span class=\"hl-en\">1×4 Membrane Keypad (#19)</span>—instantly lighting their team quadrant colour on <span class=\"hl-en\">12-LED Halo (#17)</span> while locking out the other 3 players, and awarding `+10 PTS` on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "เปลี่ยนห้องนั่งเล่นเป็นเวทีรายการเกมโชว์ตอบคำถามชิงแชมป์ประจำบ้าน! <span class=\"hl-th\">เครื่องเล่นเสียง MP3 (#21)</span> จะทำหน้าที่พิธีกรพูดโจทย์คำถามออกลำโพงจริง (`0001.mp3 .. 0010.mp3`) ให้ผู้เล่น 4 คนแย่งกันตบปุ่มชิงสิทธิ์ตอบคนแรกบน <span class=\"hl-th\">แผงปุ่ม 1×4 (#19)</span> ทันทีที่คนไวที่สุดกดติด <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> จะสว่างสีประจำทีมของคนนั้นพร้อมล็อกปุ่มอีก 3 คนที่ช้ากว่าทันที และบวกคะแนนสะสมโชว์สดบนจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Hardware Lockout Arbiters decide sub-millisecond ties fairly! Once `winner` latches `1..4`, the host taps Key `1` (`Correct +10 pts → Next MP3 Question!`) or Key `4` (`Wrong → Next Question`)!\"",
    "buddyTh": "\"วงจรตัดสินสิทธิ์คนกดเร็วที่สุด (First-In Lockout Arbiter) ยุติธรรมระดับมิลลิวินาที! พอล็อกชื่อผู้ชิงตอบได้แล้ว กรรมการเพียงกดปุ่ม `1` (`ตอบถูก +10 แต้มพร้อมเปิดเสียงคำถามข้อต่อไป!`) หรือปุ่ม `4` (`ข้ามไปคำถามข้อถัดไป`) ได้เลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Sub-ms First-Press Lockout</span> — Freezes rival buttons immediately the instant the fastest finger hits `0`.",
        "th": "<span class=\"hl-th\">ระบบล็อกสิทธิ์ผู้กดคนแรกระดับเสี้ยววินาที</span> ตัดปัญหาเถียงกันว่าใครยกมือก่อนอย่างเป็นเอกฉันท์"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Automated MP3 Question Host</span> — Commands DFPlayer UART (`0x03`) to speak Question `q` aloud on each round!",
        "th": "<span class=\"hl-th\">พิธีกรอ่านโจทย์เสียงพูด MP3 อัตโนมัติ</span> สั่งเล่นไฟล์เสียงคำถามข้อถัดไปทุกครั้งที่เริ่มรอบใหม่"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">4-Team Colour Halo &amp; Scoreboard</span> — `P1=Red, P2=Cyan, P3=Emerald, P4=Gold` + live 4-player points table!",
        "th": "<span class=\"hl-th\">สีประจำทีมทั้ง 4 และตารางคะแนนสด</span> แยกสีไฟวงแหวนชัดเจน แดง ฟ้า เขียว ทอง พร้อมสรุปคะแนนทั้ง 4 คน!"
      }
    ],
    "parts": [
      "b01",
      "b19",
      "b21",
      "b02",
      "b17",
      "b11"
    ],
    "concept": {
      "inLabel": "1×4 Buzzer Pad #19",
      "inSub": "ผู้เล่น 1..4 แย่งกดตอบ!",
      "mcuLabel": "Lockout + UART MP3",
      "mcuSub": "พูดโจทย์ + ล็อกคนแรก",
      "outLabel": "8Ω Host+Halo+OLED",
      "outSub": "ไฟสีทีม + ตารางคะแนน!",
      "formula": "Play Q_n.mp3 → First Key i==0 Locks Winner → Host 1=+10 / 4=Skip"
    },
    "conceptEn": "Record 10 fun science/math/movie trivia MP3 questions (`0001.mp3 .. 0010.mp3`) on microSD so the console itself speaks every question like a real TV host!",
    "conceptTh": "อัดเสียงคำถามความรู้รอบตัว วิทยาศาสตร์ หรือทายชื่อการ์ตูนสนุก ๆ 10 ข้อ (`0001.mp3` ถึง `0010.mp3`) ใส่การ์ด microSD เครื่องจะอ่านโจทย์ออกลำโพงเองเหมือนมีพิธีกรตัวจริงมานั่งจัดรายการให้เลย!",
    "gogglesEn": "Connect the 5-pin `1×4 Membrane Keypad` (#19) common pin to `GND` and keys `1..4` to `GP18..GP21`, plus `1kΩ` (#02) on `GP8 → DFPlayer RX`!",
    "gogglesTh": "ต่อสายร่วมของแป้นกด `1×4` (#19) ลง `GND` และสายปุ่ม `1..4` เข้าขา `GP18..GP21` พร้อมคั่นตัวต้านทาน `1kΩ` (#02) ที่สาย `GP8 → RX` ของโมดูลเสียงนะคะ!",
    "sim": {
      "labelEn": "Select Fastest Player Buzz-In (1 = Red, 2 = Cyan, 3 = Green, 4 = Gold):",
      "labelTh": "ลองจำลองจังหวะผู้เล่น 1–4 กดชิงสิทธิ์ตอบคำถามหลังพิธีกรอ่านโจทย์จบ:",
      "min": 1,
      "max": 4,
      "init": 2,
      "unit": "Player",
      "cut": 2,
      "op": "<=",
      "btnA": "⚡ Player 1 Red Buzzes In!",
      "valA": 1,
      "btnB": "🌟 Player 4 Gold Buzzes In!",
      "valB": 4,
      "alertTxt": "TEAM 1/2 BUZZED IN FIRST! Rival Pads Locked Out + Team Halo Lit!",
      "safeTxt": "TEAM 3/4 BUZZED IN FIRST! Rival Pads Locked Out + Team Halo Lit!"
    },
    "hookupModules": [
      {
        "name": "1x4 QUIZ PAD #19",
        "pin": "K1..4 → GP18..21",
        "picoPin": "GP18..21",
        "color": "#f43f5e"
      },
      {
        "name": "MP3 HOST #21+1kΩ",
        "pin": "RX ← GP8 (VBUS)",
        "picoPin": "GP8",
        "color": "#0284c7"
      },
      {
        "name": "HALO #17 + OLED",
        "pin": "GP28 & GP0/1",
        "picoPin": "GP0/1/28",
        "color": "#fde047"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● 4-PLAYER PAD (#19): Common GND → GND | Keys 1, 2, 3, 4 → <span class=\"pin-hl\">GP18, GP19, GP20, GP21</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● MP3 VOICE HOST (#21 + #02): VCC → <span class=\"pin-hl\">VBUS</span> | GND → GND | RX ← `1kΩ` ← <span class=\"pin-hl\">GP8</span> | SPK1/2 → 8Ω Speaker"
      },
      {
        "cls": "wire-purple",
        "txt": "● TEAM HALO (#17) &amp; SCOREBOARD (#11): Ring DI → <span class=\"pin-hl\">GP28</span> (`VBUS`/GND) | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • First-Finger Lockout Break",
        "qEn": "Inside `for i in range(4):`, once `pads[i].value() == 0` locks `win = i`, immediately exit the scan loop with `...` so ties never overwrite `win`!",
        "qTh": "เมื่อเจอผู้เล่นคนแรกที่กดปุ่มแล้ว (`win = i`) ต้องใช้คำสั่งใดออกจากลูปสแกนทันทีเพื่อล็อกสิทธิ์ไม่ให้คนกดตามหลังทับได้?",
        "opts": [
          {
            "v": "break",
            "lbl": "break",
            "ok": true,
            "en": "Fair arbiter! break exits the 4-player check immediately, locking the true first responder!",
            "th": "ยุติธรรม 100% ค่ะ! break หยุดตรวจปุ่มอื่นในรอบนั้นทันที ล็อกสิทธิ์ให้คนที่ไวที่สุดคนเดียว"
          },
          {
            "v": "continue",
            "lbl": "continue",
            "ok": false,
            "en": "continue keeps checking players i+1..3 and lets Player 4 overwrite Player 1!",
            "th": "continue จะยังวนเช็กคนถัดไป ทำให้คนที่อยู่ลำดับท้ายแย่งทับสิทธิ์ได้ค่ะ"
          },
          {
            "v": "pass",
            "lbl": "pass",
            "ok": false,
            "en": "pass does nothing and keeps scanning!",
            "th": "pass ไม่ได้ออกจากลูปค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Award +10 Trivia Points",
        "qEn": "When the player answers aloud correctly and the judge taps Key 1 (`pads[0].value() == 0`), award `+10` points (`pts[win] += ...`):",
        "qTh": "เมื่อผู้เล่นตอบคำถามถูกต้องและกรรมการกดปุ่มที่ 1 ยืนยัน ให้บวกคะแนนสะสมเพิ่มเท่าไหร่ (`pts[win] += ...`)?",
        "opts": [
          {
            "v": "10",
            "lbl": "10",
            "ok": true,
            "en": "+10 points on the big board + advancing to the next spoken MP3 question!",
            "th": "รับไปเลย +10 คะแนนค่ะ! พร้อมขยับขึ้นคำถามเสียง MP3 ข้อถัดไปอัตโนมัติ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "+= 0 awards zero points for a right answer!",
            "th": "+= 0 ตอบถูกแล้วคะแนนไม่ขึ้นเลยค่ะ"
          },
          {
            "v": "-10",
            "lbl": "-10",
            "ok": false,
            "en": "-10 penalizes a correct answer!",
            "th": "-10 กลายเป็นหักคะแนนคนตอบถูกค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Play Question MP3 Command",
        "qEn": "DFPlayer Mini command byte `...` (`0x03`) plays track number `q` (`0001.mp3`, `0002.mp3`...):",
        "qTh": "รหัสคำสั่งใดของโมดูล DFPlayer Mini ใช้สั่งเล่นไฟล์เสียงตามลำดับหมายเลขแทร็ก `q`?",
        "opts": [
          {
            "v": "0x03",
            "lbl": "0x03",
            "ok": true,
            "en": "Datasheet command 0x03 plays track q cleanly!",
            "th": "แม่นเป๊ะค่ะ! คำสั่ง 0x03 สั่งพิธีกรอ่านไฟล์เสียงคำถามข้อที่ q ทันที"
          },
          {
            "v": "0x06",
            "lbl": "0x06",
            "ok": false,
            "en": "0x06 sets speaker volume instead of playing a track!",
            "th": "0x06 คือคำสั่งตั้งความดังเสียง ไม่ใช่สั่งเล่นไฟล์ค่ะ"
          },
          {
            "v": "0x16",
            "lbl": "0x16",
            "ok": false,
            "en": "0x16 is STOP playback!",
            "th": "0x16 คือคำสั่งหยุดเล่นเสียงค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, UART, I2C",
        "en": "Imports Pin, UART1 MP3 host, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, พอร์ตเสียงพิธีกร UART1 และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Team Halo, and clock.",
        "th": "นำเข้าจอภาพ วงแหวนไฟสีประจำทีม และเวลา"
      },
      {
        "c": "pads = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (18, 19, 20, 21)]",
        "en": "4 player buzz-in keys on GP18..GP21.",
        "th": "ปุ่มชิงตอบของผู้เล่นทั้ง 4 คนที่ขา GP18..GP21"
      },
      {
        "c": "uart = UART(1, baudrate=9600, tx=Pin(8), rx=Pin(9))",
        "en": "9600-baud link to DFPlayer Mini.",
        "th": "พอร์ตสื่อสารไปยังโมดูลเสียง MP3"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Team Colour Halo on GP28.",
        "th": "วงแหวนไฟแสดงสีผู้ได้สิทธิ์ตอบที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "4-player TV scoreboard OLED.",
        "th": "หน้าจอสกอร์บอร์ดทั้ง 4 ทีม"
      },
      {
        "c": "TCOL = [(95,0,10), (0,75,95), (0,85,25), (95,65,0)]",
        "en": "P1=Red, P2=Cyan, P3=Emerald, P4=Gold!",
        "th": "สีประจำทีม: P1=แดง, P2=ฟ้า, P3=เขียว, P4=ทอง!"
      },
      {
        "c": "def df(cmd, p=0):",
        "en": "Sends 10-byte DFPlayer command packet.",
        "th": "ส่งแพ็กเก็ตคำสั่งเข้าโมดูล MP3"
      },
      {
        "c": "    hi, lo = (p>>8)&0xFF, p&0xFF; ck = (-(0xFF+0x06+cmd+hi+lo)) & 0xFFFF",
        "en": "16-bit checksum.",
        "th": "คำนวณรหัสตรวจสอบ 16 บิต"
      },
      {
        "c": "    uart.write(bytes([0x7E,0xFF,0x06,cmd,0,hi,lo,(ck>>8)&0xFF,ck&0xFF,0xEF]))",
        "en": "Writes UART frame.",
        "th": "ส่งคำสั่งออกขา GP8"
      },
      {
        "c": "time.sleep_ms(600); df(0x06, 23); pts = [0,0,0,0]; q = 1; win = -1",
        "en": "Sets volume 23 & speaks Question #1!",
        "th": "ตั้งความดังและเตรียมเริ่มคำถามข้อที่ 1"
      },
      {
        "c": "df({{3}}, q)",
        "en": "Speaks opening Trivia Question #1 MP3 aloud!",
        "th": "สั่งพิธีกรพูดคำถามข้อแรกออกลำโพงทันที!",
        "cp": "cp3"
      },
      {
        "c": "while True:",
        "en": "Game-show buzz-in & scoring loop!",
        "th": "ลูปตัดสินเกมโชว์ควิซ 4 ผู้เล่น!"
      },
      {
        "c": "    if win < 0:",
        "en": "OPEN BUZZ-IN: All 4 players racing to press first!",
        "th": "เปิดรับการชิงกดปุ่ม: ทั้ง 4 คนแข่งกันกดให้ไวที่สุด!"
      },
      {
        "c": "        np.fill((12, 12, 18)); np.write()",
        "en": "Soft white studio spotlight while listening.",
        "th": "ไฟสปอตไลต์สีขาวนวลระหว่างฟังคำถาม"
      },
      {
        "c": "        for i in range(4):",
        "en": "Polls Players 1..4.",
        "th": "ไล่เช็กปุ่มผู้เล่น 1..4"
      },
      {
        "c": "            if pads[i].value() == 0:",
        "en": "BUZZ IN! Fastest player hit their button!",
        "th": "มีผู้เล่นตบปุ่มชิงตอบสำเร็จ!"
      },
      {
        "c": "                win = i; df(0x16); np.fill(TCOL[i]); np.write(); time.sleep_ms(450); {{1}}",
        "en": "Pauses host audio, lights Team Halo, and BREAKS lockout!",
        "th": "หยุดเสียงโจทย์ เปิดไฟสีทีมผู้ชนะ และ break ล็อกปุ่มคนอื่นทันที!",
        "cp": "cp1"
      },
      {
        "c": "    else:",
        "en": "LOCKED ON WINNER: Judge taps Key1 (+10) or Key4 (Next Q)!",
        "th": "ล็อกสิทธิ์แล้ว: รอกรรมการกดปุ่ม 1 (ตอบถูก +10) หรือปุ่ม 4 (ข้อถัดไป)!"
      },
      {
        "c": "        if pads[0].value() == 0:",
        "en": "Judge confirmed CORRECT answer!",
        "th": "ผู้เล่นตอบถูก! กรรมการกดปุ่ม 1 ยืนยัน"
      },
      {
        "c": "            pts[win] += {{2}}; q = (q % 10) + 1; win = -1; time.sleep_ms(350); df(0x03, q)",
        "en": "Awards +10 pts & speaks next MP3 trivia question!",
        "th": "บวกคะแนน +10 และเริ่มพูดคำถามข้อถัดไปอัตโนมัติ!",
        "cp": "cp2"
      },
      {
        "c": "        elif pads[3].value() == 0:",
        "en": "Missed / Skip → advance to next question.",
        "th": "ตอบผิดหรือข้าม → กดปุ่ม 4 ไปฟังข้อต่อไป"
      },
      {
        "c": "            q = (q % 10) + 1; win = -1; time.sleep_ms(350); df(0x03, q)",
        "en": "Speaks next question.",
        "th": "เปิดเสียงคำถามข้อถัดไป"
      },
      {
        "c": "    oled.fill(0)",
        "en": "Clears scoreboard.",
        "th": "ล้างหน้าจอ"
      },
      {
        "c": "    oled.text(\"Q#\" + str(q) + (\" LOCK:P\"+str(win+1) if win>=0 else \" BUZZ IN!\"), 0, 2)",
        "en": "Top row: Question # & locked player!",
        "th": "บรรทัดบนโชว์เลขข้อและชื่อผู้ที่ชิงกดได้ก่อน"
      },
      {
        "c": "    oled.text(\" \".join(str(p) for p in pts), 4, 18); oled.show(); time.sleep_ms(10)",
        "en": "Bottom row: all 4 players' live scores!",
        "th": "บรรทัดล่างโชว์คะแนนสะสมของทั้ง 4 คนคู่กัน!"
      }
    ],
    "states": {
      "aTop": "HOST SPEAKING Q#3",
      "aScreen": "Q#3 BUZZ IN! | 10 20 0 10",
      "aEn": "8Ω Voice + Open Lockout",
      "aTh": "ลำโพงอ่านคำถาม • รอชิงกดปุ่ม!",
      "bTop": "P2 HIT FIRST (CYAN!)",
      "bScreen": "Q#3 LOCK:P2 | 10 30 0 10",
      "bEn": "Cyan Halo + +10 Points!",
      "bTh": "ล็อกทีม 2 สีฟ้า • ตอบถูกรับ +10 แต้ม!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice `df(0x16)` right when someone buzzes in early—just like TV's *Jeopardy!*, buzzing in mid-sentence stops the host from reading the rest of the clue so you have to finish it from memory!",
        "th": "เหมือนรายการเกมโชว์ทีวีจริงเลยค่ะ: ถ้ามั่นใจแล้วชิงกดปุ่มตั้งแต่พิธีกรยังพูดไม่จบ คำสั่ง `df(0x16)` จะตัดเสียงอ่านคำใบ้ที่เหลือทันที ต้องตอบจากความสามารถตัวเองล้วน ๆ ลุ้นสุด ๆ!"
      },
      {
        "color": "rose",
        "en": "2. Want big separate buttons for 4 corners of the table? Wire `4× Tactile Buttons (#03)` on long 20-cm jumper wires to `GP18..GP21`!",
        "th": "หากนั่งล้อมวง 4 มุมโต๊ะ สามารถแยกใช้ปุ่มกด `#03` ต่อสายจัมเปอร์ยาว 20 ซม. แจกให้ถือคนละปุ่มเข้าขา `GP18..GP21` แทนแป้นรวมได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Steal-the-Question Rule — If the first player misses (`Key 4`), lock ONLY that player out and let the remaining 3 buzz in to steal!",
        "th": "กติกาชิงขโมยแต้ม (Steal)! ถ้าคนแรกตอบผิด ล็อกเฉพาะคนนั้นแล้วเปิดให้อีก 3 คนที่เหลือแย่งกดตอบชิงคะแนน!"
      },
      {
        "color": "green",
        "en": "2. 5-Second Shot Clock (<span class=\"hl-en\">Box #05 Buzzer</span>) — Tick-tock a 5-second countdown on Halo LEDs `12 → 0` after buzzing in!",
        "th": "หลังกดชิงสิทธิ์ได้แล้ว วงแหวนไฟจะดับถอยหลัง 12 ดวงภายใน 5 วินาที บีบเวลาให้ต้องรีบตอบ!"
      },
      {
        "color": "amber",
        "en": "3. Champion Finale Track (`0099.mp3`) — Auto-play victory theme music as soon as any player reaches `50 points`!",
        "th": "ใครทำแต้มทะลุ 50 คะแนนคนแรก ลำโพงเปิดเพลงแชมเปี้ยนฉลองชัยชนะทันที!"
      }
    ]
  },
  {
    "id": "C-38",
    "level": "Complex",
    "coverPill": "UART Packet CRC Lab",
    "titleEn": "UART Packet Checksum & Bit-Error Detector Lab!",
    "titleTh": "ห้องแล็บจำลองแพ็กเก็ตข้อมูลเครือข่ายและตรวจจับบิตเพี้ยนด้วย Checksum!",
    "theme": "data-packet-crc-lab",
    "oledPreview": "PKT[A5|C2] -> CRC OK!",
    "callout": "CRC VERIFIED!",
    "introEn": "How do Wi-Fi, USB, SpaceX telemetry, and the Internet detect when lightning or electrical noise flips a `0` into a `1` on a wire? Build a live <span class=\"hl-en\">Network Integrity &amp; Bit-Error Injection Lab</span>! Turn <span class=\"hl-en\">Payload Knob (#04)</span> to stream `[SYNC, DATA, CRC8]` packets out `GP4 (TX)` → wire → `GP5 (RX)`, and hold <span class=\"hl-en\">Noise-Injector Button (#03)</span> to intentionally corrupt 1 bit in transit—watching your receiver catch 100% of corrupted frames in Crimson on <span class=\"hl-en\">8-LED Strip (#12)</span> &amp; <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "อินเทอร์เน็ต ดาวเทียมอวกาศ และสาย USB รู้ได้อย่างไรว่ามีคลื่นแม่เหล็กไฟฟ้ารบกวนจนบิตข้อมูลพลิกจาก `0` เป็น `1` ระหว่างเดินทาง? มาสร้าง <span class=\"hl-th\">ห้องแล็บจำลองแพ็กเก็ตเครือข่ายและตรวจจับข้อมูลเพี้ยน (CRC / Checksum Integrity Lab)</span>! หมุน <span class=\"hl-th\">ปุ่มหมุน (#04)</span> ส่งเฟรมข้อมูล `[หัวซิงก์, ข้อมูล, รหัสตรวจสอบ CRC]` วิ่งผ่านสาย `GP4 → GP5` และลองกด <span class=\"hl-th\">ปุ่มจำลองสัญญาณกวน (#03)</span> แกล้งพลิกบิตข้อมูลให้เพี้ยนกลางทาง ดูระบบปลายทางจับผิดแพ็กเก็ตเสียได้แม่นยำ 100% แสดงผลบน <span class=\"hl-th\">แถบไฟ 8 ดวง (#12)</span> และจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"Without a Checksum/CRC byte, a corrupted sensor packet reporting `250°C` instead of `25°C` could shut down a rocket! With `crc = (data * 31 ^ 0x5A) & 0xFF`, flipping ANY bit changes the expected hash so the receiver rejects bad data immediately!\"",
    "buddyTh": "\"ถ้าไม่มีไบต์ตรวจสอบความถูกต้อง (CRC/Checksum) ข้อมูลอุณหภูมิ `25°C` ที่ถูกคลื่นกวนเพี้ยนเป็น `250°C` อาจทำให้ระบบจรวดสั่งตัดเครื่องยนต์ผิดพลาด! แต่พอแนบรหัส `CRC` ไปท้ายซองจดหมายดิจิทัล แค่บิตพลิกไปเพียง 1 บิต ค่า CRC ที่คำนวณใหม่จะไม่ตรงกับท้ายซอง วงจรรับจะโยนข้อมูลเสียทิ้งทันที!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">4-Byte Framed Protocol</span> — Encapsulates `[0xAA_SYNC, SEQ, PAYLOAD, CRC8]` just like real telemetry links.",
        "th": "<span class=\"hl-th\">โครงสร้างเฟรมข้อมูลมาตรฐาน 4 ไบต์</span> ประกอบด้วยไบต์ซิงก์ ลำดับแพ็กเก็ต ข้อมูลจริง และรหัสตรวจทาน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">XOR Bit-Flip Fault Injection</span> — Pressing `#03` applies `wire_byte ^= 0x04` (flips bit 2) to prove error detection live!",
        "th": "<span class=\"hl-th\">การจำลองบิตเพี้ยนด้วย XOR Fault Injection</span> กดปุ่มแกล้งสลับบิตที่ 2 เพื่อพิสูจน์ว่าตัวรับตรวจจับได้จริงทุกครั้ง"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Packet-Loss &amp; Goodput Counter</span> — Tracks `OK` vs `ERR` packet history across 8 scrolling Green/Red LEDs!",
        "th": "<span class=\"hl-th\">แถบไฟประวัติคุณภาพสัญญาณ 8 แพ็กเก็ต</span> แพ็กเก็ตสมบูรณ์ติดไฟเขียว แพ็กเก็ตบิตเพี้ยนติดไฟแดงเห็นชัด!"
      }
    ],
    "parts": [
      "b01",
      "nano",
      "b02",
      "b04",
      "b03",
      "b11",
      "b12"
    ],
    "concept": {
      "inLabel": "Knob #4 + Noise #3",
      "inSub": "ข้อมูลจริง + ปุ่มกวนบิต",
      "mcuLabel": "[0xAA, seq, d, crc]",
      "mcuSub": "ส่ง GP4 → รับตรวจ GP5",
      "outLabel": "OLED + 8-Pkt LEDs",
      "outSub": "เขียว=ผ่าน / แดง=บิตเสีย!",
      "formula": "CRC = ((seq ^ data) * 31 ^ 0x5A) & 0xFF  •  Noise: data ^= 0x04"
    },
    "conceptEn": "Wire `GP4 (TX) → GP5 (RX)` directly on Pico (or route through your `Arduino Nano + 1kΩ/2kΩ` repeater board!)—even pulling the `GP4→GP5` wire loose mid-stream triggers instant framing/loss alerts!",
    "conceptTh": "ต่อสายสัญญาณจาก `GP4 (ภาคส่ง)` เข้า `GP5 (วงจรรับ)` บนบอร์ด (หรือต่อผ่านบอร์ด `Arduino Nano + 1kΩ/2kΩ` เป็นสถานีทวนสัญญาณก็ได้!) แม้ลองดึงสายไฟหลุดกลางอากาศ หน้าจอก็จะฟ้องสัญญาณขาดหายเหมือนระบบมอนิเตอร์เครือข่ายจริงเลย!",
    "gogglesEn": "If routing through Arduino Nano (5V), always pass Nano `TX → 1kΩ/2kΩ (#02) → GP5` and share `GND`!",
    "gogglesTh": "หากต่อพ่วงผ่านบอร์ด Arduino Nano (5V) อย่าลืมผ่านวงจรแบ่งแรงดัน `1kΩ + 2kΩ` (#02) ก่อนเข้าขา `GP5` พร้อมเชื่อม `GND` ร่วมกันนะคะ!",
    "sim": {
      "labelEn": "Inject Electrical Bit-Flip Errors On Serial Wire (0 = Clean, 1 = Noise!):",
      "labelTh": "ลองสลับสถานะสายสื่อสารระหว่าง สัญญาณสะอาด (0) กับ กดปุ่มปล่อยคลื่นกวนพลิกบิต (1):",
      "min": 0,
      "max": 1,
      "init": 0,
      "unit": "Noise",
      "cut": 1,
      "op": ">=",
      "btnA": "⚡ Hold Noise Injector! (Flip Bit 2)",
      "valA": 1,
      "btnB": "✅ Clean Shielded Wire (0 Errors)",
      "valB": 0,
      "alertTxt": "CRC MISMATCH DETECTED! Corrupted Packet Rejected • Red Error LED!",
      "safeTxt": "CRC-8 VERIFIED 100%! Payload Accepted • All 8 History LEDs Green!"
    },
    "hookupModules": [
      {
        "name": "KNOB #4 + NOISE #3",
        "pin": "GP26 & GP14",
        "picoPin": "GP14/26",
        "color": "#f59e0b"
      },
      {
        "name": "UART WIRE GP4→GP5",
        "pin": "TX:GP4 → RX:GP5",
        "picoPin": "GP4/GP5",
        "color": "#38bdf8"
      },
      {
        "name": "8-PKT LED#12+OLED",
        "pin": "GP28 & GP0/1",
        "picoPin": "GP0/1/28",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● PAYLOAD (#04) &amp; NOISE BUTTON (#03): Knob → <span class=\"pin-hl\">GP26</span> (`3V3`/GND) | Noise Button → <span class=\"pin-hl\">GP14</span> &amp; GND"
      },
      {
        "cls": "wire-line",
        "txt": "● DATA LINK: Jumper <span class=\"pin-hl\">GP4 (UART1 TX)</span> → <span class=\"pin-hl\">GP5 (UART1 RX)</span> (or via Arduino Nano repeater + 1kΩ/2kΩ!)"
      },
      {
        "cls": "wire-green",
        "txt": "● PACKET ANALYZER (#12 &amp; #11): 8-LED Strip → <span class=\"pin-hl\">GP28</span> (`VBUS`/GND) | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 8-Bit Checksum Mask",
        "qEn": "Mask our hash calculation `((seq ^ d) * 31 ^ 0x5A) & ...` so `crc8()` always fits inside one unsigned byte (`0..255` = `0xFF`):",
        "qTh": "ครอบผลลัพธ์ฟังก์ชัน `crc8()` ด้วย `& ...` เพื่อให้รหัสตรวจสอบมีขนาดพอดี 1 ไบต์ (`0..255` หรือ `0xFF`) เสมอ:",
        "opts": [
          {
            "v": "0xFF",
            "lbl": "0xFF",
            "ok": true,
            "en": "Essential byte-framing! & 0xFF guarantees bytes([...]) never crashes with ValueError > 255!",
            "th": "สำคัญมากในงานเขียนโปรโตคอลค่ะ! & 0xFF ตัดให้เหลือ 8 บิตพอดี ไม่เกิด ValueError ตอนแพ็กใส่ bytes()"
          },
          {
            "v": "0x00",
            "lbl": "0x00",
            "ok": false,
            "en": "& 0x00 forces every checksum to 0, blinding the error detector!",
            "th": "& 0x00 ค่า CRC จะกลายเป็น 0 ทุกซอง ตรวจจับบิตเพี้ยนไม่ได้เลยค่ะ"
          },
          {
            "v": "0xFFFF",
            "lbl": "0xFFFF",
            "ok": false,
            "en": "0xFFFF is 16-bit (up to 65535), which crashes bytes([...])!",
            "th": "0xFFFF กว้าง 2 ไบต์ จะทำให้คำสั่ง bytes() พังทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Inject 1-Bit Wire Corruption",
        "qEn": "When Noise Button `#03` is held (`noise.value() == 0`), flip bit 2 (`0b00000100 = 0x04`) of `wire_d` using XOR `wire_d ^= ...`:",
        "qTh": "เมื่อกดปุ่มจำลองสัญญาณรบกวน ให้แกล้งพลิกบิตที่ 2 ของข้อมูลกลางทางด้วย `wire_d ^= ...` (`0x04`):",
        "opts": [
          {
            "v": "0x04",
            "lbl": "0x04",
            "ok": true,
            "en": "ZAP! Flipping 1 single bit changes wire_d after CRC was computed—simulating real electromagnetic interference!",
            "th": "เปรี๊ยะ! พลิกบิตเดียวหลังจากผนึกซอง CRC แล้ว จำลองคลื่นรบกวนสายสื่อสารของจริงเป๊ะ"
          },
          {
            "v": "0x00",
            "lbl": "0x00",
            "ok": false,
            "en": "XOR 0x00 changes zero bits—no error is injected!",
            "th": "^= 0x00 บิตจะไม่เปลี่ยนเลย จำลองสัญญาณเพี้ยนไม่ได้ค่ะ"
          },
          {
            "v": "9999",
            "lbl": "9999",
            "ok": false,
            "en": "9999 overflows an 8-bit byte!",
            "th": "9999 เกินขนาด 1 ไบต์ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Receiver Integrity Check",
        "qEn": "Accept the received payload ONLY when freshly recomputed `crc8(r_seq, r_d)` equals the packet's received `r_crc` (`if crc8(r_seq, r_d) ... r_crc:`):",
        "qTh": "วงจรรับจะยอมรับข้อมูลเฉพาะเมื่อค่า `crc8` ที่คำนวณทวนใหม่ *เท่ากับ* ค่า `r_crc` ท้ายซอง (`... r_crc`):",
        "opts": [
          {
            "v": "==",
            "lbl": "== r_crc",
            "ok": true,
            "en": "100% integrity verified! Matching hashes prove the payload survived transit untouched!",
            "th": "ถูกต้องค่ะ! เมื่อคำนวณทวนแล้วตรงกับท้ายซอง == r_crc ยืนยันว่าข้อมูลสะอาดปลอดภัย 100%"
          },
          {
            "v": "!=",
            "lbl": "!= r_crc",
            "ok": false,
            "en": "!= accepts ONLY corrupted garbage and rejects every clean packet!",
            "th": "!= จะกลายเป็นรับเฉพาะข้อมูลที่พังและทิ้งข้อมูลที่ดีทั้งหมดค่ะ!"
          },
          {
            "v": ">",
            "lbl": "> r_crc",
            "ok": false,
            "en": "Checksum comparison requires exact equality ==!",
            "th": "การตรวจรหัส Checksum ต้องเทียบเท่ากันเป๊ะ == เท่านั้นค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, UART, I2C",
        "en": "Imports Pin, ADC payload knob, UART1 link, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ปุ่มหมุนข้อมูล ADC, พอร์ต UART1 และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 8-LED packet history bar, and timer.",
        "th": "นำเข้าจอภาพ แถบไฟประวัติแพ็กเก็ต 8 ดวง และเวลา"
      },
      {
        "c": "uart = UART(1, baudrate=38400, tx=Pin(4), rx=Pin(5))",
        "en": "High-speed 38.4 kbps packet bus on GP4 → GP5.",
        "th": "เปิดบัสสื่อสารความเร็ว 38,400 bps จากขา GP4 ไปยัง GP5"
      },
      {
        "c": "pot = ADC(26); noise = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "Payload sensor GP26 and Bit-Error Injector button GP14.",
        "th": "เซนเซอร์ข้อมูลต้นทางที่ GP26 และปุ่มปล่อยคลื่นกวนที่ GP14"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "8-packet scrolling Green/Red health strip on GP28.",
        "th": "แถบไฟแสดงสุขภาพ 8 แพ็กเก็ตล่าสุดที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Protocol analyzer screen.",
        "th": "หน้าจอวิเคราะห์โปรโตคอลเครือข่าย"
      },
      {
        "c": "def crc8(sq, d): return (((sq ^ d) * 31) ^ 0x5A) & {{1}}",
        "en": "Computes 8-bit integrity hash (0x00..0xFF)!",
        "th": "ฟังก์ชันคำนวณรหัสตรวจสอบความถูกต้อง 8 บิต!",
        "cp": "cp1"
      },
      {
        "c": "hist = [(0,0,0)]*8; seq = 0; ok_n = 0; err_n = 0; safe_val = 0",
        "en": "Counters for clean vs corrupted packets + last valid value.",
        "th": "ตัวแปรนับยอดแพ็กเก็ตดี แพ็กเก็ตเสีย และค่าปลอดภัยล่าสุด"
      },
      {
        "c": "while True:",
        "en": "Packet transmit → wire noise → CRC verify loop!",
        "th": "ลูปส่งแพ็กเก็ต → จำลองคลื่นกวน → ตรวจทาน CRC!"
      },
      {
        "c": "    seq = (seq + 1) & 0xFF; d = pot.read_u16() >> 8; tag = crc8(seq, d)",
        "en": "Builds clean 8-bit payload d & seals true CRC tag!",
        "th": "อ่านข้อมูลจริง d และผนึกรหัส CRC ต้นทางไว้ท้ายซอง"
      },
      {
        "c": "    wire_d = d",
        "en": "Byte entering the physical wire.",
        "th": "ข้อมูลเริ่มเดินทางเข้าสู่สายส่ง"
      },
      {
        "c": "    if noise.value() == 0: wire_d ^= {{2}}",
        "en": "NOISE BUTTON HELD! Flips bit 2 in transit without updating tag!",
        "th": "กดปุ่มกวนสัญญาณ! แอบพลิกบิตที่ 2 กลางทางโดย CRC ยังเป็นค่าเดิม!",
        "cp": "cp2"
      },
      {
        "c": "    uart.write(bytes([0xAA, seq, wire_d, tag])); time.sleep_ms(20)",
        "en": "Transmits 4-byte [SYNC, SEQ, DATA, CRC] frame over wire!",
        "th": "ส่งเฟรมข้อมูล 4 ไบต์วิ่งผ่านสาย GP4 → GP5!"
      },
      {
        "c": "    pkt = uart.read(4) if uart.any() >= 4 else b\"\"",
        "en": "Receiver reads incoming 4-byte frame.",
        "th": "ฝั่งรับอ่านเฟรมข้อมูล 4 ไบต์จากสาย"
      },
      {
        "c": "    if len(pkt) == 4 and pkt[0] == 0xAA:",
        "en": "Valid sync header 0xAA aligned.",
        "th": "พบหัวซองซิงก์ 0xAA ครบ 4 ไบต์"
      },
      {
        "c": "        if crc8(pkt[1], pkt[2]) {{3}} pkt[3]:",
        "en": "Recomputes CRC on received byte & verifies match!",
        "th": "คำนวณ CRC ทวนใหม่เทียบกับท้ายซองว่าตรงกันหรือไม่!",
        "cp": "cp3"
      },
      {
        "c": "            ok_n += 1; safe_val = pkt[2]; col = (0, 80, 20)",
        "en": "CRC PASS! Updates safe_val & logs Emerald LED!",
        "th": "CRC ผ่าน! ยอมรับค่าใหม่เข้าใช้งานและบันทึกไฟสีเขียว!"
      },
      {
        "c": "        else: err_n += 1; col = (95, 0, 10)",
        "en": "CRC MISMATCH! Rejects corrupted byte & logs Crimson LED!",
        "th": "จับได้ว่าบิตเพี้ยน! โยนข้อมูลเสียทิ้ง คงค่าปลอดภัยเดิมไว้ และขึ้นไฟแดง!"
      },
      {
        "c": "    else: err_n += 1; col = (90, 45, 0); uart.read()",
        "en": "Wire unplugged / framing lost → Amber warning!",
        "th": "สายหลุดหรือข้อมูลขาดหาย → ขึ้นไฟสีส้มเตือนสายสัญญาณขาด!"
      },
      {
        "c": "    hist = hist[1:] + [col]",
        "en": "Scrolls 8-LED packet health timeline.",
        "th": "เลื่อนแถบไฟประวัติคุณภาพสัญญาณ 8 ซองล่าสุด"
      },
      {
        "c": "    for i in range(8): strip[i] = hist[i]",
        "en": "Copies timeline to strip.",
        "th": "อัปเดตสีหลอดไฟทั้ง 8 ดวง"
      },
      {
        "c": "    strip.write(); oled.fill(0)",
        "en": "Shows strip & clears OLED.",
        "th": "แสดงแถบไฟและล้างจอ"
      },
      {
        "c": "    oled.text(\"OK:\" + str(ok_n) + \" ERR:\" + str(err_n), 2, 2)",
        "en": "Row 1: Good packets vs Rejected bad packets.",
        "th": "บรรทัดบนโชว์ยอดซองข้อมูลดีเทียบกับซองบิตเพี้ยนที่ถูกสกัดไว้"
      },
      {
        "c": "    oled.text(\"SAFE VAL: \" + str(safe_val), 2, 18); oled.show(); time.sleep_ms(140)",
        "en": "Row 2: Notice SAFE VAL never glitches even while holding Noise!",
        "th": "บรรทัดล่างโชว์ข้อมูลปลอดภัย (สังเกตว่าค่าไม่เพี้ยนเลยแม้กดปุ่มกวนค้างไว้!)"
      }
    ],
    "states": {
      "aTop": "CLEAN WIRE STREAM",
      "aScreen": "OK:84 ERR:0 | SAFE VAL: 192",
      "aEn": "8 Emerald Packet LEDs",
      "aTh": "สายสะอาด • ไฟเขียว 8 ดวง ข้อมูลอัปเดตสด",
      "bTop": "NOISE HELD / WIRE PULLED!",
      "bScreen": "OK:84 ERR:12 | SAFE VAL: 192",
      "bEn": "Bad Frames Caught • Zero Glitch!",
      "bTh": "จับบิตเพี้ยนขึ้นไฟแดง • ค่าปลอดภัยไม่รวน!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Try THIS experiment: hold down Noise Button `#03` while twisting Knob `#04` wildly—notice `ERR:` climbs and the LEDs turn Red, while `SAFE VAL:` holds rock-steady refusing to accept corrupted numbers until you release Noise!",
        "th": "การทดลองสุดว้าว: ลองกดปุ่มกวนสัญญาณ `#03` ค้างไว้พร้อมกับหมุนปุ่ม `#04` ไปมา จะเห็นยอด `ERR:` พุ่งและไฟเปลี่ยนเป็นสีแดง โดยค่า `SAFE VAL:` จะไม่ยอมรับตัวเลขเพี้ยนเข้าไปเลยจนกว่าจะปล่อยปุ่มกวน!"
      },
      {
        "color": "rose",
        "en": "2. Also try pulling the `GP4 → GP5` jumper wire out for 2 seconds—watch Amber framing-loss LEDs appear, then recover automatically the instant you plug it back in!",
        "th": "ลองดึงสายไฟ `GP4 → GP5` ออกกลางอากาศ 2 วินาที ไฟจะเปลี่ยนเป็นสีส้มฟ้องสายขาด และพอกลับมาเสียบใหม่ ระบบจะซิงก์ `0xAA` ฟื้นตัวเองเป็นไฟเขียวอัตโนมัติทันที!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Hamming Single-Bit Error CORRECTION (`ECC`) — Add 3 Hamming parity bits so the receiver doesn't just *detect* the flipped bit—it *repairs* it back to the right number automatically!",
        "th": "อัปเกรดเป็นรหัสแฮมมิง (Hamming ECC) แบบในแรมดาวเทียมอวกาศ ไม่แค่ตรวจจับบิตผิด แต่ซ่อมบิตที่เพี้ยนให้กลับมาถูกต้องเองอัตโนมัติ!"
      },
      {
        "color": "green",
        "en": "2. Automatic Repeat Request (`ARQ` Retransmit) — Send `\"NAK\"` back from RX to TX when CRC fails so TX resends the lost packet!",
        "th": "ทำโปรโตคอลตอบกลับขอให้ส่งซ้ำ (ARQ) เหมือน TCP/IP บนอินเทอร์เน็ต!"
      },
      {
        "color": "amber",
        "en": "3. Long-Cable Baud Stress Test — Ramp baudrate `9600 → 115200 → 921600 → 2000000` over chained jumper wires to measure real bit-error rates!",
        "th": "เร่งความเร็วส่งข้อมูลทะลุ 1–2 ล้านบิตต่อวินาทีเพื่อทดสอบขีดจำกัดความเร็วสูงสุดของสายไฟจริง!"
      }
    ]
  },
  {
    "id": "C-39",
    "level": "Complex",
    "coverPill": "Autonomous Delivery Bot",
    "titleEn": "Dual-Sensor Autonomous Delivery AGV Robot!",
    "titleTh": "หุ่นยนต์ขนส่งพัสดุอัจฉริยะ ผสานเกาะเส้น IR + เบรกกันชนโซนาร์ + จอดป้ายส่งของ!",
    "theme": "autonomous-delivery-bot",
    "oledPreview": "AGV: DELIVERING -> OK!",
    "callout": "PARCEL READY!",
    "introEn": "Fuse TWO autonomous robotics skills into an Amazon-warehouse <span class=\"hl-en\">Smart Parcel Delivery AGV</span>! Your <span class=\"hl-en\">Dual-360°-Servo Rover</span> tracks a black-tape route using downward <span class=\"hl-en\">Floor IR (#10)</span> while forward <span class=\"hl-en\">HC-SR04 Collision Sonar (#13)</span> watches the aisle ahead—if a person steps in front (`< 16 cm`), it brakes politely &amp; chimes `\"Excuse me!\"` (<span class=\"hl-en\">#05</span>), resuming delivery automatically as soon as the aisle clears!",
    "introTh": "หลอมรวมสุดยอดทักษะหุ่นยนต์อัตโนมัติ 2 ระบบเข้าด้วยกันเป็น <span class=\"hl-th\">หุ่นยนต์ขนส่งพัสดุในคลังสินค้าอัจฉริยะ (Smart Warehouse Delivery AGV)</span>! รถ <span class=\"hl-th\">เซอร์โวล้อคู่ 360°</span> ใช้ <span class=\"hl-th\">เซนเซอร์ IR ใต้ท้องรถ (#10)</span> วิ่งเลี้ยวเกาะเส้นทางเทปดำไปส่งกล่องของขวัญบนหลังรถ พร้อมใช้ <span class=\"hl-th\">โซนาร์กันชนด้านหน้า (#13)</span> สแกนทางเดินตลอดเวลา หากมีคนหรือสิ่งของขวางทางในระยะ `< 16 ซม.` หุ่นจะแตะเบรกหยุดนิ่งพร้อมส่งเสียงเตือนสุภาพ (<span class=\"hl-th\">#05</span>) แล้วออกตัววิ่งส่งของต่อเองทันทีที่ทางโล่ง!",
    "buddyEn": "\"Real factory AGVs layer Safety Arbitration (Subsumption Architecture by MIT's Rodney Brooks): Layer 0 `COLLISION_BRAKE` ALWAYS overrides Layer 1 `LINE_FOLLOW`, keeping humans & cargo 100% safe!\"",
    "buddyTh": "\"หุ่นยนต์โรงงานจริงใช้สถาปัตยกรรมลำดับชั้นความปลอดภัย (Subsumption Architecture ของ MIT): ชั้นที่ 0 `เบรกป้องกันการชน` จะมีสิทธิ์สูงสุดเหนือชั้นที่ 1 `การวิ่งเกาะเส้นทาง` เสมอ ทำให้ขนของร่วมกับมนุษย์ได้อย่างปลอดภัย 100%!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Subsumption Safety Arbitration</span> — Forward Sonar obstacle brake (`d < 16 cm`) preempts floor line-tracking cleanly.",
        "th": "<span class=\"hl-th\">สถาปัตยกรรมจัดลำดับความสำคัญเซนเซอร์</span> ระบบเบรกโซนาร์มีอำนาจตัดกำลังล้อเหนือระบบเดินตามเส้นทันที"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Auto-Resume Cruise Recovery</span> — Smoothly resumes edge-following the moment the obstacle steps out of the aisle!",
        "th": "<span class=\"hl-th\">การออกตัวเดินทางต่ออัตโนมัติ</span> พอคนหลีกทางให้ปุ๊บ หุ่นยนต์เดินหน้าเกาะเส้นไปส่งของต่อโดยไม่ต้องกดปุ่มใหม่"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Timed Delivery Station Unload</span> — Pauses every lap milestone to play a parcel-arrival melody so you can pick up your snack!",
        "th": "<span class=\"hl-th\">ระบบจอดป้ายสถานีส่งพัสดุ</span> หยุดจอดที่สถานีปลายทางพร้อมบรรเลงเพลงแจ้งผู้รับให้หยิบขนมจากถาดหลังรถ!"
      }
    ],
    "parts": [
      "b01",
      "servo2",
      "b10",
      "b13",
      "b02",
      "b05",
      "b11",
      "b16",
      "craft"
    ],
    "concept": {
      "inLabel": "Sonar#13 + Floor IR#10",
      "inSub": "สแกนหน้า + ก้มเกาะเส้น",
      "mcuLabel": "Subsumption Arbiter",
      "mcuSub": "ขวาง=เบรก! โล่ง=เกาะเส้น",
      "outLabel": "2× Wheels+Chime+OLED",
      "outSub": "วิ่งส่งขนมถึงโต๊ะปลอดภัย!",
      "formula": "Priority 1: d < 16cm → Brake + Chime  •  Priority 2: Follow Tape Edge!"
    },
    "conceptEn": "Fold a shallow cardboard cargo tray on top of your rover chassis so it can carry a wrapped cookie or note along a tape highway from one desk to another!",
    "conceptTh": "พับกล่องกระดาษเล็ก ๆ เป็นกระบะบรรทุกพัสดุวางบนหลังรถ ลองวางคุกกี้ห่อหรือโน้ตข้อความให้หุ่นยนต์วิ่งไปส่งตามเส้นเทปดำจากฝั่งหนึ่งของห้องไปหาอีกคนดูสิ!",
    "gogglesEn": "Power `VSYS`, HC-SR04 `VCC`, and BOTH wheel servos from `Box #16 (4×AA + 1N4002)` and include `1kΩ + 2kΩ` (#02) on `Echo → GP3`!",
    "gogglesTh": "ใช้ไฟจากรางถ่าน `Box #16 + ไดโอด 1N4002` เลี้ยงระบบขับเคลื่อนและโซนาร์ พร้อมต่อตัวต้านทาน `1kΩ + 2kΩ` ที่สาย `Echo → GP3` ทุกครั้งค่ะ!",
    "sim": {
      "labelEn": "Step Obstacle Distance Into AGV Delivery Aisle (5 – 50 cm):",
      "labelTh": "ลองยื่นมือไปขวางทางเดินหน้าหุ่นยนต์ส่งพัสดุ (ใกล้กว่า 16 ซม. = เบรกฉุกเฉินอัตโนมัติ!):",
      "min": 5,
      "max": 50,
      "init": 11,
      "unit": "cm",
      "cut": 16,
      "op": "<",
      "btnA": "🚧 Pedestrian In Aisle! (10 cm → BRAKE!)",
      "valA": 10,
      "btnB": "🛣️ Clear Factory Aisle (42 cm → DELIVER)",
      "valB": 42,
      "alertTxt": "OBSTACLE < 16 cm! Safety Layer Overrides Wheels → Polite Brake Chime!",
      "safeTxt": "Aisle Clear (>= 16 cm) • Floor IR Tracking Delivery Route Smoothly!"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/ALL",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "SONAR#13 + IR#10",
        "pin": "GP2/3 & GP18",
        "picoPin": "GP2/3/18",
        "color": "#0284c7"
      },
      {
        "name": "WHEELS+BUZ+OLED",
        "pin": "GP16,17,15,0/1",
        "picoPin": "GP0/1/15..17",
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● AGV POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Sonar VCC &amp; Both Wheel Servos"
      },
      {
        "cls": "wire-line",
        "txt": "● DUAL SENSORS: Front Sonar Trig → <span class=\"pin-hl\">GP2</span>, Echo → 1kΩ/2kΩ → <span class=\"pin-hl\">GP3</span> | Downward Floor IR (#10) → <span class=\"pin-hl\">GP18</span> (`3V3`)"
      },
      {
        "cls": "wire-green",
        "txt": "● DRIVE, HORN (#05) &amp; OLED (#11): Left → <span class=\"pin-hl\">GP16</span>, Right → <span class=\"pin-hl\">GP17</span> | Buzzer → <span class=\"pin-hl\">GP15</span> | OLED → <span class=\"pin-hl\">GP0/GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Priority-0 Obstacle Brake",
        "qEn": "Trigger immediate emergency braking (`wL = 1500000, wR = 1500000`) whenever forward sonar distance `d < ...` (`16` cm):",
        "qTh": "สั่งเบรกหยุดล้อคู่ทันทีเมื่อโซนาร์ด้านหน้าพบคนหรือสิ่งกีดขวางเข้ามาใกล้กว่า `16` ซม. (`if d < ...:`):",
        "opts": [
          {
            "v": "16",
            "lbl": "16",
            "ok": true,
            "en": "Safe 16-cm cushion! Stops smoothly with room to spare and never spills the cargo!",
            "th": "ระยะเบรกนุ่มนวลปลอดภัยค่ะ! หยุดห่าง 16 ซม. ขนมบนหลังรถไม่หกหล่นและไม่ชนคน"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "d is never < 0, disabling collision avoidance completely!",
            "th": "< 0 ระบบกันชนจะไม่ทำงานเลยค่ะ!"
          },
          {
            "v": "400",
            "lbl": "400",
            "ok": false,
            "en": "< 400 brakes on distant room walls 4 meters away and never moves!",
            "th": "400 ซม. หุ่นจะจอดนิ่งไม่ยอมออกตัวเลยเพราะเห็นกำแพงห้องค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Emergency Brake Neutral Pulse",
        "qEn": "When an obstacle blocks the aisle, command both 360° wheel servos to stop still using `...` nanoseconds (`1.5 ms`):",
        "qTh": "ในจังหวะเบรกกันชน ต้องส่งพัลส์หยุดนิ่งกี่นาโนวินาทีเข้ามอเตอร์ล้อซ้ายและล้อขวา?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Dead stop! Both wheels lock at 1,500,000 ns until the pedestrian steps aside!",
            "th": "จอดสนิทค่ะ! 1500000 ns หยุดล้อทั้งสองข้างรอจนกว่าทางข้างหน้าจะโล่ง"
          },
          {
            "v": "1900000",
            "lbl": "1900000",
            "ok": false,
            "en": "1900000 ns spins full speed into the obstacle!",
            "th": "1900000 ns ล้อจะหมุนพุ่งชนแทนการเบรกค่ะ!"
          },
          {
            "v": "1100000",
            "lbl": "1100000",
            "ok": false,
            "en": "1100000 ns reverses off the tape track!",
            "th": "1100000 ns รถจะถอยหลังหลุดออกจากเส้นเทปค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Scheduled Station Stop",
        "qEn": "Every `180` driving steps (`~6 seconds` down the tape highway, `if ticks >= ...:`), pause 3 seconds at the delivery station with an arrival chime!",
        "qTh": "เมื่อวิ่งเกาะเส้นสะสมครบ `180` ก้าว (`~6 วินาที` ถึงป้ายสถานีปลายทาง `if ticks >= ...:`) ให้จอดส่งพัสดุ 3 วินาที:",
        "opts": [
          {
            "v": "180",
            "lbl": "180",
            "ok": true,
            "en": "Parcel delivered! Notice ticks ONLY increments while rolling (not while waiting at crosswalks), so distance stays consistent!",
            "th": "ฉลาดมากค่ะ! นับเฉพาะก้าวที่ล้อหมุนจริง (ไม่นับตอนจอดรอคนข้ามทาง) ทำให้จอดตรงป้ายสถานีแม่นยำ!"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 stops after 30 milliseconds of rolling!",
            "th": "1 แค่ขยับนิดเดียวก็จอดป้ายตลอดทางเลยค่ะ"
          },
          {
            "v": "-10",
            "lbl": "-10",
            "ok": false,
            "en": "ticks >= -10 is always True!",
            "th": "-10 จะจอดค้างตั้งแต่วินาทีแรกค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C, time_pulse_us",
        "en": "Imports Pin, PWM wheels & horn, I2C OLED, and sonar timer.",
        "th": "ดึงคำสั่งขา Pin, ล้อคู่และแตร PWM, จอ I2C และตัวจับเวลาโซนาร์"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED telemetry driver and clock.",
        "th": "นำเข้าจอภาพและเวลา"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN); ir = Pin(18, Pin.IN)",
        "en": "Forward sonar GP2/3 + Downward floor IR GP18!",
        "th": "โซนาร์สแกนทางเดินหน้า GP2/3 คู่กับ IR เกาะเส้นใต้ท้องรถ GP18!"
      },
      {
        "c": "wL = PWM(Pin(16)); wR = PWM(Pin(17)); wL.freq(50); wR.freq(50); buz = PWM(Pin(15))",
        "en": "Left/Right wheels GP16/17 and polite horn GP15.",
        "th": "ล้อซ้าย-ขวา GP16/17 และลำโพงแจ้งเตือน GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "AGV fleet HUD.",
        "th": "หน้าจอสถานะหุ่นยนต์ขนส่ง"
      },
      {
        "c": "time.sleep_ms(1800); ticks = 0; d = 99",
        "en": "1.8s setup grace period on tape edge.",
        "th": "ให้เวลา 1.8 วินาทีวางหัวรถบนขอบเส้นเทปดำ"
      },
      {
        "c": "while True:",
        "en": "Subsumption autonomous delivery loop!",
        "th": "ลูปผสานเซนเซอร์ขนส่งพัสดุอัจฉริยะ!"
      },
      {
        "c": "    if ticks % 3 == 0:",
        "en": "Pings forward obstacle sonar ~12 times/sec.",
        "th": "ยิงโซนาร์ตรวจสิ่งกีดขวางข้างหน้า 12 ครั้งต่อวินาที"
      },
      {
        "c": "        trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "10 µs sonar trigger.",
        "th": "ส่งคลื่นอัลตราโซนิก"
      },
      {
        "c": "        t = time_pulse_us(echo, 1, 9000); d = 99 if t < 0 else int((t*0.0343)/2)",
        "en": "Fast 1.5m range check.",
        "th": "คำนวณระยะสิ่งกีดขวางเป็นซม."
      },
      {
        "c": "    if d < {{1}}:",
        "en": "LAYER 0 SAFETY: Obstacle < 16 cm → EMERGENCY BRAKE!",
        "th": "ชั้นความปลอดภัยสูงสุด: พบคนขวาง < 16 ซม. → เบรกหยุดทันที!",
        "cp": "cp1"
      },
      {
        "c": "        wL.duty_ns({{2}}); wR.duty_ns({{2}})",
        "en": "Locks both wheels at neutral 1,500,000 ns!",
        "th": "หยุดล้อทั้งสองข้างนิ่งสนิท!",
        "cp": "cp2"
      },
      {
        "c": "        oled.fill(0); oled.text(\"AISLE BLOCKED!\", 6, 2); oled.text(\"WAIT: \" + str(d) + \" cm\", 6, 18); oled.show()",
        "en": "Alerts pedestrian on screen.",
        "th": "แจ้งเตือนสิ่งกีดขวางบนหน้าจอ"
      },
      {
        "c": "        buz.freq(1150); buz.duty_u16(18000); time.sleep_ms(90); buz.duty_u16(0); time.sleep_ms(160); continue",
        "en": "Polite beep-beep & waits without advancing delivery ticks!",
        "th": "ส่งเสียงปิ๊บขอทางสุภาพ และไม่บวกตัวนับระยะทางระหว่างจอดรอ!"
      },
      {
        "c": "    if ir.value() == 1: wL.duty_ns(1550000); wR.duty_ns(1300000)",
        "en": "LAYER 1 NAVIGATION: On black tape → smooth Left arc.",
        "th": "ชั้นนำทาง: เหยียบเส้นเทปดำ → เลี้ยวโค้งซ้ายเกาะขอบ"
      },
      {
        "c": "    else: wL.duty_ns(1700000); wR.duty_ns(1450000)",
        "en": "Over white floor → smooth Right arc back onto tape.",
        "th": "ออกพื้นขาว → เลี้ยวโค้งขวากลับเข้าหาเส้น"
      },
      {
        "c": "    ticks += 1",
        "en": "Counts true rolling progress toward station!",
        "th": "นับระยะก้าวที่วิ่งไปข้างหน้าจริง"
      },
      {
        "c": "    if ticks >= {{3}}:",
        "en": "STATION REACHED (180 steps)! Park 3s for parcel pickup!",
        "th": "ถึงป้ายสถานีปลายทาง! จอดพัก 3 วินาทีให้ผู้รับหยิบพัสดุ!",
        "cp": "cp3"
      },
      {
        "c": "        wL.duty_ns(1500000); wR.duty_ns(1500000); ticks = 0",
        "en": "Parks smoothly at station.",
        "th": "จอดนิ่งหน้าสถานีและรีเซ็ตรอบใหม่"
      },
      {
        "c": "        oled.fill(0); oled.text(\"STATION ARRIVED!\", 0, 2); oled.text(\"TAKE PARCEL :)\", 6, 18); oled.show()",
        "en": "Friendly pickup message!",
        "th": "ขึ้นข้อความเชิญหยิบพัสดุ :)"
      },
      {
        "c": "        for f in (784,988,1175,1568): buz.freq(f); buz.duty_u16(20000); time.sleep_ms(110)",
        "en": "Plays 4-note delivery arrival jingle!",
        "th": "บรรเลงดนตรีส่งพัสดุถึงที่หมาย 4 โน้ต"
      },
      {
        "c": "        buz.duty_u16(0); time.sleep_ms(2600)",
        "en": "Waits 2.6s for cargo unload before next run!",
        "th": "จอดรอให้หยิบของ 2.6 วินาทีก่อนออกเดินทางรอบต่อไป"
      },
      {
        "c": "    if ticks % 15 == 0:",
        "en": "Lightweight HUD update while rolling.",
        "th": "อัปเดตหน้าจอขณะวิ่งโดยไม่หน่วงการเลี้ยว"
      },
      {
        "c": "        oled.fill(0); oled.text(\"DELIVERING...\", 12, 2); oled.text(\"PROG: \" + str(ticks) + \"/180\", 8, 18); oled.show()",
        "en": "Shows route progress toward station!",
        "th": "แสดงความคืบหน้าระยะทางสู่สถานี!"
      },
      {
        "c": "    time.sleep_ms(25)",
        "en": "40 Hz dual-sensor loop.",
        "th": "รอบประมวลผล 2 เซนเซอร์เสถียรลื่นไหล"
      }
    ],
    "states": {
      "aTop": "HAND IN AISLE (11 cm)",
      "aScreen": "AISLE BLOCKED! | WAIT: 11cm",
      "aEn": "Brakes Still + Polite Beep",
      "aTh": "คนขวางทาง • เบรกนิ่มส่งเสียงขอทาง",
      "bTop": "REACHED 180/180 STEPS!",
      "bScreen": "STATION ARRIVED! TAKE PARCEL",
      "bEn": "4-Note Jingle + 3s Unload!",
      "bTh": "ถึงป้ายปลายทาง • จอดส่งขนมพร้อมเสียงเพลง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Look at line 14 (`continue`): when `d < 16` brakes for a pedestrian, `continue` skips `ticks += 1`—so waiting 10 seconds at a crosswalk NEVER tricks the robot into thinking it already reached the destination station!",
        "th": "จุดเฉียบคมของโค้ดในบรรทัด 14: คำสั่ง `continue` ทำให้ตอนที่รถเบรกรอคนขวางทาง ตัวนับระยะทาง `ticks` จะหยุดนับชั่วคราวด้วย รถจึงไม่หลงจอดก่อนถึงสถานีจริง!"
      },
      {
        "color": "rose",
        "en": "2. Adjust `180` (`{{3}}`) to match the exact step-length between Desk A and Desk B on your tape route!",
        "th": "ปรับเลข `180` ให้พอดีกับความยาวเส้นทางจากโต๊ะต้นทางไปถึงโต๊ะปลายทางในห้องของคุณได้เลยค่ะ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Cargo-Removed Departure (<span class=\"hl-en\">Box #06 LDR</span>) — Put LDR in the bottom of the cargo tray so the bot waits at the station until the recipient actually lifts the snack box off!",
        "th": "ติดเซนเซอร์แสง LDR ไว้ก้นกระบะหลังรถ หุ่นจะจอดรอที่สถานีจนกว่าผู้รับจะหยิบกล่องขนมออกไป (แสงส่องโดน LDR) แล้วจึงออกรถกลับฐานเอง!"
      },
      {
        "color": "green",
        "en": "2. Rotating Warning Beacon (<span class=\"hl-en\">Box #17 Ring</span>) — Spin an amber warehouse beacon while rolling and flash red while braked!",
        "th": "พ่วงวงแหวนไฟหมุนสีส้มเหมือนไฟไซเรนรถโฟล์คลิฟต์ในคลังสินค้าอัจฉริยะ!"
      },
      {
        "color": "amber",
        "en": "3. Voice Delivery Bot (<span class=\"hl-en\">Box #21 MP3</span>) — Announce *\"Special snack delivery has arrived!\"* over the 8Ω speaker!",
        "th": "ให้หุ่นยนต์พูดทักทายด้วยเสียงจริงเมื่อวิ่งส่งขนมมาถึงโต๊ะ!"
      }
    ]
  },
  {
    "id": "C-40",
    "level": "Complex",
    "coverPill": "#120 Grand Master OS",
    "titleEn": "Project #120: Grand Master 5-in-1 Maker Lab OS!",
    "titleTh": "โปรเจกต์ฉลองครบ 120: ระบบปฏิบัติการศูนย์รวมเครื่องมือวิศวกร 5-in-1!",
    "theme": "maker-master-console",
    "oledPreview": "OS[1/5] SONAR: 24 cm",
    "callout": "#120 MASTER OS!",
    "introEn": "Congratulations on reaching <span class=\"hl-en\">Project #120</span>! Combine your favorite flagship modules into ONE permanent <span class=\"hl-en\">Multi-App Embedded Operating System (\"MakerOS v1.0\")</span>! Flick <span class=\"hl-en\">Joystick (#14)</span> Left/Right to hot-switch live between <span class=\"hl-en\">5 Built-In Engineering Apps</span> without rebooting: `[1] Ultrasonic Tape Measure (#13)`, `[2] 12-LED Prism Halo (#17)`, `[3] 360° Servo Tester`, `[4] Joystick Synth Piano (#05)`, and `[5] Silicon Die Thermometer &amp; Voltmeter`—all rendered on <span class=\"hl-en\">OLED (#11)</span>!",
    "introTh": "ขอแสดงความยินดีที่เดินทางมาถึง <span class=\"hl-th\">โปรเจกต์สุดยอดลำดับที่ 120</span>! มารวมร่างอุปกรณ์ชิ้นเอกบนโต๊ะให้กลายเป็น <span class=\"hl-th\">ระบบปฏิบัติการเครื่องมือวิศวกรพกพา 5-in-1 (MakerOS v1.0)</span> ในโค้ดชุดเดียว! เพียงดัน <span class=\"hl-th\">จอยสติ๊ก (#14)</span> ซ้าย/ขวา เพื่อสลับแอปพลิเคชันทั้ง 5 โหมดสด ๆ โดยไม่ต้องรีบูตบอร์ด: `[1] ตลับเมตรโซนาร์ (#13)`, `[2] ไฟสตูดิโอวงแหวนสีรุ้ง (#17)`, `[3] เครื่องทดสอบมอเตอร์เซอร์โว`, `[4] ซินธิไซเซอร์ดนตรี (#05)` และ `[5] มอนิเตอร์อุณหภูมิชิปซิลิคอน` แสดงผลครบจบในหน้าจอ <span class=\"hl-th\">OLED (#11)</span>!",
    "buddyEn": "\"How do smartwatches, Nintendo Switch menus, and spacecraft computers run multiple apps on one microcontroller? A Non-Blocking Cooperative App Launcher (`app = 0..4`) where every app cleans up hardware smoothly on switch!\"",
    "buddyTh": "\"สมาร์ตวอทช์ เครื่องเกมพกพา และคอมพิวเตอร์ยานอวกาศรันหลายแอปในชิปตัวเดียวได้อย่างไร? คำตอบคือสถาปัตยกรรม App Dispatcher แบบไม่ค้างลูป (`app = 0..4`) ที่ส่งไม้ต่อฮาร์ดแวร์และเคลียร์เสียง/มอเตอร์ให้สะอาดทุกครั้งที่สลับหน้าจอ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">5-App Modular OS Architecture</span> — Dispatches `app` index `0..4` cleanly with hardware state cleanup on every switch.",
        "th": "<span class=\"hl-th\">สถาปัตยกรรมระบบปฏิบัติการสลับแอปโมดูลาร์</span> เปลี่ยนโหมดการทำงานทั้ง 5 แอปได้ทันทีพร้อมเคลียร์สถานะมอเตอร์และเสียง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">All-Bus Integration Showcase</span> — Harmonizes `I2C (OLED)`, `ADC (Stick + Silicon Temp)`, `PWM (Servo + Audio)`, `Time-of-Flight (Sonar)`, and `NeoPixel` in one firmware!",
        "th": "<span class=\"hl-th\">การผสานทุกบัสสัญญาณไว้ในเฟิร์มแวร์เดียว</span> ทำงานร่วมกันทั้ง I2C, ADC, PWM, Ultrasonic และ NeoPixel อย่างลงตัวไร้ขาชนกัน"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Permanent Benchtop Swiss-Army Tool</span> — Keep `MakerOS` saved as `main.py` to test new parts &amp; builds anytime!",
        "th": "<span class=\"hl-th\">เครื่องมืออเนกประสงค์ประจำโต๊ะประดิษฐ์</span> บันทึกไว้เป็น `main.py` เปิดสวิตช์ถ่านปุ๊บพร้อมใช้วัดระยะ เทสต์เซอร์โว และส่องไฟได้ทุกเมื่อ!"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "b11",
      "b17",
      "b13",
      "b02",
      "servo",
      "b05",
      "b16"
    ],
    "concept": {
      "inLabel": "Joystick #14 Nav",
      "inSub": "ซ้าย/ขวา=เปลี่ยนแอป 1..5",
      "mcuLabel": "MakerOS Dispatcher",
      "mcuSub": "รัน 5 แอปในเฟิร์มแวร์เดียว!",
      "outLabel": "OLED+Halo+Srv+Sonar",
      "outSub": "ศูนย์รวมเครื่องมือช่าง!",
      "formula": "1:Sonar • 2:Halo Lamp • 3:Servo Tester • 4:Synth • 5:Chip Temp"
    },
    "conceptEn": "Flick Joystick Left/Right to switch apps `[1/5] .. [5/5]`, and push Joystick Up/Down inside each app to control brightness, servo throttle, or musical scale notes!",
    "conceptTh": "ดันจอยสติ๊ก ซ้าย/ขวา เพื่อเลื่อนเปลี่ยนหน้าแอป `[1/5]` ถึง `[5/5]` และดันจอย ขึ้น/ลง เพื่อควบคุมฟังก์ชันข้างในแต่ละแอป เช่น ปรับสีไฟ ปรับความเร็วเทสต์เซอร์โว หรือบรรเลงตัวโน้ตดนตรี!",
    "gogglesEn": "Power `VSYS`, Sonar `VCC`, Ring `5V`, and your Servo test port from `Box #16 (4×AA + 1N4002)` + `1kΩ/2kΩ` divider on `GP3` for a 100% untethered pocket workstation!",
    "gogglesTh": "จ่ายไฟจากรางถ่าน `Box #16 + ไดโอด 1N4002` พร้อมตัวต้านทานแบ่งแรงดัน `1kΩ + 2kΩ` ที่ขา `GP3` จะได้เวิร์กสเตชันพกพาไร้สายที่สมบูรณ์แบบที่สุดบนโต๊ะทำงานค่ะ!",
    "sim": {
      "labelEn": "Flick Joystick Left / Right Across MakerOS Apps (App 1 – App 5):",
      "labelTh": "ลองโยกจอยสลับเลือกแอปพลิเคชันทั้ง 5 ในระบบปฏิบัติการ MakerOS (#120):",
      "min": 1,
      "max": 5,
      "init": 1,
      "unit": "App",
      "cut": 3,
      "op": ">=",
      "btnA": "⚙️ App #3 Servo Lab / #5 Silicon OS",
      "valA": 3,
      "btnB": "📏 App #1 Sonar / #2 Halo Studio",
      "valB": 1,
      "alertTxt": "APPS 3–5 ACTIVE! Servo PWM Tester • Joystick Synth • Silicon Die Telemetry!",
      "safeTxt": "APPS 1–2 ACTIVE! Live Ultrasonic Tape Measure • 12-LED Halo Studio!"
    },
    "hookupModules": [
      {
        "name": "4xAA #16+1N4002",
        "pin": "+5.3V → VSYS/ALL",
        "picoPin": "VSYS",
        "color": "#ef4444"
      },
      {
        "name": "JOY#14 + SONAR#13",
        "pin": "GP26/27 & GP2/3",
        "picoPin": "GP2/3/26/27",
        "color": "#0284c7"
      },
      {
        "name": "OLED+HALO+SRV+BUZ",
        "pin": "0/1, 28, 16, 15",
        "picoPin": "GP0/1/15/16/28",
        "color": "#fde047"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● WORKSTATION POWER (#16 + 1N4002): 4×AA (+6V) → 1N4002 → Red +Rail → <span class=\"pin-hl\">VSYS</span>, Sonar, Ring &amp; Servo Test Header"
      },
      {
        "cls": "wire-line",
        "txt": "● NAVIGATION (#14) &amp; SONAR (#13 + #02): Stick VRx/VRy → <span class=\"pin-hl\">GP26 / GP27</span> (`3V3`) | Trig → <span class=\"pin-hl\">GP2</span>, Echo → 1kΩ/2kΩ → <span class=\"pin-hl\">GP3</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● DISPLAY &amp; OUTPUTS: OLED → <span class=\"pin-hl\">GP0/1</span> | Halo (#17) → <span class=\"pin-hl\">GP28</span> | Servo Port → <span class=\"pin-hl\">GP16</span> | Synth (#05) → <span class=\"pin-hl\">GP15</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Wrap 5 MakerOS Apps",
        "qEn": "Wrap `app = (app + nav) % ...` so flicking Left (`-1`) or Right (`+1`) cycles seamlessly across all `5` built-in apps (`0..4`):",
        "qTh": "วนลำดับหน้าแอป `app = (app + nav) % ...` ให้เลื่อนซ้าย-ขวาครบรอบทั้ง `5` แอปพลิเคชัน (`0..4`) อย่างลื่นไหล:",
        "opts": [
          {
            "v": "5",
            "lbl": "5",
            "ok": true,
            "en": "Seamless OS launcher! Python's % 5 wraps both 4 + 1 → 0 AND 0 - 1 → 4 cleanly!",
            "th": "ลื่นไหลเหมือนสมาร์ตวอทช์เลยค่ะ! % 5 ใน Python รองรับการวนครบรอบทั้งขาบวกไปขวาและขาลบย้อนซ้ายอัตโนมัติ"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "% 1 traps you inside App 0 forever!",
            "th": "% 1 จะติดอยู่แค่แอปแรกแอปเดียวค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "% 0 crashes the OS with ZeroDivisionError!",
            "th": "% 0 ระบบปฏิบัติการจะแครชทันทีค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Clean Hardware Handover",
        "qEn": "Whenever switching away from Servo Tester or Synth, safely park `srv.duty_ns(...)` (`1,500,000` ns) and `buz.duty_u16(0)` so motors/tones never run orphaned in the background!",
        "qTh": "ทุกครั้งที่กดสลับหน้าไปแอปอื่น ต้องสั่งเบรกพอร์ตเซอร์โวที่ `...` นาโนวินาที เพื่อไม่ให้มอเตอร์หมุนค้างอยู่เบื้องหลัง?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Clean OS resource management! Every app transition leaves servos parked and audio muted!",
            "th": "ออกแบบระบบปฏิบัติการได้รัดกุมมากค่ะ! เคลียร์มอเตอร์หยุดนิ่ง 1500000 ns และปิดเสียงสะอาดทุกครั้งที่เปลี่ยนแอป"
          },
          {
            "v": "2000000",
            "lbl": "2000000",
            "ok": false,
            "en": "2000000 ns would start the servo spinning full speed when switching apps!",
            "th": "2000000 ns พอเปลี่ยนแอปปุ๊บมอเตอร์จะหมุนติ้วเองเลยค่ะ!"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "duty_ns cannot be negative!",
            "th": "ค่าพัลส์ห้ามติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • App #5 Silicon Die ADC",
        "qEn": "Inside App #5 (`CHIP TELEMETRY`), read RP2040's internal silicon temperature diode on `ADC(...)` (`4`):",
        "qTh": "ในแอปที่ 5 (`มอนิเตอร์สุขภาพชิป`) ต้องอ่านอุณหภูมิซิลิคอนภายใน RP2040 จากช่อง `ADC(...)` หมายเลขใด?",
        "opts": [
          {
            "v": "4",
            "lbl": "ADC(4)",
            "ok": true,
            "en": "Grand Master certified! You remember RP2040's internal silicon die sensor on ADC(4)!",
            "th": "สมศักดิ์ศรี Grand Master โปรเจกต์ที่ 120 เลยค่ะ! ช่อง ADC(4) วัดอุณหภูมิหัวใจชิป RP2040 โดยตรง"
          },
          {
            "v": "0",
            "lbl": "ADC(0)",
            "ok": false,
            "en": "ADC(0) is GP26 (already used by Joystick VRx)!",
            "th": "ADC(0) คือขา GP26 ที่จอยสติ๊กใช้อยู่ค่ะ"
          },
          {
            "v": "1",
            "lbl": "ADC(1)",
            "ok": false,
            "en": "ADC(1) is GP27 (Joystick VRy)!",
            "th": "ADC(1) คือขา GP27 ของจอยแกนตั้งค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM, I2C, time_pulse_us",
        "en": "Imports full RP2040 hardware peripheral suite for MakerOS!",
        "th": "ดึงชุดคำสั่งฮาร์ดแวร์ครบทุกแขนงของชิป RP2040 สำหรับ MakerOS!"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Halo Ring, and system clock.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ 12 ดวง และนาฬิการะบบ"
      },
      {
        "c": "jx = ADC(26); jy = ADC(27); die = ADC({{3}})",
        "en": "Joystick X/Y on GP26/27 + Silicon Die Temp on ADC(4)!",
        "th": "จอยสติ๊กที่ GP26/27 และเซนเซอร์ความร้อนในเนื้อชิปที่ ADC(4)!",
        "cp": "cp3"
      },
      {
        "c": "trig = Pin(2, Pin.OUT); echo = Pin(3, Pin.IN)",
        "en": "Ultrasonic distance port on GP2/GP3.",
        "th": "พอร์ตวัดระยะอัลตราโซนิกที่ GP2/3"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq(50); srv.duty_ns(1500000); buz = PWM(Pin(15))",
        "en": "Servo test port GP16 and synth speaker GP15.",
        "th": "พอร์ตทดสอบเซอร์โว GP16 และลำโพงซินธ์ GP15"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Halo studio ring on GP28.",
        "th": "วงแหวนไฟสตูดิโอ 12 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "MakerOS primary display.",
        "th": "หน้าจอหลักของระบบปฏิบัติการ MakerOS"
      },
      {
        "c": "TITLES = [\"1/5 SONAR RULER\",\"2/5 HALO STUDIO\",\"3/5 SERVO TEST\",\"4/5 STICK SYNTH\",\"5/5 CHIP HEALTH\"]",
        "en": "5 built-in engineering apps!",
        "th": "รายชื่อเครื่องมือวิศวกรทั้ง 5 แอปในระบบ!"
      },
      {
        "c": "SCALE = [262, 294, 330, 349, 392, 440, 494, 523]",
        "en": "8-note C-Major scale for App #4.",
        "th": "บันไดเสียงดนตรี 8 โน้ตสำหรับแอปที่ 4"
      },
      {
        "c": "app = 0; nav_ok = True",
        "en": "Boots into App 1/5.",
        "th": "เปิดเครื่องเข้าสู่แอปที่ 1/5"
      },
      {
        "c": "while True:",
        "en": "MakerOS v1.0 cooperative multi-app kernel!",
        "th": "เคอร์เนลระบบปฏิบัติการ MakerOS v1.0!"
      },
      {
        "c": "    x, y = jx.read_u16(), jy.read_u16()",
        "en": "Reads 2-axis thumbstick.",
        "th": "อ่านตำแหน่งจอยสติ๊กทั้ง 2 แกน"
      },
      {
        "c": "    nav = -1 if x < 14000 else (1 if x > 51000 else 0)",
        "en": "Left/Right flick switches active app.",
        "th": "โยกซ้าย/ขวาเพื่อเปลี่ยนหน้าแอป"
      },
      {
        "c": "    if nav != 0 and nav_ok:",
        "en": "Clean single-step app switch!",
        "th": "ตรวจจังหวะสลับแอปทีละหน้า"
      },
      {
        "c": "        app = (app + nav) % {{1}}; nav_ok = False",
        "en": "Wraps cleanly across all 5 apps (0..4)!",
        "th": "เลื่อนหน้าแอปวนครบรอบทั้ง 5 แอป!",
        "cp": "cp1"
      },
      {
        "c": "        srv.duty_ns({{2}}); buz.duty_u16(0); np.fill((0,0,0)); np.write()",
        "en": "Parks servo & mutes audio cleanly on handover!",
        "th": "เบรกเซอร์โว ดับเสียง และล้างไฟก่อนเข้าแอปใหม่!",
        "cp": "cp2"
      },
      {
        "c": "        buz.freq(1400); buz.duty_u16(16000); time.sleep_ms(35); buz.duty_u16(0)",
        "en": "Crisp UI page-flip click.",
        "th": "เสียงคลิกเปลี่ยนเมนู"
      },
      {
        "c": "    elif nav == 0: nav_ok = True",
        "en": "Re-arms app switcher when stick centers.",
        "th": "พร้อมเปลี่ยนหน้าถัดไปเมื่อปล่อยจอยกลับกลาง"
      },
      {
        "c": "    body = \"\"",
        "en": "Prepares active app readout line.",
        "th": "ตัวแปรข้อความแสดงผลของแต่ละแอป"
      },
      {
        "c": "    if app == 0:",
        "en": "APP 1: Ultrasonic Digital Tape Measure + Halo Gauge!",
        "th": "แอปที่ 1: ตลับเมตรอัลตราโซนิก + เกจวงแหวนไฟ"
      },
      {
        "c": "        trig.low(); time.sleep_us(2); trig.high(); time.sleep_us(10); trig.low()",
        "en": "Pings sonar.",
        "th": "ยิงคลื่นวัดระยะ"
      },
      {
        "c": "        t = time_pulse_us(echo, 1, 18000); cm = 99 if t<0 else int((t*0.0343)/2)",
        "en": "Computes distance cm.",
        "th": "คำนวณระยะซม."
      },
      {
        "c": "        for i in range(12): np[i] = (0,70,90) if i < min(12, cm//4) else (0,0,0)",
        "en": "Maps distance onto Cyan Halo arc.",
        "th": "แสดงระยะบนวงแหวนสีฟ้า"
      },
      {
        "c": "        np.write(); body = \"DIST: \" + str(cm) + \" cm\"",
        "en": "Formats sonar readout.",
        "th": "แสดงตัวเลขระยะทาง"
      },
      {
        "c": "    elif app == 1:",
        "en": "APP 2: 12-LED Desk Lamp & Colour Studio (Stick Y)!",
        "th": "แอปที่ 2: โคมไฟสตูดิโอปรับเฉดสีด้วยจอยขึ้น/ลง"
      },
      {
        "c": "        h = y >> 8; np.fill((h//3, (255-h)//3, 45)); np.write(); body = \"LAMP HUE: \" + str(h)",
        "en": "Blends studio aura live with Stick Y.",
        "th": "ผสมโทนสีไฟวงแหวนตามแกนตั้งของจอย"
      },
      {
        "c": "    elif app == 2:",
        "en": "APP 3: Precision Servo Pulse Tester (1100..1900 µs)!",
        "th": "แอปที่ 3: เครื่องเทสต์พัลส์เซอร์โว (1100..1900 µs)"
      },
      {
        "c": "        us = 1500 + ((y - 32768) * 400) // 32768; us = 1500 if abs(us-1500)<35 else us",
        "en": "Computes live µs pulse with center deadband.",
        "th": "คำนวณความกว้างพัลส์พร้อมโซนนิ่งตรงกลาง"
      },
      {
        "c": "        srv.duty_ns(us * 1000); body = \"PULSE: \" + str(us) + \" us\"",
        "en": "Drives servo under test & shows exact µs!",
        "th": "ขับเซอร์โวและโชว์ค่าไมโครวินาทีจริง"
      },
      {
        "c": "    elif app == 3:",
        "en": "APP 4: Joystick 8-Note Scale Synth!",
        "th": "แอปที่ 4: ซินธิไซเซอร์บรรเลงโน้ตดนตรี 8 เสียง"
      },
      {
        "c": "        n = (y * 8) // 65536; buz.freq(SCALE[n]); buz.duty_u16(0 if 28000<y<37000 else 18000)",
        "en": "Mutes in center; plays C4..C5 as you push Up/Down!",
        "th": "ปล่อยกลางเงียบ ดันขึ้น-ลงไล่โน้ต โด..โดสูง"
      },
      {
        "c": "        body = \"NOTE Hz: \" + str(SCALE[n])",
        "en": "Shows active note Hz.",
        "th": "โชว์ความถี่เสียงโน้ต"
      },
      {
        "c": "    else:",
        "en": "APP 5: RP2040 Silicon Die Temp °C Monitor!",
        "th": "แอปที่ 5: ตรวจวัดอุณหภูมิหัวใจชิปซิลิคอน RP2040"
      },
      {
        "c": "        v = die.read_u16() * (3.3 / 65535); tc = 27.0 - (v - 0.706) / 0.001721",
        "en": "Computes live CPU silicon temperature.",
        "th": "คำนวณอุณหภูมิภายในชิป"
      },
      {
        "c": "        body = \"CPU DIE: {:.1f} C\".format(tc)",
        "en": "Formats CPU °C.",
        "th": "แสดงอุณหภูมิซิลิคอน"
      },
      {
        "c": "    oled.fill(0); oled.text(TITLES[app], 0, 2); oled.text(body, 0, 18); oled.show(); time.sleep_ms(45)",
        "en": "Renders MakerOS top titlebar & live app window!",
        "th": "วาดแถบชื่อแอปด้านบนและหน้าต่างข้อมูลสด!"
      }
    ],
    "states": {
      "aTop": "MAKEROS APP [1/5]",
      "aScreen": "1/5 SONAR RULER | DIST: 24 cm",
      "aEn": "Flick Stick → Next Tool!",
      "aTh": "ตลับเมตรโซนาร์สด • โยกซ้าย/ขวาเปลี่ยนแอป",
      "bTop": "MAKEROS APP [3/5]",
      "a2": "",
      "bScreen": "3/5 SERVO TEST | PULSE: 1740 us",
      "bEn": "5 Bench Tools In 1 Chip!",
      "bTh": "เครื่องเทสต์เซอร์โว + ซินธ์ + ชิป ครบในตัวเดียว!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Save this script onto your Pico as `main.py` whenever you finish an experiment—your breadboard instantly becomes a 5-in-1 engineering multi-tool ready on battery power!",
        "th": "บันทึกโค้ดชุดนี้ลงบอร์ดเป็นชื่อ `main.py` ติดเครื่องไว้ได้เลย เวลาเปิดสวิตช์รางถ่านปุ๊บ บอร์ดจะบูตเข้าสู่ระบบปฏิบัติการเครื่องมือช่าง 5-in-1 พร้อมใช้งานทันทีค่ะ!"
      },
      {
        "color": "rose",
        "en": "2. Want App #6? Change `% 5` to `% 6`, append `\"6/6 LUX METER\"` to `TITLES`, and add `elif app == 5:` reading `ADC(28)`!",
        "th": "อยากเขียนแอปที่ 6 เพิ่มเข้าไปในระบบปฏิบัติการของตัวเอง? แค่แก้ `% 5` เป็น `% 6` แล้วเติม `elif app == 5:` ต่อท้ายได้เลย สถาปัตยกรรมนี้ขยายต่อได้ไม่จำกัด!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Boot Splash Animation — Draw a custom `\"MAKER OS v1.0\"` progress bar + Halo sweep for 1.5 seconds before entering the main loop!",
        "th": "เพิ่มหน้าจอแอนิเมชันโหลดโลโก้ `\"MAKER OS v1.0\"` พร้อมเสียงดนตรีเปิดเครื่องสุดเท่ตอนเปิดสวิตช์!"
      },
      {
        "color": "green",
        "en": "2. App #6 RF Scanner (<span class=\"hl-en\">Box #15 NRF24</span>) &amp; App #7 MP3 Player (<span class=\"hl-en\">Box #21</span>) — Expand MakerOS into a 7-App Super Workstation!",
        "th": "ขยายเป็น Super OS 7 แอป เพิ่มทั้งแอปสแกนคลื่น Wi-Fi 2.4 GHz และแอปเครื่องเล่นเพลง MP3!"
      },
      {
        "color": "amber",
        "en": "3. Design Project #121 Yourself! — Mix ANY sensor + logic + actuator from your 24 boxes to invent something the world has never seen!",
        "th": "ภารกิจนักประดิษฐ์ตัวจริง: จับคู่เซนเซอร์ + สมองกล + เอาต์พุตจากอุปกรณ์ทั้ง 24 ชุด สร้างสิ่งประดิษฐ์ชิ้นที่ 121 ในแบบฉบับของคุณเอง!"
      }
    ]
  }
];

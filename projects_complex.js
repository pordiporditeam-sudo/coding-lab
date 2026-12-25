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
  }
];

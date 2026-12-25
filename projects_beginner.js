window.PROJECTS_BEGINNER = [
  {
    "id": "B-01",
    "level": "Beginner",
    "coverPill": "Arcade Reflex Lamp",
    "titleEn": "Arcade Dome Reflex Lamp!",
    "titleTh": "โคมไฟปุ่มตู้เกมอาเขตสลับโหมดสี!",
    "theme": "arcade-lamp",
    "oledPreview": "LAMP: CYAN!",
    "callout": "CLICK!",
    "introEn": "Wire the glowing <span class=\"hl-en\">Arcade Dome Button</span> to cycle your 12-LED Halo Ring through <span class=\"hl-en\">4 room-lamp moods</span>!",
    "introTh": "เชื่อมต่อ <span class=\"hl-th\">ปุ่มกดตู้เกมอาเขต</span> เข้ากับวงแหวนไฟ 12 ดวง เพื่อกดสลับ <span class=\"hl-th\">โคมไฟ 4 โทนสี</span> บนโต๊ะ!",
    "buddyEn": "\"Pressing a button closes an electrical switch—let's activate internal PULL_UP logic so we need zero extra switch resistors!\"",
    "buddyTh": "\"การกดปุ่มคือการต่อสะพานไฟให้ครบวงจร เรามาเปิดโหมด PULL_UP ในชิปกัน จะได้ไม่ต้องต่อตัวต้านทานที่ขาสวิตช์เพิ่ม!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Internal Pull-Up</span> — Holds pin HIGH (1) until pressed LOW (0).",
        "th": "ตัวต้านทานดึงไฟขึ้นในชิป ทำให้ขาเป็น 1 ตอนปล่อย และเป็น <span class=\"hl-th\">0 ตอนกดปุ่ม</span>"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Modulo Wrap (% 4)</span> — Loops mode 0 → 1 → 2 → 3 back to 0 cleanly.",
        "th": "<span class=\"hl-th\">การหารเอาเศษ (% 4)</span> ช่วยวนลำดับโหมดสีกลับไปเริ่มต้นใหม่โดยไม่หลุดขอบลิสต์"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Switch Debouncing</span> — Short 220 ms pause stops double-triggers.",
        "th": "<span class=\"hl-th\">การหน่วงกันปุ่มเด้งซ้ำ</span> ป้องกันหน้าสัมผัสโลหะสั่นรัวตอนนิ้วกด"
      }
    ],
    "parts": [
      "b01",
      "b18",
      "b17",
      "b02"
    ],
    "concept": {
      "inLabel": "Arcade #18",
      "inSub": "กดปุ่ม = 0",
      "mcuLabel": "(m + 1) % 4",
      "mcuSub": "วนลิสต์ 4 สี",
      "outLabel": "RGB Ring #17",
      "outSub": "สว่าง 12 ดวง",
      "formula": "if btn.value() == 0: mode = (mode + 1) % 4"
    },
    "conceptEn": "When the arcade microswitch closes to <span class=\"hl-en\">GND</span>, <span class=\"hl-en\">GP14</span> reads <span class=\"hl-en\">0</span> and steps to the next RGB colour tuple.",
    "conceptTh": "เมื่อกดปุ่มอาเขตลง สะพานไฟจะเชื่อมขา GP14 ลงกราวด์ ทำให้ค่ากลายเป็น <span class=\"hl-th\">0</span> และสั่งเปลี่ยนชุดสีไฟ RGB ถัดไปทันที",
    "gogglesEn": "Power the Arcade Dome's own LED through a <span class=\"hl-en\">220Ω resistor</span> to 3V3 so the button cap glows!",
    "gogglesTh": "ต่อขั้วไฟ LED ของปุ่มอาเขตผ่านตัวต้านทาน <span class=\"hl-th\">220Ω เข้าไฟ 3V3</span> เพื่อให้หัวปุ่มเปล่งแสงเหมือนตู้เกมจริง!",
    "sim": {
      "labelEn": "Press Arcade Button to Cycle Lamp Colour:",
      "labelTh": "ลองเลื่อนหรือกดสลับโหมดโคมไฟ 0–3:",
      "min": 0,
      "max": 3,
      "init": 1,
      "unit": "Mode",
      "cut": 1,
      "op": ">=",
      "btnA": "🔴 Press Dome (Mode 2)",
      "valA": 2,
      "btnB": "🌑 Standby (Mode 0)",
      "valB": 0,
      "alertTxt": "LAMP GLOWING! 12 RGB Pixels Active!",
      "safeTxt": "Mode 0 • Lamp Standby (Dark)"
    },
    "hookupModules": [
      {
        "name": "ARCADE #18",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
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
        "cls": "wire-red",
        "txt": "● ARCADE SWITCH (#18): Switch Pin 1 → <span class=\"pin-hl\">GP14</span> | Switch Pin 2 → Blue GND Rail"
      },
      {
        "cls": "wire-amber",
        "txt": "● DOME LED (#18 + #02): LED (+) → <span class=\"hl-en\">220Ω</span> → <span class=\"pin-hl\">3V3</span> | LED (–) → Blue GND Rail"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB RING (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → Blue GND Rail | DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Button Pin",
        "qEn": "Which GPIO pin reads the <span class=\"hl-en\">Arcade Switch</span>?",
        "qTh": "ขาสัญญาณสวิตช์ปุ่มอาเขตต่อเข้าที่ขาไหนของบอร์ด?",
        "opts": [
          {
            "v": "14",
            "lbl": "14",
            "ok": true,
            "en": "Correct! GP14 reads the arcade microswitch.",
            "th": "ถูกต้องค่ะ! ขา GP14 รับสัญญาณกดปุ่มอาเขต"
          },
          {
            "v": "28",
            "lbl": "28",
            "ok": false,
            "en": "GP28 drives the RGB Ring!",
            "th": "ขา GP28 ใช้ส่งข้อมูลสีไปที่วงแหวนไฟค่ะ"
          },
          {
            "v": "2",
            "lbl": "2",
            "ok": false,
            "en": "Check the red wire in Hookup above (GP14).",
            "th": "ลองดูสายสวิตช์ในผังต่อสายด้านบนนะคะ (GP14)"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Pull-Up Press",
        "qEn": "With <span class=\"hl-en\">PULL_UP</span> wired to GND, what value does <span class=\"hl-en\">btn.value()</span> return when PRESSED?",
        "qTh": "เมื่อเปิดโหมด <span class=\"hl-th\">PULL_UP</span> แล้วต่อสวิตช์ลงกราวด์ ตอนกดปุ่มค่าที่ได้จะเป็นเลขอะไร?",
        "opts": [
          {
            "v": "0",
            "lbl": "== 0",
            "ok": true,
            "en": "Yes! Pressing connects the pin to GND (0)!",
            "th": "แม่นมากค่ะ! พอกดปุ่ม ขาจะเชื่อมลงกราวด์ จึงอ่านค่าได้ 0"
          },
          {
            "v": "1",
            "lbl": "== 1",
            "ok": false,
            "en": "1 is the unpressed resting state!",
            "th": "เลข 1 คือสถานะตอนยังไม่ได้กดปุ่มค่ะ"
          },
          {
            "v": "4",
            "lbl": "== 4",
            "ok": false,
            "en": "Digital pins only read 0 or 1!",
            "th": "ขาดิจิทัลอ่านค่าได้แค่ 0 กับ 1 เท่านั้นค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Modulo Loop",
        "qEn": "We have <span class=\"hl-en\">4 colours</span> in our list. Wrap `mode` back to 0 using:",
        "qTh": "เรามีโหมดสี <span class=\"hl-th\">4 โหมด</span> ในลิสต์ ต้องหารเอาเศษด้วยเลขอะไรเพื่อวนกลับเป็น 0?",
        "opts": [
          {
            "v": "4",
            "lbl": "% 4",
            "ok": true,
            "en": "Spot on! % 4 cycles 0, 1, 2, 3, 0!",
            "th": "ถูกต้องเลยค่ะ! % 4 จะวนค่า 0, 1, 2, 3 แล้วกลับเป็น 0"
          },
          {
            "v": "12",
            "lbl": "% 12",
            "ok": false,
            "en": "12 is the LED count—our colours list has 4 items!",
            "th": "12 คือจำนวนหลอดไฟค่ะ แต่ลิสต์สีของเรามี 4 โหมด"
          },
          {
            "v": "2",
            "lbl": "% 2",
            "ok": false,
            "en": "% 2 would only use the first 2 colours!",
            "th": "% 2 จะสลับได้แค่ 2 สีแรกเท่านั้นค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin",
        "en": "Loads digital Pin control from MicroPython.",
        "th": "ดึงคำสั่งควบคุมขาสัญญาณดิจิทัล Pin"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports NeoPixel RGB driver and timing tools.",
        "th": "นำเข้าชุดคำสั่งไฟ RGB และคำสั่งหน่วงเวลา"
      },
      {
        "c": "btn = Pin({{1}}, Pin.IN, Pin.PULL_UP)",
        "en": "Sets GP14 as input with internal pull-up resistor.",
        "th": "ตั้งขา GP14 เป็นขาเข้าพร้อมเปิดไฟดึงขึ้น PULL_UP ในชิป",
        "cp": "cp1"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Configures 12 RGB LEDs on data pin GP28.",
        "th": "ตั้งค่าหลอดไฟวงแหวน 12 ดวงที่ขา GP28"
      },
      {
        "c": "cols = [(0,0,0), (0,70,90), (90,50,0), (90,0,45)]",
        "en": "List of 4 moods: Off, Ocean Cyan, Warm Gold, Berry Rose!",
        "th": "ลิสต์โคมไฟ 4 โทนสี: ปิด, ฟ้าน้ำทะเล, ทองอบอุ่น และชมพูโรส"
      },
      {
        "c": "mode = 0",
        "en": "Starts in Mode 0 (lamp off).",
        "th": "เริ่มต้นที่โหมด 0 (ปิดไฟพักไว้ก่อน)"
      },
      {
        "c": "while True:",
        "en": "Checks the arcade button continuously.",
        "th": "วนลูปเช็กการกดปุ่มอาเขตตลอดเวลา"
      },
      {
        "c": "    if btn.value() == {{2}}:",
        "en": "Detects when your finger presses the dome to GND (0)!",
        "th": "ตรวจจับจังหวะที่กดปุ่มลงจนขาสัญญาณแตะกราวด์ (0)!",
        "cp": "cp2"
      },
      {
        "c": "        mode = (mode + 1) % {{3}}",
        "en": "Advances to the next mood and wraps 3 back to 0.",
        "th": "เลื่อนไปโทนสีถัดไป และวนจาก 3 กลับมา 0 อัตโนมัติ",
        "cp": "cp3"
      },
      {
        "c": "        np.fill(cols[mode]); np.write()",
        "en": "Fills all 12 halo LEDs with the chosen RGB tuple!",
        "th": "ระบายสีหลอดไฟทั้ง 12 ดวงตามโหมดที่เลือกแล้วส่งสัญญาณออก"
      },
      {
        "c": "        time.sleep_ms(220)",
        "en": "220 ms debounce pause so 1 press = 1 clean step.",
        "th": "หน่วงเวลา 220 มิลลิวินาทีกันปุ่มเด้งซ้ำ"
      }
    ],
    "states": {
      "aTop": "MODE 0 (STANDBY)",
      "aScreen": "cols[0] = (0, 0, 0)",
      "aEn": "Waiting for Button",
      "aTh": "ปิดพักโคมไฟ • รอกดปุ่ม",
      "bTop": "MODES 1–3 (ACTIVE)",
      "bScreen": "CYAN • GOLD • ROSE",
      "bEn": "12 Halo LEDs Glow!",
      "bTh": "สว่างเปลี่ยนสีทั้ง 12 ดวง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Skips 2 colours at once? Keep <span class=\"hl-en\">time.sleep_ms(220)</span> debounce!",
        "th": "สีกระโดดข้ามจังหวะ? เช็กบรรทัดหน่วงเวลา <span class=\"hl-th\">220 ms</span> กันปุ่มเด้งซ้ำ"
      },
      {
        "color": "rose",
        "en": "2. Ring stays dark? Wire <span class=\"hl-en\">DI</span> (Data In, not DO) to GP28.",
        "th": "วงแหวนไม่สว่าง? ตรวจว่าเสียบสายสัญญาณที่ช่อง <span class=\"hl-th\">DI ขาเข้า</span> ไม่ใช่ช่อง DO"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Dimmer Dial (<span class=\"hl-en\">Box #04</span>) — Scale brightness smoothly with the 10K knob!",
        "th": "ต่อปุ่มหมุน <span class=\"hl-th\">Box #04</span> เพิ่มเพื่อหมุนหรี่ความสว่างโคมไฟ!"
      },
      {
        "color": "green",
        "en": "2. Arcade Coin Sound (<span class=\"hl-en\">Box #05</span>) — Beep 1200 Hz on every colour switch!",
        "th": "ต่อบัซเซอร์ <span class=\"hl-th\">Box #05</span> ให้มีเสียงเหรียญตู้เกมทุกครั้งที่กดปุ่ม!"
      },
      {
        "color": "amber",
        "en": "3. Mood Label (<span class=\"hl-en\">Box #11 OLED</span>) — Show the colour name on OLED!",
        "th": "ต่อหน้าจอ <span class=\"hl-th\">OLED Box #11</span> แสดงชื่อโหมดสีโคมไฟ!"
      }
    ]
  },
  {
    "id": "B-02",
    "level": "Beginner",
    "coverPill": "Rainbow Dial Mixer",
    "titleEn": "Rainbow Dial Color Mixer!",
    "titleTh": "วงล้อหมุนผสมสีไฟรุ้ง 12 ดวง!",
    "theme": "rainbow-dial",
    "oledPreview": "ADC: 48200",
    "callout": "SWEEP!",
    "introEn": "Turn your <span class=\"hl-en\">10K Rotary Knob</span> to sweep a glowing comet and mix <span class=\"hl-en\">rainbow hues</span> around the 12-LED Ring!",
    "introTh": "หมุน <span class=\"hl-th\">ปุ่มโพเทนชิออมิเตอร์</span> เพื่อบังคับดวงไฟดาวหางและผสม <span class=\"hl-th\">เฉดสีรุ้ง</span> รอบวงแหวน 12 ดวง!",
    "buddyEn": "\"Pico's ADC turns a smooth 0V–3.3V knob voltage into numbers from 0 to 65,535!\"",
    "buddyTh": "\"วงจร ADC ในชิปจะแปลงแรงดันไฟฟ้า 0V–3.3V จากปุ่มหมุน ให้เป็นตัวเลขละเอียดถึง 0–65,535!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Analog-to-Digital (ADC)</span> — Reads continuous voltage on GP26.",
        "th": "<span class=\"hl-th\">การแปลงแอนะล็อกเป็นดิจิทัล</span> อ่านค่าแรงดันต่อเนื่องที่ขา GP26"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Range Scaling</span> — Maps 0..65535 onto 0..11 LED positions.",
        "th": "<span class=\"hl-th\">การเทียบบัญญัติไตรยางศ์สเกล</span> แปลงค่า 0..65535 เป็นตำแหน่งหลอดที่ 0..11"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Comet Colour Wheel</span> — Blends Red &amp; Blue smoothly as you twist.",
        "th": "<span class=\"hl-th\">การไล่เฉดสีคู่ผสม</span> เพิ่มสีแดงสวนทางกับสีน้ำเงินตามมุมที่หมุน"
      }
    ],
    "parts": [
      "b01",
      "b04",
      "b17"
    ],
    "concept": {
      "inLabel": "Knob #04",
      "inSub": "0V – 3.3V",
      "mcuLabel": "ADC(26)",
      "mcuSub": "0 – 65535",
      "outLabel": "12-LED Ring",
      "outSub": "วิ่งตามมือหมุน",
      "formula": "pos = (pot.read_u16() * 12) // 65536"
    },
    "conceptEn": "Multiplying <span class=\"hl-en\">read_u16()</span> by 12 and integer-dividing by <span class=\"hl-en\">65536</span> picks pixel 0 through 11 cleanly.",
    "conceptTh": "นำค่า <span class=\"hl-th\">read_u16()</span> คูณ 12 แล้วหารปัดเศษด้วย <span class=\"hl-th\">65536</span> จะได้หมายเลขหลอดไฟดวงที่ 0 ถึง 11 พอดีเป๊ะ",
    "gogglesEn": "Press the blue plastic cap onto the knurled metal shaft of Box #04 for smooth fingertip control!",
    "gogglesTh": "สวมฝาหมุนสีน้ำเงินลงบนแกนเหล็กของ <span class=\"hl-th\">Box #04</span> จะช่วยให้หมุนไล่สีได้นุ่มมือขึ้นมาก!",
    "sim": {
      "labelEn": "Twist Virtual 10K Knob (0 – 100%):",
      "labelTh": "ลองหมุนปุ่มปรับค่า 0–100% ดูตำแหน่งไฟ:",
      "min": 0,
      "max": 100,
      "init": 65,
      "unit": "%",
      "cut": 50,
      "op": ">=",
      "btnA": "🌈 Twist Right (85%)",
      "valA": 85,
      "btnB": "🔵 Twist Left (15%)",
      "valB": 15,
      "alertTxt": "Warm Magenta-Gold Arc (LEDs 6–11)!",
      "safeTxt": "Cool Ocean-Blue Arc (LEDs 0–5)!"
    },
    "hookupModules": [
      {
        "name": "KNOB #04",
        "pin": "MID → GP26",
        "picoPin": "GP26",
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
        "txt": "● POTENTIOMETER (#04): Left Pin → GND | Middle Wiper → <span class=\"pin-hl\">GP26 (ADC0)</span> | Right Pin → <span class=\"pin-hl\">3V3</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB RING (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • ADC Pin",
        "qEn": "Which Pico ADC pin connects to the knob's <span class=\"hl-en\">middle wiper</span>?",
        "qTh": "ขากลางของปุ่มหมุนต่อเข้าขาแอนะล็อกขาไหนของบอร์ด?",
        "opts": [
          {
            "v": "26",
            "lbl": "ADC(26)",
            "ok": true,
            "en": "Yes! GP26 is ADC0 on RP2040!",
            "th": "ถูกต้องค่ะ! ขา GP26 คือช่องรับสัญญาณแอนะล็อก ADC0"
          },
          {
            "v": "2",
            "lbl": "ADC(2)",
            "ok": false,
            "en": "GP2 is digital-only! ADC pins are GP26, GP27, GP28.",
            "th": "ขา GP2 เป็นดิจิทัลค่ะ ขาแอนะล็อกของ Pico คือ GP26–GP28"
          },
          {
            "v": "15",
            "lbl": "ADC(15)",
            "ok": false,
            "en": "GP15 cannot read analog voltage! Pick GP26.",
            "th": "ขา GP15 อ่านค่าแอนะล็อกไม่ได้ค่ะ เลือก GP26 นะคะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 16-Bit Scale",
        "qEn": "`read_u16()` returns 0..65535. Divide `(val * 12) //` by what to get <span class=\"hl-en\">0..11</span>?",
        "qTh": "ค่า `read_u16()` มีขนาด 65536 ระดับ ต้องหารตัดเศษด้วยเลขอะไรเพื่อให้ได้ตำแหน่งหลอด <span class=\"hl-th\">0..11</span>?",
        "opts": [
          {
            "v": "65536",
            "lbl": "65536",
            "ok": true,
            "en": "Exact math! 65535 * 12 // 65536 = 11 (never out of range!).",
            "th": "คำนวณเป๊ะเลยค่ะ! หารด้วย 65536 จะได้ค่าสูงสุดคือ 11 ไม่เกินจำนวนหลอด"
          },
          {
            "v": "100",
            "lbl": "100",
            "ok": false,
            "en": "Dividing by 100 would exceed index 11 and crash!",
            "th": "ถ้าหาร 100 ค่าจะทะลุเกินหลอดที่ 11 จนเกิด Error ค่ะ"
          },
          {
            "v": "12",
            "lbl": "12",
            "ok": false,
            "en": "(val * 12) // 12 just gives val (up to 65535)!",
            "th": "คูณ 12 แล้วหาร 12 จะได้ค่าเดิมถึง 65535 เลยค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Send to Ring",
        "qEn": "Which NeoPixel method blasts the updated buffer out to the physical LEDs?",
        "qTh": "คำสั่งใดทำหน้าที่ส่งค่าสีที่ตั้งไว้ให้ออกไปสว่างบนวงแหวนไฟจริง?",
        "opts": [
          {
            "v": "write",
            "lbl": "np.write()",
            "ok": true,
            "en": "Spot on! np.write() transmits the 24-bit colour stream!",
            "th": "ถูกต้องค่ะ! np.write() จะยิงสัญญาณสีออกไปที่หลอดไฟจริงทันที"
          },
          {
            "v": "read",
            "lbl": "np.read()",
            "ok": false,
            "en": "LEDs are outputs—we write to them!",
            "th": "หลอดไฟเป็นอุปกรณ์แสดงผล เราต้องใช้คำสั่ง write ส่งออกค่ะ"
          },
          {
            "v": "stop",
            "lbl": "np.stop()",
            "ok": false,
            "en": "NeoPixel has no .stop() method!",
            "th": "ไลบรารี NeoPixel ไม่มีคำสั่ง stop() ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC",
        "en": "Imports Pin and Analog-to-Digital Converter (ADC).",
        "th": "ดึงคำสั่งควบคุมขา Pin และตัวอ่านค่าแอนะล็อก ADC"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports RGB NeoPixel driver and sleep timer.",
        "th": "นำเข้าไลบรารีวงแหวนไฟ RGB และตัวหน่วงเวลา"
      },
      {
        "c": "pot = ADC({{1}})",
        "en": "Opens 16-bit analog input on GP26.",
        "th": "เปิดช่องอ่านแรงดันแอนะล็อกจากปุ่มหมุนที่ขา GP26",
        "cp": "cp1"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Connects 12 RGB halo pixels on GP28.",
        "th": "เชื่อมต่อวงแหวนไฟ 12 ดวงที่ขา GP28"
      },
      {
        "c": "while True:",
        "en": "Updates the dial position 30 times per second!",
        "th": "วนลูปอ่านค่าการหมุนปุ่มต่อเนื่อง 30 ครั้งต่อวินาที!"
      },
      {
        "c": "    val = pot.read_u16()",
        "en": "Reads knob position as an integer from 0 to 65535.",
        "th": "อ่านค่าแรงดันปุ่มหมุนเป็นตัวเลข 0 ถึง 65535"
      },
      {
        "c": "    pos = (val * 12) // {{2}}",
        "en": "Scales 0..65535 cleanly into pixel index 0..11.",
        "th": "แปลงสเกลตัวเลขให้เป็นลำดับดวงไฟที่ 0 ถึง 11",
        "cp": "cp2"
      },
      {
        "c": "    r = val >> 10; b = 63 - r",
        "en": "Bit-shifts val into 0..63 so Red rises as Blue fades!",
        "th": "คำนวณผสมแม่สี ให้สีแดงเพิ่มขึ้นสวนทางกับสีน้ำเงินตามมือหมุน"
      },
      {
        "c": "    np.fill((0, 0, 0))",
        "en": "Clears previous frame before lighting the arc.",
        "th": "ล้างไฟรอบก่อนหน้า เพื่อวาดแถบไฟตามตำแหน่งใหม่"
      },
      {
        "c": "    for i in range(pos + 1): np[i] = (r, 12, b)",
        "en": "Lights every LED from 0 up to your knob angle!",
        "th": "เปิดไฟเรียงตั้งแต่ดวงแรกไล่ตามมุมปุ่มหมุน!"
      },
      {
        "c": "    np.{{3}}(); time.sleep_ms(30)",
        "en": "Pushes colours to the ring and waits 30 ms.",
        "th": "ส่งสัญญาณสีออกสู่วงแหวนไฟและพัก 30 มิลลิวินาที",
        "cp": "cp3"
      }
    ],
    "states": {
      "aTop": "DIAL LEFT (LOW V)",
      "aScreen": "LEDs 0..2 • OCEAN BLUE",
      "aEn": "Low Voltage (~0.4V)",
      "aTh": "หมุนซ้าย • แถบสีฟ้าคราม",
      "bTop": "DIAL RIGHT (3.3V)",
      "bScreen": "LEDs 0..11 • FULL RING!",
      "bEn": "Full 360° Rainbow Arc!",
      "bTh": "หมุนขวาสุด • สว่างครบวง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Turns backwards? Swap the knob's left <span class=\"hl-en\">GND</span> and right <span class=\"hl-en\">3V3</span> wires!",
        "th": "หมุนตามเข็มแล้วไฟลดลง? สลับสายขาริมซ้ายและขวา (<span class=\"hl-th\">3V3 กับ GND</span>) ได้เลย"
      },
      {
        "color": "rose",
        "en": "2. NEVER connect knob outer pin to 5V! Use <span class=\"hl-en\">3V3</span> so GP26 stays safe.",
        "th": "ห้ามต่อขาปุ่มหมุนเข้าไฟ 5V เด็ดขาด ให้ใช้ช่อง <span class=\"hl-th\">3V3</span> เพื่อถนอมขา ADC"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Single Comet Dot — Set only `np[pos] = (r, 20, b)` instead of a `for` loop!",
        "th": "เปลี่ยนจากแถบไฟเป็นดาวหางวิ่งดวงเดียวด้วยคำสั่ง `np[pos]`!"
      },
      {
        "color": "green",
        "en": "2. Live Percentage Screen (<span class=\"hl-en\">Box #11</span>) — Show `0%` to `100%` on OLED!",
        "th": "ต่อจอ <span class=\"hl-th\">OLED Box #11</span> แสดงตัวเลขเปอร์เซ็นต์การหมุนสด!"
      },
      {
        "color": "amber",
        "en": "3. Musical Pitch Dial (<span class=\"hl-en\">Box #05</span>) — Map `val` to buzzer frequency 200–1200 Hz!",
        "th": "พ่วงลำโพง <span class=\"hl-th\">Box #05</span> ให้เสียงดนตรีสูง-ต่ำไหลตามมือหมุน!"
      }
    ]
  },
  {
    "id": "B-03",
    "level": "Beginner",
    "coverPill": "8-Bit Pocket Piano",
    "titleEn": "8-Bit Chiptune Pocket Piano!",
    "titleTh": "เปียโนดนตรี 4 คีย์สไตล์เกม 8 บิต!",
    "theme": "pocket-piano",
    "oledPreview": "NOTE: 523 Hz",
    "callout": "DO-RE-MI!",
    "introEn": "Turn your <span class=\"hl-en\">1×4 Keypad Strip</span> and <span class=\"hl-en\">Piezo Buzzer</span> into a playable 4-note retro chiptune synth!",
    "introTh": "เปลี่ยน <span class=\"hl-th\">แป้นกด 4 ปุ่ม</span> และ <span class=\"hl-th\">ลำโพงเปียโซ</span> ให้กลายเป็นเปียโนอิเล็กทรอนิกส์บรรเลงเพลงเกมย้อนยุค!",
    "buddyEn": "\"Musical pitch is pure physics! Vibrating air 262 times a second creates Middle C (262 Hz)!\"",
    "buddyTh": "\"ระดับเสียงดนตรีคือฟิสิกส์คลื่นเสียง! ถ้าแผ่นเปียโซสั่น 262 ครั้งต่อวินาที เราจะได้ยินโน้ต โด กลาง (262 Hz)!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Acoustic Frequency (Hz)</span> — Higher Hz = higher musical pitch.",
        "th": "<span class=\"hl-th\">ความถี่เสียง (เฮิรตซ์)</span> ยิ่งตัวเลขความถี่สูง เสียงโน้ตดนตรียิ่งแหลมสูง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">50% Duty Cycle</span> — `duty_u16(30000)` vibrates the piezo disc cleanly.",
        "th": "<span class=\"hl-th\">คลื่นสี่เหลี่ยม PWM</span> สั่งเปิด-ปิดไฟสลับกันอย่างไวจนเกิดเสียงโน้ตใสคมชัด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Multi-Key Scanning</span> — Loops over 4 pins to play live chords &amp; melodies.",
        "th": "<span class=\"hl-th\">การสแกนปุ่มกดหลายคีย์</span> ตรวจเช็กปุ่มทั้ง 4 คีย์แบบเรียลไทม์"
      }
    ],
    "parts": [
      "b01",
      "b19",
      "b05"
    ],
    "concept": {
      "inLabel": "4 Keys #19",
      "inSub": "GP10..GP13",
      "mcuLabel": "PWM Freq",
      "mcuSub": "262..392 Hz",
      "outLabel": "Buzzer #05",
      "outSub": "โด เร มี ซอล!",
      "formula": "C4=262 Hz • D4=294 Hz • E4=330 Hz • G4=392 Hz"
    },
    "conceptEn": "Each key grounds one GPIO pin (`GP10`–`GP13`), setting <span class=\"hl-en\">buz.freq(hz)</span> while held and silencing <span class=\"hl-en\">duty_u16(0)</span> on release.",
    "conceptTh": "แต่ละปุ่มเชื่อมเข้าขา GP10–GP13 พอกดคีย์ไหน บอร์ดจะตั้งความถี่ <span class=\"hl-th\">buz.freq(hz)</span> ตามโน้ตตัวนั้น และตัดเสียงเมื่อปล่อยนิ้ว",
    "gogglesEn": "The 1×4 membrane strip in Box #19 shares 1 common GND pin plus 4 key pins (K1–K4)—super tidy wiring!",
    "gogglesTh": "แป้นกด 1×4 ใน <span class=\"hl-th\">Box #19</span> มีขากราวด์ร่วม 1 ขา และขาปุ่ม K1–K4 อีก 4 ขา เสียบสายแพเรียงกันได้เป็นระเบียบมาก!",
    "sim": {
      "labelEn": "Press Virtual Piano Key (1–4):",
      "labelTh": "ลองเลื่อนกดคีย์เปียโน 1–4 ฟังโน้ตความถี่:",
      "min": 0,
      "max": 4,
      "init": 3,
      "unit": "Key",
      "cut": 1,
      "op": ">=",
      "btnA": "🎹 Play Key 3 (E4 • 330 Hz)",
      "valA": 3,
      "btnB": "🤫 Release Keys (0 Hz)",
      "valB": 0,
      "alertTxt": "PLAYING NOTE! PWM Square Wave Vibrating!",
      "safeTxt": "Keys Released • duty_u16(0) Silent"
    },
    "hookupModules": [
      {
        "name": "1x4 KEYS #19",
        "pin": "K1..4→GP10..13",
        "picoPin": "GP10..13",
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
        "cls": "wire-line",
        "txt": "● 1×4 KEYPAD (#19): GND pin → Blue GND Rail | K1..K4 → <span class=\"pin-hl\">GP10</span>, <span class=\"pin-hl\">GP11</span>, <span class=\"pin-hl\">GP12</span>, <span class=\"pin-hl\">GP13</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● PIEZO BUZZER (#05): S (Signal) → <span class=\"pin-hl\">GP15</span> | – (GND) → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Buzzer Pin",
        "qEn": "Which GPIO pin drives the <span class=\"hl-en\">KY-006 Buzzer</span> via PWM?",
        "qTh": "ขาสัญญาณ S ของลำโพงเปียโซต่อเข้าที่ขาไหน?",
        "opts": [
          {
            "v": "15",
            "lbl": "Pin(15)",
            "ok": true,
            "en": "Right on! GP15 outputs the PWM tone to the buzzer.",
            "th": "ถูกต้องค่ะ! ขา GP15 ส่งคลื่นความถี่เสียงไปที่ลำโพง"
          },
          {
            "v": "10",
            "lbl": "Pin(10)",
            "ok": false,
            "en": "GP10 is Piano Key 1!",
            "th": "ขา GP10 ใช้รับสัญญาณปุ่มคีย์ที่ 1 ค่ะ"
          },
          {
            "v": "0",
            "lbl": "Pin(0)",
            "ok": false,
            "en": "Check the green wire in Hookup above (GP15).",
            "th": "ดูสายสีเขียวของลำโพงในผังด้านบนนะคะ (GP15)"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Middle C Hz",
        "qEn": "Look at the formula bar: how many Hz is <span class=\"hl-en\">Note C4 (Do)</span>?",
        "qTh": "ดูจากแถบสูตรด้านบน: โน้ต <span class=\"hl-th\">โด กลาง (C4)</span> มีความถี่กี่เฮิรตซ์?",
        "opts": [
          {
            "v": "262",
            "lbl": "262",
            "ok": true,
            "en": "Bravo! 262 Hz is concert Middle C!",
            "th": "เก่งมากค่ะ! 262 Hz คือความถี่มาตรฐานของเสียงโดกลาง"
          },
          {
            "v": "20",
            "lbl": "20",
            "ok": false,
            "en": "20 Hz is deep sub-bass barely audible to ears!",
            "th": "20 Hz ต่ำจนหูแทบไม่ได้ยินเลยค่ะ"
          },
          {
            "v": "9999",
            "lbl": "9999",
            "ok": false,
            "en": "9999 Hz is an ear-piercing dog whistle!",
            "th": "9999 Hz สูงปรี๊ดเหมือนนกหวีดเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Silence Buzzer",
        "qEn": "When no key is pressed, set `buz.duty_u16(...)` to what value for <span class=\"hl-en\">silence</span>?",
        "qTh": "เมื่อปล่อยนิ้วจากปุ่มทั้งหมด ต้องตั้งค่า `duty_u16` เป็นเท่าไหร่เพื่อ <span class=\"hl-th\">หยุดเสียง</span>?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Yes! 0% duty cycle stops all vibration = quiet!",
            "th": "ถูกต้องค่ะ! ค่า 0 คือหยุดส่งคลื่นไฟ ลำโพงจึงเงียบสนิท"
          },
          {
            "v": "30000",
            "lbl": "30000",
            "ok": false,
            "en": "30000 keeps the buzzer ringing non-stop!",
            "th": "ค่า 30000 จะทำให้ลำโพงดังค้างไม่ยอมหยุดค่ะ"
          },
          {
            "v": "65535",
            "lbl": "65535",
            "ok": false,
            "en": "65535 locks the pin HIGH DC—use 0!",
            "th": "ค่า 65535 จะจ่ายไฟตรงค้างไว้ ต้องใช้เลข 0 นะคะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM",
        "en": "Imports Pin for keys and PWM for musical tones.",
        "th": "ดึงคำสั่ง Pin อ่านคีย์กด และ PWM สร้างความถี่เสียงดนตรี"
      },
      {
        "c": "import time",
        "en": "Imports short loop timing delay.",
        "th": "นำเข้าชุดคำสั่งหน่วงเวลา"
      },
      {
        "c": "keys = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (10,11,12,13)]",
        "en": "Creates all 4 piano key inputs (GP10–GP13) in 1 neat list!",
        "th": "สร้างตัวแปรรับค่าคีย์เปียโนทั้ง 4 ปุ่ม (GP10–GP13) รวดเดียวในลิสต์"
      },
      {
        "c": "notes = [{{2}}, 294, 330, 392]",
        "en": "Frequencies in Hz for Do (C4), Re (D4), Mi (E4), Sol (G4)!",
        "th": "ความถี่เสียง (Hz) ของโน้ต โด (262), เร (294), มี (330), ซอล (392)!",
        "cp": "cp2"
      },
      {
        "c": "buz = PWM(Pin({{1}}))",
        "en": "Attaches PWM wave generator to the buzzer on GP15.",
        "th": "เชื่อมต่อตัวสร้างคลื่นเสียง PWM เข้ากับลำโพงที่ขา GP15",
        "cp": "cp1"
      },
      {
        "c": "while True:",
        "en": "Scans your fingers across all 4 keys continuously!",
        "th": "วนเช็กนิ้วที่กดบนแป้นทั้ง 4 คีย์อย่างรวดเร็ว!"
      },
      {
        "c": "    tone = 0",
        "en": "Assumes silence unless a pressed key is found.",
        "th": "ตั้งค่าเริ่มต้นให้เงียบไว้ก่อนหากยังไม่มีปุ่มถูกกด"
      },
      {
        "c": "    for i in range(4):",
        "en": "Checks Key 0, Key 1, Key 2, and Key 3.",
        "th": "ไล่ตรวจคีย์ตั้งแต่ปุ่มที่ 0 ถึงปุ่มที่ 3"
      },
      {
        "c": "        if keys[i].value() == 0: tone = notes[i]",
        "en": "If key i is pressed (0), picks its matching Hz note!",
        "th": "ถ้าปุ่มไหนถูกกดลง (อ่านได้ 0) ให้เลือกความถี่โน้ตของปุ่มนั้น!"
      },
      {
        "c": "    if tone > 0:",
        "en": "If a note was chosen, play it out loud!",
        "th": "ถ้ามีการกดเลือกโน้ต ให้สั่งบรรเลงเสียงออกมา!"
      },
      {
        "c": "        buz.freq(tone); buz.duty_u16(28000)",
        "en": "Vibrates the piezo disc at 'tone' Hz!",
        "th": "สั่งสั่นแผ่นเปียโซตามความถี่โน้ตที่เลือก"
      },
      {
        "c": "    else: buz.duty_u16({{3}})",
        "en": "Silences the buzzer cleanly the instant you let go.",
        "th": "ตัดเสียงให้เงียบทันทีที่ปล่อยนิ้วออกจากคีย์",
        "cp": "cp3"
      },
      {
        "c": "    time.sleep_ms(15)",
        "en": "Crisp 15 ms response time—zero lag!",
        "th": "ตอบสนองไวใน 15 มิลลิวินาที กดปุ๊บดังปั๊บ!"
      }
    ],
    "states": {
      "aTop": "NO KEY PRESSED",
      "aScreen": "duty_u16(0) • QUIET",
      "aEn": "pins = 1 (Pull-Up)",
      "aTh": "ปล่อยนิ้ว • ลำโพงเงียบ",
      "bTop": "KEY K1–K4 HELD",
      "bScreen": "262 / 294 / 330 / 392 Hz",
      "bEn": "Chiptune Melody!",
      "bTh": "บรรเลงเสียงโน้ต 8 บิต!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Plays non-stop? Check that the keypad's <span class=\"hl-en\">common pin</span> goes to GND (not 3V3)!",
        "th": "เสียงดังค้างตลอด? เช็กว่าขา <span class=\"hl-th\">ร่วม (Common)</span> ของแป้นกดต่อลงราง GND ไม่ใช่ 3V3"
      },
      {
        "color": "rose",
        "en": "2. Want louder sound? Stick a folded tape cone around the KY-006 sound hole!",
        "th": "อยากให้เสียงกังวานขึ้น? ลองม้วนกระดาษเป็นกรวยลำโพงเล็ก ๆ ครอบเหนือรูบัซเซอร์!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Octave Shift Slider (<span class=\"hl-en\">Box #20</span>) — Multiply `tone * 2` when fader slides up!",
        "th": "ต่อสไลเดอร์ <span class=\"hl-th\">Box #20</span> เพื่อดันคีย์ขึ้นเสียงสูงอีก 1 อ็อกเทฟ (`tone * 2`)!"
      },
      {
        "color": "green",
        "en": "2. Light-Up Stage (<span class=\"hl-en\">Box #12</span>) — Flash a different RGB pixel for each note!",
        "th": "พ่วงแถบไฟ <span class=\"hl-th\">Box #12</span> ให้สว่างคนละสีตามคีย์โน้ตที่กด!"
      },
      {
        "color": "amber",
        "en": "3. Big Speaker Upgrade (<span class=\"hl-en\">Box #21</span>) — Compare piezo tone vs the 8Ω magnetic speaker!",
        "th": "ลองฟังเทียบโทนเสียงของเปียโซกับลำโพงแม่เหล็กใน <span class=\"hl-th\">Box #21</span>!"
      }
    ]
  },
  {
    "id": "B-04",
    "level": "Beginner",
    "coverPill": "Auto Sunset Lamp",
    "titleEn": "Auto Sunset Night-Light!",
    "titleTh": "โคมไฟหัวเตียงสว่างอัตโนมัติเมื่อห้องมืด!",
    "theme": "sunset-lamp",
    "oledPreview": "DARK -> ON!",
    "callout": "GLOW!",
    "introEn": "Pair your <span class=\"hl-en\">LDR Light Sensor</span> with a <span class=\"hl-en\">10kΩ Resistor</span> so your RGB Strip turns on automatically at sunset!",
    "introTh": "จับคู่ <span class=\"hl-th\">เซนเซอร์วัดแสง LDR</span> กับตัวต้านทาน <span class=\"hl-th\">10kΩ</span> เพื่อให้แถบไฟสว่างขึ้นเองอัตโนมัติเมื่อปิดไฟห้อง!",
    "buddyEn": "\"An LDR's resistance drops in bright sun and climbs super high in the dark—just like smart streetlamps outside!\"",
    "buddyTh": "\"ค่าความต้านทานของ LDR จะต่ำลงเมื่อโดนแสงจ้า และพุ่งสูงขึ้นเมื่ออยู่ในความมืด เป็นหลักการเดียวกับไฟถนนอัตโนมัติเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Photoconductivity</span> — Light photons free electrons inside CdS semiconductor.",
        "th": "<span class=\"hl-th\">สารกึ่งตัวนำไวแสง</span> เมื่อแสงตกกระทบจะยอมให้กระแสไฟฟ้าไหลผ่านได้ดีขึ้น"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Sensor Voltage Divider</span> — Pairs LDR + fixed 10kΩ to create a measurable voltage.",
        "th": "<span class=\"hl-th\">วงจรแบ่งแรงดันเซนเซอร์</span> แปลงค่าความต้านทานที่เปลี่ยนไปให้กลายเป็นแรงดันโวลต์เข้าขา ADC"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Threshold Automation</span> — Triggers warm cozy light below your darkness cutoff.",
        "th": "<span class=\"hl-th\">ระบบเกณฑ์ตัดสินใจอัตโนมัติ</span> เปิดโคมไฟสีส้มอบอุ่นทันทีที่แสงต่ำกว่าค่าที่ตั้งไว้"
      }
    ],
    "parts": [
      "b01",
      "b06",
      "b02",
      "b12"
    ],
    "concept": {
      "inLabel": "LDR #06 + 10kΩ",
      "inSub": "มืด = โวลต์ต่ำ",
      "mcuLabel": "ADC(27)",
      "mcuSub": "เทียบค่าแสง",
      "outLabel": "RGB Strip #12",
      "outSub": "ไฟสีส้มหัวเตียง",
      "formula": "if light_adc < 22000: strip.fill((80, 35, 0))"
    },
    "conceptEn": "With LDR to <span class=\"hl-en\">3V3</span> and <span class=\"hl-en\">10kΩ</span> to GND, covering the LDR drops <span class=\"hl-en\">GP27</span> voltage below <span class=\"hl-en\">22000</span>.",
    "conceptTh": "เมื่อต่อ LDR เข้าฝั่ง 3V3 และต่อ 10kΩ ลงกราวด์ พอเอามือบังแสง แรงดันที่ขา <span class=\"hl-th\">GP27</span> จะลดต่ำกว่า <span class=\"hl-th\">22000</span> และสั่งเปิดไฟทันที",
    "gogglesEn": "Cup your hand over the LDR on the breadboard to simulate nighttime right at your desk!",
    "gogglesTh": "ทดลองบนโต๊ะได้ทันที แค่ <span class=\"hl-th\">ใช้ฝ่ามือป้องบังแสง</span> เหนือหัว LDR โคมไฟก็จะสว่างขึ้นมาเลย!",
    "sim": {
      "labelEn": "Slide Room Brightness (ADC Reading):",
      "labelTh": "ลองเลื่อนความสว่างของห้อง (มืด ↔ สว่างจ้า):",
      "min": 5000,
      "max": 55000,
      "init": 14000,
      "unit": "ADC",
      "cut": 22000,
      "op": "<",
      "btnA": "🌙 Cover LDR (Dark 11000)",
      "valA": 11000,
      "btnB": "☀️ Sunny Room (45000)",
      "valB": 45000,
      "alertTxt": "NIGHT DETECTED! Warm Sunset Strip ON!",
      "safeTxt": "Bright Room • Night-Light Saving Energy"
    },
    "hookupModules": [
      {
        "name": "LDR #06+10kΩ",
        "pin": "NODE → GP27",
        "picoPin": "GP27",
        "color": "#f59e0b"
      },
      {
        "name": "RGB STRIP #12",
        "pin": "DIN → GP28",
        "picoPin": "GP28",
        "color": "#ec4899"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● LIGHT DIVIDER (#06 + #02): LDR between <span class=\"pin-hl\">3V3</span> &amp; <span class=\"pin-hl\">GP27</span> | <span class=\"hl-en\">10kΩ</span> between <span class=\"pin-hl\">GP27</span> &amp; GND"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB STRIP (#12): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DIN → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Sensor Pin",
        "qEn": "Which ADC pin sits at the middle junction between <span class=\"hl-en\">LDR</span> and <span class=\"hl-en\">10kΩ</span>?",
        "qTh": "จุดกึ่งกลางระหว่างตัวรับแสง LDR กับตัวต้านทาน 10kΩ ต่อเข้าขาไหน?",
        "opts": [
          {
            "v": "27",
            "lbl": "ADC(27)",
            "ok": true,
            "en": "Correct! GP27 (ADC1) measures the light divider voltage.",
            "th": "ถูกต้องค่ะ! ขา GP27 อ่านแรงดันจากวงจรแบ่งแรงดันวัดแสง"
          },
          {
            "v": "28",
            "lbl": "ADC(28)",
            "ok": false,
            "en": "GP28 is driving our RGB LED strip!",
            "th": "ขา GP28 ใช้สั่งงานแถบไฟ RGB อยู่ค่ะ"
          },
          {
            "v": "5",
            "lbl": "ADC(5)",
            "ok": false,
            "en": "GP5 is digital only! Pick ADC(27).",
            "th": "ขา GP5 ไม่ใช่ขาแอนะล็อกค่ะ ต้องใช้ ADC(27)"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Dark Trigger",
        "qEn": "Voltage DROPS when dark. Turn the lamp ON when `lvl` is:",
        "qTh": "เมื่อมืดลง ค่าตัวเลขจะลดต่ำลง เราต้องสั่งเปิดไฟเมื่อ `lvl` เป็นอย่างไร?",
        "opts": [
          {
            "v": "< 22000",
            "lbl": "< 22000",
            "ok": true,
            "en": "Yes! Below 22000 = room is dark → lamp ON!",
            "th": "แม่นมากค่ะ! น้อยกว่า 22000 แปลว่าห้องมืดแล้ว → เปิดไฟหัวเตียง!"
          },
          {
            "v": "> 50000",
            "lbl": "> 50000",
            "ok": false,
            "en": "> 50000 only happens under bright sunshine!",
            "th": "มากกว่า 50000 คือตอนแดดส่องสว่างจ้าเลยค่ะ"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "read_u16() is unsigned (0..65535) and never < 0!",
            "th": "ค่า read_u16() เริ่มจาก 0 ไม่มีทางติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Daytime Save",
        "qEn": "During bright daytime (`else:`), fill the strip with what RGB tuple to turn it <span class=\"hl-en\">OFF</span>?",
        "qTh": "ในเวลากลางวันที่ห้องสว่าง (`else:`) ต้องใส่ค่า RGB อะไรเพื่อ <span class=\"hl-th\">ปิดไฟประหยัดพลังงาน</span>?",
        "opts": [
          {
            "v": "(0, 0, 0)",
            "lbl": "(0, 0, 0)",
            "ok": true,
            "en": "Spot on! Zero Red, Green, and Blue turns every pixel off.",
            "th": "ถูกต้องเลยค่ะ! (0, 0, 0) คือปิดแสงทั้งสามแม่สีสนิท"
          },
          {
            "v": "(90, 90, 90)",
            "lbl": "(90, 90, 90)",
            "ok": false,
            "en": "(90,90,90) shines bright white!",
            "th": "(90, 90, 90) จะสว่างเป็นแสงสีขาวจ้าเลยค่ะ"
          },
          {
            "v": "(90, 0, 0)",
            "lbl": "(90, 0, 0)",
            "ok": false,
            "en": "(90,0,0) glows bright red all day!",
            "th": "(90, 0, 0) จะติดไฟสีแดงค้างทั้งวันค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC",
        "en": "Loads digital Pin and analog ADC reader.",
        "th": "ดึงคำสั่งควบคุมขา Pin และตัวอ่านค่าแอนะล็อก ADC"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports RGB strip library and time delay.",
        "th": "นำเข้าชุดคำสั่งแถบไฟอัจฉริยะและคำสั่งหน่วงเวลา"
      },
      {
        "c": "ldr = ADC({{1}})",
        "en": "Reads light-dependent voltage divider on GP27.",
        "th": "ตั้งขา GP27 อ่านค่าความสว่างจากเซนเซอร์ LDR",
        "cp": "cp1"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "Initialises 8 addressable RGB pixels on GP28.",
        "th": "ตั้งค่าแถบไฟ RGB 8 ดวงที่ขา GP28"
      },
      {
        "c": "while True:",
        "en": "Checks room brightness every 0.2 seconds.",
        "th": "วนเช็กความสว่างในห้องทุก ๆ 0.2 วินาที"
      },
      {
        "c": "    lvl = ldr.read_u16()",
        "en": "Measures brightness from 0 (pitch black) to 65535 (bright).",
        "th": "อ่านระดับแสงเป็นตัวเลข 0 (มืดสนิท) ถึง 65535 (สว่างจ้า)"
      },
      {
        "c": "    if lvl {{2}}:",
        "en": "Triggers when room light drops below sunset threshold!",
        "th": "ทำงานทันทีเมื่อแสงในห้องมืดลงต่ำกว่าเกณฑ์ที่ตั้งไว้!",
        "cp": "cp2"
      },
      {
        "c": "        strip.fill((85, 35, 0))",
        "en": "Glows cozy warm sunset amber (Red=85, Green=35)!",
        "th": "เปิดแสงสีส้มอบอุ่นสบายตาเหมาะกับหัวเตียง"
      },
      {
        "c": "    else:",
        "en": "Otherwise the room is plenty bright...",
        "th": "แต่ถ้าในห้องสว่างดีอยู่แล้ว..."
      },
      {
        "c": "        strip.fill({{3}})",
        "en": "Turns pixels off automatically to save power!",
        "th": "สั่งดับไฟอัตโนมัติเพื่อประหยัดพลังงาน!",
        "cp": "cp3"
      },
      {
        "c": "    strip.write(); time.sleep_ms(200)",
        "en": "Updates the LED strip and pauses 200 ms.",
        "th": "ส่งข้อมูลสีออกแถบไฟและรอ 0.2 วินาที"
      }
    ],
    "states": {
      "aTop": "DAYLIGHT (> 22000)",
      "aScreen": "strip.fill((0, 0, 0))",
      "aEn": "Auto Power-Save OFF",
      "aTh": "ห้องสว่าง • ปิดไฟอัตโนมัติ",
      "bTop": "DARK ROOM (< 22000)",
      "bScreen": "WARM AMBER (85,35,0)",
      "bEn": "Cozy Sunset Glow!",
      "bTh": "ห้องมืด • เปิดไฟสีส้มอบอุ่น!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Always ON even in light? Check the <span class=\"hl-en\">10kΩ resistor</span> (Brown-Black-Black-Red-Brown) goes to GND!",
        "th": "ไฟติดค้างแม้ห้องสว่าง? เช็กว่าปักตัวต้านทาน <span class=\"hl-th\">10kΩ</span> ลงรางกราวด์ครบถ้วน"
      },
      {
        "color": "rose",
        "en": "2. Print `lvl` in Thonny Shell to fine-tune `22000` for your exact desk lamp!",
        "th": "สั่ง `print(lvl)` ดูค่าแสงจริงของห้องใน Thonny เพื่อปรับเลข `22000` ให้พอดีที่สุดได้"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Smooth Auto-Dimmer — Scale brightness inversely with `lvl` so it fades up gently!",
        "th": "อัปเกรดให้ไฟค่อย ๆ สว่างเรื่อ ๆ ตามความมืดแบบไร้รอยต่อ!"
      },
      {
        "color": "green",
        "en": "2. Smart Motion Saver (<span class=\"hl-en\">Box #07 PIR</span>) — Glow ONLY when dark AND someone walks by!",
        "th": "ต่อเซนเซอร์ <span class=\"hl-th\">PIR Box #07</span> เพิ่ม ให้ไฟติดเฉพาะตอนมืดและมีคนเดินผ่าน!"
      },
      {
        "color": "amber",
        "en": "3. Lux Meter Screen (<span class=\"hl-en\">Box #11 OLED</span>) — Graph live % brightness on screen!",
        "th": "ต่อจอ <span class=\"hl-th\">OLED Box #11</span> แสดงกราฟแท่งระดับความสว่างสด!"
      }
    ]
  },
  {
    "id": "B-05",
    "level": "Beginner",
    "coverPill": "OLED Emoji Animator",
    "titleEn": "OLED Hello & Emoji Animator!",
    "titleTh": "ป้ายชื่อดิจิทัลและหน้าการ์ตูนขยับตาบนจอ OLED!",
    "theme": "oled-emoji",
    "oledPreview": "( ^ _ ~ ) HI!",
    "callout": "WINK!",
    "introEn": "Bring your <span class=\"hl-en\">0.91\" I2C OLED</span> to life with blinking robot faces and button-switched <span class=\"hl-en\">desk status badges</span>!",
    "introTh": "ปลุกหน้าจอ <span class=\"hl-th\">OLED 0.91 นิ้ว</span> ให้มีชีวิตด้วยหน้าหุ่นยนต์กะพริบตา และกดปุ่มสลับ <span class=\"hl-th\">ป้ายสถานะประจำโต๊ะ</span>!",
    "buddyEn": "\"I2C lets Pico control 4,096 individual glowing pixels over just TWO data wires—SDA and SCL!\"",
    "buddyTh": "\"ระบบสื่อสาร I2C ช่วยให้เราสั่งเปิด-ปิดเม็ดพิกเซลถึง 4,096 จุดบนจอ โดยใช้สายข้อมูลแค่ 2 เส้นคือ SDA และ SCL!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">I2C Serial Bus</span> — Sends pixel frames at 400 kHz over GP0 &amp; GP1.",
        "th": "<span class=\"hl-th\">บัสสื่อสาร I2C</span> ส่งภาพความเร็วสูงผ่านสายข้อมูล GP0 และสายนาฬิกา GP1"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">(X, Y) Pixel Coordinates</span> — Top-left is `(0, 0)`, bottom-right is `(127, 31)`.",
        "th": "<span class=\"hl-th\">พิกัดกราฟิก (X, Y)</span> มุมซ้ายบนสุดคือ (0,0) กว้าง 128 สูง 32 พิกเซล"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Frame-Buffer Animation</span> — Alternating 2 frames creates smooth winking motion!",
        "th": "<span class=\"hl-th\">แอนิเมชันสลับเฟรม</span> วาดภาพ 2 จังหวะสลับกันจนดูเหมือนตัวการ์ตูนกะพริบตาจริง!"
      }
    ],
    "parts": [
      "b01",
      "b11",
      "b03"
    ],
    "concept": {
      "inLabel": "Button #03",
      "inSub": "สลับข้อความ",
      "mcuLabel": "I2C0 Bus",
      "mcuSub": "GP0 + GP1",
      "outLabel": "OLED #11",
      "outSub": "128×32 พิกเซล",
      "formula": "oled.fill(0) → oled.text(msg, x, y) → oled.show()"
    },
    "conceptEn": "Always call <span class=\"hl-en\">oled.fill(0)</span> to wipe the canvas, draw text at `(x, y)`, and call <span class=\"hl-en\">oled.show()</span> to display the frame!",
    "conceptTh": "ทุกเฟรมจะเริ่มด้วย <span class=\"hl-th\">oled.fill(0)</span> ล้างจอดำ วาดตัวอักษรตามพิกัด (x, y) แล้วสั่ง <span class=\"hl-th\">oled.show()</span> เพื่อฉายขึ้นจอจริง!",
    "gogglesEn": "OLED pixels make their own light (no backlight needed!), so black pixels draw almost zero battery power!",
    "gogglesTh": "เม็ดพิกเซล OLED เปล่งแสงเองทีละจุด พื้นที่สีดำบนจอจึงแทบไม่กินพลังงานไฟฟ้าเลย!",
    "sim": {
      "labelEn": "Toggle Animation Frame & Status Badge:",
      "labelTh": "ลองสลับเฟรมกะพริบตาและป้ายสถานะบนจอ:",
      "min": 0,
      "max": 2,
      "init": 1,
      "unit": "Badge",
      "cut": 1,
      "op": ">=",
      "btnA": "😉 Wink Badge (INVENTING!)",
      "valA": 2,
      "btnB": "😊 Smile Badge (MAKER LAB)",
      "valB": 0,
      "alertTxt": "OLED Frame 2: ( ^ _ ~ ) INVENTING!",
      "safeTxt": "OLED Frame 1: ( ^ _ ^ ) MAKER LAB"
    },
    "hookupModules": [
      {
        "name": "OLED #11",
        "pin": "SDA/SCL→GP0/1",
        "picoPin": "GP0/GP1",
        "color": "#0284c7"
      },
      {
        "name": "BUTTON #03",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-red",
        "txt": "● BUTTON (#03): Leg 1 → <span class=\"pin-hl\">GP14</span> | Leg 2 → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • I2C Pins",
        "qEn": "OLED `SDA` goes to GP0. Which pin connects to <span class=\"hl-en\">SCL</span> (Clock)?",
        "qTh": "ขา SDA ต่อเข้า GP0 แล้ว ขาสัญญาณนาฬิกา <span class=\"hl-th\">SCL</span> ต้องต่อเข้าขาไหน?",
        "opts": [
          {
            "v": "1",
            "lbl": "Pin(1)",
            "ok": true,
            "en": "Yes! GP0 (SDA) and GP1 (SCL) are Pico's I2C0 pair!",
            "th": "ถูกต้องค่ะ! GP0 และ GP1 คือคู่สายสื่อสาร I2C0 ของบอร์ด"
          },
          {
            "v": "14",
            "lbl": "Pin(14)",
            "ok": false,
            "en": "GP14 is our pushbutton!",
            "th": "ขา GP14 ใช้ต่อปุ่มกดสลับข้อความค่ะ"
          },
          {
            "v": "28",
            "lbl": "Pin(28)",
            "ok": false,
            "en": "Check the OLED Hookup line above (SCL → GP1).",
            "th": "ดูผังสายจอ OLED ด้านบนนะคะ (SCL → GP1)"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Screen Height",
        "qEn": "Your 0.91\" OLED is 128 pixels wide by how many pixels <span class=\"hl-en\">tall</span>?",
        "qTh": "จอ OLED ขนาด 0.91 นิ้ว มีความกว้าง 128 พิกเซล และมีความสูงกี่พิกเซล?",
        "opts": [
          {
            "v": "32",
            "lbl": "32",
            "ok": true,
            "en": "Exact! 0.91\" OLED modules are 128×32 pixels.",
            "th": "เป๊ะเลยค่ะ! จอรุ่น 0.91 นิ้วมีความละเอียด 128×32 พิกเซล"
          },
          {
            "v": "8",
            "lbl": "8",
            "ok": false,
            "en": "8 px only fits 1 single line of text—it's 32 px tall!",
            "th": "8 พิกเซลได้แค่ตัวหนังสือบรรทัดเดียวค่ะ จอนี้สูง 32 พิกเซล"
          },
          {
            "v": "500",
            "lbl": "500",
            "ok": false,
            "en": "500 is way bigger than a pocket OLED—pick 32!",
            "th": "500 ใหญ่เกินจอจิ๋วไปมากเลยค่ะ เลือก 32 นะคะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Display Frame",
        "qEn": "After drawing with `oled.text(...)`, which command pushes pixels onto the glass?",
        "qTh": "หลังวาดข้อความเสร็จ ต้องเรียกคำสั่งใดเพื่อให้ภาพปรากฏขึ้นบนหน้าจอจริง?",
        "opts": [
          {
            "v": "show",
            "lbl": "oled.show()",
            "ok": true,
            "en": "Spot on! Nothing changes on screen until oled.show() runs!",
            "th": "ถูกต้องค่ะ! ภาพจะถูกฉายขึ้นจอก็ต่อเมื่อสั่ง oled.show()"
          },
          {
            "v": "clear",
            "lbl": "oled.clear()",
            "ok": false,
            "en": "SSD1306 uses fill(0) to clear and show() to display!",
            "th": "ไลบรารีนี้ใช้ fill(0) ล้างจอ และใช้ show() แสดงภาพค่ะ"
          },
          {
            "v": "off",
            "lbl": "oled.off()",
            "ok": false,
            "en": "off() puts the screen to sleep!",
            "th": "off() จะสั่งปิดหน้าจอดับไปเลยค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, I2C",
        "en": "Loads Pin and I2C communication controller.",
        "th": "ดึงคำสั่งควบคุมขา Pin และระบบสื่อสารจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports SSD1306 OLED screen driver and timer.",
        "th": "นำเข้าไดรเวอร์จอ OLED (ssd1306) และคำสั่งเวลา"
      },
      {
        "c": "i2c = I2C(0, sda=Pin(0), scl=Pin({{1}}))",
        "en": "Starts I2C0 on GP0 (SDA) and GP1 (SCL).",
        "th": "เปิดบัส I2C0 ที่ขา GP0 และ GP1",
        "cp": "cp1"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, {{2}}, i2c)",
        "en": "Initialises our 128×32 OLED pixel buffer.",
        "th": "ตั้งค่าขนาดหน้าจอ 128×32 พิกเซล",
        "cp": "cp2"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "Button on GP14 switches your desk status title!",
        "th": "ปุ่มกดที่ขา GP14 สำหรับสลับป้ายข้อความ"
      },
      {
        "c": "tags = [\"MAKER LAB\", \"CODING NOW!\", \"DO NOT DISTURB\"]",
        "en": "3 fun desk-sign messages to cycle through.",
        "th": "ข้อความป้ายตั้งโต๊ะ 3 แบบให้กดสลับเล่น"
      },
      {
        "c": "idx = 0; wink = False",
        "en": "Tracks current message index and eye-wink frame.",
        "th": "ตัวแปรจำข้อความปัจจุบันและจังหวะกะพริบตา"
      },
      {
        "c": "while True:",
        "en": "Animates the face and checks the button!",
        "th": "วนลูปขยับหน้าตัวการ์ตูนและเช็กปุ่มกด"
      },
      {
        "c": "    if btn.value() == 0: idx = (idx + 1) % 3",
        "en": "Cycles to the next badge whenever button is pressed.",
        "th": "เมื่อกดปุ่ม ให้เปลี่ยนเป็นป้ายข้อความถัดไป"
      },
      {
        "c": "    wink = not wink; oled.fill(0)",
        "en": "Flips wink True/False and wipes the screen clean.",
        "th": "สลับเฟรมกะพริบตา และล้างภาพเก่าบนจอก่อนวาดใหม่"
      },
      {
        "c": "    face = \"( ^ _ ~ ) *\" if wink else \"( ^ _ ^ )\"",
        "en": "Picks winking face or smiling face!",
        "th": "เลือกวาดหน้าขยิบตา หรือหน้ายิ้มแฉ่ง!"
      },
      {
        "c": "    oled.text(face, 16, 2); oled.text(tags[idx], 8, 20)",
        "en": "Draws face on top row (y=2) and badge on bottom (y=20).",
        "th": "วางหน้าการ์ตูนบรรทัดบน (y=2) และป้ายชื่อบรรทัดล่าง (y=20)"
      },
      {
        "c": "    oled.{{3}}(); time.sleep_ms(350)",
        "en": "Displays the frame for 0.35 seconds!",
        "th": "ส่งภาพออกหน้าจอจริงและคงไว้ 0.35 วินาที!",
        "cp": "cp3"
      }
    ],
    "states": {
      "aTop": "FRAME A (SMILE)",
      "aScreen": "( ^ _ ^ ) MAKER LAB",
      "aEn": " crisp White Pixels",
      "aTh": "เฟรมปกติ • หน้ายิ้มสดใส",
      "bTop": "FRAME B (WINK!)",
      "aScreen2": "",
      "bScreen": "( ^ _ ~ ) CODING NOW!",
      "bEn": "Button Cycles Sign!",
      "bTh": "ขยิบตาน่ารัก • กดสลับป้าย!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. `OSError: ENODEV`? Swap <span class=\"hl-en\">SDA (GP0)</span> and <span class=\"hl-en\">SCL (GP1)</span> or check 3V3 power!",
        "th": "ขึ้น Error หาจอไม่เจอ? เช็กว่าสาย <span class=\"hl-th\">SDA (GP0) กับ SCL (GP1)</span> ไม่ได้เสียบสลับกัน"
      },
      {
        "color": "rose",
        "en": "2. Install `ssd1306.py` once in Thonny: Tools → Manage Packages → search `micropython-ssd1306`!",
        "th": "หากยังไม่มีไลบรารีจอ ใน Thonny กด Tools → Manage Packages ค้นหา `micropython-ssd1306` กดติดตั้งครั้งเดียวจบค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Pixel Border Frame — Use `oled.rect(0, 0, 128, 32, 1)` to draw a glowing border box!",
        "th": "เติมคำสั่ง `oled.rect(0,0,128,32,1)` ตีกรอบสี่เหลี่ยมรอบป้ายชื่อให้เท่ขึ้น!"
      },
      {
        "color": "green",
        "en": "2. Scroll Marquee — Shift `x` from `128` down to `-80` for a moving news ticker!",
        "th": "ขยับค่าพิกัด `x` ทีละน้อยเพื่อให้ตัวอักษรวิ่งเลื่อนเหมือนป้ายไฟสนามบิน!"
      },
      {
        "color": "amber",
        "en": "3. Joystick Eyes (<span class=\"hl-en\">Box #14</span>) — Make the robot eyes look left/right with the joystick!",
        "th": "ต่อจอยสติ๊ก <span class=\"hl-th\">Box #14</span> บังคับลูกตาหุ่นยนต์ให้กลอกซ้าย-ขวาตามมือ!"
      }
    ]
  },
  {
    "id": "B-06",
    "level": "Beginner",
    "coverPill": "Shake-to-Roll Dice",
    "titleEn": "Shake-to-Roll Digital OLED Dice!",
    "titleTh": "ลูกเต๋าดิจิทัลเขย่าทอยแต้มบนจอ OLED!",
    "theme": "shake-dice",
    "oledPreview": "DICE ROLL: [6]",
    "callout": "ROLL 6!",
    "introEn": "Tilt or shake your board so the <span class=\"hl-en\">KY-020 Tilt Switch</span> triggers a drumroll beep and rolls <span class=\"hl-en\">1 to 6</span> on OLED!",
    "introTh": "เขย่าหรือเอียงบอร์ดให้ <span class=\"hl-th\">เซนเซอร์ตรวจจับการเอียง</span> สั่งรัวเสียงกลองลุ้นระทึกแล้วสุ่มแต้มลูกเต๋า <span class=\"hl-th\">1 ถึง 6</span> ขึ้นจอ!",
    "buddyEn": "\"Inside Box #09 is a tiny conductive metal ball! Tilting rolls the ball onto two gold pins to close the switch!\"",
    "buddyTh": "\"ข้างในท่อของ Box #09 มีลูกเหล็กจิ๋วซ่อนอยู่! พอเราเขย่า ลูกเหล็กจะกลิ้งไปแตะขาโลหะให้ไฟไหลครบวงจร!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Gravity &amp; Inertia</span> — Mechanical ball-switch senses tilt and motion.",
        "th": "<span class=\"hl-th\">แรงโน้มถ่วงและความเฉื่อย</span> ลูกเหล็กกลิ้งตัดต่อสัญญาณดิจิทัลตามการเขย่า"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Pseudo-Random Numbers</span> — `random.randint(1, 6)` picks fair dice faces.",
        "th": "<span class=\"hl-th\">การสุ่มตัวเลขทางคณิตศาสตร์</span> สุ่มผลลัพธ์ 1 ถึง 6 อย่างยุติธรรมทุกตา"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Suspense Animation Loop</span> — Flashes fast numbers with rising tones before locking!",
        "th": "<span class=\"hl-th\">ลูปสร้างจังหวะลุ้นแต้ม</span> สุ่มตัวเลขวิ่งเร็ว ๆ พร้อมเสียงไล่ระดับก่อนหยุดที่แต้มจริง!"
      }
    ],
    "parts": [
      "b01",
      "b09",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Tilt #09",
      "inSub": "เขย่าลูกเหล็ก",
      "mcuLabel": "randint(1,6)",
      "mcuSub": "สุ่มแต้มเต๋า",
      "outLabel": "OLED + Buzzer",
      "outSub": "โชว์แต้ม + เสียง",
      "formula": "roll = random.randint(1, 6)"
    },
    "conceptEn": "Shaking changes <span class=\"hl-en\">tilt.value()</span>, launching an 8-step shuffling drumroll before landing on your final <span class=\"hl-en\">1–6</span> roll!",
    "conceptTh": "เมื่อเขย่าจนสถานะ <span class=\"hl-th\">tilt.value()</span> เปลี่ยนไป โปรแกรมจะหมุนตัวเลขหลอกล่อ 8 จังหวะพร้อมเสียงติ๊ด ก่อนหยุดโชว์แต้มสุดท้าย!",
    "gogglesEn": "Use this real electronic dice for family board games—zero lost dice under the sofa!",
    "gogglesTh": "เอาไปใช้ทอยเล่นบอร์ดเกมกับครอบครัวได้จริงเลย ลูกเต๋าไม่กระเด็นหายใต้โซฟาแน่นอน!",
    "sim": {
      "labelEn": "Shake Tilt Sensor to Roll Dice (1–6):",
      "labelTh": "ลองกดเขย่าทอยลูกเต๋าดิจิทัล (แต้ม 1–6):",
      "min": 1,
      "max": 6,
      "init": 6,
      "unit": "Pips",
      "cut": 5,
      "op": ">=",
      "btnA": "🎲 Shake Lucky Roll (6!)",
      "valA": 6,
      "btnB": "🎲 Roll Low (2)",
      "valB": 2,
      "alertTxt": "CRITICAL ROLL! [ 6 ] + Victory Fanfare!",
      "safeTxt": "Rolled [ 2 ] on OLED Screen"
    },
    "hookupModules": [
      {
        "name": "TILT #09",
        "pin": "S → GP14",
        "picoPin": "GP14",
        "color": "#f59e0b"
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
        "cls": "wire-amber",
        "txt": "● TILT MODULE (#09): S → <span class=\"pin-hl\">GP14</span> | Middle (+) → <span class=\"pin-hl\">3V3</span> | – → GND"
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
        "tag": "Slot [1] • Tilt Pin",
        "qEn": "Which GPIO pin listens to the <span class=\"hl-en\">KY-020 Tilt Sensor</span>?",
        "qTh": "ขาสัญญาณ S ของเซนเซอร์เอียงต่อเข้าที่ขาไหนของบอร์ด?",
        "opts": [
          {
            "v": "14",
            "lbl": "Pin(14)",
            "ok": true,
            "en": "Yes! GP14 detects the tilt ball rattling!",
            "th": "ถูกต้องค่ะ! ขา GP14 คอยตรวจจับจังหวะลูกเหล็กกลิ้ง"
          },
          {
            "v": "0",
            "lbl": "Pin(0)",
            "ok": false,
            "en": "GP0 is OLED SDA!",
            "th": "ขา GP0 ใช้ส่งภาพขึ้นจอ OLED ค่ะ"
          },
          {
            "v": "15",
            "lbl": "Pin(15)",
            "ok": false,
            "en": "GP15 is the piezo buzzer!",
            "th": "ขา GP15 ใช้ต่อลำโพงบัซเซอร์ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Dice Range",
        "qEn": "A standard cube die has 6 faces. Fill `random.randint(1, ...)` with:",
        "qTh": "ลูกเต๋ามาตรฐานมี 6 หน้า ต้องใส่ตัวเลขสูงสุดใน `randint(1, ...)` เป็นเลขอะไร?",
        "opts": [
          {
            "v": "6",
            "lbl": "6",
            "ok": true,
            "en": "Correct! randint(1, 6) includes BOTH 1 and 6!",
            "th": "แม่นมากค่ะ! randint(1, 6) จะสุ่มตั้งแต่ 1 ถึง 6 ครบทุกหน้า"
          },
          {
            "v": "5",
            "lbl": "5",
            "ok": false,
            "en": "randint(1, 5) could never roll a 6!",
            "th": "ถ้าใส่ 5 จะไม่มีวันทอยได้แต้ม 6 เลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Max must be >= min (1)!",
            "th": "ค่าสูงสุดต้องมากกว่าหรือเท่ากับ 1 นะคะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • State Change",
        "qEn": "Detect a shake whenever the new tilt reading is <span class=\"hl-en\">NOT equal</span> (`!=`) to `last`:",
        "qTh": "ตรวจจับการเขย่าเมื่อค่าใหม่ <span class=\"hl-th\">ไม่เท่ากับ</span> ค่าก่อนหน้า (`last`) ด้วยเครื่องหมายใด?",
        "opts": [
          {
            "v": "!=",
            "lbl": "!= last",
            "ok": true,
            "en": "Spot on! != triggers on every tilt transition!",
            "th": "ถูกต้องเลยค่ะ! != แปลว่าไม่เท่ากับ พอเอียงปุ๊บค่าเปลี่ยนก็ทอยทันที"
          },
          {
            "v": "==",
            "lbl": "== last",
            "ok": false,
            "en": "== means nothing moved—it would roll endlessly while sitting still!",
            "th": "== แปลว่าค่าเหมือนเดิม ลูกเต๋าจะทอยเองรัว ๆ ตอนวางนิ่ง ๆ ค่ะ"
          },
          {
            "v": "+",
            "lbl": "+ last",
            "ok": false,
            "en": "+ adds numbers instead of comparing them!",
            "th": "+ เป็นการบวกเลข ไม่ใช่การเปรียบเทียบเงื่อนไขค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM audio, and I2C display tools.",
        "th": "ดึงคำสั่งขา Pin, เสียง PWM และจอภาพ I2C"
      },
      {
        "c": "import ssd1306, random, time",
        "en": "Imports OLED driver, random dice generator, and timer.",
        "th": "นำเข้าไดรเวอร์จอ OLED, ตัวสุ่มตัวเลข random และเวลา"
      },
      {
        "c": "tilt = Pin({{1}}, Pin.IN, Pin.PULL_UP)",
        "en": "Reads the KY-020 tilt switch on GP14.",
        "th": "ตั้งขา GP14 รับสัญญาณการเขย่าจากเซนเซอร์เอียง",
        "cp": "cp1"
      },
      {
        "c": "buz = PWM(Pin(15))",
        "en": "Piezo buzzer on GP15 for drumroll sound effects.",
        "th": "ตั้งลำโพงบัซเซอร์ที่ขา GP15 สำหรับทำเสียงลุ้นแต้ม"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Sets up 128×32 OLED on GP0 & GP1.",
        "th": "เปิดหน้าจอ OLED ขนาด 128×32 ที่ขา GP0 และ GP1"
      },
      {
        "c": "oled.text(\"SHAKE TO ROLL!\", 8, 12); oled.show()",
        "en": "Prompts player to shake the dice!",
        "th": "ขึ้นข้อความชวนให้เขย่าทอยลูกเต๋า"
      },
      {
        "c": "last = tilt.value()",
        "en": "Remembers starting tilt position.",
        "th": "บันทึกสถานะมุมเอียงเริ่มต้นไว้เทียบ"
      },
      {
        "c": "while True:",
        "en": "Watches for any tilt or shake movement.",
        "th": "วนเช็กการขยับเขย่าบอร์ดตลอดเวลา"
      },
      {
        "c": "    cur = tilt.value()",
        "en": "Reads current tilt ball contact.",
        "th": "อ่านค่าเซนเซอร์เอียง ณ ปัจจุบัน"
      },
      {
        "c": "    if cur {{3}} last:",
        "en": "If the ball moved to a new state, roll the dice!",
        "th": "ถ้าค่าเปลี่ยนไปจากเดิม (มีการเขย่า) ให้เริ่มสุ่มลูกเต๋า!",
        "cp": "cp3"
      },
      {
        "c": "        for step in range(8):",
        "en": "8-frame shuffling drumroll animation!",
        "th": "วนสุ่มตัวเลขวิ่งเร็ว ๆ 8 จังหวะให้ลุ้นสนุก!"
      },
      {
        "c": "            n = random.randint(1, {{2}})",
        "en": "Picks a fair random integer from 1 to 6.",
        "th": "สุ่มแต้มลูกเต๋าตั้งแต่ 1 ถึง 6",
        "cp": "cp2"
      },
      {
        "c": "            oled.fill(0); oled.text(\"DICE: [ \" + str(n) + \" ]\", 18, 12); oled.show()",
        "en": "Displays the big dice number centered on OLED.",
        "th": "วาดตัวเลขแต้มลูกเต๋าขึ้นกลางหน้าจอ"
      },
      {
        "c": "            buz.freq(400 + step*90); buz.duty_u16(22000); time.sleep_ms(70); buz.duty_u16(0)",
        "en": "Plays rising arcade pitch on each shuffle!",
        "th": "ไล่เสียงโน้ตสูงขึ้นเรื่อย ๆ ตามจังหวะลุ้นแต้ม!"
      },
      {
        "c": "        last = tilt.value()",
        "en": "Saves new resting tilt state until next shake.",
        "th": "จำสถานะใหม่ไว้ รอจนกว่าจะเขย่าครั้งต่อไป"
      }
    ],
    "states": {
      "aTop": "RESTING ON DESK",
      "aScreen": "SHAKE TO ROLL!",
      "aEn": "Waiting for Tilt",
      "aTh": "วางนิ่ง • รอจังหวะเขย่า",
      "bTop": "SHAKEN! (cur != last)",
      "bScreen": "DICE: [ 6 ] ♪♪♪",
      "bEn": "Drumroll + Random 1–6!",
      "bTh": "รัวเสียงลุ้น + โชว์แต้มสุ่ม!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Doesn't trigger? Tilt past <span class=\"hl-en\">45 degrees</span> so the metal ball rolls inside the tube!",
        "th": "เขย่าเบาไปไม่ติด? เอียงบอร์ดเกิน <span class=\"hl-th\">45 องศา</span> เพื่อให้ลูกเหล็กกลิ้งไปแตะขั้วสวิตช์"
      },
      {
        "color": "rose",
        "en": "2. Rolls twice? Add `time.sleep_ms(300)` right after the drumroll finishes!",
        "th": "หยุดวางแล้วทอยซ้ำ? เติม `time.sleep_ms(300)` ท้ายลูปเพื่อรอให้ลูกเหล็กนิ่งสนิท"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Double Dice (2d6) — Roll `a = randint(1,6)` and `b = randint(1,6)` for Monopoly!",
        "th": "สุ่มลูกเต๋า 2 ลูกพร้อมกัน (`a + b`) สำหรับเล่นเกมเศรษฐี!"
      },
      {
        "color": "green",
        "en": "2. D20 RPG Mode (<span class=\"hl-en\">Box #03 Button</span>) — Press a button to switch between D6 and D20!",
        "th": "เพิ่มปุ่มสลับโหมดลูกเต๋า 6 หน้า เป็นลูกเต๋า 20 หน้า (`randint(1, 20)`)!"
      },
      {
        "color": "amber",
        "en": "3. Jackpot Halo (<span class=\"hl-en\">Box #17 Ring</span>) — Flash rainbow gold whenever you roll a 6!",
        "th": "พ่วงวงแหวนไฟ <span class=\"hl-th\">Box #17</span> ให้กระพริบสีทองฉลองทุกครั้งที่ทอยได้แต้ม 6!"
      }
    ]
  },
  {
    "id": "B-07",
    "level": "Beginner",
    "coverPill": "DJ Fader Light Bar",
    "titleEn": "DJ Fader Light Bar Graph!",
    "titleTh": "สไลเดอร์ดีเจควบคุมกราฟแท่งไฟสีเสียง!",
    "theme": "dj-fader",
    "oledPreview": "FADER: 88%",
    "callout": "SLIDE!",
    "introEn": "Slide your <span class=\"hl-en\">10K Linear Mixer Fader</span> to push a glowing <span class=\"hl-en\">Green → Yellow → Red</span> VU bar across the RGB Strip!",
    "introTh": "เลื่อน <span class=\"hl-th\">สไลเดอร์มิกเซอร์แนวยาว</span> เพื่อดันกราฟแท่งไฟ <span class=\"hl-th\">เขียว → เหลือง → แดง</span> วิ่งขึ้นลงเหมือนคอนโซลดีเจ!",
    "buddyEn": "\"Unlike a round knob, a linear slide potentiometer moves in a straight line—so your eyes see voltage position directly!\"",
    "buddyTh": "\"สไลเดอร์ Box #20 ทำงานเหมือนปุ่มหมุนแต่เลื่อนเป็นเส้นตรง ทำให้เรามองเห็นตำแหน่งระดับแรงดันไฟฟ้าได้ด้วยตาเปล่าเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Linear Resistance Track</span> — Straight carbon strip divides 3.3V proportionally.",
        "th": "<span class=\"hl-th\">รางความต้านทานเชิงเส้น</span> แบ่งแรงดันไฟฟ้า 0–3.3V ตามระยะทางที่เลื่อนก้าน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">VU-Meter Colour Zones</span> — Pixels 0–3 Green, 4–5 Yellow, 6–7 Peak Red!",
        "th": "<span class=\"hl-th\">การแบ่งโซนสีกราฟแท่ง</span> ระดับต่ำสีเขียว ระดับกลางสีเหลือง และระดับพีคสีแดง!"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Real-Time Bar Rendering</span> — Redraws 8 pixels smoothly at 25 frames/sec.",
        "th": "<span class=\"hl-th\">การวาดกราฟความเร็วสูง</span> อัปเดตแท่งไฟลื่นไหล 25 เฟรมต่อวินาที"
      }
    ],
    "parts": [
      "b01",
      "b20",
      "b12"
    ],
    "concept": {
      "inLabel": "Slide Fader #20",
      "inSub": "เลื่อนซ้าย-ขวา",
      "mcuLabel": "ADC(26)",
      "mcuSub": "คำนวณ 0..8 ดวง",
      "outLabel": "RGB Strip #12",
      "outSub": "กราฟ เขียว-เหลือง-แดง",
      "formula": "bars = (fader.read_u16() * 9) // 65536   # 0 to 8 LEDs"
    },
    "conceptEn": "Sliding from 0% to 100% scales <span class=\"hl-en\">bars</span> from `0` (all dark) to `8` (full peak bar lit!).",
    "conceptTh": "เมื่อเลื่อนก้านสไลเดอร์จากซ้ายสุดไปขวาสุด ค่า <span class=\"hl-th\">bars</span> จะเปลี่ยนจาก 0 ดวง ไปจนสว่างเต็ม 8 ดวง!",
    "gogglesEn": "Box #20 has dual outputs (OTA & OTB)—connect either signal pin to GP26, VCC to 3V3, and GND to GND!",
    "gogglesTh": "โมดูลสไลเดอร์ <span class=\"hl-th\">Box #20</span> มีขาออกคู่ (OTA/OTB) เลือกต่อขาสัญญาณช่องใดช่องหนึ่งเข้า GP26 ได้เลย!",
    "sim": {
      "labelEn": "Slide DJ Mixer Fader (0 – 8 Bars):",
      "labelTh": "ลองเลื่อนก้านสไลเดอร์ดีเจ (0 – 8 ขีด):",
      "min": 0,
      "max": 8,
      "init": 7,
      "unit": "LEDs",
      "cut": 6,
      "op": ">=",
      "btnA": "🔥 Push to Peak (8 LEDs)",
      "valA": 8,
      "btnB": "🟢 Chill Level (3 LEDs)",
      "valB": 3,
      "alertTxt": "RED PEAK ZONE! Bars 6–7 Lit!",
      "safeTxt": "Green/Yellow Safe Mix Zone"
    },
    "hookupModules": [
      {
        "name": "FADER #20",
        "pin": "OUT → GP26",
        "picoPin": "GP26",
        "color": "#e11d48"
      },
      {
        "name": "RGB STRIP #12",
        "pin": "DIN → GP28",
        "picoPin": "GP28",
        "color": "#0284c7"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● SLIDE FADER (#20): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OTA (Output) → <span class=\"pin-hl\">GP26</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB STRIP (#12): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DIN → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Fader ADC",
        "qEn": "Which ADC pin reads the <span class=\"hl-en\">Linear Slide Fader</span>?",
        "qTh": "สายสัญญาณจากสไลเดอร์ต่อเข้าขาแอนะล็อกขาไหน?",
        "opts": [
          {
            "v": "26",
            "lbl": "ADC(26)",
            "ok": true,
            "en": "Yes! GP26 reads the fader's 0–3.3V analog voltage.",
            "th": "ถูกต้องค่ะ! ขา GP26 รับค่าแรงดันจากก้านสไลเดอร์"
          },
          {
            "v": "28",
            "lbl": "ADC(28)",
            "ok": false,
            "en": "GP28 outputs digital data to the RGB Strip!",
            "th": "ขา GP28 ใช้ส่งข้อมูลไฟไปที่แถบ RGB ค่ะ"
          },
          {
            "v": "1",
            "lbl": "ADC(1)",
            "ok": false,
            "en": "GP1 is not an ADC pin—use ADC(26)!",
            "th": "ขา GP1 ไม่ใช่ขาอ่านค่าแอนะล็อกค่ะ เลือก ADC(26) นะคะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 0 to 8 Bars",
        "qEn": "To get `0` up to `8` lit LEDs (`9` levels total), multiply `read_u16()` by:",
        "qTh": "ต้องการระดับไฟตั้งแต่ 0 ถึง 8 ดวง (รวม 9 ระดับ) ต้องคูณค่าที่อ่านได้ด้วยเลขอะไร?",
        "opts": [
          {
            "v": "9",
            "lbl": "* 9",
            "ok": true,
            "en": "Exact! 65535 * 9 // 65536 = 8 max bars!",
            "th": "เป๊ะเลยค่ะ! คูณ 9 แล้วหาร 65536 จะได้ค่าตั้งแต่ 0 ถึง 8 ดวงครบพอดี"
          },
          {
            "v": "2",
            "lbl": "* 2",
            "ok": false,
            "en": "* 2 would only light 0 or 1 LED!",
            "th": "คูณ 2 จะติดไฟแค่ดวงเดียวค่ะ"
          },
          {
            "v": "100",
            "lbl": "* 100",
            "ok": false,
            "en": "* 100 would go up to 99 and exceed our 8-LED strip!",
            "th": "คูณ 100 ค่าจะพุ่งเกินจำนวนหลอด 8 ดวงค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Peak Red Zone",
        "qEn": "Green is `< 4`, Yellow is `< 6`. That leaves pixels `6` and `7` glowing:",
        "qTh": "ดวงแรก ๆ เป็นสีเขียว ถัดมาเป็นสีเหลือง ส่วนดวงท้ายสุด (6–7) ของ VU Meter ควรเป็นสีอะไร?",
        "opts": [
          {
            "v": "(90, 0, 0)",
            "lbl": "Red (90,0,0)",
            "ok": true,
            "en": "Awesome! Peak LEDs 6 & 7 glow hot DJ Red!",
            "th": "ยอดเยี่ยมค่ะ! ขีดบนสุดเป็นสีแดงเตือนระดับพีคเหมือนมิกเซอร์จริง!"
          },
          {
            "v": "(0, 0, 0)",
            "lbl": "Off (0,0,0)",
            "ok": false,
            "en": "(0,0,0) would leave the top of your bar invisible!",
            "th": "(0,0,0) จะทำให้ขีดบนสุดดับมืดไปเลยค่ะ"
          },
          {
            "v": "(0, 80, 0)",
            "lbl": "Green (0,80,0)",
            "ok": false,
            "en": "We already used Green for the bottom zone!",
            "th": "สีเขียวเราใช้กับขีดล่างสุดไปแล้วค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC",
        "en": "Imports Pin and ADC analog converter.",
        "th": "ดึงคำสั่งขา Pin และตัวอ่านค่าแอนะล็อก ADC"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports NeoPixel strip driver and timer.",
        "th": "นำเข้าชุดคำสั่งแถบไฟ RGB และตัวหน่วงเวลา"
      },
      {
        "c": "fader = ADC({{1}})",
        "en": "Reads the 10K linear slide fader on GP26.",
        "th": "ตั้งขา GP26 อ่านตำแหน่งก้านสไลเดอร์",
        "cp": "cp1"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "Sets up 8 RGB bar-graph LEDs on GP28.",
        "th": "ตั้งค่าแถบไฟกราฟแท่ง 8 ดวงที่ขา GP28"
      },
      {
        "c": "while True:",
        "en": "Updates the VU bar graph smoothly!",
        "th": "วนลูปอัปเดตกราฟแท่งไฟตามมือเลื่อนแบบสด ๆ"
      },
      {
        "c": "    bars = (fader.read_u16() * {{2}}) // 65536",
        "en": "Maps fader travel onto 0..8 active bars.",
        "th": "แปลงระยะสไลเดอร์เป็นจำนวนขีดไฟ 0 ถึง 8 ดวง",
        "cp": "cp2"
      },
      {
        "c": "    strip.fill((0, 0, 0))",
        "en": "Clears bar graph before drawing current height.",
        "th": "ล้างแถบไฟก่อนวาดความสูงกราฟรอบใหม่"
      },
      {
        "c": "    for i in range(bars):",
        "en": "Colours each active pixel by its height zone!",
        "th": "ไล่กำหนดสีไฟแต่ละดวงตามระดับความสูงของกราฟ!"
      },
      {
        "c": "        if i < 4: strip[i] = (0, 75, 15)",
        "en": "Bottom 4 pixels glow Emerald Green.",
        "th": "4 ดวงแรกสว่างเป็นสีเขียว"
      },
      {
        "c": "        elif i < 6: strip[i] = (85, 65, 0)",
        "en": "Middle 2 pixels glow Warm Yellow.",
        "th": "2 ดวงกลางสว่างเป็นสีเหลือง"
      },
      {
        "c": "        else: strip[i] = {{3}}",
        "en": "Top 2 peak pixels blaze DJ Red!",
        "th": "2 ดวงบนสุดสว่างเป็นสีแดงโซนพีค!",
        "cp": "cp3"
      },
      {
        "c": "    strip.write(); time.sleep_ms(35)",
        "en": "Blasts colours to the strip every 35 ms.",
        "th": "ส่งสัญญาณสีออกแถบไฟทุก ๆ 35 มิลลิวินาที"
      }
    ],
    "states": {
      "aTop": "FADER LOW (30%)",
      "aScreen": "[G][G][G][ ][ ][ ][ ][ ]",
      "aEn": "3 Green Bars Lit",
      "aTh": "เลื่อนต่ำ • กราฟสีเขียว 3 ขีด",
      "bTop": "FADER MAX (100%)",
      "bScreen": "[G][G][G][G][Y][Y][R][R]",
      "bEn": "Full 8-LED VU Peak!",
      "bTh": "ดันสุด • พุ่งแตะโซนสีแดง!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Bar moves opposite to your hand? Flip the fader module 180° on your desk!",
        "th": "เลื่อนขึ้นแต่ไฟลดลง? หมุนกลับด้านตัวโมดูลสไลเดอร์บนโต๊ะ 180 องศาได้เลย!"
      },
      {
        "color": "rose",
        "en": "2. Always ensure fader `VCC` is on `3V3` (never 5V) so ADC stays within 3.3V!",
        "th": "ต่อขา VCC ของสไลเดอร์เข้าไฟ <span class=\"hl-th\">3V3 เสมอ</span> เพื่อไม่ให้แรงดันเกินลิมิตขา ADC"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Peak-Hold Dot — Keep the highest pixel lit in white for 1 second like pro mixers!",
        "th": "ทำจุดสีขาวค้างที่ยอดสูงสุด 1 วินาที (Peak Hold) เหมือนเครื่องเสียงสตูดิโอ!"
      },
      {
        "color": "green",
        "en": "2. Siren Pitch Slider (<span class=\"hl-en\">Box #05</span>) — Slide pitch from 200 Hz to 1800 Hz!",
        "th": "พ่วงบัซเซอร์ <span class=\"hl-th\">Box #05</span> ให้เสียงพุ่งสูงตามความสูงของกราฟไฟ!"
      },
      {
        "color": "amber",
        "en": "3. Dual Mixer (<span class=\"hl-en\">Box #04 + #20</span>) — Fader sets bar height while Knob picks colour!",
        "th": "ใช้สไลเดอร์คุมความยาวแท่งไฟ และใช้ปุ่มหมุน <span class=\"hl-th\">Box #04</span> เลือกเฉดสี!"
      }
    ]
  },
  {
    "id": "B-08",
    "level": "Beginner",
    "coverPill": "Chip Thermometer",
    "titleEn": "Silicon Chip & Desk Thermometer!",
    "titleTh": "เครื่องวัดอุณหภูมิในชิปสมองกลและโต๊ะทำงาน!",
    "theme": "chip-thermometer",
    "oledPreview": "CHIP: 27.4 C",
    "callout": "27.4°C!",
    "introEn": "Unlock the hidden <span class=\"hl-en\">internal temperature sensor</span> built right inside Pico's RP2040 silicon chip (`ADC 4`)!",
    "introTh": "ปลดล็อก <span class=\"hl-th\">เซนเซอร์วัดอุณหภูมิลับ</span> ที่ฝังอยู่ในเนื้อชิปซิลิคอน RP2040 (`ADC 4`) แสดงผลขึ้นจอและวงแหวนไฟ!",
    "buddyEn": "\"Secret hardware fact: ADC channel 4 doesn't go to an outside pin—it connects straight to a diode thermometer inside Pico's brain!\"",
    "buddyTh": "\"ความลับในชิป: ช่อง ADC(4) ไม่ได้ต่อออกขาด้านนอก แต่เชื่อมตรงกับไดโอดวัดอุณหภูมิที่ฝังอยู่กลางสมองกล RP2040 เลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Silicon Bandgap Sensor</span> — Diode voltage drops ~1.721 mV per +1°C.",
        "th": "<span class=\"hl-th\">คุณสมบัติทางความร้อนของซิลิคอน</span> แรงดันในชิปจะลดลง ~1.721 มิลลิโวลต์ทุก ๆ 1°C ที่อุ่นขึ้น"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">RP2040 Calibration Formula</span> — `27 - (V - 0.706) / 0.001721` gives °C!",
        "th": "<span class=\"hl-th\">สมการแปลงแรงดันเป็นองศาเซลเซียส</span> ตามดาต้าชีตมาตรฐานของชิป RP2040"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Thermal Colour Mapping</span> — Cool Blue (<28°C), Cozy Green, or Warm Coral (>31°C).",
        "th": "<span class=\"hl-th\">การแสดงผลอุณหภูมิด้วยสี</span> สีฟ้าเย็น สีเขียวพอดี และสีส้มแดงเมื่อชิปอุ่นขึ้น"
      }
    ],
    "parts": [
      "b01",
      "b11",
      "b17"
    ],
    "concept": {
      "inLabel": "RP2040 Die",
      "inSub": "ADC(4) ในชิป",
      "mcuLabel": "V → °C Math",
      "mcuSub": "แปลงโวลต์เป็น °C",
      "outLabel": "OLED + Ring",
      "outSub": "ตัวเลข °C + สีไฟ",
      "formula": "temp_c = 27 - (volt - 0.706) / 0.001721"
    },
    "conceptEn": "Touch your fingertip gently onto the black <span class=\"hl-en\">RP2040 square chip</span> for 5 seconds and watch the live `°C` climb!",
    "conceptTh": "ลองวางปลายนิ้วแตะเบา ๆ บน <span class=\"hl-th\">ตัวชิปสี่เหลี่ยมสีดำกลางบอร์ด</span> สัก 5 วินาที จะเห็นตัวเลขอุณหภูมิขยับอุ่นขึ้นสด ๆ!",
    "gogglesEn": "Convert Celsius to Fahrenheit too (`F = C * 1.8 + 32`) so you see both science scales at once!",
    "gogglesTh": "คำนวณค่าฟาเรนไฮต์คู่กัน (`F = C * 1.8 + 32`) เพื่อเทียบหน่วยวิทยาศาสตร์ทั้ง 2 ระบบบนจอเดียวได้เลย!",
    "sim": {
      "labelEn": "Warm the RP2040 Chip with Your Finger (22°C – 36°C):",
      "labelTh": "ลองเลื่อนจำลองอุณหภูมิชิป (22°C – 36°C):",
      "min": 22,
      "max": 36,
      "init": 27,
      "unit": "°C",
      "cut": 31,
      "op": ">=",
      "btnA": "👆 Finger Warmth (33°C)",
      "valA": 33,
      "btnB": "❄️ Cool AC Room (25°C)",
      "valB": 25,
      "alertTxt": "WARM CHIP (>= 31°C)! Coral-Orange Halo!",
      "safeTxt": "Cool & Comfy (< 31°C) • Mint-Cyan Halo"
    },
    "hookupModules": [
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
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB RING (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Hidden Sensor",
        "qEn": "Which internal ADC channel connects to RP2040's <span class=\"hl-en\">built-in temperature sensor</span>?",
        "qTh": "ช่อง ADC หมายเลขใดเชื่อมตรงกับ <span class=\"hl-th\">เซนเซอร์วัดอุณหภูมิภายในชิป</span>?",
        "opts": [
          {
            "v": "4",
            "lbl": "ADC(4)",
            "ok": true,
            "en": "Yes! ADC(4) is the secret internal silicon thermometer!",
            "th": "ถูกต้องค่ะ! ADC(4) คือช่องวัดอุณหภูมิลับภายในตัวชิป RP2040"
          },
          {
            "v": "0",
            "lbl": "ADC(0)",
            "ok": false,
            "en": "ADC(0) is external pin GP26!",
            "th": "ADC(0) คือขา GP26 ด้านนอกบอร์ดค่ะ"
          },
          {
            "v": "99",
            "lbl": "ADC(99)",
            "ok": false,
            "en": "RP2040 only has ADC channels 0, 1, 2, 3, and 4!",
            "th": "ชิปมีช่อง ADC แค่ 0 ถึง 4 เท่านั้นค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Reference V",
        "qEn": "In Pico's ADC formula, full-scale `65535` equals how many <span class=\"hl-en\">Volts</span>?",
        "qTh": "แรงดันอ้างอิงสูงสุด (ระดับ 65535) ของชิป Pico มีค่ากี่โวลต์?",
        "opts": [
          {
            "v": "3.3",
            "lbl": "3.3 V",
            "ok": true,
            "en": "Exact! RP2040 runs on 3.3V logic!",
            "th": "แม่นมากค่ะ! ชิปทำงานที่แรงดันอ้างอิง 3.3 โวลต์"
          },
          {
            "v": "12.0",
            "lbl": "12.0 V",
            "ok": false,
            "en": "12V would fry a 3.3V microcontroller!",
            "th": "12V สูงเกินไปค่ะ บอร์ดใช้ไฟลอจิก 3.3V"
          },
          {
            "v": "220",
            "lbl": "220 V",
            "ok": false,
            "en": "220V is household wall power—Pico uses 3.3V!",
            "th": "220V คือไฟบ้านค่ะ ชิปใช้แค่ 3.3V เท่านั้น"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Warm Alert",
        "qEn": "Turn the halo coral-orange when temperature `c` rises <span class=\"hl-en\">above 31°C</span>:",
        "qTh": "เปลี่ยนวงแหวนไฟเป็นสีส้มเตือนเมื่ออุณหภูมิ `c` <span class=\"hl-th\">สูงกว่า 31°C</span>:",
        "opts": [
          {
            "v": "> 31",
            "lbl": "> 31",
            "ok": true,
            "en": "Spot on! Touching the chip warms it past 31°C → orange glow!",
            "th": "ถูกต้องค่ะ! พอแตะชิปจนอุ่นเกิน 31°C ไฟจะเปลี่ยนเป็นสีส้มทันที"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "< 0 is freezing ice!",
            "th": "< 0 คือจุดเยือกแข็งเลยค่ะ"
          },
          {
            "v": "== -99",
            "lbl": "== -99",
            "ok": false,
            "en": "Your desk isn't Antarctica (-99°C)!",
            "th": "-99°C เย็นระดับขั้วโลกใต้เลยค่ะ!"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C",
        "en": "Imports Pin, ADC, and I2C tools.",
        "th": "ดึงคำสั่งขา Pin, ADC และบัสจอภาพ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED driver, NeoPixel ring, and timer.",
        "th": "นำเข้าไดรเวอร์จอ OLED, วงแหวนไฟ และเวลา"
      },
      {
        "c": "sensor = ADC({{1}})",
        "en": "Connects to RP2040's internal silicon temperature diode!",
        "th": "เปิดช่อง ADC(4) อ่านค่าความร้อนจากใจกลางชิป RP2040!",
        "cp": "cp1"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Initialises 128×32 OLED display.",
        "th": "ตั้งค่าจอ OLED ขนาด 128×32 พิกเซล"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "Initialises 12-LED RGB Halo Ring on GP28.",
        "th": "ตั้งค่าวงแหวนไฟ 12 ดวงที่ขา GP28"
      },
      {
        "c": "while True:",
        "en": "Samples chip temperature twice every second.",
        "th": "วนอ่านค่าอุณหภูมิทุก ๆ ครึ่งวินาที"
      },
      {
        "c": "    v = sensor.read_u16() * ({{2}} / 65535)",
        "en": "Converts raw 16-bit number into real Volts (0..3.3V).",
        "th": "แปลงค่าตัวเลขดิบเป็นแรงดันโวลต์จริง (เทียบสเกล 3.3V)",
        "cp": "cp2"
      },
      {
        "c": "    c = 27 - (v - 0.706) / 0.001721",
        "en": "Official RP2040 silicon equation → degrees Celsius!",
        "th": "คำนวณแปลงแรงดันไดโอดเป็นองศาเซลเซียสตามสูตรชิป"
      },
      {
        "c": "    oled.fill(0)",
        "en": "Clears previous temperature text.",
        "th": "ล้างหน้าจอก่อนเขียนตัวเลขใหม่"
      },
      {
        "c": "    oled.text(\"CHIP TEMP:\", 20, 2)",
        "en": "Draws top header line.",
        "th": "แสดงหัวข้อ CHIP TEMP บรรทัดบน"
      },
      {
        "c": "    oled.text(\"{:.1f} C\".format(c), 34, 18); oled.show()",
        "en": "Formats temperature to 1 decimal place (e.g. 27.4 C).",
        "th": "แสดงค่าองศาแบบทศนิยม 1 ตำแหน่งคมชัด"
      },
      {
        "c": "    np.fill((90, 25, 0) if c {{3}} else (0, 50, 60)); np.write()",
        "en": "Glows warm coral above 31°C, or cool cyan below!",
        "th": "สว่างสีส้มเมื่ออุ่นเกิน 31°C หรือสีฟ้าเย็นสบายเมื่อต่ำกว่า",
        "cp": "cp3"
      },
      {
        "c": "    time.sleep_ms(500)",
        "en": "Waits 0.5 seconds before next reading.",
        "th": "พัก 0.5 วินาทีก่อนวัดรอบถัดไป"
      }
    ],
    "states": {
      "aTop": "NORMAL DESK (< 31°C)",
      "aScreen": "CHIP TEMP: 27.4 C",
      "aEn": "Cool Cyan Halo Ring",
      "aTh": "อุณหภูมิปกติ • ไฟสีฟ้าเย็นตา",
      "bTop": "FINGER TOUCH (> 31°C)",
      "bScreen": "CHIP TEMP: 32.6 C",
      "bEn": "Warm Coral Halo!",
      "bTh": "แตะชิปอุ่นขึ้น • ไฟเปลี่ยนสีส้ม!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Reads 1–2°C higher than room air? Normal! The CPU itself generates tiny warmth.",
        "th": "ค่าสูงกว่าแอร์ในห้อง 1–2°C? ปกติเลยค่ะ เพราะตัวชิปสมองกลมีความร้อนจากการทำงานเล็กน้อย"
      },
      {
        "color": "rose",
        "en": "2. Compare `ADC(4)` against your waterproof <span class=\"hl-en\">Box #08 DS18B20</span> in Intermediate Project I-02!",
        "th": "ลองเอาค่านี้ไปเทียบกับหัววัดสเตนเลสแม่นยำสูง <span class=\"hl-th\">Box #08</span> ในโปรเจกต์ระดับกลางต่อได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Dual C / F Readout — Show `27.4 C | 81.3 F` side by side on OLED!",
        "th": "โชว์ทั้งหน่วยเซลเซียส (`C`) และฟาเรนไฮต์ (`F`) คู่กันบนหน้าจอ!"
      },
      {
        "color": "green",
        "en": "2. Min / Max Memory — Track the coolest and warmest readings of the day!",
        "th": "สร้างตัวแปรจำค่าอุณหภูมิต่ำสุดและสูงสุดของวัน!"
      },
      {
        "color": "amber",
        "en": "3. Heat Alarm (<span class=\"hl-en\">Box #05</span>) — Beep if chip temperature exceeds 35°C!",
        "th": "ต่อบัซเซอร์ <span class=\"hl-th\">Box #05</span> ให้ร้องเตือนหากอุณหภูมิสูงเกิน 35°C!"
      }
    ]
  },
  {
    "id": "B-09",
    "level": "Beginner",
    "coverPill": "Morse Spy Telegraph",
    "titleEn": "Morse Code Spy Telegraph!",
    "titleTh": "เครื่องเคาะรหัสมอร์สสายลับแปลอักษรขึ้นจอ!",
    "theme": "morse-spy",
    "oledPreview": "... --- ... SOS",
    "callout": "BEEP-BEEP!",
    "introEn": "Tap short <span class=\"hl-en\">Dots (·)</span> and hold long <span class=\"hl-en\">Dashes (–)</span> on your Arcade Button to decode real Morse letters onto OLED!",
    "introTh": "เคาะสั้นเป็น <span class=\"hl-th\">จุด (·)</span> และกดค้างเป็น <span class=\"hl-th\">ขีด (–)</span> บนปุ่มอาเขต เพื่อถอดรหัสลับมอร์สเป็นตัวอักษรภาษาอังกฤษขึ้นจอ!",
    "buddyEn": "\"Before telephones existed, telegraph operators sent messages across oceans by timing short and long electric pulses!\"",
    "buddyTh": "\"ก่อนจะมีโทรศัพท์ มนุษย์ส่งข้อความข้ามทวีปด้วยการจับเวลาการเคาะสวิตช์ไฟฟ้าสั้น-ยาวที่เรียกว่ารหัสมอร์ส!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Pulse-Duration Timing</span> — `time.ticks_ms()` measures press length.",
        "th": "<span class=\"hl-th\">การวัดความยาวพัลส์เวลา</span> จับเวลาเป็นมิลลิวินาทีว่ากดปุ่มค้างนานแค่ไหน"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Dot vs Dash Encoding</span> — `< 220 ms` = Dot (`.`), `>= 220 ms` = Dash (`-`).",
        "th": "<span class=\"hl-th\">การเข้ารหัสจุดและขีด</span> กดสั้นกว่า 0.22 วินาทีเป็นจุด กดนานกว่าเป็นขีด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Dictionary Lookup</span> — Python `dict` translates `\"...---...\"` → `\"SOS\"`!",
        "th": "<span class=\"hl-th\">พจนานุกรมถอดรหัส (Dictionary)</span> จับคู่รหัสจุด-ขีดเป็นตัวอักษรอัตโนมัติ!"
      }
    ],
    "parts": [
      "b01",
      "b18",
      "b05",
      "b11"
    ],
    "concept": {
      "inLabel": "Arcade Key #18",
      "inSub": "สั้น · / ยาว –",
      "mcuLabel": "ticks_diff()",
      "mcuSub": "เทียบ 220 ms",
      "outLabel": "OLED + Tone",
      "outSub": "แปลอักษร A–Z",
      "formula": "symbol = '.' if held_ms < 220 else '-'"
    },
    "conceptEn": "Pausing for <span class=\"hl-en\">0.8 seconds</span> after tapping finishes the letter and looks it up in the Morse dictionary!",
    "conceptTh": "เมื่อเคาะรหัสของตัวอักษรหนึ่งเสร็จแล้วเว้นจังหวะ <span class=\"hl-th\">0.8 วินาที</span> โปรแกรมจะแปลรหัสเป็นตัวอักษรต่อท้ายข้อความบนจอทันที!",
    "gogglesEn": "Try tapping `. . .` (S), `- - -` (O), `. . .` (S) or `. -` (A), `- . . .` (B), `- . - .` (C)!",
    "gogglesTh": "ลองเคาะรหัสสากลดูสิ: เคาะสั้น 3 ครั้ง `...` ได้ตัว `S` และกดยาว 3 ครั้ง `---` ได้ตัว `O` รวมเป็น `SOS`!",
    "sim": {
      "labelEn": "Hold Telegraph Key Duration (50 – 500 ms):",
      "labelTh": "ลองเลื่อนระยะเวลาที่กดปุ่มเคาะรหัส (50 – 500 ms):",
      "min": 50,
      "max": 500,
      "init": 320,
      "unit": "ms",
      "cut": 220,
      "op": ">=",
      "btnA": "➖ Long Hold (340 ms = DASH -)",
      "valA": 340,
      "btnB": "🔹 Quick Tap (90 ms = DOT .)",
      "valB": 90,
      "alertTxt": "HELD >= 220 ms → Recorded DASH ( – )!",
      "safeTxt": "QUICK TAP < 220 ms → Recorded DOT ( · )!"
    },
    "hookupModules": [
      {
        "name": "ARCADE #18",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      },
      {
        "name": "BUZZER #05",
        "pin": "S → GP15",
        "picoPin": "GP15",
        "color": "#16a34a"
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
        "txt": "● ARCADE KEY (#18): Switch Lug 1 → <span class=\"pin-hl\">GP14</span> | Lug 2 → Blue GND Rail"
      },
      {
        "cls": "wire-green",
        "txt": "● BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Dot vs Dash",
        "qEn": "Presses shorter than `220` ms record a Dot (`\".\"`). Fill the cutoff:",
        "qTh": "ถ้ากดสั้นกว่า `220` มิลลิวินาทีให้บันทึกเป็นจุด (`\".\"`) ต้องเติมเงื่อนไขใด?",
        "opts": [
          {
            "v": "< 220",
            "lbl": "< 220",
            "ok": true,
            "en": "Exact! < 220 ms = crisp Dot, >= 220 ms = Dash!",
            "th": "ถูกต้องค่ะ! น้อยกว่า 220 ms เป็นจุด ถ้านานกว่านั้นเป็นขีด"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "Elapsed milliseconds are always positive!",
            "th": "เวลาที่กดผ่านไปเป็นค่าบวกเสมอ ไม่มีทางติดลบค่ะ"
          },
          {
            "v": "> 5000",
            "lbl": "> 5000",
            "ok": false,
            "en": "5000 ms is 5 whole seconds!",
            "th": "5000 ms นานถึง 5 วินาทีเลยค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Morse 'O'",
        "qEn": "`\"...\": \"S\"` is 3 dots. Which 3-dash code represents letter <span class=\"hl-en\">\"O\"</span> in SOS?",
        "qTh": "`...` คือตัว S แล้วรหัสขีดยาว 3 ครั้งติดกันของตัวอักษร <span class=\"hl-th\">\"O\"</span> คือข้อใด?",
        "opts": [
          {
            "v": "\"---\"",
            "lbl": "\"---\"",
            "ok": true,
            "en": "Bravo! ... --- ... spells SOS!",
            "th": "เก่งมากค่ะ! --- คือตัวอักษร O พอรวมกับ S จึงได้ SOS"
          },
          {
            "v": "\"...\"",
            "lbl": "\"...\"",
            "ok": false,
            "en": "\"...\" is already letter S!",
            "th": "\"...\" คือรหัสของตัว S ค่ะ"
          },
          {
            "v": "\".\"",
            "lbl": "\".\"",
            "ok": false,
            "en": "A single dot \".\" is letter E!",
            "th": "จุดเดียว \".\" คือตัวอักษร E ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Letter Gap",
        "qEn": "Decode the buffered `code` into a letter once idle gap exceeds <span class=\"hl-en\">800 ms</span>:",
        "qTh": "เมื่อหยุดเว้นจังหวะนานเกิน <span class=\"hl-th\">800 มิลลิวินาที</span> ให้แปลรหัสเป็นตัวอักษร:",
        "opts": [
          {
            "v": "> 800",
            "lbl": "> 800",
            "ok": true,
            "en": "Yes! A 0.8s pause tells Pico you finished tapping that letter!",
            "th": "แม่นมากค่ะ! พอเว้นมือเกิน 0.8 วินาที ระบบจะรู้ว่าจบ 1 ตัวอักษรแล้ว"
          },
          {
            "v": "< 5",
            "lbl": "< 5",
            "ok": false,
            "en": "5 ms is way too short—you couldn't tap a second dot in 5 ms!",
            "th": "5 ms สั้นเกินไปค่ะ เรายกนิ้วเคาะจุดที่สองไม่ทันแน่นอน"
          },
          {
            "v": "== -1",
            "lbl": "== -1",
            "ok": false,
            "en": "Idle time grows upward past 800 ms!",
            "th": "เวลาที่เว้นว่างจะนับเพิ่มขึ้นเรื่อย ๆ จนเกิน 800 ms ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Loads Pin, PWM tone, and I2C display tools.",
        "th": "ดึงคำสั่งขา Pin, เสียง PWM และจอภาพ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED driver and millisecond clock.",
        "th": "นำเข้าไดรเวอร์จอ OLED และนาฬิกาจับเวลา"
      },
      {
        "c": "key = Pin(14, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Arcade key on GP14 and telegraph tone buzzer on GP15.",
        "th": "ปุ่มเคาะรหัสที่ขา GP14 และลำโพงส่งเสียงมอร์สที่ขา GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Sets up 128×32 OLED decoder screen.",
        "th": "ตั้งค่าจอ OLED แสดงรหัสและคำแปล"
      },
      {
        "c": "MORSE = {\".-\":\"A\",\"-...\":\"B\",\"-.-.\":\"C\",\".\":\"E\",\"....\":\"H\",{{2}}:\"O\",\"...\":\"S\",\"-\":\"T\"}",
        "en": "Dictionary mapping Morse dot-dash strings to letters!",
        "th": "พจนานุกรมจับคู่รหัสจุด-ขีดเป็นตัวอักษรภาษาอังกฤษ!",
        "cp": "cp2"
      },
      {
        "c": "code = \"\"; msg = \"\"; idle = time.ticks_ms()",
        "en": "Holds current dots/dashes, decoded word, and last tap time.",
        "th": "ตัวแปรเก็บรหัสที่กำลังเคาะ ข้อความที่แปลแล้ว และเวลาล่าสุด"
      },
      {
        "c": "while True:",
        "en": "Main telegraph decoder loop.",
        "th": "ลูปหลักคอยฟังจังหวะเคาะรหัส"
      },
      {
        "c": "    if key.value() == 0:",
        "en": "Finger pressed the telegraph key down!",
        "th": "ตรวจพบว่ากดปุ่มเคาะรหัสลงไป!"
      },
      {
        "c": "        t0 = time.ticks_ms(); buz.freq(750); buz.duty_u16(25000)",
        "en": "Starts timer and plays classic 750 Hz radio tone.",
        "th": "เริ่มจับเวลาและเปิดเสียงวิทยุความถี่ 750 Hz"
      },
      {
        "c": "        while key.value() == 0: time.sleep_ms(10)",
        "en": "Waits while you hold the key down...",
        "th": "รอจนกว่าจะปล่อยนิ้วขึ้นจากปุ่ม..."
      },
      {
        "c": "        buz.duty_u16(0); dt = time.ticks_diff(time.ticks_ms(), t0)",
        "en": "Stops tone and calculates exact press duration in ms!",
        "th": "หยุดเสียงและคำนวณเวลาที่กดค้างไว้เป็นมิลลิวินาที!"
      },
      {
        "c": "        code += \".\" if dt {{1}} else \"-\"; idle = time.ticks_ms()",
        "en": "Appends '.' for short tap or '-' for long hold!",
        "th": "ถ้าน้อยกว่า 220 ms เติมจุด '.' ถ้านานกว่านั้นเติมขีด '-'!",
        "cp": "cp1"
      },
      {
        "c": "    if code and time.ticks_diff(time.ticks_ms(), idle) {{3}}:",
        "en": "After 800 ms pause, translates code into a letter!",
        "th": "เมื่อเว้นจังหวะเกิน 800 ms ให้แปลชุดรหัสเป็นตัวอักษร!",
        "cp": "cp3"
      },
      {
        "c": "        msg = (msg + MORSE.get(code, \"?\"))[-10:]; code = \"\"",
        "en": "Appends decoded letter (or '?' if unknown) and resets buffer.",
        "th": "นำตัวอักษรที่แปลได้มาต่อท้ายข้อความ (ถ้าไม่ตรงขึ้น '?')"
      },
      {
        "c": "    oled.fill(0); oled.text(\"CODE: \" + code, 0, 2); oled.text(\"MSG: \" + msg, 0, 18); oled.show()",
        "en": "Shows live dots/dashes on top and decoded spy word below!",
        "th": "บรรทัดบนโชว์จุด-ขีดสด บรรทัดล่างโชว์ข้อความลับที่แปลได้!"
      }
    ],
    "states": {
      "aTop": "TAPPING SYMBOL",
      "aScreen": "CODE: ...  MSG: SO",
      "aEn": "750 Hz Radio Tone",
      "aTh": "กำลังเคาะ • โชว์จุด-ขีดสด",
      "bTop": "0.8s PAUSE (DECODED!)",
      "bScreen": "CODE:      MSG: SOS",
      "bEn": "Translated to 'SOS'!",
      "bTh": "เว้นจังหวะ • แปลขึ้นคำว่า SOS!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Always gets `?`? Pause briefly (`0.8s`) after each letter before starting the next letter!",
        "th": "ขึ้นเครื่องหมาย `?` บ่อย? เว้นมือพัก `0.8 วินาที` หลังจบแต่ละตัวอักษรเพื่อให้ระบบตัดคำ"
      },
      {
        "color": "rose",
        "en": "2. Expand `MORSE = {...}` with all 26 letters A–Z to decode any secret message!",
        "th": "เติมรหัส A–Z ทั้ง 26 ตัวลงใน `MORSE` เพิ่มได้ทันที เพื่อพิมพ์ได้ทุกคำเลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Optical Flashlight Morse (<span class=\"hl-en\">Box #17 Ring</span>) — Flash bright white light with every beep!",
        "th": "พ่วงวงแหวนไฟ <span class=\"hl-th\">Box #17</span> ให้กระพริบแสงไฟส่งสัญญาณข้ามห้องคู่กับเสียง!"
      },
      {
        "color": "green",
        "en": "2. Clear Message Button (<span class=\"hl-en\">Box #03</span>) — Add a second button on GP13 to erase `msg`!",
        "th": "เพิ่มปุ่มลบข้อความที่ขา GP13 เพื่อกดล้างหน้าจอเริ่มคำใหม่!"
      },
      {
        "color": "amber",
        "en": "3. LDR Morse Receiver (<span class=\"hl-en\">Box #06</span>) — Read flashlight pulses automatically with your LDR!",
        "th": "ใช้เซนเซอร์แสง <span class=\"hl-th\">Box #06</span> รับสัญญาณไฟฉายมอร์สแล้วแปลขึ้นจออัตโนมัติ!"
      }
    ]
  },
  {
    "id": "B-10",
    "level": "Beginner",
    "coverPill": "Resistor & Diode Lab",
    "titleEn": "Resistor Detective & Diode Gate Lab!",
    "titleTh": "แล็บนักสืบวัดค่าตัวต้านทานและประตูตรรกะไดโอด!",
    "theme": "resistor-detective",
    "oledPreview": "DROP: 0.68 V",
    "callout": "998 Ω!",
    "introEn": "Master your <span class=\"hl-en\">PCB Ruler (#22)</span>, <span class=\"hl-en\">DT-830B Multimeter (#23)</span>, and <span class=\"hl-en\">1N4002 Diodes</span>—and read live diode logic voltages on Pico!",
    "introTh": "ฝึกใช้เครื่องมือวิศวกร <span class=\"hl-th\">ไม้บรรทัดแผ่นวงจร (#22)</span> คู่กับ <span class=\"hl-th\">มัลติมิเตอร์ (#23)</span> และสร้าง <span class=\"hl-th\">วงจรตรรกะ OR Gate ด้วยไดโอด 1N4002</span>!",
    "buddyEn": "\"A 1N4002 diode is a one-way valve for electricity! Two diodes pointing together create a real hardware OR Logic Gate!\"",
    "buddyTh": "\"ไดโอด 1N4002 คือวาล์วทางเดียวของกระแสไฟฟ้า! ถ้านำไดโอด 2 ตัวมาหันแถบสีเงินชนกัน เราจะได้วงจรตรรกะ OR Gate ของจริงเลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Ohmmeter &amp; Tolerance</span> — Verify 1% resistor colour bands with `#23`!",
        "th": "<span class=\"hl-th\">การวัดค่าโอห์มและค่าคลาดเคลื่อน 1%</span> เทียบแถบสีกับค่าจริงบนจอมัลติมิเตอร์"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">0.7V Forward Drop</span> — Silicon PN junction drops ~0.7V toward the silver band.",
        "th": "<span class=\"hl-th\">แรงดันตกคร่อมไดโอด 0.7V</span> ไฟไหลผ่านไปทางแถบสีเงินโดยลดแรงดันลง ~0.7 โวลต์"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Diode OR Logic Gate</span> — Output goes HIGH (~2.6V) if Button A OR Button B sends 3.3V!",
        "th": "<span class=\"hl-th\">ลอจิกเกต OR ด้วยไดโอด</span> เอาต์พุตมีไฟทันทีเมื่อกดปุ่ม A หรือปุ่ม B ตัวใดตัวหนึ่ง!"
      }
    ],
    "parts": [
      "b22",
      "b23",
      "b02",
      "servo",
      "b01",
      "b11"
    ],
    "concept": {
      "inLabel": "2× 1N4002 OR",
      "inSub": "หันแถบเงินชนกัน",
      "mcuLabel": "ADC(26)",
      "mcuSub": "อ่านโวลต์จริง",
      "outLabel": "OLED + #23",
      "outSub": "เทียบโวลต์ตรงกัน!",
      "formula": "V_out = 3.3V - 0.7V_diode ≈ 2.60 V (Logic HIGH!)"
    },
    "conceptEn": "Probe `GP26` with your <span class=\"hl-en\">DT-830B Multimeter (20V DCV)</span> while OLED prints Pico's ADC voltage—both instruments agree!",
    "conceptTh": "ใช้สายวัดของ <span class=\"hl-th\">มัลติมิเตอร์ #23 (โหมด DCV 20V)</span> แตะวัดที่จุด GP26 เทียบกับตัวเลขบนจอ OLED จะเห็นค่า ~2.60V ตรงกันเป๊ะ!",
    "gogglesEn": "Always measure raw resistors (`Ω` mode on #23) BEFORE plugging them into a powered breadboard!",
    "gogglesTh": "กฎเหล็กวิศวกร: เวลาวัดค่าความต้านทาน (`Ω`) ต้องวัดตอนตัวต้านทาน <span class=\"hl-th\">ยังไม่ได้เสียบในวงจรที่มีไฟเลี้ยง</span> เสมอ!",
    "sim": {
      "labelEn": "Test Diode OR-Gate Input Voltage (0.0V – 3.3V):",
      "labelTh": "ลองจ่ายไฟผ่านไดโอด OR-Gate ดูแรงดันหลังหัก 0.7V:",
      "min": 0,
      "max": 33,
      "init": 26,
      "unit": "×0.1V",
      "cut": 18,
      "op": ">=",
      "btnA": "⚡ Press Button A or B (2.6V)",
      "valA": 26,
      "btnB": "🌑 Both Released (0.0V)",
      "valB": 0,
      "alertTxt": "OR-GATE HIGH! 3.3V - 0.7V = 2.6V Detected!",
      "safeTxt": "OR-GATE LOW (0.0V via 10kΩ Pull-Down)"
    },
    "hookupModules": [
      {
        "name": "2× 1N4002 OR",
        "pin": "BANDS → GP26",
        "picoPin": "GP26",
        "color": "#e11d48"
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
        "txt": "● DIODE OR-GATE: Btn A (3V3) → 1N4002 → <span class=\"pin-hl\">GP26</span> | Btn B (3V3) → 1N4002 → <span class=\"pin-hl\">GP26</span> (silver bands toward GP26!)"
      },
      {
        "cls": "wire-amber",
        "txt": "● PULL-DOWN (#02): <span class=\"hl-en\">10kΩ resistor</span> from <span class=\"pin-hl\">GP26</span> → Blue GND Rail"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11) &amp; METER (#23): OLED on <span class=\"pin-hl\">GP0/GP1</span> | Touch #23 Red probe to <span class=\"pin-hl\">GP26</span>, Black to GND!"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Voltmeter ADC",
        "qEn": "Which Pico ADC pin measures the <span class=\"hl-en\">Diode OR-Gate</span> output node?",
        "qTh": "จุดรวมแถบสีเงินของไดโอดทั้ง 2 ตัวต่อเข้าขาแอนะล็อกขาไหน?",
        "opts": [
          {
            "v": "26",
            "lbl": "ADC(26)",
            "ok": true,
            "en": "Correct! GP26 measures the real analog voltage after the diode drop.",
            "th": "ถูกต้องค่ะ! ขา GP26 วัดแรงดันไฟฟ้าจริงหลังไหลผ่านไดโอด"
          },
          {
            "v": "0",
            "lbl": "ADC(0)",
            "ok": false,
            "en": "GP0 is OLED I2C SDA!",
            "th": "ขา GP0 ใช้ต่อจอ OLED อยู่ค่ะ"
          },
          {
            "v": "15",
            "lbl": "ADC(15)",
            "ok": false,
            "en": "GP15 is digital-only! Use ADC(26).",
            "th": "ขา GP15 วัดโวลต์แอนะล็อกไม่ได้ค่ะ ต้องใช้ ADC(26)"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Diode Voltage",
        "qEn": "3.3V minus a silicon diode's `0.7V` drop leaves ~`2.6V`. Trigger `HIGH` when `v >`:",
        "qTh": "ไฟ 3.3V หักแรงดันไดโอด 0.7V จะเหลือราว 2.6V ดังนั้นควรตัดสินเป็นสถานะ `HIGH` เมื่อ `v` มากกว่าเท่าไหร่?",
        "opts": [
          {
            "v": "1.5",
            "lbl": "1.5",
            "ok": true,
            "en": "Spot on! 1.5V sits cleanly halfway between 0.0V (LOW) and 2.6V (HIGH)!",
            "th": "แม่นมากค่ะ! 1.5V อยู่กึ่งกลางระหว่าง 0V กับ 2.6V แยกสถานะได้แม่นยำ"
          },
          {
            "v": "4.5",
            "lbl": "4.5",
            "ok": false,
            "en": "2.6V could never exceed 4.5V!",
            "th": "แรงดัน 2.6V ไม่มีทางสูงเกิน 4.5V ได้เลยค่ะ"
          },
          {
            "v": "-2.0",
            "lbl": "-2.0",
            "ok": false,
            "en": "0.0V is already > -2.0, so it would stay HIGH forever!",
            "th": "ถ้าตั้ง -2.0 ต่อให้เป็น 0V ก็จะกลายเป็น HIGH ตลอดเวลาค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Logic Gate Name",
        "qEn": "Output is HIGH if Button A **or** Button B is pressed. Which gate did you build?",
        "qTh": "ไฟออกเป็น HIGH เมื่อกดปุ่ม A หรือปุ่ม B ตัวใดตัวหนึ่ง วงจรนี้คือเกตอะไร?",
        "opts": [
          {
            "v": "\"OR GATE: 1\"",
            "lbl": "\"OR GATE: 1\"",
            "ok": true,
            "en": "Bravo! Two forward diodes sharing a pull-down form a classic OR Gate!",
            "th": "เก่งมากค่ะ! ไดโอด 2 ตัวขนานเข้าจุดเดียวกันคือวงจร OR Gate พื้นฐานของคอมพิวเตอร์!"
          },
          {
            "v": "\"NOT: 0\"",
            "lbl": "\"NOT: 0\"",
            "ok": false,
            "en": "A NOT gate inverts 1 into 0—ours outputs 1 when pressed!",
            "th": "เกต NOT จะกลับค่าตรงข้ามค่ะ แต่วงจรนี้กดแล้วได้ 1 คือ OR Gate"
          },
          {
            "v": "\"OFF\"",
            "lbl": "\"OFF\"",
            "ok": false,
            "en": "When v > 1.5V, the gate is ON (Logic 1)!",
            "th": "เมื่อโวลต์มากกว่า 1.5V แปลว่าเกตทำงานเป็นลอจิก 1 ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C",
        "en": "Loads Pin, ADC voltmeter, and I2C bus.",
        "th": "ดึงคำสั่งขา Pin, โวลต์มิเตอร์ ADC และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED screen driver and timer.",
        "th": "นำเข้าไดรเวอร์จอ OLED และตัวหน่วงเวลา"
      },
      {
        "c": "probe = ADC({{1}})",
        "en": "Measures voltage at the 1N4002 diode OR-gate junction!",
        "th": "ตั้งขา GP26 เป็นหัววัดโวลต์ที่จุดรวมไดโอด OR-Gate!",
        "cp": "cp1"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Initialises 128×32 OLED readout.",
        "th": "ตั้งค่าหน้าจอ OLED แสดงค่าโวลต์และสถานะลอจิก"
      },
      {
        "c": "while True:",
        "en": "Updates live voltage 5 times per second.",
        "th": "วนวัดค่าแรงดันสด 5 ครั้งต่อวินาที"
      },
      {
        "c": "    v = probe.read_u16() * (3.3 / 65535)",
        "en": "Converts 16-bit ADC value into real Volts (0.00V – 3.30V).",
        "th": "แปลงตัวเลข 16 บิตเป็นหน่วยโวลต์จริง"
      },
      {
        "c": "    state = {{3}} if v > {{2}} else \"OR GATE: 0\"",
        "en": "Reports Logic 1 (~2.6V) when either button feeds power through its diode!",
        "th": "แสดงสถานะ OR GATE: 1 เมื่อมีไฟ ~2.6V ไหลผ่านไดโอดตัวใดตัวหนึ่ง!",
        "cp": "cp2"
      },
      {
        "c": "    oled.fill(0)",
        "en": "Clears OLED canvas.",
        "th": "ล้างหน้าจอก่อนอัปเดตตัวเลข"
      },
      {
        "c": "    oled.text(\"VOLT: {:.2f} V\".format(v), 8, 2)",
        "en": "Compare this exact number with your DT-830B Multimeter!",
        "th": "โชว์ค่าโวลต์ทศนิยม 2 ตำแหน่ง ลองเอาสายมัลติมิเตอร์ #23 วัดเทียบดูสิ!"
      },
      {
        "c": "    oled.text(state, 8, 18); oled.show()",
        "en": "Displays the live Boolean gate state.",
        "th": "แสดงผลลัพธ์ตรรกะดิจิทัลบรรทัดล่าง"
      },
      {
        "c": "    time.sleep_ms(200)",
        "en": "200 ms refresh interval.",
        "th": "พัก 0.2 วินาทีก่อนวัดรอบถัดไป"
      }
    ],
    "states": {
      "aTop": "NO BUTTON (0.00 V)",
      "aScreen": "VOLT: 0.01V | OR: 0",
      "aEn": "10kΩ Pulls to 0V",
      "aTh": "ยังไม่กด • โวลต์เป็น 0V",
      "bTop": "BTN A OR B (~2.60 V)",
      "bScreen": "VOLT: 2.61V | OR: 1",
      "bEn": "Matches #23 Meter!",
      "bTh": "กดปุ่มใดปุ่มหนึ่ง • ได้ ~2.6V!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Reads 0V when pressed? Flip the <span class=\"hl-en\">1N4002</span> so the <span class=\"hl-en\">silver band</span> faces GP26!",
        "th": "กดปุ่มแล้วโวลต์ยังเป็น 0? เช็กทิศไดโอด <span class=\"hl-th\">หันแถบคาดสีเงิน</span> ชี้เข้าหาขา GP26"
      },
      {
        "color": "rose",
        "en": "2. Use the <span class=\"hl-en\">Diode symbol (`->|-`)</span> on Multimeter #23 to measure 1N4002's ~680 mV drop directly!",
        "th": "บิดมัลติมิเตอร์ #23 ไปที่สัญลักษณ์ <span class=\"hl-th\">ไดโอด</span> เพื่อวัดค่าแรงดันตกคร่อม ~680 mV ของ 1N4002 ได้โดยตรง!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Diode AND Gate — Flip both diodes &amp; use a 10kΩ pull-UP to 3V3 so BOTH buttons must be held!",
        "th": "กลับทิศไดโอดทั้งคู่และเปลี่ยนเป็นตัวต้านทานดึงไฟขึ้น เพื่อสร้างวงจร <span class=\"hl-th\">AND Gate</span>!"
      },
      {
        "color": "green",
        "en": "2. Double-Diode Drop — Chain TWO 1N4002 diodes in series and verify `3.3 - 1.4 ≈ 1.9V`!",
        "th": "ต่อไดโอด 1N4002 อนุกรมกัน 2 ตัว แล้วพิสูจน์ว่าแรงดันลดลงเป็น 2 เท่า (~1.4V) จริงไหม!"
      },
      {
        "color": "amber",
        "en": "3. Continuity Trace Finder (<span class=\"hl-en\">Box #24</span>) — Test breadboard row connections with XL830L's `♪` buzzer!",
        "th": "ใช้โหมดเสียงเช็กสายขาด `♪` ของ <span class=\"hl-th\">มัลติมิเตอร์ Box #24</span> สำรวจรูที่เชื่อมถึงกันในโพรโทบอร์ด!"
      }
    ]
  },
  {
    "id": "B-11",
    "level": "Beginner",
    "coverPill": "Hallway Motion Beacon",
    "titleEn": "Silent Hallway Motion Beacon!",
    "titleTh": "โคมไฟต้อนรับอัตโนมัติเมื่อตรวจพบคนเดินผ่าน!",
    "theme": "pir-beacon",
    "oledPreview": "MOTION: ON!",
    "callout": "DETECTED!",
    "introEn": "Use your <span class=\"hl-en\">HC-SR505 Mini PIR Sensor</span> to sense warm human movement and bloom your <span class=\"hl-en\">12-LED Halo Ring</span>!",
    "introTh": "ใช้เซนเซอร์ <span class=\"hl-th\">HC-SR505 PIR</span> ตรวจจับรังสีความร้อนจากร่างกายเมื่อเดินผ่าน เพื่อสั่งเปิด <span class=\"hl-th\">วงแหวนไฟต้อนรับอัตโนมัติ</span>!",
    "buddyEn": "\"PIR stands for Passive Infrared! It doesn't shoot any beam out—its white dome lens focuses body-heat infrared waves!\"",
    "buddyTh": "\"PIR ย่อมาจาก Passive Infrared ตัวมันไม่ได้ยิงแสงออกไปเลย แต่โดมสีขาวช่วยรวมคลื่นความร้อนอินฟราเรดจากตัวคนเราเข้าสู่เซนเซอร์!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Thermal Infrared (~10 µm)</span> — Warm bodies radiate invisible IR energy.",
        "th": "<span class=\"hl-th\">รังสีอินฟราเรดความร้อน</span> ร่างกายสิ่งมีชีวิตแผ่คลื่นความร้อนที่ตามองไม่เห็นตลอดเวลา"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Fresnel Dome Lens</span> — Faceted white cap slices the room into motion zones.",
        "th": "<span class=\"hl-th\">เลนส์รวมแสงเฟรสเนล</span> ฝาครอบครึ่งทรงกลมแบ่งพื้นที่ห้องเป็นโซนเพื่อจับการขยับตัว"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Soft Fade-In Halo</span> — Ramps brightness smoothly instead of harsh flashing.",
        "th": "<span class=\"hl-th\">การหรี่ไฟสว่างนุ่มนวล</span> ค่อย ๆ เร่งความสว่างขึ้นอย่างสบายตาในตอนกลางคืน"
      }
    ],
    "parts": [
      "b01",
      "b07",
      "b17"
    ],
    "concept": {
      "inLabel": "Mini PIR #07",
      "inSub": "คนเดินผ่าน = 1",
      "mcuLabel": "GP14 Input",
      "mcuSub": "สั่งเร่งแสงนุ่ม ๆ",
      "outLabel": "12-LED Ring",
      "outSub": "สว่างต้อนรับ",
      "formula": "if pir.value() == 1: fade_up_halo()"
    },
    "conceptEn": "HC-SR505 needs <span class=\"hl-en\">5V power (VBUS)</span> to run, while its `OUT` signal pin safely outputs <span class=\"hl-en\">3.3V HIGH</span> straight to `GP14`!",
    "conceptTh": "เซนเซอร์ HC-SR505 ใช้ไฟเลี้ยง <span class=\"hl-th\">5V (จากขา VBUS)</span> แต่ขาสัญญาณ OUT ของมันส่งไฟระดับ <span class=\"hl-th\">3.3V</span> จึงต่อเข้าขา GP14 ของ Pico ได้โดยตรงอย่างปลอดภัย!",
    "gogglesEn": "Give your PIR 10 seconds to \"calibrate\" the empty room right after plugging in power!",
    "gogglesTh": "หลังเสียบปลั๊กไฟครั้งแรก อยู่นิ่ง ๆ ให้เซนเซอร์ <span class=\"hl-th\">ปรับสมดุลจำสภาพห้อง 10 วินาที</span> ก่อนทดสอบโบกมือนะ!",
    "sim": {
      "labelEn": "Walk Past the PIR Motion Sensor:",
      "labelTh": "ลองจำลองการเดินผ่านหน้าโดมเซนเซอร์ PIR:",
      "min": 0,
      "max": 1,
      "init": 1,
      "unit": "PIR",
      "cut": 1,
      "op": ">=",
      "btnA": "🚶 Walk Past Sensor (PIR = 1)",
      "valA": 1,
      "btnB": "🛋️ Room Still (PIR = 0)",
      "valB": 0,
      "alertTxt": "MOTION = 1! Soft Mint-Gold Welcome Halo ON!",
      "safeTxt": "PIR = 0 • Room Empty, Beacon Sleeping"
    },
    "hookupModules": [
      {
        "name": "MINI PIR #07",
        "pin": "OUT → GP14",
        "picoPin": "GP14",
        "color": "#16a34a"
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
        "cls": "wire-green",
        "txt": "● MINI PIR (#07): (+) → <span class=\"pin-hl\">VBUS (5V)</span> | (–) → GND | OUT (Middle) → <span class=\"pin-hl\">GP14</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB RING (#17): 5V → <span class=\"pin-hl\">VBUS (5V)</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • PIR Signal",
        "qEn": "Which GPIO pin receives the middle `OUT` wire from <span class=\"hl-en\">Mini PIR #07</span>?",
        "qTh": "สายสัญญาณขากลาง OUT ของเซนเซอร์ PIR ต่อเข้าที่ขาไหน?",
        "opts": [
          {
            "v": "14",
            "lbl": "Pin(14)",
            "ok": true,
            "en": "Yes! GP14 reads 1 when motion is spotted and 0 when still.",
            "th": "ถูกต้องค่ะ! ขา GP14 อ่านค่า 1 เมื่อพบการเคลื่อนไหว และ 0 เมื่อนิ่ง"
          },
          {
            "v": "28",
            "lbl": "Pin(28)",
            "ok": false,
            "en": "GP28 controls the 12-LED RGB Ring!",
            "th": "ขา GP28 ใช้สั่งงานวงแหวนไฟ 12 ดวงค่ะ"
          },
          {
            "v": "3",
            "lbl": "Pin(3)",
            "ok": false,
            "en": "Check the green PIR wire in Hookup above (GP14).",
            "th": "ดูสายสีเขียวในผังด้านบนนะคะ (ต่อเข้า GP14)"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Active HIGH",
        "qEn": "Unlike a GND button, HC-SR505 outputs <span class=\"hl-en\">HIGH (1)</span> on motion! Check `pir.value() ==`:",
        "qTh": "ต่างจากปุ่มกดลงกราวด์ เซนเซอร์ PIR จะส่งค่า <span class=\"hl-th\">HIGH (1)</span> เมื่อเจอคนขยับ! ต้องเช็กเท่ากับเลขอะไร?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Spot on! PIR OUT goes HIGH (3.3V = 1) for ~8 seconds on motion!",
            "th": "แม่นมากค่ะ! เมื่อมีคนขยับ ขา OUT จะส่งไฟ 3.3V (ลอจิก 1) ออกมา"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 means no motion detected!",
            "th": "เลข 0 คือตอนห้องนิ่งไม่มีใครเดินผ่านค่ะ"
          },
          {
            "v": "255",
            "lbl": "255",
            "ok": false,
            "en": "Digital pins only return 0 or 1!",
            "th": "ขาดิจิทัลให้ค่าแค่ 0 หรือ 1 เท่านั้นค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Ring Count",
        "qEn": "How many RGB pixels are on your circular <span class=\"hl-en\">Box #17 Halo Ring</span>?",
        "qTh": "วงแหวนไฟอัจฉริยะ <span class=\"hl-th\">Box #17</span> มีหลอดไฟ RGB เรียงอยู่ทั้งหมดกี่ดวง?",
        "opts": [
          {
            "v": "12",
            "lbl": "12",
            "ok": true,
            "en": "Exact! 12 addressable WS2812B LEDs around the circle.",
            "th": "เป๊ะเลยค่ะ! วงแหวนมีหลอดไฟอัจฉริยะเรียงรอบวง 12 ดวง"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 would only light a single dot on the ring!",
            "th": "ถ้าใส่ 1 จะสว่างแค่หลอดแรกดวงเดียวค่ะ"
          },
          {
            "v": "100",
            "lbl": "100",
            "ok": false,
            "en": "100 wastes RAM—your ring has 12 pixels!",
            "th": "วงแหวนของเรามี 12 ดวงค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin",
        "en": "Loads digital Pin interface.",
        "th": "ดึงคำสั่งควบคุมขา Pin ดิจิทัล"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports NeoPixel driver and delay tools.",
        "th": "นำเข้าชุดคำสั่งวงแหวนไฟและคำสั่งหน่วงเวลา"
      },
      {
        "c": "pir = Pin({{1}}, Pin.IN)",
        "en": "Reads the 3.3V motion signal from HC-SR505 on GP14.",
        "th": "ตั้งขา GP14 รับสัญญาณตรวจจับการเคลื่อนไหวจาก PIR",
        "cp": "cp1"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), {{3}})",
        "en": "Sets up all 12 RGB pixels on the halo ring.",
        "th": "ตั้งค่าวงแหวนไฟ 12 ดวงที่ขา GP28",
        "cp": "cp3"
      },
      {
        "c": "lit = False",
        "en": "Tracks whether the halo is currently faded ON.",
        "th": "ตัวแปรจำสถานะว่าตอนนี้โคมไฟกำลังสว่างอยู่หรือไม่"
      },
      {
        "c": "while True:",
        "en": "Monitors hallway motion continuously.",
        "th": "วนเช็กความเคลื่อนไหวหน้าโต๊ะหรือทางเดินตลอดเวลา"
      },
      {
        "c": "    if pir.value() == {{2}}:",
        "en": "Body heat motion detected (PIR outputs HIGH = 1)!",
        "th": "ตรวจพบความเคลื่อนไหว (เซนเซอร์ส่งค่า 1)!",
        "cp": "cp2"
      },
      {
        "c": "        if not lit:",
        "en": "If currently dark, perform a smooth sunrise fade-in!",
        "th": "ถ้าเดิมไฟดับอยู่ ให้ค่อย ๆ เร่งแสงสว่างขึ้นอย่างนุ่มนวล!"
      },
      {
        "c": "            for b in range(0, 85, 5):",
        "en": "Steps brightness smoothly from 0 up to 80.",
        "th": "ไต่ระดับความสว่างทีละ 5 จาก 0 จนถึง 80"
      },
      {
        "c": "                np.fill((b, b, b // 2)); np.write(); time.sleep_ms(25)",
        "en": "Warm ivory-white welcome glow!",
        "th": "เปล่งแสงสีขาวนวลอมทองต้อนรับสบายตา"
      },
      {
        "c": "            lit = True",
        "en": "Remembers lamp is now ON.",
        "th": "บันทึกสถานะว่าเปิดไฟเรียบร้อยแล้ว"
      },
      {
        "c": "    elif lit:",
        "en": "Once PIR returns to 0 after ~8s of stillness...",
        "th": "เมื่อไม่มีคนขยับจนสัญญาณ PIR กลับเป็น 0..."
      },
      {
        "c": "        np.fill((0, 0, 0)); np.write(); lit = False",
        "en": "Turns the beacon cleanly back off!",
        "th": "สั่งปิดโคมไฟพักอัตโนมัติ"
      },
      {
        "c": "    time.sleep_ms(100)",
        "en": "Polls gently 10 times per second.",
        "th": "ตรวจสัญญาณซ้ำทุก ๆ 0.1 วินาที"
      }
    ],
    "states": {
      "aTop": "STILL ROOM (PIR = 0)",
      "aScreen": "RING OFF • 0 mA LEDs",
      "aEn": "Zero Light Pollution",
      "aTh": "ไม่มีคนขยับ • ปิดไฟมืดสนิท",
      "bTop": "PERSON WALKS BY (1)",
      "bScreen": "SMOOTH FADE -> ON!",
      "bEn": "Warm Welcome Halo!",
      "bTh": "เดินผ่าน • ไฟค่อย ๆ สว่างนวล!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Stays stuck at 0? Power HC-SR505 `(+)` from <span class=\"hl-en\">VBUS (5V)</span>—3.3V is too low for its regulator!",
        "th": "โบกมือแล้วไม่ติด? ขาไฟบวก `(+)` ของ HC-SR505 ต้องต่อเข้าช่อง <span class=\"hl-th\">VBUS (5V)</span> เท่านั้น (ไฟ 3.3V ไม่พอเลี้ยงตัวมันค่ะ)"
      },
      {
        "color": "rose",
        "en": "2. Stays ON for ~8 seconds after you stop waving? Built-in hardware hold timer of HC-SR505!",
        "th": "หยุดโบกมือแล้วไฟยังติดต่ออีก ~8 วินาที? เป็นระบบหน่วงเวลาในตัวชิป HC-SR505 ปกติเลยค่ะ!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Visitor Counter (<span class=\"hl-en\">Box #11 OLED</span>) — Count how many people entered your room today!",
        "th": "ต่อจอ <span class=\"hl-th\">OLED Box #11</span> นับสถิติว่าวันนี้มีคนเดินเข้าห้องมากี่ครั้งแล้ว!"
      },
      {
        "color": "green",
        "en": "2. Doorbell Chime (<span class=\"hl-en\">Box #05</span>) — Play a two-note \"Ding-Dong\" convenience-store chime!",
        "th": "ต่อลำโพง <span class=\"hl-th\">Box #05</span> ให้ดังเสียง \"ติ๊ง-หน่อง\" เหมือนประตูร้านสะดวกซื้อ!"
      },
      {
        "color": "amber",
        "en": "3. Night-Only Filter (<span class=\"hl-en\">Box #06 LDR</span>) — Only light the beacon when the room is dark!",
        "th": "พ่วงเซนเซอร์แสง <span class=\"hl-th\">Box #06</span> ให้ไฟต้อนรับทำงานเฉพาะตอนกลางคืน!"
      }
    ]
  },
  {
    "id": "B-12",
    "level": "Beginner",
    "coverPill": "Servo Barrier Gate",
    "titleEn": "Servo Tollbooth Barrier Gate!",
    "titleTh": "ไม้กั้นทางด่วนอัตโนมัติควบคุมด้วยปุ่มกดและเซอร์โว!",
    "theme": "servo-gate",
    "oledPreview": "GATE: OPEN!",
    "callout": "LIFT 90°!",
    "introEn": "Power your <span class=\"hl-en\">SG90 360° Servo</span> safely through a <span class=\"hl-en\">1N4002 Diode</span> and 4×AA pack to raise and lower a cardboard tollbooth gate!",
    "introTh": "จ่ายไฟให้ <span class=\"hl-th\">เซอร์โวมอเตอร์ SG90 360°</span> ผ่านไดโอด <span class=\"hl-th\">1N4002</span> และรางถ่าน 4×AA เพื่อกดปุ่มยกไม้กั้นทางด่วนขึ้น-ลง!",
    "buddyEn": "\"Motors gulp sudden bursts of current! Giving SG90 its own 4×AA battery rail + 1N4002 diode keeps Pico rock-steady!\"",
    "buddyTh": "\"มอเตอร์กินกระแสไฟกระชากสูงตอนออกตัว! การใช้รางถ่าน 4×AA แยกต่างหากผ่านไดโอด 1N4002 จะช่วยให้บอร์ด Pico เสถียรสุด ๆ!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">50 Hz Servo PWM</span> — `1.5 ms` pulse = Brake, `1.8 ms` = Spin Up, `1.2 ms` = Spin Down.",
        "th": "<span class=\"hl-th\">รหัสพัลส์เซอร์โว 360°</span> พัลส์ 1.5 ms คือหยุดนิ่ง, 1.8 ms หมุนยกขึ้น และ 1.2 ms หมุนเอาลง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Common Ground (`GND`)</span> — Connects battery (–) to Pico GND so signals share 0V!",
        "th": "<span class=\"hl-th\">การเชื่อมกราวด์ร่วม (Common GND)</span> ให้รางถ่านและบอร์ดอ้างอิงระดับไฟ 0V เดียวกัน"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Timed Rotational Stop</span> — 0.18s pulse + cardboard backstop = crisp 90° barrier!",
        "th": "<span class=\"hl-th\">การคุมมุมด้วยเวลาและเสากั้น</span> สั่งหมุนสั้น ๆ 0.18 วินาทีชนเสากั้นตั้งฉาก 90° เป๊ะ!"
      }
    ],
    "parts": [
      "b01",
      "servo",
      "b16",
      "b03",
      "craft"
    ],
    "concept": {
      "inLabel": "2 Buttons #03",
      "inSub": "ปุ่มเปิด / ปุ่มปิด",
      "mcuLabel": "50 Hz PWM",
      "mcuSub": "1800 / 1500 / 1200",
      "outLabel": "SG90 360°",
      "outSub": "ยกไม้กั้นขึ้น-ลง",
      "formula": "srv.duty_ns(1800_000) → sleep(180ms) → duty_ns(1500_000)"
    },
    "conceptEn": "Tape a red-and-white striped cardboard boom arm onto the white servo horn—press <span class=\"hl-en\">Open (GP14)</span> to lift and <span class=\"hl-en\">Close (GP13)</span> to lower!",
    "conceptTh": "แปะกระดาษแข็งระบายลายขาว-แดงเข้ากับแขนพลาสติกเซอร์โว กดปุ่ม <span class=\"hl-th\">GP14 เพื่อยกไม้กั้นขึ้น</span> และกดปุ่ม <span class=\"hl-th\">GP13 เพื่อเอาไม้กั้นลง</span>!",
    "gogglesEn": "Always connect Battery Black (–) to Pico GND! Without a shared GND, the orange PWM signal wire has no reference!",
    "gogglesTh": "จำไว้เสมอนะ: สายขั้วลบของรางถ่าน <span class=\"hl-th\">ต้องเชื่อมถึง GND ของบอร์ด Pico เสมอ</span> สัญญาณสายสีส้มจึงจะสั่งงานมอเตอร์ได้!",
    "sim": {
      "labelEn": "Operate Tollbooth Barrier Buttons:",
      "labelTh": "ลองกดปุ่มยกไม้กั้นขึ้น (90°) หรือเอาไม้กั้นลง (0°):",
      "min": 0,
      "max": 90,
      "init": 90,
      "unit": "deg",
      "cut": 45,
      "op": ">=",
      "btnA": "🟢 Open Gate (Lift 90°)",
      "valA": 90,
      "btnB": "🔴 Close Gate (Lower 0°)",
      "valB": 0,
      "alertTxt": "BARRIER UP 90°! Toy Cars May Pass!",
      "safeTxt": "BARRIER CLOSED 0° • Stop at Tollbooth"
    },
    "hookupModules": [
      {
        "name": "BUTTONS #03",
        "pin": "GP14 / GP13",
        "picoPin": "GP13/14",
        "color": "#0284c7"
      },
      {
        "name": "4xAA + 1N4002",
        "pin": "5.3V → +RAIL",
        "picoPin": "GND",
        "color": "#ef4444"
      },
      {
        "name": "SG90 360°",
        "pin": "SIG → GP16",
        "picoPin": "GP16",
        "color": "#ea580c"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● SERVO POWER (#16 + 1N4002): 4×AA (+6V) → <span class=\"hl-en\">1N4002</span> (silver band to Red +Rail) | 4×AA (–) → Blue GND Rail → Pico <span class=\"pin-hl\">GND</span>"
      },
      {
        "cls": "wire-orange",
        "txt": "● SG90 SERVO: Red → Red +Rail | Brown → Blue GND Rail | Orange → <span class=\"pin-hl\">GP16</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● 2 BUTTONS (#03): Open Btn → <span class=\"pin-hl\">GP14</span> &amp; GND | Close Btn → <span class=\"pin-hl\">GP13</span> &amp; GND"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Servo PWM Hz",
        "qEn": "Standard hobby servos expect how many PWM pulses per second (`srv.freq(...)`)?",
        "qTh": "มอเตอร์เซอร์โวมาตรฐานรับสัญญาณความถี่กี่เฮิรตซ์ (`srv.freq(...)`)?",
        "opts": [
          {
            "v": "50",
            "lbl": "50 Hz",
            "ok": true,
            "en": "Yes! Every 20 ms (50 Hz) tells the servo motor what to do.",
            "th": "ถูกต้องค่ะ! ความถี่มาตรฐานของเซอร์โวทุกตัวคือ 50 Hz"
          },
          {
            "v": "1",
            "lbl": "1 Hz",
            "ok": false,
            "en": "1 Hz is only 1 pulse per second—way too slow!",
            "th": "1 Hz ช้าเกินไปค่ะ เซอร์โวจะกระตุกแค่ปี๊บเดียวต่อวินาที"
          },
          {
            "v": "20000",
            "lbl": "20000 Hz",
            "ok": false,
            "en": "20 kHz confuses a 50 Hz servo controller chip!",
            "th": "20000 Hz เร็วเกินชิปภายในเซอร์โวจะอ่านรู้เรื่องค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 360° Brake",
        "qEn": "For a 360° continuous servo, which nanosecond pulse (`1.5 ms`) commands <span class=\"hl-en\">STOP</span>?",
        "qTh": "สำหรับเซอร์โวรุ่นหมุน 360° ค่าพัลส์กี่นาโนวินาที (`1.5 ms`) คือจุดสั่ง <span class=\"hl-th\">เบรกให้หยุดนิ่ง</span>?",
        "opts": [
          {
            "v": "1500000",
            "lbl": "1500000",
            "ok": true,
            "en": "Exact! 1,500,000 ns (1500 µs) is neutral dead-stop!",
            "th": "แม่นมากค่ะ! 1,500,000 นาโนวินาที (1.5 ms) คือจุดศูนย์หยุดหมุนสนิท"
          },
          {
            "v": "1800000",
            "lbl": "1800000",
            "ok": false,
            "en": "1800000 keeps spinning at full speed!",
            "th": "1800000 คือสั่งหมุนเดินหน้าต่อเนื่องไม่หยุดเลยค่ะ"
          },
          {
            "v": "9999999",
            "lbl": "9999999",
            "ok": false,
            "en": "9.9 ms is invalid for a servo!",
            "th": "ค่าสูงเกินช่วงสัญญาณเซอร์โวค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Prevent Over-Spin",
        "qEn": "Only lift the gate if it is NOT already open (`if not ...:`):",
        "qTh": "สั่งยกไม้กั้นเฉพาะตอนที่ไม้กั้นยังไม่เปิดอยู่เท่านั้น (`if not ...:`) เพื่อไม่ให้หมุนตีลังกาซ้ำ:",
        "opts": [
          {
            "v": "is_open",
            "lbl": "is_open",
            "ok": true,
            "en": "Smart engineering! Tracking is_open prevents spinning past 90°!",
            "th": "ฉลาดมากค่ะ! เช็กตัวแปรจำสถานะก่อน หมุนยกขึ้นแล้วกดซ้ำก็จะไม่ตีลังกาเกิน 90°"
          },
          {
            "v": "True",
            "lbl": "True",
            "ok": false,
            "en": "`if not True:` never runs at all!",
            "th": "ถ้าเขียน `if not True:` คำสั่งยกไม้กั้นจะไม่ทำงานเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "`not 0` is always True—it wouldn't remember state!",
            "th": "`not 0` เป็นจริงเสมอ จึงช่วยจำสถานะไม้กั้นไม่ได้ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM",
        "en": "Imports Pin for buttons and PWM for SG90 servo.",
        "th": "ดึงคำสั่งขา Pin อ่านปุ่มกด และ PWM คุมเซอร์โว"
      },
      {
        "c": "import time",
        "en": "Imports millisecond timing control.",
        "th": "นำเข้าชุดคำสั่งหน่วงเวลา"
      },
      {
        "c": "b_open = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "Green Open-Gate button on GP14.",
        "th": "ปุ่มกดสั่งเปิดไม้กั้นที่ขา GP14"
      },
      {
        "c": "b_shut = Pin(13, Pin.IN, Pin.PULL_UP)",
        "en": "Red Close-Gate button on GP13.",
        "th": "ปุ่มกดสั่งปิดไม้กั้นที่ขา GP13"
      },
      {
        "c": "srv = PWM(Pin(16)); srv.freq({{1}})",
        "en": "Starts 50 Hz servo control signal on GP16.",
        "th": "เปิดคลื่นควบคุมเซอร์โวความถี่ 50 Hz ที่ขา GP16",
        "cp": "cp1"
      },
      {
        "c": "def move(us, ms):",
        "en": "Helper to spin briefly and brake cleanly.",
        "th": "ฟังก์ชันสั่งหมุนตามเวลาสั้น ๆ แล้วเบรกให้หยุด"
      },
      {
        "c": "    srv.duty_ns(us * 1000); time.sleep_ms(ms)",
        "en": "Spins at 'us' microseconds for 'ms' milliseconds.",
        "th": "ส่งพัลส์หมุนตามทิศและเวลาที่กำหนด"
      },
      {
        "c": "    srv.duty_ns({{2}})",
        "en": "Sends 1.5 ms neutral pulse to brake the 360° motor!",
        "th": "ส่งค่ากลาง 1,500,000 ns เพื่อหยุดมอเตอร์ทันที!",
        "cp": "cp2"
      },
      {
        "c": "is_open = False",
        "en": "Starts with the barrier gate closed (0°).",
        "th": "เริ่มต้นให้สถานะไม้กั้นปิดลงอยู่ (False)"
      },
      {
        "c": "while True:",
        "en": "Listens to your tollbooth operator buttons.",
        "th": "วนเช็กปุ่มกดเปิด-ปิดไม้กั้นตลอดเวลา"
      },
      {
        "c": "    if b_open.value() == 0 and not {{3}}:",
        "en": "Open pressed while gate is closed → lift to 90°!",
        "th": "เมื่อกดปุ่มเปิด ในขณะที่ไม้กั้นยังปิดอยู่ → สั่งยกขึ้น 90°!",
        "cp": "cp3"
      },
      {
        "c": "        move(1800, 180); is_open = True",
        "en": "Lifts boom arm for 0.18s and remembers gate is open.",
        "th": "หมุนยกแขนกั้นขึ้น 0.18 วินาที แล้วจำค่าว่าเปิดแล้ว"
      },
      {
        "c": "    if b_shut.value() == 0 and is_open:",
        "en": "Close pressed while gate is open → lower back to 0°!",
        "th": "เมื่อกดปุ่มปิด ในขณะที่ไม้กั้นเปิดอยู่ → เอาไม้กั้นลง!"
      },
      {
        "c": "        move(1200, 170); is_open = False",
        "en": "Lowers boom arm cleanly onto the desk rest.",
        "th": "หมุนเอาแขนกั้นลงกลับที่เดิม แล้วจำค่าว่าปิดแล้ว"
      },
      {
        "c": "    time.sleep_ms(40)",
        "en": "Smooth button polling.",
        "th": "พักสั้น ๆ 40 ms ก่อนเช็กรอบถัดไป"
      }
    ],
    "states": {
      "aTop": "GATE CLOSED (0°)",
      "aScreen": "is_open = False",
      "aEn": "Boom Arm Horizontal",
      "aTh": "ไม้กั้นลง • กั้นรถหยุดรอ",
      "bTop": "GATE OPEN (90°)",
      "bScreen": "move(1800, 180) -> UP!",
      "bEn": "Boom Lifted Upright!",
      "bTh": "ยกไม้กั้นขึ้น 90° • รถผ่านได้!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Servo hums slowly at rest? Tweak `1500000` slightly (`1480000` or `1520000`) to find exact zero!",
        "th": "ตอนหยุดแล้วมอเตอร์ยังครางขยับช้า ๆ? ปรับเลข `1500000` ขึ้นลงนิดหน่อย (เช่น `1480000` หรือ `1520000`) จะนิ่งกริบเลย!"
      },
      {
        "color": "rose",
        "en": "2. Nothing moves? Flip the <span class=\"hl-en\">ON/OFF switch</span> on your 4×AA battery box (#16)!",
        "th": "กดแล้วเซอร์โวไม่ขยับ? เช็กว่าเปิดสวิตช์ <span class=\"hl-th\">ON บนกล่องรางถ่าน #16</span> และเชื่อมสายกราวด์ร่วมกันแล้ว"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Auto Car Sensor (<span class=\"hl-en\">Box #10 IR</span>) — Lift the gate automatically when a toy car approaches!",
        "th": "ต่อเซนเซอร์ <span class=\"hl-th\">IR Box #10</span> ให้ไม้กั้นเปิดรับรถของเล่นเองอัตโนมัติไม่ต้องกดปุ่ม!"
      },
      {
        "color": "green",
        "en": "2. Traffic Light Strip (<span class=\"hl-en\">Box #12</span>) — Glow Red when closed and Green when lifted!",
        "th": "พ่วงไฟเส้น <span class=\"hl-th\">Box #12</span> ให้ขึ้นไฟแดงตอนปิดกั้น และเปลี่ยนเป็นไฟเขียวตอนเปิดทาง!"
      },
      {
        "color": "amber",
        "en": "3. Crossing Bell (<span class=\"hl-en\">Box #05</span>) — Ring \"Ding-Ding-Ding\" while the barrier lowers!",
        "th": "เพิ่มเสียงกระดิ่งรถไฟกั้นทางด้วยลำโพง <span class=\"hl-th\">Box #05</span> ตอนไม้กั้นกำลังลดระดับลง!"
      }
    ]
  },
  {
    "id": "B-13",
    "level": "Beginner",
    "coverPill": "Breathing Focus Halo",
    "titleEn": "Calm Breathing Focus Halo!",
    "titleTh": "วงแหวนแสงฝึกสมาธิหายใจเข้า-ออกตามจังหวะ!",
    "theme": "breathing-halo",
    "oledPreview": "BREATHE 4-4-4",
    "callout": "INHALE!",
    "introEn": "Program your <span class=\"hl-en\">12-LED RGB Halo Ring (#17)</span> to pulse in a smooth <span class=\"hl-en\">triangle breathing wave</span> for calm pre-study focus!",
    "introTh": "เขียนโปรแกรมให้ <span class=\"hl-th\">วงแหวนไฟ 12 ดวง (#17)</span> ค่อย ๆ สว่างขึ้นและหรี่ลงเป็น <span class=\"hl-th\">คลื่นแสงฝึกหายใจทำสมาธิ</span> ก่อนเริ่มอ่านหนังสือ!",
    "buddyEn": "\"Astronauts and athletes use paced breathing waves! Tap the colour button (#03) anytime to switch between Ocean Mint and Warm Amber!\"",
    "buddyTh": "\"นักบินอวกาศและนักกีฬาใช้จังหวะแสงนำการหายใจเข้า-ออกเพื่อรวมสมาธิ! กดปุ่มสลับโทนสีฟ้าน้ำทะเลกับสีส้มอบอุ่นได้ตลอดเวลา!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Triangle Wave Math</span> — Ramps brightness `0 → 80 → 0` smoothly without jumps.",
        "th": "<span class=\"hl-th\">คณิตศาสตร์คลื่นสามเหลี่ยม</span> เพิ่มและลดความสว่างอย่างต่อเนื่องนุ่มนวล"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Direction Sign Flip</span> — Multiplies step `d *= -1` at top and bottom peaks.",
        "th": "<span class=\"hl-th\">การกลับเครื่องหมายทิศทาง</span> เปลี่ยนจากสว่างขึ้นเป็นหรี่ลงอัตโนมัติเมื่อแตะขีดสุด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Biofeedback Pacing</span> — 4-second inhale &amp; exhale calms heart rate.",
        "th": "<span class=\"hl-th\">จังหวะชีวภาพบำบัด</span> หายใจเข้า 4 วินาทีและออก 4 วินาทีช่วยให้สมองปลอดโปร่ง"
      }
    ],
    "parts": [
      "b01",
      "b17",
      "b03"
    ],
    "concept": {
      "inLabel": "Button #03",
      "inSub": "สลับโทนสีสมาธิ",
      "mcuLabel": "lvl += step",
      "mcuSub": "คลื่นขึ้น-ลง 0..80",
      "outLabel": "12-LED Ring #17",
      "outSub": "ไฟหายใจนุ่มตา",
      "formula": "if lvl >= 80 or lvl <= 2: step = -step"
    },
    "conceptEn": "Each loop adds `step` (`+2` or `-2`) to `lvl`, creating a soothing breathing glow across all 12 RGB pixels.",
    "conceptTh": "ในแต่ละรอบลูป โปรแกรมจะบวกค่า `step` (`+2` ตอนหายใจเข้า และ `-2` ตอนหายใจออก) ให้แสงสว่างขยายและยุบตัวเหมือนปอดหายใจ",
    "gogglesEn": "Place a sheet of white tracing paper over the RGB Ring to diffuse the 12 LEDs into a soft glowing moon!",
    "gogglesTh": "ลองวางกระดาษไขสีขาวแผ่นบางบังเหนือวงแหวนไฟ แสงจากหลอดทั้ง 12 ดวงจะฟุ้งรวมกันนุ่มนวลเหมือนดวงจันทร์เลย!",
    "sim": {
      "labelEn": "Follow Breathing Brightness Wave (0 – 80):",
      "labelTh": "ลองเลื่อนดูระดับความสว่างจังหวะหายใจเข้า-ออก (0 – 80):",
      "min": 0,
      "max": 80,
      "init": 64,
      "unit": "Lux",
      "cut": 40,
      "op": ">=",
      "btnA": "🌬️ Deep Inhale Peak (76)",
      "valA": 76,
      "btnB": "🍃 Gentle Exhale Rest (8)",
      "valB": 8,
      "alertTxt": "INHALE PEAK (>= 40)! Full Calm Ocean Glow!",
      "safeTxt": "EXHALE REST (< 40) • Soft Dim Ember"
    },
    "hookupModules": [
      {
        "name": "MOOD BTN #03",
        "pin": "BTN → GP14",
        "picoPin": "GP14",
        "color": "#0284c7"
      },
      {
        "name": "HALO RING #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
        "color": "#2dd4bf"
      }
    ],
    "wires": [
      {
        "cls": "wire-line",
        "txt": "● MOOD BUTTON (#03): Leg 1 → <span class=\"pin-hl\">GP14</span> | Leg 2 → Blue GND Rail"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB HALO RING (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Ring Pixels",
        "qEn": "How many addressable RGB LEDs are on your <span class=\"hl-en\">Box #17 Halo Ring</span>?",
        "qTh": "วงแหวนไฟใน <span class=\"hl-th\">Box #17</span> มีหลอดไฟ RGB เรียงอยู่ทั้งหมดกี่ดวง?",
        "opts": [
          {
            "v": "12",
            "lbl": "12",
            "ok": true,
            "en": "Yes! 12 RGB pixels form the full 360° halo circle.",
            "th": "ถูกต้องค่ะ! วงแหวนมีหลอดไฟเรียงครบวง 12 ดวง"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 would only light a single pixel!",
            "th": "ถ้าใส่ 1 จะติดแค่ดวงแรกดวงเดียวค่ะ"
          },
          {
            "v": "255",
            "lbl": "255",
            "ok": false,
            "en": "255 is max colour value, not LED count!",
            "th": "255 คือค่าความสว่างสูงสุด ไม่ใช่จำนวนหลอดค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Reverse Wave",
        "qEn": "When `lvl` hits `80` (top) or `2` (bottom), flip `step` direction using `step = -...`:",
        "qTh": "เมื่อความสว่างแตะจุดสูงสุด `80` หรือจุดต่ำสุด `2` ต้องกลับทิศคลื่นด้วย `step = -...`:",
        "opts": [
          {
            "v": "step",
            "lbl": "-step",
            "ok": true,
            "en": "Clean math! +2 flips to -2 (exhale), and -2 flips back to +2 (inhale)!",
            "th": "เก่งมากค่ะ! +2 จะสลับเป็น -2 ตอนหรี่แสง และสลับกลับมา +2 ตอนสว่างขึ้น"
          },
          {
            "v": "0",
            "lbl": "-0",
            "ok": false,
            "en": "-0 freezes the wave forever!",
            "th": "ถ้าเป็น 0 แสงจะค้างนิ่งไม่ขยับค่ะ"
          },
          {
            "v": "80",
            "lbl": "-80",
            "ok": false,
            "en": "-80 drops brightness below zero in 1 tick!",
            "th": "-80 จะทำให้แสงดับวูบทันทีไม่สมูทค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Toggle Palette",
        "qEn": "Flip `warm` between `0` and `1` when button pressed (`btn.value() == 0`) using `warm ^= ...`:",
        "qTh": "สลับโหมดสีระหว่าง `0` กับ `1` ทุกครั้งที่กดปุ่มด้วยตัวดำเนินการ XOR `warm ^= ...`:",
        "opts": [
          {
            "v": "1",
            "lbl": "^= 1",
            "ok": true,
            "en": "Spot on! XOR with 1 toggles 0 → 1 → 0 cleanly!",
            "th": "แม่นมากค่ะ! ^= 1 จะสลับค่า 0 กับ 1 ไปมาทุกครั้งที่กดปุ่ม"
          },
          {
            "v": "0",
            "lbl": "^= 0",
            "ok": false,
            "en": "XOR with 0 never changes the value!",
            "th": "^= 0 ค่าจะไม่เปลี่ยนเลยค่ะ"
          },
          {
            "v": "99",
            "lbl": "^= 99",
            "ok": false,
            "en": "We only have 2 colour palettes (0 and 1)!",
            "th": "เรามีโทนสี 2 โหมดคือ 0 กับ 1 ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin",
        "en": "Imports digital Pin controller.",
        "th": "ดึงคำสั่งควบคุมขาสัญญาณดิจิทัล"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports Halo Ring driver and timing.",
        "th": "นำเข้าชุดคำสั่งวงแหวนไฟและตัวหน่วงเวลา"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "Palette toggle button on GP14.",
        "th": "ปุ่มกดสลับโทนสีสมาธิที่ขา GP14"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), {{1}})",
        "en": "Initializes all 12 RGB LEDs on GP28.",
        "th": "ตั้งค่าหลอดไฟวงแหวนครบทั้ง 12 ดวงที่ขา GP28",
        "cp": "cp1"
      },
      {
        "c": "lvl = 4; step = 2; warm = 0",
        "en": "Starts dim and ramps upward (+2 per tick).",
        "th": "เริ่มจากแสงสลัวแล้วค่อย ๆ สว่างขึ้นทีละ 2"
      },
      {
        "c": "while True:",
        "en": "Continuous calm breathing wave loop!",
        "th": "ลูปสร้างคลื่นแสงหายใจต่อเนื่อง!"
      },
      {
        "c": "    if btn.value() == 0: warm ^= {{3}}; time.sleep_ms(220)",
        "en": "Switches Ocean Mint ↔ Sunset Gold on button press!",
        "th": "กดปุ่มเพื่อสลับโทนสีฟ้าน้ำทะเลกับสีทองอบอุ่น!",
        "cp": "cp3"
      },
      {
        "c": "    lvl += step",
        "en": "Nudges brightness smoothly up or down.",
        "th": "ขยับระดับความสว่างขึ้นหรือลงอย่างนุ่มนวล"
      },
      {
        "c": "    if lvl >= 80 or lvl <= 2: step = -{{2}}",
        "en": "Reverses direction at top inhale and bottom exhale!",
        "th": "กลับทิศทางแสงเมื่อสว่างสุดและเมื่อหรี่ลงสุด!",
        "cp": "cp2"
      },
      {
        "c": "    col = (lvl, lvl // 2, 0) if warm else (0, lvl, lvl)",
        "en": "Computes Warm Gold or Ocean Cyan tuple.",
        "th": "ผสมแม่สีตามโทนอารมณ์ที่เลือกไว้"
      },
      {
        "c": "    np.fill(col); np.write(); time.sleep_ms(85)",
        "en": "85 ms × 40 steps ≈ 3.4s inhale + 3.4s exhale!",
        "th": "หน่วงจังหวะให้พอดีกับลมหายใจเข้า-ออกอย่างผ่อนคลาย!"
      }
    ],
    "states": {
      "aTop": "EXHALE VALLEY (lvl=4)",
      "aScreen": "SOFT DIM EMBER",
      "aEn": "Breathe Out Slowly...",
      "aTh": "แสงหรี่นุ่ม • ผ่อนลมหายใจออก",
      "bTop": "INHALE PEAK (lvl=80)",
      "bScreen": "FULL OCEAN / GOLD GLOW",
      "bEn": "Deep Calm Breath In!",
      "bTh": "สว่างเต็มวง • สูดลมหายใจลึก!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Want slower yoga breathing? Increase `time.sleep_ms(85)` to `120`!",
        "th": "อยากได้จังหวะหายใจช้าลงอีก? เพิ่มตัวเลขหน่วงเวลาจาก `85` เป็น `120` ได้เลยค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Wire Ring `DI` (Data In) to GP28 and `5V` to `VBUS`.",
        "th": "ตรวจว่าต่อสายสัญญาณเข้าช่อง `DI` (ขาเข้า) ของวงแหวนไฟนะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Box-Breathing Hold — Add `time.sleep_ms(2000)` right when `lvl == 80` for a 2-second breath hold!",
        "th": "เพิ่มคำสั่งพักค้าง 2 วินาทีตอนสว่างสุด เพื่อฝึกกลั้นลมหายใจแบบ Box Breathing!"
      },
      {
        "color": "green",
        "en": "2. Breath Pace Dial (<span class=\"hl-en\">Box #04</span>) — Adjust inhale/exhale speed live with the 10K knob!",
        "th": "พ่วงปุ่มหมุน <span class=\"hl-th\">Box #04</span> เพื่อหมุนปรับความช้า-เร็วของคลื่นลมหายใจ!"
      },
      {
        "color": "amber",
        "en": "3. Breath Cycle Counter (<span class=\"hl-en\">Box #11 OLED</span>) — Count up to 10 mindful breaths on OLED!",
        "th": "ต่อจอ <span class=\"hl-th\">OLED Box #11</span> นับจำนวนรอบลมหายใจจนครบ 10 ลมหายใจ!"
      }
    ]
  },
  {
    "id": "B-14",
    "level": "Beginner",
    "coverPill": "IR Piggy Bank",
    "titleEn": "IR Coin-Drop Piggy Bank Counter!",
    "titleTh": "กระปุกออมสินลำแสงอินฟราเรดนับเหรียญขึ้นจอ OLED!",
    "theme": "piggy-counter",
    "oledPreview": "COINS: 18  CHING!",
    "callout": "+1 COIN!",
    "introEn": "Tape your <span class=\"hl-en\">IR Optical Sensor (#10)</span> beside a cardboard coin slot—every dropped coin triggers a <span class=\"hl-en\">2-note video-game chime</span> and adds `+1` on OLED!",
    "introTh": "ติด <span class=\"hl-th\">เซนเซอร์อินฟราเรด (#10)</span> ไว้ข้างช่องหยอดเหรียญกล่องกระดาษ ทุกครั้งที่หยอดเหรียญลงไปจะมี <span class=\"hl-th\">เสียงเก็บเหรียญเกมมาริโอ้</span> พร้อมบวกยอดสะสมบนจอ OLED!",
    "buddyEn": "\"Vending machines and arcade cabinets count coins with optical break-beam sensors just like Box #10!\"",
    "buddyTh": "\"ตู้กดน้ำอัตโนมัติและตู้เกมหยอดเหรียญก็ใช้เซนเซอร์ลำแสงอินฟราเรดตรวจจับเหรียญที่ตกลงมาแบบเดียวกับ Box #10 เลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Active-LOW Optical Gate</span> — Shiny coin reflects IR light so `OUT` drops `1 → 0`.",
        "th": "<span class=\"hl-th\">ประตูลำแสงตรวจเหรียญ</span> เมื่อเหรียญไหลผ่านหน้าหัววัด ขา OUT จะส่งสัญญาณ 0 ทันที"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Accumulator Variable</span> — `coins += 1` keeps your running savings tally.",
        "th": "<span class=\"hl-th\">ตัวแปรสะสมยอดออม</span> บวกจำนวนเหรียญเพิ่มทีละ 1 ทุกครั้งที่หยอด"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Two-Tone Coin Interval</span> — `B5 (988 Hz)` → `E6 (1319 Hz)` creates the iconic coin-up sound!",
        "th": "<span class=\"hl-th\">คู่เสียงดนตรีเก็บเหรียญ</span> เล่นโน้ต B5 ต่อด้วย E6 ได้เสียงปิ๊ง-ป่องสุดคลาสสิก!"
      }
    ],
    "parts": [
      "b01",
      "b10",
      "b11",
      "b05",
      "craft"
    ],
    "concept": {
      "inLabel": "IR Sensor #10",
      "inSub": "เหรียญผ่าน = 0",
      "mcuLabel": "coins += 1",
      "mcuSub": "บวกยอดสะสม",
      "outLabel": "OLED + Chime",
      "outSub": "โชว์ยอด + เสียงปิ๊ง!",
      "formula": "988 Hz (70 ms) → 1319 Hz (160 ms) = Coin Chime!"
    },
    "conceptEn": "Cut a `3.5 cm` coin slot in the lid of any snack box or jar and tape the IR LED pair aiming right across the chute underneath!",
    "conceptTh": "เจาะช่องหยอดเหรียญกว้าง `3.5 ซม.` บนฝากล่องขนมหรือกระปุก แล้วติดหัววัด IR เล็งส่องดูเหรียญที่ร่วงลงมาใต้ช่องพอดี!",
    "gogglesEn": "Tune the tiny brass screw on Box #10 so its onboard green LED lights ONLY when a coin passes within `1–2 cm`!",
    "gogglesTh": "หมุนปรับสกรูทองเหลืองบนบอร์ด Box #10 ให้ไฟสถานะติดเฉพาะเมื่อมีเหรียญผ่านใกล้ ๆ ในระยะ `1–2 ซม.` เท่านั้น!",
    "sim": {
      "labelEn": "Drop Virtual Coins Into Your Smart Piggy Bank:",
      "labelTh": "ลองจำลองยอดสะสมเหรียญในกระปุกออมสิน (0 – 50 เหรียญ):",
      "min": 0,
      "max": 50,
      "init": 18,
      "unit": "Coins",
      "cut": 10,
      "op": ">=",
      "btnA": "🪙 Drop Coin! (25 Coins)",
      "valA": 25,
      "btnB": "🐷 New Jar (0 Coins)",
      "valB": 0,
      "alertTxt": "SAVINGS GOAL STREAK (>= 10 Coins)! 988→1319 Hz Chime!",
      "safeTxt": "Piggy Bank Ready • Drop Coins Past IR Slot!"
    },
    "hookupModules": [
      {
        "name": "IR COIN #10",
        "pin": "OUT → GP16",
        "picoPin": "GP16",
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
        "color": "#16a34a"
      }
    ],
    "wires": [
      {
        "cls": "wire-red",
        "txt": "● IR COIN SENSOR (#10): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OUT → <span class=\"pin-hl\">GP16</span>"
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
        "tag": "Slot [1] • Coin Detected",
        "qEn": "Box #10 pulls `ir.value()` LOW when a coin passes. Test `if ir.value() == ...`:",
        "qTh": "เมื่อเหรียญร่วงผ่านหน้าเซนเซอร์ IR ขาสัญญาณจะส่งค่าดิจิทัลเลขใดออกมา?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Yes! 0 means the falling coin reflected the infrared beam!",
            "th": "ถูกต้องค่ะ! เลข 0 แปลว่าตรวจพบเหรียญตัดผ่านลำแสง"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 is the empty slot resting state!",
            "th": "เลข 1 คือสถานะปกติตอนยังไม่ได้หยอดเหรียญค่ะ"
          },
          {
            "v": "10",
            "lbl": "10",
            "ok": false,
            "en": "Digital pins only return 0 or 1!",
            "th": "ขาดิจิทัลอ่านค่าได้แค่ 0 กับ 1 เท่านั้นค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Increment Count",
        "qEn": "Add `1` coin to `coins` each time a coin drops (`coins += ...`):",
        "qTh": "บวกยอดเหรียญสะสมเพิ่มทีละ `1` เหรียญด้วยค่าใด?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Ka-ching! +1 coin added to your piggy bank!",
            "th": "ปิ๊งป่อง! บวกเพิ่มทีละ 1 เหรียญเข้ายอดออม"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "+= 0 would never increase your count!",
            "th": "บวก 0 ยอดเงินออมจะไม่ขยับเลยค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "-1 subtracts coins!",
            "th": "-1 จะกลายเป็นหักเหรียญออกแทนค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • High Chime Note",
        "qEn": "After `988 Hz` (B5), jump up to crisp `1319` Hz (E6) for the classic coin chime!",
        "qTh": "หลังจากเสียงโน้ตแรก `988 Hz` แล้ว ให้กระโดดขึ้นไปโน้ตสูงความถี่กี่เฮิรตซ์?",
        "opts": [
          {
            "v": "1319",
            "lbl": "1319",
            "ok": true,
            "en": "Iconic 8-bit game sound! B5 → E6 rings super cheerful!",
            "th": "เสียงเก็บเหรียญในตำนานเลยค่ะ! 988 Hz ต่อด้วย 1319 Hz"
          },
          {
            "v": "30",
            "lbl": "30",
            "ok": false,
            "en": "30 Hz is an inaudible rumble!",
            "th": "30 Hz ต่ำจนลำโพงเปียโซไม่ออกเสียงค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "PWM frequency cannot be 0 Hz!",
            "th": "ตั้งความถี่ PWM เป็น 0 Hz ไม่ได้ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM audio, and I2C display.",
        "th": "ดึงคำสั่งขา Pin, เสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED driver and timing.",
        "th": "นำเข้าชุดคำสั่งจอ OLED และเวลา"
      },
      {
        "c": "ir = Pin(16, Pin.IN); buz = PWM(Pin(15))",
        "en": "IR coin detector on GP16 and chime buzzer on GP15.",
        "th": "เซนเซอร์นับเหรียญที่ GP16 และลำโพงเสียงปิ๊งที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 piggy bank scoreboard.",
        "th": "หน้าจอ OLED แสดงยอดเหรียญสะสม"
      },
      {
        "c": "coins = 0",
        "en": "Starts savings tally at 0 coins.",
        "th": "เริ่มต้นนับยอดเหรียญที่ 0"
      },
      {
        "c": "def show():",
        "en": "Helper to refresh OLED tally screen.",
        "th": "ฟังก์ชันอัปเดตตัวเลขบนหน้าจอ"
      },
      {
        "c": "    oled.fill(0); oled.text(\"SMART PIGGY BANK\", 0, 2)",
        "en": "Draws piggy bank header.",
        "th": "เขียนหัวข้อกระปุกออมสินอัจฉริยะ"
      },
      {
        "c": "    oled.text(\"COINS: \" + str(coins), 20, 18); oled.show()",
        "en": "Displays big coin count!",
        "th": "แสดงยอดเหรียญสะสมล่าสุด!"
      },
      {
        "c": "show()",
        "en": "Draws initial 0 screen on boot.",
        "th": "แสดงหน้าจอเริ่มต้นทันทีที่เปิดเครื่อง"
      },
      {
        "c": "while True:",
        "en": "Watches coin slot non-stop!",
        "th": "วนเฝ้าช่องหยอดเหรียญตลอดเวลา!"
      },
      {
        "c": "    if ir.value() == {{1}}:",
        "en": "Coin broke/reflected the IR beam!",
        "th": "ตรวจพบเหรียญหยอดลงมาผ่านลำแสง!",
        "cp": "cp1"
      },
      {
        "c": "        coins += {{2}}; show()",
        "en": "Adds 1 coin and updates OLED immediately!",
        "th": "บวกเพิ่ม 1 เหรียญและอัปเดตหน้าจอทันที!",
        "cp": "cp2"
      },
      {
        "c": "        buz.freq(988); buz.duty_u16(26000); time.sleep_ms(70)",
        "en": "First coin chime note (B5).",
        "th": "ส่งเสียงโน้ตตัวแรก 988 Hz"
      },
      {
        "c": "        buz.freq({{3}}); time.sleep_ms(160); buz.duty_u16(0)",
        "en": "Second bright coin chime note (E6)!",
        "th": "ต่อด้วยเสียงใสกังวาน 1319 Hz!",
        "cp": "cp3"
      },
      {
        "c": "        while ir.value() == 0: time.sleep_ms(10)",
        "en": "Waits until the coin finishes falling past the sensor.",
        "th": "รอจนเหรียญตกลงก้นกระปุกพ้นหน้าเซนเซอร์ก่อนนับเหรียญถัดไป"
      }
    ],
    "states": {
      "aTop": "WAITING FOR COIN",
      "aScreen": "COINS: 17",
      "aEn": "IR Slot Ready (GP16=1)",
      "aTh": "รางว่าง • รอหยอดเหรียญออม",
      "bTop": "COIN DROPPED!",
      "bScreen": "COINS: 18  ♪ CHING!",
      "bEn": "988→1319 Hz +1 Tally!",
      "bTh": "เสียงปิ๊งป่อง • บวกยอดทันที!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Fast-falling coin missed? Guide the coin down a slightly angled cardboard ramp so it glides past the IR LED cleanly!",
        "th": "ทำรางกระดาษเอียงรับใต้ช่องหยอดเล็กน้อย เพื่อให้เหรียญสไลด์ผ่านหน้าเซนเซอร์ในระยะชิดพอดีทุกเหรียญ"
      },
      {
        "color": "rose",
        "en": "2. Counts continuously without coins? Turn the brass potentiometer on Box #10 counter-clockwise slightly.",
        "th": "ถ้าตัวเลขวิ่งเองโดยไม่ได้หยอดเหรียญ ให้หมุนสกรูทองเหลืองบน Box #10 ทวนเข็มนาฬิกาลดความไวลงนิดนึงค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. 10-Baht Value Calculator — Display `\"TOTAL: \" + str(coins * 10) + \" THB\"` on OLED!",
        "th": "คูณมูลค่าเหรียญ 10 บาท เพื่อโชว์ยอดเงินออมรวมเป็นหน่วยบาทบนจอ!"
      },
      {
        "color": "green",
        "en": "2. Rainbow Jackpot (<span class=\"hl-en\">Box #17 Ring</span>) — Spin a rainbow celebration every 10th coin!",
        "th": "พ่วงวงแหวนไฟ <span class=\"hl-th\">Box #17</span> ให้หมุนไฟรุ้งฉลองทุกครั้งที่ออมครบทุก ๆ 10 เหรียญ!"
      },
      {
        "color": "amber",
        "en": "3. Coin Size Sorter (<span class=\"hl-en\">PCB Ruler #22</span>) — Measure 1฿, 5฿, and 10฿ coin diameters to cut a multi-slot sorting ramp!",
        "th": "ใช้ไม้บรรทัด <span class=\"hl-th\">Box #22</span> วัดขนาดเส้นผ่านศูนย์กลางเหรียญ 1, 5, 10 บาท ทำรางคัดแยกขนาดเหรียญ!"
      }
    ]
  },
  {
    "id": "B-15",
    "level": "Beginner",
    "coverPill": "Visual Metronome",
    "titleEn": "Musician's Visual & Click Metronome!",
    "titleTh": "เครื่องเคาะจังหวะดนตรีเมโทรนอมปรับความเร็ว BPM!",
    "theme": "metronome-fader",
    "oledPreview": "TEMPO: 120 BPM",
    "callout": "TICK-TOCK!",
    "introEn": "Slide your <span class=\"hl-en\">10K Mixer Fader (#20)</span> to set any musical tempo (`60–200 BPM`) while a glowing pendulum bounces across your <span class=\"hl-en\">RGB Strip (#12)</span>!",
    "introTh": "เลื่อน <span class=\"hl-th\">สไลเดอร์เฟดเดอร์ (#20)</span> ตั้งความเร็วจังหวะดนตรี (`60–200 BPM`) พร้อมดูลูกตุ้มแสงไฟวิ่งไป-กลับบน <span class=\"hl-th\">แถบไฟ RGB (#12)</span> และเสียงเคาะจังหวะคมชัด!",
    "buddyEn": "\"In 4/4 music time, Beat 1 gets a high accent TICK (`1400 Hz` Gold) while Beats 2, 3, 4 get soft TOCKS (`850 Hz` Cyan)!\"",
    "buddyTh": "\"ในจังหวะดนตรี 4/4 จังหวะห้องแรก (Beat 1) จะส่งเสียงเคาะสูงเน้นจังหวะ (`1400 Hz` สีทอง) ส่วนจังหวะ 2, 3, 4 จะเคาะเสียงนุ่ม (`850 Hz` สีฟ้า)!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Beats-Per-Minute Math</span> — `delay_ms = 60000 // bpm` converts tempo to exact milliseconds.",
        "th": "<span class=\"hl-th\">สูตรแปลง BPM เป็นมิลลิวินาที</span> หาร 60,000 ms ใน 1 นาทีด้วยความเร็วจังหวะ"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">4/4 Downbeat Accent</span> — Highlights `beat == 0` with gold light &amp; higher pitch.",
        "th": "<span class=\"hl-th\">การเน้นจังหวะตกห้องที่ 1</span> แยกเสียงและสีของจังหวะแรกให้ซ้อมดนตรีตามได้แม่นยำ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Pendulum Bounce Array</span> — Steps pixel across the strip in sync with the click.",
        "th": "<span class=\"hl-th\">ลูกตุ้มแสงไป-กลับ</span> ขยับดวงไฟบนแถบ RGB จำลองเข็มเมโทรนอมจริง"
      }
    ],
    "parts": [
      "b01",
      "b20",
      "b12",
      "b05"
    ],
    "concept": {
      "inLabel": "Slide Fader #20",
      "inSub": "60 – 200 BPM",
      "mcuLabel": "60000 // bpm",
      "mcuSub": "คำนวณคาบจังหวะ",
      "outLabel": "Strip + Click",
      "outSub": "ลูกตุ้มไฟ + เสียงเคาะ",
      "formula": "120 BPM = 60000 // 120 = 500 ms per beat"
    },
    "conceptEn": "Slide left for slow ballad practice (`60 BPM` = 1 beat/sec) or right for fast rock/allegro (`180+ BPM`)!",
    "conceptTh": "เลื่อนซ้ายสำหรับซ้อมเพลงช้า (`60 BPM` = 1 ครั้งต่อวินาที) หรือดันไปทางขวาสำหรับจังหวะเพลงเร็วคึกคัก (`180+ BPM`)!",
    "gogglesEn": "Use this real metronome on your desk whenever practicing guitar, piano, drums, or clapping rhythms!",
    "gogglesTh": "วางใช้งานจริงบนโต๊ะตอนซ้อมกีตาร์ เปียโน หรือฝึกปรบมือเข้าจังหวะดนตรีได้เลย!",
    "sim": {
      "labelEn": "Slide Metronome Tempo Fader (60 – 200 BPM):",
      "labelTh": "ลองเลื่อนสไลเดอร์ปรับความเร็วเมโทรนอม (60 – 200 BPM):",
      "min": 60,
      "max": 200,
      "init": 120,
      "unit": "BPM",
      "cut": 130,
      "op": ">=",
      "btnA": "🎸 Fast Allegro (168 BPM)",
      "valA": 168,
      "btnB": "🎻 Calm Largo (72 BPM)",
      "valB": 72,
      "alertTxt": "ALLEGRO FAST TEMPO (>= 130 BPM)! Rapid Pendulum!",
      "safeTxt": "Moderate / Slow Practice Tempo (< 130 BPM)"
    },
    "hookupModules": [
      {
        "name": "FADER #20",
        "pin": "OUT → GP26",
        "picoPin": "GP26",
        "color": "#be123c"
      },
      {
        "name": "RGB STRIP #12",
        "pin": "DIN → GP28",
        "picoPin": "GP28",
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
        "cls": "wire-red",
        "txt": "● SLIDE FADER (#20): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | OUT → <span class=\"pin-hl\">GP26 (ADC0)</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB STRIP (#12): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DIN → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Ms Per Minute",
        "qEn": "How many milliseconds are in 1 minute (`... // bpm`)?",
        "qTh": "เวลา 1 นาที (60 วินาที) คิดเป็นกี่มิลลิวินาที สำหรับเป็นตัวตั้งหารด้วย `bpm`?",
        "opts": [
          {
            "v": "60000",
            "lbl": "60000",
            "ok": true,
            "en": "Exact! 60 seconds × 1000 ms = 60,000 ms per minute!",
            "th": "ถูกต้องค่ะ! 60 วินาที × 1,000 = 60,000 มิลลิวินาที"
          },
          {
            "v": "60",
            "lbl": "60",
            "ok": false,
            "en": "60 is seconds, not milliseconds!",
            "th": "60 เป็นหน่วยวินาที ต้องคูณพันเป็นมิลลิวินาทีค่ะ"
          },
          {
            "v": "100",
            "lbl": "100",
            "ok": false,
            "en": "100 ms is only 0.1 second!",
            "th": "100 ms คือแค่ 0.1 วินาทีค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • 4/4 Time Bar",
        "qEn": "Count `beat` through a 4-beat measure (`0, 1, 2, 3, 0...`) using `(beat + 1) % ...`:",
        "qTh": "นับจังหวะห้องเพลง 4 จังหวะ (`0, 1, 2, 3` แล้ววนกลับ `0`) ต้องหารเอาเศษด้วยเลขใด?",
        "opts": [
          {
            "v": "4",
            "lbl": "% 4",
            "ok": true,
            "en": "Spot on! 1-2-3-4, 1-2-3-4 in classic 4/4 time!",
            "th": "แม่นเป๊ะค่ะ! วนจังหวะ 1-2-3-4 ตามห้องเพลงมาตรฐาน"
          },
          {
            "v": "1",
            "lbl": "% 1",
            "ok": false,
            "en": "% 1 stays on Beat 0 forever!",
            "th": "% 1 จะติดอยู่จังหวะแรกตลอดค่ะ"
          },
          {
            "v": "60",
            "lbl": "% 60",
            "ok": false,
            "en": "A 60-beat measure would rarely accent Beat 1!",
            "th": "60 จังหวะต่อห้องยาวเกินไปค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Crisp Click Off",
        "qEn": "After a short 20 ms tick sound, set `buz.duty_u16(...)` to silence for the rest of the beat:",
        "qTh": "หลังส่งเสียงเคาะสั้น 20 ms แล้ว ต้องสั่งปิดเสียงลำโพงด้วยค่าใด?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Yes! Turning PWM off after 20 ms makes a crisp wooden-block tick!",
            "th": "ถูกต้องค่ะ! ปิดเป็น 0 ทันทีจะได้เสียงเคาะคมกระชับเหมือนเมโทรนอมไม้"
          },
          {
            "v": "30000",
            "lbl": "30000",
            "ok": false,
            "en": "30000 would drone continuously instead of ticking!",
            "th": "30000 เสียงจะดังยาวค้างไม่เป็นเสียงเคาะค่ะ"
          },
          {
            "v": "65535",
            "lbl": "65535",
            "ok": false,
            "en": "Use 0 to stop vibration!",
            "th": "ต้องใส่ 0 เพื่อหยุดสั่นลำโพงค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, PWM",
        "en": "Imports Pin, ADC fader, and PWM clicker.",
        "th": "ดึงคำสั่งขา Pin, ตัวอ่านเฟดเดอร์ ADC และเสียง PWM"
      },
      {
        "c": "import neopixel, time",
        "en": "Imports RGB strip driver and timing.",
        "th": "นำเข้าชุดคำสั่งแถบไฟ RGB และเวลา"
      },
      {
        "c": "fader = ADC(26); buz = PWM(Pin(15))",
        "en": "Tempo fader on GP26 and click buzzer on GP15.",
        "th": "สไลเดอร์ความเร็วที่ GP26 และลำโพงเคาะจังหวะที่ GP15"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "8-pixel pendulum light bar on GP28.",
        "th": "แถบไฟลูกตุ้ม 8 ดวงที่ขา GP28"
      },
      {
        "c": "beat = 0; pos = 0; d = 1",
        "en": "Tracks 4/4 beat count and bouncing pixel index.",
        "th": "ตัวแปรนับจังหวะห้องเพลงและตำแหน่งไฟลูกตุ้ม"
      },
      {
        "c": "while True:",
        "en": "Main metronome loop!",
        "th": "ลูปเคาะจังหวะดนตรีต่อเนื่อง!"
      },
      {
        "c": "    bpm = 60 + (fader.read_u16() * 140) // 65536",
        "en": "Maps fader smoothly onto 60..200 BPM.",
        "th": "แปลงตำแหน่งสไลเดอร์เป็นความเร็ว 60 ถึง 200 BPM"
      },
      {
        "c": "    wait = ({{1}} // bpm) - 20",
        "en": "Computes exact millisecond rest after 20 ms click!",
        "th": "คำนวณเวลาพักระหว่างจังหวะจากค่า 60,000 ms ต่อนาที!",
        "cp": "cp1"
      },
      {
        "c": "    strip.fill((0, 0, 0))",
        "en": "Clears previous pendulum pixel.",
        "th": "ล้างดวงไฟจังหวะก่อนหน้า"
      },
      {
        "c": "    strip[pos] = (90, 55, 0) if beat == 0 else (0, 65, 85); strip.write()",
        "en": "Gold flash on Downbeat 1, Cyan on Beats 2–4!",
        "th": "สว่างสีทองในจังหวะตกห้องแรก และสีฟ้าในจังหวะ 2–4!"
      },
      {
        "c": "    buz.freq(1450 if beat == 0 else 850); buz.duty_u16(24000)",
        "en": "High accent TICK on Beat 1, woodblock TOCK on 2–4.",
        "th": "เสียงเคาะสูงเน้นจังหวะที่ 1 และเสียงเคาะทุ้มจังหวะ 2–4"
      },
      {
        "c": "    time.sleep_ms(20); buz.duty_u16({{3}}); time.sleep_ms(wait)",
        "en": "Crisp 20 ms tick followed by exact tempo pause!",
        "th": "เคาะสั้น 20 ms แล้วพักตามความเร็ว BPM เป๊ะ!",
        "cp": "cp3"
      },
      {
        "c": "    beat = (beat + 1) % {{2}}",
        "en": "Cycles 0, 1, 2, 3 in 4/4 time!",
        "th": "วนนับจังหวะห้องเพลง 4/4!",
        "cp": "cp2"
      },
      {
        "c": "    pos += d; d = -d if (pos >= 7 or pos <= 0) else d",
        "en": "Bounces the glowing pixel smoothly end-to-end!",
        "th": "สะท้อนดวงไฟวิ่งไป-กลับซ้ายขวาเหมือนลูกตุ้มจริง!"
      }
    ],
    "states": {
      "aTop": "BEAT 1 (DOWNBEAT!)",
      "aScreen": "1450 Hz • GOLD PIXEL",
      "aEn": "Accented Bar Start",
      "aTh": "จังหวะที่ 1 • เสียงสูง+ไฟทอง",
      "bTop": "BEATS 2, 3, 4",
      "bScreen": "850 Hz • CYAN BOUNCE",
      "bEn": "Steady Rhythm Pulse",
      "bTh": "จังหวะ 2–4 • ลูกตุ้มไฟสีฟ้า"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Want 3/4 Waltz time (`1-2-3, 1-2-3`)? Change `% 4` to `% 3`!",
        "th": "ถ้าซ้อมเพลงจังหวะวอลทซ์ 3/4 ให้เปลี่ยนเลข `% 4` เป็น `% 3` ได้เลยค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Fader reads backwards? Swap the outer `3V3` and `GND` pins on Box #20.",
        "th": "ถ้าดันขวาแล้วช้าลง ให้สลับสายไฟขาริม `3V3` กับ `GND` ของสไลเดอร์ค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Live BPM Screen (<span class=\"hl-en\">Box #11 OLED</span>) — Show exact BPM &amp; Italian tempo name (`Andante`, `Allegro`)!",
        "th": "ต่อจอ <span class=\"hl-th\">OLED Box #11</span> แสดงตัวเลข BPM และชื่อจังหวะดนตรีสากล!"
      },
      {
        "color": "green",
        "en": "2. Tap-Tempo Button (<span class=\"hl-en\">Box #18</span>) — Tap a song's beat twice on the Arcade Button to measure its BPM!",
        "th": "ต่อปุ่มอาเขต <span class=\"hl-th\">Box #18</span> กดเคาะตามเพลงที่ฟัง 2 ครั้งเพื่อคำนวณค่า BPM อัตโนมัติ!"
      },
      {
        "color": "amber",
        "en": "3. Mute Practice Mode (<span class=\"hl-en\">Box #03</span>) — Toggle visual-only flash mode for late-night practice!",
        "th": "เพิ่มปุ่มปิดเสียงเหลือแต่ไฟลูกตุ้มสำหรับซ้อมดนตรีช่วงดึก!"
      }
    ]
  },
  {
    "id": "B-16",
    "level": "Beginner",
    "coverPill": "Tilt Bubble Level",
    "titleEn": "Digital Tilt Bubble Level & Angle Alarm!",
    "titleTh": "เครื่องวัดระดับน้ำดิจิทัลตรวจพื้นโต๊ะเอียงพร้อมลูกน้ำบนจอ!",
    "theme": "spirit-level",
    "oledPreview": "[   ( O )   ] LEVEL",
    "callout": "LEVEL!",
    "introEn": "Combine your <span class=\"hl-en\">KY-020 Tilt Switch (#09)</span> with <span class=\"hl-en\">OLED (#11)</span> and <span class=\"hl-en\">RGB Ring (#17)</span> to build a digital carpenter's bubble level!",
    "introTh": "จับคู่ <span class=\"hl-th\">เซนเซอร์ตรวจจับการเอียง (#09)</span> เข้ากับหน้าจอ <span class=\"hl-th\">OLED (#11)</span> และ <span class=\"hl-th\">วงแหวนไฟ (#17)</span> สร้างเครื่องวัดระดับน้ำดิจิทัลพร้อมกราฟิกลูกน้ำเลื่อนไปมา!",
    "buddyEn": "\"Inside KY-020 is a rolling conductive ball! Filtering 8 quick samples gives us a smooth tilt percentage so the bubble glides across the OLED!\"",
    "buddyTh": "\"ข้างในโมดูล KY-020 มีลูกกลิ้งโลหะนำไฟฟ้า! เมื่อเราสุ่มอ่านค่า 8 ครั้งติดกันเพื่อหาค่าเฉลี่ย ลูกน้ำจำลองบนจอ OLED จะเลื่อนไหลอย่างนุ่มนวล!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Contact Duty Averaging</span> — Sums 8 rapid reads (`0..8`) to smooth vibration.",
        "th": "<span class=\"hl-th\">การหาค่าเฉลี่ยลดสัญญาณสั่น</span> อ่านค่า 8 ครั้งรวดเพื่อกรองจังหวะลูกกลิ้งสั่น"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Graphical UI Rendering</span> — Draws outer tube `rect` and sliding `(O)` bubble!",
        "th": "<span class=\"hl-th\">การวาดกราฟิกเครื่องมือช่าง</span> วาดกรอบหลอดแก้วและลูกน้ำเคลื่อนที่บนหน้าจอ"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Visual Alignment Halo</span> — Emerald Green when flat, Warning Amber when tilted!",
        "th": "<span class=\"hl-th\">วงแหวนไฟบอกความได้ระดับ</span> สีเขียวเมื่อวางราบได้ระนาบ และสีส้มเมื่อเอียง!"
      }
    ],
    "parts": [
      "b01",
      "b09",
      "b11",
      "b17"
    ],
    "concept": {
      "inLabel": "Tilt #09 (GP22)",
      "inSub": "อ่านค่าเฉลี่ย 8 จุด",
      "mcuLabel": "bubble_x",
      "mcuSub": "คำนวณพิกัดลูกน้ำ",
      "outLabel": "OLED + Halo",
      "outSub": "ลูกน้ำกลาง = สีเขียว!",
      "formula": "score = sum(tilt.value() for _ in range(8))"
    },
    "conceptEn": "Lay your breadboard flat on a desk or bookshelf—when level, the `(O)` bubble sits dead-center inside the brackets and all 12 LEDs glow green!",
    "conceptTh": "วางบอร์ดราบบนโต๊ะหรือชั้นวางหนังสือ เมื่อได้ระดับระนาบ ลูกน้ำ `(O)` จะลอยอยู่กึ่งกลางกรอบพอดีพร้อมไฟวงแหวนสีเขียวสด!",
    "gogglesEn": "Bend KY-020's pins slightly on the breadboard so the blue sensor cylinder rests right at its balance point when your desk is flat!",
    "gogglesTh": "ปรับมุมวางตัวกระบอกสีฟ้าของโมดูล #09 ให้พอดีกับจุดสมดุลตอนวางบอร์ดราบบนโต๊ะ จะตรวจจับการเอียงเพียงเล็กน้อยได้ไวมาก!",
    "sim": {
      "labelEn": "Tilt Breadboard Left vs Flat Level (0 – 8):",
      "labelTh": "ลองจำลองการเอียงบอร์ดดูตำแหน่งลูกน้ำและสีไฟ (0=ได้ระดับ, 8=เอียง):",
      "min": 0,
      "max": 8,
      "init": 0,
      "unit": "Tilt",
      "cut": 3,
      "op": ">=",
      "btnA": "📐 Tilted Shelf! (7)",
      "valA": 7,
      "btnB": "✅ Perfectly Flat (0)",
      "valB": 0,
      "alertTxt": "TILT DETECTED! Bubble Off-Center + Amber Halo!",
      "safeTxt": "DEAD LEVEL! [   (O)   ] Centered + Emerald Halo!"
    },
    "hookupModules": [
      {
        "name": "TILT #09",
        "pin": "S → GP22",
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
        "color": "#10b981"
      }
    ],
    "wires": [
      {
        "cls": "wire-amber",
        "txt": "● TILT MODULE (#09): S → <span class=\"pin-hl\">GP22</span> | Middle (+) → <span class=\"pin-hl\">3V3</span> | – → GND"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● RGB RING (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • 8-Sample Filter",
        "qEn": "Average 8 rapid tilt samples using `range(...)` to filter out rolling-ball bounce:",
        "qTh": "เก็บค่าตัวอย่าง 8 ครั้งติดกันเพื่อกรองสัญญาณสั่นของลูกกลิ้ง ต้องใส่ตัวเลขใดใน `range(...)`?",
        "opts": [
          {
            "v": "8",
            "lbl": "8",
            "ok": true,
            "en": "Yes! Summing 8 samples produces a smooth 0..8 tilt score!",
            "th": "ถูกต้องค่ะ! รวมผลลัพธ์ 8 ครั้งทำให้กราฟิกลูกน้ำนิ่งไม่กระพริบรัว"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "range(0) never reads the sensor at all!",
            "th": "range(0) จะไม่อ่านค่าเซนเซอร์เลยค่ะ"
          },
          {
            "v": "-4",
            "lbl": "-4",
            "ok": false,
            "en": "range(-4) runs 0 times!",
            "th": "ใส่ค่าติดลบไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Center X Pixel",
        "qEn": "On our `128`-px wide OLED, `x = 52` centers the 3-character `\"(O)\"` bubble when `s == 0`. Pick `52`:",
        "qTh": "เมื่อวางราบ (`s == 0`) ให้วาดลูกน้ำ `\"(O)\"` ตรงกึ่งกลางหน้าจอที่พิกัดแนวนอน `x = 52`:",
        "opts": [
          {
            "v": "52",
            "lbl": "52",
            "ok": true,
            "en": "Dead-center! 52 + (3 chars × 8 px)/2 = pixel 64 (exact middle of 128)!",
            "th": "คำนวณกึ่งกลางจอเป๊ะค่ะ! 52 + ครึ่งหนึ่งของความกว้างตัวอักษร = พิกัด 64 กลางจอพอดี"
          },
          {
            "v": "127",
            "lbl": "127",
            "ok": false,
            "en": "127 draws off the far-right edge!",
            "th": "127 จะชิดตกขอบขวาสุดเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 pins the bubble to the left wall even when flat!",
            "th": "0 จะติดขอบซ้ายสุดไม่ยอมอยู่ตรงกลางค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Level Green",
        "qEn": "When flat (`s < 3`), fill the Halo Ring bright <span class=\"hl-en\">Emerald Green</span> `(0, 75, 20)`:",
        "qTh": "เมื่อบอร์ดวางราบได้ระดับ (`s < 3`) ให้เปิดไฟวงแหวนเป็นสีเขียวมรกตด้วยค่าใด?",
        "opts": [
          {
            "v": "(0, 75, 20)",
            "lbl": "(0, 75, 20)",
            "ok": true,
            "en": "Awesome! Crisp green confirms your surface is level!",
            "th": "เยี่ยมเลยค่ะ! ไฟสีเขียวบอกว่าพื้นโต๊ะได้ระดับเรียบร้อย"
          },
          {
            "v": "(90, 0, 0)",
            "lbl": "(90, 0, 0)",
            "ok": false,
            "en": "(90,0,0) is alarm red!",
            "th": "(90,0,0) เป็นสีแดงเตือนภัยค่ะ"
          },
          {
            "v": "(0, 0, 0)",
            "lbl": "(0, 0, 0)",
            "ok": false,
            "en": "(0,0,0) turns all LEDs off!",
            "th": "(0,0,0) คือปิดไฟมืดหมดค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, I2C",
        "en": "Imports Pin and I2C display bus.",
        "th": "ดึงคำสั่งขา Pin และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, 12-LED Halo, and delays.",
        "th": "นำเข้าชุดคำสั่งจอ วงแหวนไฟ และเวลา"
      },
      {
        "c": "tilt = Pin(22, Pin.IN, Pin.PULL_UP)",
        "en": "KY-020 tilt switch on GP22.",
        "th": "เซนเซอร์วัดความเอียงที่ขา GP22"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED Halo indicator on GP28.",
        "th": "วงแหวนไฟบอกระดับ 12 ดวงที่ GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED spirit-level tube.",
        "th": "หน้าจอ OLED แสดงหลอดลูกน้ำดิจิทัล"
      },
      {
        "c": "base = tilt.value()",
        "en": "Calibrates flat desk resting state on power-up!",
        "th": "จำสถานะระนาบเริ่มต้นตอนวางบนโต๊ะครั้งแรก!"
      },
      {
        "c": "while True:",
        "en": "Continuous level-checking loop!",
        "th": "ลูปตรวจเช็กระนาบต่อเนื่อง!"
      },
      {
        "c": "    s = 0",
        "en": "Resets 8-sample tilt counter.",
        "th": "รีเซ็ตตัวแปรนับค่าเอียง"
      },
      {
        "c": "    for _ in range({{1}}):",
        "en": "Takes 8 quick readings 5 ms apart.",
        "th": "สุ่มอ่านค่า 8 ครั้งห่างกันครั้งละ 5 ms",
        "cp": "cp1"
      },
      {
        "c": "        if tilt.value() != base: s += 1",
        "en": "Counts how many samples shifted from flat baseline.",
        "th": "นับจำนวนครั้งที่ลูกกลิ้งขยับออกจากจุดสมดุล"
      },
      {
        "c": "        time.sleep_ms(5)",
        "en": "5 ms sample spacing.",
        "th": "เว้นจังหวะอ่าน 5 มิลลิวินาที"
      },
      {
        "c": "    bx = {{2}} + s * 5",
        "en": "Slides bubble right from center (52) when tilted!",
        "th": "คำนวณเลื่อนตำแหน่งลูกน้ำออกจากจุดกึ่งกลาง (52) เมื่อเอียง!",
        "cp": "cp2"
      },
      {
        "c": "    np.fill({{3}} if s < 3 else (90, 45, 0)); np.write()",
        "en": "Emerald Green when flat, Amber when tilted!",
        "th": "สว่างสีเขียวเมื่อได้ระนาบ และสีส้มเมื่อบอร์ดเอียง!",
        "cp": "cp3"
      },
      {
        "c": "    oled.fill(0); oled.text(\"SPIRIT LEVEL\", 16, 0)",
        "en": "Draws tool header.",
        "th": "เขียนชื่อเครื่องวัดระดับน้ำ"
      },
      {
        "c": "    oled.rect(8, 14, 112, 16, 1); oled.text(\"(O)\", bx, 18); oled.show()",
        "en": "Draws outer glass tube and live '(O)' bubble!",
        "th": "วาดกรอบหลอดแก้วและลูกน้ำ '(O)' เคลื่อนที่สด!"
      }
    ],
    "states": {
      "aTop": "FLAT DESK (s = 0)",
      "aScreen": "[     (O)     ] LEVEL",
      "aEn": "Centered • Green Ring",
      "aTh": "ลูกน้ำอยู่กลาง • ไฟสีเขียว",
      "bTop": "TILTED BOARD (s = 8)",
      "bScreen": "[         (O) ] TILT!",
      "a2": "",
      "bEn": "Bubble Shifts • Amber!",
      "bTh": "ลูกน้ำไหลชิดขอบ • ไฟสีส้ม!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Make sure the board sits flat on your desk when you press Run so `base = tilt.value()` calibrates flat!",
        "th": "วางบอร์ดให้ราบบนโต๊ะก่อนกดรันโค้ด เพื่อให้บรรทัด `base` จำค่าระนาบเริ่มต้นได้ถูกต้องนะคะ"
      },
      {
        "color": "rose",
        "en": "2. Tilt along the cylinder's lengthwise axis—ball switches roll along the tube!",
        "th": "เอียงตามแนวยาวของกระบอกสีฟ้านะคะ เพราะลูกกลิ้งโลหะข้างในจะกลิ้งตามแนวท่อค่ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Audible Level Beep (<span class=\"hl-en\">Box #05</span>) — Play a steady tone when level so you can hang picture frames without looking!",
        "th": "เพิ่มเสียงเตือนจาก <span class=\"hl-th\">Box #05</span> เมื่อได้ระดับ ช่วยตอนติดกรอบรูปบนผนังได้โดยไม่ต้องก้มมองจอ!"
      },
      {
        "color": "green",
        "en": "2. Re-Zero Calibration Button (<span class=\"hl-en\">Box #03</span>) — Tap a button to reset `base = tilt.value()` on any slope!",
        "th": "เพิ่มปุ่มกดตั้งศูนย์ (`Tare / Zero`) ใหม่ได้ทันทีเหมือนเครื่องวัดมุมดิจิทัล!"
      },
      {
        "color": "amber",
        "en": "3. Earthquake / Bump Counter — Count how many times your desk gets bumped during study time!",
        "th": "เพิ่มตัวนับจำนวนครั้งที่โต๊ะสั่นสะเทือนโชว์บนหน้าจอ!"
      }
    ]
  },
  {
    "id": "B-17",
    "level": "Beginner",
    "coverPill": "Smart Crosswalk",
    "titleEn": "Smart Pedestrian Crosswalk & Countdown!",
    "titleTh": "สัญญาณไฟจราจรทางม้าลายอัจฉริยะพร้อมเวลานับถอยหลัง!",
    "theme": "traffic-crosswalk",
    "oledPreview": "WALK NOW! [ 07 ]",
    "callout": "WALK 07s!",
    "introEn": "Press the glowing <span class=\"hl-en\">Arcade Crosswalk Button (#18)</span> to transition traffic lights on your <span class=\"hl-en\">RGB Strip (#12)</span> from Green → Amber → Red and run an accessible <span class=\"hl-en\">WALK countdown</span> on OLED!",
    "introTh": "กด <span class=\"hl-th\">ปุ่มคนข้ามถนนอาเขต (#18)</span> เพื่อสั่งไฟจราจรบน <span class=\"hl-th\">แถบไฟ RGB (#12)</span> เปลี่ยนจาก เขียว → เหลือง → แดงหยุดรถ พร้อมตัวเลขนับถอยหลังคนเดินข้ามและเสียงติ๊ดนำทางบนจอ OLED!",
    "buddyEn": "\"Modern city crosswalks use a State Sequence AND audible beeps so visually impaired pedestrians know when it is safe to cross!\"",
    "buddyTh": "\"ไฟทางม้าลายในเมืองยุคใหม่มีทั้งลำดับสถานะไฟและเสียงสัญญาณจังหวะ เพื่อช่วยให้ผู้พิการทางสายตาเดินข้ามถนนได้อย่างปลอดภัยด้วย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Traffic State Machine</span> — Steps cleanly `CAR_GREEN` → `CAR_AMBER` → `CAR_RED_WALK`.",
        "th": "<span class=\"hl-th\">ลำดับสถานะไฟจราจร</span> เปลี่ยนไฟเขียว เหลือง แดง ตามหลักวิศวกรรมจราจรจริง"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Countdown Loop</span> — `range(9, 0, -1)` counts `9..1` seconds on OLED.",
        "th": "<span class=\"hl-th\">ลูปนับถอยหลัง</span> ใช้ก้าวติดลบ `-1` นับเวลาข้ามถนนจาก 9 ลงมาถึง 1 วินาที"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Accessible Audio Cues</span> — Beeps faster during the final 3 flashing seconds!",
        "th": "<span class=\"hl-th\">การออกแบบเพื่อทุกคน (Universal Design)</span> เร่งจังหวะเสียงเตือนในช่วง 3 วินาทีสุดท้าย!"
      }
    ],
    "parts": [
      "b01",
      "b18",
      "b12",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "Walk Button #18",
      "inSub": "กดขอข้ามถนน",
      "mcuLabel": "G → Y → R + 9..1",
      "mcuSub": "ลำดับไฟ + นับเวลา",
      "outLabel": "Strip + OLED + Beep",
      "outSub": "ไฟแดงหยุดรถ + WALK!",
      "formula": "for sec in range(9, 0, -1): show(sec)"
    },
    "conceptEn": "Pixels `0..1` = Red lamp, Pixels `3..4` = Amber lamp, Pixels `6..7` = Green lamp on your WS2812B RGB Strip (#12)—zero loose 5mm LEDs needed!",
    "conceptTh": "แบ่งโซนหลอดบนแถบไฟ RGB (#12) เป็นโคมไฟจราจร 3 ดวงคมชัด: ดวง `0..1` สีแดง, ดวง `3..4` สีเหลืองอำพัน และดวง `6..7` สีเขียว สว่างสวยในเส้นเดียว!",
    "gogglesEn": "Stand your RGB Strip vertically against a folded cardboard traffic pole for an authentic street-corner look!",
    "gogglesTh": "ติดแถบไฟ RGB ตั้งขึ้นในแนวตั้งบนเสากระดาษแข็ง โดยให้ดวงสีแดงอยู่บน สีเหลืองอยู่กลาง และสีเขียวอยู่ล่างเหมือนเสาไฟจราจรจริง!",
    "sim": {
      "labelEn": "Simulate Crosswalk Countdown Timer (0 – 9 sec):",
      "labelTh": "ลองเลื่อนดูช่วงเวลานับถอยหลังคนเดินข้ามทางม้าลาย (0 – 9 วินาที):",
      "min": 0,
      "max": 9,
      "init": 7,
      "unit": "sec",
      "cut": 1,
      "op": ">=",
      "btnA": "🚶 Press Walk (9s Countdown)",
      "valA": 9,
      "btnB": "🚗 Cars Green (0s Idle)",
      "valB": 0,
      "alertTxt": "CARS STOPPED (RED)! Pedestrian WALK Active + Audio Ticks!",
      "safeTxt": "CARS GREEN • Press Arcade Button to Request Crossing"
    },
    "hookupModules": [
      {
        "name": "WALK BTN #18",
        "pin": "SW → GP14",
        "picoPin": "GP14",
        "color": "#f43f5e"
      },
      {
        "name": "TRAFFIC #12",
        "pin": "DIN → GP28",
        "picoPin": "GP28",
        "color": "#22c55e"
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
        "txt": "● CROSSWALK BUTTON (#18): Switch Pin 1 → <span class=\"pin-hl\">GP14</span> | Switch Pin 2 → Blue GND Rail"
      },
      {
        "cls": "wire-green",
        "txt": "● TRAFFIC STRIP (#12) &amp; BUZZER (#05): Strip DIN → <span class=\"pin-hl\">GP28</span> (5V/GND) | Buzzer S → <span class=\"pin-hl\">GP15</span>"
      },
      {
        "cls": "wire-line",
        "txt": "● OLED SIGN (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Amber Caution",
        "qEn": "Before turning Red, show <span class=\"hl-en\">Amber Yellow</span> `(90, 55, 0)` for `2000` ms (2 seconds) so cars slow down safely!",
        "qTh": "ก่อนเปลี่ยนเป็นไฟแดง ต้องเปิดไฟเหลืองเตือนนานกี่มิลลิวินาที (2 วินาที) เพื่อให้รถชะลอหยุดอย่างปลอดภัย?",
        "opts": [
          {
            "v": "2000",
            "lbl": "2000",
            "ok": true,
            "en": "Road safety first! 2000 ms (2.0s) gives drivers a clear yellow warning.",
            "th": "ปลอดภัยตามหลักจราจรค่ะ! 2,000 ms = 2 วินาทีสำหรับไฟเหลืองชะลอรถ"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "1 ms is invisible to human eyes!",
            "th": "1 ms เร็วจนตามองไม่ทันเห็นไฟเหลืองเลยค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "Skipping yellow causes sudden stops!",
            "th": "ข้ามไฟเหลืองไม่ได้นะคะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Countdown Step",
        "qEn": "Count backwards `9, 8, 7 ... 1` in Python using `range(9, 0, ...)`:",
        "qTh": "การนับถอยหลังจาก `9` ลงมาถึง `1` ในคำสั่ง `range(9, 0, ...)` ต้องกำหนดค่าก้าวเป็นเท่าใด?",
        "opts": [
          {
            "v": "-1",
            "lbl": "-1",
            "ok": true,
            "en": "Exact! A step of -1 counts downward 9, 8, 7, 6, 5, 4, 3, 2, 1!",
            "th": "แม่นมากค่ะ! ก้าวทีละ -1 จะนับถอยหลังจาก 9 ลงมาจบที่ 1 พอดี"
          },
          {
            "v": "1",
            "lbl": "1",
            "ok": false,
            "en": "range(9, 0, 1) produces an empty sequence!",
            "th": "ก้าว +1 จาก 9 ไป 0 ลูปจะไม่ทำงานเลยค่ะ"
          },
          {
            "v": "9",
            "lbl": "9",
            "ok": false,
            "en": "Step +9 goes upward, not backward!",
            "th": "+9 นับถอยหลังไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Hurry Warning",
        "qEn": "Play a higher-pitched urgent beep when remaining seconds `s <= 3`!",
        "qTh": "เปลี่ยนเสียงสัญญาณเตือนให้ถี่และสูงขึ้นเมื่อเวลานับถอยหลังเหลือ `<= 3` วินาทีสุดท้าย:",
        "opts": [
          {
            "v": "<= 3",
            "lbl": "<= 3",
            "ok": true,
            "en": "Smart UX! Alerts pedestrians that the green car light is about to return!",
            "th": "ออกแบบได้เหมือนทางม้าลายจริงเลยค่ะ! เตือนคนเดินเท้าในช่วง 3 วินาทีท้าย"
          },
          {
            "v": "< 0",
            "lbl": "< 0",
            "ok": false,
            "en": "range(9, 0, -1) stops at 1, never < 0!",
            "th": "เวลาไม่ติดลบ เสียงเตือนช่วงท้ายจะไม่ทำงานค่ะ"
          },
          {
            "v": "== 99",
            "lbl": "== 99",
            "ok": false,
            "en": "Countdown starts at 9, never 99!",
            "th": "เราเริ่มนับที่ 9 วินาทีค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM buzzer, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียง PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, time",
        "en": "Imports OLED, RGB traffic pole, and timers.",
        "th": "นำเข้าจอภาพ แถบไฟจราจร และเวลา"
      },
      {
        "c": "btn = Pin(14, Pin.IN, Pin.PULL_UP); buz = PWM(Pin(15))",
        "en": "Crosswalk request button on GP14 and audio beacon on GP15.",
        "th": "ปุ่มกดขอข้ามถนนที่ GP14 และลำโพงสัญญาณคนข้ามที่ GP15"
      },
      {
        "c": "strip = neopixel.NeoPixel(Pin(28), 8)",
        "en": "8-LED traffic signal pole on GP28.",
        "th": "เสาไฟจราจร RGB 8 ดวงที่ขา GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Pedestrian WALK / DONT WALK display.",
        "th": "ป้ายไฟอัจฉริยะบอกเวลาคนเดินข้าม"
      },
      {
        "c": "def lamp(idx, col, msg):",
        "en": "Lights Red (0..1), Amber (3..4), or Green (6..7) pair + OLED sign!",
        "th": "ฟังก์ชันเปิดโคมไฟแดง เหลือง หรือเขียว พร้อมข้อความบนป้ายจอ"
      },
      {
        "c": "    strip.fill((0,0,0)); strip[idx]=col; strip[idx+1]=col; strip.write()",
        "en": "Lights 2 bright adjacent pixels for the active signal.",
        "th": "เปิดไฟคู่ 2 ดวงให้มองเห็นสัญญาณไฟจราจรชัดเจน"
      },
      {
        "c": "    oled.fill(0); oled.text(msg, 6, 12); oled.show()",
        "en": "Updates pedestrian sign text.",
        "th": "แสดงข้อความสถานะบนจอ OLED"
      },
      {
        "c": "lamp(6, (0, 85, 15), \"CARS GO (WAIT)\")",
        "en": "Starts with Cars Green and Pedestrians Waiting.",
        "th": "เริ่มต้นให้ไฟเขียวรถยนต์วิ่งผ่าน คนเดินเท้ารอกดปุ่ม"
      },
      {
        "c": "while True:",
        "en": "Watches crosswalk button!",
        "th": "วนรอคนมากดปุ่มขอข้ามทางม้าลาย!"
      },
      {
        "c": "    if btn.value() == 0:",
        "en": "Pedestrian pressed the Arcade Button!",
        "th": "มีคนกดปุ่มขอข้ามถนน!"
      },
      {
        "c": "        lamp(3, (90, 55, 0), \"SLOWING CARS...\"); time.sleep_ms({{1}})",
        "en": "2-second Amber phase slows traffic safely!",
        "th": "เปลี่ยนเป็นไฟเหลืองนาน 2 วินาทีให้รถชะลอตัว!",
        "cp": "cp1"
      },
      {
        "c": "        for s in range(9, 0, {{2}}):",
        "en": "9-second Red traffic stop + WALK countdown!",
        "th": "เปิดไฟแดงหยุดรถ พร้อมนับถอยหลังเวลาเดินข้าม 9..1 วินาที!",
        "cp": "cp2"
      },
      {
        "c": "            lamp(0, (95, 0, 0), \"WALK NOW! [ \" + str(s) + \"s ]\")",
        "en": "Shows live remaining WALK seconds!",
        "th": "แสดงตัวเลขวินาทีที่เหลือบนป้ายทางม้าลาย"
      },
      {
        "c": "            buz.freq(1500 if s {{3}} else 900); buz.duty_u16(22000)",
        "en": "Higher urgent pitch during the final 3 seconds!",
        "th": "ส่งเสียงเตือนความถี่สูงขึ้นในช่วง 3 วินาทีสุดท้าย!",
        "cp": "cp3"
      },
      {
        "c": "            time.sleep_ms(140); buz.duty_u16(0); time.sleep_ms(860)",
        "en": "140 ms + 860 ms = exact 1000 ms (1.0 second) per tick!",
        "th": "รวมเวลา 140 + 860 = 1,000 ms (1 วินาทีเต็มพอดีเป๊ะ!)"
      },
      {
        "c": "        lamp(6, (0, 85, 15), \"CARS GO (WAIT)\")",
        "en": "Returns smoothly to Cars Green!",
        "th": "กลับสู่สถานะไฟเขียวให้รถวิ่งตามปกติ"
      }
    ],
    "states": {
      "aTop": "DEFAULT TRAFFIC FLOW",
      "aScreen": "GREEN • CARS GO (WAIT)",
      "aEn": "Pixels 6–7 Emerald",
      "aTh": "ไฟเขียวรถวิ่ง • รอกดปุ่มข้าม",
      "bTop": "ARCADE BUTTON PRESSED!",
      "bScreen": "RED • WALK NOW! [ 7s ]",
      "bEn": "Cars Red • Walk Timer!",
      "bTh": "ไฟแดงหยุดรถ • นับเวลาเดินข้าม!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice how `140 ms` beep + `860 ms` pause adds up to `1000 ms` so each countdown second is accurate!",
        "th": "สังเกตว่าเวลาเสียงดัง `140 ms` บวกเวลาเงียบ `860 ms` รวมเป็น `1,000 ms` ทำให้นับเวลาตรง 1 วินาทีเป๊ะค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Draw a mini zebra crosswalk on paper in front of your breadboard for toy cars!",
        "th": "วาดลายทางม้าลายบนกระดาษวางคู่กับเสาไฟจราจร จำลองเมืองอัจฉริยะกับรถของเล่นได้เลย!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Night Flashing Amber (<span class=\"hl-en\">Box #06 LDR</span>) — Switch to blinking yellow caution mode automatically when the room is dark!",
        "th": "พ่วงเซนเซอร์แสง <span class=\"hl-th\">Box #06</span> ให้ตัดเข้าโหมดไฟเหลืองกะพริบอัตโนมัติในเวลากลางคืน!"
      },
      {
        "color": "green",
        "en": "2. Barrier Gate (<span class=\"hl-en\">SG90 Servo</span>) — Lower a railway/school crossing gate whenever `WALK NOW` is active!",
        "th": "พ่วง <span class=\"hl-th\">เซอร์โว SG90</span> ลดไม้กั้นถนนลงมาคุ้มกันทางม้าลายหน้าโรงเรียนตอนคนข้าม!"
      },
      {
        "color": "amber",
        "en": "3. Auto Car Detector (<span class=\"hl-en\">Box #10 IR</span>) — Shorten wait time if zero cars are approaching on the road!",
        "th": "ติดเซนเซอร์ <span class=\"hl-th\">IR Box #10</span> เช็กว่าถ้าไม่มีรถวิ่งมา ให้เปลี่ยนเป็นไฟคนข้ามได้ทันที!"
      }
    ]
  },
  {
    "id": "B-18",
    "level": "Beginner",
    "coverPill": "360° Halo Compass",
    "titleEn": "Joystick 360° Compass & Halo Pointer!",
    "titleTh": "เข็มทิศดิจิทัล 8 ทิศบังคับชี้ดวงไฟรอบวงแหวน 360°!",
    "theme": "compass-pointer",
    "oledPreview": "HEADING: NE (45°)",
    "callout": "NORTH!",
    "introEn": "Tilt your <span class=\"hl-en\">2-Axis Thumb Joystick (#14)</span> in any direction to steer a glowing <span class=\"hl-en\">360° compass needle</span> around your <span class=\"hl-en\">12-LED Halo Ring (#17)</span> and read cardinal headings on OLED!",
    "introTh": "โยก <span class=\"hl-th\">จอยสติ๊ก 2 แกน (#14)</span> ไปรอบทิศทาง เพื่อบังคับ <span class=\"hl-th\">เข็มทิศแสงไฟ 360°</span> ให้ชี้ตามมุมมือบน <span class=\"hl-th\">วงแหวน 12 ดวง (#17)</span> พร้อมอ่านชื่อทิศทั้ง 8 ทิศ (`N, NE, E...`) บนจอ OLED!",
    "buddyEn": "\"Using trigonometry's `math.atan2(dy, dx)`, Pico turns `(X, Y)` coordinates into a real `0°–359°` compass bearing—just like GPS navigation!\"",
    "buddyTh": "\"ด้วยฟังก์ชันตรีโกณมิติ `math.atan2(dy, dx)` ชิปสมองกลจะแปลงพิกัด `(X, Y)` ของก้านจอยให้กลายเป็นมุมองศาเข็มทิศ `0°–359°` แบบเดียวกับระบบนำทางเครื่องบิน!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">2D Vector Trigonometry</span> — `math.atan2` converts `(dx, dy)` into full-circle angles.",
        "th": "<span class=\"hl-th\">ตรีโกณมิติเวกเตอร์ 2 มิติ</span> แปลงระยะโยกแกน X และ Y เป็นมุมทิศทางรอบวงกลม"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">30° Clock-Face Mapping</span> — `deg // 30` maps `0°–359°` onto 12 clock-face LEDs!",
        "th": "<span class=\"hl-th\">การแบ่งมุมวงกลม 360°</span> หารด้วย 30 องศาเพื่อชี้ตรงหลอดไฟทั้ง 12 ทิศเหมือนหน้าปัดนาฬิกา"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">8-Point Cardinal Rose</span> — Resolves `N, NE, E, SE, S, SW, W, NW` headings.",
        "th": "<span class=\"hl-th\">เข็มทิศหลัก 8 ทิศสากล</span> แปลงมุมองศาเป็นอักษรย่อทิศเหนือ ใต้ ออก ตก และทิศเฉียง"
      }
    ],
    "parts": [
      "b01",
      "b14",
      "b17",
      "b11"
    ],
    "concept": {
      "inLabel": "Joystick X & Y",
      "inSub": "พิกัดเวกเตอร์ (dx,dy)",
      "mcuLabel": "atan2 → 0..359°",
      "mcuSub": "แปลงพิกัดเป็นองศา",
      "outLabel": "Halo + Compass",
      "outSub": "ชี้ดวงไฟ + ทิศ N/E/S/W",
      "formula": "led_idx = int(deg // 30) % 12  (12 × 30° = 360°!)"
    },
    "conceptEn": "When the stick rests in the center, all 12 LEDs glow soft blue; push toward any direction and a bright red-gold compass needle points there!",
    "conceptTh": "เมื่อปล่อยก้านจอยไว้ตรงกลาง วงแหวนจะสว่างสีฟ้าอ่อนรอบวง พอดันก้านชี้ไปมุมไหน เข็มไฟสีแดง-ทองจะพุ่งไปชี้หลอดทิศนั้นทันที!",
    "gogglesEn": "Align LED #0 of your Halo Ring toward the top of your desk so `0° North` points straight ahead!",
    "gogglesTh": "หันหลอดหมายเลข `0` ของวงแหวนไฟชี้ขึ้นด้านบนโต๊ะ เพื่อให้ทิศเหนือ (`0° N`) ตรงกับทิศดันจอยไปข้างหน้าพอดี!",
    "sim": {
      "labelEn": "Rotate Virtual Compass Bearing (0° – 359°):",
      "labelTh": "ลองหมุนมุมเข็มทิศ 0° – 359° ดูตำแหน่งหลอดไฟทั้ง 12 ทิศ:",
      "min": 0,
      "max": 359,
      "init": 45,
      "unit": "°",
      "cut": 180,
      "op": "<",
      "btnA": "🧭 North-East (45° → LED #1)",
      "valA": 45,
      "btnB": "🧭 West (270° → LED #9)",
      "valB": 270,
      "alertTxt": "EASTERN HEMISPHERE (0°–179°)! Compass Needle Locked!",
      "safeTxt": "WESTERN HEMISPHERE (180°–359°)! Compass Needle Locked!"
    },
    "hookupModules": [
      {
        "name": "JOYSTICK #14",
        "pin": "X:GP26 Y:GP27",
        "picoPin": "GP26/27",
        "color": "#0284c7"
      },
      {
        "name": "HALO RING #17",
        "pin": "DI → GP28",
        "picoPin": "GP28",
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
        "txt": "● JOYSTICK (#14): +5V → <span class=\"pin-hl\">3V3</span> | GND → GND | VRx → <span class=\"pin-hl\">GP26</span> | VRy → <span class=\"pin-hl\">GP27</span>"
      },
      {
        "cls": "wire-purple",
        "txt": "● RGB HALO (#17): 5V → <span class=\"pin-hl\">VBUS</span> | GND → GND | DI → <span class=\"pin-hl\">GP28</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Full Circle Degrees",
        "qEn": "How many degrees are in one complete compass circle (`(deg + ...) % 360`)?",
        "qTh": "มุมรอบวงกลมของเข็มทิศ 1 รอบมีทั้งหมดกี่องศา?",
        "opts": [
          {
            "v": "360",
            "lbl": "360",
            "ok": true,
            "en": "Yes! Wrapping modulo 360 turns negative angles into clean 0°..359° bearings!",
            "th": "ถูกต้องค่ะ! มุมวงกลม 360 องศา ช่วยแปลงมุมติดลบให้เป็น 0°..359° สวยงาม"
          },
          {
            "v": "100",
            "lbl": "100",
            "ok": false,
            "en": "Circles have 360 degrees, not 100!",
            "th": "มุมรอบวงกลมคือ 360 องศาค่ะ"
          },
          {
            "v": "12",
            "lbl": "12",
            "ok": false,
            "en": "12 is the LED count—degrees are 360!",
            "th": "12 คือจำนวนหลอดไฟ ส่วนองศาวงกลมคือ 360 ค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Degrees Per LED",
        "qEn": "`360° ÷ 12 LEDs = 30°` per pixel! Divide `(deg + 15) // ...` to find the nearest LED:",
        "qTh": "วงกลม 360° แบ่งให้หลอดไฟ 12 ดวง จะตกหลอดละกี่องศา (`360 ÷ 12`)?",
        "opts": [
          {
            "v": "30",
            "lbl": "// 30",
            "ok": true,
            "en": "Exact geometry! 12 pixels × 30° = 360°!",
            "th": "คำนวณเรขาคณิตเป๊ะค่ะ! หลอดแต่ละดวงห่างกันดวงละ 30 องศา"
          },
          {
            "v": "360",
            "lbl": "// 360",
            "ok": false,
            "en": "// 360 would always give 0!",
            "th": "ถ้าหาร 360 จะชี้แต่หลอดที่ 0 ตลอดค่ะ"
          },
          {
            "v": "1",
            "lbl": "// 1",
            "ok": false,
            "en": "// 1 gives up to 359 (IndexError on 12 LEDs)!",
            "th": "หาร 1 ค่าจะเกินจำนวนหลอดไฟ 12 ดวงค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • 8 Cardinal Directions",
        "qEn": "`360° ÷ 8 directions = 45°` per compass point (`N, NE, E...`). Divide `(deg + 22) // ... % 8`:",
        "qTh": "เข็มทิศ 8 ทิศหลัก (`N, NE, E...`) ในวงกลม 360° จะห่างกันทิศละกี่องศา (`360 ÷ 8`)?",
        "opts": [
          {
            "v": "45",
            "lbl": "45",
            "ok": true,
            "en": "Spot on! Every 45° steps cleanly from N → NE → E → SE → S → SW → W → NW!",
            "th": "แม่นยำสุด ๆ ค่ะ! 360 ÷ 8 = ทิศละ 45 องศาพอดี"
          },
          {
            "v": "8",
            "lbl": "8",
            "ok": false,
            "en": "360 ÷ 8 is 45 degrees per slice!",
            "th": "ต้องใช้ขนาดมุมต่อช่องคือ 45 องศาค่ะ"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "ZeroDivisionError!",
            "th": "ห้ามหารด้วย 0 ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, ADC, I2C",
        "en": "Imports Pin, dual ADC channels, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, ช่องอ่านจอย ADC และจอ I2C"
      },
      {
        "c": "import ssd1306, neopixel, math, time",
        "en": "Imports OLED, Halo Ring, trigonometry math, and timer.",
        "th": "นำเข้าจอภาพ วงแหวนไฟ คณิตศาสตร์ตรีโกณมิติ และเวลา"
      },
      {
        "c": "jx = ADC(26); jy = ADC(27)",
        "en": "Joystick X on GP26 and Y on GP27.",
        "th": "จอยสติ๊กแกน X ที่ GP26 และแกน Y ที่ GP27"
      },
      {
        "c": "np = neopixel.NeoPixel(Pin(28), 12)",
        "en": "12-LED 360° compass ring on GP28.",
        "th": "วงแหวนเข็มทิศ 12 ดวงที่ขา GP28"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "Compass bearing OLED readout.",
        "th": "หน้าจอแสดงมุมองศาและอักษรย่อทิศ"
      },
      {
        "c": "dirs = [\"N\",\"NE\",\"E\",\"SE\",\"S\",\"SW\",\"W\",\"NW\"]",
        "en": "8 cardinal & intercardinal compass directions!",
        "th": "รายชื่อทิศมาตรฐานทั้ง 8 ทิศ"
      },
      {
        "c": "while True:",
        "en": "Real-time vector compass loop!",
        "th": "ลูปคำนวณมุมเข็มทิศแบบเรียลไทม์!"
      },
      {
        "c": "    dx = jx.read_u16() - 32768; dy = 32768 - jy.read_u16()",
        "en": "Centers stick coordinates around (0, 0).",
        "th": "แปลงตำแหน่งกึ่งกลางจอยให้เป็นจุดกำเนิด (0, 0)"
      },
      {
        "c": "    oled.fill(0)",
        "en": "Clears OLED screen.",
        "th": "ล้างหน้าจอก่อนวาดค่าใหม่"
      },
      {
        "c": "    if abs(dx) < 5000 and abs(dy) < 5000:",
        "en": "Stick centered: idle horizon ring!",
        "th": "ถ้าปล่อยก้านจอยไว้ตรงกลาง ให้ขึ้นโหมดพักพร้อมใช้งาน"
      },
      {
        "c": "        np.fill((0, 18, 35)); oled.text(\"TILT STICK 360!\", 4, 12)",
        "en": "Soft blue standby ring.",
        "th": "สว่างไฟสีฟ้าอ่อนรอบวงรอดันจอย"
      },
      {
        "c": "    else:",
        "en": "Stick tilted! Compute 0..359° compass angle!",
        "th": "เมื่อโยกจอย! เริ่มคำนวณมุมตรีโกณมิติ 0..359°!"
      },
      {
        "c": "        deg = int(math.degrees(math.atan2(dx, dy)) + {{1}}) % 360",
        "en": "atan2(dx, dy) puts 0° at North and sweeps clockwise!",
        "th": "คำนวณมุมองศาโดยให้ทิศเหนือเป็น 0° แล้วไล่ตามเข็มนาฬิกา!",
        "cp": "cp1"
      },
      {
        "c": "        idx = ((deg + 15) // {{2}}) % 12",
        "en": "Picks closest 30° clock-face LED (0..11)!",
        "th": "หาหมายเลขหลอดไฟที่ตรงกับมุมองศานั้นที่สุด (ดวงละ 30°)!",
        "cp": "cp2"
      },
      {
        "c": "        hdg = dirs[((deg + 22) // {{3}}) % 8]",
        "en": "Maps angle to 8-point compass rose name!",
        "th": "แปลงมุมองศาเป็นชื่อทิศทั้ง 8 ทิศ!",
        "cp": "cp3"
      },
      {
        "c": "        np.fill((0, 10, 20)); np[idx] = (95, 25, 0)",
        "en": "Lights bright Red-Gold compass needle pixel!",
        "th": "จุดเข็มทิศไฟสีแดงส้มสว่างเด่นชี้ไปทางทิศนั้น!"
      },
      {
        "c": "        oled.text(\"BEARING: \" + str(deg) + \" deg\", 4, 2)",
        "en": "Displays exact numerical degree angle.",
        "th": "แสดงตัวเลขมุมองศา 0..359°"
      },
      {
        "c": "        oled.text(\"DIR: \" + hdg, 30, 18)",
        "en": "Displays cardinal direction name!",
        "th": "แสดงชื่อทิศหลักชัดเจน!"
      },
      {
        "c": "    np.write(); oled.show(); time.sleep_ms(40)",
        "en": "Smooth 25 FPS needle tracking!",
        "th": "เข็มไฟหมุนตามนิ้วลื่นไหล 25 เฟรมต่อวินาที!"
      }
    ],
    "states": {
      "aTop": "STICK CENTERED",
      "aScreen": "TILT STICK 360!",
      "aEn": "Calm Blue Horizon Ring",
      "aTh": "ปล่อยจอย • วงแหวนสีฟ้ารอบวง",
      "bTop": "PUSHED TOP-RIGHT (45°)",
      "bScreen": "BEARING: 45 deg | DIR: NE",
      "bEn": "Needle Points LED #1!",
      "bTh": "เข็มไฟชี้ทิศตะวันออกเฉียงเหนือ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Needle points opposite? Rotate your joystick module 90° or 180° until pushing away points to LED #0!",
        "th": "หมุนวางทิศของตัวจอยสติ๊กบนโต๊ะให้จังหวะดันไปข้างหน้าตรงกับหลอดไฟดวงบนสุดของวงแหวนได้เลยค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Power KY-023 `+5V` pin from `3V3` so center sits right at `32768`!",
        "th": "จ่ายไฟจอยสติ๊กจากช่อง `3V3` เพื่อให้ค่ากึ่งกลางอยู่ที่ `32768` พอดีเป๊ะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Opposite South Tail — Light `(idx + 6) % 12` in icy White `(40,40,55)` like the white south end of a real magnetic needle!",
        "th": "สั่งเปิดหลอดฝั่งตรงข้าม `(idx + 6) % 12` เป็นสีขาว จำลองปลายเข็มทิศเหนือ-ใต้ของจริง!"
      },
      {
        "color": "green",
        "en": "2. Treasure Bearing Lock (<span class=\"hl-en\">Joystick SW</span>) — Click the stick to lock a secret heading for a room treasure hunt!",
        "th": "กดปุ่มกลางจอยเพื่อล็อกมุมองศาซ่อนสมบัติให้คนในบ้านเดินหาตามมุมเข็มทิศ!"
      },
      {
        "color": "amber",
        "en": "3. Tilt Magnitude Brightness — Use `math.sqrt(dx*dx + dy*dy)` so pushing harder makes the needle glow brighter!",
        "th": "คำนวณความยาวเวกเตอร์ ยิ่งดันก้านจอยสุด เข็มไฟยิ่งสว่างแรงขึ้น!"
      }
    ]
  },
  {
    "id": "B-19",
    "level": "Beginner",
    "coverPill": "Continuity & PCB Ruler",
    "titleEn": "Continuity Cable Tester & PCB Ruler Bench!",
    "titleTh": "สถานีเช็กสายไฟขาดและวัดขนาดสาย AWG คู่ไม้บรรทัดวิศวกร!",
    "theme": "continuity-wand",
    "oledPreview": "WIRE OK! 24 AWG",
    "callout": "BEEP ♪!",
    "introEn": "Master two real engineer bench tools—<span class=\"hl-en\">XL830L Pro Continuity Buzzer (#24)</span> and <span class=\"hl-en\">Gold PCB Reference Ruler (#22)</span>—plus build a live <span class=\"hl-en\">Jumper Wire Health Tester</span> on Pico!",
    "introTh": "ฝึกใช้เครื่องมือประจำโต๊ะวิศวกรตัวจริง ทั้งโหมดเช็กสายขาดเสียงปี๊บของ <span class=\"hl-th\">มัลติมิเตอร์ XL830L (#24)</span> คู่กับ <span class=\"hl-th\">ไม้บรรทัดแผ่นวงจรทองคำ (#22)</span> พร้อมสร้างสถานีทดสอบสายจัมเปอร์บนบอร์ด Pico!",
    "buddyEn": "\"Before blaming your code when a circuit acts weird, real engineers test jumper wires for hidden internal breaks—and check wire thickness (`24 AWG`) through the holes on Ruler #22!\"",
    "buddyTh": "\"เวลาวงจรไม่ทำงาน วิศวกรมืออาชีพจะเช็กสายไฟก่อนโทษโค้ดเสมอ! เราใช้โหมดเสียงปี๊บของมิเตอร์ #24 เช็กสายขาดใน และสอดสายวัดขนาดมาตรฐาน `24 AWG` บนรูไม้บรรทัด #22 ได้เลย!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Continuity Buzzer (`♪` Mode)</span> — XL830L (#24) beeps whenever resistance `< ~50Ω`!",
        "th": "<span class=\"hl-th\">โหมดเช็กความต่อเนื่องทางไฟฟ้า</span> มิเตอร์ #24 จะส่งเสียงปี๊บดังทันทีเมื่อสายไฟนำไฟฟ้าสมบูรณ์"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">AWG &amp; IC Pitch Standards</span> — Ruler #22 measures `2.54 mm` (`0.1\"`) breadboard pin pitch &amp; wire gauges.",
        "th": "<span class=\"hl-th\">มาตรฐานระยะขาอุปกรณ์และขนาดสาย</span> วัดระยะห่างขาชิป `2.54 มม.` และขนาดลวดทองแดง AWG"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Loopback Cable Tester</span> — Plug any jumper between `GND` and `GP14` for instant Pass/Fail!",
        "th": "<span class=\"hl-th\">พอร์ตเช็กสายจัมเปอร์ด่วน</span> เสียบปลายสายทั้ง 2 ข้างลงบอร์ดเพื่อตรวจว่าสายดีหรือขาดในทันที!"
      }
    ],
    "parts": [
      "b24",
      "b22",
      "b01",
      "b02"
    ],
    "concept": {
      "inLabel": "Test Wire + #22",
      "inSub": "เสียบเช็ก GND↔GP14",
      "mcuLabel": "PULL_UP + #24 ♪",
      "mcuSub": "นำไฟ = 0 (BEEP!)",
      "outLabel": "Pico LED + Meter",
      "outSub": "ไฟติด + เสียงปี๊บ!",
      "formula": "Good Wire (< 2Ω) → GP14 == 0 & XL830L Beeps ♪!"
    },
    "conceptEn": "Inspect your <span class=\"hl-en\">Box #22 PCB Ruler</span>: lay your Pico pins against the `2.54 mm / 0.1 inch` pitch marks (exact match!) and test your blue `24 AWG` solid wire roll against the AWG holes!",
    "conceptTh": "หยิบ <span class=\"hl-th\">ไม้บรรทัดวิศวกร Box #22</span> มาเทียบดูระยะขาของบอร์ด Pico จะตรงกับสเกล `2.54 mm (0.1\")` เป๊ะ! และลองเอาสายไฟสีน้ำเงิน `24 AWG` เทียบขนาดรูวัดสายไฟบนไม้บรรทัดดูสิ!",
    "gogglesEn": "Notice why we ordered BOTH multimeters: <span class=\"hl-en\">#24 XL830L</span> has the Continuity Buzzer (`♪`) + Backlight (`☀`), while <span class=\"hl-en\">#23 DT-830B</span> has no continuity beep!",
    "gogglesTh": "นี่คือจุดเด่นของมิเตอร์ <span class=\"hl-th\">XL830L (#24)</span> กรอบเหลืองเลย: เมื่อบิดไปที่สัญลักษณ์รูปคลื่นเสียง `♪` แล้วเอาเข็มแดง-ดำแตะปลายสายไฟทั้งสองด้าน จะมีเสียงปี๊บดังบอกทันทีโดยไม่ต้องละสายตามองจอ!",
    "sim": {
      "labelEn": "Test Jumper Wire Resistance (0 Ω Good .. 500 Ω Broken):",
      "labelTh": "ลองจำลองค่าความต้านทานของสายไฟที่นำมาตรวจเช็ก (0 Ω = สายดี, สูง = สายหลวม/ขาด):",
      "min": 0,
      "max": 500,
      "init": 1,
      "unit": "Ω",
      "cut": 30,
      "op": "<=",
      "btnA": "✅ Healthy 24AWG Wire (1 Ω)",
      "valA": 1,
      "btnB": "❌ Broken Inside Wire (480 Ω)",
      "valB": 480,
      "alertTxt": "BEEP ♪! CONTINUITY PASS (<= 30 Ω)! Onboard LED Glowing!",
      "safeTxt": "OPEN CIRCUIT (> 30 Ω) • Silent • Replace Jumper Wire!"
    },
    "hookupModules": [
      {
        "name": "TEST WIRE LOOP",
        "pin": "GND ↔ GP14",
        "picoPin": "GP14",
        "color": "#22c55e"
      },
      {
        "name": "XL830L #24 (♪)",
        "pin": "PROBES ON ENDS",
        "picoPin": "GND",
        "color": "#f59e0b"
      }
    ],
    "wires": [
      {
        "cls": "wire-green",
        "txt": "● PICO CABLE TESTER (#01): Plug end A of any jumper into <span class=\"pin-hl\">GND</span> and end B into <span class=\"pin-hl\">GP14</span> → Onboard LED lights instantly if good!"
      },
      {
        "cls": "wire-amber",
        "txt": "● XL830L CONTINUITY (#24): Turn dial to <span class=\"hl-en\">♪ / Diode icon</span> → touch Red &amp; Black probes to resistor legs (#02) vs bare wire!"
      },
      {
        "cls": "wire-line",
        "txt": "● PCB RULER (#22): Measure jumper length (`10 cm` vs `20 cm`) and check `2.54 mm` breadboard hole spacing!"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Onboard LED Pin",
        "qEn": "On MicroPython Pico boards, `Pin(\"LED\", Pin.OUT)` (or `Pin(25, Pin.OUT)`) controls the built-in green LED! Pick `25`:",
        "qTh": "หลอดไฟ LED บนตัวบอร์ด RP2040-S เชื่อมอยู่กับขา GPIO หมายเลขใดของชิป?",
        "opts": [
          {
            "v": "25",
            "lbl": "25",
            "ok": true,
            "en": "Classic RP2040 fact! GPIO 25 drives the onboard status LED directly.",
            "th": "ความรู้พื้นฐานชิป RP2040 เลยค่ะ! ขา GPIO 25 ควบคุมไฟ LED บนตัวบอร์ด"
          },
          {
            "v": "99",
            "lbl": "99",
            "ok": false,
            "en": "RP2040 GPIOs only go from 0 to 29!",
            "th": "ชิป RP2040 มีขาหมายเลข 0 ถึง 29 เท่านั้นค่ะ"
          },
          {
            "v": "-1",
            "lbl": "-1",
            "ok": false,
            "en": "GPIO numbers are non-negative!",
            "th": "หมายเลขขาไม่ติดลบค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Unbroken Wire",
        "qEn": "When an unbroken jumper wire bridges `GND` to `GP14` (`PULL_UP`), `probe.value()` reads:",
        "qTh": "เมื่อสายจัมเปอร์ไม่ขาดในเชื่อมต่อระหว่าง `GND` กับขา `GP14` (`PULL_UP`) ค่าที่อ่านได้จะเป็นเลขใด?",
        "opts": [
          {
            "v": "0",
            "lbl": "== 0",
            "ok": true,
            "en": "Continuity confirmed! Current flows cleanly to GND = 0!",
            "th": "สายไฟสมบูรณ์ค่ะ! ไฟไหลลงกราวด์ครบวงจรจึงอ่านค่าได้ 0"
          },
          {
            "v": "1",
            "lbl": "== 1",
            "ok": false,
            "en": "1 means open circuit (broken wire or unplugged)!",
            "th": "เลข 1 แปลว่าวงจรเปิดหรือสายขาดในค่ะ"
          },
          {
            "v": "24",
            "lbl": "== 24",
            "ok": false,
            "en": "24 is AWG wire gauge, not pin logic!",
            "th": "24 คือขนาดสาย AWG ส่วนค่าดิจิทัลมีแค่ 0 กับ 1 ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Light Built-In LED",
        "qEn": "Turn the onboard LED ON (`led.value(...)`) whenever continuity passes!",
        "qTh": "สั่งเปิดไฟ LED บนตัวบอร์ดให้สว่างยืนยันว่าสายไฟดีด้วยค่าใด?",
        "opts": [
          {
            "v": "1",
            "lbl": "1",
            "ok": true,
            "en": "Yes! led.value(1) lights the green onboard LED as an instant PASS indicator!",
            "th": "ถูกต้องค่ะ! led.value(1) สั่งเปิดไฟเขียวบนบอร์ดทันทีที่สายไฟผ่านเกณฑ์"
          },
          {
            "v": "0",
            "lbl": "0",
            "ok": false,
            "en": "0 keeps the LED dark!",
            "th": "ใส่ 0 ไฟจะดับตอนสายดีค่ะ"
          },
          {
            "v": "500",
            "lbl": "500",
            "ok": false,
            "en": "Digital Pin.value() takes 0 or 1!",
            "th": "คำสั่ง value() ใช้เลข 1 เพื่อเปิดไฟค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin",
        "en": "Zero extra modules required—pure Pico self-tester!",
        "th": "ใช้เพียงบอร์ดตัวเดียวก็เป็นเครื่องเช็กสายไฟได้ทันที!"
      },
      {
        "c": "import time",
        "en": "Imports loop delay.",
        "th": "นำเข้าชุดคำสั่งเวลา"
      },
      {
        "c": "probe = Pin(14, Pin.IN, Pin.PULL_UP)",
        "en": "Test socket on GP14 held HIGH at 3.3V until grounded.",
        "th": "ตั้งช่องเสียบสายทดสอบที่ขา GP14 พร้อมเปิดไฟ PULL_UP"
      },
      {
        "c": "led = Pin({{1}}, Pin.OUT)",
        "en": "Onboard green status LED on GPIO 25!",
        "th": "เชื่อมต่อไฟสถานะสีเขียวบนตัวบอร์ดที่ขา GPIO 25!",
        "cp": "cp1"
      },
      {
        "c": "ok_cnt = 0; last = 1",
        "en": "Counts how many cables passed inspection today!",
        "th": "ตัวแปรนับจำนวนสายไฟที่ตรวจผ่านเกณฑ์"
      },
      {
        "c": "while True:",
        "en": "Instant continuity inspection loop!",
        "th": "ลูปตรวจสอบความต่อเนื่องของสายไฟ!"
      },
      {
        "c": "    v = probe.value()",
        "en": "Reads 0 if wire conducts, 1 if open/broken.",
        "th": "อ่านค่า 0 เมื่อสายไฟนำไฟฟ้าดี และ 1 เมื่อสายขาดหรือยังไม่เสียบ"
      },
      {
        "c": "    if v == {{2}}:",
        "en": "Unbroken wire detected between GND and GP14!",
        "th": "ตรวจพบสายไฟนำไฟฟ้าสมบูรณ์จาก GND เข้า GP14!",
        "cp": "cp2"
      },
      {
        "c": "        led.value({{3}})",
        "en": "Lights onboard LED bright green = PASS!",
        "th": "เปิดไฟเขียวบนบอร์ดสว่างทันที = สายดีเยี่ยม!",
        "cp": "cp3"
      },
      {
        "c": "        if last == 1: ok_cnt += 1; print(\"PASS CABLE #\" + str(ok_cnt))",
        "en": "Prints verified cable number in Thonny Shell!",
        "th": "พิมพ์บันทึกหมายเลขสายที่ผ่านการตรวจลงในหน้าต่าง Thonny Shell!"
      },
      {
        "c": "    else: led.value(0)",
        "en": "Turns LED off when unplugged or wire is broken.",
        "th": "ดับไฟลงเมื่อดึงสายออกหรือสายขาดใน"
      },
      {
        "c": "    last = v; time.sleep_ms(30)",
        "en": "Fast 30 ms bench response!",
        "th": "ตอบสนองไวใน 30 มิลลิวินาที!"
      }
    ],
    "states": {
      "aTop": "OPEN / BROKEN WIRE",
      "aScreen": "GP14 = 1 • LED OFF",
      "aEn": "No Current Path",
      "aTh": "วงจรเปิด • มิเตอร์เงียบ",
      "bTop": "GOOD 24AWG WIRE!",
      "bScreen": "GP14 = 0 • LED ON + BEEP♪",
      "bEn": "PASS Logged in Shell!",
      "bTh": "ไฟบอร์ดติด • มิเตอร์ #24 ดังปี๊บ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. NEVER use XL830L Continuity (`♪`) mode on a <span class=\"hl-en\">powered circuit</span>! Always test loose wires or unpowered resistors.",
        "th": "กฎความปลอดภัย: ใช้โหมดเช็กสายขาด (`♪`) ของมิเตอร์ #24 วัดเฉพาะสายไฟหรืออุปกรณ์ที่ <span class=\"hl-th\">ไม่ได้จ่ายไฟเลี้ยงอยู่</span> เท่านั้นนะคะ"
      },
      {
        "color": "rose",
        "en": "2. Try testing the gold trace lines on <span class=\"hl-en\">Ruler #22</span> with XL830L `♪` mode—exposed gold pads beep!",
        "th": "ลองเอาเข็มวัดโหมดเสียงปี๊บของ #24 แตะจุดทองคำปลายเดียวกันบนไม้บรรทัด #22 ดูสิ เสียงดังปี๊บทันทีเพราะทองคำนำไฟฟ้าเยี่ยมมาก!"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Steady-Hand Wire Buzz Game — Bend a bare `24 AWG` wire maze from GP14 and loop a hook attached to GND without touching!",
        "th": "ดัดลวดทำเกมขดลวดไฟฟ้าฝึกมือนิ่ง! ถ้าห่วงไปแตะโดนลวด ไฟและเสียงจะดังทันที!"
      },
      {
        "color": "green",
        "en": "2. Pencil Graphite Conductor Test — Draw a thick dark `2B` pencil line on paper and probe it with XL830L `200kΩ`!",
        "th": "ระบายดินสอดำเข้ม ๆ บนกระดาษแล้วใช้มิเตอร์วัดดูว่าแกรไฟต์ในไส้ดินสอนำไฟฟ้าได้จริง!"
      },
      {
        "color": "amber",
        "en": "3. Audible Pass Tone (<span class=\"hl-en\">Box #05</span>) — Add KY-006 buzzer to Pico GP15 so Pico beeps just like XL830L!",
        "th": "พ่วงบัซเซอร์ <span class=\"hl-th\">Box #05</span> ให้บอร์ดส่งเสียงปี๊บเหมือนมัลติมิเตอร์เวลาสายไฟดี!"
      }
    ]
  },
  {
    "id": "B-20",
    "level": "Beginner",
    "coverPill": "Sports Lap Stopwatch",
    "titleEn": "4-Button Precision Sports Stopwatch!",
    "titleTh": "นาฬิกาจับเวลากีฬาความละเอียดสูงพร้อมบันทึกเวลาต่อรอบ!",
    "theme": "stopwatch-lap",
    "oledPreview": "00:14.82  LAP:09.4s",
    "callout": "0.01 SEC!",
    "introEn": "Turn your <span class=\"hl-en\">1×4 Keypad (#19)</span> and <span class=\"hl-en\">OLED (#11)</span> into a `0.01-second` sports stopwatch with <span class=\"hl-en\">Start, Pause, Split-Lap, and Reset</span> keys!",
    "introTh": "สร้างนาฬิกาจับเวลากีฬาความละเอียด `0.01 วินาที` ด้วย <span class=\"hl-th\">แป้นกด 4 ปุ่ม (#19)</span> และหน้าจอ <span class=\"hl-th\">OLED (#11)</span> แยกปุ่ม <span class=\"hl-th\">เริ่มเดินเวลา หยุดพัก บันทึกรอบ (Lap) และรีเซ็ต</span> ครบเหมือนนาฬิกาโค้ชมืออาชีพ!",
    "buddyEn": "\"Why don't pros count seconds using `sleep(1)`? Because drawing the OLED screen takes a few milliseconds too! Using hardware `ticks_ms()` keeps exact crystal-clock accuracy!\"",
    "buddyTh": "\"ทำไมนาฬิกาดิจิทัลจริงไม่ใช้คำสั่ง `sleep(1)` มานับบวกเวลา? เพราะจังหวะวาดหน้าจอก็เสียเวลาไปหลายมิลลิวินาทีแล้ว! การอ่านนาฬิกาคริสตัล `ticks_ms()` ในชิปทำให้เวลาแม่นยำระดับร้อยละของวินาที!\"",
    "powers": [
      {
        "color": "blue",
        "en": "1. <span class=\"hl-en\">Crystal Hardware Clock</span> — `ticks_diff()` measures true elapsed milliseconds.",
        "th": "<span class=\"hl-th\">สัญญาณนาฬิกาคริสตัลในชิป</span> คำนวณเวลาจริงไม่คลาดเคลื่อนสะสม"
      },
      {
        "color": "amber",
        "en": "2. <span class=\"hl-en\">Pause &amp; Resume Accumulator</span> — `saved_ms` remembers elapsed time across pauses.",
        "th": "<span class=\"hl-th\">ตัวแปรสะสมเวลาเมื่อกดหยุดพัก</span> กดหยุดแล้วกดเดินเวลาต่อได้ทันทีโดยค่าไม่หาย"
      },
      {
        "color": "rose",
        "en": "3. <span class=\"hl-en\">Split-Lap Snapshot</span> — Freezes your latest lap time on Row 2 while Row 1 keeps running!",
        "th": "<span class=\"hl-th\">การจับเวลาแยกต่อรอบ (Split Lap)</span> บันทึกเวลารอบล่าสุดไว้บรรทัดล่างโดยนาฬิกาหลักยังเดินต่อ!"
      }
    ],
    "parts": [
      "b01",
      "b19",
      "b11",
      "b05"
    ],
    "concept": {
      "inLabel": "K1..K4 Keypad #19",
      "inSub": "Start/Stop/Lap/Clr",
      "mcuLabel": "ticks_diff()",
      "mcuSub": "จับเวลา 0.01 วินาที",
      "outLabel": "OLED + Beep",
      "outSub": "โชว์เวลาสด + รอบ!",
      "formula": "sec = total_ms // 1000  •  centisec = (total_ms % 1000) // 10"
    },
    "conceptEn": "`K1` = Start, `K2` = Pause, `K3` = Record Split Lap, `K4` = Reset to `0.00s`—time paper-airplane flights, Rubik's cube solves, or sprint laps!",
    "conceptTh": "ปุ่ม `K1` = เริ่มจับเวลา, `K2` = หยุดพัก, `K3` = บันทึกเวลารอบ (Lap), `K4` = รีเซ็ตเป็นศูนย์ เอาไว้จับเวลาพับเครื่องบินกระดาษหรือบิดรูบิกแข่งกันสนุกมาก!",
    "gogglesEn": "Format centiseconds with `\"{:02d}\".format(cs)` so `5` prints cleanly as `.05` instead of `.5`!",
    "gogglesTh": "ใช้คำสั่งจัดรูปแบบตัวเลข `\"{:02d}\"` เพื่อให้หลักหน่วยมีเลขศูนย์นำหน้า เช่น `.05` วินาที ตัวเลขบนจอจะนิ่งเรียงตรงหลักสวยงาม!",
    "sim": {
      "labelEn": "Simulate Rubik's Cube Solve Time (1 – 60 sec):",
      "labelTh": "ลองจำลองเวลาสถิติการเล่นเกมหรือบิดรูบิก (1 – 60 วินาที):",
      "min": 1,
      "max": 60,
      "init": 14,
      "unit": "sec",
      "cut": 20,
      "op": "<=",
      "btnA": "⚡ New Record! (12s)",
      "valA": 12,
      "btnB": "⏱️ Steady Solve (38s)",
      "valB": 38,
      "alertTxt": "SPEED RECORD (<= 20 sec)! Press K3 to Lock Split Lap!",
      "safeTxt": "Stopwatch Running Smoothly • 0.01s Crystal Precision"
    },
    "hookupModules": [
      {
        "name": "1x4 KEYS #19",
        "pin": "K1..4→GP10..13",
        "picoPin": "GP10..13",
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
        "txt": "● 1×4 KEYPAD (#19): GND → GND | K1(Start)→<span class=\"pin-hl\">GP10</span> | K2(Stop)→<span class=\"pin-hl\">GP11</span> | K3(Lap)→<span class=\"pin-hl\">GP12</span> | K4(Reset)→<span class=\"pin-hl\">GP13</span>"
      },
      {
        "cls": "wire-green",
        "txt": "● OLED (#11): VCC → <span class=\"pin-hl\">3V3</span> | GND → GND | SDA → <span class=\"pin-hl\">GP0</span> | SCL → <span class=\"pin-hl\">GP1</span>"
      },
      {
        "cls": "wire-amber",
        "txt": "● BUZZER (#05): S → <span class=\"pin-hl\">GP15</span> | – → Blue GND Rail"
      }
    ],
    "checkpoints": [
      {
        "id": "cp1",
        "tag": "Slot [1] • Milliseconds to Sec",
        "qEn": "1 second equals `1000` milliseconds. Divide `now // ...` to get whole seconds:",
        "qTh": "เวลา 1 วินาทีมี `1,000` มิลลิวินาที ต้องหารตัดเศษ `now // ...` ด้วยเลขใดเพื่อให้ได้จำนวนวินาทีเต็ม?",
        "opts": [
          {
            "v": "1000",
            "lbl": "1000",
            "ok": true,
            "en": "Exact! 14820 // 1000 = 14 whole seconds!",
            "th": "ถูกต้องค่ะ! 14,820 ms หารตัดเศษ 1,000 ได้ 14 วินาทีเต็ม"
          },
          {
            "v": "60",
            "lbl": "60",
            "ok": false,
            "en": "60 converts seconds to minutes, not ms to seconds!",
            "th": "60 ใช้แปลงวินาทีเป็นนาทีค่ะ"
          },
          {
            "v": "10",
            "lbl": "10",
            "ok": false,
            "en": "// 10 gives centiseconds, not whole seconds!",
            "th": "หาร 10 จะได้หน่วยร้อยละของวินาทีค่ะ"
          }
        ]
      },
      {
        "id": "cp2",
        "tag": "Slot [2] • Centiseconds (0.01s)",
        "qEn": "Convert remainder milliseconds `(now % 1000)` into `00..99` centiseconds by dividing `// ...`:",
        "qTh": "แปลงเศษมิลลิวินาที `(0..999 ms)` ให้เป็นหน่วย `00..99` (ทศนิยม 2 ตำแหน่ง) ด้วยการหารตัดเศษด้วยเลขใด?",
        "opts": [
          {
            "v": "10",
            "lbl": "// 10",
            "ok": true,
            "en": "Spot on! 820 ms // 10 = 82 (.82 seconds)!",
            "th": "แม่นเป๊ะค่ะ! 820 ms // 10 = .82 วินาที"
          },
          {
            "v": "1000",
            "lbl": "// 1000",
            "ok": false,
            "en": "(now % 1000) // 1000 is always 0!",
            "th": "เศษที่น้อยกว่า 1000 นำมาหาร 1000 จะได้ 0 ตลอดค่ะ"
          },
          {
            "v": "0",
            "lbl": "// 0",
            "ok": false,
            "en": "ZeroDivisionError!",
            "th": "หารด้วย 0 ไม่ได้ค่ะ"
          }
        ]
      },
      {
        "id": "cp3",
        "tag": "Slot [3] • Clear Stopwatch",
        "qEn": "When `K4` (Reset) is pressed, reset `saved` and `lap` back to what number?",
        "qTh": "เมื่อกดปุ่มรีเซ็ต `K4` ต้องล้างค่าเวลาสะสม `saved` และ `lap` กลับเป็นเลขใด?",
        "opts": [
          {
            "v": "0",
            "lbl": "0",
            "ok": true,
            "en": "Clean slate! Ready at 00.00s for the next race!",
            "th": "ถูกต้องค่ะ! รีเซ็ตกลับไปเริ่มต้นที่ 00.00 วินาทีพร้อมจับเวลารอบใหม่"
          },
          {
            "v": "9999",
            "lbl": "9999",
            "ok": false,
            "en": "9999 starts at 9.99 seconds instead of zero!",
            "th": "9999 จะเริ่มที่ 9.99 วินาทีแทนที่จะเป็นศูนย์ค่ะ"
          },
          {
            "v": "-100",
            "lbl": "-100",
            "ok": false,
            "en": "Elapsed time starts at 0!",
            "th": "นาฬิกาจับเวลาต้องเริ่มจาก 0 ค่ะ"
          }
        ]
      }
    ],
    "lines": [
      {
        "c": "from machine import Pin, PWM, I2C",
        "en": "Imports Pin, PWM whistle beep, and I2C OLED.",
        "th": "ดึงคำสั่งขา Pin, เสียงนกหวีดติ๊ด PWM และจอ I2C"
      },
      {
        "c": "import ssd1306, time",
        "en": "Imports OLED driver and crystal ticks_ms timer.",
        "th": "นำเข้าไดรเวอร์จอและนาฬิกาคริสตัล ticks_ms"
      },
      {
        "c": "keys = [Pin(p, Pin.IN, Pin.PULL_UP) for p in (10,11,12,13)]",
        "en": "K1=Start, K2=Stop, K3=Lap, K4=Reset on GP10..GP13.",
        "th": "ตั้งปุ่ม K1=เริ่ม, K2=หยุด, K3=บันทึกรอบ, K4=รีเซ็ต"
      },
      {
        "c": "buz = PWM(Pin(15))",
        "en": "Sports beep feedback on GP15.",
        "th": "ลำโพงเสียงสัญญาณกดปุ่มที่ GP15"
      },
      {
        "c": "oled = ssd1306.SSD1306_I2C(128, 32, I2C(0, sda=Pin(0), scl=Pin(1)))",
        "en": "128×32 OLED stopwatch screen.",
        "th": "หน้าจอแสดงเวลาละเอียด 0.01 วินาที"
      },
      {
        "c": "def beep(f): buz.freq(f); buz.duty_u16(22000); time.sleep_ms(45); buz.duty_u16(0)",
        "en": "Crisp 45 ms sports watch button chirp!",
        "th": "ฟังก์ชันส่งเสียงติ๊ดสั้นกระชับทุกครั้งที่กดปุ่ม"
      },
      {
        "c": "run = False; t0 = 0; saved = 0; lap = 0",
        "en": "Initializes stopwatch state variables.",
        "th": "ตั้งค่าตัวแปรสถานะเริ่มต้นทั้งหมดที่ศูนย์"
      },
      {
        "c": "while True:",
        "en": "High-speed 0.01s display & button loop!",
        "th": "ลูปอัปเดตตัวเลขความเร็วสูงระดับ 0.01 วินาที!"
      },
      {
        "c": "    now = saved + (time.ticks_diff(time.ticks_ms(), t0) if run else 0)",
        "en": "Computes live total milliseconds!",
        "th": "คำนวณเวลารวมปัจจุบันเป็นมิลลิวินาที!"
      },
      {
        "c": "    if keys[0].value() == 0 and not run: t0 = time.ticks_ms(); run = True; beep(1200)",
        "en": "K1 starts or resumes the stopwatch!",
        "th": "กด K1 เพื่อเริ่มเดินนาฬิกาหรือเดินเวลาต่อ!"
      },
      {
        "c": "    if keys[1].value() == 0 and run: saved = now; run = False; beep(700)",
        "en": "K2 pauses cleanly without losing elapsed milliseconds!",
        "th": "กด K2 เพื่อหยุดเวลาชั่วคราวโดยเก็บค่าสะสมไว้ครบถ้วน!"
      },
      {
        "c": "    if keys[2].value() == 0: lap = now; beep(1500); time.sleep_ms(140)",
        "en": "K3 snapshots current Split-Lap onto Row 2!",
        "th": "กด K3 บันทึกเวลาต่อรอบไว้บรรทัดล่างโดยนาฬิกาไม่หยุด!"
      },
      {
        "c": "    if keys[3].value() == 0: run = False; saved = {{3}}; lap = 0; now = 0; beep(500)",
        "en": "K4 resets everything cleanly back to 00.00s!",
        "th": "กด K4 รีเซ็ตเวลาทั้งหมดกลับเป็น 00.00 วินาที!",
        "cp": "cp3"
      },
      {
        "c": "    s = now // {{1}}; cs = (now % 1000) // {{2}}",
        "en": "Splits milliseconds into whole seconds and .00 centiseconds!",
        "th": "แยกค่ามิลลิวินาทีเป็นวินาทีเต็มและทศนิยม 2 ตำแหน่ง!",
        "cp": "cp1"
      },
      {
        "c": "    oled.fill(0); oled.text(\"TIME: {:02d}.{:02d} s\".format(s, cs), 6, 2)",
        "en": "Draws live running clock on top line.",
        "th": "แสดงเวลาหลักที่กำลังวิ่งอยู่ด้านบน"
      },
      {
        "c": "    oled.text(\"LAP : {:02d}.{:02d} s\".format(lap//1000, (lap%1000)//10), 6, 18)",
        "en": "Draws recorded split-lap on bottom line!",
        "th": "แสดงเวลา Split Lap ล่าสุดที่บรรทัดล่าง!"
      },
      {
        "c": "    oled.show(); time.sleep_ms(20)",
        "en": "Refreshes 50 times/sec!",
        "th": "รีเฟรชหน้าจอลื่นไหล 50 ครั้งต่อวินาที!"
      }
    ],
    "states": {
      "aTop": "READY / RESET (K4)",
      "aScreen": "TIME: 00.00 s | LAP: 00.00",
      "aEn": "Press K1 to Start!",
      "aTh": "พร้อมปล่อยตัว • กด K1 เริ่ม",
      "bTop": "RUNNING + SPLIT (K3)",
      "bScreen": "TIME: 14.82 s | LAP: 09.45",
      "bEn": "0.01s Crystal Accuracy!",
      "bTh": "จับเวลาสด + บันทึกรอบแม่นยำ!"
    },
    "fixes": [
      {
        "color": "amber",
        "en": "1. Notice line 14 uses TWO checkpoints (`{{1}}` and `{{2}}`)—solve all 3 cards above to fill both!",
        "th": "บรรทัดที่ 14 ใช้ค่าคำนวณคู่กันทั้งช่อง `[1]` และ `[2]` กดตอบการ์ดด้านบนให้ครบทั้ง 3 ข้อได้เลยค่ะ"
      },
      {
        "color": "rose",
        "en": "2. Wire the keypad's common pin to `GND` so pressing `K1..K4` reads `0`.",
        "th": "ต่อขาร่วม (GND) ของแป้นกด 1×4 ลงรางกราวด์ให้แน่นนะคะ"
      }
    ],
    "remixes": [
      {
        "color": "blue",
        "en": "1. Minutes Column (`MM:SS.CC`) — Compute `m = s // 60` and `s = s % 60` for long marathon races!",
        "th": "เพิ่มหลักนาที (`m = s // 60`) สำหรับจับเวลาวิ่งระยะไกล!"
      },
      {
        "color": "green",
        "en": "2. Big Slap Finish Pad (<span class=\"hl-en\">Box #18 Arcade Dome</span>) — Slam the big glowing Arcade Button like real speedcubing timers!",
        "th": "พ่วงปุ่มอาเขต <span class=\"hl-th\">Box #18</span> ไว้ตบหยุดเวลาเหมือนแป้นจับเวลาแข่งรูบิกมืออาชีพ!"
      },
      {
        "color": "amber",
        "en": "3. Spinning Seconds Hand (<span class=\"hl-en\">Box #17 Ring</span>) — Advance 1 Halo pixel every 5 seconds like an analog stopwatch ring!",
        "th": "พ่วงวงแหวนไฟ <span class=\"hl-th\">Box #17</span> ให้ไฟวิ่งวนเป็นเข็มวินาทีรอบหน้าปัด!"
      }
    ]
  }
];

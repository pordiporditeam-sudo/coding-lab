/* ==========================================================================
   Maker Coding Lab — 3-Level Playful Giant-Illustrated Storybook App
   120 Complete Globally-Inspired STEM Projects:
     - Beginner     : 40 Projects (B-01 .. B-40)
     - Intermediate : 40 Projects (I-01 .. I-40, including Pop-Up Monster!)
     - Complex      : 40 Projects (C-01 .. C-40)
   Flow:
     Screen 1 (#home)          -> 3 Big Playful Level Buttons
     Screen 2 (#level/<Level>) -> 40-Project Cover Art Gallery (Hero Cover + Title)
     Screen 3 (#project/<ID>)  -> Full Airy White Giant-Illustrated Storybook Page
   ========================================================================== */

(function () {
  const ART = window.MAKER_ART || {};
  const ENGINE = window.MAKER_SVG_ENGINE || {};
  const PART_CATALOG = ENGINE.PART_CATALOG || {};

  const ALL_PROJECTS = [].concat(
    window.PROJECTS_BEGINNER || [],
    window.PROJECTS_INTERMEDIATE || [],
    window.PROJECTS_COMPLEX || []
  );

  const PROJECT_MAP = {};
  ALL_PROJECTS.forEach((p) => {
    PROJECT_MAP[p.id] = p;
  });

  const LEVEL_META = {
    Beginner: {
      key: "Beginner",
      cls: "lvl-beginner",
      kickerCls: "kicker-green",
      badge: "BEGINNER",
      heroProjId: "B-01",
      titleEn: "Beginner",
      titleTh: "เริ่มต้นสร้างพื้นฐานวงจรและโค้ด",
      descEn: "Master buttons, dials, light sensors, OLED faces, musical notes, and multimeter basics!",
      descTh: "สนุกกับการต่อเซนเซอร์ ปุ่มกด เสียงดนตรี ไฟสีรุ้ง และหน้าจอ OLED ทีละก้าวอย่างมั่นใจ!",
      ctaEn: "Explore 40 Beginner Projects →"
    },
    Intermediate: {
      key: "Intermediate",
      cls: "lvl-intermediate",
      kickerCls: "",
      badge: "INTERMEDIATE",
      heroProjId: "I-01",
      titleEn: "Intermediate",
      titleTh: "ผสมผสานหลายโมดูล เกม และกลไกป๊อปอัป",
      descEn: "Build Pop-Up Monster, 2-player reflex duels, joystick space games, PIN vaults & sonar tools!",
      descTh: "ประดิษฐ์เจ้ามอนสเตอร์ป๊อปอัป เกมดวลความไว ตลับเมตรโซนาร์ ตู้เซฟรหัสลับ และแล็บพลังงานคู่!",
      ctaEn: "Explore 40 Intermediate Projects →"
    },
    Complex: {
      key: "Complex",
      cls: "lvl-complex",
      kickerCls: "kicker-rose",
      badge: "COMPLEX",
      heroProjId: "C-04",
      titleEn: "Complex",
      titleTh: "ระบบหุ่นยนต์ เรดาร์ สโคป และสองสมองกล",
      descEn: "Engineer 2-wheel rovers, 2.4 GHz RF spectrum scanners, OLED oscilloscopes, MP3 jukeboxes & DJ sequencers!",
      descTh: "สร้างหุ่นยนต์รถสำรวจ สแกนคลื่น Wi-Fi 2.4 GHz ออสซิลโลสโคป ตู้เพลง MP3 และเครื่องสร้างบีตดีเจ!",
      ctaEn: "Explore 40 Complex Projects →"
    }
  };

  // Exact 8 desk cards for flagship I-01 Pop-Up Monster (100% preserved!)
  const CHOMPY_PARTS = [
    { id: "p1", badge: "BOX #01", cls: "", svg: ART.part_pico, en: '<span class="hl-en">RP2040-S Pico</span> &amp; Board', th: "บอร์ดสมองกล USB-C และโพรโทบอร์ด 400 จุด" },
    { id: "p2", badge: "BOX #13", cls: "", svg: ART.part_sonar, en: '<span class="hl-en">HC-SR04</span> Ultrasonic', th: "เซนเซอร์โซนาร์วัดระยะทางด้วยเสียง" },
    { id: "p3", badge: "BOX #11", cls: "", svg: ART.part_oled, en: '<span class="hl-en">0.91" OLED</span> Display', th: "จอโอแอลอีดีแสดงสีหน้ามอนสเตอร์" },
    { id: "p4", badge: "BOX #17", cls: "", svg: ART.part_ring, en: '<span class="hl-en">12-LED RGB</span> Ring', th: "วงแหวนไฟสีรุ้งแจ้งเตือน 12 ดวง" },
    { id: "p5", badge: "BOX #05", cls: "", svg: ART.part_buzzer, en: '<span class="hl-en">KY-006</span> Piezo Buzzer', th: "ลำโพงเปียโซส่งเสียงไซเรนเตือน" },
    { id: "p6", badge: "BOX #02 & #16", cls: "", svg: ART.part_power, en: '<span class="hl-en">1kΩ + 2kΩ</span> &amp; 4×AA Pack', th: "ตัวต้านทานแบ่งแรงดันและรางถ่าน 6V" },
    { id: "p7", badge: "MAKER GEAR", cls: "part-badge-own", svg: ART.part_servo, en: '<span class="hl-en">SG90 360°</span> &amp; <span class="hl-en">1N4002</span>', th: "เซอร์โวมอเตอร์ 360° และไดโอดลดแรงดัน" },
    { id: "p8", badge: "CRAFT GEAR", cls: "part-badge-craft", svg: ART.part_craft, en: '<span class="hl-en">Paperclip</span>, Card &amp; Tape', th: "คลิปหนีบกระดาษ กระดาษแข็ง และเทปใส" }
  ];

  const FILTER_CHIPS = [
    { key: "b13", lbl: "#13 Sonar" },
    { key: "b11", lbl: "#11 OLED" },
    { key: "b17", lbl: "#17 RGB Ring" },
    { key: "b12", lbl: "#12 RGB Strip" },
    { key: "b04", lbl: "#04 Knob" },
    { key: "b05", lbl: "#05 Buzzer" },
    { key: "b14", lbl: "#14 Joystick" },
    { key: "b18", lbl: "#18 Arcade Btn" },
    { key: "b19", lbl: "#19 Keypad" },
    { key: "b20", lbl: "#20 Slide Fader" },
    { key: "b08", lbl: "#08 Temp Probe" },
    { key: "b07", lbl: "#07 PIR Motion" },
    { key: "b10", lbl: "#10 IR Beam" },
    { key: "b15", lbl: "#15 2.4G Radio" },
    { key: "b21", lbl: "#21 MP3 Speaker" },
    { key: "b24", lbl: "#23/#24 Meters" },
    { key: "servo", lbl: "SG90 Servo" },
    { key: "nano", lbl: "Arduino Nano" }
  ];

  // Persistent per-project progress
  let savedStore = {};
  try {
    savedStore = JSON.parse(localStorage.getItem("makerLabProgressV2") || "{}") || {};
  } catch (_) {
    savedStore = {};
  }
  function saveProgress() {
    try {
      localStorage.setItem("makerLabProgressV2", JSON.stringify(savedStore));
    } catch (_) {}
  }
  function getProjState(pid) {
    const p = PROJECT_MAP[pid];
    if (!savedStore[pid]) {
      savedStore[pid] = {
        partsDone: {},
        wiresDone: {},
        ans: { cp1: null, cp2: null, cp3: null }
      };
    }
    if (!uiState.perProj[pid]) {
      uiState.perProj[pid] = {
        simVal: p && p.sim ? p.sim.init : 50,
        activeLine: 0,
        hints: {}
      };
    }
    return { persist: savedStore[pid], transient: uiState.perProj[pid] };
  }
  function isProjUnlocked(pid) {
    const st = savedStore[pid];
    return !!(st && st.ans && st.ans.cp1 && st.ans.cp2 && st.ans.cp3);
  }

  const uiState = {
    view: "home", // "home" | "level" | "project"
    currentLevel: "Beginner",
    currentProjId: "I-01",
    drawerOpen: false,
    q: "",
    filterLvl: "All",
    partChip: null,
    simBeep: false,
    perProj: {}
  };

  let audioCtx = null;
  function playBeep(hz) {
    if (!uiState.simBeep) return;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "square";
      o.frequency.value = hz || 980;
      g.gain.value = 0.05;
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + 0.11);
    } catch (_) {}
  }

  function escHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Single-pass HTML-safe Python syntax highlighter + {{1|2|3}} slot renderer
  const PY_TOKEN_RE = /("[^"]*"|'[^']*')|(\{\{([123])\}\})|\b(from|import|def|return|while|for|in|if|elif|else|and|or|not|try|except|pass|break|True|False)\b|\b(0x[0-9A-Fa-f]+|\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)(?=\s*\()/g;

  function highlightPythonLine(rawLine, ansObj) {
    let out = "";
    let last = 0;
    PY_TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = PY_TOKEN_RE.exec(rawLine)) !== null) {
      if (m.index > last) {
        out += escHtml(rawLine.slice(last, m.index));
      }
      if (m[1]) {
        out += `<span class="st">${escHtml(m[1])}</span>`;
      } else if (m[2]) {
        const slotIdx = m[3];
        const key = "cp" + slotIdx;
        const val = ansObj && ansObj[key];
        out += val
          ? `<span class="slot-ok">${escHtml(val)}</span>`
          : `<span class="slot-q">[${slotIdx}: ? ]</span>`;
      } else if (m[4]) {
        out += `<span class="kw">${m[4]}</span>`;
      } else if (m[5]) {
        out += `<span class="nm">${m[5]}</span>`;
      } else if (m[6]) {
        out += `<span class="fn">${m[6]}</span>`;
      }
      last = PY_TOKEN_RE.lastIndex;
    }
    if (last < rawLine.length) {
      out += escHtml(rawLine.slice(last));
    }
    return out;
  }

  function buildRawPython(proj, ansObj) {
    const defaults = {};
    (proj.checkpoints || []).forEach((cp) => {
      const okOpt = (cp.opts || []).find((o) => o.ok);
      defaults[cp.id] = (ansObj && ansObj[cp.id]) || (okOpt ? okOpt.v : "");
    });
    return (
      (proj.lines || [])
        .map((ln) =>
          ln.c
            .replace("{{1}}", defaults.cp1)
            .replace("{{2}}", defaults.cp2)
            .replace("{{3}}", defaults.cp3)
        )
        .join("\n") + "\n"
    );
  }

  function evalSimAlert(sim, val) {
    const v = Number(val);
    const c = Number(sim.cut);
    if (sim.op === "<") return v < c;
    if (sim.op === "<=") return v <= c;
    if (sim.op === ">") return v > c;
    if (sim.op === "==") return v === c;
    return v >= c;
  }

  function partBadgesForCard(proj) {
    return (proj.parts || []).slice(0, 5).map((pk) => {
      const cat = PART_CATALOG[pk];
      if (!cat) return pk.toUpperCase();
      if (cat.badge.startsWith("BOX ")) return cat.badge;
      if (pk === "servo" || pk === "servo2") return "SG90 Servo";
      if (pk === "nano") return "Arduino Nano";
      return "Craft";
    });
  }

  // ---------- URL Hash Router (#home, #level/Beginner, #project/I-01) ----------
  function navigateTo(hash, skipScroll) {
    if (window.location.hash !== hash) {
      window.location.hash = hash;
    } else {
      applyRouteFromHash(skipScroll);
    }
  }

  function applyRouteFromHash(skipScroll) {
    const h = decodeURIComponent(window.location.hash || "#home");
    if (h.startsWith("#level/")) {
      const lvl = h.slice(7);
      if (LEVEL_META[lvl]) {
        uiState.view = "level";
        uiState.currentLevel = lvl;
      } else {
        uiState.view = "home";
      }
    } else if (h.startsWith("#project/")) {
      const pid = h.slice(9);
      if (PROJECT_MAP[pid]) {
        uiState.view = "project";
        uiState.currentProjId = pid;
        uiState.currentLevel = PROJECT_MAP[pid].level;
      } else {
        uiState.view = "home";
      }
    } else {
      uiState.view = "home";
    }
    renderTopCenterNav();
    renderMainViewport();
    if (!skipScroll) {
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    }
  }

  window.addEventListener("hashchange", () => applyRouteFromHash(false));

  // ---------- Top Bar Center Navigation ----------
  const centerNav = document.getElementById("dynamicCenterNav");
  function renderTopCenterNav() {
    if (uiState.view === "project") {
      centerNav.innerHTML = `
        <a class="jump-pill" href="#sec-story" data-secjump="sec-story">Story</a>
        <a class="jump-pill" href="#sec-parts" data-secjump="sec-parts">Parts</a>
        <a class="jump-pill" href="#sec-craft" data-secjump="sec-craft">Science</a>
        <a class="jump-pill" href="#sec-hookup" data-secjump="sec-hookup">Hookup</a>
        <a class="jump-pill" href="#sec-code" data-secjump="sec-code">Code Lab</a>
      `;
      centerNav.querySelectorAll("[data-secjump]").forEach((a) => {
        a.addEventListener("click", (e) => {
          e.preventDefault();
          const el = document.getElementById(a.getAttribute("data-secjump"));
          if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
      });
    } else {
      centerNav.innerHTML = ["Beginner", "Intermediate", "Complex"]
        .map((lvl) => {
          const cnt = ALL_PROJECTS.filter((p) => p.level === lvl).length;
          const active = uiState.view === "level" && uiState.currentLevel === lvl;
          return `<button class="jump-pill ${active ? "active-lvl-pill" : ""}" data-navlvl="${lvl}" type="button">${lvl} (${cnt})</button>`;
        })
        .join("");
      centerNav.querySelectorAll("[data-navlvl]").forEach((b) => {
        b.addEventListener("click", () => navigateTo("#level/" + b.getAttribute("data-navlvl")));
      });
    }
  }

  // ---------- Render Main Viewport (Screen 1 / Screen 2 / Screen 3) ----------
  const viewport = document.getElementById("appViewport");

  function renderMainViewport() {
    if (uiState.view === "home") {
      renderHomeScreen();
    } else if (uiState.view === "level") {
      renderLevelGalleryScreen(uiState.currentLevel);
    } else {
      renderProjectStorybookScreen(PROJECT_MAP[uiState.currentProjId] || ALL_PROJECTS[0]);
    }
  }

  // ==================== SCREEN 1: 3-BUTTON LEVEL HOME ====================
  function renderHomeScreen() {
    const totalAll = ALL_PROJECTS.length;
    const perLvl = Math.round(totalAll / 3);
    document.title = `Maker Coding Lab — Choose Your Level (${totalAll} STEM Projects)`;
    const totalUnlocked = ALL_PROJECTS.filter((p) => isProjUnlocked(p.id)).length;

    viewport.innerHTML = `
      <div class="home-wrap">
        <section class="home-hero-card">
          <div class="home-hero-top">
            <div>
              <div class="kicker kicker-blue">MAKER INVENTION BOOK • ${totalAll} PROJECTS</div>
              <h1 class="book-h1">Choose Your Maker Level!</h1>
              <div class="cover-th th" style="margin-bottom:10px;">เลือกระดับโปรเจกต์สิ่งประดิษฐ์ที่อยากเริ่มลุยได้เลย!</div>
              <p class="en" style="margin-bottom:4px;">
                Explore <span class="hl-en">${totalAll} hands-on projects</span> across 3 levels—each with giant illustrations, wiring guides, and interactive <span class="hl-en">Bit-Bot Code X-Ray</span>!
              </p>
              <p class="th" style="margin-bottom:0;">
                รวมโปรเจกต์คัดสรรจากไอเดีย STEM ทั่วโลก <span class="hl-th">ครบ ${totalAll} โปรเจกต์</span> (ระดับละ ${perLvl} โปรเจกต์) ที่สร้างได้จริงจากชุดอุปกรณ์บนโต๊ะ!
                ${totalUnlocked > 0 ? `<span class="hl-th">ปลดล็อกโค้ดแล้ว ${totalUnlocked}/${totalAll} โปรเจกต์</span>` : ""}
              </p>
            </div>
            <div class="buddy-icon">${ART.bitbot_wave || ""}</div>
          </div>
        </section>

        <!-- 3 BIG PLAYFUL LEVEL BUTTONS -->
        <section class="level-buttons-grid" aria-label="Choose Project Level">
          ${["Beginner", "Intermediate", "Complex"]
            .map((lvlKey) => {
              const m = LEVEL_META[lvlKey];
              const sampleProj = PROJECT_MAP[m.heroProjId] || ALL_PROJECTS[0];
              const coverSvg = ENGINE.renderHeroCoverSVG(sampleProj);
              const lvlList = ALL_PROJECTS.filter((p) => p.level === lvlKey);
              const doneCnt = lvlList.filter((p) => isProjUnlocked(p.id)).length;

              return `
                <button class="level-big-btn ${m.cls}" data-picklevel="${lvlKey}" type="button">
                  <div class="level-btn-art">${coverSvg}</div>
                  <div class="level-btn-body">
                    <div class="level-count-row">
                      <span class="kicker ${m.kickerCls}" style="margin-bottom:0;">${m.badge}</span>
                      <span class="level-count-pill">${lvlList.length} Projects${doneCnt ? ` • ✓ ${doneCnt}` : ""}</span>
                    </div>
                    <div class="level-btn-title">${m.titleEn}</div>
                    <div class="level-btn-desc-en en">${m.descEn}</div>
                    <div class="level-btn-desc-th th">${m.descTh}</div>
                    <div class="level-cta-bar">${m.ctaEn}</div>
                  </div>
                </button>
              `;
            })
            .join("")}
        </section>
      </div>
    `;

    viewport.querySelectorAll("[data-picklevel]").forEach((btn) => {
      btn.addEventListener("click", () => {
        navigateTo("#level/" + btn.getAttribute("data-picklevel"));
      });
    });
  }

  // ==================== SCREEN 2: 12-PROJECT COVER GALLERY ====================
  function renderLevelGalleryScreen(lvlKey) {
    const m = LEVEL_META[lvlKey] || LEVEL_META.Beginner;
    const list = ALL_PROJECTS.filter((p) => p.level === m.key);
    document.title = `${m.titleEn} Projects (${list.length}) — Maker Coding Lab`;

    viewport.innerHTML = `
      <div class="gallery-wrap">
        <section class="gallery-header-card">
          <div class="back-row">
            <button class="back-pill-btn" id="backToHomeBtn" type="button">
              ← Back to 3 Levels
            </button>
            <div class="pill-row" style="margin-bottom:0;">
              ${["Beginner", "Intermediate", "Complex"]
                .map(
                  (lk) => {
                    const cnt = ALL_PROJECTS.filter((p) => p.level === lk).length;
                    return `
                <button class="lvl-filter-btn ${lk === m.key ? "active" : ""}" data-switchlvl="${lk}" type="button">
                  ${lk} (${cnt})
                </button>`;
                  }
                )
                .join("")}
            </div>
          </div>

          <div class="kicker ${m.kickerCls}">${m.badge} • ${list.length} PROJECTS</div>
          <h1 class="book-h1">${m.titleEn} Inventions</h1>
          <div class="cover-th th" style="margin-bottom:8px;">${m.titleTh} (ครบ ${list.length} โปรเจกต์)</div>
          <p class="en" style="margin-bottom:4px;">${m.descEn}</p>
          <p class="th" style="margin-bottom:0;">แตะที่ภาพปกโปรเจกต์ใบไหนก็ได้เพื่อเปิดหน้าคู่มือนิทานภาพประกอบและห้องทดลองโค้ดค่ะ</p>
        </section>

        <!-- 12 GIANT COVER CARDS (TOP HERO ART + PROJECT TITLE) -->
        <section class="cover-gallery-grid">
          ${list
            .map((proj, idx) => {
              const unlocked = isProjUnlocked(proj.id);
              const chips = partBadgesForCard(proj);
              return `
                <button class="project-cover-card" data-openproj="${proj.id}" type="button">
                  <div class="project-cover-art">${ENGINE.renderHeroCoverSVG(proj)}</div>
                  <div class="project-cover-body">
                    <div class="project-cover-meta">
                      <span class="proj-num-badge">${proj.id} • Project ${idx + 1} of ${list.length}</span>
                      ${unlocked ? `<span class="proj-done-badge">✓ Code Unlocked</span>` : ""}
                    </div>
                    <div class="project-cover-title-en">${proj.titleEn}</div>
                    <div class="project-cover-title-th th" style="margin-bottom:0;">${proj.titleTh}</div>
                    <div class="proj-box-chips">
                      ${chips.map((c) => `<span class="mini-box-chip">${c}</span>`).join("")}
                    </div>
                  </div>
                </button>
              `;
            })
            .join("")}
        </section>
      </div>
    `;

    document.getElementById("backToHomeBtn").addEventListener("click", () => navigateTo("#home"));
    viewport.querySelectorAll("[data-switchlvl]").forEach((b) => {
      b.addEventListener("click", () => navigateTo("#level/" + b.getAttribute("data-switchlvl")));
    });
    viewport.querySelectorAll("[data-openproj]").forEach((card) => {
      card.addEventListener("click", () => navigateTo("#project/" + card.getAttribute("data-openproj")));
    });
  }

  // ==================== SCREEN 3: FULL GIANT-ILLUSTRATED STORYBOOK ====================
  function renderProjectStorybookScreen(proj) {
    document.title = `${proj.titleEn} — Maker Coding Lab`;
    const m = LEVEL_META[proj.level] || LEVEL_META.Intermediate;
    const { persist, transient } = getProjState(proj.id);

    const lvlList = ALL_PROJECTS.filter((p) => p.level === proj.level);
    const idxInLvl = lvlList.findIndex((p) => p.id === proj.id);
    const prevProj = idxInLvl > 0 ? lvlList[idxInLvl - 1] : null;
    const nextProj = idxInLvl >= 0 && idxInLvl < lvlList.length - 1 ? lvlList[idxInLvl + 1] : null;

    // Desk Parts list
    const partCards = proj.isFlagshipChompy
      ? CHOMPY_PARTS
      : (proj.parts || []).map((pk, idx) => {
          const cat = PART_CATALOG[pk] || PART_CATALOG.b01;
          return {
            id: "p_" + idx + "_" + pk,
            badge: cat.badge,
            cls: cat.cls || "",
            svg: cat.svg,
            en: cat.en,
            th: cat.th
          };
        });

    const pCount = partCards.filter((pc) => !!persist.partsDone[pc.id]).length;
    const solvedCount = ["cp1", "cp2", "cp3"].filter((k) => !!persist.ans[k]).length;
    const unlocked = solvedCount === 3;

    const lines = proj.lines || [];
    const safeLineIdx = Math.min(Math.max(0, transient.activeLine || 0), Math.max(0, lines.length - 1));
    const curLine = lines[safeLineIdx] || { en: "", th: "" };

    const sim = proj.sim;
    const isAlert = evalSimAlert(sim, transient.simVal);

    // Chapter 3 & 4 (Bespoke 4-diagram Chompy craft vs Parametric Giant Science Concept + Simulator)
    const scienceAndCraftHTML = proj.isFlagshipChompy
      ? `
      <section class="chapter">
        <div class="kicker kicker-blue">SCIENCE CONCEPT 1</div>
        <h2 class="book-h2">How Chompy Sees: Bat Sonar!</h2>
        <div class="giant-art">${ART.sonar_diagram || ""}</div>
        <p class="en">${proj.conceptEn}</p>
        <p class="th">${proj.conceptTh}</p>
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
            <div class="en">${proj.gogglesEn}</div>
            <div class="th" style="margin-bottom:0;">${proj.gogglesTh}</div>
          </div>
        </div>
      </section>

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
        ${renderSimWidgetHTML(sim, transient.simVal, isAlert)}
      </section>
      `
      : `
      <section class="chapter" id="sec-craft">
        <div class="kicker kicker-blue">HOW IT WORKS • SCIENCE &amp; LOGIC</div>
        <h2 class="book-h2">Input → Pico Brain → Output!</h2>
        <div class="giant-art">${ENGINE.renderConceptSVG(proj)}</div>

        <p class="en">${proj.conceptEn}</p>
        <p class="th">${proj.conceptTh}</p>

        <div class="buddy-row buddy-row-amber">
          <div class="buddy-icon">${ART.bitbot_goggles || ""}</div>
          <div>
            <div class="en">${proj.gogglesEn}</div>
            <div class="th" style="margin-bottom:0;">${proj.gogglesTh}</div>
          </div>
        </div>

        ${renderSimWidgetHTML(sim, transient.simVal, isAlert)}
      </section>
      `;

    // Chapter 5 Hookup (Bespoke 2-diagram Chompy hookup vs Parametric Giant Breadboard Hookup)
    const hookupHTML = proj.isFlagshipChompy
      ? `
      <section class="chapter" id="sec-hookup">
        <h2 class="book-h2">Hookup (1/2): Power &amp; Sonar</h2>
        <div class="giant-art">${ART.hookup_1 || ""}</div>
        <div class="wire-list">
          ${proj.wires
            .slice(0, 3)
            .map(
              (w, i) => `
            <div class="wire-line ${w.cls} ${persist.wiresDone["w" + i] ? "wired" : ""}" data-wire="w${i}">
              <span>${w.txt}</span>
              <span>${persist.wiresDone["w" + i] ? "✅" : "⬜"}</span>
            </div>`
            )
            .join("")}
        </div>

        <h2 class="book-h2" style="margin-top:34px;">Hookup (2/2): Screen &amp; Servo</h2>
        <div class="giant-art">${ART.hookup_2 || ""}</div>
        <div class="wire-list">
          ${proj.wires
            .slice(3)
            .map(
              (w, idx) => {
                const i = idx + 3;
                return `
                <div class="wire-line ${w.cls} ${persist.wiresDone["w" + i] ? "wired" : ""}" data-wire="w${i}">
                  <span>${w.txt}</span>
                  <span>${persist.wiresDone["w" + i] ? "✅" : "⬜"}</span>
                </div>`;
              }
            )
            .join("")}
        </div>
      </section>
      `
      : `
      <section class="chapter" id="sec-hookup">
        <div class="kicker">BREADBOARD WIRING GUIDE</div>
        <h2 class="book-h2">Breadboard Hookup Map</h2>
        <p class="th" style="margin-bottom:8px;">แตะเช็กแต่ละแถวสายไฟเมื่อเสียบสายบนโพรโทบอร์ดครบตามขาได้เลยค่ะ</p>
        <div class="giant-art">${ENGINE.renderHookupSVG(proj)}</div>

        <div class="wire-list">
          ${(proj.wires || [])
            .map(
              (w, i) => `
            <div class="wire-line ${w.cls || ""} ${persist.wiresDone["w" + i] ? "wired" : ""}" data-wire="w${i}">
              <span>${w.txt}</span>
              <span>${persist.wiresDone["w" + i] ? "✅" : "⬜"}</span>
            </div>`
            )
            .join("")}
        </div>
      </section>
      `;

    const twoStateSvg = proj.isFlagshipChompy ? ART.comic_states || "" : ENGINE.renderTwoStateSVG(proj);

    viewport.innerHTML = `
      <div class="storybook-top-strip">
        <button class="back-pill-btn" id="backToLevelBtn" type="button">
          ← Back to ${m.titleEn} (${lvlList.length} Projects)
        </button>
        <span class="proj-num-badge" style="font-size:0.98rem;padding:6px 16px;">
          ${proj.id} • Project ${idxInLvl + 1} of ${lvlList.length} in ${m.titleEn}
        </span>
      </div>

      <article class="storybook">
        <!-- GIANT FULL-BLEED ISOMETRIC HERO COVER -->
        <div class="hero-art-bleed">${ENGINE.renderHeroCoverSVG(proj)}</div>

        <!-- CHAPTER 1: COVER INTRO & MISSION STORY WITH BIT-BOT -->
        <section class="chapter" id="sec-story">
          <div class="kicker ${m.kickerCls}">${m.badge}</div>
          <h1 class="book-h1">${proj.titleEn}</h1>
          <div class="cover-th th">${proj.titleTh}</div>

          <p class="en">${proj.introEn}</p>
          <p class="th">${proj.introTh}</p>

          <div class="buddy-row">
            <div class="buddy-icon">${ART.bitbot_wave || ""}</div>
            <div>
              <div class="en">${proj.buddyEn}</div>
              <div class="th" style="margin-bottom:0;">${proj.buddyTh}</div>
            </div>
          </div>

          <h3 class="book-h3">Science Powers You'll Gain</h3>
          ${(proj.powers || [])
            .map(
              (pw, idx) => `
            <div class="power-item ${pw.color === "amber" ? "power-item-amber" : pw.color === "rose" ? "power-item-rose" : pw.color === "green" ? "power-item-green" : ""}" ${idx === proj.powers.length - 1 ? 'style="margin-bottom:0;"' : ""}>
              <div class="en">${pw.en}</div>
              <div class="th" style="margin-bottom:0;">${pw.th}</div>
            </div>`
            )
            .join("")}
        </section>

        <!-- CHAPTER 2: GIANT ILLUSTRATED DESK PARTS -->
        <section class="chapter" id="sec-parts">
          <div class="parts-header-bar">
            <h2 class="book-h2" style="margin-bottom:0;">What You Need on Your Desk</h2>
            <span class="parts-counter-pill">✓ ${pCount} / ${partCards.length} Ready on Desk</span>
          </div>
          <p class="th">แตะที่การ์ดอุปกรณ์แต่ละชิ้นเมื่อหยิบเตรียมไว้บนโต๊ะครบแล้วได้เลยค่ะ</p>

          <div class="parts-grid">
            ${partCards
              .map((p) => {
                const ck = !!persist.partsDone[p.id];
                return `
                  <div class="part-card ${ck ? "checked" : ""}" data-partcard="${p.id}">
                    <div class="part-card-head">
                      <span class="part-badge ${p.cls}">${p.badge}</span>
                      <span class="part-tick">${ck ? "✓ Ready!" : "Tap ✓"}</span>
                    </div>
                    <div class="giant-art" style="margin:0;">${p.svg || ""}</div>
                    <div class="part-title-en">${p.en}</div>
                    <div class="part-title-th th" style="margin-bottom:0;">${p.th}</div>
                  </div>
                `;
              })
              .join("")}
          </div>
        </section>

        <!-- CHAPTER 3 & 4: SCIENCE CONCEPTS, CRAFT & LIVE SIMULATOR -->
        ${scienceAndCraftHTML}

        <!-- CHAPTER 5: GIANT BREADBOARD HOOKUP -->
        ${hookupHTML}

        <!-- CHAPTER 6: INTERACTIVE UNDERSTAND-TO-UNLOCK CODE LAB + BIT-BOT X-RAY -->
        <section class="chapter" id="sec-code">
          <div class="kicker kicker-blue">UNDERSTAND-TO-UNLOCK CODE LAB</div>
          <h2 class="book-h2">Maker Brain Code (main.py)</h2>
          <p class="en">Tap <span class="hl-en">any line of code</span> to ask Bit-Bot what it does, and solve the <span class="hl-en">3 golden slots</span> to unlock <span class="hl-en">Copy Code</span>!</p>
          <p class="th">แตะบรรทัดโค้ดเพื่อดูคำอธิบายรายบรรทัด และตอบคำถามความเข้าใจ <span class="hl-th">3 ช่องสีส้ม</span> ให้ครบเพื่อปลดล็อกปุ่ม Copy ไปรันใน Thonny ค่ะ!</p>

          <!-- 3 Understand-to-Unlock Checkpoints -->
          <div class="checkpoints-wrap" id="cpSection">
            ${(proj.checkpoints || [])
              .map((cp, i) => {
                const pickedOk = persist.ans[cp.id];
                const h = transient.hints[cp.id];
                return `
                  <div class="cp-card ${pickedOk ? "solved" : ""}">
                    <div class="cp-title">
                      <span>CHECKPOINT ${i + 1} • ${cp.tag}</span>
                      <span>${pickedOk ? "✓ Unlocked!" : "Solve me"}</span>
                    </div>
                    <div class="en" style="font-size:1.05rem;">${cp.qEn}</div>
                    <div class="th" style="font-size:0.98rem;margin-bottom:4px;">${cp.qTh}</div>
                    <div class="cp-btns">
                      ${(cp.opts || [])
                        .map((o, oIdx) => {
                          let cls = "";
                          if (pickedOk === o.v) cls = "ok";
                          else if (h && h.v === o.v && !o.ok) cls = "bad";
                          return `<button class="cp-choice ${cls}" data-cpid="${cp.id}" data-optidx="${oIdx}" type="button">${escHtml(o.lbl)}</button>`;
                        })
                        .join("")}
                    </div>
                    ${
                      h
                        ? `<div class="cp-hint">
                            <div class="en" style="font-size:0.96rem;color:${h.ok ? "#065f46" : "#be123c"};">${h.en}</div>
                            <div class="th" style="font-size:0.92rem;margin-bottom:0;">${h.th}</div>
                          </div>`
                        : ""
                    }
                  </div>
                `;
              })
              .join("")}
          </div>

          <!-- Bit-Bot Live X-Ray Speech Bubble -->
          <div class="buddy-row" id="xrayBubble" style="margin-bottom:14px;">
            <div class="buddy-icon">${ART.bitbot_wave || ""}</div>
            <div>
              <div style="font-size:0.95rem;font-weight:900;color:#0284c7;margin-bottom:4px;">
                🔍 BIT-BOT CODE X-RAY • LINE ${safeLineIdx + 1} of ${lines.length} (Tap any line below!)
              </div>
              <div class="en">${curLine.en}</div>
              <div class="th" style="margin-bottom:0;">${curLine.th}</div>
            </div>
          </div>

          <!-- Big Dark-Navy Tappable Code Box -->
          <div class="pdf-code-box">
            ${lines
              .map(
                (r, idx) => `
              <div class="code-row ${idx === safeLineIdx ? "active-line" : ""}" data-ln="${idx}">
                <span class="ln-no">${idx + 1}</span>
                <span>${highlightPythonLine(r.c, persist.ans)}</span>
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
                  : `🔒 Answer ${3 - solvedCount} More Checkpoint(s) Above to Unlock Copy`
              }
            </button>
            <button class="big-dl-btn" id="dlPyBtn" type="button" ${unlocked ? "" : "disabled"}>
              ⬇ Download main.py
            </button>
          </div>

          <!-- GIANT TWO-STATE COMIC -->
          <div class="giant-art">${twoStateSvg}</div>

          <!-- QUICK FIXES & TROUBLESHOOTING -->
          <h3 class="book-h3">Engineer Notes &amp; Quick Fixes</h3>
          ${(proj.fixes || [])
            .map(
              (fx, idx) => `
            <div class="power-item ${fx.color === "amber" ? "power-item-amber" : fx.color === "rose" ? "power-item-rose" : "power-item-green"}" ${idx === proj.fixes.length - 1 ? 'style="margin-bottom:0;"' : ""}>
              <div class="en">${fx.en}</div>
              <div class="th" style="margin-bottom:0;">${fx.th}</div>
            </div>`
            )
            .join("")}
        </section>

        <!-- CHAPTER 7: PLAYFUL REMIX MISSIONS + PREV/NEXT PROJECT NAV -->
        <section class="chapter">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:14px;">
            <div>
              <div class="kicker kicker-rose" style="margin-bottom:8px;">LEVEL-UP</div>
              <h2 class="book-h2" style="margin-bottom:0;">Playful Remix Missions!</h2>
            </div>
            <div>${ART.bitbot_cape || ""}</div>
          </div>

          ${(proj.remixes || [])
            .map(
              (rx, idx) => `
            <div class="power-item ${rx.color === "green" ? "power-item-green" : rx.color === "amber" ? "power-item-amber" : ""}" ${idx === proj.remixes.length - 1 ? 'style="margin-bottom:0;"' : ""}>
              <div class="en">${rx.en}</div>
              <div class="th" style="margin-bottom:0;">${rx.th}</div>
            </div>`
            )
            .join("")}

          <div class="bottom-proj-nav">
            ${
              prevProj
                ? `<button class="back-pill-btn" data-navproj="${prevProj.id}" type="button">← ${prevProj.id}: ${prevProj.coverPill}</button>`
                : `<span></span>`
            }
            <button class="back-pill-btn" id="bottomGalleryBtn" type="button">
              📚 All ${lvlList.length} ${m.titleEn} Projects
            </button>
            ${
              nextProj
                ? `<button class="back-pill-btn" data-navproj="${nextProj.id}" type="button">${nextProj.id}: ${nextProj.coverPill} →</button>`
                : `<span></span>`
            }
          </div>
        </section>
      </article>
    `;

    bindStorybookEvents(proj, persist, transient, unlocked);
  }

  function renderSimWidgetHTML(sim, val, isAlert) {
    return `
      <div class="play-sim-box">
        <div class="en" id="simLiveStatus">
          🎮 ${sim.labelEn} <span class="hl-en">${val} ${sim.unit}</span> →
          ${
            isAlert
              ? `<span style="color:#e11d48;">${escHtml(sim.alertTxt)}</span>`
              : `<span style="color:#059669;">${escHtml(sim.safeTxt)}</span>`
          }
        </div>
        <div class="th" style="margin-bottom:4px;">${sim.labelTh}</div>
        <div class="sim-slider-row">
          <input id="simRangeInput" class="sim-range" type="range" min="${sim.min}" max="${sim.max}" value="${val}" />
          <button class="sim-pill-btn ${isAlert ? "active-alert" : ""}" id="simBtnA" type="button">${sim.btnA}</button>
          <button class="sim-pill-btn" id="simBtnB" type="button" style="border-color:#059669;color:#047857;">${sim.btnB}</button>
          <button class="sim-pill-btn" id="simSoundBtn" type="button" style="border-color:#0284c7;color:#0369a1;">
            ${uiState.simBeep ? "🔊 Beep: ON" : "🔇 Beep: OFF"}
          </button>
        </div>
      </div>
    `;
  }

  function bindStorybookEvents(proj, persist, transient, unlocked) {
    document.getElementById("backToLevelBtn").addEventListener("click", () => {
      navigateTo("#level/" + proj.level);
    });
    document.getElementById("bottomGalleryBtn").addEventListener("click", () => {
      navigateTo("#level/" + proj.level);
    });
    viewport.querySelectorAll("[data-navproj]").forEach((b) => {
      b.addEventListener("click", () => navigateTo("#project/" + b.getAttribute("data-navproj")));
    });

    // Desk parts tap-to-check
    viewport.querySelectorAll("[data-partcard]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-partcard");
        persist.partsDone[id] = !persist.partsDone[id];
        saveProgress();
        renderProjectStorybookScreen(proj);
      });
    });

    // Wiring tap-to-check
    viewport.querySelectorAll("[data-wire]").forEach((el) => {
      el.addEventListener("click", () => {
        const id = el.getAttribute("data-wire");
        persist.wiresDone[id] = !persist.wiresDone[id];
        saveProgress();
        renderProjectStorybookScreen(proj);
      });
    });

    // Live Interactive Simulator
    const sim = proj.sim;
    const rng = document.getElementById("simRangeInput");
    const statusEl = document.getElementById("simLiveStatus");
    const btnA = document.getElementById("simBtnA");
    const applySim = (val, forceBeep) => {
      const wasAlert = evalSimAlert(sim, transient.simVal);
      transient.simVal = Number(val);
      const alertNow = evalSimAlert(sim, transient.simVal);
      rng.value = transient.simVal;
      btnA.classList.toggle("active-alert", alertNow);
      statusEl.innerHTML = `🎮 ${sim.labelEn} <span class="hl-en">${transient.simVal} ${sim.unit}</span> → ${
        alertNow
          ? `<span style="color:#e11d48;">${escHtml(sim.alertTxt)}</span>`
          : `<span style="color:#059669;">${escHtml(sim.safeTxt)}</span>`
      }`;
      if (alertNow && (!wasAlert || forceBeep)) playBeep(980);
    };
    rng.addEventListener("input", (e) => applySim(e.target.value, false));
    btnA.addEventListener("click", () => applySim(sim.valA, true));
    document.getElementById("simBtnB").addEventListener("click", () => applySim(sim.valB, false));
    document.getElementById("simSoundBtn").addEventListener("click", () => {
      uiState.simBeep = !uiState.simBeep;
      if (uiState.simBeep) playBeep(880);
      renderProjectStorybookScreen(proj);
    });

    // Checkpoints
    viewport.querySelectorAll("[data-cpid]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const cpid = btn.getAttribute("data-cpid");
        const oIdx = Number(btn.getAttribute("data-optidx"));
        const cp = (proj.checkpoints || []).find((c) => c.id === cpid);
        const opt = cp && cp.opts ? cp.opts[oIdx] : null;
        if (!opt) return;
        transient.hints[cpid] = { v: val, ok: opt.ok, en: opt.en, th: opt.th };
        if (opt.ok) {
          persist.ans[cpid] = val;
          saveProgress();
          playBeep(1180);
        }
        renderProjectStorybookScreen(proj);
      });
    });

    // Tap any line of code -> update Bit-Bot X-Ray bubble!
    viewport.querySelectorAll("[data-ln]").forEach((row) => {
      row.addEventListener("click", () => {
        transient.activeLine = Number(row.getAttribute("data-ln"));
        renderProjectStorybookScreen(proj);
      });
    });

    // Copy & Download MicroPython
    document.getElementById("copyPyBtn").addEventListener("click", async (e) => {
      if (!unlocked) {
        document.getElementById("cpSection").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      const py = buildRawPython(proj, persist.ans);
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
      e.currentTarget.textContent = `✅ Copied ${proj.id} main.py! Paste into Thonny & Run!`;
    });

    document.getElementById("dlPyBtn").addEventListener("click", () => {
      if (!unlocked) return;
      const blob = new Blob([buildRawPython(proj, persist.ans)], { type: "text/x-python;charset=utf-8" });
      const u = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = u;
      a.download = `main_${proj.id.toLowerCase().replace("-", "_")}.py`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(u);
    });
  }

  // ---------- Global Top Controls & Search Drawer Across All 36 Projects ----------
  document.getElementById("homeNavBtn").addEventListener("click", () => {
    uiState.drawerOpen = false;
    document.getElementById("searchDrawer").style.display = "none";
    document.getElementById("searchToggleBtn").classList.remove("open");
    navigateTo("#home");
  });

  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll(".lang-btn").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      document.body.classList.remove("lang-en-only", "lang-th-focus");
      const m = b.getAttribute("data-lang");
      if (m === "en-only") document.body.classList.add("lang-en-only");
      if (m === "th-focus") document.body.classList.add("lang-th-focus");
    });
  });

  const drawer = document.getElementById("searchDrawer");
  const toggleBtn = document.getElementById("searchToggleBtn");
  const setDrawer = (open) => {
    uiState.drawerOpen = open;
    drawer.style.display = open ? "block" : "none";
    toggleBtn.classList.toggle("open", open);
    if (open) renderCatalogDrawer();
  };
  toggleBtn.addEventListener("click", () => setDrawer(!uiState.drawerOpen));
  document.getElementById("closeDrawerBtn").addEventListener("click", () => setDrawer(false));

  function renderPartChips() {
    const row = document.getElementById("partChipsRow");
    row.innerHTML = FILTER_CHIPS.map(
      (c) =>
        `<button class="part-filter-chip ${uiState.partChip === c.key ? "active" : ""}" data-pchip="${c.key}" type="button">${c.lbl}</button>`
    ).join("");
    row.querySelectorAll("[data-pchip]").forEach((b) => {
      b.addEventListener("click", () => {
        const v = b.getAttribute("data-pchip");
        uiState.partChip = uiState.partChip === v ? null : v;
        renderPartChips();
        renderCatalogDrawer();
      });
    });
  }

  function renderCatalogDrawer() {
    const q = uiState.q.trim().toLowerCase();
    const list = ALL_PROJECTS.filter((c) => {
      if (uiState.filterLvl !== "All" && c.level !== uiState.filterLvl) return false;
      if (uiState.partChip) {
        const hasPart =
          (c.parts || []).includes(uiState.partChip) ||
          (uiState.partChip === "servo" && (c.parts || []).includes("servo2")) ||
          (uiState.partChip === "b24" && (c.parts || []).includes("b23"));
        if (!hasPart) return false;
      }
      if (!q) return true;
      const hay = [
        c.id,
        c.level,
        c.titleEn,
        c.titleTh,
        c.coverPill,
        ...(c.parts || []).map((pk) => (PART_CATALOG[pk] ? PART_CATALOG[pk].badge + " " + PART_CATALOG[pk].en : pk))
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });

    const box = document.getElementById("catalogCards");
    box.innerHTML = list.length
      ? list
          .map(
            (c) => `
          <div class="cat-item" data-catopen="${c.id}">
            <div style="background:#0c253b;">${ENGINE.renderHeroCoverSVG(c)}</div>
            <div class="cat-item-body">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="proj-num-badge">${c.id} • ${c.level}</span>
                ${isProjUnlocked(c.id) ? '<span class="proj-done-badge">✓</span>' : ""}
              </div>
              <div class="en" style="font-size:1.08rem;margin:0;">${c.titleEn}</div>
              <div class="th" style="font-size:0.98rem;margin:0;">${c.titleTh}</div>
            </div>
          </div>`
          )
          .join("")
      : `<div class="th">ไม่พบโปรเจกต์ที่ตรงกับคำค้นหา ลองกดล้างตัวกรองดูนะคะ</div>`;

    box.querySelectorAll("[data-catopen]").forEach((el) => {
      el.addEventListener("click", () => {
        const pid = el.getAttribute("data-catopen");
        setDrawer(false);
        navigateTo("#project/" + pid);
      });
    });
  }

  document.getElementById("searchInput").addEventListener("input", (e) => {
    uiState.q = e.target.value;
    renderCatalogDrawer();
  });

  document.querySelectorAll("#levelRow [data-lvl]").forEach((b) => {
    b.addEventListener("click", () => {
      document.querySelectorAll("#levelRow [data-lvl]").forEach((x) => x.classList.remove("active"));
      b.classList.add("active");
      uiState.filterLvl = b.getAttribute("data-lvl");
      renderCatalogDrawer();
    });
  });

  renderPartChips();
  applyRouteFromHash(true);
})();

(() => {
  const data = window.portfolioData || {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  const fullName = data.name || "Patil Hitesh";
  const wordmark = data.wordmark || fullName.split(/\s+/)[0] || "Hitesh";

  document.querySelectorAll("[data-name]").forEach((el) => {
    el.textContent = fullName;
  });
  const footerWordmark = document.getElementById("footer-wordmark-text");
  if (footerWordmark) footerWordmark.textContent = wordmark;

  if (data.tagline) {
    document.querySelectorAll("[data-tagline]").forEach((el) => {
      el.textContent = data.tagline;
    });
  }
  if (data.bio) {
    document.querySelectorAll("[data-bio]").forEach((el) => {
      el.textContent = data.bio;
    });
  }
  if (data.contactHeadline) {
    const ch = document.querySelector("[data-contact-headline]");
    if (ch) ch.textContent = data.contactHeadline;
  }

  /* ---------- 1. Preloader ---------- */
  const preloader = document.getElementById("preloader");
  const preloaderCanvas = document.getElementById("preloader-canvas");
  const preloaderGreeting = document.getElementById("preloader-greeting");
  const percentEl = document.getElementById("percent");
  const greetings = [
    "Hello", "नमस्ते", "こんにちは", "你好", "안녕하세요",
    "Hola", "Bonjour", "வணக்கம்", "مرحبا", "Ciao", "Olá", "Привет"
  ];

  if (!reducedMotion && preloader && preloaderCanvas) {
    const pCtx = preloaderCanvas.getContext("2d");
    let pw = (preloaderCanvas.width = window.innerWidth);
    let ph = (preloaderCanvas.height = window.innerHeight);
    const noiseDots = Array.from({ length: 120 }, () => ({
      x: Math.random() * pw,
      y: Math.random() * ph,
      r: Math.random() * 2 + 0.6,
      a: Math.random() * 0.6 + 0.15,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8
    }));

    let start = performance.now();
    const duration = 900;
    let gIdx = 0;

    function tickPreloader(now) {
      const t = Math.min(1, (now - start) / duration);
      const pct = Math.round(t * 100);
      if (percentEl) percentEl.textContent = `${pct}%`;

      const nextIdx = Math.min(greetings.length - 1, Math.floor(t * 5));
      if (nextIdx !== gIdx && preloaderGreeting) {
        gIdx = nextIdx;
        preloaderGreeting.textContent = greetings[gIdx];
      }

      pCtx.clearRect(0, 0, pw, ph);
      for (const d of noiseDots) {
        d.x = (d.x + d.vx + pw) % pw;
        d.y = (d.y + d.vy + ph) % ph;
        pCtx.fillStyle = `rgba(255,255,255,${d.a * (1 - t * 0.5)})`;
        pCtx.beginPath();
        pCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        pCtx.fill();
      }

      if (t < 1) {
        requestAnimationFrame(tickPreloader);
      } else {
        preloader.classList.add("done");
        document.body.classList.remove("loading");
      }
    }
    requestAnimationFrame(tickPreloader);
  } else {
    if (preloader) preloader.classList.add("done");
    document.body.classList.remove("loading");
  }

  /* ---------- 2. Cycling Hero Greeting (#hi) ---------- */
  const hiEl = document.getElementById("hi");
  if (hiEl) {
    let hiIndex = 0;
    setInterval(() => {
      hiEl.classList.add("switching");
      setTimeout(() => {
        hiIndex = (hiIndex + 1) % greetings.length;
        hiEl.textContent = greetings[hiIndex];
        hiEl.classList.remove("switching");
      }, 320);
    }, 2400);
  }

  /* ---------- 3. Smart Navbar Hide/Show ---------- */
  const navBar = document.querySelector(".site-nav-bar");
  let lastScrollY = window.scrollY;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    if (navBar) {
      if (y > 120 && y > lastScrollY + 4) {
        navBar.classList.add("up");
      } else if (y < lastScrollY - 4 || y <= 120) {
        navBar.classList.remove("up");
      }
    }
    lastScrollY = y;
  }, { passive: true });

  /* ---------- 4. Custom Aim Cursor (#aim) ---------- */
  const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5, active: false };
  if (finePointer && !reducedMotion) {
    document.body.classList.add("aimed");
    const dots = [
      { el: document.querySelector(".aim-dot-1"), x: mouse.x, y: mouse.y, ease: 1 },
      { el: document.querySelector(".aim-dot-2"), x: mouse.x, y: mouse.y, ease: 0.24 },
      { el: document.querySelector(".aim-dot-3"), x: mouse.x, y: mouse.y, ease: 0.14 }
    ];
    const crossH = document.querySelector(".aim-cross-h");
    const crossV = document.querySelector(".aim-cross-v");
    const aimEl = document.getElementById("aim");

    window.addEventListener("pointermove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      if (aimEl) aimEl.style.opacity = "1";
      const interactive = e.target.closest("a, button, .card, .more-card, [role='button']");
      document.body.classList.toggle("aim-hover", Boolean(interactive));
    }, { passive: true });

    document.addEventListener("pointerleave", () => {
      mouse.active = false;
      document.body.classList.remove("aim-hover");
      if (aimEl) aimEl.style.opacity = "0";
    });

    function tickCursor() {
      for (const d of dots) {
        d.x += (mouse.x - d.x) * d.ease;
        d.y += (mouse.y - d.y) * d.ease;
        if (d.el) d.el.style.transform = `translate3d(${d.x}px, ${d.y}px, 0) translate(-50%, -50%)`;
      }
      if (crossH) crossH.style.transform = `translate3d(${dots[0].x}px, ${dots[0].y}px, 0) translate(-50%, -50%)`;
      if (crossV) crossV.style.transform = `translate3d(${dots[0].x}px, ${dots[0].y}px, 0) translate(-50%, -50%)`;
      requestAnimationFrame(tickCursor);
    }
    requestAnimationFrame(tickCursor);
  }

  /* ---------- 5. Projects Data & 3D Flight Setup ---------- */
  const defaultProjects = [
    {
      title: "Featured Project 01",
      subtitle: "Interactive spatial & web experience",
      summary: "Add your own projects in portfolio-data.js to showcase your work in the 3D flight.",
      metric: "60 fps",
      metricLabel: "Real-time rendering target",
      stack: ["WebGL", "JavaScript", "CSS 3D"],
      problem: "Presenting technical work with depth and immediacy instead of static grids.",
      approach: "Built a scroll-driven 3D perspective stage paired with a lightweight data schema.",
      outcome: "Seamless 60 fps transitions with keyboard and reduced-motion accessibility."
    },
    {
      title: "Featured Project 02",
      subtitle: "Systems & engineering build",
      summary: "Replace this entry in portfolio-data.js with your project title, summary, and links.",
      metric: "100%",
      metricLabel: "Custom data-driven architecture",
      stack: ["TypeScript", "Node.js", "API"],
      problem: "Bridging backend performance with an expressive editorial frontend.",
      approach: "Separated content into window.portfolioData for instant updates without build steps.",
      outcome: "Fast load times and clean semantic markup."
    },
    {
      title: "Featured Project 03",
      subtitle: "Design & interface study",
      summary: "Add screenshots via project.image or keep procedural visual cards.",
      metric: "0 ms",
      metricLabel: "Zero framework overhead",
      stack: ["HTML5", "Canvas 2D", "Design Systems"],
      problem: "Crafting tactile micro-interactions without heavy external libraries.",
      approach: "Used native Canvas 2D, CSS mix-blend-mode, and native HTML <dialog>.",
      outcome: "Crisp typography and responsive layout across desktop and mobile."
    },
    {
      title: "Featured Project 04",
      subtitle: "Open-source & tooling",
      summary: "Configure liveUrl and codeUrl in portfolio-data.js to link directly to demos.",
      metric: "4 / 4",
      metricLabel: "Modular case-study slides",
      stack: ["Git", "Performance", "Accessibility"],
      problem: "Making case studies scannable and engaging.",
      approach: "Implemented slide-in drawers with problem, approach, and outcome breakdowns.",
      outcome: "Ready for your real projects and case studies."
    }
  ];

  const projects = (data.projects && data.projects.length) ? data.projects : defaultProjects;
  const cardsContainer = document.getElementById("cards");
  const hudEl = document.getElementById("work");
  const hudName = document.getElementById("name");
  const hudSub = document.getElementById("sub");
  const hudCounter = document.getElementById("counter");
  const introEl = document.getElementById("hero-intro");

  const cardElements = projects.map((proj, idx) => {
    const card = document.createElement("article");
    card.className = "card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Open ${proj.title} details`);

    if (proj.image) {
      const img = document.createElement("img");
      img.src = proj.image;
      img.alt = proj.imageAlt || proj.title;
      img.loading = "lazy";
      card.append(img);
    } else {
      const vis = document.createElement("div");
      vis.className = "card-visual";
      const grid = document.createElement("div");
      grid.className = "card-visual-grid";
      const badge = document.createElement("span");
      badge.className = "card-visual-badge";
      badge.textContent = `Project ${String(idx + 1).padStart(2, "0")}`;
      const title = document.createElement("div");
      title.className = "card-visual-title";
      title.textContent = proj.title;
      const tags = document.createElement("div");
      tags.className = "card-visual-tags";
      (proj.stack || []).slice(0, 4).forEach((t) => {
        const s = document.createElement("span");
        s.textContent = t;
        tags.append(s);
      });
      vis.append(grid, badge, title, tags);
      card.append(vis);
    }

    card.addEventListener("click", () => openProjectDialog(proj));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectDialog(proj);
      }
    });
    cardsContainer.append(card);
    return card;
  });

  /* ---------- 6. Hero Wordmark + 3D Particle Space (#world) ---------- */
  const worldCanvas = document.getElementById("world");
  const flightHeader = document.getElementById("top");
  const wCtx = worldCanvas ? worldCanvas.getContext("2d") : null;

  let ww = 0;
  let wh = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const stars = Array.from({ length: 240 }, () => ({
    x: (Math.random() - 0.5) * 2200,
    y: (Math.random() - 0.5) * 1400,
    z: Math.random() * 1400 + 100,
    r: Math.random() * 2.2 + 0.8,
    color: Math.random() < 0.16 ? "#f08a2c" : Math.random() < 0.36 ? "#8ec5ff" : "#ffffff"
  }));

  function resizeWorld() {
    if (!worldCanvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    ww = window.innerWidth;
    wh = window.innerHeight;
    worldCanvas.width = ww * dpr;
    worldCanvas.height = wh * dpr;
  }
  resizeWorld();
  window.addEventListener("resize", resizeWorld);

  function getFlightProgress() {
    if (!flightHeader) return 0;
    const rect = flightHeader.getBoundingClientRect();
    const scrollable = Math.max(1, flightHeader.offsetHeight - window.innerHeight);
    return Math.min(1, Math.max(0, -rect.top / scrollable));
  }

  function renderWorld(now) {
    if (!wCtx) return;
    const p = reducedMotion ? 0 : getFlightProgress();
    const bgMix = Math.min(1, p / 0.14);

    wCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Background transition: White Hero -> Deep Black 3D Space
    const bgVal = Math.round(255 * (1 - bgMix));
    wCtx.fillStyle = `rgb(${bgVal}, ${bgVal}, ${bgVal})`;
    wCtx.fillRect(0, 0, ww, wh);

    // Hero giant lowercase wordmark with cursor-melt iridescent reveal
    if (bgMix < 0.99) {
      const alpha = 1 - bgMix;
      const fontSize = Math.min(ww * 0.29, wh * 0.42);
      wCtx.save();
      wCtx.globalAlpha = alpha;
      wCtx.font = `700 ${fontSize}px "Inter Tight", system-ui, sans-serif`;
      wCtx.textAlign = "center";
      wCtx.textBaseline = "middle";
      const tx = ww * 0.5;
      const ty = wh * 0.43;

      // Base black wordmark
      wCtx.fillStyle = "#000";
      wCtx.fillText(wordmark, tx, ty);

      // Cursor melt iridescent reveal
      if (mouse.active) {
        const meltR = Math.min(150, ww * 0.15);
        wCtx.save();
        wCtx.beginPath();
        wCtx.arc(mouse.x, mouse.y, meltR, 0, Math.PI * 2);
        wCtx.clip();

        wCtx.fillStyle = "#0a0a0f";
        wCtx.fillRect(mouse.x - meltR, mouse.y - meltR, meltR * 2, meltR * 2);

        const grad = wCtx.createLinearGradient(
          mouse.x - meltR,
          mouse.y - meltR,
          mouse.x + meltR,
          mouse.y + meltR
        );
        const shift = (now * 0.0004) % 1;
        grad.addColorStop(0, "#f08a2c");
        grad.addColorStop(0.35 + shift * 0.2, "#8ec5ff");
        grad.addColorStop(0.7, "#d98cff");
        grad.addColorStop(1, "#f08a2c");
        wCtx.fillStyle = grad;
        wCtx.fillText(wordmark, tx, ty);

        wCtx.strokeStyle = "rgba(240, 138, 44, 0.7)";
        wCtx.lineWidth = 2;
        wCtx.beginPath();
        wCtx.arc(mouse.x, mouse.y, meltR - 1, 0, Math.PI * 2);
        wCtx.stroke();
        wCtx.restore();
      }
      wCtx.restore();
    }

    // 3D Starfield / Bokeh Particles
    if (bgMix > 0.02) {
      wCtx.save();
      wCtx.globalAlpha = bgMix;
      const cx = ww * 0.5 + (mouse.x - ww * 0.5) * 0.04;
      const cy = wh * 0.5 + (mouse.y - wh * 0.5) * 0.04;
      const speed = 1.6 + p * 8;

      for (const s of stars) {
        s.z -= speed;
        if (s.z <= 20) s.z = 1500;
        const k = 420 / s.z;
        const sx = cx + s.x * k;
        const sy = cy + s.y * k;
        const sr = Math.max(0.5, s.r * k * 1.1);
        if (sx < -20 || sx > ww + 20 || sy < -20 || sy > wh + 20) continue;
        wCtx.fillStyle = s.color;
        wCtx.globalAlpha = bgMix * Math.min(1, (1500 - s.z) / 500);
        wCtx.beginPath();
        wCtx.arc(sx, sy, sr, 0, Math.PI * 2);
        wCtx.fill();
      }
      wCtx.restore();
    }

    // Update Intro & 3D Project Cards
    if (!reducedMotion) {
      if (introEl) introEl.style.opacity = String(Math.max(0, 1 - p * 12.5));
      const flightActive = p > 0.11;
      if (hudEl) hudEl.classList.toggle("visible", flightActive);

      const n = cardElements.length;
      const flightSpan = 0.85;
      const localP = Math.max(0, (p - 0.11) / flightSpan);
      let activeIdx = Math.max(0, Math.min(n - 1, Math.round(localP * (n - 1))));

      cardElements.forEach((card, idx) => {
        const slot = localP * (n - 1) - idx; // 0 when centered
        const visible = flightActive && slot > -1.3 && slot < 1.2;
        if (!visible) {
          card.style.opacity = "0";
          card.style.zIndex = "1";
          card.classList.remove("is-active");
          return;
        }
        const z = slot * 520;
        const isHovered = idx === activeIdx && card.matches(":hover");
        const scale = Math.max(0.35, 1 - Math.abs(slot) * 0.28) * (isHovered ? 1.025 : 1);
        const yOffset = slot * -40;
        const rotY = (mouse.x / ww - 0.5) * 6;
        const rotX = (mouse.y / wh - 0.5) * -4;
        const opacity = Math.max(0, 1 - Math.abs(slot) * 1.15);

        card.style.opacity = opacity.toFixed(3);
        card.style.zIndex = idx === activeIdx ? "5" : "2";
        card.style.transform = `translate(-50%, -50%) translate3d(0, ${yOffset}px, ${z}px) scale(${scale}) rotateY(${rotY}deg) rotateX(${rotX}deg)`;
        card.classList.toggle("is-active", idx === activeIdx && opacity > 0.35);
      });

      if (flightActive && projects[activeIdx]) {
        const proj = projects[activeIdx];
        if (hudName) hudName.textContent = proj.title;
        if (hudSub) hudSub.textContent = proj.subtitle || proj.summary || "";
        if (hudCounter) hudCounter.textContent = `${activeIdx + 1} of ${n}. Click to open.`;
      }
    }

    requestAnimationFrame(renderWorld);
  }
  requestAnimationFrame(renderWorld);

  /* ---------- 7. Swimming Bioluminescent Jellyfish (#sea) ---------- */
  const seaCanvas = document.getElementById("sea");
  const sCtx = seaCanvas ? seaCanvas.getContext("2d") : null;
  let sw = 0;
  let sh = 0;

  function resizeSea() {
    if (!seaCanvas) return;
    sw = window.innerWidth;
    sh = window.innerHeight;
    seaCanvas.width = sw * dpr;
    seaCanvas.height = sh * dpr;
  }
  resizeSea();
  window.addEventListener("resize", resizeSea);

  // Asymmetric bell contraction waveform: fast power stroke, slow elastic recovery
  function bellWaveform(phase) {
    const p = ((phase % 1) + 1) % 1;
    // 0 -> 0.32: rapid contraction (0 -> 1); 0.32 -> 1.0: smooth relaxation (1 -> 0)
    if (p < 0.32) {
      const k = p / 0.32;
      return 0.5 - 0.5 * Math.cos(k * Math.PI);
    }
    const k = (p - 0.32) / 0.68;
    return 0.5 + 0.5 * Math.cos(Math.pow(k, 0.85) * Math.PI);
  }

  // Physics-driven jellyfish state
  const jelly = {
    x: window.innerWidth * 0.28,
    y: window.innerHeight * 0.44,
    vx: 0,
    vy: 0,
    angle: -0.22,
    angVel: 0,
    phase: 0,
    prevContract: 0
  };

  // Create Verlet/follow-chain nodes for 4 ruffled oral arms and 22 fine marginal tentacles
  function makeChain(count, segLen) {
    return Array.from({ length: count }, (_, i) => ({
      x: jelly.x,
      y: jelly.y + i * segLen,
      vx: 0,
      vy: 0
    }));
  }

  const ORAL_ARMS = 4;
  const ORAL_SEGS = 22;
  const ORAL_LEN = 9.5;
  const oralArms = Array.from({ length: ORAL_ARMS }, (_, idx) => ({
    offsetFrac: (idx - (ORAL_ARMS - 1) / 2) * 0.28,
    phaseOffset: idx * 1.35,
    nodes: makeChain(ORAL_SEGS, ORAL_LEN)
  }));

  const TENTACLE_COUNT = 22;
  const TENTACLE_SEGS = 24;
  const tentacles = Array.from({ length: TENTACLE_COUNT }, (_, idx) => {
    const t = idx / (TENTACLE_COUNT - 1); // 0..1 across rim
    const angle = (t - 0.5) * Math.PI; // -pi/2 .. +pi/2 around front/back of rim
    const segLen = 7.5 + (idx % 3) * 1.4;
    return {
      rimFrac: Math.sin(angle), // -1..1 horizontal position along rim
      depthLayer: Math.cos(angle), // 0..1 (front vs edge)
      isBack: idx % 4 === 0,
      segLen,
      phaseOffset: idx * 0.63,
      hueMix: idx % 3 === 0 ? 1 : 0, // mix bioluminescent amber & ice-blue
      nodes: makeChain(TENTACLE_SEGS, segLen)
    };
  });

  // Subtle ambient marine snow / plankton
  const plankton = Array.from({ length: 28 }, () => ({
    x: Math.random() * (window.innerWidth || 1200),
    y: Math.random() * (window.innerHeight || 800),
    r: Math.random() * 1.6 + 0.6,
    a: Math.random() * 0.4 + 0.15,
    driftX: (Math.random() - 0.5) * 0.22,
    driftY: -Math.random() * 0.18 - 0.05,
    phase: Math.random() * Math.PI * 2
  }));

  function updateChain(nodes, anchorX, anchorY, segLen, bellAngle, t, phaseOffset, pulseThrust, drag, waveAmp) {
    nodes[0].x = anchorX;
    nodes[0].y = anchorY;

    // Direction away from bell apex (tailward)
    const tailX = -Math.sin(bellAngle);
    const tailY = Math.cos(bellAngle);
    const perpX = Math.cos(bellAngle);
    const perpY = Math.sin(bellAngle);

    for (let i = 1; i < nodes.length; i++) {
      const prev = nodes[i - 1];
      const cur = nodes[i];
      const frac = i / nodes.length;

      // Fluid wave + gentle downward drift + pulse wake push
      const wave = Math.sin(t * 2.6 - i * 0.34 + phaseOffset) * waveAmp * (0.4 + frac);
      const wake = pulseThrust * (1 - frac * 0.5);

      cur.vx = (cur.vx + tailX * wake * 0.12 + perpX * wave * 0.04) * drag;
      cur.vy = (cur.vy + tailY * wake * 0.12 + perpY * wave * 0.04 + 0.035) * drag;

      cur.x += cur.vx;
      cur.y += cur.vy;

      // Distance constraint to parent node
      const dx = cur.x - prev.x;
      const dy = cur.y - prev.y;
      const dist = Math.hypot(dx, dy) || 0.0001;
      const diff = (dist - segLen) / dist;
      cur.x -= dx * diff * 0.88;
      cur.y -= dy * diff * 0.88;
    }
  }

  let lastSeaTime = performance.now();

  function renderSea(now) {
    if (!sCtx) return;
    const dt = Math.min(0.05, Math.max(0.008, (now - lastSeaTime) * 0.001));
    lastSeaTime = now;

    sCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    sCtx.clearRect(0, 0, sw, sh);

    const t = now * 0.001;
    const scrollRatio = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);

    // Advance propulsion cycle (~0.42 pulses/sec)
    jelly.phase += dt * 0.42;
    const contract = reducedMotion ? 0.25 : bellWaveform(jelly.phase);
    const dContract = Math.max(0, contract - jelly.prevContract);
    jelly.prevContract = contract;

    // Gentle wandering target + subtle cursor attraction
    const targetX = sw * (0.24 + Math.sin(t * 0.28 + scrollRatio * 4.5) * 0.14) + (mouse.x - sw * 0.5) * 0.06;
    const targetY = sh * (0.42 + Math.cos(t * 0.34) * 0.09) + (mouse.y - sh * 0.5) * 0.03;

    const toTargetX = targetX - jelly.x;
    const toTargetY = targetY - jelly.y;

    // Desired heading tilts gently toward swimming direction
    const desiredAngle = Math.max(-0.48, Math.min(0.48, Math.atan2(toTargetX, Math.max(140, -toTargetY + 260)) * 0.55 + Math.sin(t * 0.5) * 0.1));
    jelly.angVel = (jelly.angVel + (desiredAngle - jelly.angle) * 0.05) * 0.86;
    jelly.angle += jelly.angVel;

    // Thrust along bell's forward axis during contraction stroke
    const thrust = dContract * 28;
    const fwdX = Math.sin(jelly.angle);
    const fwdY = -Math.cos(jelly.angle);

    jelly.vx = (jelly.vx + fwdX * thrust * 0.18 + toTargetX * 0.0014) * 0.94;
    jelly.vy = (jelly.vy + fwdY * thrust * 0.18 + toTargetY * 0.0014) * 0.94;
    jelly.x += jelly.vx;
    jelly.y += jelly.vy;

    // Bell dimensions deform realistically with contraction
    const bellR = 64 - contract * 14;      // radial half-width narrows on contraction
    const bellH = 44 + contract * 13;      // dome heightens on contraction
    const rimY = 8 + contract * 5;         // margin pulls downward/inward
    const lobeCount = 16;

    // Draw ambient bioluminescent plankton
    for (const p of plankton) {
      p.x = (p.x + p.driftX + sw) % sw;
      p.y = (p.y + p.driftY + sh) % sh;
      const glow = 0.5 + 0.5 * Math.sin(t * 1.8 + p.phase);
      sCtx.fillStyle = `rgba(184, 216, 255, ${(p.a * glow).toFixed(3)})`;
      sCtx.beginPath();
      sCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      sCtx.fill();
    }

    // Update & render back-layer tentacles first (behind oral arms & bell)
    const cosA = Math.cos(jelly.angle);
    const sinA = Math.sin(jelly.angle);

    function toWorld(lx, ly) {
      return {
        x: jelly.x + lx * cosA - ly * sinA,
        y: jelly.y + lx * sinA + ly * cosA
      };
    }

    for (const ten of tentacles) {
      const anchor = toWorld(ten.rimFrac * bellR * 0.93, rimY + Math.abs(ten.rimFrac) * 2);
      updateChain(ten.nodes, anchor.x, anchor.y, ten.segLen, jelly.angle, t, ten.phaseOffset, thrust, 0.91, 0.9);
    }

    for (const arm of oralArms) {
      const anchor = toWorld(arm.offsetFrac * bellR * 0.42, rimY - 6);
      updateChain(arm.nodes, anchor.x, anchor.y, ORAL_LEN, jelly.angle, t, arm.phaseOffset, thrust * 0.8, 0.89, 1.25);
    }

    function drawTentacle(ten, alphaScale) {
      const nodes = ten.nodes;
      sCtx.save();
      sCtx.lineCap = "round";
      for (let i = 0; i < nodes.length - 1; i++) {
        const p0 = nodes[i];
        const p1 = nodes[i + 1];
        const frac = i / (nodes.length - 1);
        const alpha = (1 - frac) * 0.42 * alphaScale;
        sCtx.strokeStyle = ten.hueMix
          ? `rgba(240, 148, 64, ${alpha.toFixed(3)})`
          : `rgba(165, 210, 255, ${alpha.toFixed(3)})`;
        sCtx.lineWidth = Math.max(0.4, (1 - frac) * 1.5);
        sCtx.beginPath();
        sCtx.moveTo(p0.x, p0.y);
        sCtx.lineTo(p1.x, p1.y);
        sCtx.stroke();

        // Tiny bioluminescent nematocyst beads
        if (i > 2 && i % 4 === 0 && frac < 0.82) {
          sCtx.fillStyle = ten.hueMix
            ? `rgba(255, 196, 120, ${(alpha * 1.25).toFixed(3)})`
            : `rgba(225, 242, 255, ${(alpha * 1.25).toFixed(3)})`;
          sCtx.beginPath();
          sCtx.arc(p1.x, p1.y, 1.1 * (1 - frac * 0.5), 0, Math.PI * 2);
          sCtx.fill();
        }
      }
      sCtx.restore();
    }

    // 1) Back marginal tentacles
    for (const ten of tentacles) {
      if (ten.isBack) drawTentacle(ten, 0.65);
    }

    // 2) Translucent ruffled oral arms (4 curtain-like ribbons from manubrium)
    for (const arm of oralArms) {
      const nodes = arm.nodes;
      const leftPts = [];
      const rightPts = [];

      for (let i = 0; i < nodes.length; i++) {
        const cur = nodes[i];
        const next = nodes[Math.min(nodes.length - 1, i + 1)];
        const prev = nodes[Math.max(0, i - 1)];
        const tx = next.x - prev.x;
        const ty = next.y - prev.y;
        const len = Math.hypot(tx, ty) || 1;
        const nx = -ty / len;
        const ny = tx / len;

        const frac = i / (nodes.length - 1);
        const taper = Math.sin(Math.min(1, frac * 1.05) * Math.PI * 0.92);
        const ruffle = Math.sin(i * 1.15 - t * 3.2 + arm.phaseOffset) * 3.2 * (1 - frac * 0.5);
        const halfW = (2.5 + taper * 7.5 + Math.abs(ruffle) * 0.4) * (1 - frac * 0.45);

        leftPts.push({ x: cur.x + nx * (halfW + ruffle), y: cur.y + ny * (halfW + ruffle) });
        rightPts.push({ x: cur.x - nx * (halfW - ruffle), y: cur.y - ny * (halfW - ruffle) });
      }

      // Ribbon body
      sCtx.save();
      const armGrad = sCtx.createLinearGradient(nodes[0].x, nodes[0].y, nodes[nodes.length - 1].x, nodes[nodes.length - 1].y);
      armGrad.addColorStop(0, "rgba(255, 224, 196, 0.52)");
      armGrad.addColorStop(0.4, "rgba(240, 148, 72, 0.34)");
      armGrad.addColorStop(0.78, "rgba(184, 212, 248, 0.22)");
      armGrad.addColorStop(1, "rgba(184, 212, 248, 0)");

      sCtx.fillStyle = armGrad;
      sCtx.beginPath();
      sCtx.moveTo(leftPts[0].x, leftPts[0].y);
      for (let i = 1; i < leftPts.length; i++) sCtx.lineTo(leftPts[i].x, leftPts[i].y);
      for (let i = rightPts.length - 1; i >= 0; i--) sCtx.lineTo(rightPts[i].x, rightPts[i].y);
      sCtx.closePath();
      sCtx.fill();

      // Glowing ruffled edge highlight
      sCtx.strokeStyle = "rgba(255, 236, 214, 0.35)";
      sCtx.lineWidth = 0.9;
      sCtx.beginPath();
      sCtx.moveTo(leftPts[0].x, leftPts[0].y);
      for (let i = 1; i < leftPts.length; i++) sCtx.lineTo(leftPts[i].x, leftPts[i].y);
      sCtx.stroke();
      sCtx.restore();
    }

    // 3) Bell (Subumbrella cavity, internal gonads & radial canals, mesoglea dome, scalloped lappets)
    sCtx.save();
    sCtx.translate(jelly.x, jelly.y);
    sCtx.rotate(jelly.angle);

    // Soft bioluminescent aura
    const aura = sCtx.createRadialGradient(0, -14, 10, 0, -4, 145);
    aura.addColorStop(0, "rgba(175, 215, 255, 0.22)");
    aura.addColorStop(0.45, "rgba(240, 138, 44, 0.10)");
    aura.addColorStop(1, "rgba(0, 0, 0, 0)");
    sCtx.fillStyle = aura;
    sCtx.beginPath();
    sCtx.arc(0, -4, 145, 0, Math.PI * 2);
    sCtx.fill();

    // Inner subumbrella cavity opening (elliptical underside)
    const cavityGrad = sCtx.createRadialGradient(0, rimY - 4, 4, 0, rimY - 2, bellR);
    cavityGrad.addColorStop(0, "rgba(24, 38, 68, 0.42)");
    cavityGrad.addColorStop(0.65, "rgba(86, 130, 185, 0.28)");
    cavityGrad.addColorStop(1, "rgba(201, 222, 251, 0.12)");
    sCtx.fillStyle = cavityGrad;
    sCtx.beginPath();
    sCtx.ellipse(0, rimY, bellR * 0.96, 12 + contract * 3, 0, 0, Math.PI * 2);
    sCtx.fill();

    // Build scalloped bell silhouette path
    function traceBellPath() {
      sCtx.beginPath();
      sCtx.moveTo(-bellR, rimY);
      // Outer dome (exumbrella)
      sCtx.bezierCurveTo(
        -bellR * 1.02, -bellH * 1.18,
        bellR * 1.02, -bellH * 1.18,
        bellR, rimY
      );
      // Scalloped marginal lappets across bottom rim
      const steps = lobeCount;
      for (let i = steps; i > 0; i--) {
        const x1 = -bellR + (i / steps) * (bellR * 2);
        const x0 = -bellR + ((i - 1) / steps) * (bellR * 2);
        const xm = (x0 + x1) * 0.5;
        const depth = 1 - Math.pow(Math.abs(xm) / bellR, 2);
        const scallopDip = rimY + 7 * depth + 2.5;
        const notchY = rimY + 3.5 * depth;
        sCtx.quadraticCurveTo(xm, scallopDip, x0, notchY);
      }
      sCtx.closePath();
    }

    // Translucent mesoglea fill
    const bellGrad = sCtx.createRadialGradient(-bellR * 0.22, -bellH * 0.52, 4, 0, -bellH * 0.15, bellR * 1.25);
    bellGrad.addColorStop(0, "rgba(255, 255, 255, 0.72)");
    bellGrad.addColorStop(0.35, "rgba(184, 214, 245, 0.44)");
    bellGrad.addColorStop(0.75, "rgba(128, 174, 224, 0.28)");
    bellGrad.addColorStop(1, "rgba(240, 148, 68, 0.34)");

    traceBellPath();
    sCtx.fillStyle = bellGrad;
    sCtx.fill();

    // Clip interior details to the bell
    sCtx.save();
    traceBellPath();
    sCtx.clip();

    // Four-leaf clover gonads (characteristic of moon jellyfish)
    const gonadY = -bellH * 0.34;
    for (let g = 0; g < 4; g++) {
      const ga = (g / 4) * Math.PI * 2 + Math.PI * 0.25;
      const gx = Math.cos(ga) * (bellR * 0.21);
      const gy = gonadY + Math.sin(ga) * (bellH * 0.13);
      const gGrad = sCtx.createRadialGradient(gx, gy, 1, gx, gy, 11);
      gGrad.addColorStop(0, "rgba(255, 215, 165, 0.78)");
      gGrad.addColorStop(0.55, "rgba(240, 138, 44, 0.48)");
      gGrad.addColorStop(1, "rgba(217, 140, 255, 0)");
      sCtx.fillStyle = gGrad;
      sCtx.beginPath();
      sCtx.ellipse(gx, gy, 11, 7, ga, 0, Math.PI * 2);
      sCtx.fill();

      sCtx.strokeStyle = "rgba(255, 232, 200, 0.45)";
      sCtx.lineWidth = 1;
      sCtx.beginPath();
      sCtx.ellipse(gx, gy, 8, 4.8, ga, 0, Math.PI * 2);
      sCtx.stroke();
    }

    // Delicate radial canals from stomach apex to bell margin
    for (let i = 0; i <= lobeCount; i++) {
      const frac = (i / lobeCount) * 2 - 1; // -1..1
      const endX = frac * bellR * 0.96;
      const endY = rimY + (1 - frac * frac) * 5;
      const ctrlX = frac * bellR * 0.62;
      const ctrlY = -bellH * 0.42;

      sCtx.strokeStyle = "rgba(225, 240, 255, 0.24)";
      sCtx.lineWidth = 0.85;
      sCtx.beginPath();
      sCtx.moveTo(frac * 6, gonadY);
      sCtx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
      sCtx.stroke();
    }

    // Glossy specular caustic highlight on upper-left dome
    const specGrad = sCtx.createRadialGradient(-bellR * 0.3, -bellH * 0.58, 2, -bellR * 0.26, -bellH * 0.52, bellR * 0.55);
    specGrad.addColorStop(0, "rgba(255, 255, 255, 0.62)");
    specGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.16)");
    specGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
    sCtx.fillStyle = specGrad;
    sCtx.beginPath();
    sCtx.ellipse(-bellR * 0.24, -bellH * 0.52, bellR * 0.42, bellH * 0.22, -0.35, 0, Math.PI * 2);
    sCtx.fill();

    // Rim bioluminescent rhopalia dots
    for (let i = 1; i < lobeCount; i += 2) {
      const frac = (i / lobeCount) * 2 - 1;
      const rx = frac * bellR;
      const ry = rimY + (1 - frac * frac) * 5;
      sCtx.fillStyle = "rgba(255, 200, 130, 0.68)";
      sCtx.beginPath();
      sCtx.arc(rx, ry, 1.5, 0, Math.PI * 2);
      sCtx.fill();
    }

    sCtx.restore(); // end bell clip

    // Crisp outer membrane & subtle dark contrast edge for light backgrounds
    traceBellPath();
    sCtx.strokeStyle = "rgba(95, 130, 175, 0.38)";
    sCtx.lineWidth = 2.2;
    sCtx.stroke();

    traceBellPath();
    sCtx.strokeStyle = "rgba(255, 255, 255, 0.72)";
    sCtx.lineWidth = 1.1;
    sCtx.stroke();

    sCtx.restore(); // end bell transform

    // 4) Front marginal tentacles
    for (const ten of tentacles) {
      if (!ten.isBack) drawTentacle(ten, 1.0);
    }

    if (!reducedMotion) requestAnimationFrame(renderSea);
  }
  requestAnimationFrame(renderSea);

  /* ---------- 8. Other Projects Pile & Archive Dialog ---------- */
  const otherProjects = data.otherProjects || [];
  const pileEl = document.getElementById("pile");
  const moreSub = document.querySelector("[data-more-subtitle]");
  if (moreSub && otherProjects.length) {
    moreSub.textContent = `${otherProjects.length} more experiments & repositories`;
  }

  const pileLabels = otherProjects.length
    ? otherProjects.slice(0, 5).map((p) => p.title)
    : ["Experiments", "Tools", "UI Studies", "Scripts", "Archive"];

  if (pileEl) {
    pileEl.replaceChildren(...pileLabels.map((label) => {
      const c = document.createElement("div");
      c.className = "pile-card";
      c.textContent = label;
      return c;
    }));
  }

  const moreDialog = document.getElementById("more-dialog");
  const moreGrid = document.getElementById("more");
  const openMoreBtn = document.getElementById("open-more");
  const closeMoreBtn = document.getElementById("more-dialog-close");

  if (moreGrid) {
    const items = otherProjects.length ? otherProjects : defaultProjects;
    moreGrid.replaceChildren(...items.map((item) => {
      const card = document.createElement(item.url ? "a" : "div");
      card.className = "more-card";
      if (item.url) {
        card.href = item.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }
      const thumb = document.createElement("div");
      thumb.className = "more-thumb";
      if (item.image) {
        const img = document.createElement("img");
        img.src = item.image;
        img.alt = item.title;
        thumb.append(img);
      } else {
        thumb.textContent = item.title;
      }
      const h3 = document.createElement("h3");
      h3.textContent = item.title;
      const p = document.createElement("p");
      p.textContent = item.summary || item.subtitle || "";
      const tags = document.createElement("div");
      tags.className = "more-tags";
      (item.stack || []).slice(0, 3).forEach((t) => {
        const span = document.createElement("span");
        span.textContent = t;
        tags.append(span);
      });
      card.append(thumb, h3, p, tags);
      return card;
    }));
  }

  if (openMoreBtn && moreDialog) {
    openMoreBtn.addEventListener("click", () => moreDialog.showModal());
  }
  if (closeMoreBtn && moreDialog) {
    closeMoreBtn.addEventListener("click", () => moreDialog.close());
  }
  if (moreDialog) {
    moreDialog.addEventListener("click", (e) => {
      if (e.target === moreDialog) moreDialog.close();
    });
  }

  /* ---------- 9. Project Case Study Dialog ---------- */
  const projectDialog = document.getElementById("project-dialog");
  const dialogClose = document.getElementById("dialog-close");

  function openProjectDialog(proj) {
    if (!projectDialog) return;
    document.getElementById("dialog-title").textContent = proj.title || "Project";
    document.getElementById("dialog-sub").textContent = proj.subtitle || proj.summary || "";

    const metricWrap = document.getElementById("dialog-metric");
    if (proj.metric) {
      document.getElementById("dialog-metric-val").textContent = proj.metric;
      document.getElementById("dialog-metric-label").textContent = proj.metricLabel || "";
      metricWrap.hidden = false;
    } else {
      metricWrap.hidden = true;
    }

    const media = document.getElementById("dialog-media");
    media.replaceChildren();
    if (proj.image) {
      const img = document.createElement("img");
      img.src = proj.image;
      img.alt = proj.title;
      media.append(img);
    }

    const sections = document.getElementById("dialog-sections");
    sections.replaceChildren();
    [
      ["Overview", proj.summary],
      ["The problem", proj.problem],
      ["Approach", proj.approach],
      ["Outcome", proj.outcome]
    ].forEach(([heading, text]) => {
      if (!text) return;
      const box = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.textContent = heading;
      const p = document.createElement("p");
      p.textContent = text;
      box.append(h3, p);
      sections.append(box);
    });

    const stack = document.getElementById("dialog-stack");
    stack.replaceChildren(...(proj.stack || []).map((t) => {
      const s = document.createElement("span");
      s.textContent = t;
      return s;
    }));

    const links = document.getElementById("dialog-links");
    links.replaceChildren(
      ...[["Live site", proj.liveUrl], ["Code on GitHub", proj.codeUrl]]
        .filter(([, url]) => url)
        .map(([label, url]) => {
          const a = document.createElement("a");
          a.className = "btn";
          a.href = url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = `${label} ↗`;
          return a;
        })
    );

    projectDialog.showModal();
  }

  if (dialogClose && projectDialog) {
    dialogClose.addEventListener("click", () => projectDialog.close());
  }
  if (projectDialog) {
    projectDialog.addEventListener("click", (e) => {
      if (e.target === projectDialog) projectDialog.close();
    });
  }

  /* ---------- 10. Experience Rows ---------- */
  const expList = document.getElementById("experience-list");
  if (expList) {
    const exp = data.experience || [];
    if (!exp.length) {
      const li = document.createElement("li");
      li.className = "rows-empty";
      li.textContent = "Add your experience entries in portfolio-data.js to populate this timeline.";
      expList.append(li);
    } else {
      expList.replaceChildren(...exp.map((item) => {
        const li = document.createElement("li");
        const meta = document.createElement("div");
        meta.className = "rows-meta";
        const h3 = document.createElement("h3");
        h3.textContent = item.role;
        const org = document.createElement("p");
        org.className = "small";
        org.textContent = [item.organization, item.dates].filter(Boolean).join(" · ");
        meta.append(h3, org);

        const body = document.createElement("div");
        body.className = "rows-body";
        (item.highlights || []).forEach((text) => {
          const p = document.createElement("p");
          p.textContent = text;
          body.append(p);
        });
        li.append(meta, body);
        return li;
      }));
    }
  }

  /* ---------- 11. Certificates Ring Tank & Grid ---------- */
  const certs = (data.certificates && data.certificates.length) ? data.certificates : [
    { title: "Add certificates in portfolio-data.js", issuer: "Credentials & courses", year: "2026" }
  ];
  const certList = document.getElementById("certlist");
  const certPreview = document.getElementById("cert-preview");

  if (certList) {
    certList.replaceChildren(...certs.map((c) => {
      const li = document.createElement("li");
      const el = document.createElement(c.url ? "a" : "button");
      if (c.url) {
        el.href = c.url;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else {
        el.type = "button";
      }
      const strong = document.createElement("strong");
      strong.textContent = c.title;
      const span = document.createElement("span");
      span.textContent = c.issuer || "";
      el.append(strong, span);
      li.append(el);

      const showPreview = () => {
        li.setAttribute("aria-expanded", "true");
        if (certPreview) {
          certPreview.querySelector(".cert-card-issuer").textContent = c.issuer || "Certificate";
          certPreview.querySelector(".cert-card-title").textContent = c.title;
          certPreview.querySelector(".cert-card-meta").textContent = c.year || (c.url ? "Open credential ↗" : "");
          certPreview.classList.add("visible");
        }
      };
      const hidePreview = () => {
        li.removeAttribute("aria-expanded");
        if (certPreview) certPreview.classList.remove("visible");
      };

      el.addEventListener("mouseenter", showPreview);
      el.addEventListener("focus", showPreview);
      el.addEventListener("mouseleave", hidePreview);
      el.addEventListener("blur", hidePreview);
      return li;
    }));
  }

  // Interactive 3D Rings Canvas (#rings)
  const ringsCanvas = document.getElementById("rings");
  const rCtx = ringsCanvas ? ringsCanvas.getContext("2d") : null;
  let rw = 0;
  let rh = 0;
  let ringDrag = 0;
  let isDraggingRings = false;
  let dragStartX = 0;

  function resizeRings() {
    if (!ringsCanvas) return;
    rw = ringsCanvas.clientWidth;
    rh = ringsCanvas.clientHeight;
    ringsCanvas.width = rw * dpr;
    ringsCanvas.height = rh * dpr;
  }
  resizeRings();
  window.addEventListener("resize", resizeRings);

  if (ringsCanvas) {
    ringsCanvas.addEventListener("pointerdown", (e) => {
      isDraggingRings = true;
      dragStartX = e.clientX;
    });
    window.addEventListener("pointermove", (e) => {
      if (!isDraggingRings) return;
      ringDrag += (e.clientX - dragStartX) * 0.008;
      dragStartX = e.clientX;
    });
    window.addEventListener("pointerup", () => {
      isDraggingRings = false;
    });
  }

  function renderRings(now) {
    if (!rCtx) return;
    rCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    rCtx.clearRect(0, 0, rw, rh);

    const t = now * 0.0008 + ringDrag;
    const cx = rw * 0.5;
    const cy = rh * 0.54;
    const count = Math.max(4, certs.length);

    for (let i = 0; i < count; i++) {
      const depth = ((i / count + t * 0.12) % 1);
      const scale = 0.35 + depth * 1.15;
      const rx = Math.min(rw * 0.36, 360) * scale;
      const ry = rx * 0.32;
      const y = cy + (depth - 0.5) * rh * 0.28;
      const alpha = Math.sin(depth * Math.PI) * 0.55;

      rCtx.save();
      rCtx.globalAlpha = alpha;
      rCtx.strokeStyle = "rgba(255, 255, 255, 0.85)";
      rCtx.lineWidth = 2.5 * scale;
      rCtx.beginPath();
      rCtx.ellipse(cx, y, rx, ry, Math.sin(t + i) * 0.06, 0, Math.PI * 2);
      rCtx.stroke();

      rCtx.strokeStyle = "rgba(0, 0, 0, 0.14)";
      rCtx.lineWidth = 1;
      rCtx.beginPath();
      rCtx.ellipse(cx, y + 6, rx, ry, Math.sin(t + i) * 0.06, 0, Math.PI * 2);
      rCtx.stroke();
      rCtx.restore();
    }

    if (!reducedMotion) requestAnimationFrame(renderRings);
  }
  requestAnimationFrame(renderRings);

  /* ---------- 12. 2x2 Details Grid (Open Source, Awards, Skills, Education) ---------- */
  function renderSimpleRows(containerId, items, emptyText) {
    const el = document.getElementById(containerId);
    if (!el) return;
    if (!items || !items.length) {
      const li = document.createElement("li");
      li.className = "rows-empty";
      li.textContent = emptyText;
      el.append(li);
      return;
    }
    el.replaceChildren(...items.map((item) => {
      const li = document.createElement("li");
      const title = document.createElement(item.url ? "a" : "strong");
      if (item.url) {
        title.href = item.url;
        title.target = "_blank";
        title.rel = "noopener noreferrer";
      }
      title.textContent = item.title;
      const desc = document.createElement("p");
      desc.className = "small";
      desc.textContent = item.detail || "";
      li.append(title, desc);
      return li;
    }));
  }

  renderSimpleRows("opensource-list", data.openSource, "Add open-source contributions in portfolio-data.js.");
  renderSimpleRows("awards-list", data.awards, "Add awards or recognitions in portfolio-data.js.");

  const skillsList = document.getElementById("skills-list");
  if (skillsList) {
    const skills = data.skills || [];
    if (!skills.length) {
      const dt = document.createElement("dt");
      dt.textContent = "Core stack";
      const dd = document.createElement("dd");
      dd.textContent = "Add your skill groups in portfolio-data.js.";
      skillsList.append(dt, dd);
    } else {
      skills.forEach((group) => {
        const dt = document.createElement("dt");
        dt.textContent = group.category;
        const dd = document.createElement("dd");
        dd.textContent = (group.items || []).join(", ");
        skillsList.append(dt, dd);
      });
    }
  }

  const eduList = document.getElementById("education-list");
  if (eduList) {
    const edu = data.education || [];
    if (!edu.length) {
      const dt = document.createElement("dt");
      dt.textContent = "Education";
      const dd = document.createElement("dd");
      dd.textContent = "Add your degree and institution in portfolio-data.js.";
      eduList.append(dt, dd);
    } else {
      edu.forEach((item) => {
        const dt = document.createElement("dt");
        dt.textContent = item.degree;
        const dd = document.createElement("dd");
        dd.textContent = [item.institution, item.dates].filter(Boolean).join(" · ");
        eduList.append(dt, dd);
      });
    }
  }

  /* ---------- 13. Footer Contact & Links ---------- */
  const contactEmail = document.querySelector("[data-contact-email]");
  if (contactEmail) {
    if (data.email) {
      contactEmail.href = `mailto:${data.email}`;
      contactEmail.textContent = data.email;
    } else {
      contactEmail.href = "#contact";
      contactEmail.textContent = "Add your email in portfolio-data.js";
    }
  }

  const whoEl = document.getElementById("contact-who");
  if (whoEl) {
    const cols = (data.contactColumns && data.contactColumns.length) ? data.contactColumns : [
      { title: "Hiring", text: data.availability || "Open to full-time roles and internships." },
      { title: "A project to build", text: "Available for collaborations and product engineering." },
      ...(data.phone ? [{ title: "Phone", text: data.phone, href: `tel:${data.phone.replace(/[^+\d]/g, "")}` }] : []),
      { title: "Location", text: data.location || "Available for remote & on-site work." }
    ];
    cols.forEach((c) => {
      const div = document.createElement("div");
      const dt = document.createElement("dt");
      dt.textContent = c.title;
      const dd = document.createElement("dd");
      if (c.href) {
        const a = document.createElement("a");
        a.href = c.href;
        a.textContent = c.text;
        dd.append(a);
      } else {
        dd.textContent = c.text;
      }
      div.append(dt, dd);
      whoEl.append(div);
    });
  }

  const footerLinks = document.getElementById("footer-links");
  if (footerLinks) {
    const links = [...(data.socials || [])];
    if (data.resumeUrl) {
      links.push({ label: "Resume, PDF", url: data.resumeUrl });
    }
    footerLinks.replaceChildren(...links.map((s) => {
      const a = document.createElement("a");
      a.className = "btn";
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = s.label;
      return a;
    }));
  }
})();

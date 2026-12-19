import * as THREE from "three";

const PROJECTS = [
  {
    id: "notera",
    name: "Notera AI",
    tag: "Video learning",
    blurb: "A video library with notes, review, and a knowledge graph. Next: understand what’s on screen, not only what was said.",
    stack: "Next.js · Prisma · PostgreSQL · OpenAI",
    img: "../assets/img/projects/notera-preview.png",
    details: "../project/notera.html",
    live: "https://noterai.vercel.app/",
    gh: "https://github.com/sanjay-sripada/videonotesai",
  },
  {
    id: "lumus",
    name: "Lumus",
    tag: "AI knowledge",
    blurb: "Company knowledge across Slack, GitHub, and Notion — search and ask with a citation on every answer.",
    stack: "Next.js · TypeScript · PostgreSQL · Clerk",
    img: "../assets/img/projects/lumus-preview.png",
    details: "../project/lumus.html",
    live: "https://cbos-web.vercel.app/",
    gh: "https://github.com/sanjay-sripada/cbos",
  },
  {
    id: "voxlud",
    name: "Voxlud",
    tag: "Prompt to play",
    blurb: "Text prompts become playable browser games — gallery, share links, 17 game types.",
    stack: "Next.js · TypeScript · Supabase",
    img: "../assets/img/projects/voxlud-preview.png",
    details: "../project/voxlud.html",
    live: "https://voxlud.vercel.app/",
    gh: "https://github.com/sanjay-sripada/voxlud",
  },
  {
    id: "speakrace",
    name: "SpeakRace",
    tag: "Speaking coach",
    blurb: "Read aloud and the car moves as you match words. Whisper optional, coach score included.",
    stack: "Next.js · Web Speech API · Whisper",
    img: "../assets/img/projects/speakrace-preview.png",
    details: "../project/speakrace.html",
    live: "https://speak-race.vercel.app/",
    gh: "https://github.com/sanjay-sripada/SpeakRace",
  },
  {
    id: "forge",
    name: "Forge",
    tag: "AI engineering",
    blurb: "Plan, build, QA, browse, review, ship — headless Playwright and a local mission-control UI.",
    stack: "Bun · Playwright · TypeScript",
    img: null,
    details: "../project/forge.html",
    live: null,
    gh: "https://github.com/sanjay-sripada/forge",
  },
  {
    id: "airx",
    name: "AIRX",
    tag: "AR commerce",
    blurb: "See it. Experience it. Buy it — AR pages, QR codes, leads, and a spec-grounded assistant.",
    stack: "Next.js · Supabase · Model Viewer",
    img: "../assets/img/projects/airx-preview.png",
    details: "../project/airx.html",
    live: "https://airx-beta.vercel.app/",
    gh: "https://github.com/sanjay-sripada/AIRX",
  },
  {
    id: "noema",
    name: "Noema",
    tag: "Video RAG",
    blurb: "Chat with any YouTube channel — timestamped answers grounded in the transcript.",
    stack: "Next.js · pgvector · OpenAI · Clerk",
    img: "../assets/img/projects/noema-preview.png",
    details: "../project/noema.html",
    live: "https://mvp-three-dun.vercel.app/",
    gh: "https://github.com/sanjay-sripada/mvp",
  },
];

const GREETING =
  "Hi — I'm Sanjay. This room runs on WebGL; ask me about backends, AI products, or any project in the rack. Work and CV are in the menu too.";

const FALLBACK_GREETING =
  "Hi — I'm Sanjay. WebGL is off in your browser, so the lab is on pause — chat, CV, and email still work.";

let workIndex = 0;
let chatHistory = [];

const els = {
  body: document.body,
  form: document.getElementById("composer-form"),
  input: document.getElementById("composer-input"),
  sheetChat: document.getElementById("sheet-chat"),
  sheetWork: document.getElementById("sheet-work"),
  sheetCv: document.getElementById("sheet-cv"),
  chatLog: document.getElementById("chat-log"),
  workBody: document.getElementById("work-body"),
  menuBtn: document.getElementById("menu-btn"),
  menuPop: document.getElementById("menu-pop"),
  localTime: document.getElementById("local-time"),
  sceneWrap: document.getElementById("scene-wrap"),
};

function openSheet(sheet) {
  document.querySelectorAll(".sheet.open").forEach((s) => s.classList.remove("open"));
  if (sheet) sheet.classList.add("open");
  closeMenu();
}

function closeSheets() {
  document.querySelectorAll(".sheet.open").forEach((s) => s.classList.remove("open"));
}

function closeMenu() {
  els.menuPop?.classList.remove("open");
  els.menuBtn?.setAttribute("aria-expanded", "false");
}

function toggleMenu() {
  const open = els.menuPop.classList.toggle("open");
  els.menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
}

function addBubble(text, who) {
  const div = document.createElement("div");
  div.className = `bubble ${who}`;
  if (who === "bot") div.innerHTML = text;
  else div.textContent = text;
  els.chatLog.appendChild(div);
  els.chatLog.scrollTop = els.chatLog.scrollHeight;
}

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function respond(userText) {
  chatHistory.push({ role: "user", text: userText });
  addBubble(userText, "user");
  const typing = document.createElement("div");
  typing.className = "bubble bot typing";
  typing.textContent = "Thinking…";
  els.chatLog.appendChild(typing);
  els.chatLog.scrollTop = els.chatLog.scrollHeight;
  await delay(380 + Math.random() * 420);
  typing.remove();
  const html = matchReply(userText);
  addBubble(html, "bot");
  chatHistory.push({ role: "bot", text: html });
}

function matchReply(raw) {
  const q = raw.toLowerCase().trim();
  if (!q) return "Try a question — or tap a chip below the input.";

  for (const p of PROJECTS) {
    if (q.includes(p.id) || q.includes(p.name.toLowerCase())) {
      return projectReply(p);
    }
  }

  if (/work|project|ship|built|portfolio/.test(q)) {
    workIndex = 0;
    openSheet(els.sheetWork);
    renderWork();
    return "Opened <strong>Work</strong> — flick through the rack with prev/next, or ask about any name (Notera, Lumus, Forge…).";
  }

  if (/cv|resume|experience|job|prezent|ksolves|immersion|career/.test(q)) {
    openSheet(els.sheetCv);
    return "Here's the <strong>CV</strong> overlay — full PDF is <a href=\"../sanjaysripada.pdf\" download>on the shelf</a> too.";
  }

  if (/skill|stack|tool|tech|typescript|aws|node/.test(q)) {
    return "Toolkit: <strong>TypeScript, Node.js, Express, Next.js</strong> on the app side; <strong>PostgreSQL, Redis, pgvector, Supabase</strong> for data; <strong>AWS Lambda, S3, SQS, CloudFront, EKS</strong> in the cloud; plus <strong>LLMs, RAG, agent workflows</strong> and earlier <strong>WebAR / A-Frame</strong> work.";
  }

  if (/contact|email|hire|role|open/.test(q)) {
    return "Open to <strong>Senior Software Engineer</strong> roles — Hyderabad, remote-friendly. <a href=\"mailto:nani.sanjay02@gmail.com\">Email</a> · <a href=\"https://www.linkedin.com/in/sanjay-sripada/\" target=\"_blank\" rel=\"noopener\">LinkedIn</a> · <a href=\"https://github.com/sanjay-sripada\" target=\"_blank\" rel=\"noopener\">GitHub</a>.";
  }

  if (/who|about|you|intro|hello|hi|hey/.test(q)) {
    return "I'm <strong>Sanjay Sripada</strong> — senior engineer shipping backends, APIs, and AI products. Seven-plus years; lately Prezent AI (AI Skills, Auto Generator), and side ships like Notera, Lumus, and Forge.";
  }

  if (/prezent|ai skills|auto generator|notion|presentation/.test(q)) {
    return "At <strong>Prezent AI</strong>: reusable <strong>AI Skills</strong> (20+ teams), <strong>Auto Generator</strong> from Notion/Outlook/SharePoint/Smartsheet/Glean (50+ customers), serverless Node on Lambda — up to <strong>80% lower latency</strong>, <strong>40% faster APIs</strong> on heavy Postgres.";
  }

  if (/metric|number|stat/.test(q)) {
    return "Quick ledger: <strong>7+</strong> years shipping · <strong>20+</strong> teams on AI Skills · <strong>50+</strong> Auto Generator customers · <strong>80%</strong> latency cut · <strong>40%</strong> faster APIs · <strong>14</strong> markets localized.";
  }

  if (/ar|webar|immersion|8th wall/.test(q)) {
    return "Started in <strong>WebAR</strong> at Immersion — REST APIs, JWT, Stripe, Amazon Polly, templates in <strong>A-Frame</strong> and 8th Wall. Side projects: <strong>AIRX</strong>, AR Cards, WebAR experiments.";
  }

  return "Not sure on that one — try <strong>Notera</strong>, <strong>experience at Prezent</strong>, <strong>skills</strong>, or <strong>contact</strong>. Menu → Work lists everything.";
}

function projectReply(p) {
  const links = [
    `<a href="${p.details}">Case study</a>`,
    p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live</a>` : "",
    p.gh ? `<a href="${p.gh}" target="_blank" rel="noopener">GitHub</a>` : "",
  ]
    .filter(Boolean)
    .join(" · ");
  return `<strong>${p.name}</strong> (${p.tag}) — ${p.blurb} <em>${p.stack}</em><br>${links}`;
}

function renderWork() {
  const p = PROJECTS[workIndex];
  const img = p.img
    ? `<a class="shot" href="${p.live || p.details}" target="_blank" rel="noopener"><img src="${p.img}" alt="${p.name} preview" width="1280" height="800" loading="lazy"></a>`
    : "";
  const live = p.live
    ? `<a class="primary" href="${p.live}" target="_blank" rel="noopener">Live demo</a>`
    : "";
  els.workBody.innerHTML = `
    <article class="work-card">
      ${img}
      <p class="tag">${String(workIndex + 1).padStart(2, "0")} · ${p.tag}</p>
      <h3>${p.name}</h3>
      <p>${p.blurb}</p>
      <p class="stack">${p.stack}</p>
      <div class="work-links">
        ${live}
        <a href="${p.details}">Details</a>
        ${p.gh ? `<a href="${p.gh}" target="_blank" rel="noopener">GitHub</a>` : ""}
      </div>
    </article>`;
}

function resetChat() {
  chatHistory = [];
  els.chatLog.innerHTML = "";
  const noGl = document.body.classList.contains("no-webgl");
  addBubble(noGl ? FALLBACK_GREETING : GREETING, "bot");
}

function tickClock() {
  const fmt = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const update = () => {
    els.localTime.textContent = fmt.format(new Date());
  };
  update();
  setInterval(update, 30_000);
}

function bindUi() {
  els.form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const text = els.input.value.trim();
    if (!text) return;
    els.input.value = "";
    openSheet(els.sheetChat);
    await respond(text);
  });

  els.menuBtn?.addEventListener("click", () => toggleMenu());

  document.getElementById("nav-work")?.addEventListener("click", () => {
    workIndex = 0;
    renderWork();
    openSheet(els.sheetWork);
  });

  document.getElementById("nav-cv")?.addEventListener("click", () => openSheet(els.sheetCv));
  document.getElementById("close-chat")?.addEventListener("click", closeSheets);
  document.getElementById("close-work")?.addEventListener("click", closeSheets);
  document.getElementById("close-cv")?.addEventListener("click", closeSheets);
  document.getElementById("back-room")?.addEventListener("click", closeSheets);
  document.getElementById("start-over")?.addEventListener("click", resetChat);
  document.getElementById("work-prev")?.addEventListener("click", () => {
    workIndex = (workIndex - 1 + PROJECTS.length) % PROJECTS.length;
    renderWork();
  });
  document.getElementById("work-next")?.addEventListener("click", () => {
    workIndex = (workIndex + 1) % PROJECTS.length;
    renderWork();
  });

  document.querySelectorAll("[data-ask]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-ask");
      openSheet(els.sheetChat);
      await respond(text);
    });
  });

  document.querySelectorAll(".sheet").forEach((sheet) => {
    sheet.addEventListener("click", (ev) => {
      if (ev.target === sheet) closeSheets();
    });
  });

  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") closeSheets();
  });

  document.addEventListener("click", (ev) => {
    if (!ev.target.closest(".menu-wrap")) closeMenu();
  });
}

function initScene() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
  } catch {
    document.body.classList.add("no-webgl");
    return null;
  }

  const canvas = renderer.domElement;
  els.sceneWrap.appendChild(canvas);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x070b09);
  scene.fog = new THREE.FogExp2(0x070b09, 0.045);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  camera.position.set(0, 1.55, 4.2);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const room = new THREE.Group();
  scene.add(room);

  const wallMat = new THREE.MeshStandardMaterial({
    color: 0x121816,
    roughness: 0.92,
    metalness: 0.02,
  });
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x0a0e0c,
    roughness: 0.85,
    metalness: 0.05,
  });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 10), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0;
  room.add(floor);

  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), wallMat);
  back.position.set(0, 3, -3.5);
  room.add(back);

  const left = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), wallMat);
  left.rotation.y = Math.PI / 2;
  left.position.set(-7, 3, 0);
  room.add(left);

  const windowGlow = new THREE.Mesh(
    new THREE.CircleGeometry(0.85, 48),
    new THREE.MeshBasicMaterial({ color: 0x4a7a9a })
  );
  windowGlow.position.set(1.2, 3.1, -3.48);
  room.add(windowGlow);

  const windowRing = new THREE.Mesh(
    new THREE.RingGeometry(0.88, 1.02, 48),
    new THREE.MeshStandardMaterial({ color: 0x1e2a24, roughness: 0.7 })
  );
  windowRing.position.set(1.2, 3.1, -3.47);
  room.add(windowRing);

  const desk = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.08, 1.1),
    new THREE.MeshStandardMaterial({ color: 0x1a1510, roughness: 0.75 })
  );
  desk.position.set(0.1, 0.82, -1.6);
  room.add(desk);

  const monitor = new THREE.Mesh(
    new THREE.BoxGeometry(1.05, 0.62, 0.05),
    new THREE.MeshStandardMaterial({
      color: 0x0a0f0c,
      emissive: 0x2d5a40,
      emissiveIntensity: 0.85,
      roughness: 0.35,
    })
  );
  monitor.position.set(0.05, 1.22, -1.95);
  room.add(monitor);

  const chair = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.7, 0.55),
    new THREE.MeshStandardMaterial({ color: 0x0e1210, roughness: 0.9 })
  );
  chair.position.set(0.1, 0.45, -0.85);
  room.add(chair);

  const rig = new THREE.Group();
  rig.position.set(0.1, 0.95, -0.75);
  room.add(rig);

  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.22, 0.55, 6, 12),
    new THREE.MeshStandardMaterial({ color: 0x141a16, roughness: 0.95 })
  );
  body.position.y = 0.35;
  rig.add(body);

  const head = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0x1a221c, roughness: 0.9 })
  );
  head.position.y = 0.82;
  rig.add(head);

  const shelf = new THREE.Mesh(
    new THREE.BoxGeometry(1.6, 0.06, 0.35),
    new THREE.MeshStandardMaterial({ color: 0x181410, roughness: 0.8 })
  );
  shelf.position.set(-2.2, 2.4, -3.2);
  room.add(shelf);

  for (let i = 0; i < 5; i++) {
    const book = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.28 + Math.random() * 0.08, 0.22),
      new THREE.MeshStandardMaterial({
        color: new THREE.Color().setHSL(0.08 + i * 0.04, 0.25, 0.22),
        roughness: 0.85,
      })
    );
    book.position.set(-2.55 + i * 0.18, 2.58, -3.2);
    room.add(book);
  }

  const stringLights = new THREE.PointLight(0xd4a574, 0.35, 8);
  stringLights.position.set(0, 4.2, -1);
  scene.add(stringLights);

  const winLight = new THREE.PointLight(0x6a9ab8, 0.55, 12);
  winLight.position.set(1.2, 3.2, -2);
  scene.add(winLight);

  const key = new THREE.PointLight(0xc9b896, 0.25, 10);
  key.position.set(-2, 2.5, 2);
  scene.add(key);

  scene.add(new THREE.AmbientLight(0x1a2420, 0.35));

  const dustGeom = new THREE.BufferGeometry();
  const count = 120;
  const pos = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    pos[i * 3] = (Math.random() - 0.5) * 8;
    pos[i * 3 + 1] = Math.random() * 4.5;
    pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
  }
  dustGeom.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const dust = new THREE.Points(
    dustGeom,
    new THREE.PointsMaterial({ color: 0xd4c4a8, size: 0.025, transparent: true, opacity: 0.35 })
  );
  scene.add(dust);

  const pointer = { x: 0, y: 0 };
  window.addEventListener("pointermove", (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
  });

  function resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize();
  window.addEventListener("resize", resize);

  const clock = new THREE.Clock();
  function animate() {
    const t = clock.getElapsedTime();
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointer.x * 0.22, 0.04);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 1.55 + pointer.y * 0.08, 0.04);
    camera.lookAt(0.1, 1.1, -1.2);
    rig.rotation.y = Math.sin(t * 0.35) * 0.04;
    stringLights.intensity = 0.32 + Math.sin(t * 1.2) * 0.06;
    monitor.material.emissiveIntensity = 0.75 + Math.sin(t * 2.1) * 0.12;
    dust.rotation.y = t * 0.015;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();

  return renderer;
}

tickClock();
bindUi();
renderWork();
resetChat();

try {
  initScene();
} catch {
  document.body.classList.add("no-webgl");
  resetChat();
}
/* PRUD studio — Shared Photorealistic PBR 3D Product Engine (v=7) */
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";

const DRACO_PATH = "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/libs/draco/gltf/";

function makeSeededRand(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return function () {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createStudio(container, opts = {}) {
  if (!container) return null;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: opts.alpha !== false,
      powerPreference: "high-performance"
    });
  } catch (e) {
    return null;
  }

  const w = Math.max(container.clientWidth || 520, 260);
  const h = Math.max(container.clientHeight || 420, 240);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(w, h, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = opts.exposure || 1.15;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.shadowMap.enabled = !!opts.shadows;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  renderer.domElement.style.width = "100%";
  renderer.domElement.style.height = "100%";
  renderer.domElement.style.display = "block";
  container.insertBefore(renderer.domElement, container.firstChild);

  const scene = new THREE.Scene();
  if (opts.bgColor) scene.background = new THREE.Color(opts.bgColor);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;
  if (opts.envIntensity !== undefined) scene.environmentIntensity = opts.envIntensity;

  const camera = new THREE.PerspectiveCamera(opts.fov || 38, w / h, 0.05, 160);
  const defPos = opts.cameraPos || [0, 0.4, 4.4];
  camera.position.set(defPos[0], defPos[1], defPos[2]);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.enableZoom = false; // Never hijack page wheel scroll
  controls.enablePan = false;
  controls.autoRotate = opts.autoRotate !== false;
  controls.autoRotateSpeed = opts.autoRotateSpeed || 1.35;
  controls.minDistance = opts.minDist || 1.6;
  controls.maxDistance = opts.maxDist || 9.0;
  if (opts.minPolar !== undefined) controls.minPolarAngle = opts.minPolar;
  if (opts.maxPolar !== undefined) controls.maxPolarAngle = opts.maxPolar;
  if (opts.target) controls.target.set(opts.target[0], opts.target[1], opts.target[2]);

  let isDragging = false;
  controls.addEventListener("start", () => { isDragging = true; });
  controls.addEventListener("end", () => { isDragging = false; });

  const keyLight = new THREE.DirectionalLight(0xffffff, opts.keyIntensity || 1.45);
  keyLight.position.set(3.5, 5.2, 4.2);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(opts.rimColor || 0x38bdf8, opts.rimIntensity || 1.15);
  rimLight.position.set(-4.2, 2.2, -3.6);
  scene.add(rimLight);

  const fillLight = new THREE.AmbientLight(0xffffff, opts.ambient || 0.35);
  scene.add(fillLight);

  let isVisible = true;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
    }, { threshold: 0.01 });
    io.observe(container);
  }

  const ro = new ResizeObserver(() => {
    const nw = Math.max(container.clientWidth || 300, 200);
    const nh = Math.max(container.clientHeight || 260, 180);
    camera.aspect = nw / nh;
    camera.updateProjectionMatrix();
    renderer.setSize(nw, nh, false);
  });
  ro.observe(container);

  let animCb = null;
  const clock = new THREE.Clock();
  function tick() {
    requestAnimationFrame(tick);
    if (!isVisible) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    const elapsed = clock.elapsedTime;
    if (animCb) animCb(dt, elapsed, isDragging);
    controls.update();
    renderer.render(scene, camera);
  }
  requestAnimationFrame(tick);

  function hideLoader() {
    const loader = container.querySelector(".stage-loader");
    if (loader) {
      loader.style.opacity = "0";
      loader.style.pointerEvents = "none";
      setTimeout(() => loader.remove(), 300);
    }
  }

  function zoom(factor) {
    const dir = new THREE.Vector3().subVectors(camera.position, controls.target);
    const len = dir.length() * factor;
    const clamped = Math.max(controls.minDistance, Math.min(controls.maxDistance, len));
    dir.normalize().multiplyScalar(clamped);
    camera.position.copy(controls.target).add(dir);
  }

  function resetView() {
    camera.position.set(defPos[0], defPos[1], defPos[2]);
    if (opts.target) controls.target.set(opts.target[0], opts.target[1], opts.target[2]);
    else controls.target.set(0, 0, 0);
    controls.update();
  }

  return {
    scene, camera, renderer, controls, keyLight, rimLight, fillLight,
    onFrame(fn) { animCb = fn; },
    hideLoader,
    zoom,
    resetView,
    setAutoRotate(v) { controls.autoRotate = v; },
    setWheelZoom(v) { controls.enableZoom = v; }
  };
}

/* ============================================================================
   1. SPARK ENERGY — 450ml Sleek Aluminum Can (Lathe + Tab + Condensation + RU Label)
   ============================================================================ */
function makeCondensationMaps() {
  const size = 1024;
  const bumpCvs = document.createElement("canvas");
  const roughCvs = document.createElement("canvas");
  bumpCvs.width = roughCvs.width = size;
  bumpCvs.height = roughCvs.height = size;
  const bCtx = bumpCvs.getContext("2d");
  const rCtx = roughCvs.getContext("2d");

  bCtx.fillStyle = "#404040";
  bCtx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#525252";
  rCtx.fillRect(0, 0, size, size);

  const rand = makeSeededRand(90210);
  for (let i = 0; i < 420; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = 2.2 + rand() * 8.5;
    const bg = bCtx.createRadialGradient(x - rad * 0.25, y - rad * 0.25, 0.5, x, y, rad);
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(0.65, "#bfbfbf");
    bg.addColorStop(1, "rgba(64,64,64,0)");
    bCtx.fillStyle = bg;
    bCtx.beginPath();
    bCtx.arc(x, y, rad, 0, Math.PI * 2);
    bCtx.fill();

    // Water droplets are slicker (darker roughness) than matte frost
    rCtx.fillStyle = "#181818";
    rCtx.beginPath();
    rCtx.arc(x, y, rad * 0.92, 0, Math.PI * 2);
    rCtx.fill();

    // Occasional downward drip tail
    if (i % 7 === 0) {
      const dripLen = 14 + rand() * 34;
      bCtx.fillStyle = "rgba(215,215,215,0.55)";
      bCtx.fillRect(x - 1.2, y, 2.4, dripLen);
      rCtx.fillStyle = "#1f1f1f";
      rCtx.fillRect(x - 1.5, y, 3, dripLen);
    }
  }

  const bumpMap = new THREE.CanvasTexture(bumpCvs);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  const roughMap = new THREE.CanvasTexture(roughCvs);
  roughMap.wrapS = roughMap.wrapT = THREE.RepeatWrapping;
  return { bumpMap, roughMap };
}

function makeCanLabelTexture(fl) {
  const W = 2048, H = 1024;
  const cvs = document.createElement("canvas");
  cvs.width = W;
  cvs.height = H;
  const ctx = cvs.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, W, H);
  grad.addColorStop(0, fl.c1 || "#051b66");
  grad.addColorStop(0.35, fl.c2 || "#0066ff");
  grad.addColorStop(0.7, fl.c1 || "#051b66");
  grad.addColorStop(1, "#040814");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);

  // Subtle brushed foil bands
  ctx.fillStyle = "rgba(255,255,255,0.06)";
  for (let y = 0; y < H; y += 6) ctx.fillRect(0, y, W, 2);

  // Dynamic diagonal neon slashes on front panel (centered at x = W * 0.25)
  ctx.save();
  ctx.translate(W * 0.27, H * 0.5);
  ctx.fillStyle = fl.accent || "#facc15";
  ctx.globalAlpha = 0.92;
  ctx.beginPath();
  ctx.moveTo(-40, -340);
  ctx.lineTo(130, -340);
  ctx.lineTo(35, -30);
  ctx.lineTo(165, -30);
  ctx.lineTo(-95, 350);
  ctx.lineTo(-10, 45);
  ctx.lineTo(-125, 45);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Front Typography (left half of wrap UVs: 0 .. 1024)
  ctx.save();
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 154px Unbounded, Inter, Arial, sans-serif";
  ctx.shadowColor = "rgba(0,0,0,0.45)";
  ctx.shadowBlur = 24;
  ctx.fillText("SPARK", W * 0.27, 470);
  ctx.shadowBlur = 0;

  ctx.fillStyle = fl.accent || "#facc15";
  ctx.font = "800 44px Inter, Arial, sans-serif";
  ctx.fillText((fl.title || "ВЗРЫВНОЙ ЦИТРУС").toUpperCase(), W * 0.27, 545);

  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "700 30px Inter, Arial, sans-serif";
  ctx.fillText(fl.sub || "200 МГ КОФЕИНА · 0% САХАРА · 450 МЛ", W * 0.27, 610);

  // Crisp Russian badge pill at bottom front
  drawRoundedRect(ctx, W * 0.27 - 190, 720, 380, 62, 31);
  ctx.fillStyle = "rgba(4, 8, 20, 0.72)";
  ctx.fill();
  ctx.strokeStyle = fl.accent || "#facc15";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 26px Inter, Arial, sans-serif";
  ctx.fillText("ЭНЕРГИЯ БЕЗ КРАША", W * 0.27, 760);
  ctx.restore();

  // Back Panel — Full Authentic Russian Nutrition & ГОСТ R (x = 1024 .. 2048)
  const bx = 1130;
  ctx.fillStyle = "rgba(5, 8, 18, 0.76)";
  drawRoundedRect(ctx, bx - 40, 110, 820, 800, 36);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.22)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = fl.accent || "#facc15";
  ctx.font = "800 36px Inter, Arial, sans-serif";
  ctx.fillText("SPARK ENERGY · " + (fl.title || "ЦИТРУС").toUpperCase(), bx, 185);

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "600 24px Inter, Arial, sans-serif";
  const lines = [
    "Напиток безалкогольный тонизирующий газированный.",
    "Состав: вода подготовленная артезианская, концентрат",
    "натурального сока (35%), таурин 240 мг/100 мл,",
    "кофеин природный 32 мг/100 мл, L-карнитин, витамины",
    "B3, B5, B6, B12, гуарана, подсластитель сукралоза.",
    "",
    "ПИЩЕВАЯ ЦЕННОСТЬ НА 100 МЛ:",
    "Энергия: 18 ккал (75 кДж) · Углеводы: 0 г · Сахар: 0 г",
    "Кофеин: 44 мг (144 мг в банке) · Таурин: 1080 мг/450 мл",
    "",
    "ГОСТ Р 52844-2007 · Произведено в России, г. Москва",
    "ООО «СПАРК ЛАБС» · Тел: 8 800 555-84-20"
  ];
  lines.forEach((ln, idx) => {
    ctx.fillStyle = idx === 6 || idx === 10 ? "#ffffff" : "#cbd5e1";
    ctx.font = (idx === 6 || idx === 10 ? "700" : "500") + " 23px Inter, Arial, sans-serif";
    ctx.fillText(ln, bx, 248 + idx * 38);
  });

  // Barcode + Chestny ZNAK mark
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(bx, 740, 290, 120);
  ctx.fillStyle = "#09090b";
  const rand = makeSeededRand(7741);
  let barX = bx + 16;
  while (barX < bx + 272) {
    const bw = 2 + Math.floor(rand() * 5);
    ctx.fillRect(barX, 754, bw, 76);
    barX += bw + 2 + Math.floor(rand() * 4);
  }
  ctx.font = "700 20px monospace";
  ctx.fillText("4 607142 890124", bx + 24, 852);

  // 450 ml stamp
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 4;
  ctx.strokeRect(bx + 620, 745, 130, 110);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 34px Inter, sans-serif";
  ctx.fillText("450", bx + 650, 795);
  ctx.font = "700 24px Inter, sans-serif";
  ctx.fillText("МЛ", bx + 662, 832);

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function mountCan3D(container, initialFlavor) {
  const studio = createStudio(container, {
    exposure: 1.2,
    cameraPos: [0, 0.35, 4.35],
    minDist: 2.2,
    maxDist: 6.2,
    autoRotateSpeed: 1.5,
    rimColor: initialFlavor?.accent || "#facc15",
    rimIntensity: 1.6
  });
  if (!studio) return null;

  const canGroup = new THREE.Group();
  studio.scene.add(canGroup);

  const maps = makeCondensationMaps();
  const metalMat = new THREE.MeshStandardMaterial({
    color: 0xd9dde6,
    metalness: 0.94,
    roughness: 0.22
  });

  // Label body (only the cylindrical side wall so UV maps cleanly 1:1)
  const bodyGeo = new THREE.CylinderGeometry(0.56, 0.56, 2.15, 72, 1, true);
  // Rotate cylinder UVs slightly so Front is directly facing +Z
  bodyGeo.rotateY(-Math.PI * 0.5);
  const labelMat = new THREE.MeshPhysicalMaterial({
    map: makeCanLabelTexture(initialFlavor || {}),
    bumpMap: maps.bumpMap,
    bumpScale: 0.012,
    roughnessMap: maps.roughMap,
    metalness: 0.52,
    roughness: 0.3,
    clearcoat: 1.0,
    clearcoatRoughness: 0.12
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, labelMat);
  canGroup.add(bodyMesh);

  // Top & Bottom sculpted neck + rolled aluminum rims via LatheGeometry
  const topPts = [
    new THREE.Vector2(0.0, 1.24),
    new THREE.Vector2(0.42, 1.24),
    new THREE.Vector2(0.45, 1.27),
    new THREE.Vector2(0.49, 1.29),
    new THREE.Vector2(0.515, 1.275),
    new THREE.Vector2(0.50, 1.23),
    new THREE.Vector2(0.56, 1.075)
  ];
  const topNeck = new THREE.Mesh(new THREE.LatheGeometry(topPts, 72), metalMat);
  canGroup.add(topNeck);

  const botPts = [
    new THREE.Vector2(0.56, -1.075),
    new THREE.Vector2(0.47, -1.26),
    new THREE.Vector2(0.44, -1.28),
    new THREE.Vector2(0.39, -1.21),
    new THREE.Vector2(0.0, -1.19)
  ];
  const botFoot = new THREE.Mesh(new THREE.LatheGeometry(botPts, 72), metalMat);
  canGroup.add(botFoot);

  // 3D Pull-Tab on the top lid
  const tabShape = new THREE.Shape();
  tabShape.moveTo(-0.08, -0.14);
  tabShape.quadraticCurveTo(0, -0.18, 0.08, -0.14);
  tabShape.lineTo(0.075, 0.14);
  tabShape.quadraticCurveTo(0, 0.18, -0.075, 0.14);
  tabShape.closePath();
  const hole = new THREE.Path();
  hole.absarc(0, 0.07, 0.04, 0, Math.PI * 2, true);
  tabShape.holes.push(hole);

  const tabGeo = new THREE.ExtrudeGeometry(tabShape, {
    depth: 0.014,
    bevelEnabled: true,
    bevelThickness: 0.005,
    bevelSize: 0.005,
    bevelSegments: 2
  });
  tabGeo.rotateX(Math.PI * 0.5);
  const tabMesh = new THREE.Mesh(tabGeo, metalMat);
  tabMesh.position.set(0, 1.26, 0.05);
  canGroup.add(tabMesh);

  // Rivet dot
  const rivet = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.028, 0.025, 24), metalMat);
  rivet.position.set(0, 1.26, -0.02);
  canGroup.add(rivet);

  // Soft floor contact glow shadow
  const shCvs = document.createElement("canvas");
  shCvs.width = shCvs.height = 256;
  const sCtx = shCvs.getContext("2d");
  const sg = sCtx.createRadialGradient(128, 128, 10, 128, 128, 120);
  sg.addColorStop(0, "rgba(0,0,0,0.65)");
  sg.addColorStop(1, "rgba(0,0,0,0)");
  sCtx.fillStyle = sg;
  sCtx.fillRect(0, 0, 256, 256);
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 2.4),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shCvs), transparent: true, depthWrite: false })
  );
  shadowPlane.rotation.x = -Math.PI * 0.5;
  shadowPlane.position.y = -1.48;
  studio.scene.add(shadowPlane);

  canGroup.rotation.z = -0.08;
  studio.hideLoader();

  let targetSpin = null;
  let coldEnabled = true;

  studio.onFrame((dt, elapsed, dragging) => {
    canGroup.position.y = Math.sin(elapsed * 1.9) * 0.045;
    if (targetSpin !== null && !dragging) {
      studio.controls.autoRotate = false;
      const diff = targetSpin - canGroup.rotation.y;
      canGroup.rotation.y += diff * Math.min(1, dt * 6);
      if (Math.abs(diff) < 0.01) targetSpin = null;
    }
  });

  return {
    setFlavor(fl) {
      if (labelMat.map) labelMat.map.dispose();
      labelMat.map = makeCanLabelTexture(fl);
      labelMat.needsUpdate = true;
      studio.rimLight.color.set(fl.accent || "#facc15");
    },
    setCondensation(on) {
      coldEnabled = !!on;
      labelMat.bumpScale = coldEnabled ? 0.014 : 0.0;
      labelMat.roughness = coldEnabled ? 0.3 : 0.14;
      labelMat.needsUpdate = true;
    },
    showBack() {
      studio.camera.position.set(0, 0.25, -4.35);
      studio.controls.target.set(0, 0, 0);
      studio.controls.autoRotate = false;
    },
    resetView() {
      studio.controls.autoRotate = true;
      studio.resetView();
    },
    zoomIn() { studio.zoom(0.84); },
    zoomOut() { studio.zoom(1.18); }
  };
}

/* ============================================================================
   2. VOLT MOTORS — High-Poly Supercar (ferrari.glb) + Scroll Cockpit Opening
   ============================================================================ */
export function mountCar3D(container, opts = {}) {
  const studio = createStudio(container, {
    exposure: 1.22,
    cameraPos: [3.75, 1.35, 4.1],
    target: [0, 0.45, 0],
    minDist: 2.6,
    maxDist: 8.5,
    minPolar: 0.25,
    maxPolar: Math.PI * 0.485,
    autoRotate: true,
    autoRotateSpeed: 0.65,
    rimColor: "#ff3b1d",
    rimIntensity: 1.5
  });
  if (!studio) return null;

  // Dynamic neon grid highway floor
  const grid = new THREE.GridHelper(32, 36, 0xff3b1d, 0x262938);
  grid.position.y = 0;
  grid.material.opacity = 0.38;
  grid.material.transparent = true;
  studio.scene.add(grid);

  const interiorLight = new THREE.PointLight(0xff7b42, 0, 3.5);
  interiorLight.position.set(0, 0.95, 0.15);
  studio.scene.add(interiorLight);

  let wheels = [];
  let steeringWheel = null;
  let glassMesh = null;
  let glassBaseY = 0;
  let bodyMat = null;
  let headLights = [];
  let speedKmh = 180;
  let targetCockpit = 0;
  let curCockpit = 0;
  let scrollStage = 0;

  const loader = new GLTFLoader();
  const draco = new DRACOLoader();
  draco.setDecoderPath(DRACO_PATH);
  loader.setDRACOLoader(draco);

  const carUrl = "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/models/gltf/ferrari.glb";
  const aoUrl = "https://cdn.jsdelivr.net/gh/mrdoob/three.js@r160/examples/models/gltf/ferrari_ao.png";

  const aoTex = new THREE.TextureLoader().load(aoUrl);

  loader.load(carUrl, (gltf) => {
    const carModel = gltf.scene.children[0] || gltf.scene;
    carModel.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        if (obj.material.name === "Body_Color") {
          bodyMat = new THREE.MeshPhysicalMaterial({
            color: opts.color || 0xe11d48,
            metalness: 0.85,
            roughness: 0.22,
            clearcoat: 1.0,
            clearcoatRoughness: 0.05
          });
          obj.material = bodyMat;
        }
        if (obj.material.name === "Projector_Glass" || obj.name === "lights" || obj.name === "leds") {
          headLights.push(obj.material);
        }
      }
      if (obj.name === "glass") {
        glassMesh = obj;
        glassBaseY = obj.position.y;
      }
      if (obj.name === "steering_wheel") steeringWheel = obj;
      if (obj.name === "wheel_fl" || obj.name === "wheel_fr" || obj.name === "wheel_rl" || obj.name === "wheel_rr") {
        wheels.push(obj);
      }
    });

    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(0.655 * 4, 1.3 * 4),
      new THREE.MeshBasicMaterial({ map: aoTex, blending: THREE.MultiplyBlending, transparent: true })
    );
    shadow.rotation.x = -Math.PI * 0.5;
    shadow.renderOrder = 2;
    carModel.add(shadow);

    studio.scene.add(carModel);
    studio.hideLoader();
  }, undefined, () => {
    studio.hideLoader();
  });

  studio.onFrame((dt, elapsed, dragging) => {
    const driveFactor = speedKmh / 65;
    wheels.forEach((w) => {
      w.rotation.x -= dt * driveFactor * 2.4;
    });
    grid.position.z = (grid.position.z + dt * driveFactor * 2.8) % (32 / 36);

    curCockpit += (targetCockpit - curCockpit) * Math.min(1, dt * 4.5);
    if (glassMesh) {
      glassMesh.position.y = glassBaseY + curCockpit * 0.36;
      glassMesh.position.z = 0;
      glassMesh.rotation.x = 0;
      if (glassMesh.material) {
        glassMesh.material.transparent = true;
        glassMesh.material.opacity = 1 - curCockpit * 0.65;
      }
    }
    if (steeringWheel) {
      steeringWheel.rotation.z = Math.sin(elapsed * 1.4) * 0.14 + curCockpit * 0.35;
    }
    interiorLight.intensity = curCockpit * 4.8;

    if (!dragging && scrollStage === 1) {
      // Gently orbit to showcase open glass canopy & leather cabin while keeping full car framed
      const targetPos = new THREE.Vector3(2.8, 1.95, 3.45);
      studio.camera.position.lerp(targetPos, Math.min(1, dt * 1.8));
      studio.controls.target.lerp(new THREE.Vector3(0, 0.62, 0.05), Math.min(1, dt * 2.2));
    }
  });

  return {
    setColor(hex) {
      if (bodyMat) bodyMat.color.set(hex);
      studio.rimLight.color.set(hex);
    },
    setSpeed(kmh) { speedKmh = kmh; },
    setCockpit(openRatio) {
      targetCockpit = Math.max(0, Math.min(1, openRatio));
      scrollStage = targetCockpit > 0.35 ? 1 : 0;
    },
    setHeadlights(on) {
      headLights.forEach((m) => {
        if ("emissive" in m) {
          m.emissive.set(on ? 0xffffff : 0x000000);
          m.emissiveIntensity = on ? 2.8 : 0;
        }
      });
    },
    resetView() {
      scrollStage = 0;
      studio.controls.autoRotate = true;
      studio.resetView();
    },
    zoomIn() { studio.zoom(0.84); },
    zoomOut() { studio.zoom(1.18); }
  };
}

/* ============================================================================
   3. ROAST LAB — Sculpted 250g Craft Coffee Pack 3D + Pouring Arabica Physics
   ============================================================================ */
function makeCoffeePackTexture(lot) {
  const W = 2048, H = 1024;
  const cvs = document.createElement("canvas");
  cvs.width = W;
  cvs.height = H;
  const ctx = cvs.getContext("2d");

  ctx.fillStyle = "#efe5d5";
  ctx.fillRect(0, 0, W, H);

  // Subtle craft paper grain
  const rand = makeSeededRand(4021);
  ctx.fillStyle = "rgba(90, 62, 42, 0.045)";
  for (let i = 0; i < 4500; i++) {
    ctx.fillRect(rand() * W, rand() * H, 3, 2);
  }

  // Front Accent Label (Left half: 0 .. 1024)
  ctx.fillStyle = lot.color || "#7c2d12";
  drawRoundedRect(ctx, 110, 120, 804, 784, 34);
  ctx.fill();

  ctx.fillStyle = "#faf4ea";
  ctx.font = "700 28px Inter, sans-serif";
  ctx.fillText("ROAST LAB · ОБЖАРКА ВЧЕРА В МОСКВЕ", 170, 210);

  ctx.font = "800 92px Georgia, serif";
  ctx.fillText(lot.shortName || "ЭФИОПИЯ", 170, 360);
  ctx.font = "600 44px Inter, sans-serif";
  ctx.fillStyle = "#fde68a";
  ctx.fillText(lot.region || "ИРГАЧЕФФЕ · МЫТАЯ ОБРАБОТКА", 170, 425);

  ctx.fillStyle = "rgba(255,255,255,0.16)";
  drawRoundedRect(ctx, 170, 500, 680, 155, 22);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 32px Inter, sans-serif";
  ctx.fillText("ВКУС: " + (lot.notes || "Бергамот · Жасмин · Персик"), 205, 565);
  ctx.fillStyle = "#fed7aa";
  ctx.font = "600 26px Inter, sans-serif";
  ctx.fillText("Оценка Q-Grader: 87.75 · Арабика 100%", 205, 618);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 34px Inter, sans-serif";
  ctx.fillText("250 Г · ЦЕЛЬНОЕ ЗЕРНО", 170, 825);

  // Back Panel (Right half: 1024 .. 2048)
  ctx.fillStyle = "#1f140e";
  drawRoundedRect(ctx, 1120, 140, 808, 744, 28);
  ctx.fill();
  ctx.fillStyle = "#fde68a";
  ctx.font = "700 34px Inter, sans-serif";
  ctx.fillText("ГИД ПО ЗАВАРИВАНИЮ", 1180, 225);

  const guide = [
    "• Эспрессо: 18 г кофе → 38 г напитка за 28 сек (93°C)",
    "• Воронка V60: 15 г на 240 мл воды (95°C, 2:30 мин)",
    "• Турка: 10 г мелкого помола на 110 мл холодной воды",
    "",
    "КЛАПАН ДЕГАЗАЦИИ: сохраняет эфирные масла",
    "до 60 дней без потери крема и аромата.",
    "",
    "Ростерия ROAST LAB · Москва, Берсеневская наб., 6",
    "ГОСТ 32775-2014 · Дата обжарки: ВЧЕРА"
  ];
  guide.forEach((g, idx) => {
    ctx.fillStyle = idx === 8 ? "#fde68a" : "#f5efe6";
    ctx.font = (idx === 8 ? "700" : "500") + " 24px Inter, sans-serif";
    ctx.fillText(g, 1180, 295 + idx * 54);
  });

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function mountCoffeePack3D(container, initialLot) {
  const studio = createStudio(container, {
    exposure: 1.12,
    cameraPos: [0, 0.3, 4.15],
    minDist: 2.3,
    maxDist: 6.2,
    autoRotateSpeed: 1.25,
    rimColor: "#f59e0b",
    rimIntensity: 1.1
  });
  if (!studio) return null;

  const packGroup = new THREE.Group();
  studio.scene.add(packGroup);

  // Pillow-tapered stand-up craft pouch geometry
  const bagGeo = new THREE.BoxGeometry(1.45, 2.25, 0.72, 14, 18, 8);
  const pos = bagGeo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const normY = (y + 1.125) / 2.25; // 0 bottom -> 1 top
    // Narrow top seal pinch + gusseted wider belly near lower third
    const zPinch = normY > 0.86 ? (1 - (normY - 0.86) / 0.14) * 0.92 + 0.08 : 0.75 + Math.sin(normY * Math.PI) * 0.28;
    const xFlare = 1.0 - normY * 0.06;
    const pillow = Math.cos((x / 0.725) * 1.1) * 0.06 * Math.sin(normY * Math.PI);
    pos.setX(i, x * xFlare);
    pos.setZ(i, z * zPinch + Math.sign(z || 1) * pillow);
  }
  bagGeo.computeVertexNormals();

  // Assign crisp custom UVs so Front (+Z) shows Left half of texture and Back (-Z) shows Right half
  const uv = bagGeo.attributes.uv;
  const norm = bagGeo.attributes.normal;
  for (let i = 0; i < uv.count; i++) {
    const nz = norm.getZ(i);
    const u = uv.getX(i);
    if (nz >= 0) uv.setX(i, u * 0.5);
    else uv.setX(i, 0.5 + u * 0.5);
  }
  uv.needsUpdate = true;

  const packMat = new THREE.MeshStandardMaterial({
    map: makeCoffeePackTexture(initialLot || {}),
    roughness: 0.72,
    metalness: 0.06
  });
  const bagMesh = new THREE.Mesh(bagGeo, packMat);
  packGroup.add(bagMesh);

  // Degassing valve disc on top front
  const valve = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.09, 0.04, 24),
    new THREE.MeshStandardMaterial({ color: 0x1f140e, roughness: 0.4, metalness: 0.3 })
  );
  valve.rotation.x = Math.PI * 0.5;
  valve.position.set(0.32, 0.68, 0.28);
  packGroup.add(valve);

  studio.hideLoader();
  studio.onFrame((_, elapsed) => {
    packGroup.position.y = Math.sin(elapsed * 1.6) * 0.04;
  });

  return {
    setLot(lot) {
      if (packMat.map) packMat.map.dispose();
      packMat.map = makeCoffeePackTexture(lot);
      packMat.needsUpdate = true;
    },
    showBack() {
      studio.camera.position.set(0, 0.2, -4.15);
      studio.controls.target.set(0, 0, 0);
      studio.controls.autoRotate = false;
    },
    resetView() {
      studio.controls.autoRotate = true;
      studio.resetView();
    },
    zoomIn() { studio.zoom(0.84); },
    zoomOut() { studio.zoom(1.18); }
  };
}

export function mountCoffeeBeansPour(canvas) {
  if (!canvas || !canvas.getContext) return null;
  const ctx = canvas.getContext("2d");

  // Pre-render 3 shaded high-craft roasted Arabica bean sprites (NO flat circles!)
  function createBeanSprite(hueShift, scaleW) {
    const sp = document.createElement("canvas");
    sp.width = 64;
    sp.height = 64;
    const c = sp.getContext("2d");
    c.translate(32, 32);

    // Soft drop shadow
    c.shadowColor = "rgba(24, 12, 6, 0.38)";
    c.shadowBlur = 5;
    c.shadowOffsetY = 2;

    const grad = c.createRadialGradient(-7, -7, 3, 0, 0, 22);
    grad.addColorStop(0, hueShift === 0 ? "#854d27" : "#6f3c1e");
    grad.addColorStop(0.55, "#4a2511");
    grad.addColorStop(1, "#210e05");
    c.fillStyle = grad;
    c.beginPath();
    c.ellipse(0, 0, 17 * scaleW, 23, 0, 0, Math.PI * 2);
    c.fill();
    c.shadowBlur = 0;

    // Characteristic Arabica S-crease
    c.strokeStyle = "#160802";
    c.lineWidth = 2.6;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(0, -19);
    c.bezierCurveTo(4, -7, -4, 7, 0, 19);
    c.stroke();

    // Oil sheen highlight
    c.fillStyle = "rgba(255, 226, 190, 0.25)";
    c.beginPath();
    c.ellipse(-6, -8, 4, 8, -0.35, 0, Math.PI * 2);
    c.fill();
    return sp;
  }

  const sprites = [createBeanSprite(0, 1.0), createBeanSprite(1, 0.92), createBeanSprite(0, 1.08)];
  const beans = [];
  const floorHeight = [];

  function syncSize() {
    const w = canvas.clientWidth || 1000;
    const h = canvas.clientHeight || 540;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      const cols = Math.ceil(w / 24);
      floorHeight.length = cols;
      for (let i = 0; i < cols; i++) floorHeight[i] = h - 14;
    }
  }

  function spawnBean(startY) {
    const w = canvas.width || 900;
    const h = canvas.height || 540;
    const cx = w * 0.72 + (Math.random() - 0.5) * 180;
    beans.push({
      x: cx,
      y: startY !== undefined ? startY : -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 3.8,
      vy: 1.5 + Math.random() * 3.2,
      ang: Math.random() * Math.PI * 2,
      va: (Math.random() - 0.5) * 0.12,
      sc: 0.42 + Math.random() * 0.24,
      sp: sprites[Math.floor(Math.random() * sprites.length)],
      settled: false,
      h
    });
  }

  syncSize();
  for (let i = 0; i < 55; i++) spawnBean(-40 - i * 8);

  function frame() {
    syncSize();
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < beans.length; i++) {
      const b = beans[i];
      if (!b.settled) {
        b.vy += 0.34;
        b.x += b.vx;
        b.y += b.vy;
        b.ang += b.va;

        if (b.x < 16) { b.x = 16; b.vx *= -0.5; }
        if (b.x > w - 16) { b.x = w - 16; b.vx *= -0.5; }

        const col = Math.max(0, Math.min(floorHeight.length - 1, Math.floor(b.x / 24)));
        const limitY = floorHeight[col] || (h - 14);
        if (b.y >= limitY) {
          b.y = limitY;
          if (Math.abs(b.vy) > 2.4) {
            b.vy *= -0.28;
            b.vx *= 0.65;
          } else {
            b.settled = true;
            b.vy = 0;
            b.vx = 0;
            floorHeight[col] = Math.max(h * 0.62, limitY - 7);
          }
        }
      }
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(b.ang);
      const sz = 64 * b.sc;
      ctx.drawImage(b.sp, -sz * 0.5, -sz * 0.5, sz, sz);
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  return {
    pourBurst(count = 36) {
      if (beans.length > 210) {
        beans.splice(0, beans.length - 120);
        for (let i = 0; i < floorHeight.length; i++) floorHeight[i] = (canvas.height || 540) - 14;
      }
      for (let i = 0; i < count; i++) spawnBean(-18 - Math.random() * 190);
    },
    clear() {
      beans.length = 0;
      for (let i = 0; i < floorHeight.length; i++) floorHeight[i] = (canvas.height || 540) - 14;
    }
  };
}

/* ============================================================================
   4. AURA BOTANICA — Frosted Glass Serum Dropper Bottle (108 × 34 mm)
   ============================================================================ */
function makeSerumLabelTex(f) {
  const cvs = document.createElement("canvas");
  cvs.width = 1600;
  cvs.height = 800;
  const ctx = cvs.getContext("2d");
  ctx.fillStyle = "#faf5ef";
  ctx.fillRect(0, 0, 1600, 800);

  ctx.strokeStyle = "#5f7161";
  ctx.lineWidth = 5;
  ctx.strokeRect(36, 36, 1528, 728);

  // Front Panel
  ctx.fillStyle = "#272d28";
  ctx.textAlign = "center";
  ctx.font = "700 28px Georgia, serif";
  ctx.fillText("AURA BOTANICA", 420, 175);
  ctx.fillStyle = "#5f7161";
  ctx.font = "600 22px Inter, sans-serif";
  ctx.fillText("GRASSE × АЛТАЙ · ОРГАНИКА", 420, 225);

  ctx.fillStyle = "#182119";
  ctx.font = "700 54px Georgia, serif";
  ctx.fillText(f.name || "Сыворотка с розой", 420, 385);
  ctx.fillStyle = "#7c584e";
  ctx.font = "600 28px Inter, sans-serif";
  ctx.fillText(f.sub || "Сквалан + гиалурон · 30 мл", 420, 445);

  ctx.fillStyle = "#5f7161";
  ctx.font = "700 24px Inter, sans-serif";
  ctx.fillText("100% НАТУРАЛЬНО · ЧЕСТНЫЙ ЗНАК", 420, 625);

  // Back Panel
  ctx.textAlign = "left";
  ctx.fillStyle = "#272d28";
  ctx.font = "700 26px Inter, sans-serif";
  ctx.fillText("ПРИМЕНЕНИЕ И СОСТАВ (ГОСТ 31695)", 870, 180);
  ctx.font = "500 22px Inter, sans-serif";
  ctx.fillStyle = "#485249";
  const info = [
    "Нанести 2–3 капли на очищенную кожу",
    "лица и шеи утром и перед сном.",
    "",
    "Активные компоненты: холодный отжим",
    "алтайской облепихи, масло дамасской розы,",
    "церамиды NP, витамин C 12%.",
    "",
    "Сертифицировано в РФ · Объём: 30 мл"
  ];
  info.forEach((l, i) => ctx.fillText(l, 870, 250 + i * 44));

  const tex = new THREE.CanvasTexture(cvs);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function mountBottle3D(container, initialFormula) {
  const studio = createStudio(container, {
    exposure: 1.15,
    cameraPos: [0, 0.35, 3.9],
    minDist: 2.2,
    maxDist: 5.8,
    autoRotateSpeed: 1.3,
    rimColor: "#c98a7c",
    rimIntensity: 1.2
  });
  if (!studio) return null;

  const group = new THREE.Group();
  studio.scene.add(group);

  // Outer thick apothecary glass bottle
  const glassPts = [
    new THREE.Vector2(0, -1.0),
    new THREE.Vector2(0.5, -1.0),
    new THREE.Vector2(0.56, -0.92),
    new THREE.Vector2(0.56, 0.36),
    new THREE.Vector2(0.42, 0.56),
    new THREE.Vector2(0.24, 0.62),
    new THREE.Vector2(0.24, 0.85)
  ];
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.72,
    opacity: 1,
    transparent: true,
    roughness: 0.14,
    ior: 1.5,
    thickness: 0.65,
    clearcoat: 1.0
  });
  group.add(new THREE.Mesh(new THREE.LatheGeometry(glassPts, 64), glassMat));

  // Inner serum liquid core
  const liquidMat = new THREE.MeshStandardMaterial({
    color: initialFormula?.tint || 0xf4a582,
    roughness: 0.25,
    metalness: 0.1
  });
  const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 1.12, 48), liquidMat);
  liquid.position.y = -0.3;
  group.add(liquid);

  // Wrap-around cream botanical label
  const lblGeo = new THREE.CylinderGeometry(0.565, 0.565, 0.92, 64, 1, true);
  lblGeo.rotateY(-Math.PI * 0.5);
  const lblMat = new THREE.MeshStandardMaterial({
    map: makeSerumLabelTex(initialFormula || {}),
    roughness: 0.65
  });
  const lblMesh = new THREE.Mesh(lblGeo, lblMat);
  lblMesh.position.y = -0.25;
  group.add(lblMesh);

  // Ribbed dark cap collar + silicone pipette bulb
  const capMat = new THREE.MeshStandardMaterial({ color: 0x1d231e, roughness: 0.55, metalness: 0.15 });
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.30, 0.28, 36), capMat);
  collar.position.y = 0.84;
  group.add(collar);

  const bulb = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.34, 16, 24), capMat);
  bulb.position.y = 1.14;
  group.add(bulb);

  studio.hideLoader();
  studio.onFrame((_, elapsed) => {
    group.position.y = Math.sin(elapsed * 1.5) * 0.04;
  });

  return {
    setFormula(f) {
      liquidMat.color.set(f.tint || 0xf4a582);
      if (lblMat.map) lblMat.map.dispose();
      lblMat.map = makeSerumLabelTex(f);
      lblMat.needsUpdate = true;
    },
    showBack() {
      studio.camera.position.set(0, 0.2, -3.9);
      studio.controls.autoRotate = false;
    },
    resetView() { studio.controls.autoRotate = true; studio.resetView(); },
    zoomIn() { studio.zoom(0.84); },
    zoomOut() { studio.zoom(1.18); }
  };
}

/* ============================================================================
   5. VELVET & EMBER — Crystal Burgundy Wine Glass 3D (235 mm)
   ============================================================================ */
export function mountWineGlass3D(container, initialColor = "#7f1d1d") {
  const studio = createStudio(container, {
    exposure: 1.25,
    cameraPos: [0, 0.45, 4.1],
    minDist: 2.3,
    maxDist: 6.2,
    autoRotateSpeed: 1.15,
    rimColor: "#d4af7a",
    rimIntensity: 1.3
  });
  if (!studio) return null;

  const group = new THREE.Group();
  studio.scene.add(group);

  const pts = [
    new THREE.Vector2(0, -1.25),
    new THREE.Vector2(0.48, -1.25),
    new THREE.Vector2(0.46, -1.22),
    new THREE.Vector2(0.055, -1.16),
    new THREE.Vector2(0.042, -0.35),
    new THREE.Vector2(0.06, -0.2),
    new THREE.Vector2(0.56, 0.14),
    new THREE.Vector2(0.62, 0.56),
    new THREE.Vector2(0.46, 1.05),
    new THREE.Vector2(0.445, 1.05),
    new THREE.Vector2(0.59, 0.56),
    new THREE.Vector2(0.53, 0.16),
    new THREE.Vector2(0.04, -0.17),
    new THREE.Vector2(0, -0.17)
  ];
  const crystalMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 0.88,
    transparent: true,
    roughness: 0.05,
    ior: 1.54,
    thickness: 0.35,
    clearcoat: 1.0
  });
  group.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 64), crystalMat));

  const winePts = [
    new THREE.Vector2(0, -0.14),
    new THREE.Vector2(0.51, 0.16),
    new THREE.Vector2(0.55, 0.44),
    new THREE.Vector2(0, 0.44)
  ];
  const wineMat = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(initialColor),
    roughness: 0.08,
    metalness: 0.05,
    clearcoat: 1.0
  });
  const wineMesh = new THREE.Mesh(new THREE.LatheGeometry(winePts, 48), wineMat);
  group.add(wineMesh);

  studio.hideLoader();
  studio.onFrame((_, elapsed) => {
    wineMesh.rotation.z = Math.sin(elapsed * 2.0) * 0.025;
  });

  return {
    setWine(colorHex) {
      wineMat.color.set(colorHex);
      studio.rimLight.color.set(colorHex);
    },
    resetView() { studio.controls.autoRotate = true; studio.resetView(); },
    zoomIn() { studio.zoom(0.84); },
    zoomOut() { studio.zoom(1.18); }
  };
}

/* ============================================================================
   6. PULSE BANK — Beveled 3D Brushed-Metal Business Card (85.6 × 54 mm)
   ============================================================================ */
function makeCardTextures(alloy) {
  const W = 1024, H = 640;
  function build(isBack) {
    const cvs = document.createElement("canvas");
    cvs.width = W; cvs.height = H;
    const ctx = cvs.getContext("2d");

    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, alloy.c1);
    g.addColorStop(0.5, alloy.c2);
    g.addColorStop(1, alloy.c3);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Brushed metal micro-grain
    ctx.fillStyle = "rgba(255,255,255,0.035)";
    for (let y = 0; y < H; y += 3) ctx.fillRect(0, y, W, 1);

    if (!isBack) {
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 34px Unbounded, Inter, sans-serif";
      ctx.fillText("PULSE БИЗНЕС", 64, 96);

      ctx.fillStyle = alloy.accent || "#a3e635";
      ctx.font = "700 22px Inter, sans-serif";
      ctx.fillText(alloy.label || "МЕТАЛЛ · МИР ПРЕМИУМ", 64, 134);

      // Gold EMV chip
      drawRoundedRect(ctx, 68, 220, 118, 86, 14);
      const cg = ctx.createLinearGradient(68, 220, 186, 306);
      cg.addColorStop(0, "#fef08a");
      cg.addColorStop(1, "#ca8a04");
      ctx.fillStyle = cg;
      ctx.fill();
      ctx.strokeStyle = "rgba(0,0,0,0.45)";
      ctx.lineWidth = 2;
      ctx.strokeRect(98, 220, 58, 86);

      ctx.fillStyle = "#f8fafc";
      ctx.font = "700 44px JetBrains Mono, monospace";
      ctx.fillText("2200  7004  ••••  9014", 64, 430);

      ctx.font = "600 26px Inter, sans-serif";
      ctx.fillStyle = "rgba(255,255,255,0.82)";
      ctx.fillText("ООО «ВАША КОМПАНИЯ»", 64, 545);
      ctx.fillText("11/30", 590, 545);
      ctx.fillStyle = alloy.accent || "#a3e635";
      ctx.font = "900 40px Inter, sans-serif";
      ctx.fillText("МИР", 850, 550);
    } else {
      ctx.fillStyle = "#06080c";
      ctx.fillRect(0, 84, W, 104);

      ctx.fillStyle = "rgba(255,255,255,0.88)";
      ctx.fillRect(64, 240, 620, 76);
      ctx.fillStyle = "#0f172a";
      ctx.font = "700 32px monospace";
      ctx.fillText("CVV: 842", 525, 290);

      ctx.fillStyle = "#cbd5e1";
      ctx.font = "600 24px Inter, sans-serif";
      ctx.fillText("Круглосуточный консьерж для ИП и ООО", 64, 420);
      ctx.fillStyle = alloy.accent || "#a3e635";
      ctx.font = "700 32px Inter, sans-serif";
      ctx.fillText("8 800 555-35-00 · pulse-bank.ru", 64, 472);
    }

    const t = new THREE.CanvasTexture(cvs);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }
  return { front: build(false), back: build(true) };
}

export function mountCard3D(container, initialAlloy) {
  const studio = createStudio(container, {
    exposure: 1.2,
    cameraPos: [0, 0.2, 4.15],
    minDist: 2.3,
    maxDist: 6.0,
    autoRotate: false,
    rimColor: "#a3e635",
    rimIntensity: 1.3
  });
  if (!studio) return null;

  const group = new THREE.Group();
  studio.scene.add(group);

  // Thin beveled brushed metal core (85.6:54 aspect -> 2.56 : 1.62)
  const w = 2.56, h = 1.62, r = 0.14;
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2 + r, -h / 2);
  shape.lineTo(w / 2 - r, -h / 2);
  shape.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  shape.lineTo(w / 2, h / 2 - r);
  shape.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  shape.lineTo(-w / 2 + r, h / 2);
  shape.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  shape.lineTo(-w / 2, -h / 2 + r);
  shape.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);

  const edgeGeo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.036,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2
  });
  edgeGeo.center();
  const metalEdgeMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.92, roughness: 0.2 });
  group.add(new THREE.Mesh(edgeGeo, metalEdgeMat));

  const texSet = makeCardTextures(initialAlloy);
  const frontMat = new THREE.MeshStandardMaterial({ map: texSet.front, metalness: 0.72, roughness: 0.28 });
  const backMat = new THREE.MeshStandardMaterial({ map: texSet.back, metalness: 0.72, roughness: 0.28 });

  const faceGeo = new THREE.PlaneGeometry(w - 0.02, h - 0.02);
  const frontPlane = new THREE.Mesh(faceGeo, frontMat);
  frontPlane.position.z = 0.027;
  group.add(frontPlane);

  const backPlane = new THREE.Mesh(faceGeo, backMat);
  backPlane.rotation.y = Math.PI;
  backPlane.position.z = -0.027;
  group.add(backPlane);

  studio.hideLoader();
  let targetFlip = 0;
  let curFlip = 0;

  studio.onFrame((dt, elapsed, dragging) => {
    curFlip += (targetFlip - curFlip) * Math.min(1, dt * 6);
    if (!dragging) {
      group.rotation.y = curFlip + Math.sin(elapsed * 0.9) * 0.18;
      group.rotation.x = Math.cos(elapsed * 0.7) * 0.06;
    } else {
      group.rotation.y = curFlip;
    }
  });

  return {
    setAlloy(alloy) {
      if (frontMat.map) frontMat.map.dispose();
      if (backMat.map) backMat.map.dispose();
      const next = makeCardTextures(alloy);
      frontMat.map = next.front;
      backMat.map = next.back;
      frontMat.needsUpdate = backMat.needsUpdate = true;
      studio.rimLight.color.set(alloy.accent || "#a3e635");
    },
    flip180() { targetFlip = targetFlip === 0 ? Math.PI : 0; },
    resetView() { targetFlip = 0; studio.resetView(); },
    zoomIn() { studio.zoom(0.84); },
    zoomOut() { studio.zoom(1.18); }
  };
}

/* ============================================================================
   7. KAGE STUDIO — Handcrafted Black & Gold Kintsugi Raku Matcha Bowl (125 × 78 mm)
   ============================================================================ */
function makeKintsugiTex() {
  const cvs = document.createElement("canvas");
  cvs.width = 1024; cvs.height = 512;
  const ctx = cvs.getContext("2d");
  ctx.fillStyle = "#17171c";
  ctx.fillRect(0, 0, 1024, 512);

  const rand = makeSeededRand(1188);
  for (let i = 0; i < 6000; i++) {
    ctx.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.28)";
    ctx.fillRect(rand() * 1024, rand() * 512, 3, 3);
  }
  // Kintsugi gold veins
  ctx.strokeStyle = "#f59e0b";
  ctx.lineWidth = 3.5;
  ctx.shadowColor = "#fbbf24";
  ctx.shadowBlur = 8;
  for (let b = 0; b < 5; b++) {
    ctx.beginPath();
    let x = 120 + b * 200;
    let y = 0;
    ctx.moveTo(x, y);
    for (let s = 1; s <= 10; s++) {
      x += (rand() - 0.5) * 70;
      y = (s / 10) * 512;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const t = new THREE.CanvasTexture(cvs);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function mountMatchaBowl3D(container) {
  const studio = createStudio(container, {
    exposure: 1.2,
    cameraPos: [0, 1.35, 3.0],
    minDist: 1.8,
    maxDist: 5.0,
    autoRotateSpeed: 1.1,
    rimColor: "#dc2626",
    rimIntensity: 1.4
  });
  if (!studio) return null;

  const group = new THREE.Group();
  studio.scene.add(group);

  const pts = [
    new THREE.Vector2(0, -0.52),
    new THREE.Vector2(0.42, -0.52),
    new THREE.Vector2(0.44, -0.42),
    new THREE.Vector2(0.74, -0.22),
    new THREE.Vector2(0.95, 0.25),
    new THREE.Vector2(0.98, 0.52),
    new THREE.Vector2(0.92, 0.52),
    new THREE.Vector2(0.86, 0.22),
    new THREE.Vector2(0.62, -0.18),
    new THREE.Vector2(0, -0.28)
  ];
  const rakuMat = new THREE.MeshStandardMaterial({
    map: makeKintsugiTex(),
    roughness: 0.42,
    metalness: 0.28
  });
  group.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 64), rakuMat));

  // Ceremonial Matcha froth disc inside
  const matcha = new THREE.Mesh(
    new THREE.CircleGeometry(0.84, 48),
    new THREE.MeshStandardMaterial({ color: 0x4d7c0f, roughness: 0.78 })
  );
  matcha.rotation.x = -Math.PI * 0.5;
  matcha.position.y = 0.26;
  group.add(matcha);

  studio.hideLoader();
  return {
    setChapterColor(hex) { studio.rimLight.color.set(hex); },
    resetView() { studio.controls.autoRotate = true; studio.resetView(); },
    zoomIn() { studio.zoom(0.84); },
    zoomOut() { studio.zoom(1.18); }
  };
}

/* ============================================================================
   8. SOLIS EXPEDITIONS — Interactive 3D Globe with Glowing Russian Routes
   ============================================================================ */
function latLonToVec3(lat, lon, r) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -r * Math.sin(phi) * Math.cos(theta),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta)
  );
}

export function mountGlobe3D(container) {
  const studio = createStudio(container, {
    exposure: 1.15,
    cameraPos: [-0.9, 1.8, -2.5], // Looking toward Eurasia
    minDist: 2.1,
    maxDist: 5.5,
    autoRotateSpeed: 0.45,
    rimColor: "#f59e0b",
    rimIntensity: 1.4
  });
  if (!studio) return null;

  const globeGroup = new THREE.Group();
  studio.scene.add(globeGroup);

  const gCvs = document.createElement("canvas");
  gCvs.width = 1024; gCvs.height = 512;
  const gCtx = gCvs.getContext("2d");
  gCtx.fillStyle = "#08141e";
  gCtx.fillRect(0, 0, 1024, 512);
  gCtx.strokeStyle = "rgba(245, 158, 11, 0.22)";
  gCtx.lineWidth = 1.5;
  for (let x = 0; x <= 1024; x += 42) { gCtx.beginPath(); gCtx.moveTo(x, 0); gCtx.lineTo(x, 512); gCtx.stroke(); }
  for (let y = 0; y <= 512; y += 42) { gCtx.beginPath(); gCtx.moveTo(0, y); gCtx.lineTo(1024, y); gCtx.stroke(); }

  // Stylized Eurasia/Russia silhouette highlight so routes feel anchored
  gCtx.fillStyle = "rgba(56, 189, 248, 0.14)";
  gCtx.beginPath();
  gCtx.ellipse(690, 145, 220, 72, -0.1, 0, Math.PI * 2);
  gCtx.fill();

  const globeTex = new THREE.CanvasTexture(gCvs);
  globeTex.colorSpace = THREE.SRGBColorSpace;

  const earth = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 64, 64),
    new THREE.MeshStandardMaterial({ map: globeTex, roughness: 0.55, metalness: 0.25 })
  );
  globeGroup.add(earth);

  const moscow = latLonToVec3(55.75, 37.62, 1.31);
  const DESTS = {
    kamchatka: { lat: 53.02, lon: 158.65, col: 0xf59e0b },
    altai: { lat: 51.95, lon: 85.96, col: 0x38bdf8 },
    baikal: { lat: 53.19, lon: 107.34, col: 0xa3e635 }
  };

  Object.entries(DESTS).forEach(([k, d]) => {
    const end = latLonToVec3(d.lat, d.lon, 1.31);
    const mid = moscow.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(1.68);
    const curve = new THREE.QuadraticBezierCurve3(moscow, mid, end);
    const arc = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 36, 0.014, 8, false),
      new THREE.MeshBasicMaterial({ color: d.col })
    );
    globeGroup.add(arc);

    const pin = new THREE.Mesh(
      new THREE.SphereGeometry(0.042, 16, 16),
      new THREE.MeshBasicMaterial({ color: d.col })
    );
    pin.position.copy(end);
    globeGroup.add(pin);
  });

  const mPin = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 16), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  mPin.position.copy(moscow);
  globeGroup.add(mPin);

  studio.hideLoader();
  let targetCamPos = null;
  studio.onFrame((dt, _, dragging) => {
    if (targetCamPos && !dragging) {
      studio.camera.position.lerp(targetCamPos, Math.min(1, dt * 3));
      if (studio.camera.position.distanceTo(targetCamPos) < 0.05) targetCamPos = null;
    }
  });

  return {
    focusRegion(key) {
      const d = DESTS[key] || DESTS.kamchatka;
      const p = latLonToVec3(d.lat, d.lon, 3.15);
      targetCamPos = p;
      studio.controls.autoRotate = false;
    },
    resetView() {
      targetCamPos = null;
      studio.controls.autoRotate = true;
      studio.resetView();
    },
    zoomIn() { studio.zoom(0.84); },
    zoomOut() { studio.zoom(1.18); }
  };
}

/* ============================================================================
   9. GENERIC KHRONOS GLB SHOWCASE (DamagedHelmet, SunglassesKhronos, SheenChair)
   ============================================================================ */
export function mountGLBShowcase(container, glbUrl, opts = {}) {
  const studio = createStudio(container, {
    exposure: opts.exposure || 1.18,
    cameraPos: opts.cameraPos || [0, 0.35, 3.6],
    minDist: opts.minDist || 1.7,
    maxDist: opts.maxDist || 6.5,
    autoRotateSpeed: opts.autoRotateSpeed || 1.25,
    rimColor: opts.rimColor || "#f59e0b",
    rimIntensity: opts.rimIntensity || 1.5
  });
  if (!studio) return null;

  let loaded = false;
  let rootObj = null;
  let targetScale = opts.scale || 2.15;

  function loadNow() {
    if (loaded) return;
    loaded = true;
    const loader = new GLTFLoader();
    loader.load(glbUrl, (gltf) => {
      rootObj = gltf.scene;
      const box = new THREE.Box3().setFromObject(rootObj);
      const size = new THREE.Vector3();
      box.getSize(size);
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = targetScale / maxDim;
      rootObj.scale.setScalar(scale);

      const box2 = new THREE.Box3().setFromObject(rootObj);
      const center = new THREE.Vector3();
      box2.getCenter(center);
      rootObj.position.sub(center);

      studio.scene.add(rootObj);
      studio.hideLoader();
    }, undefined, () => {
      studio.hideLoader();
    });
  }

  if (opts.lazy && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        loadNow();
        io.disconnect();
      }
    }, { rootMargin: "160px" });
    io.observe(container);
  } else {
    loadNow();
  }

  studio.onFrame((_, elapsed) => {
    if (rootObj && opts.float !== false) {
      rootObj.position.y += Math.sin(elapsed * 1.5) * 0.0008;
    }
  });

  return {
    setLighting(rimHex, keyHex) {
      if (rimHex) studio.rimLight.color.set(rimHex);
      if (keyHex) studio.keyLight.color.set(keyHex);
    },
    resetView() { studio.controls.autoRotate = true; studio.resetView(); },
    zoomIn() { studio.zoom(0.84); },
    zoomOut() { studio.zoom(1.18); }
  };
}

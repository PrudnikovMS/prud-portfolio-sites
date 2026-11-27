/* PRUD Studio — Interactive Three.js 3D WebGL Engine (All 15 Showcase Scenes) */
(function () {
  function createStage(container, opts) {
    if (!container || typeof THREE === "undefined") return null;
    opts = opts || {};

    container.style.position = "relative";
    container.style.overflow = "hidden";
    if (!container.style.height) {
      container.style.height = (opts.height || 390) + "px";
    }

    var width = container.clientWidth || 520;
    var height = Math.min(container.clientHeight || 390, 640);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(opts.fov || 44, width / height, 0.1, 200);
    camera.position.set(opts.camX || 0, opts.camY || 1.6, opts.camZ || 5.4);
    camera.lookAt(0, opts.lookY || 0, 0);

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    var hud = document.createElement("div");
    hud.className = "stage-3d__hud";
    hud.textContent = opts.hud || "⟳ 3D · Крутите мышью 360°";
    container.appendChild(hud);

    var root = new THREE.Group();
    scene.add(root);

    // Base studio lighting
    scene.add(new THREE.AmbientLight(0xffffff, opts.ambient || 0.72));
    var key = new THREE.DirectionalLight(0xffffff, opts.key || 1.35);
    key.position.set(5, 8, 6);
    scene.add(key);
    var rim = new THREE.DirectionalLight(opts.rimColor || 0x38bdf8, opts.rim || 0.75);
    rim.position.set(-6, 3, -5);
    scene.add(rim);

    // Drag-to-orbit with inertia
    var dragging = false;
    var lastX = 0, lastY = 0;
    var targetRotY = opts.initRotY || -0.45;
    var targetRotX = opts.initRotX || 0.14;
    var autoSpin = opts.autoSpin !== undefined ? opts.autoSpin : 0.0045;
    var minX = opts.minX !== undefined ? opts.minX : -0.45;
    var maxX = opts.maxX !== undefined ? opts.maxX : 0.65;

    renderer.domElement.addEventListener("pointerdown", function (e) {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    });
    renderer.domElement.addEventListener("pointermove", function (e) {
      if (!dragging) return;
      targetRotY += (e.clientX - lastX) * 0.01;
      targetRotX = Math.max(minX, Math.min(maxX, targetRotX + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    });
    function endDrag() { dragging = false; }
    renderer.domElement.addEventListener("pointerup", endDrag);
    renderer.domElement.addEventListener("pointercancel", endDrag);

    var visible = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
      }, { threshold: 0.05 }).observe(container);
    }

    var lastW = width, lastH = height;
    function resize() {
      var w = container.clientWidth;
      var h = Math.min(container.clientHeight || 390, 640);
      if (!w || !h) return;
      if (Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < 2) return;
      lastW = w;
      lastH = h;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    }
    if ("ResizeObserver" in window) {
      new ResizeObserver(resize).observe(container);
    } else {
      window.addEventListener("resize", resize);
    }

    var clock = new THREE.Clock();
    var tickFn = null;

    function loop() {
      requestAnimationFrame(loop);
      if (!visible) return;
      var dt = Math.min(clock.getDelta(), 0.05);
      var elapsed = clock.elapsedTime;
      if (!dragging) targetRotY += autoSpin * dt * 60;
      root.rotation.y += (targetRotY - root.rotation.y) * 0.1;
      root.rotation.x += (targetRotX - root.rotation.x) * 0.1;
      if (tickFn) tickFn(dt, elapsed);
      renderer.render(scene, camera);
    }
    requestAnimationFrame(loop);

    return {
      scene: scene,
      camera: camera,
      root: root,
      hud: hud,
      setTick: function (fn) { tickFn = fn; },
      setAutoSpin: function (v) { autoSpin = v; },
      setTargetRot: function (rx, ry) { targetRotX = rx; targetRotY = ry; }
    };
  }

  /* 06 — VOLT MOTORS: Driving 3D Sports EV on Moving Highway */
  function drivingCar(el) {
    var st = createStage(el, { camX: 0, camY: 2.1, camZ: 6.4, lookY: 0.35, initRotY: -0.62, initRotX: 0.06, autoSpin: 0, fov: 46, rimColor: 0xff3b1d, hud: "⟳ 3D Трек · Авто едет в реальном времени · Крутите камеру 360°" });
    if (!st) return null;

    var car = new THREE.Group();
    st.root.add(car);

    var paintMat = new THREE.MeshStandardMaterial({ color: 0xff3b1d, metalness: 0.78, roughness: 0.22 });
    var darkMat = new THREE.MeshStandardMaterial({ color: 0x16161b, metalness: 0.6, roughness: 0.45 });
    var glassMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.95, roughness: 0.08 });
    var headMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    var tailMat = new THREE.MeshBasicMaterial({ color: 0xff2222 });

    // Lower chassis + sculpted hood
    var body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.46, 4.35), paintMat);
    body.position.y = 0.56;
    car.add(body);

    var nose = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.24, 1.25), paintMat);
    nose.position.set(0, 0.66, 1.45);
    nose.rotation.x = 0.14;
    car.add(nose);

    var cabin = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.46, 2.05), glassMat);
    cabin.position.set(0, 0.95, -0.15);
    car.add(cabin);

    var roof = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.08, 1.35), paintMat);
    roof.position.set(0, 1.19, -0.2);
    car.add(roof);

    // Rear spoiler
    var wing = new THREE.Mesh(new THREE.BoxGeometry(1.86, 0.06, 0.32), darkMat);
    wing.position.set(0, 1.0, -2.02);
    car.add(wing);

    // Headlights & Taillight bar
    var hl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.08), headMat);
    hl.position.set(-0.62, 0.62, 2.18);
    var hr = hl.clone(); hr.position.x = 0.62;
    car.add(hl, hr);

    var tailBar = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.08, 0.08), tailMat);
    tailBar.position.set(0, 0.72, -2.18);
    car.add(tailBar);

    // Headlight ground beams
    var beamGeo = new THREE.ConeGeometry(0.85, 3.8, 16, 1, true);
    var beamMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.14, side: THREE.DoubleSide });
    var bl = new THREE.Mesh(beamGeo, beamMat);
    bl.rotation.x = -Math.PI / 2;
    bl.position.set(-0.58, 0.52, 4.1);
    var br = bl.clone(); br.position.x = 0.58;
    car.add(bl, br);

    // 4 Spinning Wheels with alloy spokes
    var wheels = [];
    var wPos = [[-0.96, 0.38, 1.35], [0.96, 0.38, 1.35], [-0.96, 0.38, -1.38], [0.96, 0.38, -1.38]];
    var tireMat = new THREE.MeshStandardMaterial({ color: 0x111113, roughness: 0.8 });
    var rimMat = new THREE.MeshStandardMaterial({ color: 0xe4e4e7, metalness: 0.9, roughness: 0.2 });
    wPos.forEach(function (p) {
      var wg = new THREE.Group();
      wg.position.set(p[0], p[1], p[2]);
      var tire = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.28, 22), tireMat);
      tire.rotation.z = Math.PI / 2;
      wg.add(tire);
      var rim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.3, 12), rimMat);
      rim.rotation.z = Math.PI / 2;
      wg.add(rim);
      var spoke = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.44, 0.06), darkMat);
      wg.add(spoke);
      var spoke2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.44), darkMat);
      wg.add(spoke2);
      car.add(wg);
      wheels.push(wg);
    });

    // Moving Road + Dashed Stripes + Passing Arches
    var road = new THREE.Mesh(new THREE.PlaneGeometry(7.2, 44), new THREE.MeshStandardMaterial({ color: 0x101014, roughness: 0.9 }));
    road.rotation.x = -Math.PI / 2;
    st.root.add(road);

    var stripes = [];
    var stripeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    for (var i = 0; i < 12; i++) {
      var s = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.02, 1.4), stripeMat);
      s.position.set(0, 0.02, -20 + i * 3.8);
      st.root.add(s);
      stripes.push(s);
    }

    var arches = [];
    var archMat = new THREE.MeshBasicMaterial({ color: 0xff3b1d, transparent: true, opacity: 0.45 });
    for (var a = 0; a < 4; a++) {
      var arch = new THREE.Mesh(new THREE.TorusGeometry(3.8, 0.035, 8, 32, Math.PI), archMat);
      arch.position.set(0, 0, -18 + a * 11);
      st.root.add(arch);
      arches.push(arch);
    }

    var speedKmh = 140;
    var boostTimer = 0;
    var lightsOn = true;

    st.setTick(function (dt, t) {
      var activeSpeed = boostTimer > 0 ? Math.min(320, speedKmh + 140) : speedKmh;
      if (boostTimer > 0) boostTimer = Math.max(0, boostTimer - dt);
      var worldSpeed = activeSpeed * 0.14;

      wheels.forEach(function (w) { w.rotation.x += worldSpeed * dt * 1.4; });
      car.position.y = Math.sin(t * (6 + activeSpeed * 0.05)) * 0.012;
      car.rotation.x = boostTimer > 0 ? -0.04 : 0;

      stripes.forEach(function (s) {
        s.position.z -= worldSpeed * dt;
        if (s.position.z < -22) s.position.z += 45.6;
      });
      arches.forEach(function (ar) {
        ar.position.z -= worldSpeed * dt;
        if (ar.position.z < -20) ar.position.z += 44;
      });

      var targetFov = boostTimer > 0 ? 58 : 46 + (activeSpeed / 310) * 6;
      st.camera.fov += (targetFov - st.camera.fov) * 0.1;
      st.camera.updateProjectionMatrix();
    });

    return {
      setColor: function (hex) { paintMat.color.set(hex); archMat.color.set(hex); },
      setSpeed: function (kmh) { speedKmh = kmh; },
      launchBoost: function () { boostTimer = 2.4; },
      toggleLights: function () {
        lightsOn = !lightsOn;
        bl.visible = lightsOn;
        br.visible = lightsOn;
        headMat.color.set(lightsOn ? 0xffffff : 0x333333);
        return lightsOn;
      }
    };
  }

  /* 11 — MONO STUDIO: 3D Virtual Try-On Human Model */
  function tryOnModel(el) {
    var st = createStage(el, { camX: 0, camY: 0.35, camZ: 5.0, lookY: 0, initRotY: -0.35, initRotX: 0.05, autoSpin: 0.005, fov: 42, rimColor: 0xffffff, hud: "⟳ 3D Примерочная · Крутите манекен 360°" });
    if (!st) return null;

    var man = new THREE.Group();
    man.position.y = -1.25;
    st.root.add(man);

    // Runway plinth
    var plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.2, 0.14, 36), new THREE.MeshStandardMaterial({ color: 0x18181b, metalness: 0.4, roughness: 0.4 }));
    plinth.position.y = -0.07;
    man.add(plinth);

    var skinMat = new THREE.MeshStandardMaterial({ color: 0xd6d3d1, roughness: 0.55, metalness: 0.08 });
    var baseUnderMat = new THREE.MeshStandardMaterial({ color: 0x52525b, roughness: 0.75 });

    // Human anatomy
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 24, 24), skinMat);
    head.position.y = 2.46;
    man.add(head);

    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.18, 16), skinMat);
    neck.position.y = 2.22;
    man.add(neck);

    var torso = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.22, 0.78, 20), baseUnderMat);
    torso.position.y = 1.78;
    man.add(torso);

    [-0.36, 0.36].forEach(function (x) {
      var arm = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.05, 0.76, 14), skinMat);
      arm.position.set(x, 1.72, 0);
      arm.rotation.z = x < 0 ? 0.1 : -0.1;
      man.add(arm);
    });

    [-0.13, 0.13].forEach(function (x) {
      var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.065, 1.15, 16), skinMat);
      leg.position.set(x, 0.75, 0);
      man.add(leg);
    });

    // Garment Layers
    var fabricMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.78, metalness: 0.06 });
    var pantsMat = new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.85 });
    var bagMat = new THREE.MeshStandardMaterial({ color: 0x09090b, roughness: 0.4, metalness: 0.35 });

    // 1. Oversize Trench
    var trenchGroup = new THREE.Group();
    var tBody = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.44, 1.38, 22), fabricMat);
    tBody.position.y = 1.48;
    trenchGroup.add(tBody);
    [-0.38, 0.38].forEach(function (x) {
      var sl = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.075, 0.78, 14), fabricMat);
      sl.position.set(x, 1.72, 0);
      sl.rotation.z = x < 0 ? 0.11 : -0.11;
      trenchGroup.add(sl);
    });
    var collar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.045, 10, 24), fabricMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 2.15;
    trenchGroup.add(collar);
    man.add(trenchGroup);

    // 2. Heavy Box Hoodie
    var hoodieGroup = new THREE.Group();
    var hBody = new THREE.Mesh(new THREE.CylinderGeometry(0.33, 0.31, 0.82, 22), fabricMat);
    hBody.position.y = 1.78;
    hoodieGroup.add(hBody);
    var hood = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 16, 0, Math.PI * 2, 0, Math.PI * 0.65), fabricMat);
    hood.position.set(0, 2.24, -0.08);
    hood.rotation.x = -0.35;
    hoodieGroup.add(hood);
    [-0.38, 0.38].forEach(function (x) {
      var sl = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.078, 0.78, 14), fabricMat);
      sl.position.set(x, 1.72, 0);
      sl.rotation.z = x < 0 ? 0.11 : -0.11;
      hoodieGroup.add(sl);
    });
    hoodieGroup.visible = false;
    man.add(hoodieGroup);

    // 3. Cropped Tech Jacket
    var jacketGroup = new THREE.Group();
    var jBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.66, 22), fabricMat);
    jBody.position.y = 1.85;
    jacketGroup.add(jBody);
    [-0.37, 0.37].forEach(function (x) {
      var sl = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.068, 0.74, 14), fabricMat);
      sl.position.set(x, 1.74, 0);
      sl.rotation.z = x < 0 ? 0.11 : -0.11;
      jacketGroup.add(sl);
    });
    jacketGroup.visible = false;
    man.add(jacketGroup);

    // 4. Wide Tailored Trousers
    var trousersGroup = new THREE.Group();
    [-0.14, 0.14].forEach(function (x) {
      var leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 1.24, 16), pantsMat);
      leg.position.set(x, 0.76, 0);
      trousersGroup.add(leg);
    });
    man.add(trousersGroup);

    // 5. Tech Crossbody Bag
    var bagGroup = new THREE.Group();
    var strap = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.025, 8, 32), bagMat);
    strap.position.set(0, 1.76, 0);
    strap.rotation.set(0.3, 0, -0.75);
    bagGroup.add(strap);
    var pouch = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.1), bagMat);
    pouch.position.set(0.14, 1.56, 0.26);
    pouch.rotation.z = 0.25;
    bagGroup.add(pouch);
    man.add(bagGroup);

    return {
      setTop: function (type) {
        trenchGroup.visible = type === "trench";
        hoodieGroup.visible = type === "hoodie";
        jacketGroup.visible = type === "jacket";
      },
      setBottom: function (on) { trousersGroup.visible = !!on; },
      setBag: function (on) { bagGroup.visible = !!on; },
      setColor: function (hex) { fabricMat.color.set(hex); },
      setSize: function (sz) {
        var s = sz === "S" ? 0.95 : sz === "L" ? 1.05 : sz === "XL" ? 1.1 : 1.0;
        trenchGroup.scale.set(s, 1, s);
        hoodieGroup.scale.set(s, 1, s);
        jacketGroup.scale.set(s, 1, s);
      }
    };
  }

  /* 07 — AURA BOTANICA: 3D Rotating Glass Serum Bottle */
  function cosmeticsBottle(el) {
    var st = createStage(el, { camX: 0, camY: 0.7, camZ: 4.3, lookY: 0.2, initRotY: 0.3, initRotX: 0.12, autoSpin: 0.008, rimColor: 0xc98a7c, hud: "⟳ 3D Флакон · Крутите мышью 360°" });
    if (!st) return null;

    var bottle = new THREE.Group();
    st.root.add(bottle);

    var glassMat = new THREE.MeshPhysicalMaterial({ color: 0xfef3c7, transparent: true, opacity: 0.45, roughness: 0.1, metalness: 0.05 });
    var liqMat = new THREE.MeshStandardMaterial({ color: 0xc98a7c, roughness: 0.2, metalness: 0.1 });
    var capMat = new THREE.MeshStandardMaterial({ color: 0x272d28, roughness: 0.35, metalness: 0.5 });
    var goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af7a, roughness: 0.25, metalness: 0.85 });

    var outer = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.68, 1.75, 32), glassMat);
    outer.position.y = -0.1;
    bottle.add(outer);

    var liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.58, 1.38, 28), liqMat);
    liquid.position.y = -0.22;
    bottle.add(liquid);

    var collar = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.28, 24), goldMat);
    collar.position.y = 0.92;
    bottle.add(collar);

    var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.5, 20), capMat);
    cap.position.y = 1.28;
    bottle.add(cap);

    var drops = [];
    for (var i = 0; i < 6; i++) {
      var d = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 14), liqMat);
      bottle.add(d);
      drops.push(d);
    }

    st.setTick(function (dt, t) {
      drops.forEach(function (d, i) {
        var ang = t * 1.1 + i * 1.05;
        d.position.set(Math.cos(ang) * 1.15, Math.sin(t * 1.5 + i) * 0.55, Math.sin(ang) * 1.15);
      });
    });

    return {
      setProduct: function (hex) { liqMat.color.set(hex); }
    };
  }

  /* 02 — KURO ARCH: 3D Cantilevered Architectural Villa */
  function archVilla(el) {
    var st = createStage(el, { camX: 0, camY: 2.3, camZ: 5.8, lookY: 0.3, initRotY: -0.65, initRotX: 0.22, autoSpin: 0.004, rimColor: 0xb85d3b, hud: "⟳ 3D Макет виллы · Крутите 360°" });
    if (!st) return null;

    var concreteMat = new THREE.MeshStandardMaterial({ color: 0xe7dfd1, roughness: 0.85 });
    var woodMat = new THREE.MeshStandardMaterial({ color: 0xb85d3b, roughness: 0.65 });
    var glassMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, emissive: 0x000000 });
    var poolMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.15, metalness: 0.2 });

    var base = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.22, 3.4), new THREE.MeshStandardMaterial({ color: 0x4b5340, roughness: 0.95 }));
    base.position.y = -0.1;
    st.root.add(base);

    var fl1 = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.75, 2.0), concreteMat);
    fl1.position.set(-0.3, 0.38, -0.35);
    st.root.add(fl1);

    var fl2 = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.7, 1.55), woodMat);
    fl2.position.set(0.55, 1.1, 0.15);
    st.root.add(fl2);

    var win = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.56, 1.6), glassMat);
    win.position.set(0.55, 1.08, 0.18);
    st.root.add(win);

    var pool = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.14, 1.1), poolMat);
    pool.position.set(-0.8, 0.06, 0.95);
    st.root.add(pool);

    var mats = [concreteMat, woodMat];
    return {
      setNight: function (night) {
        glassMat.emissive.set(night ? 0xf59e0b : 0x000000);
        glassMat.emissiveIntensity = night ? 0.9 : 0;
      },
      setWireframe: function (wf) {
        mats.forEach(function (m) { m.wireframe = !!wf; });
      }
    };
  }

  /* 03 — VELVET & EMBER: 3D Wine Bottle, Crystal Glass & Embers */
  function wineBar(el) {
    var st = createStage(el, { camX: 0, camY: 1.0, camZ: 4.5, lookY: 0.35, initRotY: -0.3, initRotX: 0.1, autoSpin: 0.006, rimColor: 0xd4af7a, hud: "⟳ 3D Винный сет · Крутите 360°" });
    if (!st) return null;

    var bottleMat = new THREE.MeshStandardMaterial({ color: 0x1a2617, roughness: 0.2, metalness: 0.3 });
    var goldMat = new THREE.MeshStandardMaterial({ color: 0xd4af7a, roughness: 0.3, metalness: 0.8 });
    var wineMat = new THREE.MeshStandardMaterial({ color: 0x6e2230, roughness: 0.15 });
    var crystalMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.38, roughness: 0.05 });

    var bBody = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1.5, 26), bottleMat);
    bBody.position.set(-0.6, 0.1, 0);
    st.root.add(bBody);
    var bNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.75, 20), bottleMat);
    bNeck.position.set(-0.6, 1.18, 0);
    st.root.add(bNeck);
    var label = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.55, 24), goldMat);
    label.position.set(-0.6, 0.15, 0);
    st.root.add(label);

    // Wine glass
    var gFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.3, 0.05, 24), crystalMat);
    gFoot.position.set(0.75, -0.62, 0.2);
    var gStem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.75, 14), crystalMat);
    gStem.position.set(0.75, -0.22, 0.2);
    var gBowl = new THREE.Mesh(new THREE.SphereGeometry(0.38, 24, 20, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.65), crystalMat);
    gBowl.position.set(0.75, 0.42, 0.2);
    var gWine = new THREE.Mesh(new THREE.SphereGeometry(0.32, 20, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), wineMat);
    gWine.position.set(0.75, 0.4, 0.2);
    st.root.add(gFoot, gStem, gBowl, gWine);

    var embers = [];
    var embMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    for (var i = 0; i < 14; i++) {
      var em = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), embMat);
      em.position.set((Math.random() - 0.5) * 3, Math.random() * 2 - 0.6, (Math.random() - 0.5) * 2);
      st.root.add(em);
      embers.push(em);
    }

    st.setTick(function (dt) {
      embers.forEach(function (e) {
        e.position.y += dt * 0.6;
        if (e.position.y > 1.8) e.position.y = -0.8;
      });
    });

    return {
      setWine: function (hex) { wineMat.color.set(hex); }
    };
  }

  /* 04 — PULSE BANK: Two-Sided 3D Metal Bank Card */
  function metalCard(el) {
    var st = createStage(el, { camX: 0, camY: 0.4, camZ: 4.5, lookY: 0, initRotY: -0.35, initRotX: 0.12, autoSpin: 0.008, rimColor: 0xa3e635, hud: "⟳ 3D Карта · Переверните обратной стороной" });
    if (!st) return null;

    var cardMat = new THREE.MeshStandardMaterial({ color: 0x181e2c, metalness: 0.85, roughness: 0.25 });
    var cardMesh = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.0, 0.08), cardMat);
    st.root.add(cardMesh);

    var chip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.36, 0.095), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.9, roughness: 0.2 }));
    chip.position.set(-0.95, 0.15, 0);
    st.root.add(chip);

    var accent = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.14, 0.092), new THREE.MeshBasicMaterial({ color: 0xa3e635 }));
    accent.position.set(1.0, 0.65, 0);
    st.root.add(accent);

    // Back magnetic stripe
    var stripe = new THREE.Mesh(new THREE.BoxGeometry(3.18, 0.34, 0.09), new THREE.MeshStandardMaterial({ color: 0x050507, roughness: 0.5 }));
    stripe.position.set(0, 0.52, -0.006);
    st.root.add(stripe);

    return {
      setTheme: function (theme) {
        if (theme === "emerald") { cardMat.color.set(0x064e3b); accent.material.color.set(0x34d399); }
        else if (theme === "titanium") { cardMat.color.set(0x475569); accent.material.color.set(0xffffff); }
        else { cardMat.color.set(0x181e2c); accent.material.color.set(0xa3e635); }
      }
    };
  }

  /* 05 — NORDIC DENT: 3D Crown + Laser Scanner Plane */
  function dentalScan(el) {
    var st = createStage(el, { camX: 0, camY: 1.0, camZ: 4.2, lookY: 0.1, initRotY: 0.4, initRotX: 0.15, autoSpin: 0.007, rimColor: 0x06b6d4, hud: "⟳ 3D Сканер прикуса · Крутите 360°" });
    if (!st) return null;

    var crownMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.18, metalness: 0.1 });
    var crown = new THREE.Mesh(new THREE.TorusKnotGeometry(0.68, 0.24, 96, 20, 2, 3), crownMat);
    crown.position.y = 0.25;
    st.root.add(crown);

    var ped = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.25, 0.18, 32), new THREE.MeshStandardMaterial({ color: 0x0d5c63, metalness: 0.4 }));
    ped.position.y = -0.95;
    st.root.add(ped);

    var laser = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.25, 36), new THREE.MeshBasicMaterial({ color: 0x22d3ee, side: THREE.DoubleSide, transparent: true, opacity: 0.7 }));
    laser.rotation.x = Math.PI / 2;
    st.root.add(laser);

    st.setTick(function (dt, t) {
      laser.position.y = Math.sin(t * 2.2) * 0.8 + 0.15;
    });

    return {
      setWireframe: function (wf) { crownMat.wireframe = !!wf; }
    };
  }

  /* 01 — AETHER.AI: 3D Neural Core + Orbiting Nodes */
  function neuralCore(el) {
    var st = createStage(el, { camX: 0, camY: 0.5, camZ: 4.8, lookY: 0, initRotY: 0.4, initRotX: 0.18, autoSpin: 0.008, rimColor: 0x22d3ee, hud: "⟳ 3D Ядро агента · Крутите 360°" });
    if (!st) return null;

    var coreMat = new THREE.MeshStandardMaterial({ color: 0x6366f1, wireframe: true, emissive: 0x4f46e5, emissiveIntensity: 0.5 });
    var core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.05, 1), coreMat);
    st.root.add(core);

    var innerMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.2, metalness: 0.6 });
    var inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.58, 0), innerMat);
    st.root.add(inner);

    var nodes = [];
    for (var i = 0; i < 8; i++) {
      var n = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), innerMat);
      st.root.add(n);
      nodes.push(n);
    }

    st.setTick(function (dt, t) {
      inner.rotation.y -= dt * 0.9;
      nodes.forEach(function (n, idx) {
        var a = t * 1.1 + idx * (Math.PI / 4);
        n.position.set(Math.cos(a) * 1.7, Math.sin(t * 1.4 + idx) * 0.65, Math.sin(a) * 1.7);
      });
    });

    return {
      setMode: function (mode) {
        if (mode === "analytics") { coreMat.color.set(0x22d3ee); innerMat.color.set(0x10b981); }
        else if (mode === "support") { coreMat.color.set(0xa855f7); innerMat.color.set(0xf472b6); }
        else { coreMat.color.set(0x6366f1); innerMat.color.set(0x22d3ee); }
      }
    };
  }

  /* 08 — APEX CLUB: 3D Eleiko Dumbbell + Telemetry Rings */
  function gymWeight(el) {
    var st = createStage(el, { camX: 0, camY: 0.8, camZ: 4.6, lookY: 0, initRotY: -0.5, initRotX: 0.16, autoSpin: 0.008, rimColor: 0xe2ff00, hud: "⟳ 3D Снаряд · Крутите 360°" });
    if (!st) return null;

    var chromeMat = new THREE.MeshStandardMaterial({ color: 0xe4e4e7, metalness: 0.92, roughness: 0.18 });
    var plateMat = new THREE.MeshStandardMaterial({ color: 0x171717, roughness: 0.6 });
    var acidMat = new THREE.MeshBasicMaterial({ color: 0xe2ff00 });

    var bar = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.8, 20), chromeMat);
    bar.rotation.z = Math.PI / 2;
    st.root.add(bar);

    [-1.05, -0.82, 0.82, 1.05].forEach(function (x, i) {
      var p = new THREE.Mesh(new THREE.CylinderGeometry(0.65 - (i === 0 || i === 3 ? 0.12 : 0), 0.65 - (i === 0 || i === 3 ? 0.12 : 0), 0.16, 28), plateMat);
      p.rotation.z = Math.PI / 2;
      p.position.x = x;
      st.root.add(p);
    });

    var ring = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.03, 10, 48), acidMat);
    ring.rotation.x = Math.PI / 2.6;
    st.root.add(ring);

    st.setTick(function (dt) { ring.rotation.z += dt * 0.9; });
    return {};
  }

  /* 09 — TERRA ESTATE: 3D Terraced Residence Tower */
  function estateTower(el) {
    var st = createStage(el, { camX: 0, camY: 1.2, camZ: 5.2, lookY: 0, initRotY: -0.5, initRotX: 0.14, autoSpin: 0.005, rimColor: 0xc59d5f, hud: "⟳ 3D Макет комплекса · Крутите 360°" });
    if (!st) return null;

    var towerGroup = new THREE.Group();
    towerGroup.position.y = -1.0;
    st.root.add(towerGroup);

    var stoneMat = new THREE.MeshStandardMaterial({ color: 0xe7e0d3, roughness: 0.8 });
    var brassMat = new THREE.MeshStandardMaterial({ color: 0xc59d5f, metalness: 0.7, roughness: 0.25, emissive: 0x000000 });
    var floors = [];
    for (var i = 0; i < 4; i++) {
      var m = stoneMat.clone();
      var f = new THREE.Mesh(new THREE.BoxGeometry(2.4 - i * 0.32, 0.45, 2.0 - i * 0.24), m);
      f.position.y = i * 0.52;
      towerGroup.add(f);
      floors.push(f);
    }
    var pent = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.35, 1.1), brassMat);
    pent.position.y = 2.05;
    towerGroup.add(pent);

    return {
      highlightFloor: function (idx) {
        floors.forEach(function (f, i) {
          f.material.color.set(i === idx ? 0xc59d5f : 0xe7e0d3);
        });
      }
    };
  }

  /* 10 — NOVA ACADEMY: 3D Skill Orbit */
  function eduStack(el) {
    var st = createStage(el, { camX: 0, camY: 0.7, camZ: 4.5, lookY: 0, initRotY: 0.4, initRotX: 0.15, autoSpin: 0.008, rimColor: 0xff6b6b, hud: "⟳ 3D Стек навыков · Крутите 360°" });
    if (!st) return null;

    var torusMat = new THREE.MeshStandardMaterial({ color: 0x4f46e5, roughness: 0.25, metalness: 0.5 });
    var torus = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.24, 24, 48), torusMat);
    st.root.add(torus);

    var cubeMat = new THREE.MeshStandardMaterial({ color: 0xff6b6b, roughness: 0.3, metalness: 0.3 });
    var cubes = [];
    for (var i = 0; i < 5; i++) {
      var c = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.32, 0.32), cubeMat);
      st.root.add(c);
      cubes.push(c);
    }

    st.setTick(function (dt, t) {
      torus.rotation.x += dt * 0.5;
      cubes.forEach(function (c, idx) {
        var a = t * 1.1 + idx * 1.25;
        c.position.set(Math.cos(a) * 1.65, Math.sin(t + idx) * 0.5, Math.sin(a) * 1.65);
        c.rotation.y += dt * 1.2;
      });
    });

    return {
      setTrack: function (tr) {
        torusMat.color.set(tr === "ui" ? 0xff6b6b : tr === "front" ? 0x06b6d4 : 0x4f46e5);
      }
    };
  }

  /* 12 — NEXUS DIGITAL: 3D Liquid Chrome Sculpture */
  function chromeSculpture(el) {
    var st = createStage(el, { camX: 0, camY: 0.4, camZ: 4.4, lookY: 0, initRotY: 0.2, initRotX: 0.1, autoSpin: 0.009, rimColor: 0xff2e93, hud: "⟳ 3D Скульптура · Крутите 360°" });
    if (!st) return null;

    var mat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.96, roughness: 0.1 });
    var knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.95, 0.3, 128, 24), mat);
    st.root.add(knot);

    var p1 = new THREE.PointLight(0xff2e93, 2.5, 12);
    p1.position.set(3, 2, 2);
    var p2 = new THREE.PointLight(0x3b82f6, 2.5, 12);
    p2.position.set(-3, -2, 2);
    st.scene.add(p1, p2);

    return {
      setWireframe: function (wf) { mat.wireframe = !!wf; }
    };
  }

  /* 13 — SOLIS EXPEDITIONS: 3D Morphing Mountain Terrain */
  function mountainTerrain(el) {
    var st = createStage(el, { camX: 0, camY: 2.2, camZ: 5.0, lookY: 0.2, initRotY: -0.5, initRotX: 0.15, autoSpin: 0.004, rimColor: 0xf59e0b, hud: "⟳ 3D Рельеф экспедиции · Крутите 360°" });
    if (!st) return null;

    var geo = new THREE.PlaneGeometry(4.6, 4.6, 28, 28);
    geo.rotateX(-Math.PI / 2);
    var mat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, wireframe: true });
    var mesh = new THREE.Mesh(geo, mat);
    st.root.add(mesh);

    function shape(mode) {
      var pos = geo.attributes.position;
      for (var i = 0; i < pos.count; i++) {
        var x = pos.getX(i), z = pos.getZ(i);
        var dist = Math.sqrt(x * x + z * z);
        var y = 0;
        if (mode === "kamchatka") {
          y = Math.max(0, 1.65 - dist * 0.72) + Math.sin(x * 2.5) * 0.15;
          if (dist < 0.35) y -= 0.45; // Volcano crater
          mat.color.set(0xf59e0b);
        } else if (mode === "altai") {
          y = Math.abs(Math.sin(x * 1.4) * Math.cos(z * 1.4)) * 1.35;
          mat.color.set(0x34d399);
        } else {
          y = Math.sin(x * 2.2) * Math.cos(z * 2.2) * 0.25;
          mat.color.set(0x38bdf8);
        }
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
    }
    shape("kamchatka");

    return { setRegion: shape };
  }

  /* 14 — KINETIK LOGISTICS: 3D Global Cargo Globe + 3D Container */
  function cargoGlobe(el) {
    var st = createStage(el, { camX: 0, camY: 0.6, camZ: 4.8, lookY: 0, initRotY: 0.5, initRotX: 0.16, autoSpin: 0.005, rimColor: 0xf97316, hud: "⟳ 3D Глобус маршрутов · Крутите 360°" });
    if (!st) return null;

    var globe = new THREE.Mesh(new THREE.SphereGeometry(1.45, 28, 22), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 }));
    st.root.add(globe);
    var wire = new THREE.Mesh(new THREE.SphereGeometry(1.47, 18, 14), new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: 0.28 }));
    st.root.add(wire);

    var arcMat = new THREE.MeshBasicMaterial({ color: 0xf97316 });
    var packets = [];
    var curves = [
      [new THREE.Vector3(-0.6, 0.9, 1.0), new THREE.Vector3(0.4, 1.35, 1.2), new THREE.Vector3(1.1, 0.4, 0.9)],
      [new THREE.Vector3(-1.1, 0.5, 0.8), new THREE.Vector3(0.0, 1.5, -0.5), new THREE.Vector3(0.9, 0.6, -1.0)]
    ];
    curves.forEach(function (pts) {
      var curve = new THREE.QuadraticBezierCurve3(pts[0], pts[1], pts[2]);
      var tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.018, 8, false), new THREE.MeshBasicMaterial({ color: 0xfb923c, transparent: true, opacity: 0.65 }));
      st.root.add(tube);
      var pkt = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), arcMat);
      st.root.add(pkt);
      packets.push({ curve: curve, mesh: pkt });
    });

    st.setTick(function (dt, t) {
      packets.forEach(function (p, i) {
        var u = (t * 0.45 + i * 0.5) % 1;
        p.mesh.position.copy(p.curve.getPoint(u));
      });
    });
    return {};
  }

  function cargoContainer(el) {
    var st = createStage(el, { camX: 0, camY: 1.2, camZ: 4.8, lookY: 0.1, initRotY: -0.55, initRotX: 0.14, autoSpin: 0.006, rimColor: 0xf97316, hud: "⟳ 3D Контейнер 40HQ · Крутите 360°" });
    if (!st) return null;

    var boxMat = new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.55, metalness: 0.35 });
    var box = new THREE.Mesh(new THREE.BoxGeometry(2.9, 1.15, 1.2), boxMat);
    st.root.add(box);
    var frame = new THREE.Mesh(new THREE.BoxGeometry(2.94, 1.19, 1.24), new THREE.MeshBasicMaterial({ color: 0x0f172a, wireframe: true }));
    st.root.add(frame);

    var beacon = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), new THREE.MeshBasicMaterial({ color: 0x22c55e }));
    beacon.position.set(1.1, 0.68, 0.35);
    st.root.add(beacon);

    st.setTick(function (dt, t) {
      var s = 1 + Math.sin(t * 5) * 0.25;
      beacon.scale.set(s, s, s);
    });
    return {};
  }

  /* 15 — LUMINA FEST: 3D Equalizer Stage & Laser Beams */
  function festivalStage(el) {
    var st = createStage(el, { camX: 0, camY: 1.5, camZ: 5.2, lookY: 0.4, initRotY: -0.35, initRotX: 0.12, autoSpin: 0.005, rimColor: 0xa855f7, hud: "⟳ 3D Сцена фестиваля · Крутите 360°" });
    if (!st) return null;

    var deck = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.2, 2.4), new THREE.MeshStandardMaterial({ color: 0x170c2e, metalness: 0.5 }));
    deck.position.y = -0.3;
    st.root.add(deck);

    var bars = [];
    var barMat = new THREE.MeshBasicMaterial({ color: 0x22d3ee });
    for (var i = 0; i < 16; i++) {
      var b = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1, 0.14), barMat);
      b.position.set(-1.5 + i * 0.2, 0.2, -0.5);
      st.root.add(b);
      bars.push(b);
    }

    var laserMat = new THREE.MeshBasicMaterial({ color: 0xec4899, transparent: true, opacity: 0.32 });
    var beams = [];
    for (var j = 0; j < 4; j++) {
      var beam = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.24, 3.2, 12), laserMat);
      beam.position.set(-1.05 + j * 0.7, 1.3, -0.3);
      st.root.add(beam);
      beams.push(beam);
    }

    st.setTick(function (dt, t) {
      bars.forEach(function (b, idx) {
        var h = 0.35 + Math.abs(Math.sin(t * 4.2 + idx * 0.55)) * 1.3;
        b.scale.y = h;
        b.position.y = -0.2 + h * 0.5;
      });
      beams.forEach(function (bm, idx) {
        bm.rotation.z = Math.sin(t * 1.8 + idx) * 0.45;
      });
    });

    return {
      setStage: function (s) {
        barMat.color.set(s === "tech" ? 0xec4899 : s === "ambient" ? 0x34d399 : 0x22d3ee);
      }
    };
  }

  window.PRUD3D = {
    drivingCar: drivingCar,
    tryOnModel: tryOnModel,
    cosmeticsBottle: cosmeticsBottle,
    archVilla: archVilla,
    wineBar: wineBar,
    metalCard: metalCard,
    dentalScan: dentalScan,
    neuralCore: neuralCore,
    gymWeight: gymWeight,
    estateTower: estateTower,
    eduStack: eduStack,
    chromeSculpture: chromeSculpture,
    mountainTerrain: mountainTerrain,
    cargoGlobe: cargoGlobe,
    cargoContainer: cargoContainer,
    festivalStage: festivalStage
  };
})();

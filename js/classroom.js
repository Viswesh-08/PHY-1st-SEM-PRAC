// 3D Physics Classroom Environment & 10 Lab Benches Controller
import * as THREE from 'three';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { EXPERIMENTS } from '../data/experiments.js';
import { makeTextTexture, getWoodTexture } from './lab_helpers.js';

export const BENCH_POSITIONS = [
  // Row 1 (Back row facing front/camera): Exp 1..5
  { id: 1,  x: -10.8, z: -3.2 },
  { id: 2,  x: -5.4,  z: -3.2 },
  { id: 3,  x: 0.0,   z: -3.2 },
  { id: 4,  x: 5.4,   z: -3.2 },
  { id: 5,  x: 10.8,  z: -3.2 },
  // Row 2 (Front row): Exp 6..10
  { id: 6,  x: -10.8, z: 3.4 },
  { id: 7,  x: -5.4,  z: 3.4 },
  { id: 8,  x: 0.0,   z: 3.4 },
  { id: 9,  x: 5.4,   z: 3.4 },
  { id: 10, x: 10.8,  z: 3.4 }
];

export const BENCH_SURFACE_Y = 0.88;

export class ClassroomScene {
  constructor(container, onBenchClick, onBenchHover) {
    this.container = container;
    this.onBenchClick = onBenchClick;
    this.onBenchHover = onBenchHover;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0xe2e8f0);
    this.scene.fog = new THREE.Fog(0xe2e8f0, 32, 65);

    this.camera = new THREE.PerspectiveCamera(46, container.clientWidth / container.clientHeight, 0.05, 100);
    this.camera.position.set(0, 8.8, 15.8);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setSize(container.clientWidth, container.clientHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    container.appendChild(this.renderer.domElement);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.07;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.minDistance = 0.7;
    this.controls.maxDistance = 30;
    this.controls.target.set(0, 1.0, 0.2);

    this.benchHitboxes = [];
    this.benchRings = new Map();
    this.benchGroups = new Map();
    this.apparatusUpdaters = new Map();

    // Camera transition state
    this.tween = null;
    this.activeBenchId = null;

    this.raycaster = new THREE.Raycaster();
    this.pointer = new THREE.Vector2();
    this.pointerDownPos = { x: 0, y: 0 };

    this._buildLighting();
    this._buildRoom();
    this._buildBenches();
    this._bindEvents();
  }

  _buildLighting() {
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x64748b, 0.85);
    this.scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffbeb, 1.15);
    sun.position.set(-12, 16, 10);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 2;
    sun.shadow.camera.far = 45;
    sun.shadow.camera.left = -18;
    sun.shadow.camera.right = 18;
    sun.shadow.camera.top = 14;
    sun.shadow.camera.bottom = -14;
    this.scene.add(sun);

    // Subtle classroom fill light from front
    const fill = new THREE.DirectionalLight(0xe0f2fe, 0.45);
    fill.position.set(8, 8, 12);
    this.scene.add(fill);
  }

  _buildRoom() {
    // Procedural checkered lab floor texture
    const floorCanvas = document.createElement('canvas');
    floorCanvas.width = 512;
    floorCanvas.height = 512;
    const fctx = floorCanvas.getContext('2d');
    fctx.fillStyle = '#e2e8f0';
    fctx.fillRect(0, 0, 512, 512);
    fctx.fillStyle = '#cbd5e1';
    for (let y = 0; y < 4; y++) {
      for (let x = 0; x < 4; x++) {
        if ((x + y) % 2 === 0) fctx.fillRect(x * 128, y * 128, 128, 128);
      }
    }
    fctx.strokeStyle = '#94a3b8';
    fctx.lineWidth = 2;
    for (let i = 0; i <= 4; i++) {
      fctx.beginPath(); fctx.moveTo(i * 128, 0); fctx.lineTo(i * 128, 512); fctx.stroke();
      fctx.beginPath(); fctx.moveTo(0, i * 128); fctx.lineTo(512, i * 128); fctx.stroke();
    }
    const floorTex = new THREE.CanvasTexture(floorCanvas);
    floorTex.wrapS = THREE.RepeatWrapping;
    floorTex.wrapT = THREE.RepeatWrapping;
    floorTex.repeat.set(9, 6);
    floorTex.colorSpace = THREE.SRGBColorSpace;

    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(34, 22),
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.75 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Classroom walls
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.9 });
    const wainscotMat = new THREE.MeshStandardMaterial({ color: 0xdbeafe, roughness: 0.85 });

    // Back wall (front of classroom with Chalkboard)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(34, 6.2, 0.3), wallMat);
    backWall.position.set(0, 3.1, -8.2);
    backWall.receiveShadow = true;
    this.scene.add(backWall);

    const wainscotBack = new THREE.Mesh(new THREE.BoxGeometry(34, 1.3, 0.34), wainscotMat);
    wainscotBack.position.set(0, 0.65, -8.18);
    this.scene.add(wainscotBack);

    // Left wall with classroom windows
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 6.2, 22), wallMat);
    leftWall.position.set(-16.8, 3.1, 2.5);
    this.scene.add(leftWall);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      emissive: 0xe0f2fe,
      emissiveIntensity: 0.35,
      roughness: 0.1,
      transmission: 0.4,
      transparent: true,
      opacity: 0.85
    });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 });
    for (let wz = -4.5; wz <= 6.5; wz += 5.5) {
      const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.38, 2.6, 3.6), frameMat);
      winFrame.position.set(-16.75, 3.2, wz);
      this.scene.add(winFrame);
      const winPane = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.3, 3.3), glassMat);
      winPane.position.set(-16.75, 3.2, wz);
      this.scene.add(winPane);
    }

    // Right wall with Safety Poster, Fire Extinguisher & First Aid Box
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 6.2, 22), wallMat);
    rightWall.position.set(16.8, 3.1, 2.5);
    this.scene.add(rightWall);

    // Green Chalkboard on Front Wall
    const boardFrame = new THREE.Mesh(
      new THREE.BoxGeometry(8.4, 2.4, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.6 })
    );
    boardFrame.position.set(0, 3.0, -8.0);
    this.scene.add(boardFrame);

    const cbCanvas = document.createElement('canvas');
    cbCanvas.width = 1024;
    cbCanvas.height = 320;
    const cb = cbCanvas.getContext('2d');
    cb.fillStyle = '#14532d';
    cb.fillRect(0, 0, 1024, 320);
    cb.strokeStyle = '#166534';
    cb.lineWidth = 8;
    cb.strokeRect(8, 8, 1008, 304);
    cb.fillStyle = '#f8fafc';
    cb.font = 'bold 36px Segoe UI, sans-serif';
    cb.textAlign = 'center';
    cb.fillText('RAJALAKSHMI ENGINEERING COLLEGE — PHYSICS LABORATORY', 512, 62);
    cb.fillStyle = '#fde047';
    cb.font = 'bold 28px Segoe UI, sans-serif';
    cb.fillText('PH23132 : PHYSICS FOR INFORMATION SCIENCE (R-2023)', 512, 114);
    cb.fillStyle = '#e2e8f0';
    cb.font = '22px Consolas, monospace';
    cb.fillText('Click any Lab Bench (Expt 1 – 10) to perform Live 3D Recording & Analysis', 512, 180);
    cb.fillStyle = '#86efac';
    cb.font = '20px Consolas, monospace';
    cb.fillText('LC: Screw Gauge = 0.01 mm  |  Travelling Microscope = 0.001 cm  |  Vernier = 0.01 cm', 512, 245);
    const cbTex = new THREE.CanvasTexture(cbCanvas);
    cbTex.colorSpace = THREE.SRGBColorSpace;
    const board = new THREE.Mesh(
      new THREE.PlaneGeometry(8.0, 2.1),
      new THREE.MeshBasicMaterial({ map: cbTex })
    );
    board.position.set(0, 3.0, -7.93);
    this.scene.add(board);

    // Teacher's Podium near chalkboard (oak wood grain)
    const podium = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 1.15, 0.75),
      new THREE.MeshStandardMaterial({ map: getWoodTexture(), roughness: 0.65 })
    );
    podium.position.set(-5.8, 0.575, -6.5);
    podium.castShadow = true;
    this.scene.add(podium);

    // Live Ticking Classroom Wall Clock above chalkboard
    const clockFace = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.04, 28),
      new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3 })
    );
    clockFace.rotation.x = Math.PI / 2;
    clockFace.position.set(0, 4.75, -8.0);
    const clockRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.33, 0.03, 12, 28),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5 })
    );
    clockRim.position.set(0, 4.75, -7.98);
    this.clockSecondHand = new THREE.Mesh(
      new THREE.BoxGeometry(0.012, 0.24, 0.01),
      new THREE.MeshBasicMaterial({ color: 0xdc2626 })
    );
    this.clockSecondHand.position.set(0, 4.75, -7.96);
    this.scene.add(clockFace, clockRim, this.clockSecondHand);

    // Safety Poster (DOs & DON'Ts from manual p.10) on right wall
    const safetyTex = makeTextTexture("LAB DOs & DON'Ts", {
      width: 512, height: 320, bg: '#fffbeb', fg: '#0f172a', border: '#dc2626',
      font: 'bold 34px Segoe UI',
      subtext: 'Wear Lab Coat • Zero Instruments • Avoid Direct Laser'
    });
    const safetyBoard = new THREE.Mesh(
      new THREE.PlaneGeometry(2.6, 1.6),
      new THREE.MeshBasicMaterial({ map: safetyTex })
    );
    safetyBoard.rotation.y = -Math.PI / 2;
    safetyBoard.position.set(16.6, 2.8, -2.5);
    this.scene.add(safetyBoard);

    // Fire extinguisher cylinder on right wall
    const ext = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.12, 0.65, 16),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3, metalness: 0.3 })
    );
    ext.position.set(16.4, 0.45, -5.5);
    this.scene.add(ext);

    // Ceiling fluorescent light panels (visual fixtures)
    const tubeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
    for (let lx = -9; lx <= 9; lx += 6) {
      for (const lz of [-3.2, 3.4]) {
        const fixture = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 0.35), tubeMat);
        fixture.position.set(lx, 5.8, lz);
        this.scene.add(fixture);
      }
    }
  }

  _buildBenches() {
    const topMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.42, metalness: 0.12 }); // lab slate-gray bench top
    const woodMat = new THREE.MeshStandardMaterial({ map: getWoodTexture(), roughness: 0.65 }); // oak frame/legs
    const shelfMat = new THREE.MeshStandardMaterial({ map: getWoodTexture(), roughness: 0.72 });

    const catColors = {
      1: { fg: '#b91c1c', border: '#dc2626' },
      2: { fg: '#b91c1c', border: '#dc2626' },
      10: { fg: '#b45309', border: '#d97706' },
      3: { fg: '#1d4ed8', border: '#2563eb' },
      4: { fg: '#1d4ed8', border: '#2563eb' },
      6: { fg: '#4338ca', border: '#4f46e5' },
      5: { fg: '#0f766e', border: '#0d9488' },
      7: { fg: '#0f766e', border: '#0d9488' },
      8: { fg: '#0f766e', border: '#0d9488' },
      9: { fg: '#047857', border: '#059669' }
    };

    for (const pos of BENCH_POSITIONS) {
      const exp = EXPERIMENTS.find(e => e.id === pos.id);
      const benchGroup = new THREE.Group();
      benchGroup.position.set(pos.x, 0, pos.z);

      // Granite top: 3.9m wide x 2.0m deep x 0.08m thick -> top surface at y = 0.88
      const top = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.08, 2.0), topMat);
      top.position.y = BENCH_SURFACE_Y - 0.04;
      top.castShadow = true;
      top.receiveShadow = true;
      benchGroup.add(top);

      // Apron & 4 legs
      const apron = new THREE.Mesh(new THREE.BoxGeometry(3.65, 0.14, 1.75), woodMat);
      apron.position.y = BENCH_SURFACE_Y - 0.15;
      benchGroup.add(apron);

      for (const lx of [-1.75, 1.75]) {
        for (const lz of [-0.82, 0.82]) {
          const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, BENCH_SURFACE_Y - 0.08, 0.1), woodMat);
          leg.position.set(lx, (BENCH_SURFACE_Y - 0.08) / 2, lz);
          leg.castShadow = true;
          benchGroup.add(leg);
        }
      }

      // Lower shelf
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(3.5, 0.04, 1.5), shelfMat);
      shelf.position.y = 0.26;
      benchGroup.add(shelf);

      // Front Experiment Placard (category color-coded ivory plate)
      const cc = catColors[exp.id] || { fg: '#1e3a8a', border: '#94a3b8' };
      const placardTex = makeTextTexture(`EXPT ${exp.id}`, {
        width: 512,
        height: 140,
        bg: '#fffdf7',
        fg: cc.fg,
        border: cc.border,
        font: 'bold 42px Segoe UI, sans-serif',
        subtext: exp.shortTitle
      });
      const placard = new THREE.Mesh(
        new THREE.PlaneGeometry(1.5, 0.41),
        new THREE.MeshBasicMaterial({ map: placardTex })
      );
      placard.position.set(0, 0.56, 1.01);
      benchGroup.add(placard);

      // Hover / Active selection border around bench top
      const ringGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(3.98, 0.14, 2.08));
      const ringMat = new THREE.LineBasicMaterial({ color: 0x1d4ed8, transparent: true, opacity: 0.0 });
      const ring = new THREE.LineSegments(ringGeo, ringMat);
      ring.position.y = BENCH_SURFACE_Y - 0.04;
      benchGroup.add(ring);
      this.benchRings.set(pos.id, ringMat);

      // Invisible clickable hitbox covering bench & apparatus volume
      const hitbox = new THREE.Mesh(
        new THREE.BoxGeometry(4.0, 1.9, 2.2),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitbox.position.y = 1.05;
      hitbox.userData = { benchId: pos.id };
      benchGroup.add(hitbox);
      this.benchHitboxes.push(hitbox);

      // Apparatus anchor at exact bench surface y = 0.88
      const apparatusRoot = new THREE.Group();
      apparatusRoot.position.y = BENCH_SURFACE_Y;
      benchGroup.add(apparatusRoot);

      this.scene.add(benchGroup);
      this.benchGroups.set(pos.id, apparatusRoot);
    }
  }

  registerApparatus(expId, builderFn) {
    const root = this.benchGroups.get(expId);
    if (!root) return;
    const updater = builderFn(root);
    if (updater) this.apparatusUpdaters.set(expId, updater);
  }

  updateApparatus(expId, state, liveReadings, time) {
    const fn = this.apparatusUpdaters.get(expId);
    if (fn) fn(state, liveReadings, time);
  }

  flyToOverview() {
    this.activeBenchId = null;
    this._startTween(
      new THREE.Vector3(0, 8.8, 15.8),
      new THREE.Vector3(0, 1.0, 0.2),
      900
    );
    for (const [id, mat] of this.benchRings.entries()) {
      mat.opacity = 0.0;
    }
  }

  flyToBench(expId) {
    const pos = BENCH_POSITIONS.find(b => b.id === expId);
    if (!pos) return;
    this.activeBenchId = expId;
    this._startTween(
      new THREE.Vector3(pos.x, BENCH_SURFACE_Y + 1.45, pos.z + 2.55),
      new THREE.Vector3(pos.x, BENCH_SURFACE_Y + 0.25, pos.z),
      850
    );
    for (const [id, mat] of this.benchRings.entries()) {
      mat.opacity = id === expId ? 0.85 : 0.0;
    }
  }

  flyToMicroscope(expId = 10, microX = 9.712) {
    const pos = BENCH_POSITIONS.find(b => b.id === expId);
    if (!pos) return;
    const norm = (Number(microX) - 6.7) / 6.2;
    const carriageLocalX = -0.35 - norm * 0.34;
    // Focus camera right above the Travelling Microscope eyepiece looking straight down!
    const eyeWorldX = pos.x + carriageLocalX;
    const eyeWorldY = BENCH_SURFACE_Y + 0.72;
    const eyeWorldZ = pos.z + 0.0;
    this._startTween(
      new THREE.Vector3(eyeWorldX, eyeWorldY + 0.36, eyeWorldZ + 0.06),
      new THREE.Vector3(eyeWorldX, BENCH_SURFACE_Y + 0.08, eyeWorldZ),
      750
    );
  }

  _startTween(camDest, targetDest, durationMs) {
    this.tween = {
      startCam: this.camera.position.clone(),
      endCam: camDest,
      startTarget: this.controls.target.clone(),
      endTarget: targetDest,
      startTime: performance.now(),
      duration: durationMs
    };
  }

  _bindEvents() {
    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', (e) => {
      this.pointerDownPos = { x: e.clientX, y: e.clientY };
    });

    dom.addEventListener('pointermove', (e) => {
      if (this.activeBenchId !== null) return; // only hover-highlight in overview
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.benchHitboxes, false);
      const hitId = hits.length ? hits[0].object.userData.benchId : null;
      dom.style.cursor = hitId ? 'pointer' : 'grab';
      for (const [id, mat] of this.benchRings.entries()) {
        mat.opacity = id === hitId ? 0.9 : 0.0;
      }
      if (this.onBenchHover) this.onBenchHover(hitId);
    });

    dom.addEventListener('pointerup', (e) => {
      const dist = Math.hypot(e.clientX - this.pointerDownPos.x, e.clientY - this.pointerDownPos.y);
      if (dist > 6) return; // user was orbiting/dragging
      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.benchHitboxes, false);
      if (hits.length) {
        const hitId = hits[0].object.userData.benchId;
        if (this.activeBenchId === null || hitId !== this.activeBenchId) {
          this.onBenchClick(hitId);
        }
      }
    });

    window.addEventListener('resize', () => this.handleResize());
  }

  handleResize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  render(now) {
    if (this.clockSecondHand) {
      this.clockSecondHand.rotation.z = -(now * 0.001) * (Math.PI / 30);
    }
    if (this.tween) {
      const t = Math.min(1, (now - this.tween.startTime) / this.tween.duration);
      const ease = 1 - Math.pow(1 - t, 3);
      this.camera.position.lerpVectors(this.tween.startCam, this.tween.endCam, ease);
      this.controls.target.lerpVectors(this.tween.startTarget, this.tween.endTarget, ease);
      if (t >= 1) this.tween = null;
    }
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }
}


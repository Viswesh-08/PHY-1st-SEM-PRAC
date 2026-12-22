// Realistic Procedural 3D Instrument Builders, Materials & Animation Helpers
import * as THREE from 'three';

let _woodTex = null;
export function getWoodTexture() {
  if (_woodTex) return _woodTex;
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9a5b25';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 3) {
    const shade = Math.sin(y * 0.12) * 14 + ((y * 17) % 11) - 5;
    ctx.fillStyle = `rgb(${154 + shade}, ${91 + Math.round(shade * 0.6)}, ${37 + Math.round(shade * 0.3)})`;
    ctx.fillRect(0, y, 256, 3);
  }
  _woodTex = new THREE.CanvasTexture(c);
  _woodTex.wrapS = THREE.RepeatWrapping;
  _woodTex.wrapT = THREE.RepeatWrapping;
  _woodTex.colorSpace = THREE.SRGBColorSpace;
  return _woodTex;
}

export function makeTextTexture(text, opts = {}) {
  const {
    width = 512,
    height = 128,
    bg = '#ffffff',
    fg = '#111827',
    border = '#cbd5e1',
    font = 'bold 34px Segoe UI, sans-serif',
    subtext = ''
  } = opts;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, width, height);
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 6;
    ctx.strokeRect(3, 3, width - 6, height - 6);
  }
  ctx.fillStyle = fg;
  ctx.font = font;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (subtext) {
    ctx.fillText(text, width / 2, height * 0.36, width - 24);
    ctx.font = '600 22px Segoe UI, sans-serif';
    ctx.fillStyle = '#475569';
    ctx.fillText(subtext, width / 2, height * 0.72, width - 24);
  } else {
    ctx.fillText(text, width / 2, height / 2, width - 24);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Adds a crisp 3D name tag floating directly above an apparatus.
 */
export function addApparatusLabel(parent, text, x = 0, y = 0.25, z = 0, scaleWidth = 0.36, accentColor = '#1e3a8a') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(6, 6, 500, 74, 12);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = accentColor;
  ctx.beginPath();
  ctx.moveTo(246, 80);
  ctx.lineTo(266, 80);
  ctx.lineTo(256, 94);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 27px Segoe UI, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 43, 474);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: true });
  const sprite = new THREE.Sprite(mat);
  sprite.position.set(x, y, z);
  sprite.scale.set(scaleWidth, scaleWidth * (96 / 512), 1);
  parent.add(sprite);
  return sprite;
}

/**
 * Realistic Benchtop Digital Instrument (feet, chassis, recessed LCD, rotary knob, power LED, terminals)
 */
export function createDigitalUnit(title, w = 0.42, h = 0.24, d = 0.30, bodyColor = 0xdbeafe) {
  const group = new THREE.Group();

  // Rubber feet
  const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
  for (const fx of [-w * 0.4, w * 0.4]) {
    for (const fz of [-d * 0.38, d * 0.38]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.015, 10), footMat);
      foot.position.set(fx, 0.0075, fz);
      group.add(foot);
    }
  }

  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.38, metalness: 0.18 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(w, h - 0.015, d), bodyMat);
  body.position.y = (h - 0.015) / 2 + 0.015;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Side cooling vent louvers
  const ventMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
  for (let v = 0; v < 4; v++) {
    const vent = new THREE.Mesh(new THREE.BoxGeometry(0.006, 0.012, d * 0.48), ventMat);
    vent.position.set(w / 2 + 0.001, h * 0.45 + v * 0.025, 0);
    group.add(vent);
  }

  // Front instrument faceplate
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(w * 0.92, h * 0.80, 0.016),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.25 })
  );
  bezel.position.set(0, h * 0.52, d / 2 + 0.005);
  group.add(bezel);

  // Recessed LCD readout
  const canvas = document.createElement('canvas');
  canvas.width = 256; canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;

  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.58, h * 0.40),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  screen.position.set(-w * 0.10, h * 0.60, d / 2 + 0.015);
  group.add(screen);

  // Power LED indicator
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x22c55e });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.009, 10, 10), ledMat);
  led.position.set(-w * 0.36, h * 0.74, d / 2 + 0.015);
  group.add(led);

  // Knurled rotating control knob with indicator notch
  const knobGroup = new THREE.Group();
  knobGroup.position.set(w * 0.28, h * 0.60, d / 2 + 0.02);
  const knob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.032, 0.028, 20),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.45 })
  );
  knob.rotation.x = Math.PI / 2;
  const knobCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.020, 0.020, 0.030, 16),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.25 })
  );
  knobCap.rotation.x = Math.PI / 2;
  const notch = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.016, 0.032), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  notch.position.y = 0.01;
  knobGroup.add(knob, knobCap, notch);
  group.add(knobGroup);

  // Red / Black Banana Terminals
  for (const [tx, col] of [[w * 0.22, 0xef4444], [w * 0.34, 0x111827]]) {
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.008, 12), new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.7 }));
    collar.rotation.x = Math.PI / 2;
    collar.position.set(tx, h * 0.24, d / 2 + 0.014);
    const term = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.026, 12), new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 }));
    term.rotation.x = Math.PI / 2;
    term.position.set(tx, h * 0.24, d / 2 + 0.022);
    group.add(collar, term);
  }

  // Nameplate
  const labelTex = makeTextTexture(title, { width: 320, height: 64, bg: '#f8fafc', fg: '#0f172a', border: '#94a3b8', font: 'bold 24px Segoe UI' });
  const label = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.56, 0.044), new THREE.MeshBasicMaterial({ map: labelTex }));
  label.position.set(-w * 0.10, h * 0.24, d / 2 + 0.015);
  group.add(label);

  let currentKnobTarget = 0;

  function setDisplay(line1, line2 = '', accent = '#22c55e', knobNorm = null) {
    const isOff = line1 === 'OFF' || line1 === 'STANDBY';
    ledMat.color.setHex(isOff ? 0xef4444 : 0x22c55e);

    ctx.fillStyle = '#06121e';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 124);
    ctx.fillStyle = accent;
    ctx.font = 'bold 40px Consolas, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(line1, 128, line2 ? 48 : 64, 238);
    if (line2) {
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '600 21px Segoe UI, sans-serif';
      ctx.fillText(line2, 128, 96, 238);
    }
    tex.needsUpdate = true;

    if (typeof knobNorm === 'number') {
      currentKnobTarget = -2.0 + knobNorm * 4.0;
    }
    knobGroup.rotation.z += (currentKnobTarget - knobGroup.rotation.z) * 0.18;
  }
  setDisplay('0.00', title);

  return { group, setDisplay, knob: knobGroup };
}

/**
 * Realistic Sloped-Face Analog Bench Meter with Glass Glare & Damped Spring Needle
 */
export function createAnalogMeter(labelText, centerZero = false, w = 0.26, h = 0.22, d = 0.20, accentColor = 0x334155) {
  const group = new THREE.Group();

  // Sloped Bakelite/ABS meter housing
  const baseBox = new THREE.Mesh(
    new THREE.BoxGeometry(w, h * 0.45, d),
    new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.45, metalness: 0.18 })
  );
  baseBox.position.y = h * 0.225;
  baseBox.castShadow = true;
  group.add(baseBox);

  const upperHood = new THREE.Mesh(
    new THREE.BoxGeometry(w, h * 0.62, d * 0.84),
    new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.45, metalness: 0.18 })
  );
  upperHood.position.set(0, h * 0.68, -d * 0.04);
  upperHood.castShadow = true;
  group.add(upperHood);

  // Dial face
  const dialCanvas = document.createElement('canvas');
  dialCanvas.width = 256; dialCanvas.height = 180;
  const ctx = dialCanvas.getContext('2d');
  ctx.fillStyle = '#fffdf7';
  ctx.fillRect(0, 0, 256, 180);
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(128, 155, 110, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  // Mirror arc inside dial
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(128, 155, 84, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2;
  for (let i = 0; i <= 20; i++) {
    const a = Math.PI * (1.15 + (i / 20) * 0.70);
    const rIn = i % 2 === 0 ? 94 : 101;
    ctx.beginPath();
    ctx.moveTo(128 + Math.cos(a) * rIn, 155 + Math.sin(a) * rIn);
    ctx.lineTo(128 + Math.cos(a) * 110, 155 + Math.sin(a) * 110);
    ctx.stroke();
  }
  ctx.fillStyle = '#1e3a8a';
  ctx.font = 'bold 26px Segoe UI';
  ctx.textAlign = 'center';
  ctx.fillText(labelText, 128, 125);
  if (centerZero) {
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 17px Segoe UI';
    ctx.fillText('30   0   30', 128, 52);
  }
  const dialTex = new THREE.CanvasTexture(dialCanvas);
  dialTex.colorSpace = THREE.SRGBColorSpace;

  const dial = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.84, h * 0.56),
    new THREE.MeshBasicMaterial({ map: dialTex })
  );
  dial.position.set(0, h * 0.68, d * 0.385);
  group.add(dial);

  // Subtle glass cover
  const glass = new THREE.Mesh(
    new THREE.PlaneGeometry(w * 0.86, h * 0.58),
    new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.14, roughness: 0.05, metalness: 0.1 })
  );
  glass.position.set(0, h * 0.68, d * 0.392);
  group.add(glass);

  // Rotating needle pivot + zero-adjust screw
  const needlePivot = new THREE.Group();
  needlePivot.position.set(0, h * 0.47, d * 0.388);
  const needle = new THREE.Mesh(
    new THREE.BoxGeometry(0.0045, h * 0.44, 0.003),
    new THREE.MeshBasicMaterial({ color: 0xdc2626 })
  );
  needle.position.y = h * 0.21;
  const pivotCap = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.006, 12), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
  pivotCap.rotation.x = Math.PI / 2;
  needlePivot.add(needle, pivotCap);
  group.add(needlePivot);

  // Red / Black banana posts
  const postR = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.026, 12), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
  postR.rotation.x = Math.PI / 2;
  postR.position.set(-w * 0.25, h * 0.20, d / 2 + 0.012);
  const postB = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.026, 12), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
  postB.rotation.x = Math.PI / 2;
  postB.position.set(w * 0.25, h * 0.20, d / 2 + 0.012);
  group.add(postR, postB);

  let currentAngle = centerZero ? 0 : 0.65;
  function setNeedle(normVal) {
    let target;
    if (centerZero) {
      const clamped = Math.max(-1, Math.min(1, normVal));
      target = -clamped * 0.65;
    } else {
      const clamped = Math.max(0, Math.min(1, normVal));
      target = 0.65 - clamped * 1.3;
    }
    // Smooth damped spring interpolation
    currentAngle += (target - currentAngle) * 0.16;
    needlePivot.rotation.z = currentAngle;
  }
  setNeedle(0);

  return { group, setNeedle };
}

/**
 * Curved connecting lead/patch cord with banana plug tips
 */
export function createWire(p1, p2, color = 0xef4444, sag = 0.04, radius = 0.0055) {
  const mid = new THREE.Vector3().addVectors(p1, p2).multiplyScalar(0.5);
  mid.y = Math.max(0.015, Math.min(p1.y, p2.y) - sag + 0.03);
  const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
  const geom = new THREE.TubeGeometry(curve, 20, radius, 8, false);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.45 });
  return new THREE.Mesh(geom, mat);
}

/**
 * Animated stream of glowing particles moving along a 3D curve or segment
 */
export function createAnimatedStream(count, color = 0xff3333, radius = 0.007) {
  const group = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color });
  const geom = new THREE.SphereGeometry(radius, 8, 8);
  const spheres = [];
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(geom, mat);
    group.add(m);
    spheres.push(m);
  }
  function updateAlongCurve(curve, time, speed = 0.7, visible = true) {
    group.visible = visible;
    if (!visible) return;
    for (let i = 0; i < spheres.length; i++) {
      const t = (time * speed + i / spheres.length) % 1;
      spheres[i].position.copy(curve.getPointAt(t));
    }
  }
  function updateAlongLine(pStart, pEnd, time, speed = 0.9, visible = true) {
    group.visible = visible;
    if (!visible) return;
    for (let i = 0; i < spheres.length; i++) {
      const t = (time * speed + i / spheres.length) % 1;
      spheres[i].position.lerpVectors(pStart, pEnd, t);
    }
  }
  return { group, updateAlongCurve, updateAlongLine };
}

/**
 * Realistic Micrometer Screw Gauge (anvil, spindle, knurled thimble, ratchet stop)
 */
export function createScrewGauge() {
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.35 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.75, roughness: 0.25 });

  // U-frame
  const frame = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.010, 12, 26, Math.PI * 1.18), darkMetal);
  frame.rotation.z = Math.PI * 0.92;
  frame.position.set(0, 0.06, 0);
  g.add(frame);

  // Anvil + Spindle
  const anvil = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.018, 10), metal);
  anvil.rotation.z = Math.PI / 2;
  anvil.position.set(-0.042, 0.06, 0);
  const spindle = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.036, 10), metal);
  spindle.rotation.z = Math.PI / 2;
  spindle.position.set(0.032, 0.06, 0);
  g.add(anvil, spindle);

  // Sleeve + Thimble + Brass Ratchet Stop
  const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.075, 16), metal);
  sleeve.rotation.z = Math.PI / 2;
  sleeve.position.set(0.085, 0.06, 0);
  const thimble = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.045, 16), darkMetal);
  thimble.rotation.z = Math.PI / 2;
  thimble.position.set(0.118, 0.06, 0);
  const ratchet = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.02, 12), brass);
  ratchet.rotation.z = Math.PI / 2;
  ratchet.position.set(0.148, 0.06, 0);
  g.add(sleeve, thimble, ratchet);

  addApparatusLabel(g, 'Screw Gauge', 0.04, 0.165, 0, 0.28, '#0f766e');

  return g;
}

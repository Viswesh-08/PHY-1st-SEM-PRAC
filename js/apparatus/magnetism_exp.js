// Realistic 3D Bench Apparatus & Live Physics Animations for Magnetic Experiments:
// Expt 3: Permeability of Free Space using Helmholtz Coil
// Expt 4: Hysteresis Loss in Transformer Core using B-H Curve Unit & CRO
// Expt 6: Hall Coefficient of Semiconducting Materials

import * as THREE from 'three';
import {
  createDigitalUnit,
  createWire,
  createScrewGauge,
  makeTextTexture,
  addApparatusLabel,
  createAnimatedStream,
  getWoodTexture
} from '../lab_helpers.js';

// =========================================================================
// EXPERIMENT 3: DC Power supply, Digital Gauss meter + Hall probe,
// Helmholtz coil with n turns, Support base & stand, Deflection compass,
// Multimeter, Connecting leads (and Rheostat)
// =========================================================================
export function buildExp3(root) {
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.65 });
  const brushedAl = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.25, metalness: 0.82 });
  const wood = new THREE.MeshStandardMaterial({ map: getWoodTexture(), roughness: 0.65 });

  // 1. DC Power Supply (cobalt enamel chassis)
  const dcSupply = createDigitalUnit('DC POWER SUPPLY', 0.44, 0.24, 0.30, 0xc7d2fe);
  dcSupply.group.position.set(-1.15, 0, -0.35);
  addApparatusLabel(dcSupply.group, 'DC Power Supply', 0, 0.34, 0, 0.36, '#1d4ed8');
  root.add(dcSupply.group);

  // 2. Digital Gauss Meter (teal enamel chassis)
  const gaussMeter = createDigitalUnit('DIGITAL GAUSS METER', 0.44, 0.24, 0.30, 0xccfBF1);
  gaussMeter.group.position.set(1.15, 0, -0.35);
  addApparatusLabel(gaussMeter.group, 'Digital Gauss Meter', 0, 0.34, 0, 0.38, '#0f766e');
  root.add(gaussMeter.group);

  // 3. Multimeter (amber housing)
  const multimeter = createDigitalUnit('MULTIMETER (A)', 0.28, 0.16, 0.24, 0xfef08a);
  multimeter.group.position.set(-1.15, 0, 0.35);
  addApparatusLabel(multimeter.group, 'Multimeter (Ammeter)', 0, 0.26, 0, 0.36, '#b45309');
  root.add(multimeter.group);

  // Rheostat (wire-wound ceramic cylinder + brass guide rod + sliding contact)
  const rheoGroup = new THREE.Group();
  rheoGroup.position.set(-0.62, 0, 0.48);
  for (const lx of [-0.18, 0.18]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.14, 0.10), darkMetal);
    leg.position.set(lx, 0.07, 0);
    rheoGroup.add(leg);
  }
  const rheoBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.34, 20), new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55 }));
  rheoBody.rotation.z = Math.PI / 2;
  rheoBody.position.y = 0.08;
  const rheoBar = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.38, 12), brushedAl);
  rheoBar.rotation.z = Math.PI / 2;
  rheoBar.position.y = 0.155;
  const rheoSlider = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.04, 0.06), darkMetal);
  rheoSlider.position.set(0, 0.16, 0);
  rheoGroup.add(rheoBody, rheoBar, rheoSlider);
  addApparatusLabel(rheoGroup, 'Rheostat', 0, 0.27, 0, 0.26, '#1d4ed8');
  root.add(rheoGroup);

  // 4. Support Base & Stand + Two Coaxial Helmholtz Coils
  const helmGroup = new THREE.Group();
  helmGroup.position.set(0, 0, -0.05);
  const basePlate = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.045, 0.58), wood);
  basePlate.position.y = 0.0225;
  basePlate.receiveShadow = true;
  helmGroup.add(basePlate);

  const coilRadius = 0.22;
  for (const cx of [-coilRadius / 2, coilRadius / 2]) {
    const bobbin = new THREE.Mesh(new THREE.TorusGeometry(coilRadius, 0.026, 16, 40), brushedAl);
    bobbin.rotation.y = Math.PI / 2;
    bobbin.position.set(cx, 0.28, 0);
    const winding = new THREE.Mesh(new THREE.TorusGeometry(coilRadius, 0.031, 14, 40), copper);
    winding.rotation.y = Math.PI / 2;
    winding.position.set(cx, 0.28, 0);
    winding.castShadow = true;
    const stem = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.08, 0.12), darkMetal);
    stem.position.set(cx, 0.06, 0);
    helmGroup.add(bobbin, winding, stem);
  }

  const centerBridge = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.18), wood);
  centerBridge.position.set(0, 0.27, 0);
  helmGroup.add(centerBridge);

  // Deflection Compass at center 'O'
  const compassBody = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.022, 24), new THREE.MeshStandardMaterial({ color: 0xfffdf7, roughness: 0.3 }));
  compassBody.position.set(0, 0.29, 0);
  const compassRim = new THREE.Mesh(new THREE.TorusGeometry(0.076, 0.006, 8, 24), copper);
  compassRim.rotation.x = Math.PI / 2;
  compassRim.position.set(0, 0.30, 0);
  const needlePivot = new THREE.Group();
  needlePivot.position.set(0, 0.306, 0);
  const needleN = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.055, 6), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
  needleN.rotation.x = Math.PI / 2;
  needleN.position.z = 0.027;
  const needleS = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.055, 6), new THREE.MeshBasicMaterial({ color: 0x1e293b }));
  needleS.rotation.x = -Math.PI / 2;
  needleS.position.z = -0.027;
  needlePivot.add(needleN, needleS);
  helmGroup.add(compassBody, compassRim, needlePivot);

  const probeRod = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.014, 0.022), darkMetal);
  probeRod.position.set(0.18, 0.32, 0);
  helmGroup.add(probeRod);

  // Animated Magnetic Flux Lines + Flowing Field Particles
  const fieldLines = new THREE.Group();
  const fieldMat = new THREE.MeshBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.0 });
  for (const offset of [-0.08, 0, 0.08]) {
    const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.58, 8), fieldMat);
    fl.rotation.z = Math.PI / 2;
    fl.position.set(0, 0.28 + offset, 0);
    fieldLines.add(fl);
  }
  const fluxStream = createAnimatedStream(6, 0x38bdf8, 0.009);
  helmGroup.add(fieldLines, fluxStream.group);
  addApparatusLabel(helmGroup, 'Helmholtz Coils & Support Stand', 0, 0.60, 0, 0.46, '#1d4ed8');
  addApparatusLabel(helmGroup, 'Deflection Compass & Hall Probe', 0, 0.42, 0.18, 0.44, '#0f766e');
  root.add(helmGroup);

  // Connecting Leads
  root.add(createWire(new THREE.Vector3(-1.02, 0.06, -0.20), new THREE.Vector3(-1.05, 0.06, 0.24), 0xef4444));
  root.add(createWire(new THREE.Vector3(-1.02, 0.06, 0.36), new THREE.Vector3(-0.80, 0.06, 0.48), 0xef4444));
  root.add(createWire(new THREE.Vector3(-0.44, 0.06, 0.48), new THREE.Vector3(-0.11, 0.06, -0.05), 0x111827));
  root.add(createWire(new THREE.Vector3(0.11, 0.06, -0.05), new THREE.Vector3(-1.05, 0.06, -0.20), 0x111827));
  root.add(createWire(new THREE.Vector3(0.32, 0.32, -0.05), new THREE.Vector3(1.05, 0.08, -0.20), 0x2563eb));

  let currentNeedleRad = 0;
  return function update(state, live, time) {
    const I = Number(state.current);
    const targetSliderX = -0.14 + I * 0.28;
    rheoSlider.position.x += (targetSliderX - rheoSlider.position.x) * 0.18;

    if (!state.powerOn) {
      dcSupply.setDisplay('OFF', 'DC Supply', '#ef4444', 0);
      multimeter.setDisplay('0.00 A', 'Ammeter', '#94a3b8', 0);
      gaussMeter.setDisplay('OFF', 'Gauss Meter', '#ef4444', 0);
      fieldMat.opacity = 0;
      fluxStream.updateAlongLine(new THREE.Vector3(-0.28, 0.28, 0), new THREE.Vector3(0.28, 0.28, 0), time, 0, false);
      currentNeedleRad += (0 - currentNeedleRad) * 0.15;
      needlePivot.rotation.y = currentNeedleRad;
      return;
    }

    const d = live.derived;
    const iNorm = Math.min(1, I / 1.2);
    dcSupply.setDisplay(`${(I * 6.5).toFixed(1)} V`, `I = ${I.toFixed(1)} A`, '#38bdf8', iNorm);
    multimeter.setDisplay(`${I.toFixed(2)} A`, 'Series Current', '#facc15', iNorm);
    gaussMeter.setDisplay(`${d.B_G.toFixed(2)} G`, `${d.B_T_1e4.toFixed(2)} ×10⁻⁴ T`, '#22c55e', iNorm);

    fieldMat.opacity = Math.min(0.65, 0.08 + iNorm * 0.55);
    fluxStream.updateAlongLine(
      new THREE.Vector3(-0.28, 0.28, 0),
      new THREE.Vector3(0.28, 0.28, 0),
      time,
      0.25 + iNorm * 0.9,
      I > 0.02
    );
    const targetRad = ((d.compassDeg || 0) * Math.PI) / 180;
    currentNeedleRad += (targetRad - currentNeedleRad) * 0.15;
    needlePivot.rotation.y = currentNeedleRad;
  };
}

// =========================================================================
// EXPERIMENT 4: B-H curve unit (12-terminal panel + transformer core specimen),
// Cathode ray Oscilloscope (CRO), Patch cords (6 cords)
// =========================================================================
export function buildExp4(root) {
  const unitBody = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.2 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.55 });
  const steelLam = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.25, metalness: 0.8 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.25, metalness: 0.82 });

  // 1. B-H Curve Unit (12-terminal top panel + laminated transformer core)
  const bhGroup = new THREE.Group();
  bhGroup.position.set(-0.62, 0, 0.05);
  const bhBox = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.18, 0.76), unitBody);
  bhBox.position.y = 0.09;
  bhBox.castShadow = true;
  bhGroup.add(bhBox);

  const panelTex = makeTextTexture('B-H CURVE UNIT (12 TERMINALS)', {
    width: 512, height: 320, bg: '#fffdf7', fg: '#0f172a', border: '#475569',
    font: 'bold 26px Segoe UI',
    subtext: 'R₁: A/B/C—D  |  Specimen: p,p & s,s  |  CRO: H, V, GND'
  });
  const panelTop = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.68), new THREE.MeshBasicMaterial({ map: panelTex }));
  panelTop.rotation.x = -Math.PI / 2;
  panelTop.position.y = 0.182;
  bhGroup.add(panelTop);

  // Mains Neon Pilot Light on B-H Unit
  const pilotMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const pilot = new THREE.Mesh(new THREE.SphereGeometry(0.015, 12, 12), pilotMat);
  pilot.position.set(-0.44, 0.19, 0.26);
  bhGroup.add(pilot);

  const termCoords = [
    [-0.40, -0.18, 0xef4444], [-0.40, -0.04, 0xef4444], [-0.40, 0.10, 0xef4444],
    [-0.22, -0.04, 0x2563eb],
    [-0.02, -0.18, 0xf59e0b], [-0.02, -0.04, 0xf59e0b],
    [0.14, -0.18, 0x10b981], [0.14, -0.04, 0x10b981],
    [0.34, -0.18, 0x3b82f6], [0.34, 0.02, 0xa855f7],
    [0.34, 0.20, 0x111827], [0.14, 0.20, 0x64748b]
  ];
  for (const [tx, tz, col] of termCoords) {
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.008, 12), copper);
    collar.position.set(tx, 0.186, tz);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.026, 12), new THREE.MeshStandardMaterial({ color: col, roughness: 0.3 }));
    sock.position.set(tx, 0.196, tz);
    bhGroup.add(collar, sock);
  }

  // Laminated Transformer Stamping Core Specimen
  const coreGroup = new THREE.Group();
  coreGroup.position.set(-0.18, 0.185, 0.16);
  for (let l = 0; l < 5; l++) {
    const sheet = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.007, 0.22), steelLam);
    sheet.position.y = 0.005 + l * 0.009;
    coreGroup.add(sheet);
  }
  const primCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 18), copper);
  primCoil.rotation.z = Math.PI / 2;
  primCoil.position.set(-0.06, 0.045, 0);
  const secCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.11, 18), copper);
  secCoil.rotation.z = Math.PI / 2;
  secCoil.position.set(0.06, 0.045, 0);
  coreGroup.add(primCoil, secCoil);
  bhGroup.add(coreGroup);

  addApparatusLabel(bhGroup, 'B-H Curve Unit (12 Terminals)', -0.15, 0.36, -0.18, 0.44, '#1d4ed8');
  addApparatusLabel(bhGroup, 'Transformer Core Specimen', -0.18, 0.35, 0.22, 0.42, '#4f46e5');
  root.add(bhGroup);

  // 2. Cathode Ray Oscilloscope (CRO) with CRT Visor Hood & Rotating Knobs
  const croGroup = new THREE.Group();
  croGroup.position.set(0.85, 0, -0.05);
  const croBody = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.46, 0.56), new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.38, metalness: 0.25 }));
  croBody.position.y = 0.23;
  croBody.castShadow = true;
  croGroup.add(croBody);

  const croBezel = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.42, 0.02), darkMetal);
  croBezel.position.set(0, 0.23, 0.282);
  croGroup.add(croBezel);

  // CRT Sun/Glare Hood around Phosphor Screen
  const crtHood = new THREE.Mesh(new THREE.BoxGeometry(0.39, 0.33, 0.04), darkMetal);
  crtHood.position.set(-0.12, 0.25, 0.285);
  croGroup.add(crtHood);

  const croCanvas = document.createElement('canvas');
  croCanvas.width = 320; croCanvas.height = 260;
  const cctx = croCanvas.getContext('2d');
  const croTex = new THREE.CanvasTexture(croCanvas);
  croTex.colorSpace = THREE.SRGBColorSpace;
  const croScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 0.29), new THREE.MeshBasicMaterial({ map: croTex }));
  croScreen.position.set(-0.12, 0.25, 0.307);
  croGroup.add(croScreen);

  const croKnobs = [];
  for (let kx = 0; kx < 2; kx++) {
    for (let ky = 0; ky < 3; ky++) {
      const k = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.028, 0.028, 16), darkMetal);
      k.rotation.x = Math.PI / 2;
      k.position.set(0.14 + kx * 0.11, 0.14 + ky * 0.10, 0.298);
      croGroup.add(k);
      croKnobs.push(k);
    }
  }
  addApparatusLabel(croGroup, 'Cathode Ray Oscilloscope (CRO)', 0, 0.56, 0, 0.48, '#0f766e');
  root.add(croGroup);
  addApparatusLabel(root, 'Patch Cords (6)', 0.18, 0.22, 0.25, 0.28, '#1d4ed8');

  // Six Patch Cords
  root.add(createWire(new THREE.Vector3(-1.02, 0.20, -0.13), new THREE.Vector3(-0.84, 0.20, 0.01), 0xef4444));
  root.add(createWire(new THREE.Vector3(-0.64, 0.20, -0.13), new THREE.Vector3(-0.86, 0.23, 0.21), 0xf59e0b));
  root.add(createWire(new THREE.Vector3(-0.48, 0.20, -0.13), new THREE.Vector3(-0.74, 0.23, 0.21), 0x10b981));
  root.add(createWire(new THREE.Vector3(-0.28, 0.20, -0.13), new THREE.Vector3(0.62, 0.10, 0.23), 0x3b82f6));
  root.add(createWire(new THREE.Vector3(-0.28, 0.20, 0.07), new THREE.Vector3(0.74, 0.10, 0.23), 0xa855f7));
  root.add(createWire(new THREE.Vector3(-0.28, 0.20, 0.25), new THREE.Vector3(0.86, 0.10, 0.23), 0x111827));

  return function update(state, live, time) {
    pilotMat.color.setHex(live.derived.powerOn ? 0x22c55e : 0x7f1d1d);
    croKnobs[0].rotation.y = Number(state.hGain) * 1.5;
    croKnobs[1].rotation.y = Number(state.vGain) * 1.5;

    cctx.fillStyle = '#03150b';
    cctx.fillRect(0, 0, 320, 260);
    cctx.strokeStyle = 'rgba(34, 197, 94, 0.24)';
    cctx.lineWidth = 1;
    for (let x = 20; x <= 300; x += 28) {
      cctx.beginPath(); cctx.moveTo(x, 10); cctx.lineTo(x, 250); cctx.stroke();
    }
    for (let y = 10; y <= 250; y += 24) {
      cctx.beginPath(); cctx.moveTo(20, y); cctx.lineTo(300, y); cctx.stroke();
    }
    cctx.strokeStyle = 'rgba(74, 222, 128, 0.48)';
    cctx.beginPath(); cctx.moveTo(160, 10); cctx.lineTo(160, 250); cctx.stroke();
    cctx.beginPath(); cctx.moveTo(20, 130); cctx.lineTo(300, 130); cctx.stroke();

    if (live.derived.powerOn && live.derived.points?.length) {
      const pts = live.derived.points;
      cctx.strokeStyle = '#4ade80';
      cctx.lineWidth = 3;
      cctx.shadowColor = '#22c55e';
      cctx.shadowBlur = 8;
      cctx.beginPath();
      pts.forEach((p, idx) => {
        const sx = 160 + p.x * 26;
        const sy = 130 - p.y * 26;
        if (idx === 0) cctx.moveTo(sx, sy);
        else cctx.lineTo(sx, sy);
      });
      cctx.closePath();
      cctx.stroke();
      cctx.shadowBlur = 0;

      const tIdx = Math.floor(((time * 0.28) % 1) * (pts.length - 1));
      const dot = pts[tIdx];
      cctx.fillStyle = '#dcfce7';
      cctx.beginPath();
      cctx.arc(160 + dot.x * 26, 130 - dot.y * 26, 5.5, 0, Math.PI * 2);
      cctx.fill();
    } else {
      cctx.fillStyle = '#ef4444';
      cctx.font = 'bold 20px monospace';
      cctx.textAlign = 'center';
      cctx.fillText('CRO STANDBY', 160, 130);
    }
    croTex.needsUpdate = true;
  };
}

// =========================================================================
// EXPERIMENT 6: Two solenoids, Constant current supply, Four probe,
// Digital gauss meter, Hall effect apparatus (CCG, digital millivoltmeter,
// Hall probe on wooden stand), Screw gauge
// =========================================================================
export function buildExp6(root) {
  const iron = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.65 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.25, metalness: 0.82 });
  const wood = new THREE.MeshStandardMaterial({ map: getWoodTexture(), roughness: 0.65 });

  // 1. Heavy Cast-Iron U-Yoke & Two Solenoids
  const magBase = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.06, 0.36), iron);
  magBase.position.set(0, 0.03, -0.20);
  magBase.castShadow = true;
  root.add(magBase);

  for (const sx of [-0.22, 0.22]) {
    const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.24), iron);
    bracket.position.set(sx * 1.45, 0.16, -0.20);
    const sol = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.25, 24), copper);
    sol.rotation.z = Math.PI / 2;
    sol.position.set(sx, 0.22, -0.20);
    sol.castShadow = true;
    const corePole = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.31, 18), iron);
    corePole.rotation.z = Math.PI / 2;
    corePole.position.set(sx * 0.82, 0.22, -0.20);
    root.add(bracket, sol, corePole);
  }
  addApparatusLabel(root, 'Two Solenoids', 0, 0.44, -0.20, 0.34, '#1d4ed8');

  const solSupply = createDigitalUnit('SOLENOID SUPPLY', 0.42, 0.24, 0.28, 0xc7d2fe);
  solSupply.group.position.set(-1.15, 0, -0.30);
  addApparatusLabel(solSupply.group, 'Constant Current Supply', 0, 0.34, 0, 0.40, '#1d4ed8');
  root.add(solSupply.group);

  const gaussMeter = createDigitalUnit('DIGITAL GAUSS METER', 0.42, 0.24, 0.28, 0xccfBF1);
  gaussMeter.group.position.set(1.15, 0, -0.30);
  addApparatusLabel(gaussMeter.group, 'Digital Gauss Meter', 0, 0.34, 0, 0.38, '#0f766e');
  root.add(gaussMeter.group);

  const ccgUnit = createDigitalUnit('HALL CCG (mA)', 0.40, 0.20, 0.26, 0xf1f5f9);
  ccgUnit.group.position.set(-0.75, 0, 0.45);
  addApparatusLabel(ccgUnit.group, 'Constant Current Generator (CCG)', 0, 0.30, 0, 0.44, '#4f46e5');
  root.add(ccgUnit.group);

  const mvMeter = createDigitalUnit('MILLI VOLTMETER (V_H)', 0.40, 0.20, 0.26, 0xfef3c7);
  mvMeter.group.position.set(0.15, 0, 0.45);
  addApparatusLabel(mvMeter.group, 'Digital Millivoltmeter', 0, 0.30, 0, 0.38, '#b45309');
  root.add(mvMeter.group);

  // Four Probe
  const fourProbe = new THREE.Group();
  fourProbe.position.set(0, 0.06, -0.20);
  const fpStem = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.20, 0.03), iron);
  fpStem.position.y = 0.10;
  const fpTip = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 0.015), new THREE.MeshStandardMaterial({ color: 0x0284c7 }));
  fpTip.position.y = 0.20;
  fourProbe.add(fpStem, fpTip);
  addApparatusLabel(fourProbe, 'Four Probe', 0, 0.31, 0, 0.26, '#0f766e');
  root.add(fourProbe);

  // Hall Probe on Wooden Stand + Animated Lorentz Charge Carriers
  const hallProbe = new THREE.Group();
  hallProbe.position.set(0.55, 0.0, 0.35);
  const hpStand = new THREE.Mesh(new THREE.BoxGeometry(0.095, 0.03, 0.095), wood);
  hpStand.position.y = 0.015;
  const hpRod = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.22, 0.02), wood);
  hpRod.position.y = 0.13;
  const hpCrystal = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.045, 0.012), new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65 }));
  hpCrystal.position.y = 0.22;
  hallProbe.add(hpStand, hpRod, hpCrystal);
  addApparatusLabel(hallProbe, 'Hall Probe (Wooden Stand)', 0, 0.32, 0, 0.40, '#4f46e5');
  root.add(hallProbe);

  // Animated Magnetic Flux Stream in Solenoid Gap
  const fluxStream = createAnimatedStream(5, 0x38bdf8, 0.008);
  root.add(fluxStream.group);

  // Screw Gauge
  const sg = createScrewGauge();
  sg.position.set(0.95, 0.0, 0.42);
  root.add(sg);

  root.add(createWire(new THREE.Vector3(-0.94, 0.06, -0.25), new THREE.Vector3(-0.34, 0.12, -0.20), 0xef4444));
  root.add(createWire(new THREE.Vector3(-0.55, 0.06, 0.45), new THREE.Vector3(-0.04, 0.15, -0.05), 0x16a34a));
  root.add(createWire(new THREE.Vector3(0.05, 0.06, 0.45), new THREE.Vector3(0.04, 0.15, -0.05), 0xdc2626));

  return function update(state, live, time) {
    const isCal = state.stage === 'calibration';
    // Smooth probe swap animation!
    fourProbe.position.x += ((isCal ? 0 : 0.72) - fourProbe.position.x) * 0.14;
    fourProbe.position.y += ((isCal ? 0.06 : 0.0) - fourProbe.position.y) * 0.14;
    fourProbe.position.z += ((isCal ? -0.20 : 0.25) - fourProbe.position.z) * 0.14;

    hallProbe.position.x += ((isCal ? 0.55 : 0) - hallProbe.position.x) * 0.14;
    hallProbe.position.z += ((isCal ? 0.35 : -0.20) - hallProbe.position.z) * 0.14;

    const d = live.derived;
    const solNorm = (Number(state.solenoidI) - 1) / 4;
    const sampNorm = (Number(state.sampleI) - 1) / 4;

    fluxStream.updateAlongLine(
      new THREE.Vector3(-0.08, 0.22, -0.20),
      new THREE.Vector3(0.08, 0.22, -0.20),
      time,
      0.3 + solNorm * 0.9,
      true
    );

    solSupply.setDisplay(`${Number(state.solenoidI).toFixed(1)} A`, `B = ${d.B.toFixed(3)} T`, '#38bdf8', solNorm);
    if (isCal) {
      gaussMeter.setDisplay(`${d.B.toFixed(3)} T`, `${(d.B * 1e4).toFixed(0)} G`, '#22c55e', solNorm);
      ccgUnit.setDisplay('STANDBY', 'Part 1: Cal', '#94a3b8', 0);
      mvMeter.setDisplay('0.00 mV', 'Hall V_H', '#94a3b8', 0);
    } else {
      gaussMeter.setDisplay('OFF', 'Swap Done', '#64748b', 0);
      ccgUnit.setDisplay(`${Number(state.sampleI).toFixed(1)} mA`, 'CCG Active', '#22c55e', sampNorm);
      mvMeter.setDisplay(`${(d.VH * 1000).toFixed(2)} mV`, `R_H=${d.RH.toFixed(4)}`, '#facc15', sampNorm);
    }
  };
}

// Realistic 3D Bench Apparatus & Live Physics Animations for Semiconductor & Circuit Experiments:
// Expt 5: Band Gap of a Semiconductor (Oil Beaker + Diode + Thermometer + Meters)
// Expt 7: Specific Resistance using Metre Bridge + Screw Gauge
// Expt 8: Resonance Frequency in Series LCR Circuit
// Expt 9: V-I Characteristics of a Solar Cell

import * as THREE from 'three';
import {
  createDigitalUnit,
  createAnalogMeter,
  createWire,
  createScrewGauge,
  addApparatusLabel,
  createAnimatedStream,
  getWoodTexture
} from '../lab_helpers.js';

// =========================================================================
// EXPERIMENT 5: Regulated Power supply, Voltmeter, Micro ammeter,
// P-N Diode, Thermometer, Oil, Beaker (with heating system)
// =========================================================================
export function buildExp5(root) {
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.55 });
  const brushedAl = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.8 });

  const rps = createDigitalUnit('REGULATED SUPPLY', 0.44, 0.24, 0.28, 0xc7d2fe);
  rps.group.position.set(-1.12, 0, -0.10);
  addApparatusLabel(rps.group, 'Regulated Power Supply', 0, 0.34, 0, 0.40, '#0f766e');
  root.add(rps.group);

  const voltmeter = createAnalogMeter('V (0-2V)', false, 0.28, 0.24, 0.20, 0x334155);
  voltmeter.group.position.set(-0.55, 0, -0.25);
  addApparatusLabel(voltmeter.group, 'Voltmeter', 0, 0.32, 0, 0.28, '#0f766e');
  root.add(voltmeter.group);

  const microAmmeter = createAnalogMeter('μA', false, 0.28, 0.24, 0.20, 0x1e3a8a);
  microAmmeter.group.position.set(-0.55, 0, 0.25);
  addApparatusLabel(microAmmeter.group, 'Micro Ammeter (μA)', 0, 0.32, 0, 0.34, '#0f766e');
  root.add(microAmmeter.group);

  // Heating System + Glass Beaker + Amber Oil + Rising Thermal Convection Bubbles
  const heater = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.09, 28), darkMetal);
  heater.position.set(0.55, 0.045, 0);
  heater.castShadow = true;
  root.add(heater);

  const hotPlateMat = new THREE.MeshStandardMaterial({ color: 0x334155, emissive: 0x000000, roughness: 0.4 });
  const hotPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.014, 28), hotPlateMat);
  hotPlate.position.set(0.55, 0.095, 0);
  root.add(hotPlate);

  const beakerGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.34, 28, 1, true),
    new THREE.MeshPhysicalMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.38, roughness: 0.04, side: THREE.DoubleSide })
  );
  beakerGlass.position.set(0.55, 0.27, 0);
  const beakerRim = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.005, 8, 28), brushedAl);
  beakerRim.rotation.x = Math.PI / 2;
  beakerRim.position.set(0.55, 0.44, 0);
  root.add(beakerGlass, beakerRim);

  const oil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.142, 0.142, 0.24, 24),
    new THREE.MeshPhysicalMaterial({ color: 0xfacc15, transparent: true, opacity: 0.56, roughness: 0.12 })
  );
  oil.position.set(0.55, 0.22, 0);
  root.add(oil);

  // Animated convection bubbles inside the oil
  const bubbles = [];
  const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xfef9c3, transparent: true, opacity: 0.65 });
  const bubbleGeo = new THREE.SphereGeometry(0.006, 8, 8);
  for (let b = 0; b < 10; b++) {
    const bm = new THREE.Mesh(bubbleGeo, bubbleMat);
    const angle = (b / 10) * Math.PI * 2;
    const rad = 0.03 + (b % 3) * 0.032;
    bm.userData = { bx: 0.55 + Math.cos(angle) * rad, bz: Math.sin(angle) * rad, offset: b * 0.1 };
    root.add(bm);
    bubbles.push(bm);
  }

  // Reverse-Biased P-N Diode with silver cathode band
  const diodeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.05, 16), darkMetal);
  diodeBody.rotation.z = Math.PI / 2;
  diodeBody.position.set(0.51, 0.20, 0.02);
  const diodeBand = new THREE.Mesh(new THREE.CylinderGeometry(0.0168, 0.0168, 0.012, 16), new THREE.MeshBasicMaterial({ color: 0xf8fafc }));
  diodeBand.rotation.z = Math.PI / 2;
  diodeBand.position.set(0.53, 0.20, 0.02);
  root.add(diodeBody, diodeBand);

  // Thermometer with smoothly moving Mercury Column
  const thermStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.011, 0.011, 0.42, 14),
    new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.65 })
  );
  thermStem.position.set(0.61, 0.39, -0.02);
  const thermBulb = new THREE.Mesh(new THREE.SphereGeometry(0.019, 14, 14), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
  thermBulb.position.set(0.61, 0.20, -0.02);
  const mercuryCol = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 1, 10), new THREE.MeshBasicMaterial({ color: 0xdc2626 }));
  mercuryCol.position.set(0.61, 0.20, -0.02);
  root.add(thermStem, thermBulb, mercuryCol);

  addApparatusLabel(root, 'Beaker, Oil & Heater', 0.55, 0.51, 0.14, 0.36, '#b45309');
  addApparatusLabel(root, 'Thermometer', 0.65, 0.67, -0.06, 0.28, '#dc2626');
  addApparatusLabel(root, 'P-N Diode (in Oil)', 0.42, 0.34, 0.12, 0.32, '#0f766e');

  root.add(createWire(new THREE.Vector3(-0.90, 0.08, -0.05), new THREE.Vector3(-0.68, 0.05, -0.25), 0xef4444));
  root.add(createWire(new THREE.Vector3(-0.42, 0.05, 0.25), new THREE.Vector3(0.49, 0.40, 0.02), 0xef4444));
  root.add(createWire(new THREE.Vector3(-0.90, 0.08, 0.05), new THREE.Vector3(0.53, 0.40, 0.02), 0x111827));

  let smoothH = 0.22;
  return function update(state, live, time) {
    const tempC = Number(state.tempC);
    const targetH = 0.14 + ((tempC - 40) / 40) * 0.20;
    smoothH += (targetH - smoothH) * 0.15;
    mercuryCol.scale.set(1, smoothH, 1);
    mercuryCol.position.y = 0.20 + smoothH / 2;

    if (state.heaterOn) {
      const glow = 0.6 + 0.3 * Math.sin(time * 5);
      hotPlateMat.color.setHex(0xef4444);
      hotPlateMat.emissive.setRGB(glow, 0.12, 0.02);
    } else {
      hotPlateMat.color.setHex(0x334155);
      hotPlateMat.emissive.setHex(0x000000);
    }

    // Convection bubbles rise gently when warm/heating
    const bSpeed = state.heaterOn ? 0.55 : 0.15;
    bubbles.forEach(bm => {
      const p = (time * bSpeed + bm.userData.offset) % 1;
      bm.position.set(bm.userData.bx, 0.11 + p * 0.21, bm.userData.bz);
      bm.visible = state.heaterOn || tempC >= 55;
    });

    if (!state.powerOn) {
      rps.setDisplay('OFF', '0.00 V', '#ef4444', 0);
      voltmeter.setNeedle(0);
      microAmmeter.setNeedle(0);
    } else {
      rps.setDisplay('0.50 V', `${state.diodeType} Rev Bias`, '#22c55e', 0.4);
      voltmeter.setNeedle(0.25);
      microAmmeter.setNeedle(Math.min(1, (live.derived.I_uA || 0) / 160));
    }
  };
}

// =========================================================================
// EXPERIMENT 7: Metre bridge, coil of given wire, Lechlanche cell (Bt),
// Key (K), P & Q bridge wire, Galvanometer, High resistance, Jockey,
// Known resistance box (R), Screw gauge
// =========================================================================
export function buildExp7(root) {
  const wood = new THREE.MeshStandardMaterial({ map: getWoodTexture(), roughness: 0.65 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.22, metalness: 0.85 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4 });

  const mbGroup = new THREE.Group();
  mbGroup.position.set(0, 0, 0.25);
  const mbBoard = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.05, 0.35), wood);
  mbBoard.position.y = 0.025;
  mbBoard.castShadow = true;
  mbGroup.add(mbBoard);

  const sCanvas = document.createElement('canvas');
  sCanvas.width = 1024; sCanvas.height = 96;
  const sctx = sCanvas.getContext('2d');
  sctx.fillStyle = '#fffbeb'; sctx.fillRect(0, 0, 1024, 96);
  sctx.fillStyle = '#0f172a';
  for (let cm = 0; cm <= 100; cm++) {
    const x = 12 + cm * 10;
    const h = cm % 10 === 0 ? 36 : cm % 5 === 0 ? 24 : 14;
    sctx.fillRect(x, 0, 2, h);
    if (cm % 10 === 0) {
      sctx.font = 'bold 20px monospace';
      sctx.textAlign = 'center';
      sctx.fillText(`${cm}`, x, 62);
    }
  }
  const scaleStrip = new THREE.Mesh(new THREE.PlaneGeometry(1.50, 0.08), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(sCanvas) }));
  scaleStrip.rotation.x = -Math.PI / 2;
  scaleStrip.position.set(0, 0.052, 0.08);
  mbGroup.add(scaleStrip);

  const bridgeWire = new THREE.Mesh(
    new THREE.CylinderGeometry(0.0025, 0.0025, 1.50, 8),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 })
  );
  bridgeWire.rotation.z = Math.PI / 2;
  bridgeWire.position.set(0, 0.056, 0.13);
  mbGroup.add(bridgeWire);

  for (const sx of [-0.72, 0.72]) {
    const endStrip = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.015, 0.24), brass);
    endStrip.position.set(sx, 0.058, 0.02);
    mbGroup.add(endStrip);
  }
  const midStrip = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.015, 0.06), brass);
  midStrip.position.set(0, 0.058, -0.07);
  mbGroup.add(midStrip);

  const jockey = new THREE.Group();
  jockey.position.set(0, 0.056, 0.13);
  const jHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.007, 0.14, 14), darkMetal);
  jHandle.position.y = 0.075;
  const jTip = new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.02, 10), brass);
  jTip.rotation.x = Math.PI;
  jTip.position.y = 0.01;
  jockey.add(jHandle, jTip);
  addApparatusLabel(jockey, 'Jockey (J)', 0, 0.21, 0, 0.24, '#0f766e');
  mbGroup.add(jockey);
  addApparatusLabel(mbGroup, 'Metre Bridge (1m Wire & Scale)', 0, 0.18, -0.16, 0.46, '#0f766e');
  root.add(mbGroup);

  const rBox = new THREE.Group();
  rBox.position.set(-0.48, 0, -0.25);
  const rBody = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.24), wood);
  rBody.position.y = 0.07;
  const rTop = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.012, 0.24), darkMetal);
  rTop.position.y = 0.146;
  rBox.add(rBody, rTop);
  const plugs = [];
  for (let i = 0; i < 6; i++) {
    const plug = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.036, 12), brass);
    plug.position.set(-0.13 + i * 0.052, 0.165, 0);
    rBox.add(plug);
    plugs.push(plug);
  }
  addApparatusLabel(rBox, 'Known Resistance Box (R)', 0, 0.26, 0, 0.40, '#b45309');
  root.add(rBox);

  const wireCoil = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 12, 28), brass);
  wireCoil.rotation.x = Math.PI / 2;
  wireCoil.position.set(0.48, 0.03, -0.22);
  root.add(wireCoil);
  const wireCoilLbl = addApparatusLabel(root, 'Coil of Given Wire (S)', 0.48, 0.16, -0.22, 0.36, '#b45309');

  const galv = createAnalogMeter('G', true, 0.26, 0.22, 0.18, 0x0f766e);
  galv.group.position.set(0, 0, -0.35);
  addApparatusLabel(galv.group, 'Galvanometer (G)', 0, 0.30, 0, 0.32, '#0f766e');
  root.add(galv.group);

  const highRes = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.12), darkMetal);
  highRes.position.set(-0.22, 0.04, -0.45);
  root.add(highRes);
  addApparatusLabel(root, 'High Resistance (HR)', -0.22, 0.16, -0.45, 0.34, '#334155');

  // Leclanché Cell glass jar + electrolyte + carbon/zinc rods
  const cell = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.22, 0.18),
    new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.48, roughness: 0.08 })
  );
  cell.position.set(-1.12, 0.11, -0.15);
  const cellLiquid = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.15, 0.16),
    new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 })
  );
  cellLiquid.position.set(-1.12, 0.08, -0.15);
  const cellCap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.26, 12), darkMetal);
  cellCap.position.set(-1.12, 0.13, -0.15);
  const zincRod = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.24, 10), new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8 }));
  zincRod.position.set(-1.07, 0.12, -0.15);
  root.add(cell, cellLiquid, cellCap, zincRod);
  addApparatusLabel(root, 'Leclanché Cell (Bt)', -1.12, 0.32, -0.15, 0.34, '#1d4ed8');

  const keyBase = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.03, 0.10), wood);
  keyBase.position.set(-1.12, 0.015, 0.18);
  const keyPlug = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.05, 10), brass);
  keyPlug.position.set(-1.12, 0.05, 0.18);
  root.add(keyBase, keyPlug);
  addApparatusLabel(root, 'Plug Key (K)', -1.12, 0.17, 0.18, 0.26, '#b45309');

  const sg = createScrewGauge();
  sg.position.set(1.05, 0, -0.15);
  root.add(sg);

  root.add(createWire(new THREE.Vector3(-1.03, 0.18, -0.15), new THREE.Vector3(-0.72, 0.07, 0.25), 0xef4444));
  root.add(createWire(new THREE.Vector3(-1.03, 0.03, 0.18), new THREE.Vector3(0.72, 0.07, 0.25), 0x111827));
  root.add(createWire(new THREE.Vector3(0, 0.07, 0.18), new THREE.Vector3(0, 0.04, -0.25), 0x2563eb));

  return function update(state, live) {
    const l = Number(state.jockeyPos);
    const targetJX = -0.75 + (l / 100) * 1.50;
    jockey.position.x += (targetJX - jockey.position.x) * 0.2;

    const targetRBoxX = state.gapMode === 'left' ? -0.48 : 0.48;
    const targetCoilX = state.gapMode === 'left' ? 0.48 : -0.48;
    rBox.position.x += (targetRBoxX - rBox.position.x) * 0.14;
    wireCoil.position.x += (targetCoilX - wireCoil.position.x) * 0.14;
    wireCoilLbl.position.x = wireCoil.position.x;

    keyPlug.position.y += ((state.keyClosed ? 0.045 : 0.095) - keyPlug.position.y) * 0.2;

    const R = Number(state.R);
    plugs.forEach((p, idx) => {
      const ty = idx < R ? 0.195 : 0.165;
      p.position.y += (ty - p.position.y) * 0.2;
    });

    galv.setNeedle((live.derived.galvDefl || 0) / 30);
  };
}

// =========================================================================
// EXPERIMENT 8: Inductance (L), Resistor (R), Capacitor (C1, C2, C3),
// Audio Frequency Function Generator, Ammeter (mA), Voltmeter (V), Wires
// =========================================================================
export function buildExp8(root) {
  const copper = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.25, metalness: 0.82 });

  const fg = createDigitalUnit('FUNCTION GENERATOR', 0.48, 0.26, 0.30, 0xc7d2fe);
  fg.group.position.set(-1.05, 0, -0.15);
  addApparatusLabel(fg.group, 'Function Generator (AC)', 0, 0.35, 0, 0.40, '#1d4ed8');
  root.add(fg.group);

  const voltmeter = createAnalogMeter('V (AC)', false, 0.28, 0.22, 0.18, 0x334155);
  voltmeter.group.position.set(-0.45, 0, -0.25);
  addApparatusLabel(voltmeter.group, 'Voltmeter (V)', 0, 0.30, 0, 0.28, '#0f766e');
  root.add(voltmeter.group);

  const board = new THREE.Mesh(
    new THREE.BoxGeometry(1.16, 0.04, 0.46),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5 })
  );
  board.position.set(0.32, 0.02, -0.10);
  root.add(board);

  // Ceramic Power Resistor R with colored bands
  const res = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.16, 18), new THREE.MeshStandardMaterial({ color: 0xe2e8f0 }));
  res.rotation.z = Math.PI / 2;
  res.position.set(-0.05, 0.08, -0.10);
  root.add(res);
  for (const [bx, col] of [[-0.09, 0xdc2626], [-0.05, 0x111827], [-0.01, 0xd97706]]) {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.033, 0.014, 18), new THREE.MeshBasicMaterial({ color: col }));
    band.rotation.z = Math.PI / 2;
    band.position.set(bx, 0.08, -0.10);
    root.add(band);
  }
  addApparatusLabel(root, 'Resistor (R)', -0.05, 0.21, -0.10, 0.26, '#dc2626');

  // Inductor Coil L (with resonant magnetic field glow)
  const indMat = new THREE.MeshStandardMaterial({ color: 0xb45309, emissive: 0x000000, roughness: 0.25, metalness: 0.82 });
  const ind = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.20, 22), indMat);
  ind.rotation.z = Math.PI / 2;
  ind.position.set(0.30, 0.10, -0.10);
  root.add(ind);
  addApparatusLabel(root, 'Inductance (L)', 0.30, 0.24, -0.10, 0.28, '#b45309');

  const capMeshes = {};
  ['C1', 'C2', 'C3'].forEach((cname, i) => {
    const cm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.11, 18),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.25, metalness: 0.3 })
    );
    cm.position.set(0.65 + i * 0.09, 0.10, -0.10);
    root.add(cm);
    capMeshes[cname] = cm;
  });
  addApparatusLabel(root, 'Capacitors (C₁, C₂, C₃)', 0.74, 0.24, -0.10, 0.38, '#1d4ed8');

  const ammeter = createAnalogMeter('mA (AC)', false, 0.30, 0.24, 0.20, 0x0f766e);
  ammeter.group.position.set(0.30, 0, 0.42);
  addApparatusLabel(ammeter.group, 'Ammeter (mA)', 0, 0.32, 0, 0.30, '#0f766e');
  root.add(ammeter.group);

  root.add(createWire(new THREE.Vector3(-0.81, 0.08, -0.15), new THREE.Vector3(-0.59, 0.05, -0.25), 0xef4444));
  root.add(createWire(new THREE.Vector3(-0.31, 0.05, -0.25), new THREE.Vector3(-0.15, 0.08, -0.10), 0xef4444));
  root.add(createWire(new THREE.Vector3(0.84, 0.08, -0.10), new THREE.Vector3(0.45, 0.05, 0.42), 0x2563eb));
  root.add(createWire(new THREE.Vector3(0.15, 0.05, 0.42), new THREE.Vector3(-0.81, 0.08, -0.05), 0x111827));

  return function update(state, live, time) {
    for (const [cname, mesh] of Object.entries(capMeshes)) {
      const isSel = cname === state.capSelect;
      mesh.material.color.setHex(isSel ? 0x16a34a : 0x2563eb);
      const ts = isSel ? 1.18 : 0.92;
      mesh.scale.x += (ts - mesh.scale.x) * 0.2;
      mesh.scale.y = mesh.scale.x;
      mesh.scale.z = mesh.scale.x;
    }
    if (!state.fgOn) {
      fg.setDisplay('OFF', 'Sine Wave', '#ef4444', 0);
      indMat.emissive.setHex(0x000000);
      voltmeter.setNeedle(0);
      ammeter.setNeedle(0);
      return;
    }
    const d = live.derived;
    const fNorm = (d.freq - 500) / 8000;
    const resPulse = Math.max(0, (d.I_mA / 11.5) * (0.5 + 0.5 * Math.sin(time * 10)));
    indMat.emissive.setRGB(0.15 * resPulse, 0.35 * resPulse, 0.05);

    fg.setDisplay(`${d.freq} Hz`, `I = ${d.I_mA.toFixed(2)} mA`, '#38bdf8', fNorm);
    voltmeter.setNeedle(0.5);
    ammeter.setNeedle(Math.min(1, d.I_mA / 12.5));
  };
}

// =========================================================================
// EXPERIMENT 9: Solar cell, 100-watt lamp, wooden plank, Voltmeter,
// Ammeter, Different types of load resistances (band switch)
// =========================================================================
export function buildExp9(root) {
  const wood = new THREE.MeshStandardMaterial({ map: getWoodTexture(), roughness: 0.65 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.55 });

  const plank = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.045, 0.44), wood);
  plank.position.set(-0.20, 0.0225, -0.15);
  plank.receiveShadow = true;
  root.add(plank);

  const lampStand = new THREE.Group();
  lampStand.position.set(-0.85, 0.045, -0.15);
  const lPost = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.024, 0.28, 14), darkMetal);
  lPost.position.y = 0.14;
  const lHood = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.16, 24, 1, true), darkMetal);
  lHood.rotation.z = -Math.PI / 2;
  lHood.position.set(0.06, 0.28, 0);
  const bulbMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 18), bulbMat);
  bulb.position.set(0.11, 0.28, 0);
  const lampLight = new THREE.PointLight(0xfef08a, 1.6, 2.5);
  lampLight.position.set(0.22, 0.28, 0);
  lampStand.add(lPost, lHood, bulb, lampLight);
  addApparatusLabel(lampStand, '100-Watt Lamp', 0.04, 0.45, 0, 0.32, '#d97706');
  root.add(lampStand);

  const beamMat = new THREE.MeshBasicMaterial({ color: 0xfef08a, transparent: true, opacity: 0.16, side: THREE.DoubleSide });
  const lightBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 1.05, 18, 1, true), beamMat);
  lightBeam.rotation.z = Math.PI / 2;
  lightBeam.position.set(-0.22, 0.32, -0.15);
  const photonStream = createAnimatedStream(7, 0xfef08a, 0.011);
  root.add(lightBeam, photonStream.group);

  // Solar Cell with realistic Silicon PV grid texture
  const pvCanvas = document.createElement('canvas');
  pvCanvas.width = 256; pvCanvas.height = 256;
  const pctx = pvCanvas.getContext('2d');
  pctx.fillStyle = '#1e3a8a';
  pctx.fillRect(0, 0, 256, 256);
  pctx.strokeStyle = '#93c5fd';
  pctx.lineWidth = 2;
  for (let i = 16; i < 256; i += 24) {
    pctx.beginPath(); pctx.moveTo(i, 0); pctx.lineTo(i, 256); pctx.stroke();
  }
  pctx.strokeStyle = '#e2e8f0';
  pctx.lineWidth = 4;
  pctx.beginPath(); pctx.moveTo(0, 85); pctx.lineTo(256, 85); pctx.stroke();
  pctx.beginPath(); pctx.moveTo(0, 170); pctx.lineTo(256, 170); pctx.stroke();
  const pvTex = new THREE.CanvasTexture(pvCanvas);
  pvTex.colorSpace = THREE.SRGBColorSpace;

  const cellGroup = new THREE.Group();
  cellGroup.position.set(0.35, 0.045, -0.15);
  const cBox = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.28), darkMetal);
  cBox.position.y = 0.25;
  const pvSurface = new THREE.Mesh(
    new THREE.PlaneGeometry(0.24, 0.24),
    new THREE.MeshStandardMaterial({ map: pvTex, metalness: 0.6, roughness: 0.18 })
  );
  pvSurface.rotation.y = -Math.PI / 2;
  pvSurface.position.set(-0.032, 0.25, 0);
  cellGroup.add(cBox, pvSurface);
  addApparatusLabel(cellGroup, 'Solar Cell (Wooden Plank)', 0, 0.46, 0, 0.40, '#1d4ed8');
  root.add(cellGroup);

  const voltmeter = createAnalogMeter('V (0-2V/4V)', false, 0.28, 0.24, 0.20, 0x1e3a8a);
  voltmeter.group.position.set(0.95, 0, -0.25);
  addApparatusLabel(voltmeter.group, 'Voltmeter (0-2V / 4V)', 0, 0.32, 0, 0.36, '#1d4ed8');
  root.add(voltmeter.group);

  const ammeter = createAnalogMeter('mA / μA', false, 0.28, 0.24, 0.20, 0x0f766e);
  ammeter.group.position.set(0.95, 0, 0.28);
  addApparatusLabel(ammeter.group, 'Ammeter (250μA / 2.5mA)', 0, 0.32, 0, 0.40, '#0f766e');
  root.add(ammeter.group);

  const rlBox = createDigitalUnit('LOAD R_L SWITCH', 0.42, 0.18, 0.26, 0xfef3c7);
  rlBox.group.position.set(0.30, 0, 0.42);
  addApparatusLabel(rlBox.group, 'Load Resistances (R_L)', 0, 0.27, 0, 0.38, '#b45309');
  root.add(rlBox.group);

  root.add(createWire(new THREE.Vector3(0.38, 0.14, -0.15), new THREE.Vector3(0.81, 0.05, -0.25), 0xef4444));
  root.add(createWire(new THREE.Vector3(0.38, 0.10, -0.15), new THREE.Vector3(0.51, 0.05, 0.42), 0x111827));
  root.add(createWire(new THREE.Vector3(0.51, 0.05, 0.42), new THREE.Vector3(0.81, 0.05, 0.28), 0xef4444));

  const rlOrder = ['0', '50', '250', '500', '750', '1000', '5000', '10000', 'inf'];
  return function update(state, live, time) {
    const isLamp = state.lightMode === 'lamp';
    lampStand.visible = isLamp;
    const on = !!state.lampOn;
    bulbMat.color.setHex(on ? 0xfef08a : 0x475569);
    lampLight.intensity = on ? (isLamp ? 1.6 : 2.4) : 0;
    lightBeam.visible = on && isLamp;
    photonStream.updateAlongLine(
      new THREE.Vector3(-0.72, 0.32, -0.15),
      new THREE.Vector3(0.31, 0.29, -0.15),
      time,
      1.0,
      on && isLamp
    );

    const d = live.derived;
    const rlText = state.rlIndex === 'inf' ? 'OPEN (∞)' : `${state.rlIndex} Ω`;
    const rlNorm = Math.max(0, rlOrder.indexOf(String(state.rlIndex))) / (rlOrder.length - 1);
    rlBox.setDisplay(rlText, on ? `P=${(d.P_mW || 0).toFixed(2)}mW` : 'DARK', '#38bdf8', rlNorm);

    const vScale = isLamp ? 2.0 : 4.0;
    const iScale = isLamp ? 0.25 : 2.5;
    voltmeter.setNeedle(on ? (d.V || 0) / vScale : 0);
    ammeter.setNeedle(on ? (d.I_mA || 0) / iScale : 0);
  };
}

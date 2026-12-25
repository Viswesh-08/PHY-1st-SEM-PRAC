// Realistic 3D Bench Apparatus & Live Physics Animations for Optical Experiments:
// Expt 1: Laser Grating & Lycopodium Particle Size
// Expt 2: Optical Fiber Numerical Aperture & Acceptance Angle
// Expt 10: Air Wedge Method (Travelling Microscope + Sodium Vapour Lamp)

import * as THREE from 'three';
import { makeTextTexture, addApparatusLabel, createAnimatedStream, getWoodTexture } from '../lab_helpers.js';

// =========================================================================
// EXPERIMENT 1: Laser source, Laser grating (2500 LPI) with stand,
// Screen and Scale, Lycopodium powder, Glass plate
// =========================================================================
export function buildExp1(root) {
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.65 });
  const brushedSteel = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.25, metalness: 0.85 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.8 });
  const wood = new THREE.MeshStandardMaterial({ map: getWoodTexture(), roughness: 0.65 });

  // Optical Bench Rail with graduated scale & clamping pedestals
  const rail = new THREE.Mesh(new THREE.BoxGeometry(2.84, 0.045, 0.24), darkMetal);
  rail.position.set(0, 0.0225, 0);
  rail.receiveShadow = true;
  root.add(rail);

  const scaleCanvas = document.createElement('canvas');
  scaleCanvas.width = 512; scaleCanvas.height = 64;
  const sctx = scaleCanvas.getContext('2d');
  sctx.fillStyle = '#fffbeb'; sctx.fillRect(0, 0, 512, 64);
  sctx.fillStyle = '#0f172a';
  for (let i = 0; i <= 50; i++) {
    const x = 10 + i * 9.8;
    const h = i % 5 === 0 ? 28 : 14;
    sctx.fillRect(x, 0, 2, h);
    if (i % 10 === 0) {
      sctx.font = 'bold 16px monospace';
      sctx.fillText(`${i * 2}`, x - 6, 48);
    }
  }
  const railScale = new THREE.Mesh(
    new THREE.PlaneGeometry(2.74, 0.14),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(scaleCanvas) })
  );
  railScale.rotation.x = -Math.PI / 2;
  railScale.position.set(0, 0.047, 0.02);
  root.add(railScale);

  // 1. Diode Laser Source (finned barrel, brass collimator nozzle, toggle LED)
  const laserGroup = new THREE.Group();
  laserGroup.position.set(-1.18, 0.045, 0);
  const lFoot = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.03, 0.18), darkMetal);
  lFoot.position.y = 0.015;
  const lPost = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.026, 0.26, 16), brushedSteel);
  lPost.position.y = 0.15;
  const lHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.30, 20), darkMetal);
  lHousing.rotation.z = Math.PI / 2;
  lHousing.position.y = 0.30;
  lHousing.castShadow = true;
  // Heatsink cooling fins
  for (let f = -0.10; f <= 0.08; f += 0.03) {
    const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.064, 0.01, 20), brushedSteel);
    fin.rotation.z = Math.PI / 2;
    fin.position.set(f, 0.30, 0);
    laserGroup.add(fin);
  }
  const lNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.06, 16), brass);
  lNozzle.rotation.z = Math.PI / 2;
  lNozzle.position.set(0.17, 0.30, 0);
  const lLed = new THREE.Mesh(new THREE.SphereGeometry(0.012, 12, 12), new THREE.MeshBasicMaterial({ color: 0xff2222 }));
  lLed.position.set(0.205, 0.30, 0);
  laserGroup.add(lFoot, lPost, lHousing, lNozzle, lLed);
  addApparatusLabel(laserGroup, 'Diode Laser Source', 0, 0.44, 0, 0.36, '#dc2626');
  root.add(laserGroup);

  // 2. Laser Grating (2500 LPI) with Stand
  const gratingStand = new THREE.Group();
  gratingStand.position.set(-0.65, 0.045, 0);
  const gBase = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.035, 0.18), darkMetal);
  gBase.position.y = 0.0175;
  const gPost = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.018, 0.26, 14), brass);
  gPost.position.y = 0.15;
  const gFrame = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.19, 0.19), darkMetal);
  gFrame.position.y = 0.30;
  const gGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, 0.14),
    new THREE.MeshPhysicalMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.55, roughness: 0.05, metalness: 0.2 })
  );
  gGlass.rotation.y = Math.PI / 2;
  gGlass.position.set(0.012, 0.30, 0);
  gratingStand.add(gBase, gPost, gFrame, gGlass);
  addApparatusLabel(gratingStand, 'Laser Grating (2500 LPI)', 0, 0.47, 0, 0.40, '#dc2626');
  root.add(gratingStand);

  // 3. Glass plate with Lycopodium powder
  const plateStand = new THREE.Group();
  plateStand.position.set(-0.65, 0.045, 0.45);
  const pBase = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.03, 0.15), wood);
  pBase.position.y = 0.015;
  const pPost = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.25, 12), brushedSteel);
  pPost.position.y = 0.14;
  const pGlass = new THREE.Mesh(
    new THREE.BoxGeometry(0.014, 0.16, 0.16),
    new THREE.MeshPhysicalMaterial({ color: 0xfef08a, transparent: true, opacity: 0.72, roughness: 0.35 })
  );
  pGlass.position.y = 0.30;
  plateStand.add(pBase, pPost, pGlass);
  addApparatusLabel(plateStand, 'Glass Plate (Lycopodium)', 0, 0.46, 0, 0.40, '#b45309');
  root.add(plateStand);

  // 4. Vertical Screen & Scale
  const screenGroup = new THREE.Group();
  screenGroup.position.set(0.85, 0.045, 0);
  const scrBase = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.045, 0.38), darkMetal);
  scrBase.position.y = 0.022;
  const scrBoard = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.56, 0.96), wood);
  scrBoard.position.y = 0.32;
  scrBoard.castShadow = true;

  const scrCanvas = document.createElement('canvas');
  scrCanvas.width = 768; scrCanvas.height = 448;
  const scrCtx = scrCanvas.getContext('2d');
  const scrTex = new THREE.CanvasTexture(scrCanvas);
  scrTex.colorSpace = THREE.SRGBColorSpace;
  const scrFace = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.52), new THREE.MeshBasicMaterial({ map: scrTex }));
  scrFace.rotation.y = -Math.PI / 2;
  scrFace.position.set(-0.02, 0.32, 0);
  screenGroup.add(scrBase, scrBoard, scrFace);
  addApparatusLabel(screenGroup, 'Screen & Scale', 0, 0.68, 0, 0.34, '#dc2626');
  root.add(screenGroup);

  // Laser Beams + Animated Photon Pulses
  const beamGroup = new THREE.Group();
  root.add(beamGroup);
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xff2222, transparent: true, opacity: 0.85 });
  const sideBeamMat = new THREE.MeshBasicMaterial({ color: 0xff4444, transparent: true, opacity: 0.52 });

  const mainBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0045, 0.32, 8), beamMat);
  mainBeam.rotation.z = Math.PI / 2;
  mainBeam.position.set(-0.81, 0.345, 0);
  beamGroup.add(mainBeam);

  const photonStream = createAnimatedStream(6, 0xff9999, 0.008);
  beamGroup.add(photonStream.group);

  const rayMeshes = [];
  for (let i = 0; i < 11; i++) {
    const rm = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 1, 8), i === 5 ? beamMat : sideBeamMat);
    beamGroup.add(rm);
    rayMeshes.push(rm);
  }

  let currentScreenX = 0.85;
  return function update(state, live, time) {
    const D_cm = Number(state.D);
    const distWorld = 0.5 + ((D_cm - 40) / 80) * 1.4;
    const targetScreenX = -0.65 + distWorld;
    currentScreenX += (targetScreenX - currentScreenX) * 0.16;
    screenGroup.position.x = currentScreenX;

    // Smoothly slide active optical element into the beam
    const isGrating = state.mode === 'grating';
    gratingStand.position.z += ((isGrating ? 0 : -0.45) - gratingStand.position.z) * 0.16;
    plateStand.position.z += ((isGrating ? 0.45 : 0) - plateStand.position.z) * 0.16;

    beamGroup.visible = !!state.laserOn;
    lLed.material.color.setHex(state.laserOn ? 0xff2222 : 0x450a0a);
    photonStream.updateAlongLine(
      new THREE.Vector3(-0.97, 0.345, 0),
      new THREE.Vector3(currentScreenX - 0.02, 0.345, 0),
      time,
      1.1,
      !!state.laserOn
    );

    scrCtx.fillStyle = '#ffffff';
    scrCtx.fillRect(0, 0, 768, 448);
    scrCtx.strokeStyle = '#64748b';
    scrCtx.lineWidth = 2;
    scrCtx.beginPath(); scrCtx.moveTo(20, 224); scrCtx.lineTo(748, 224); scrCtx.stroke();
    for (let px = 44; px <= 724; px += 34) {
      scrCtx.beginPath(); scrCtx.moveTo(px, 214); scrCtx.lineTo(px, 234); scrCtx.stroke();
    }
    scrCtx.fillStyle = '#0f172a';
    scrCtx.font = 'bold 18px Segoe UI';
    scrCtx.textAlign = 'center';
    scrCtx.fillText(`Screen Scale (D = ${D_cm} cm)`, 384, 34);

    if (state.laserOn) {
      const d = live.derived;
      const pulse = 1 + 0.08 * Math.sin(time * 8);
      if (isGrating && d.spots) {
        for (let i = 0; i < rayMeshes.length; i++) rayMeshes[i].visible = false;
        d.spots.forEach((sp, idx) => {
          const zOffset = Math.max(-0.42, Math.min(0.42, (sp.x_cm / 38) * 0.42));
          if (idx < rayMeshes.length) {
            const rm = rayMeshes[idx];
            rm.visible = true;
            const pStart = new THREE.Vector3(-0.65, 0.345, 0);
            const pEnd = new THREE.Vector3(currentScreenX - 0.02, 0.345, zOffset);
            rm.scale.set(1, pStart.distanceTo(pEnd), 1);
            rm.position.copy(pStart).lerp(pEnd, 0.5);
            rm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pEnd.clone().sub(pStart).normalize());
          }
          const cx = 384 + (zOffset / 0.46) * 360;
          const rDot = (sp.order === 0 ? 13 : Math.max(5, 10 - Math.abs(sp.order))) * pulse;
          const grad = scrCtx.createRadialGradient(cx, 224, 1, cx, 224, rDot * 1.9);
          grad.addColorStop(0, '#ff1111');
          grad.addColorStop(0.55, 'rgba(239,68,68,0.65)');
          grad.addColorStop(1, 'rgba(239,68,68,0)');
          scrCtx.fillStyle = grad;
          scrCtx.beginPath(); scrCtx.arc(cx, 224, rDot * 1.9, 0, Math.PI * 2); scrCtx.fill();
          scrCtx.fillStyle = '#b91c1c';
          scrCtx.font = 'bold 14px monospace';
          scrCtx.fillText(`m=${sp.order}`, cx, 265);
        });
      } else if (!isGrating && d.rings) {
        for (let i = 0; i < rayMeshes.length; i++) rayMeshes[i].visible = (i === 5);
        const rm = rayMeshes[5];
        const pStart = new THREE.Vector3(-0.65, 0.345, 0);
        const pEnd = new THREE.Vector3(currentScreenX - 0.02, 0.345, 0);
        rm.scale.set(1, pStart.distanceTo(pEnd), 1);
        rm.position.copy(pStart).lerp(pEnd, 0.5);
        rm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), pEnd.clone().sub(pStart).normalize());

        const cGrad = scrCtx.createRadialGradient(384, 224, 2, 384, 224, 22 * pulse);
        cGrad.addColorStop(0, '#ff2222'); cGrad.addColorStop(1, 'rgba(255,34,34,0)');
        scrCtx.fillStyle = cGrad;
        scrCtx.beginPath(); scrCtx.arc(384, 224, 22 * pulse, 0, Math.PI * 2); scrCtx.fill();

        d.rings.forEach((rg, idx) => {
          const radPx = Math.min(190, rg.Xn_cm * 32);
          scrCtx.strokeStyle = idx === 0 ? 'rgba(220,38,38,0.9)' : idx === 1 ? 'rgba(239,68,68,0.65)' : 'rgba(239,68,68,0.4)';
          scrCtx.lineWidth = 6 - idx;
          scrCtx.beginPath(); scrCtx.arc(384, 224, radPx, 0, Math.PI * 2); scrCtx.stroke();
        });
      }
    }
    scrTex.needsUpdate = true;
  };
}

// =========================================================================
// EXPERIMENT 2: Laser source, Optical fiber cable, Numerical aperture jig,
// White screen with concentric circles, Scale
// =========================================================================
export function buildExp2(root) {
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.55 });
  const jigMetal = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.35, metalness: 0.6 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.8 });

  // Laser source box with coupler port
  const laser = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.17, 0.23), darkMetal);
  laser.position.set(-1.15, 0.085, 0);
  laser.castShadow = true;
  root.add(laser);
  const coupler = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.05, 16), brass);
  coupler.rotation.z = Math.PI / 2;
  coupler.position.set(-0.95, 0.10, 0);
  root.add(coupler);
  const laserLbl = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.08),
    new THREE.MeshBasicMaterial({ map: makeTextTexture('Laser Source', { width: 256, height: 64, bg: '#f8fafc', fg: '#0f172a', font: 'bold 26px Segoe UI' }) })
  );
  laserLbl.position.set(-1.15, 0.09, 0.118);
  root.add(laserLbl);
  addApparatusLabel(root, 'Laser Source', -1.15, 0.26, 0, 0.32, '#dc2626');

  // Numerical Aperture Jig Base & Moving Scale
  const jigBase = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.05, 0.38), jigMetal);
  jigBase.position.set(0.42, 0.025, 0);
  jigBase.receiveShadow = true;
  root.add(jigBase);

  const slitStand = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.36, 0.24), darkMetal);
  slitStand.position.set(-0.25, 0.23, 0);
  root.add(slitStand);
  addApparatusLabel(root, 'Numerical Aperture Jig', -0.25, 0.50, 0, 0.38, '#dc2626');
  const slitRing = new THREE.Mesh(new THREE.TorusGeometry(0.02, 0.006, 12, 24), brass);
  slitRing.rotation.y = Math.PI / 2;
  slitRing.position.set(-0.22, 0.28, 0);
  root.add(slitRing);

  // Curved Optical Fiber Cable + Animated Light Pulses inside Fiber
  const fiberCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-0.94, 0.10, 0),
    new THREE.Vector3(-0.74, 0.12, 0.28),
    new THREE.Vector3(-0.48, 0.26, 0.22),
    new THREE.Vector3(-0.26, 0.28, 0)
  );
  const fiberMat = new THREE.MeshPhysicalMaterial({ color: 0x0284c7, emissive: 0xef4444, emissiveIntensity: 0.4, roughness: 0.2, transparent: true, opacity: 0.88 });
  const fiberCable = new THREE.Mesh(new THREE.TubeGeometry(fiberCurve, 36, 0.013, 12, false), fiberMat);
  root.add(fiberCable);
  const fiberPulses = createAnimatedStream(7, 0xff5555, 0.016);
  root.add(fiberPulses.group);
  addApparatusLabel(root, 'Optical Fiber Cable', -0.62, 0.29, 0.26, 0.34, '#1d4ed8');

  // Moving White Screen with Concentric Circles & Lead Screw Knob
  const screenGroup = new THREE.Group();
  screenGroup.position.set(0.55, 0.05, 0);
  const scrCarrier = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.05, 0.34), darkMetal);
  scrCarrier.position.y = 0.025;
  const scrPlate = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.44, 0.44), new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.5 }));
  scrPlate.position.y = 0.25;

  const cCanvas = document.createElement('canvas');
  cCanvas.width = 512; cCanvas.height = 512;
  const cctx = cCanvas.getContext('2d');
  const cTex = new THREE.CanvasTexture(cCanvas);
  cTex.colorSpace = THREE.SRGBColorSpace;
  const scrFace = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.42), new THREE.MeshBasicMaterial({ map: cTex }));
  scrFace.rotation.y = -Math.PI / 2;
  scrFace.position.set(-0.016, 0.25, 0);
  screenGroup.add(scrCarrier, scrPlate, scrFace);
  addApparatusLabel(screenGroup, 'White Screen & Scale', 0, 0.56, 0, 0.38, '#dc2626');
  root.add(screenGroup);

  const coneMat = new THREE.MeshBasicMaterial({ color: 0xff2222, transparent: true, opacity: 0.28, side: THREE.DoubleSide });
  const coneGeom = new THREE.ConeGeometry(1, 1, 28, 1, true);
  coneGeom.translate(0, -0.5, 0);
  coneGeom.rotateZ(Math.PI / 2);
  const laserCone = new THREE.Mesh(coneGeom, coneMat);
  laserCone.position.set(-0.22, 0.28, 0);
  root.add(laserCone);

  let currentScreenX = 0.55;
  return function update(state, live, time) {
    const d_cm = Number(state.d);
    const lenWorld = 0.20 + ((d_cm - 0.5) / 2.5) * 1.12;
    const targetScreenX = -0.22 + lenWorld;
    currentScreenX += (targetScreenX - currentScreenX) * 0.16;
    screenGroup.position.x = currentScreenX;

    const on = !!state.laserOn;
    laserCone.visible = on;
    fiberMat.emissiveIntensity = on ? 0.5 + 0.2 * Math.sin(time * 6) : 0.0;
    fiberPulses.updateAlongCurve(fiberCurve, time, 0.9, on);

    const r_mm = live.derived.r_mm || 0;
    const coneRadius = Math.min(0.19, 0.02 + (r_mm / 10) * 0.16);
    laserCone.scale.set(Math.max(0.05, currentScreenX + 0.22 - 0.02), coneRadius, coneRadius);

    cctx.fillStyle = '#ffffff';
    cctx.fillRect(0, 0, 512, 512);
    cctx.strokeStyle = '#cbd5e1';
    cctx.lineWidth = 2;
    cctx.beginPath(); cctx.moveTo(256, 0); cctx.lineTo(256, 512); cctx.stroke();
    cctx.beginPath(); cctx.moveTo(0, 256); cctx.lineTo(512, 256); cctx.stroke();

    for (let mm = 1; mm <= 8; mm++) {
      const px = mm * 28;
      cctx.strokeStyle = '#334155';
      cctx.lineWidth = mm % 2 === 0 ? 2.5 : 1.5;
      cctx.beginPath(); cctx.arc(256, 256, px, 0, Math.PI * 2); cctx.stroke();
      cctx.fillStyle = '#475569';
      cctx.font = 'bold 14px monospace';
      cctx.fillText(`${mm}mm`, 256 + px + 4, 250);
    }

    if (on) {
      const spotPx = Math.min(240, r_mm * 28);
      const grad = cctx.createRadialGradient(256, 256, 4, 256, 256, spotPx);
      grad.addColorStop(0, 'rgba(255, 30, 30, 0.85)');
      grad.addColorStop(0.85, 'rgba(239, 68, 68, 0.45)');
      grad.addColorStop(1, 'rgba(220, 38, 38, 0.05)');
      cctx.fillStyle = grad;
      cctx.beginPath(); cctx.arc(256, 256, spotPx, 0, Math.PI * 2); cctx.fill();
      cctx.strokeStyle = '#dc2626';
      cctx.lineWidth = 3;
      cctx.beginPath(); cctx.arc(256, 256, spotPx, 0, Math.PI * 2); cctx.stroke();
    }
    cTex.needsUpdate = true;
  };
}

// =========================================================================
// EXPERIMENT 10: Air Wedge Method
// Travelling microscope, Sodium vapour lamp, Two optically plane rectangular
// glass plates (rubber band + wire), Condensing lens, 45° glass plate, Reading lens
// =========================================================================
export function buildExp10(root) {
  const iron = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.55 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.8 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xdbeafe, transparent: true, opacity: 0.55, roughness: 0.05 });

  // 1. Sodium Vapour Lamp Tower with cooling louvers
  const lampGroup = new THREE.Group();
  lampGroup.position.set(1.15, 0, 0);
  const lampBase = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.04, 0.32), iron);
  lampBase.position.y = 0.02;
  const lampBox = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.46, 0.26), iron);
  lampBox.position.y = 0.27;
  lampBox.castShadow = true;
  const lampChimney = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.08, 16), iron);
  lampChimney.position.y = 0.53;
  const lampGlowMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
  const lampWindow = new THREE.Mesh(new THREE.CircleGeometry(0.08, 22), lampGlowMat);
  lampWindow.rotation.y = -Math.PI / 2;
  lampWindow.position.set(-0.152, 0.30, 0);
  const sodiumLight = new THREE.PointLight(0xf59e0b, 1.4, 2.8);
  sodiumLight.position.set(-0.22, 0.30, 0);
  lampGroup.add(lampBase, lampBox, lampChimney, lampWindow, sodiumLight);
  addApparatusLabel(lampGroup, 'Sodium Vapour Lamp', 0, 0.64, 0, 0.38, '#d97706');
  root.add(lampGroup);

  // 2. Condensing Lens in Brass Ring Mount
  const lensStand = new THREE.Group();
  lensStand.position.set(0.62, 0, 0);
  const lBase = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.035, 18), iron);
  lBase.position.y = 0.0175;
  const lPost = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.24, 12), brass);
  lPost.position.y = 0.14;
  const lensRing = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.008, 10, 26), brass);
  lensRing.rotation.y = Math.PI / 2;
  lensRing.position.y = 0.30;
  const condLens = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.025, 24), glassMat);
  condLens.rotation.z = Math.PI / 2;
  condLens.position.y = 0.30;
  lensStand.add(lBase, lPost, lensRing, condLens);
  addApparatusLabel(lensStand, 'Condensing Lens', 0, 0.47, 0, 0.32, '#d97706');
  root.add(lensStand);

  // 3. Travelling Microscope Bed + Air Wedge Glass Plates
  const tmBed = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.07, 0.40), iron);
  tmBed.position.set(-0.35, 0.035, 0);
  tmBed.castShadow = true;
  root.add(tmBed);

  const wedgeGroup = new THREE.Group();
  wedgeGroup.position.set(-0.35, 0.072, 0);
  const plate1 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.14), glassMat);
  plate1.position.y = 0.006;
  const plate2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.012, 0.14), glassMat);
  plate2.position.y = 0.020;
  plate2.rotation.z = 0.022;
  const rubberBand = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.032, 0.15), new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.75 }));
  rubberBand.position.set(-0.18, 0.014, 0);
  const thinWire = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.14, 8), brass);
  thinWire.rotation.x = Math.PI / 2;
  thinWire.position.set(0.18, 0.014, 0);
  wedgeGroup.add(plate1, plate2, rubberBand, thinWire);
  addApparatusLabel(wedgeGroup, 'Air Wedge Glass Plates', 0.14, 0.12, 0.16, 0.38, '#d97706');
  root.add(wedgeGroup);

  const plate45 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.007, 0.16), glassMat);
  plate45.position.set(-0.35, 0.30, 0);
  plate45.rotation.z = Math.PI / 4;
  root.add(plate45);
  addApparatusLabel(root, '45° Glass Plate', -0.08, 0.38, 0.12, 0.30, '#d97706');

  // Travelling Microscope Carriage + Rotating Micrometer Screw Drum + Reading Lens
  const carriage = new THREE.Group();
  carriage.position.set(-0.35, 0.07, -0.15);
  const slider = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.05, 0.13), brass);
  slider.position.y = 0.025;
  const screwDrum = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.05, 16), iron);
  screwDrum.rotation.z = Math.PI / 2;
  screwDrum.position.set(0.11, 0.025, 0);
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.52, 18), brass);
  pillar.position.y = 0.28;
  const arm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.04, 0.18), iron);
  arm.position.set(0, 0.48, 0.08);
  const scopeTube = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.25, 18), brass);
  scopeTube.position.set(0, 0.48, 0.15);
  const eyepiece = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.05, 16), iron);
  eyepiece.position.set(0, 0.61, 0.15);
  const readLens = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.008, 16), glassMat);
  readLens.position.set(0.06, 0.08, 0.07);
  carriage.add(slider, screwDrum, pillar, arm, scopeTube, eyepiece, readLens);
  addApparatusLabel(carriage, 'Travelling Microscope', 0, 0.72, 0.15, 0.38, '#dc2626');
  root.add(carriage);

  // Live Eyepiece Fringe Monitor
  const eyeCanvas = document.createElement('canvas');
  eyeCanvas.width = 256; eyeCanvas.height = 256;
  const ectx = eyeCanvas.getContext('2d');
  const eTex = new THREE.CanvasTexture(eyeCanvas);
  eTex.colorSpace = THREE.SRGBColorSpace;
  const eyeMonitor = new THREE.Mesh(new THREE.CircleGeometry(0.18, 32), new THREE.MeshBasicMaterial({ map: eTex }));
  eyeMonitor.position.set(-1.15, 0.34, -0.35);
  const eyeFrame = new THREE.Mesh(new THREE.RingGeometry(0.18, 0.20, 32), iron);
  eyeFrame.position.set(-1.15, 0.34, -0.349);
  const eyeLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.06),
    new THREE.MeshBasicMaterial({ map: makeTextTexture('Eyepiece Cross-Wire', { width: 256, height: 48, bg: '#ffffff', fg: '#b45309', font: 'bold 20px Segoe UI' }) })
  );
  eyeLabel.position.set(-1.15, 0.10, -0.35);
  root.add(eyeMonitor, eyeFrame, eyeLabel);
  addApparatusLabel(root, 'Reading Lens & Eyepiece View', -1.15, 0.60, -0.35, 0.42, '#d97706');

  // Amber Sodium Light Beams + Animated Photon Pulses
  const amberRayMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.26 });
  const horizBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.35, 12), amberRayMat);
  horizBeam.rotation.z = Math.PI / 2;
  horizBeam.position.set(0.32, 0.30, 0);
  const downBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.24, 12), amberRayMat);
  downBeam.position.set(-0.35, 0.19, 0);
  const wavePulses = createAnimatedStream(5, 0xfde047, 0.011);
  root.add(horizBeam, downBeam, wavePulses.group);

  let currentCarriageX = -0.35;
  return function update(state, live, time) {
    const posCm = Number(state.microX);
    // Map [3.600 .. 9.800] cm across the 0.36m air-wedge glass plate span
    const norm = (posCm - 6.7) / 6.2;
    const targetX = -0.35 - norm * 0.34;
    currentCarriageX += (targetX - currentCarriageX) * 0.2;
    carriage.position.x = currentCarriageX;
    screwDrum.rotation.x = posCm * 14; // Rotate drum as screw turns

    const on = !!state.lampOn;
    lampGlowMat.color.setHex(on ? 0xfbbf24 : 0x451a03);
    sodiumLight.intensity = on ? 1.4 : 0;
    horizBeam.visible = on;
    downBeam.visible = on;
    wavePulses.updateAlongLine(new THREE.Vector3(0.98, 0.30, 0), new THREE.Vector3(-0.35, 0.30, 0), time, 0.85, on);

    ectx.fillStyle = '#090d16';
    ectx.fillRect(0, 0, 256, 256);

    if (on) {
      const betaCm = live.derived.beta_cm || 0.01;
      const minEdge = Math.min(live.derived.R1_cm, live.derived.R2_cm);
      const maxEdge = Math.max(live.derived.R1_cm, live.derived.R2_cm);
      const pxPerCm = 24 / betaCm;
      for (let px = 0; px < 256; px++) {
        const localCm = posCm + (px - 128) / pxPerCm;
        if (localCm < minEdge || localCm > maxEdge) {
          ectx.fillStyle = 'rgba(245, 158, 11, 0.22)';
        } else {
          const phase = ((live.derived.R1_cm - localCm) / betaCm) * 2 * Math.PI;
          const intensity = 0.5 * (1 + Math.cos(phase));
          ectx.fillStyle = `rgb(${Math.round(250 * intensity)},${Math.round(180 * intensity)},${Math.round(15 * intensity)})`;
        }
        ectx.fillRect(px, 0, 1, 256);
      }
    }
    ectx.strokeStyle = '#ffffff';
    ectx.lineWidth = 1.5;
    ectx.beginPath(); ectx.moveTo(128, 0); ectx.lineTo(128, 256); ectx.stroke();
    ectx.beginPath(); ectx.moveTo(0, 128); ectx.lineTo(256, 128); ectx.stroke();
    eTex.needsUpdate = true;
  };
}

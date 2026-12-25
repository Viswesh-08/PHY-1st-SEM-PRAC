// Experiment 10: Real-Time Travelling Microscope Eyepiece & Vernier Scale Loupe
// Displays Sodium-yellow (5893 Å) Air Wedge Interference Fringes, Rubber Band (R1),
// Specimen Wire (R2), Cross-Wire alignment, and 50-division Vernier Scale (LC = 0.001 cm).

export function renderMicroscopeEyepiece(eyeCanvas, vernierCanvas, state, live) {
  if (!eyeCanvas || !vernierCanvas) return;
  const d = live.derived;
  const posCm = Number(state.microX);

  // 1. Render Circular Optical Eyepiece View
  const ctx = eyeCanvas.getContext('2d');
  const W = eyeCanvas.width;
  const H = eyeCanvas.height;
  const cx = W / 2;
  const cy = H / 2;
  ctx.clearRect(0, 0, W, H);

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, W / 2 - 2, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = '#070a12';
  ctx.fillRect(0, 0, W, H);

  if (state.lampOn) {
    const betaCm = d.beta_cm || 0.00988;
    const minEdge = Math.min(d.R1_cm, d.R2_cm);
    const maxEdge = Math.max(d.R1_cm, d.R2_cm);
    // Magnification: ~26 px per fringe so user clearly distinguishes bright/dark bands
    const pxPerCm = 26 / betaCm;

    for (let px = 0; px < W; px++) {
      const localCm = posCm + (px - cx) / pxPerCm;
      if (localCm > maxEdge) {
        // Beyond Rubber Band Edge of Contact (dark reddish-amber band shadow)
        const edgeDist = localCm - maxEdge;
        if (edgeDist < 0.025) {
          ctx.fillStyle = '#7f1d1d';
        } else {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
        }
      } else if (localCm < minEdge) {
        // Thin Specimen Wire Silhouette (copper/dark silhouette at R2)
        const wireDist = minEdge - localCm;
        if (wireDist < 0.015) {
          ctx.fillStyle = '#292524';
        } else {
          ctx.fillStyle = 'rgba(245, 158, 11, 0.22)';
        }
      } else {
        // Air Wedge Interference Fringes: I = I0 * cos^2(pi * delta / beta)
        const phase = ((d.R1_cm - localCm) / betaCm) * 2 * Math.PI;
        const intensity = 0.5 * (1 + Math.cos(phase));
        const r = Math.round(252 * intensity + 12 * (1 - intensity));
        const g = Math.round(190 * intensity + 8 * (1 - intensity));
        const b = Math.round(18 * intensity + 6 * (1 - intensity));
        ctx.fillStyle = `rgb(${r},${g},${b})`;
      }
      ctx.fillRect(px, 0, 1, H);
    }

    // Subtle glass plate optical radial vignette
    const vig = ctx.createRadialGradient(cx, cy, W * 0.25, cx, cy, W * 0.5);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.68)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, W, H);
  } else {
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 13px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Sodium Lamp OFF', cx, cy - 10);
  }

  // Sharp Optical Cross-Wire Reticle
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.88)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx, 0); ctx.lineTo(cx, H);
  ctx.moveTo(0, cy); ctx.lineTo(W, cy);
  ctx.stroke();

  // Central reference circle
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.stroke();

  // Top-left live tag inside eyepiece
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.fillRect(cx - 86, 16, 172, 22);
  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 11px Consolas, monospace';
  ctx.textAlign = 'center';
  const regionLabel =
    Math.abs(posCm - d.R1_cm) < 0.03 ? 'AT RUBBER BAND (R₁)' :
    Math.abs(posCm - d.R2_cm) < 0.03 ? 'AT SPECIMEN WIRE (R₂)' :
    `FRINGE #${Math.abs(d.fringePhase || 0).toFixed(1)}`;
  ctx.fillText(regionLabel, cx, 31);
  ctx.restore();

  // 2. Render Vernier Scale Loupe (1 MSD = 0.05 cm, 50 VSD = 49 MSD, LC = 0.001 cm)
  const vctx = vernierCanvas.getContext('2d');
  const VW = vernierCanvas.width;
  const VH = vernierCanvas.height;
  vctx.fillStyle = '#fffbeb';
  vctx.fillRect(0, 0, VW, VH);

  // Main scale on top half (0.05 cm per MSD)
  const pxPerCmScale = 240;
  const centerScaleX = VW * 0.35;
  const originX = centerScaleX - posCm * pxPerCmScale;

  vctx.strokeStyle = '#0f172a';
  vctx.fillStyle = '#0f172a';
  vctx.font = 'bold 10px Consolas, monospace';
  vctx.textAlign = 'center';

  const startCm = Math.max(0, Math.floor((posCm - 0.8) * 20) / 20);
  const endCm = posCm + 1.4;
  for (let val = startCm; val <= endCm; val += 0.05) {
    const rounded = Math.round(val * 100) / 100;
    const x = originX + rounded * pxPerCmScale;
    const isCm = Math.abs((rounded * 10) % 10) < 0.01;
    const isHalfCm = Math.abs((rounded * 10) % 5) < 0.01;
    const tickH = isCm ? 20 : isHalfCm ? 15 : 10;
    vctx.lineWidth = isCm ? 1.8 : 1.1;
    vctx.beginPath();
    vctx.moveTo(x, 38);
    vctx.lineTo(x, 38 - tickH);
    vctx.stroke();
    if (isCm || isHalfCm) {
      vctx.fillText(rounded.toFixed(1), x, 14);
    }
  }

  // Divider line
  vctx.strokeStyle = '#b45309';
  vctx.lineWidth = 1.5;
  vctx.beginPath();
  vctx.moveTo(0, 40);
  vctx.lineTo(VW, 40);
  vctx.stroke();

  // Moving 50-division Vernier scale below divider (starts at centerScaleX!)
  // 50 VSD = 49 MSD = 49 * 0.05 cm = 2.45 cm -> scaled cleanly
  const vsdStepPx = (0.049 * pxPerCmScale);
  for (let div = 0; div <= 50; div++) {
    const x = centerScaleX + div * vsdStepPx;
    if (x > VW - 4) break;
    const isTen = div % 10 === 0;
    const isFive = div % 5 === 0;
    const isCoinciding = div === d.vsc;
    vctx.strokeStyle = isCoinciding ? '#dc2626' : '#1e3a8a';
    vctx.lineWidth = isCoinciding ? 2.2 : isTen ? 1.5 : 0.9;
    const tickH = isTen ? 18 : isFive ? 13 : 9;
    vctx.beginPath();
    vctx.moveTo(x, 42);
    vctx.lineTo(x, 42 + tickH);
    vctx.stroke();
    if (isTen) {
      vctx.fillStyle = isCoinciding ? '#dc2626' : '#1e3a8a';
      vctx.fillText(String(div), x, 74);
    }
  }

  // Highlight zero index & VSC pointer
  vctx.fillStyle = '#dc2626';
  vctx.font = 'bold 9.5px Consolas, monospace';
  vctx.textAlign = 'left';
  vctx.fillText(`▲ MSR=${d.msrCm.toFixed(2)}  VSC=${d.vsc}`, 6, 82);
}

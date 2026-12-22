// High-DPI Light-Paper Engineering Graph Renderer for PH23132 Physics Lab Manual
import { linearRegression } from '../data/physics_engine.js';

export function renderExperimentGraph(canvas, expId, tables, live, state) {
  if (!canvas) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = canvas.clientWidth || 430;
  const h = canvas.clientHeight || 280;
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Clean white engineering graph paper background
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);

  if (expId === 4) {
    drawBHLoopGraph(ctx, w, h, live, state);
    return;
  }

  const pad = { l: 58, r: 22, t: 24, b: 42 };
  const gw = w - pad.l - pad.r;
  const gh = h - pad.t - pad.b;

  if (expId === 3) {
    const t1 = tables.t1 || [];
    const pts = t1.map(r => ({ x: Number(r.I), y: Number(r.BT) }));
    drawScatterWithFit(ctx, w, h, pad, gw, gh, pts, {
      xLabel: 'Current I (A)', yLabel: 'B (×10⁻⁴ T)', color: '#1d4ed8', fit: true, slopeTriangle: true
    });
  } else if (expId === 5) {
    const t1 = tables.t1 || [];
    const pts = t1.map(r => ({ x: Number(r.invT), y: Number(r.logI) }));
    drawScatterWithFit(ctx, w, h, pad, gw, gh, pts, {
      xLabel: '10³ / T (K⁻¹)', yLabel: 'log₁₀(I)', color: '#b45309', fit: true, slopeTriangle: true
    });
  } else if (expId === 6) {
    const t2 = tables.t2 || [];
    const t1 = tables.t1 || [];
    if (state.stage === 'calibration' && t1.length) {
      const pts = t1.map(r => ({ x: Number(r.solI), y: Number(r.B) }));
      drawScatterWithFit(ctx, w, h, pad, gw, gh, pts, {
        xLabel: 'Solenoid Current (A)', yLabel: 'B (Tesla)', color: '#0f766e', fit: true
      });
    } else {
      const pts = t2.map(r => ({ x: Number(r.I) * 1000, y: Number(r.VH) * 1000 }));
      drawScatterWithFit(ctx, w, h, pad, gw, gh, pts, {
        xLabel: 'Sample Current I (mA)', yLabel: 'Hall Voltage V_H (mV)', color: '#7c3aed', fit: true
      });
    }
  } else if (expId === 8) {
    drawLCRResonanceGraph(ctx, w, h, pad, gw, gh, tables);
  } else if (expId === 9) {
    drawSolarVICurve(ctx, w, h, pad, gw, gh, tables);
  } else if (expId === 1) {
    const t1 = tables.t1 || [];
    const pts = t1.map(r => ({ x: Number(r.m), y: Math.sin((Number(r.theta) * Math.PI) / 180) }));
    drawScatterWithFit(ctx, w, h, pad, gw, gh, pts, {
      xLabel: 'Diffraction Order (m)', yLabel: 'sin(θ)', color: '#dc2626', fit: true
    });
  } else if (expId === 2) {
    const t1 = tables.t1 || [];
    const pts = t1.map(r => ({ x: Number(r.d), y: Number(r.r) }));
    drawScatterWithFit(ctx, w, h, pad, gw, gh, pts, {
      xLabel: 'Distance d (×10⁻² m)', yLabel: 'Spot Radius r (mm)', color: '#dc2626', fit: true
    });
  } else if (expId === 7) {
    const t1 = tables.t1 || [];
    const pts = t1.map(r => ({ x: Number(r.R), y: Number(r.X) }));
    drawScatterWithFit(ctx, w, h, pad, gw, gh, pts, {
      xLabel: 'Known R (Ω)', yLabel: 'Unknown S (Ω)', color: '#1d4ed8', fit: false
    });
  } else if (expId === 10) {
    const t1 = tables.t1 || [];
    const pts = t1.map((r, i) => ({ x: i * 5, y: Number(r.tr) }));
    drawScatterWithFit(ctx, w, h, pad, gw, gh, pts, {
      xLabel: 'Fringe Order Offset', yLabel: 'TR (×10⁻² m)', color: '#b45309', fit: true
    });
  }
}

function drawAxes(ctx, w, h, pad, gw, gh, xMin, xMax, yMin, yMax, xLabel, yLabel) {
  // Subtle graph paper grid
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i++) {
    const gx = pad.l + (i / 5) * gw;
    const gy = pad.t + (i / 5) * gh;
    ctx.beginPath(); ctx.moveTo(gx, pad.t); ctx.lineTo(gx, pad.t + gh); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(pad.l, gy); ctx.lineTo(pad.l + gw, gy); ctx.stroke();

    ctx.fillStyle = '#475569';
    ctx.font = '11px Consolas, monospace';
    ctx.textAlign = 'center';
    const xv = xMin + (i / 5) * (xMax - xMin);
    ctx.fillText(xv.toFixed(Math.abs(xMax - xMin) < 2 ? 2 : 1), gx, pad.t + gh + 15);

    ctx.textAlign = 'right';
    const yv = yMax - (i / 5) * (yMax - yMin);
    ctx.fillText(yv.toFixed(Math.abs(yMax - yMin) < 2 ? 2 : 1), pad.l - 6, gy + 4);
  }

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, pad.t + gh); ctx.lineTo(pad.l + gw, pad.t + gh);
  ctx.stroke();

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 12px Segoe UI, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(xLabel, pad.l + gw / 2, h - 8);

  ctx.save();
  ctx.translate(15, pad.t + gh / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillText(yLabel, 0, 0);
  ctx.restore();
}

function drawScatterWithFit(ctx, w, h, pad, gw, gh, pts, opts) {
  if (!pts.length) {
    drawAxes(ctx, w, h, pad, gw, gh, 0, 10, 0, 10, opts.xLabel, opts.yLabel);
    ctx.fillStyle = '#64748b';
    ctx.font = '12.5px Segoe UI';
    ctx.textAlign = 'center';
    ctx.fillText('Record readings to plot graph', pad.l + gw / 2, pad.t + gh / 2);
    return;
  }

  let xMin = Math.min(...pts.map(p => p.x));
  let xMax = Math.max(...pts.map(p => p.x));
  let yMin = Math.min(...pts.map(p => p.y));
  let yMax = Math.max(...pts.map(p => p.y));
  const xPad = (xMax - xMin) * 0.15 || 1;
  const yPad = (yMax - yMin) * 0.18 || 1;
  xMin -= xPad * 0.4; xMax += xPad * 0.6;
  yMin -= yPad * 0.4; yMax += yPad * 0.6;

  drawAxes(ctx, w, h, pad, gw, gh, xMin, xMax, yMin, yMax, opts.xLabel, opts.yLabel);
  const mapX = x => pad.l + ((x - xMin) / (xMax - xMin)) * gw;
  const mapY = y => pad.t + gh - ((y - yMin) / (yMax - yMin)) * gh;

  if (opts.fit && pts.length >= 2) {
    const { slope, intercept } = linearRegression(pts);
    const x1 = xMin, y1 = slope * x1 + intercept;
    const x2 = xMax, y2 = slope * x2 + intercept;
    ctx.strokeStyle = opts.color;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(mapX(x1), mapY(y1));
    ctx.lineTo(mapX(x2), mapY(y2));
    ctx.stroke();

    if (opts.slopeTriangle) {
      const xa = xMin + (xMax - xMin) * 0.30;
      const xc = xMin + (xMax - xMin) * 0.72;
      const ya = slope * xa + intercept;
      const yc = slope * xc + intercept;
      ctx.strokeStyle = '#475569';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(mapX(xa), mapY(ya));
      ctx.lineTo(mapX(xa), mapY(yc));
      ctx.lineTo(mapX(xc), mapY(yc));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 11px Segoe UI';
      ctx.fillText('A', mapX(xa) - 10, mapY(ya));
      ctx.fillText('B', mapX(xa) - 10, mapY(yc) + 12);
      ctx.fillText('C', mapX(xc) + 8, mapY(yc) + 12);
    }
  }

  for (const p of pts) {
    ctx.fillStyle = opts.color;
    ctx.beginPath();
    ctx.arc(mapX(p.x), mapY(p.y), 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }
}

function drawBHLoopGraph(ctx, w, h, live, state) {
  // Translucent millimeter graph paper (green-line engineering paper on white)
  ctx.fillStyle = '#fcfdf9';
  ctx.fillRect(0, 0, w, h);
  if (state.showGrid !== false) {
    ctx.strokeStyle = 'rgba(22, 163, 74, 0.16)';
    ctx.lineWidth = 0.7;
    for (let x = 0; x < w; x += 8) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 8) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(22, 163, 74, 0.35)';
    ctx.lineWidth = 1.2;
    for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
  }
  // Center H and B axes
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(w / 2, 10); ctx.lineTo(w / 2, h - 10); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, h / 2); ctx.lineTo(w - 10, h / 2); ctx.stroke();
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 12px Segoe UI';
  ctx.fillText('B (Vertical CRO)', w / 2 + 8, 20);
  ctx.fillText('H (Horizontal CRO)', w - 115, h / 2 - 8);

  const pts = live.derived.points;
  if (live.derived.powerOn && pts?.length) {
    ctx.fillStyle = 'rgba(29, 78, 216, 0.14)';
    ctx.strokeStyle = '#1d4ed8';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    pts.forEach((p, idx) => {
      const sx = w / 2 + p.x * 36;
      const sy = h / 2 - p.y * 36;
      if (idx === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    });
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#1e3a8a';
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText(`Area = ${live.derived.areaCm2.toFixed(2)} cm² (${live.derived.smallSquares} mm²)`, 12, 22);
  }
}

function drawLCRResonanceGraph(ctx, w, h, pad, gw, gh, tables) {
  const t1 = tables.t1 || [];
  if (!t1.length) {
    drawAxes(ctx, w, h, pad, gw, gh, 40, 220, 0, 2.8, 'Frequency (Hz)', 'Current (mA)');
    ctx.fillStyle = '#64748b'; ctx.font = '12.5px Segoe UI'; ctx.textAlign = 'center';
    ctx.fillText('Sweep frequency or click Auto-Record to plot resonance peaks', pad.l + gw / 2, pad.t + gh / 2);
    return;
  }
  const freqs = t1.map(r => Number(r.freq));
  const xMin = Math.min(...freqs) - 10;
  const xMax = Math.max(...freqs) + 10;
  drawAxes(ctx, w, h, pad, gw, gh, xMin, xMax, 0, 2.8, 'Frequency (Hz)', 'Current (mA)');
  const mapX = x => pad.l + ((x - xMin) / (xMax - xMin)) * gw;
  const mapY = y => pad.t + gh - (y / 2.8) * gh;

  const series = [
    { key: 'I_C1', label: 'C₁', color: '#1d4ed8' },
    { key: 'I_C2', label: 'C₂', color: '#0f766e' },
    { key: 'I_C3', label: 'C₃', color: '#b45309' }
  ];
  series.forEach((s, si) => {
    const valid = t1.filter(r => r[s.key] !== '-').map(r => ({ x: Number(r.freq), y: Number(r[s.key]) }));
    if (valid.length) {
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      valid.forEach((p, idx) => {
        if (idx === 0) ctx.moveTo(mapX(p.x), mapY(p.y));
        else ctx.lineTo(mapX(p.x), mapY(p.y));
      });
      ctx.stroke();
      valid.forEach(p => {
        ctx.fillStyle = s.color;
        ctx.beginPath(); ctx.arc(mapX(p.x), mapY(p.y), 3.5, 0, Math.PI * 2); ctx.fill();
      });
      ctx.fillStyle = s.color;
      ctx.font = 'bold 11px Segoe UI';
      ctx.fillText(s.label, w - 35 - si * 28, pad.t + 12);
    }
  });
}

function drawSolarVICurve(ctx, w, h, pad, gw, gh, tables) {
  const t1 = tables.t1 || [];
  if (!t1.length) {
    drawAxes(ctx, w, h, pad, gw, gh, 0, 2.0, 0, 0.3, 'Voltage V (V)', 'Current I (mA)');
    ctx.fillStyle = '#64748b'; ctx.font = '12.5px Segoe UI'; ctx.textAlign = 'center';
    ctx.fillText('Vary Load R_L & record points to plot V-I curve & Fill Factor', pad.l + gw / 2, pad.t + gh / 2);
    return;
  }
  const pts = t1.map(r => ({ x: Number(r.V), y: Number(r.I), p: Number(r.P) })).sort((a, b) => a.x - b.x);
  const xMax = Math.max(0.5, ...pts.map(p => p.x)) * 1.12;
  const yMax = Math.max(0.1, ...pts.map(p => p.y)) * 1.15;
  drawAxes(ctx, w, h, pad, gw, gh, 0, xMax, 0, yMax, 'Voltage V (V)', 'Current I (mA)');
  const mapX = x => pad.l + (x / xMax) * gw;
  const mapY = y => pad.t + gh - (y / yMax) * gh;

  let best = pts[0];
  for (const p of pts) if (p.p > best.p) best = p;
  ctx.fillStyle = 'rgba(217, 119, 6, 0.14)';
  ctx.strokeStyle = '#b45309';
  ctx.setLineDash([4, 4]);
  const rx = mapX(0), ry = mapY(best.y), rw = mapX(best.x) - rx, rh = mapY(0) - ry;
  ctx.fillRect(rx, ry, rw, rh);
  ctx.strokeRect(rx, ry, rw, rh);
  ctx.setLineDash([]);

  ctx.fillStyle = '#92400e';
  ctx.font = 'bold 11px Segoe UI';
  ctx.fillText(`(Vm=${best.x.toFixed(2)}V, Im=${best.y.toFixed(2)}mA)`, mapX(best.x) - 35, mapY(best.y) - 8);

  ctx.strokeStyle = '#1d4ed8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  pts.forEach((p, i) => {
    if (i === 0) ctx.moveTo(mapX(p.x), mapY(p.y));
    else ctx.lineTo(mapX(p.x), mapY(p.y));
  });
  ctx.stroke();

  for (const p of pts) {
    ctx.fillStyle = p === best ? '#b45309' : '#1d4ed8';
    ctx.beginPath(); ctx.arc(mapX(p.x), mapY(p.y), 4.5, 0, Math.PI * 2); ctx.fill();
  }
}

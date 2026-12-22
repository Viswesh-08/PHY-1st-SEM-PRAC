// Physics simulation & live measurement engine for PH23132 (All 10 Experiments)
import { EXPERIMENTS } from './experiments.js';

export function getExperimentSpec(expId) {
  return EXPERIMENTS.find(e => e.id === expId);
}

export function getDefaultState(expId) {
  const spec = getExperimentSpec(expId);
  const state = {};
  for (const c of spec.controlsSchema) {
    state[c.key] = c.default;
  }
  return state;
}

/**
 * Computes live instrument readouts for the given experiment and control state.
 * Returns { readings: [{ label, value, unit }], derived: {...} }
 */
export function computeLiveReadings(expId, state) {
  const spec = getExperimentSpec(expId);
  const c = spec.constants;

  switch (expId) {
    case 1: {
      const D_cm = Number(state.D);
      const D_m = D_cm * 1e-2;
      const m = Number(state.order);
      const lambda_m = c.lambdaNm * 1e-9;

      if (!state.laserOn) {
        return {
          readings: [
            { label: "Laser Status", value: "OFF", unit: "" },
            { label: "Screen Distance D", value: D_cm.toFixed(1), unit: "×10⁻² m" },
            { label: "Observed Spot", value: "No Beam", unit: "" }
          ],
          derived: { spots: [], rings: [], x_cm: 0, thetaDeg: 0 }
        };
      }

      if (state.mode === "grating") {
        // Diffraction grating: sin(theta_m) = m * N * lambda
        const spots = [];
        for (let k = -5; k <= 5; k++) {
          const sinT = k * c.N * lambda_m;
          if (Math.abs(sinT) < 0.95) {
            const tanT = sinT / Math.sqrt(1 - sinT * sinT);
            const x_cm = D_cm * tanT;
            spots.push({ order: k, x_cm, thetaDeg: (Math.asin(sinT) * 180) / Math.PI });
          }
        }
        const sinTm = Math.min(0.95, m * c.N * lambda_m);
        const thetaRad = Math.asin(sinTm);
        const x_cm = D_cm * Math.tan(thetaRad);
        // Tiny realistic asymmetry (+/- 0.05 cm) between left and right
        const x1 = Number((x_cm - 0.03).toFixed(2));
        const x2 = Number((x_cm + 0.03).toFixed(2));
        const xMean = Number(((x1 + x2) / 2).toFixed(2));
        const tanTheta = xMean / D_cm;
        const thetaDeg = (Math.atan(tanTheta) * 180) / Math.PI;
        const measLambdaA = ((Math.sin((thetaDeg * Math.PI) / 180) / (c.N * m)) * 1e10);

        return {
          readings: [
            { label: "Order (m)", value: `${m}`, unit: "" },
            { label: "Distance D", value: D_cm.toFixed(1), unit: "×10⁻² m" },
            { label: "Left Spot (x₁)", value: x1.toFixed(2), unit: "×10⁻² m" },
            { label: "Right Spot (x₂)", value: x2.toFixed(2), unit: "×10⁻² m" },
            { label: "Angle (θ)", value: thetaDeg.toFixed(2), unit: "deg" },
            { label: "Calc. λ", value: measLambdaA.toFixed(1), unit: "Å" }
          ],
          derived: { mode: "grating", spots, x1, x2, xMean, tanTheta, thetaDeg, measLambdaA, D_cm, m }
        };
      } else {
        // Lycopodium powder particle diffraction: 2d = n * lambda * D / Xn
        const n = Math.min(3, m);
        const d_m = c.particleDiameterUm * 1e-6;
        const rings = [1, 2, 3].map(ord => ({
          n: ord,
          Xn_cm: ((ord * lambda_m * D_m) / d_m) * 100
        }));
        const Xn_cm = ((n * lambda_m * D_m) / d_m) * 100;
        const meas2d_um = ((n * lambda_m * D_m) / (Xn_cm * 1e-2)) * 1e6;

        return {
          readings: [
            { label: "Ring Order (n)", value: `${n}`, unit: "" },
            { label: "Distance (D)", value: D_cm.toFixed(1), unit: "×10⁻² m" },
            { label: "Ring Radius (Xₙ)", value: Xn_cm.toFixed(2), unit: "×10⁻² m" },
            { label: "Particle Size (2d)", value: meas2d_um.toFixed(2), unit: "μm" }
          ],
          derived: { mode: "particle", rings, Xn_cm, meas2d_um, D_cm, n }
        };
      }
    }

    case 2: {
      const d_cm = Number(state.d); // in 10^-2 m
      if (!state.laserOn) {
        return {
          readings: [
            { label: "Laser Source", value: "OFF", unit: "" },
            { label: "Screen Distance (d)", value: d_cm.toFixed(2), unit: "×10⁻² m" }
          ],
          derived: { r_mm: 0, thetaDeg: 0, na: 0, d_cm }
        };
      }
      const na = c.trueNA;
      const thetaRad = Math.asin(na);
      const thetaDeg = (thetaRad * 180) / Math.PI;
      const r_cm = d_cm * Math.tan(thetaRad);
      const r_mm = r_cm * 10; // ×10^-3 m
      return {
        readings: [
          { label: "Distance (d)", value: d_cm.toFixed(2), unit: "×10⁻² m" },
          { label: "Spot Radius (r)", value: r_mm.toFixed(2), unit: "×10⁻³ m" },
          { label: "Acceptance Angle (θₐ)", value: thetaDeg.toFixed(2), unit: "deg" },
          { label: "Numerical Aperture (NA)", value: na.toFixed(4), unit: "" }
        ],
        derived: { r_mm, thetaDeg, na, d_cm }
      };
    }

    case 3: {
      const I = Number(state.current);
      if (!state.powerOn) {
        return {
          readings: [
            { label: "Supply Status", value: "OFF", unit: "" },
            { label: "Ammeter (I)", value: "0.00", unit: "A" },
            { label: "Gauss Meter (B)", value: "0.00", unit: "G" }
          ],
          derived: { I: 0, B_T: 0, B_G: 0, B_Am: 0, compassDeg: 0 }
        };
      }
      // B = (4/5)^(3/2) * mu0 * n * I / a
      const factor = Math.pow(4 / 5, 1.5);
      const zeroOffsetG = state.zeroed ? 0 : 0.35;
      const B_T = (factor * c.mu0 * c.n * I) / c.a;
      const B_G = B_T * 1e4 + zeroOffsetG; // 1 T = 10^4 Gauss
      const B_T_1e4 = B_G; // B * 10^-4 Tesla
      const B_Am = B_G * 79.77;
      // Deflection compass vs Earth's horizontal field (~0.38 G)
      const compassDeg = (Math.atan2(B_G, 0.38) * 180) / Math.PI;

      return {
        readings: [
          { label: "Coil Current (I)", value: I.toFixed(1), unit: "A" },
          { label: "Gauss Meter (B)", value: B_G.toFixed(2), unit: "Gauss" },
          { label: "Flux Density (B)", value: B_T_1e4.toFixed(2), unit: "×10⁻⁴ T" },
          { label: "Field H (B×79.77)", value: B_Am.toFixed(1), unit: "A/m" },
          { label: "Compass Deflection", value: compassDeg.toFixed(1), unit: "°" }
        ],
        derived: { I, B_T, B_G, B_T_1e4, B_Am, compassDeg }
      };
    }

    case 4: {
      const R1 = state.r1Select === "150" ? 150 : 50;
      const hGain = Number(state.hGain);
      const vGain = Number(state.vGain);
      if (!state.powerOn) {
        return {
          readings: [
            { label: "Unit & CRO", value: "OFF", unit: "" },
            { label: "R₁ Selected", value: `${R1}`, unit: "Ω" }
          ],
          derived: { powerOn: false, R1, hGain, vGain, points: [] }
        };
      }
      // Sensitivities calibrated via 1 Vpp test
      // Higher gain => larger deflection x (cm) per 1 V => smaller V/m sensitivity S = 1/(x*1e-2)
      const xH_cm = 1.2 * hGain;
      const xV_cm = 1.2 * vGain;
      const Sh = 1 / (xH_cm * 1e-2); // V/m
      const Sv = 1 / (xV_cm * 1e-2); // V/m

      // Generate realistic transformer core B-H hysteresis loop points (normalized & in cm on CRO)
      // Intrinsic material hysteresis loss ~ 240 J/m^3/cycle (silicon steel transformer stamping)
      const V = (c.lo * c.bo - c.li * c.bi) * c.t;
      const baseLoss = 242.0; // J/cycle/m^3
      // Rearrange manual formula: Area_m2 = Loss / ((N1/N2)*(R2/R1)*(C/V)*Sv*Sh)
      const C_F = c.C_uF * 1e-6;
      const coeff = (c.N1 / c.N2) * (c.R2 / R1) * (C_F / V) * Sv * Sh;
      const area_m2 = baseLoss / coeff;
      const area_cm2 = area_m2 * 1e4;
      const smallSquares = Math.round(area_cm2 * 100);
      const calcLoss = coeff * (smallSquares * 0.01 * 1e-4);

      // Generate loop curve in cm (scaled visually by hGain and vGain)
      const points = [];
      const steps = 120;
      const ampX = 2.6 * hGain * (50 / Math.sqrt(R1 * 50));
      const ampY = 2.4 * vGain;
      for (let i = 0; i <= steps; i++) {
        const phi = (i / steps) * 2 * Math.PI;
        const cosP = Math.cos(phi);
        const sinP = Math.sin(phi);
        const hVal = ampX * cosP;
        // Classic hysteresis shape: tanh(k*(H - Hc*sign(dH/dt)))
        const bVal = ampY * Math.tanh(2.1 * (cosP - 0.28 * sinP)) / Math.tanh(2.1);
        points.push({ x: hVal, y: bVal });
      }

      return {
        readings: [
          { label: "R₁ Selected", value: `${R1}`, unit: "Ω" },
          { label: "Vert. Sensitivity Sᵥ", value: Sv.toFixed(1), unit: "V/m" },
          { label: "Horiz. Sensitivity Sₕ", value: Sh.toFixed(1), unit: "V/m" },
          { label: "Small Squares (1mm²)", value: `${smallSquares}`, unit: "sq" },
          { label: "Loop Area", value: (smallSquares * 0.01).toFixed(2), unit: "cm²" },
          { label: "Hysteresis Loss", value: calcLoss.toFixed(1), unit: "J·cycle⁻¹·m⁻³" }
        ],
        derived: { powerOn: true, R1, Sv, Sh, V, smallSquares, areaCm2: smallSquares * 0.01, calcLoss, points, hGain, vGain }
      };
    }

    case 5: {
      const tempC = Number(state.tempC);
      const tempK = tempC + 273;
      const mat = c[state.diodeType];
      const k_eV = 8.617333e-5; // Boltzmann in eV/K
      if (!state.powerOn) {
        return {
          readings: [
            { label: "Supply (0.5V)", value: "OFF", unit: "" },
            { label: "Thermometer", value: `${tempC}`, unit: "°C" },
            { label: "Microammeter", value: "0.0", unit: "μA" }
          ],
          derived: { tempC, tempK, I_uA: 0, logI: 0, invT: 1000 / tempK }
        };
      }
      // Reverse saturation current: I(T) = Iref * exp(-(Eg / (2k)) * (1/T - 1/Tref))
      const exponent = -(mat.Eg / (2 * k_eV)) * (1 / tempK - 1 / mat.Tref);
      const I_uA = mat.Iref * Math.exp(exponent);
      const logI = Math.log10(I_uA);
      const invT = 1000 / tempK;

      return {
        readings: [
          { label: "Reverse Bias (V)", value: "0.50", unit: "V" },
          { label: "Oil Temp", value: `${tempC} (${tempK} K)`, unit: "°C" },
          { label: "Current (I)", value: I_uA.toFixed(2), unit: "μA" },
          { label: "log₁₀(I)", value: logI.toFixed(4), unit: "" },
          { label: "10³ / T", value: invT.toFixed(4), unit: "K⁻¹" }
        ],
        derived: { tempC, tempK, I_uA, logI, invT, diodeType: state.diodeType }
      };
    }

    case 6: {
      const solI = Number(state.solenoidI);
      const sampleI_mA = Number(state.sampleI);
      const sampleI_A = sampleI_mA * 1e-3;
      const B = solI * c.kSolenoid; // Tesla
      // VH = RH * I * B / t
      const VH = (c.trueRH * sampleI_A * B) / c.thicknessM;
      const RH = (VH * c.thicknessM) / (sampleI_A * B);

      if (state.stage === "calibration") {
        return {
          readings: [
            { label: "Active Probe", value: "Four Probe", unit: "" },
            { label: "Solenoid Current", value: solI.toFixed(1), unit: "A" },
            { label: "Gauss Meter (B)", value: B.toFixed(3), unit: "T" },
            { label: "B in Gauss", value: (B * 1e4).toFixed(0), unit: "G" }
          ],
          derived: { stage: "calibration", solI, B, sampleI_A, VH: 0, RH }
        };
      } else {
        return {
          readings: [
            { label: "Active Probe", value: "Hall Probe", unit: "" },
            { label: "Magnetic Field (B)", value: B.toFixed(3), unit: "T" },
            { label: "CCG Current (I)", value: `${sampleI_mA.toFixed(1)} mA`, unit: `(${sampleI_A.toFixed(4)} A)` },
            { label: "Hall Voltage (V_H)", value: (VH * 1000).toFixed(2), unit: "mV" },
            { label: "Thickness (t)", value: "0.50", unit: "mm" },
            { label: "Calc. R_H", value: RH.toFixed(4), unit: "m³C⁻¹" }
          ],
          derived: { stage: "hall", solI, B, sampleI_A, VH, RH }
        };
      }
    }

    case 7: {
      const R = Number(state.R);
      const jockeyPos = Number(state.jockeyPos);
      // True balancing length when R in left gap: R / X = l1 / (100 - l1) => l1 = 100 * R / (R + X)
      const trueL1 = (100 * R) / (R + c.trueX);
      const trueL2 = 100 - trueL1;
      const targetNull = state.gapMode === "left" ? trueL1 : trueL2;

      let galvDefl = 0;
      if (state.keyClosed) {
        galvDefl = Math.max(-30, Math.min(30, (jockeyPos - targetNull) * 1.4));
      }
      const isNull = state.keyClosed && Math.abs(jockeyPos - targetNull) <= 0.6;
      const X_calc = state.gapMode === "left"
        ? ((100 - jockeyPos) / jockeyPos) * R
        : (jockeyPos / (100 - jockeyPos)) * R;

      // Screw gauge reading for wire diameter (5 trials ~0.50 mm)
      const hscTrials = [49, 50, 51, 50, 49];
      const hsc = hscTrials[(Number(state.wireRadiusPos) - 1) % 5];

      return {
        readings: [
          { label: "Key (K)", value: state.keyClosed ? "CLOSED" : "OPEN", unit: "" },
          { label: "Known Box (R)", value: `${R}`, unit: "Ω" },
          { label: "Jockey (l)", value: jockeyPos.toFixed(1), unit: "cm" },
          { label: "Galvanometer", value: isNull ? "0.0 (NULL!)" : `${galvDefl > 0 ? "+" : ""}${galvDefl.toFixed(1)}`, unit: "div" },
          { label: "Est. Unknown S", value: X_calc.toFixed(2), unit: "Ω" },
          { label: "Screw Gauge HSC", value: `${hsc} (PSR=0)`, unit: "div" }
        ],
        derived: { R, jockeyPos, targetNull, trueL1, trueL2, galvDefl, isNull, X_calc, hsc }
      };
    }

    case 8: {
      const freq = Number(state.freq);
      const C_uF = c.capacitors[state.capSelect];
      const C = C_uF * 1e-6;
      const L = c.L;
      const fr = 1 / (2 * Math.PI * Math.sqrt(L * C));
      if (!state.fgOn) {
        return {
          readings: [
            { label: "Function Generator", value: "OFF", unit: "" },
            { label: "Capacitor", value: `${C_uF}`, unit: "μF" }
          ],
          derived: { fgOn: false, freq, I_mA: 0, fr, C_uF }
        };
      }
      const w = 2 * Math.PI * freq;
      const XL = w * L;
      const XC = 1 / (w * C);
      const Z = Math.sqrt(c.R * c.R + (XL - XC) * (XL - XC));
      const I_mA = (c.Vrms / Z) * 1000;

      return {
        readings: [
          { label: "Capacitor", value: `${state.capSelect} = ${C_uF}`, unit: "μF" },
          { label: "FG Frequency", value: `${freq}`, unit: "Hz" },
          { label: "Voltmeter (V)", value: c.Vrms.toFixed(2), unit: "V" },
          { label: "Current (I)", value: I_mA.toFixed(3), unit: "mA" },
          { label: "Calc. f_r", value: fr.toFixed(1), unit: "Hz" }
        ],
        derived: { fgOn: true, freq, I_mA, fr, C_uF, XL, XC, Z }
      };
    }

    case 9: {
      const mode = state.lightMode;
      const params = c[mode];
      if (!state.lampOn) {
        return {
          readings: [
            { label: "Light Source", value: "OFF", unit: "" },
            { label: "Voltmeter", value: "0.00", unit: "V" },
            { label: "Ammeter", value: "0.00", unit: mode === "lamp" ? "μA" : "mA" }
          ],
          derived: { V: 0, I_mA: 0, P_mW: 0, mode }
        };
      }

      // Solve solar cell load line: I = Isc - I0*(exp(V/nVt) - 1), V = I * RL
      // where I0 = Isc / (exp(Voc/nVt) - 1)
      const Isc = params.Isc_mA * 1e-3; // A
      const Voc = params.Voc;
      const nVt = params.nVt;
      const I0 = Isc / (Math.exp(Voc / nVt) - 1);

      let V = 0;
      let I = Isc;
      const rlStr = state.rlIndex;
      if (rlStr === "inf") {
        V = Voc;
        I = 0;
      } else if (rlStr === "0") {
        V = 0;
        I = Isc;
      } else {
        const RL = Number(rlStr);
        // Binary search V in [0, Voc] where (Isc - I0*(exp(V/nVt)-1))*RL = V
        let lo = 0, hi = Voc;
        for (let iter = 0; iter < 40; iter++) {
          const mid = 0.5 * (lo + hi);
          const Imid = Isc - I0 * (Math.exp(mid / nVt) - 1);
          if (Imid * RL > mid) lo = mid;
          else hi = mid;
        }
        V = 0.5 * (lo + hi);
        I = Math.max(0, V / RL);
      }

      const I_mA = I * 1e3;
      const P_mW = V * I_mA;
      const dispI = mode === "lamp" ? `${(I * 1e6).toFixed(1)} μA` : `${I_mA.toFixed(3)} mA`;

      return {
        readings: [
          { label: "Source", value: mode === "lamp" ? "100W Lamp" : "Sunlight", unit: "" },
          { label: "Load (R_L)", value: rlStr === "inf" ? "Open (∞)" : `${rlStr} Ω`, unit: "" },
          { label: "Voltmeter (V)", value: V.toFixed(3), unit: "V" },
          { label: "Ammeter (I)", value: dispI, unit: "" },
          { label: "Power (P=V·I)", value: P_mW.toFixed(4), unit: "mW" }
        ],
        derived: { V, I_mA, P_mW, mode, rlStr, Voc, Isc_mA: params.Isc_mA, nVt }
      };
    }

    case 10: {
      const posCm = Number(state.microX);
      // Vernier reading: LC = 0.001 cm, 1 MSD = 0.05 cm
      const totalRounded = Math.round(posCm * 1000) / 1000;
      const msrCm = Math.floor(totalRounded / 0.05) * 0.05;
      const vsc = Math.round((totalRounded - msrCm) / 0.001);

      const l_m = (c.R2_cm - c.R1_cm) * 1e-2;
      const beta_m = (c.lambdaM * l_m) / (2 * c.trueThicknessM); // ~0.000301 m = 0.0301 cm
      const beta_cm = beta_m * 100;
      const fringePhase = ((posCm - c.R1_cm) / beta_cm);

      return {
        readings: [
          { label: "Sodium Lamp", value: state.lampOn ? "ON (5893 Å)" : "OFF", unit: "" },
          { label: "Microscope MSR", value: msrCm.toFixed(2), unit: "×10⁻² m" },
          { label: "Vernier VSC", value: `${vsc}`, unit: "div" },
          { label: "Total Reading TR", value: totalRounded.toFixed(3), unit: "×10⁻² m" },
          { label: "Fringe # (from edge)", value: fringePhase >= 0 ? `~${fringePhase.toFixed(1)}` : "Before edge", unit: "" }
        ],
        derived: { posCm, msrCm, vsc, trCm: totalRounded, beta_cm, fringePhase, R1_cm: c.R1_cm, R2_cm: c.R2_cm }
      };
    }

    default:
      return { readings: [], derived: {} };
  }
}

/**
 * Generates a complete, authentic full-trial dataset or appends a single reading
 * into the experiment's tables, plus computes final manual Result text.
 */
export function recordSingleRow(expId, state, live, tablesData) {
  const d = live.derived;
  if (expId === 1) {
    if (state.mode === "grating") {
      if (!state.laserOn) return;
      const row = {
        m: d.m,
        D: d.D_cm.toFixed(1),
        x1: d.x1.toFixed(2),
        x2: d.x2.toFixed(2),
        x: d.xMean.toFixed(2),
        tanTheta: d.tanTheta.toFixed(4),
        theta: d.thetaDeg.toFixed(2),
        lambdaA: d.measLambdaA.toFixed(1)
      };
      upsertRow(tablesData.t1, row, r => Number(r.m) === Number(row.m));
    } else {
      if (!state.laserOn) return;
      const sno = tablesData.t2.length + 1;
      tablesData.t2.push({
        sno,
        D: d.D_cm.toFixed(1),
        n: d.n,
        Xn: d.Xn_cm.toFixed(2),
        dUm: d.meas2d_um.toFixed(2)
      });
    }
  } else if (expId === 2) {
    if (!state.laserOn) return;
    tablesData.t1.push({
      sno: tablesData.t1.length + 1,
      r: d.r_mm.toFixed(2),
      d: d.d_cm.toFixed(2),
      theta: d.thetaDeg.toFixed(2),
      na: d.na.toFixed(4)
    });
  } else if (expId === 3) {
    if (!state.powerOn) return;
    const row = {
      sno: tablesData.t1.length + 1,
      I: d.I.toFixed(1),
      BG: d.B_G.toFixed(2),
      BT: d.B_T_1e4.toFixed(2),
      BAm: d.B_Am.toFixed(1)
    };
    upsertRow(tablesData.t1, row, r => r.I === row.I);
    tablesData.t1.sort((a, b) => Number(a.I) - Number(b.I));
    tablesData.t1.forEach((r, idx) => (r.sno = idx + 1));
  } else if (expId === 4) {
    if (!d.powerOn) return;
    tablesData.t1.push({
      sno: tablesData.t1.length + 1,
      R1: d.R1,
      Sv: d.Sv.toFixed(1),
      Sh: d.Sh.toFixed(1),
      squares: d.smallSquares,
      areaCm2: d.areaCm2.toFixed(2),
      loss: d.calcLoss.toFixed(1)
    });
  } else if (expId === 5) {
    if (!state.powerOn) return;
    const row = {
      tempC: d.tempC,
      tempK: d.tempK,
      I: d.I_uA.toFixed(2),
      logI: d.logI.toFixed(4),
      invT: d.invT.toFixed(4)
    };
    upsertRow(tablesData.t1, row, r => Number(r.tempC) === Number(row.tempC));
    tablesData.t1.sort((a, b) => Number(b.tempC) - Number(a.tempC));
  } else if (expId === 6) {
    if (state.stage === "calibration") {
      const row = { sno: 1, solI: d.solI.toFixed(1), B: d.B.toFixed(3) };
      upsertRow(tablesData.t1, row, r => r.solI === row.solI);
      tablesData.t1.sort((a, b) => Number(a.solI) - Number(b.solI));
      tablesData.t1.forEach((r, idx) => (r.sno = idx + 1));
    } else {
      tablesData.t2.push({
        sno: tablesData.t2.length + 1,
        B: d.B.toFixed(3),
        I: d.sampleI_A.toFixed(4),
        VH: d.VH.toFixed(4),
        RH: d.RH.toFixed(4)
      });
    }
  } else if (expId === 7) {
    // Record or update trial for R in Table 1, and screw gauge in Table 2
    const existing = tablesData.t1.find(r => Number(r.R) === d.R);
    if (existing) {
      if (state.gapMode === "left") existing.l1 = d.jockeyPos.toFixed(1);
      else existing.l2 = d.jockeyPos.toFixed(1);
      const l1v = Number(existing.l1 || d.trueL1);
      const l2v = Number(existing.l2 || d.trueL2);
      const meanL = (l1v + (100 - l2v)) / 2;
      existing.X = (((100 - meanL) / meanL) * d.R).toFixed(2);
    } else {
      tablesData.t1.push({
        sno: tablesData.t1.length + 1,
        R: d.R,
        l1: state.gapMode === "left" ? d.jockeyPos.toFixed(1) : d.trueL1.toFixed(1),
        l2: state.gapMode === "right" ? d.jockeyPos.toFixed(1) : d.trueL2.toFixed(1),
        X: d.X_calc.toFixed(2)
      });
    }
    const trial = Number(state.wireRadiusPos);
    const orVal = (d.hsc * 0.01).toFixed(2);
    const sgRow = { sno: trial, psr: "0.00", hsc: d.hsc, or: orVal, cr: orVal };
    upsertRow(tablesData.t2, sgRow, r => Number(r.sno) === trial);
    tablesData.t2.sort((a, b) => Number(a.sno) - Number(b.sno));
  } else if (expId === 8) {
    if (!d.fgOn) return;
    let row = tablesData.t1.find(r => Number(r.freq) === d.freq);
    if (!row) {
      row = { sno: 1, freq: d.freq, I_C1: "-", I_C2: "-", I_C3: "-" };
      tablesData.t1.push(row);
    }
    row[`I_${state.capSelect}`] = d.I_mA.toFixed(3);
    tablesData.t1.sort((a, b) => Number(a.freq) - Number(b.freq));
    tablesData.t1.forEach((r, idx) => (r.sno = idx + 1));
  } else if (expId === 9) {
    if (!state.lampOn) return;
    const row = {
      sno: tablesData.t1.length + 1,
      RL: d.rlStr === "inf" ? "∞" : d.rlStr,
      V: d.V.toFixed(3),
      I: d.I_mA.toFixed(3),
      P: d.P_mW.toFixed(4)
    };
    upsertRow(tablesData.t1, row, r => r.RL === row.RL);
    tablesData.t1.forEach((r, idx) => (r.sno = idx + 1));
  } else if (expId === 10) {
    if (!state.lampOn) return;
    if (Math.abs(d.posCm - d.R1_cm) < 0.06) {
      upsertRow(tablesData.t2, { pos: "Rubber band (R₁)", msr: d.msrCm.toFixed(2), vsc: d.vsc, tr: d.trCm.toFixed(3) }, r => r.pos.includes("R₁"));
    } else if (Math.abs(d.posCm - d.R2_cm) < 0.06) {
      upsertRow(tablesData.t2, { pos: "Specimen wire (R₂)", msr: d.msrCm.toFixed(2), vsc: d.vsc, tr: d.trCm.toFixed(3) }, r => r.pos.includes("R₂"));
    } else {
      const idx = tablesData.t1.length;
      const orderLabel = idx === 0 ? "n" : `n+${idx * 5}`;
      let w5 = "-";
      let beta = "-";
      if (idx > 0) {
        const prevTR = Number(tablesData.t1[idx - 1].tr);
        const diff = Math.abs(d.trCm - prevTR);
        w5 = diff.toFixed(3);
        beta = (diff / 5).toFixed(4);
      }
      tablesData.t1.push({
        order: orderLabel,
        msr: d.msrCm.toFixed(2),
        vsc: d.vsc,
        tr: d.trCm.toFixed(3),
        w5,
        beta
      });
    }
  }
}

function upsertRow(arr, row, pred) {
  const idx = arr.findIndex(pred);
  if (idx >= 0) arr[idx] = row;
  else arr.push(row);
}

/**
 * Generates a full clean set of manual observations (helpful for "Auto-Record Full Trial").
 */
export function autoPopulateTrial(expId, state) {
  const tables = {};
  const spec = getExperimentSpec(expId);
  for (const t of spec.tables) tables[t.id] = [];

  if (expId === 1) {
    const s1 = { ...state, mode: "grating", laserOn: true, D: 75 };
    for (let m = 1; m <= 5; m++) {
      s1.order = m;
      recordSingleRow(1, s1, computeLiveReadings(1, s1), tables);
    }
    const s2 = { ...state, mode: "particle", laserOn: true };
    for (const D of [60, 80]) {
      for (let n = 1; n <= 3; n++) {
        s2.D = D; s2.order = n;
        recordSingleRow(1, s2, computeLiveReadings(1, s2), tables);
      }
    }
  } else if (expId === 2) {
    const na = spec.constants.trueNA;
    const tanT = Math.tan(Math.asin(na));
    for (const r_mm of [1.5, 2.5, 3.5, 4.5]) {
      const d_cm = (r_mm * 0.1) / tanT;
      const s = { ...state, laserOn: true, d: d_cm };
      recordSingleRow(2, s, computeLiveReadings(2, s), tables);
    }
  } else if (expId === 3) {
    for (let i = 1; i <= 10; i++) {
      const s = { ...state, powerOn: true, zeroed: true, current: (i * 0.1).toFixed(1) };
      recordSingleRow(3, s, computeLiveReadings(3, s), tables);
    }
  } else if (expId === 4) {
    for (const r1 of ["50", "150"]) {
      const s = { ...state, powerOn: true, r1Select: r1 };
      recordSingleRow(4, s, computeLiveReadings(4, s), tables);
    }
  } else if (expId === 5) {
    for (let t = 60; t >= 50; t--) {
      const s = { ...state, powerOn: true, heaterOn: false, tempC: t };
      recordSingleRow(5, s, computeLiveReadings(5, s), tables);
    }
  } else if (expId === 6) {
    for (let si = 1; si <= 5; si++) {
      const s = { ...state, stage: "calibration", solenoidI: si };
      recordSingleRow(6, s, computeLiveReadings(6, s), tables);
    }
    for (const solI of [2.0, 3.0, 4.0]) {
      for (const sampleI of [1.0, 2.0, 3.0, 4.0]) {
        const s = { ...state, stage: "hall", solenoidI: solI, sampleI };
        recordSingleRow(6, s, computeLiveReadings(6, s), tables);
      }
    }
  } else if (expId === 7) {
    for (let R = 1; R <= 6; R++) {
      const trueL1 = (100 * R) / (R + spec.constants.trueX);
      const s = { ...state, keyClosed: true, gapMode: "left", R, jockeyPos: trueL1, wireRadiusPos: Math.min(5, R) };
      recordSingleRow(7, s, computeLiveReadings(7, s), tables);
    }
  } else if (expId === 8) {
    for (const cap of ["C1", "C2", "C3"]) {
      for (let f = 40; f <= 200; f += 10) {
        const s = { ...state, fgOn: true, capSelect: cap, freq: f };
        recordSingleRow(8, s, computeLiveReadings(8, s), tables);
      }
    }
  } else if (expId === 9) {
    for (const rl of ["0", "50", "250", "500", "750", "1000", "5000", "10000", "inf"]) {
      const s = { ...state, lampOn: true, rlIndex: rl };
      recordSingleRow(9, s, computeLiveReadings(9, s), tables);
    }
  } else if (expId === 10) {
    const c = spec.constants;
    const l_m = (c.R2_cm - c.R1_cm) * 1e-2;
    const beta_cm = ((c.lambdaM * l_m) / (2 * c.trueThicknessM)) * 100;
    for (let k = 0; k <= 10; k++) {
      const pos = 1.500 + k * 5 * beta_cm;
      const s = { ...state, lampOn: true, microX: pos };
      recordSingleRow(10, s, computeLiveReadings(10, s), tables);
    }
    for (const edgePos of [c.R1_cm, c.R2_cm]) {
      const s = { ...state, lampOn: true, microX: edgePos };
      recordSingleRow(10, s, computeLiveReadings(10, s), tables);
    }
  }
  return tables;
}

/**
 * Linear regression helper y = m*x + b
 */
export function linearRegression(pts) {
  if (pts.length < 2) return { slope: 0, intercept: 0 };
  let sx = 0, sy = 0, sxy = 0, sxx = 0;
  for (const p of pts) {
    sx += p.x; sy += p.y; sxy += p.x * p.y; sxx += p.x * p.x;
  }
  const n = pts.length;
  const denom = n * sxx - sx * sx;
  if (Math.abs(denom) < 1e-12) return { slope: 0, intercept: sy / n };
  const slope = (n * sxy - sx * sy) / denom;
  const intercept = (sy - slope * sx) / n;
  return { slope, intercept };
}

/**
 * Computes final calculated results from recorded tables.
 */
export function computeFinalResult(expId, tables, state) {
  const spec = getExperimentSpec(expId);
  const c = spec.constants;

  switch (expId) {
    case 1: {
      const t1 = tables.t1 || [];
      const t2 = tables.t2 || [];
      const meanLambda = t1.length ? t1.reduce((s, r) => s + Number(r.lambdaA), 0) / t1.length : null;
      const mean2d = t2.length ? t2.reduce((s, r) => s + Number(r.dUm), 0) / t2.length : null;
      return {
        summary: [
          meanLambda ? `Mean Laser Wavelength λ = ${meanLambda.toFixed(1)} Å (${(meanLambda * 1e-10).toExponential(3)} m)` : "Record Table 1 spots to compute λ.",
          mean2d ? `Mean Micro Particle Size 2d = ${mean2d.toFixed(2)} μm` : "Record Table 2 diffraction rings to compute 2d."
        ]
      };
    }
    case 2: {
      const t1 = tables.t1 || [];
      if (!t1.length) return { summary: ["Record readings at varying screen distances to compute θₐ and NA."] };
      const meanTheta = t1.reduce((s, r) => s + Number(r.theta), 0) / t1.length;
      const meanNA = t1.reduce((s, r) => s + Number(r.na), 0) / t1.length;
      return {
        summary: [
          `Mean Acceptance Angle θₐ = ${meanTheta.toFixed(2)}°`,
          `Numerical Aperture NA = ${meanNA.toFixed(4)} (No unit)`
        ]
      };
    }
    case 3: {
      const t1 = tables.t1 || [];
      if (t1.length < 2) return { summary: ["Record at least 2 current readings to plot B vs I and find μ₀."] };
      const pts = t1.map(r => ({ x: Number(r.I), y: Number(r.BT) * 1e-4 })); // B in Tesla
      const { slope } = linearRegression(pts);
      const mu0 = ((slope * c.a) / c.n) * Math.pow(5 / 4, 1.5);
      return {
        summary: [
          `Graph Slope (ΔB/ΔI) = ${slope.toExponential(3)} T/A`,
          `Permeability of free space μ₀ = ${mu0.toExponential(3)} H/m (Standard: 1.257 × 10⁻⁶ H/m)`
        ]
      };
    }
    case 4: {
      const t1 = tables.t1 || [];
      if (!t1.length) return { summary: ["Trace the hysteresis loop and record CRO sensitivities."] };
      const meanLoss = t1.reduce((s, r) => s + Number(r.loss), 0) / t1.length;
      return {
        summary: [
          `Transformer Core Volume V = ${((c.lo * c.bo - c.li * c.bi) * c.t).toExponential(3)} m³`,
          `Hysteresis Loss = ${meanLoss.toFixed(2)} J·cycle⁻¹·m⁻³`
        ]
      };
    }
    case 5: {
      const t1 = tables.t1 || [];
      if (t1.length < 2) return { summary: ["Record cooling readings (60°C → 50°C) to plot log₁₀(I) vs 10³/T."] };
      const pts = t1.map(r => ({ x: Number(r.invT), y: Number(r.logI) }));
      const { slope } = linearRegression(pts);
      const Eg = 0.397 * Math.abs(slope);
      return {
        summary: [
          `Graph |Slope| = ${Math.abs(slope).toFixed(3)}`,
          `Band gap E_g = 0.397 × |slope| = ${Eg.toFixed(3)} eV (${state.diodeType} specimen)`
        ]
      };
    }
    case 6: {
      const t2 = tables.t2 || [];
      if (!t2.length) return { summary: ["Calibrate B (Table 1), then switch to Hall Probe to record V_H (Table 2)."] };
      const meanRH = t2.reduce((s, r) => s + Number(r.RH), 0) / t2.length;
      return {
        summary: [
          `Mean Hall Coefficient R_H = ${meanRH.toFixed(4)} m³C⁻¹`,
          `Majority Carriers: Positive (Holes, p-type)`
        ]
      };
    }
    case 7: {
      const t1 = tables.t1 || [];
      const t2 = tables.t2 || [];
      const meanX = t1.length ? t1.reduce((s, r) => s + Number(r.X), 0) / t1.length : null;
      const meanDmm = t2.length ? t2.reduce((s, r) => s + Number(r.cr), 0) / t2.length : null;
      if (!meanX || !meanDmm) return { summary: ["Record Metre Bridge balancing lengths & Screw Gauge diameter."] };
      const r_m = (meanDmm * 1e-3) / 2;
      const rho = (meanX * Math.PI * r_m * r_m) / c.wireLengthM;
      return {
        summary: [
          `Unknown Wire Resistance X = ${meanX.toFixed(3)} Ω`,
          `Mean Radius r = ${(r_m * 1e3).toFixed(3)} mm, Length L = ${c.wireLengthM.toFixed(1)} m`,
          `Specific Resistance ρ = ${rho.toExponential(3)} Ω·m`
        ]
      };
    }
    case 8: {
      const t1 = tables.t1 || [];
      if (!t1.length) return { summary: ["Sweep frequency and record current for C₁, C₂, C₃."] };
      const lines = [];
      for (const cap of ["C1", "C2", "C3"]) {
        const valid = t1.filter(r => r[`I_${cap}`] !== "-");
        if (valid.length) {
          let best = valid[0];
          for (const r of valid) if (Number(r[`I_${cap}`]) > Number(best[`I_${cap}`])) best = r;
          const calcFr = 1 / (2 * Math.PI * Math.sqrt(c.L * c.capacitors[cap] * 1e-6));
          const expFr = Number(best.freq);
          const diffPct = Math.abs((calcFr - expFr) / calcFr) * 100;
          lines.push(`${cap} (${c.capacitors[cap]}μF): Calc f_r=${calcFr.toFixed(1)} Hz, Exp f_r=${expFr} Hz (Diff: ${diffPct.toFixed(1)}%)`);
        }
      }
      return { summary: lines };
    }
    case 9: {
      const t1 = tables.t1 || [];
      if (t1.length < 3) return { summary: ["Vary load R_L (including 0 Ω and ∞) to determine V_OC, I_SC, and Fill Factor."] };
      const maxV = Math.max(...t1.map(r => Number(r.V)));
      const maxI = Math.max(...t1.map(r => Number(r.I)));
      let best = t1[0];
      for (const r of t1) if (Number(r.P) > Number(best.P)) best = r;
      const Pideal = maxV * maxI; // mW
      const Pmax = Number(best.P); // mW
      const ff = Pideal > 0 ? Pmax / Pideal : 0;
      return {
        summary: [
          `V_OC = ${maxV.toFixed(3)} V, I_SC = ${maxI.toFixed(3)} mA, Ideal Power = ${Pideal.toFixed(3)} mW`,
          `Max Power Point: V_m = ${best.V} V, I_m = ${best.I} mA, P_max = ${Pmax.toFixed(3)} mW`,
          `Fill Factor = ${ff.toFixed(3)}`
        ]
      };
    }
    case 10: {
      const t1 = tables.t1 || [];
      const t2 = tables.t2 || [];
      const betas = t1.map(r => Number(r.beta)).filter(v => !isNaN(v) && v > 0);
      const meanBetaCm = betas.length ? betas.reduce((a, b) => a + b, 0) / betas.length : null;
      const r1 = t2.find(r => r.pos.includes("R₁"));
      const r2 = t2.find(r => r.pos.includes("R₂"));
      if (!meanBetaCm || !r1 || !r2) {
        return { summary: ["Record fringe positions (n to n+50) plus R₁ (rubber band) and R₂ (wire)."] };
      }
      const l_m = Math.abs(Number(r2.tr) - Number(r1.tr)) * 1e-2;
      const beta_m = meanBetaCm * 1e-2;
      const t_m = (c.lambdaM * l_m) / (2 * beta_m);
      return {
        summary: [
          `Mean Fringe Width β = ${meanBetaCm.toFixed(4)} × 10⁻² m`,
          `Distance l = |R₂ − R₁| = ${(l_m * 100).toFixed(3)} × 10⁻² m`,
          `Thickness of thin wire t = ${t_m.toExponential(3)} m (${(t_m * 1e6).toFixed(1)} μm)`
        ]
      };
    }
    default:
      return { summary: [] };
  }
}


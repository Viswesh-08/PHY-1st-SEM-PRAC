// Crisp Engineering Circuit Diagrams & Optical Setup Diagrams
// Faithfully modeled from REC PH23132 Physics Manual & Practical Record Diagrams.

export function renderCircuitDiagram(container, expId, state, live) {
  if (!container) return;
  const d = live?.derived || {};

  switch (expId) {
    case 1:
      container.innerHTML = `
      <svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="150" fill="#fffdf8"/>
        <rect x="14" y="54" width="54" height="36" rx="3" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
        <text x="41" y="75" font-size="10" font-weight="bold" text-anchor="middle" fill="#1e3a8a">LASER</text>
        <rect x="96" y="42" width="12" height="60" fill="#e2e8f0" stroke="#334155" stroke-width="1.4"/>
        <text x="102" y="34" font-size="9" text-anchor="middle" fill="#334155">${state.mode === 'grating' ? 'Grating' : 'Lycopodium'}</text>
        <line x1="68" y1="72" x2="255" y2="72" stroke="${state.laserOn ? '#dc2626' : '#94a3b8'}" stroke-width="2"/>
        <line x1="108" y1="72" x2="255" y2="42" stroke="${state.laserOn ? '#ef4444' : '#cbd5e1'}" stroke-width="1.3" stroke-dasharray="3 2"/>
        <line x1="108" y1="72" x2="255" y2="102" stroke="${state.laserOn ? '#ef4444' : '#cbd5e1'}" stroke-width="1.3" stroke-dasharray="3 2"/>
        <rect x="255" y="24" width="10" height="96" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.5"/>
        <text x="285" y="76" font-size="9.5" font-weight="bold" fill="#0f172a">Screen</text>
        <line x1="102" y1="126" x2="255" y2="126" stroke="#475569" stroke-width="1"/>
        <text x="178" y="140" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1e3a8a">D = ${state.D} × 10⁻² m</text>
      </svg>`;
      break;

    case 2:
      container.innerHTML = `
      <svg viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="150" fill="#fffdf8"/>
        <rect x="12" y="54" width="56" height="32" rx="3" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
        <text x="40" y="74" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#991b1b">Laser</text>
        <path d="M68,70 Q105,105 140,70" fill="none" stroke="#0284c7" stroke-width="3"/>
        <text x="104" y="102" font-size="8.5" text-anchor="middle" fill="#0369a1">Optical Fiber</text>
        <line x1="140" y1="45" x2="140" y2="95" stroke="#0f172a" stroke-width="2.5"/>
        <polygon points="140,70 250,36 250,104" fill="rgba(239,68,68,0.18)" stroke="${state.laserOn ? '#dc2626' : '#94a3b8'}" stroke-width="1.4"/>
        <rect x="250" y="24" width="10" height="92" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="286" cy="70" r="22" fill="#fff" stroke="#334155" stroke-width="1"/>
        <circle cx="286" cy="70" r="14" fill="rgba(239,68,68,0.35)" stroke="#dc2626" stroke-width="1.4"/>
        <text x="195" y="128" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1e3a8a">d = ${Number(state.d).toFixed(2)} cm | θₐ = ${(d.thetaDeg || 0).toFixed(1)}°</text>
      </svg>`;
      break;

    case 3:
      container.innerHTML = `
      <svg viewBox="0 0 320 165" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="165" fill="#fffdf8"/>
        <!-- Gauss meter -->
        <rect x="16" y="12" width="76" height="34" rx="4" fill="#ecfdf5" stroke="#0f766e" stroke-width="1.5"/>
        <text x="54" y="28" font-size="9" font-weight="bold" text-anchor="middle" fill="#0f766e">Gauss Meter</text>
        <text x="54" y="40" font-size="8.5" text-anchor="middle" fill="#0f172a">${(d.B_G || 0).toFixed(1)} G</text>
        <!-- Hall probe into coils -->
        <polyline points="92,29 190,29 190,66" fill="none" stroke="#0f766e" stroke-width="1.5"/>
        <circle cx="190" cy="68" r="4" fill="#0f766e"/>
        <text x="206" y="28" font-size="8.5" fill="#0f766e">Hall Probe ('O')</text>
        <!-- Two Helmholtz coils -->
        <ellipse cx="164" cy="68" rx="10" ry="34" fill="none" stroke="#b45309" stroke-width="2.5"/>
        <ellipse cx="216" cy="68" rx="10" ry="34" fill="none" stroke="#b45309" stroke-width="2.5"/>
        <line x1="142" y1="68" x2="238" y2="68" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="3 2"/>
        <!-- DC Supply, Ammeter, Rheostat -->
        <rect x="16" y="114" width="68" height="32" rx="3" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
        <text x="50" y="133" font-size="9" font-weight="bold" text-anchor="middle" fill="#1e3a8a">DC Supply</text>
        <circle cx="132" cy="136" r="13" fill="#fff" stroke="#0f172a" stroke-width="1.5"/>
        <text x="132" y="140" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">A</text>
        <path d="M174,136 l6,-8 l8,16 l8,-16 l8,16 l8,-16 l6,8" fill="none" stroke="#334155" stroke-width="1.6"/>
        <text x="198" y="156" font-size="8.5" text-anchor="middle" fill="#334155">Rheostat (I=${Number(state.current).toFixed(1)}A)</text>
        <polyline points="84,124 164,124 164,102" fill="none" stroke="#dc2626" stroke-width="1.6"/>
        <polyline points="216,102 216,136 220,136" fill="none" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="145" y1="136" x2="174" y2="136" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="84" y1="136" x2="119" y2="136" stroke="#0f172a" stroke-width="1.6"/>
      </svg>`;
      break;

    case 4:
      container.innerHTML = `
      <svg viewBox="0 0 320 165" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="165" fill="#fffdf8"/>
        <text x="160" y="14" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#1e3a8a">B-H Curve Circuit &amp; 12-Terminal Panel</text>
        <!-- AC 50Hz + R1 + Primary P + Secondary S + R2 C Integrator + CRO -->
        <circle cx="28" cy="48" r="11" fill="#fff" stroke="#1d4ed8" stroke-width="1.5"/>
        <text x="28" y="51" font-size="8.5" text-anchor="middle" fill="#1d4ed8">50Hz</text>
        <path d="M46,36 l4,-6 l5,12 l5,-12 l5,12 l4,-6" fill="none" stroke="#dc2626" stroke-width="1.5"/>
        <text x="58" y="25" font-size="8" text-anchor="middle" fill="#dc2626">R₁=${d.R1 || 50}Ω</text>
        <rect x="86" y="34" width="38" height="38" fill="#e2e8f0" stroke="#334155" stroke-width="1.5"/>
        <text x="105" y="56" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#0f172a">CORE</text>
        <rect x="148" y="34" width="60" height="34" rx="3" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
        <text x="178" y="49" font-size="8" font-weight="bold" text-anchor="middle" fill="#1e3a8a">Integrator</text>
        <text x="178" y="61" font-size="8" text-anchor="middle" fill="#334155">R₂, C</text>
        <rect x="234" y="28" width="70" height="46" rx="4" fill="#052e16" stroke="#16a34a" stroke-width="1.5"/>
        <text x="269" y="48" font-size="9" font-weight="bold" text-anchor="middle" fill="#4ade80">CRO (X-Y)</text>
        <text x="269" y="62" font-size="8" text-anchor="middle" fill="#bbf7d0">H → X, V → Y</text>
        <line x1="39" y1="42" x2="46" y2="36" stroke="#0f172a" stroke-width="1.3"/>
        <line x1="70" y1="36" x2="86" y2="36" stroke="#0f172a" stroke-width="1.3"/>
        <line x1="124" y1="46" x2="148" y2="46" stroke="#0f172a" stroke-width="1.3"/>
        <line x1="208" y1="46" x2="234" y2="46" stroke="#16a34a" stroke-width="1.4"/>
        <polyline points="72,36 72,82 250,82 250,74" fill="none" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="3 2"/>
        <!-- 12 Terminal top view box -->
        <rect x="22" y="96" width="276" height="58" rx="4" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>
        <text x="34" y="112" font-size="8" fill="#0f172a">A ○  D ○  P ○</text>
        <text x="34" y="128" font-size="8" fill="#0f172a">B ○  (R₁)  p,p ○</text>
        <text x="34" y="144" font-size="8" fill="#0f172a">C ○</text>
        <text x="155" y="115" font-size="8.5" font-weight="bold" fill="#1e3a8a">s,s ○ ○   V ○ (Vert)</text>
        <text x="155" y="138" font-size="8.5" font-weight="bold" fill="#0f766e">H ○ (Hor)  GND ○</text>
      </svg>`;
      break;

    case 5:
      container.innerHTML = `
      <svg viewBox="0 0 320 165" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="165" fill="#fffdf8"/>
        <!-- Microammeter -->
        <circle cx="110" cy="28" r="14" fill="#fff" stroke="#1e3a8a" stroke-width="1.6"/>
        <text x="110" y="32" font-size="10" font-weight="bold" text-anchor="middle" fill="#1e3a8a">μA</text>
        <!-- Voltmeter -->
        <circle cx="110" cy="84" r="14" fill="#fff" stroke="#0f766e" stroke-width="1.6"/>
        <text x="110" y="88" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f766e">V</text>
        <!-- Power supply -->
        <rect x="74" y="124" width="72" height="24" rx="3" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.4"/>
        <text x="110" y="140" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#1e3a8a">RPS (0.5V)</text>
        <!-- Beaker + Oil + Diode + Thermometer -->
        <rect x="206" y="42" width="76" height="92" rx="4" fill="#fef9c3" stroke="#334155" stroke-width="1.6"/>
        <line x1="206" y1="68" x2="282" y2="68" stroke="#ca8a04" stroke-width="1.2"/>
        <text x="244" y="60" font-size="8" text-anchor="middle" fill="#854d0e">Oil (${state.tempC}°C)</text>
        <!-- Reverse biased diode symbol -->
        <polygon points="236,102 236,120 220,111" fill="#0f172a"/>
        <line x1="220" y1="102" x2="220" y2="120" stroke="#0f172a" stroke-width="2"/>
        <text x="228" y="131" font-size="8" text-anchor="middle" fill="#0f172a">Diode (RB)</text>
        <!-- Thermometer -->
        <rect x="262" y="24" width="6" height="92" rx="3" fill="#fff" stroke="#dc2626" stroke-width="1.2"/>
        <circle cx="265" cy="116" r="5" fill="#dc2626"/>
        <text x="294" y="48" font-size="8" fill="#dc2626">Therm.</text>
        <!-- Circuit wires -->
        <polyline points="74,136 48,136 48,28 96,28" fill="none" stroke="#dc2626" stroke-width="1.5"/>
        <polyline points="124,28 182,28 182,111 220,111" fill="none" stroke="#dc2626" stroke-width="1.5"/>
        <polyline points="236,111 250,111 250,148 146,148 146,136" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="48" y1="84" x2="96" y2="84" stroke="#0f766e" stroke-width="1.4"/>
        <line x1="124" y1="84" x2="182" y2="84" stroke="#0f766e" stroke-width="1.4"/>
      </svg>`;
      break;

    case 6:
      container.innerHTML = `
      <svg viewBox="0 0 320 165" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="165" fill="#fffdf8"/>
        <!-- Semiconductor Slab (Manual p.30 & Record 22.58.04.jpeg) -->
        <polygon points="85,112 165,52 225,52 145,112" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.8"/>
        <polygon points="85,112 145,112 145,122 85,122" fill="#94a3b8" stroke="#0f172a" stroke-width="1.3"/>
        <text x="115" y="136" font-size="9" text-anchor="middle" fill="#334155">Width W, Thickness t</text>
        <!-- Magnetic field B arrow -->
        <line x1="50" y1="90" x2="50" y2="42" stroke="#1d4ed8" stroke-width="2.2"/>
        <polygon points="50,36 45,46 55,46" fill="#1d4ed8"/>
        <text x="36" y="66" font-size="11" font-weight="bold" fill="#1d4ed8">B</text>
        <!-- Hall Voltage V_H across transverse faces -->
        <circle cx="132" cy="28" r="14" fill="#fff" stroke="#7c3aed" stroke-width="1.6"/>
        <text x="132" y="32" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#6d28d9">V_H</text>
        <polyline points="115,92 80,92 80,28 118,28" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
        <polyline points="195,72 204,72 204,28 146,28" fill="none" stroke="#7c3aed" stroke-width="1.5"/>
        <!-- Longitudinal current I & Vx -->
        <circle cx="242" cy="96" r="14" fill="#fff" stroke="#0f766e" stroke-width="1.6"/>
        <text x="242" y="100" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f766e">Vₓ</text>
        <polyline points="195,52 242,52 242,82" fill="none" stroke="#dc2626" stroke-width="1.5"/>
        <polyline points="242,110 242,142 115,142 115,122" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <text x="266" y="48" font-size="9" font-weight="bold" fill="#dc2626">I=${Number(state.sampleI).toFixed(1)}mA</text>
      </svg>`;
      break;

    case 7:
      // Metre Bridge Circuit Diagram (Manual p.33 & Record 22.57.21.jpeg)
      container.innerHTML = `
      <svg viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="170" fill="#fffdf8"/>
        <!-- L-shaped brass strips & middle strip D -->
        <polyline points="28,108 28,36 74,36" fill="none" stroke="#b45309" stroke-width="4.5"/>
        <line x1="126" y1="36" x2="194" y2="36" stroke="#b45309" stroke-width="4.5"/>
        <polyline points="246,36 292,36 292,108" fill="none" stroke="#b45309" stroke-width="4.5"/>
        <!-- Known R Box & Unknown Coil S -->
        <rect x="78" y="24" width="44" height="22" rx="2" fill="#fef3c7" stroke="#0f172a" stroke-width="1.4"/>
        <text x="100" y="38" font-size="9" font-weight="bold" text-anchor="middle" fill="#92400e">R (${state.R}Ω)</text>
        <path d="M196,36 l5,-7 l6,14 l6,-14 l6,14 l6,-14 l5,7" fill="none" stroke="#0f172a" stroke-width="1.6"/>
        <text x="220" y="22" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f766e">S (Unknown)</text>
        <!-- 1m bridge wire A to C -->
        <line x1="28" y1="108" x2="292" y2="108" stroke="#1e293b" stroke-width="2.5"/>
        <text x="18" y="112" font-size="10" font-weight="bold" fill="#0f172a">A</text>
        <text x="299" y="112" font-size="10" font-weight="bold" fill="#0f172a">C</text>
        <text x="160" y="27" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">D</text>
        <!-- Galvanometer & Jockey J at position l -->
        <circle cx="160" cy="68" r="12" fill="#fff" stroke="#0f766e" stroke-width="1.6"/>
        <text x="160" y="72" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f766e">G</text>
        <line x1="160" y1="36" x2="160" y2="56" stroke="#0f766e" stroke-width="1.5"/>
        ${(() => {
          const jx = 28 + (Number(state.jockeyPos) / 100) * 264;
          return `<polyline points="160,80 160,90 ${jx.toFixed(1)},106" fill="none" stroke="#1d4ed8" stroke-width="1.5"/>
                  <circle cx="${jx.toFixed(1)}" cy="108" r="3.5" fill="#dc2626"/>
                  <text x="${jx.toFixed(1)}" y="121" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#dc2626">B (${Number(state.jockeyPos).toFixed(1)}cm)</text>`;
        })()}
        <!-- Leclanche Cell Bt & Key K -->
        <polyline points="28,108 28,146 135,146" fill="none" stroke="#dc2626" stroke-width="1.5"/>
        <polyline points="292,108 292,146 196,146" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="135" y1="136" x2="135" y2="156" stroke="#dc2626" stroke-width="2.2"/>
        <line x1="143" y1="141" x2="143" y2="151" stroke="#0f172a" stroke-width="2.2"/>
        <text x="139" y="166" font-size="8.5" text-anchor="middle" fill="#0f172a">Bt</text>
        <text x="176" y="150" font-size="9" font-weight="bold" fill="${state.keyClosed ? '#16a34a' : '#dc2626'}">${state.keyClosed ? '(•) K' : '( ) K'}</text>
      </svg>`;
      break;

    case 8:
      // Series LCR Circuit Diagram (Manual p.36)
      container.innerHTML = `
      <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#fffdf8"/>
        <rect x="14" y="34" width="54" height="86" rx="4" fill="#eff6ff" stroke="#1d4ed8" stroke-width="1.5"/>
        <text x="41" y="64" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#1e3a8a">Audio</text>
        <text x="41" y="76" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#1e3a8a">FG</text>
        <text x="41" y="94" font-size="8" text-anchor="middle" fill="#0f766e">${state.freq}Hz</text>
        <!-- Voltmeter in parallel -->
        <circle cx="96" cy="77" r="13" fill="#fff" stroke="#334155" stroke-width="1.5"/>
        <text x="96" y="81" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f172a">V</text>
        <line x1="96" y1="34" x2="96" y2="64" stroke="#0f172a" stroke-width="1.4"/>
        <line x1="96" y1="90" x2="96" y2="126" stroke="#0f172a" stroke-width="1.4"/>
        <!-- R, L, C in series on top branch -->
        <line x1="68" y1="34" x2="120" y2="34" stroke="#dc2626" stroke-width="1.6"/>
        <path d="M120,34 l4,-6 l5,12 l5,-12 l5,12 l5,-12 l4,6" fill="none" stroke="#dc2626" stroke-width="1.6"/>
        <text x="134" y="21" font-size="9" font-weight="bold" text-anchor="middle" fill="#dc2626">R</text>
        <line x1="148" y1="34" x2="174" y2="34" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M174,34 q5,-12 10,0 q5,-12 10,0 q5,-12 10,0 q5,-12 10,0" fill="none" stroke="#b45309" stroke-width="1.7"/>
        <text x="194" y="21" font-size="9" font-weight="bold" text-anchor="middle" fill="#b45309">L=10mH</text>
        <line x1="214" y1="34" x2="246" y2="34" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="246" y1="22" x2="246" y2="46" stroke="#1d4ed8" stroke-width="2.2"/>
        <line x1="254" y1="22" x2="254" y2="46" stroke="#1d4ed8" stroke-width="2.2"/>
        <text x="250" y="16" font-size="9" font-weight="bold" text-anchor="middle" fill="#1d4ed8">${state.capSelect}</text>
        <!-- Return via mA Ammeter -->
        <polyline points="254,34 290,34 290,126 208,126" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <circle cx="194" cy="126" r="14" fill="#fff" stroke="#0f766e" stroke-width="1.6"/>
        <text x="194" y="130" font-size="9.5" font-weight="bold" text-anchor="middle" fill="#0f766e">mA</text>
        <line x1="180" y1="126" x2="68" y2="126" stroke="#0f172a" stroke-width="1.5"/>
      </svg>`;
      break;

    case 9:
      // Solar Cell Circuit Diagram (Manual p.40)
      container.innerHTML = `
      <svg viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" fill="#fffdf8"/>
        <rect x="16" y="70" width="58" height="44" rx="4" fill="#1e3a8a" stroke="#0f172a" stroke-width="1.5"/>
        <text x="45" y="90" font-size="9" font-weight="bold" text-anchor="middle" fill="#ffffff">SOLAR</text>
        <text x="45" y="102" font-size="9" font-weight="bold" text-anchor="middle" fill="#93c5fd">CELL</text>
        <!-- Voltmeter (0-2V/4V) in parallel -->
        <circle cx="122" cy="40" r="16" fill="#fff" stroke="#1d4ed8" stroke-width="1.6"/>
        <text x="122" y="44" font-size="11" font-weight="bold" text-anchor="middle" fill="#1d4ed8">V</text>
        <text x="122" y="16" font-size="8" text-anchor="middle" fill="#334155">0–2V / 4V DC</text>
        <!-- Ammeter (250uA / 2.5mA) in series -->
        <circle cx="232" cy="40" r="16" fill="#fff" stroke="#0f766e" stroke-width="1.6"/>
        <text x="232" y="44" font-size="10" font-weight="bold" text-anchor="middle" fill="#0f766e">mA</text>
        <text x="232" y="16" font-size="8" text-anchor="middle" fill="#334155">250μA / 2.5mA</text>
        <!-- Load RL -->
        <path d="M158,124 l5,-7 l6,14 l6,-14 l6,14 l6,-14 l5,7" fill="none" stroke="#b45309" stroke-width="1.7"/>
        <text x="177" y="146" font-size="9" font-weight="bold" text-anchor="middle" fill="#b45309">R_L = ${state.rlIndex === 'inf' ? '∞' : state.rlIndex + 'Ω'}</text>
        <polyline points="45,70 45,40 106,40" fill="none" stroke="#dc2626" stroke-width="1.5"/>
        <line x1="138" y1="40" x2="216" y2="40" stroke="#dc2626" stroke-width="1.5"/>
        <polyline points="248,40 282,40 282,124 194,124" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <polyline points="158,124 45,124 45,114" fill="none" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="122" y1="56" x2="122" y2="124" stroke="#1d4ed8" stroke-width="1.3" stroke-dasharray="3 2"/>
      </svg>`;
      break;

    case 10:
      // Air Wedge Arrangement Diagram (Manual p.43)
      container.innerHTML = `
      <svg viewBox="0 0 320 165" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="165" fill="#fffdf8"/>
        <!-- Microscope M above -->
        <rect x="116" y="12" width="22" height="38" rx="2" fill="#d97706" stroke="#0f172a" stroke-width="1.4"/>
        <text x="150" y="34" font-size="9.5" font-weight="bold" fill="#0f172a">M (Microscope)</text>
        <!-- 45 deg glass plate G -->
        <line x1="112" y1="96" x2="142" y2="66" stroke="#2563eb" stroke-width="2.5"/>
        <text x="152" y="74" font-size="9" font-weight="bold" fill="#1d4ed8">45° Plate G</text>
        <!-- Condensing Lens C & Sodium Source S -->
        <ellipse cx="212" cy="81" rx="6" ry="20" fill="#dbeafe" stroke="#1e3a8a" stroke-width="1.4"/>
        <text x="212" y="54" font-size="8.5" text-anchor="middle" fill="#1e3a8a">Lens C</text>
        <circle cx="278" cy="81" r="14" fill="#fef08a" stroke="#d97706" stroke-width="1.8"/>
        <text x="278" y="84" font-size="8.5" font-weight="bold" text-anchor="middle" fill="#92400e">Na (S)</text>
        <!-- Light rays -->
        <line x1="264" y1="81" x2="127" y2="81" stroke="${state.lampOn ? '#f59e0b' : '#cbd5e1'}" stroke-width="1.8"/>
        <line x1="127" y1="81" x2="127" y2="126" stroke="${state.lampOn ? '#f59e0b' : '#cbd5e1'}" stroke-width="1.8"/>
        <line x1="127" y1="50" x2="127" y2="126" stroke="${state.lampOn ? '#d97706' : '#cbd5e1'}" stroke-width="1.2" stroke-dasharray="3 2"/>
        <!-- Air Wedge Glass Plates L1, L2, Rubber band & Wire W -->
        <line x1="56" y1="138" x2="198" y2="138" stroke="#0f172a" stroke-width="2.2"/>
        <line x1="56" y1="136" x2="198" y2="124" stroke="#0f172a" stroke-width="2.2"/>
        <rect x="52" y="132" width="8" height="10" fill="#dc2626"/>
        <circle cx="192" cy="131" r="3.5" fill="#d97706"/>
        <text x="58" y="154" font-size="8.5" fill="#dc2626">Rubber (R₁)</text>
        <text x="190" y="154" font-size="8.5" text-anchor="middle" fill="#b45309">Wire W (R₂)</text>
      </svg>`;
      break;
  }
}

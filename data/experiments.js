// PH23132 - Physics for Information Science (R-2023)
// Complete Experiment Specifications, Apparatus, Formulas, Procedures & Table Schemas
// Aligned with REC PH23132 Manual and Real Practical Record Observations.

export const EXPERIMENTS = [
  {
    id: 1,
    shortTitle: "Laser Grating & Particle Size",
    title: "1. Determination of the wavelength of the laser beam using grating and size of the particle using diode laser",
    unit: "Unit I – Lasers & Fiber Optics",
    aim: "To determine the wavelength of the laser beam using grating and size of the particle using diode laser.",
    apparatus: [
      "Laser source (Diode laser)",
      "Laser grating (2500 lines per inch, N = 10⁵ lines/m) with stand",
      "Screen and Scale",
      "Fine micro particles of nearly uniform size (Lycopodium powder)",
      "Glass plate"
    ],
    formulas: [
      { label: "Wavelength of laser", tex: "λ = sin(θₘ) / (N · m)  [m]" },
      { label: "Angle of diffraction", tex: "θ = tan⁻¹(x / D),  x = (x₁ + x₂) / 2" },
      { label: "Size of micro particle (diameter)", tex: "2d = (n · λ · D) / Xₙ  [m]" }
    ],
    procedure: [
      { part: "Part (i): Wavelength of Laser", text: "Focus the diode laser source horizontally onto the vertical screen placed at distance D (e.g., 76 × 10⁻² m)." },
      { part: "Part (i): Wavelength of Laser", text: "Mount the laser grating (2500 LPI, N = 10⁵ lines/m) on its stand perpendicular to the laser beam." },
      { part: "Part (i): Wavelength of Laser", text: "Observe the central maxima and diffracted spots on both Left (x₁) and Right (x₂) sides for orders m = 1 to 5." },
      { part: "Part (i): Wavelength of Laser", text: "Measure x₁ and x₂ using the scale on the screen, compute mean x, θ = tan⁻¹(x/D), and λ = sin θ / (Nm)." },
      { part: "Part (ii): Size of Micro Particle", text: "Switch to the glass plate sprinkled with a thin uniform layer of Lycopodium powder, mounted upright in the beam." },
      { part: "Part (ii): Size of Micro Particle", text: "Adjust distance D (e.g., 14–19 cm or 60–80 cm) between the glass plate and screen until clear concentric circular diffraction rings appear." },
      { part: "Part (ii): Size of Micro Particle", text: "Measure the radii Xₙ (n = 1, 2, 3) of the circular fringes from the central spot for two different distances D, and calculate 2d = nλD / Xₙ." }
    ],
    precautions: [
      "The experiment should be done in a dark room.",
      "The grating should have a smaller number of lines (2500 LPI).",
      "Direct view of the laser should be avoided.",
      "Avoid direct viewing of laser light."
    ],
    hasGraph: false,
    diagramType: "optics",
    diagramTitle: "Optical Setup Diagram",
    graphTitle: "No Graph Required in Manual (Calculated from Tabular Column)",
    controlsSchema: [
      { key: "mode", label: "Experiment Part", type: "select", options: [
        { value: "grating", label: "(i) Laser Grating (Wavelength λ)" },
        { value: "particle", label: "(ii) Lycopodium Glass Plate (Particle Size 2d)" }
      ], default: "grating" },
      { key: "laserOn", label: "Laser Source", type: "toggle", default: true },
      { key: "D", label: "Screen Distance D (cm)", type: "range", min: 14, max: 110, step: 2, default: 76 },
      { key: "order", label: "Measured Order (m / n)", type: "range", min: 1, max: 5, step: 1, default: 1 }
    ],
    constants: {
      lambdaNm: 650,
      N: 1e5,
      particleDiameterUm: 8.5 // ~8.1 - 8.5 µm matching actual Lycopodium practical record
    },
    tables: [
      {
        id: "t1",
        title: "Table 1: Determination of wavelength of laser (N = 10⁵ lines/m)",
        columns: [
          { key: "m", label: "Order (m)", unit: "-" },
          { key: "D", label: "D", unit: "×10⁻² m" },
          { key: "x1", label: "Left (x₁)", unit: "×10⁻² m" },
          { key: "x2", label: "Right (x₂)", unit: "×10⁻² m" },
          { key: "x", label: "x=(x₁+x₂)/2", unit: "×10⁻² m" },
          { key: "tanTheta", label: "tan θ = x/D", unit: "-" },
          { key: "theta", label: "θ", unit: "deg" },
          { key: "lambdaA", label: "λ = sinθ/(Nm)", unit: "Å" }
        ]
      },
      {
        id: "t2",
        title: "Table 2: Determination of size of the micro particle",
        columns: [
          { key: "sno", label: "S.No.", unit: "-" },
          { key: "D", label: "Distance (D)", unit: "×10⁻² m" },
          { key: "n", label: "Order (n)", unit: "-" },
          { key: "Xn", label: "Radius (Xₙ)", unit: "×10⁻² m" },
          { key: "dUm", label: "Particle size 2d", unit: "×10⁻⁶ m (µm)" }
        ]
      }
    ]
  },
  {
    id: 2,
    shortTitle: "Optical Fiber NA & Angle",
    title: "2. Determination of the numerical aperture and acceptance angle of the optical fibre",
    unit: "Unit I – Lasers & Fiber Optics",
    aim: "To determine the numerical aperture and acceptance angle of the optical fibre.",
    apparatus: [
      "Laser source",
      "Screen and Scale",
      "Optical fiber cable",
      "Numerical aperture jig (stand with circular slit & moving scale)",
      "White screen with concentric circles"
    ],
    formulas: [
      { label: "Acceptance angle", tex: "θₐ = tan⁻¹(r / d)  [degrees]" },
      { label: "Numerical aperture", tex: "NA = sin(θₐ)  [No unit]" }
    ],
    procedure: [
      { part: "Setup", text: "Connect the laser light source to the circular slit stand of the numerical aperture jig using the optical fiber cable (avoid sharp bends)." },
      { part: "Alignment", text: "Switch on the laser source so light emerges from the circular slit onto the white screen with concentric circles." },
      { part: "Measurement", text: "Move the white screen back and forth along the bottom moving scale until the diverging laser spot exactly fills a concentric circle of radius r (e.g., 2.5, 5.0, 7.5, 10.0 mm)." },
      { part: "Calculation", text: "Note the distance d between the fiber end and screen on the moving scale. Compute θₐ = tan⁻¹(r/d) and NA = sin(θₐ)." }
    ],
    precautions: [
      "The experiment should be done in a dark room.",
      "Direct view of the laser should be avoided.",
      "The optical fiber cables should not be bent and twisted to a higher extent.",
      "Avoid direct viewing of laser light."
    ],
    hasGraph: false,
    diagramType: "optics",
    diagramTitle: "Optical Fiber Setup Diagram",
    graphTitle: "No Graph Required in Manual (Calculated from Tabular Column)",
    controlsSchema: [
      { key: "laserOn", label: "Laser Source", type: "toggle", default: true },
      { key: "d", label: "Distance Screen–Fiber d (cm)", type: "range", min: 0.5, max: 3.0, step: 0.05, default: 1.0 }
    ],
    constants: {
      trueNA: 0.40 // ~0.40 matching actual record NA = 0.4035, theta_a = 23°51'
    },
    tables: [
      {
        id: "t1",
        title: "Table: Determination of numerical aperture and acceptance angle",
        columns: [
          { key: "sno", label: "S.No", unit: "-" },
          { key: "r", label: "Radius of spot (r)", unit: "×10⁻³ m" },
          { key: "d", label: "Distance (d)", unit: "×10⁻² m" },
          { key: "theta", label: "θₐ = tan⁻¹(r/d)", unit: "deg" },
          { key: "na", label: "NA = sin(θₐ)", unit: "No Unit" }
        ]
      }
    ]
  },
  {
    id: 3,
    shortTitle: "Helmholtz Coil Permeability",
    title: "3. To study the permeability of the free space using Helmholtz coil",
    unit: "Unit II – Magnetic & Superconducting Materials",
    aim: "To determine the free space permeability (μ₀) using Helmholtz coil.",
    apparatus: [
      "DC Power supply",
      "Digital Gauss meter (with Hall probe)",
      "Helmholtz current carrying coil with n turns",
      "Support base and stand",
      "Deflection compass",
      "Multimeter (and Rheostat)",
      "Connecting leads"
    ],
    formulas: [
      { label: "Magnetic field at center", tex: "B = (4/5)^(3/2) · (μ₀ · n · I) / a  [Tesla]" },
      { label: "Permeability of free space", tex: "μ₀ = (slope × a / n) × (5/4)^(3/2)  [H/m]" },
      { label: "Gauss to A/m conversion", tex: "H (A/m) = B (Gauss) × 79.77" }
    ],
    procedure: [
      { part: "Zeroing", text: "Ensure no ferromagnetic materials (keys, screwdrivers) are nearby. Adjust zero of the Digital Gauss meter with current set to 0." },
      { part: "Circuit", text: "Connect the DC Power supply, Rheostat, Multimeter (ammeter), and both Helmholtz coils in series so current flows in the same direction." },
      { part: "Probe Placement", text: "Place the Hall probe of the Gauss meter (and deflection compass check) exactly at the midpoint 'O' between the coaxial coils." },
      { part: "Observation", text: "Adjust current I from 0.1 A to 1.2 A in 0.1 A steps using the rheostat. Record B in Gauss (G) and convert to ×10⁻⁴ Tesla." },
      { part: "Graph & Result", text: "Plot Current I (A) on X-axis vs Magnetic flux B (×10⁻⁴ T) on Y-axis. Find slope ΔB/ΔI and compute μ₀ = (slope × a / n) × (5/4)^(3/2) H/m." }
    ],
    precautions: [
      "Care should be taken that there is no stray magnetic field or ferromagnetic material (keys, screwdriver) near the setup.",
      "The radius of the coil is calculated from the centre of winding and not from the inside edge of the coil bobbin.",
      "The Zero of the Gauss meter should be adjusted before beginning and verified after completion by reducing current to zero."
    ],
    hasGraph: true,
    diagramType: "circuit",
    diagramTitle: "Circuit Diagram — Helmholtz Coil",
    graphTitle: "Magnetic Flux B (×10⁻⁴ T) vs Current I (A)",
    controlsSchema: [
      { key: "powerOn", label: "DC Supply & Gauss Meter", type: "toggle", default: true },
      { key: "current", label: "Coil Current I (A)", type: "range", min: 0.0, max: 1.2, step: 0.1, default: 0.5 },
      { key: "zeroed", label: "Gauss Meter Zeroed", type: "toggle", default: true }
    ],
    constants: {
      a: 0.075,
      n: 150,
      mu0: 4 * Math.PI * 1e-7
    },
    tables: [
      {
        id: "t1",
        title: "Tabular Column: Magnetic flux vs Current in Helmholtz coil",
        columns: [
          { key: "sno", label: "S.No", unit: "-" },
          { key: "I", label: "Current I", unit: "A" },
          { key: "BG", label: "Magnetic flux B", unit: "Gauss (G)" },
          { key: "BT", label: "Magnetic flux B", unit: "×10⁻⁴ Tesla" },
          { key: "BAm", label: "H = B(G)×79.77", unit: "A/m" }
        ]
      }
    ]
  },
  {
    id: 4,
    shortTitle: "B-H Curve Hysteresis Loss",
    title: "4. Determination of the hysteresis loss in the transformer core using B-H curve unit",
    unit: "Unit II – Magnetic & Superconducting Materials",
    aim: "To determine the hysteresis loss in the transformer core using B-H curve unit.",
    apparatus: [
      "B-H curve unit (12-terminal panel, transformer core specimen, passive RC integrator)",
      "Cathode Ray Oscilloscope (CRO)",
      "Patch cords (6 patch cords)"
    ],
    formulas: [
      { label: "Hysteresis loss", tex: "Loss = (N₁/N₂) × (R₂/R₁) × (C/V) × Sᵥ × Sₕ × Area  [J cycle⁻¹ m⁻³]" },
      { label: "Volume of core", tex: "V = (lₒ·bₒ − lᵢ·bᵢ) × t  (or π(rₒ²−rᵢ²)·h)  [m³]" },
      { label: "Sensitivity (for 1 Vpp deflection x cm)", tex: "S = 1 / (x × 10⁻²)  [V/m]" }
    ],
    procedure: [
      { part: "Patch Cord Wiring", text: "Select R₁ by connecting D to A (50 Ω), B (150 Ω), or C (50 Ω). Connect specimen primary to p,p and secondary to s,s terminals." },
      { part: "CRO Calibration", text: "Set CRO to External X-Y mode (time base OFF) and center the spot on the screen." },
      { part: "CRO Connections", text: "Connect GND to CRO ground, H to Horizontal (X) input, and V to Vertical (Y) input of the CRO." },
      { part: "Trace Loop", text: "Switch ON the unit power supply. Adjust Horizontal and Vertical gains so the hysteresis loop occupies maximum area on the CRO screen." },
      { part: "Area & Sensitivities", text: "Trace loop on translucent graph sheet (1 small square = 0.01 cm²) to find Area. Without disturbing gains, apply 1 Vpp AC to find Sᵥ and Sₕ, then compute hysteresis loss." }
    ],
    precautions: [
      "Do not disturb the horizontal and vertical gain controls once the loop is traced before measuring Sᵥ and Sₕ.",
      "Ensure CRO time base is switched OFF (External X-Y mode).",
      "Check all 6 patch cords are firmly connected before powering on."
    ],
    hasGraph: true,
    diagramType: "circuit",
    diagramTitle: "Circuit & 12-Terminal B-H Panel Diagram",
    graphTitle: "CRO X-Y Hysteresis Loop (Translucent 1mm² Graph Sheet)",
    controlsSchema: [
      { key: "powerOn", label: "B-H Unit & CRO Power", type: "toggle", default: true },
      { key: "r1Select", label: "R₁ Terminal (D→A/B/C)", type: "select", options: [
        { value: "50", label: "A–D (50 Ω)" },
        { value: "150", label: "B–D (150 Ω)" },
        { value: "50c", label: "C–D (50 Ω)" }
      ], default: "50" },
      { key: "hGain", label: "CRO Horizontal Gain (Sₕ)", type: "range", min: 0.6, max: 1.8, step: 0.1, default: 1.2 },
      { key: "vGain", label: "CRO Vertical Gain (Sᵥ)", type: "range", min: 0.6, max: 1.8, step: 0.1, default: 1.2 },
      { key: "showGrid", label: "Translucent Graph Overlay", type: "toggle", default: true }
    ],
    constants: {
      N1: 200,
      N2: 400,
      R2: 10000,
      C_uF: 2.2,
      lo: 0.06, bo: 0.05, li: 0.03, bi: 0.02, t: 0.015
    },
    tables: [
      {
        id: "t1",
        title: "Observations: Transformer Core & CRO B-H Loop Parameters",
        columns: [
          { key: "sno", label: "Trial", unit: "-" },
          { key: "R1", label: "R₁", unit: "Ω" },
          { key: "Sv", label: "Sᵥ", unit: "V/m" },
          { key: "Sh", label: "Sₕ", unit: "V/m" },
          { key: "squares", label: "Small Squares", unit: "1 mm²" },
          { key: "areaCm2", label: "Loop Area", unit: "cm²" },
          { key: "loss", label: "Hysteresis Loss", unit: "J·cycle⁻¹·m⁻³" }
        ]
      }
    ]
  },
  {
    id: 5,
    shortTitle: "Semiconductor Band Gap",
    title: "5. Determination of band gap of a semiconductor",
    unit: "Unit IV – Semiconductor Physics",
    aim: "To determine the band gap (E_g) of a semiconductor.",
    apparatus: [
      "Regulated Power supply",
      "Voltmeter",
      "Micro ammeter (μA)",
      "P-N Diode (reverse biased with long leads)",
      "Thermometer",
      "Oil (liquid)",
      "Beaker (with heating system)"
    ],
    formulas: [
      { label: "Band gap (Joules)", tex: "E_g = 2k · [ ln(I) / (1/T) ]  [J]" },
      { label: "Band gap (eV) from log₁₀ I vs 10³/T", tex: "E_g = 0.397 × |slope|  [eV]" },
      { label: "Boltzmann constant", tex: "k = 1.38 × 10⁻²³ J/K,  0°C = 273 K" }
    ],
    procedure: [
      { part: "Circuit & Immersion", text: "Connect the P-N diode in reverse bias with regulated power supply, voltmeter, and microammeter. Immerse diode and thermometer bulb (at equal depth) in oil inside the beaker." },
      { part: "Heating", text: "Heat the oil up to 70°C using the heating system, then switch OFF the heater and let the oil cool naturally." },
      { part: "Set Bias Voltage", text: "Switch ON the regulated power supply and adjust knob to set reverse bias voltage to 0.5 V." },
      { part: "Cooling Readings", text: "Record the reverse saturation current I (×10⁻⁶ A) as temperature cools from 70°C down to 40°C (or 60°C down to 50°C in 1°C/2°C steps)." },
      { part: "Graph & Result", text: "Plot 10³/T (K⁻¹) on X-axis vs log₁₀ I (I in Amperes, e.g. −3.82 to −3.94) on Y-axis. Find slope and compute E_g = 0.397 × |slope| (eV)." }
    ],
    precautions: [
      "The mercury bulb of the thermometer should be just at the height of the diode.",
      "The diode must be connected in reverse bias.",
      "Record readings carefully during natural cooling."
    ],
    hasGraph: true,
    diagramType: "circuit",
    diagramTitle: "Circuit Diagram — Band Gap Setup",
    graphTitle: "log₁₀(I) vs 10³/T (K⁻¹) Cooling Curve",
    controlsSchema: [
      { key: "powerOn", label: "Regulated Power Supply (0.5V)", type: "toggle", default: true },
      { key: "heaterOn", label: "Heating System", type: "toggle", default: false },
      { key: "tempC", label: "Oil Temperature (°C)", type: "range", min: 40, max: 70, step: 1, default: 70 },
      { key: "diodeType", label: "P-N Diode Specimen", type: "select", options: [
        { value: "Ge", label: "Germanium (Ge) Diode (~0.7 eV)" },
        { value: "Si", label: "Silicon (Si) Diode (~1.1 eV)" }
      ], default: "Ge" }
    ],
    constants: {
      Ge: { Eg: 0.72, Iref: 150.3, Tref: 343 }, // matches 70°C (343 K) -> 150.3 µA -> log10(I) = -3.8230
      Si: { Eg: 1.12, Iref: 32.0, Tref: 343 }
    },
    tables: [
      {
        id: "t1",
        title: "Tabular Column: Determination of band gap (0°C = 273 K)",
        columns: [
          { key: "tempC", label: "Temp", unit: "°C" },
          { key: "tempK", label: "Temp (T)", unit: "K" },
          { key: "I", label: "Current I", unit: "×10⁻⁶ A (μA)" },
          { key: "logI", label: "log₁₀ I (A)", unit: "-" },
          { key: "invT", label: "10³ / T", unit: "K⁻¹" }
        ]
      }
    ]
  },
  {
    id: 6,
    shortTitle: "Hall Effect Coefficient",
    title: "6. Determination of Hall coefficient of Semiconducting Materials",
    unit: "Unit IV – Semiconductor Physics",
    aim: "To determine the Hall coefficient of a given semiconductor by measuring its Hall voltage.",
    apparatus: [
      "Two solenoids",
      "Constant current supply",
      "Four probe",
      "Digital gauss meter",
      "Hall effect apparatus (Constant Current Generator (CCG), digital milli voltmeter, Hall probe on wooden stand)",
      "Screw gauge (for sample thickness t)"
    ],
    formulas: [
      { label: "Hall coefficient", tex: "R_H = (V_H · t) / (I · B)  [m³ C⁻¹]" },
      { label: "Net Hall voltage", tex: "V_H = |V₁ − V₂|  [V]" }
    ],
    procedure: [
      { part: "Part 1: Solenoid B Calibration", text: "Connect Constant current supply to the two solenoids. Place Four probe connected to Digital Gauss meter at the center between solenoids." },
      { part: "Part 1: Solenoid B Calibration", text: "Vary solenoid current from 1 A to 5 A and note magnetic field B (T). Switch off and turn knob to minimum." },
      { part: "Part 2: Hall Voltage Setup", text: "Fix Hall probe on wooden stand, connect green wires to CCG and red wires to millivoltmeter. Replace Four probe with Hall probe between the solenoids." },
      { part: "Part 2: Measurement", text: "Measure specimen thickness t (e.g., 0.5 × 10⁻³ m) with screw gauge. Record zero/reverse reading V₁ and forward reading V₂ for sample currents I (1–5 mA) to get V_H = V₁ ~ V₂." },
      { part: "Calculation", text: "Calculate Hall Coefficient R_H = (V_H · t) / (I · B) m³ C⁻¹ and find Mean R_H." }
    ],
    precautions: [
      "Switch off Gauss meter and constant current source and turn knob to minimum before swapping Four probe with Hall probe.",
      "Ensure the Hall probe crystal surface is perpendicular to the magnetic field.",
      "Handle the fragile semiconductor Hall probe carefully."
    ],
    hasGraph: false,
    diagramType: "circuit",
    diagramTitle: "Hall Effect Experimental Diagram",
    graphTitle: "No Graph Required in Manual (Calculated from Tabular Column)",
    controlsSchema: [
      { key: "stage", label: "Probe in Solenoid Gap", type: "select", options: [
        { value: "calibration", label: "Part 1: Four Probe + Gauss Meter" },
        { value: "hall", label: "Part 2: Hall Probe + CCG + mV Meter" }
      ], default: "calibration" },
      { key: "solenoidI", label: "Solenoid Current (A)", type: "range", min: 1.0, max: 5.0, step: 0.5, default: 1.0 },
      { key: "sampleI", label: "CCG Sample Current I (mA)", type: "range", min: 1.0, max: 5.0, step: 0.5, default: 1.0 }
    ],
    constants: {
      thicknessM: 0.0005, // t = 0.5 x 10^-3 m
      trueRH: 0.0185,     // 1.85 x 10^-2 m^3/C matching real practical record!
      kSolenoid: 0.1515   // 1515 x 10^-4 T at 1 A matching real practical record!
    },
    tables: [
      {
        id: "t1",
        title: "Table 1: Measurement of magnetic field generated for various currents",
        columns: [
          { key: "sno", label: "S.No.", unit: "-" },
          { key: "solI", label: "Solenoid Current", unit: "A" },
          { key: "B", label: "Magnetic Field (B)", unit: "T" }
        ]
      },
      {
        id: "t2",
        title: "Table 2: Determination of Hall Coefficient (t = 0.5×10⁻³ m)",
        columns: [
          { key: "sno", label: "S.No.", unit: "-" },
          { key: "I_mA", label: "Current I", unit: "×10⁻³ A" },
          { key: "V1", label: "V₁", unit: "V" },
          { key: "V2", label: "V₂", unit: "V" },
          { key: "VH", label: "V_H = V₁~V₂", unit: "V" },
          { key: "RH", label: "R_H", unit: "m³C⁻¹" }
        ]
      }
    ]
  },
  {
    id: 7,
    shortTitle: "Metre Bridge Resistivity",
    title: "7. Determination of specific resistance of the material of given wires using metre bridge",
    unit: "Unit III / IV – Electron Transport",
    aim: "To determine the specific resistance of the material of the given wire.",
    apparatus: [
      "Metre bridge (1m wire, wooden block, scale, thick metal strips)",
      "Coil of the given wire (S)",
      "Leclanché cell (Bt)",
      "Key (K)",
      "Two equal resistances P & Q (bridge wire segments)",
      "Galvanometer (G)",
      "High resistance (HR)",
      "Jockey (J)",
      "Known resistance box (R)",
      "Screw gauge (LC = 0.01 mm)"
    ],
    formulas: [
      { label: "Unknown resistance", tex: "S = ((100 − l) / l) · R  [Ω]" },
      { label: "Specific resistance (Resistivity)", tex: "ρ = (X · π · r²) / L  [Ω·m]" },
      { label: "Screw gauge Zero Correction", tex: "ZC = −(ZE × LC),  CR = OR + ZC" }
    ],
    procedure: [
      { part: "Circuit", text: "Connect Leclanché cell (Bt) and Key (K) across ends A and C. Connect Known resistance box (R) in left gap, unknown wire coil (S) in right gap, and Galvanometer + HR + Jockey at central terminal D." },
      { part: "Balancing (R Left)", text: "Close key K, introduce known R (1–6 Ω), and slide the Jockey gently along wire AC until Galvanometer shows zero deflection (null point). Note length l₁ (cm)." },
      { part: "Interchange (R Right)", text: "Interchange R and unknown wire coil (R in right gap), and find balancing length l₂ (cm) again." },
      { part: "Wire Dimensions", text: "Determine Zero Error (ZE) of Screw Gauge (LC = 0.01 mm), measure diameter at 5 points, apply Zero Correction ZC to find Corrected Reading (d), radius r = d/2, and length L." },
      { part: "Calculation", text: "Compute mean unknown resistance S and specific resistance ρ = Sπr² / L (Ω·m)." }
    ],
    precautions: [
      "Slide the jockey gently over the bridge wire; do not scrape it.",
      "Clean the ends of connecting wires and tighten all binding screws.",
      "Ensure null point lies near the middle (30 cm to 70 cm) for minimum percentage error."
    ],
    hasGraph: false,
    diagramType: "circuit",
    diagramTitle: "Circuit Diagram — Metre Bridge",
    graphTitle: "No Graph Required in Manual (Calculated from Tabular Column)",
    controlsSchema: [
      { key: "keyClosed", label: "Primary Key (K)", type: "toggle", default: true },
      { key: "gapMode", label: "Resistance Box Gap", type: "select", options: [
        { value: "left", label: "R in Left Gap (measure l₁)" },
        { value: "right", label: "R in Right Gap (measure l₂)" }
      ], default: "left" },
      { key: "R", label: "Known Resistance Box R (Ω)", type: "range", min: 1, max: 6, step: 1, default: 2 },
      { key: "jockeyPos", label: "Jockey Position l (cm)", type: "range", min: 5, max: 95, step: 0.5, default: 50 },
      { key: "wireRadiusPos", label: "Screw Gauge Trial", type: "range", min: 1, max: 5, step: 1, default: 1 },
      { key: "zeroError", label: "Screw Gauge ZE (div)", type: "range", min: -10, max: 10, step: 1, default: 10 }
    ],
    constants: {
      trueX: 2.15,
      wireLengthM: 1.0,
      wireDiameterMm: 0.51
    },
    tables: [
      {
        id: "t1",
        title: "Table 1: Determination of unknown resistance S",
        columns: [
          { key: "sno", label: "S.No.", unit: "-" },
          { key: "R", label: "Resistance R", unit: "Ω" },
          { key: "l1", label: "Left gap (l₁)", unit: "cm" },
          { key: "l2", label: "Right gap (l₂)", unit: "cm" },
          { key: "X", label: "S = ((100−l)/l)·R", unit: "Ω" }
        ]
      },
      {
        id: "t2",
        title: "Table 2: Screw Gauge Reading for wire radius (LC = 0.01 mm)",
        columns: [
          { key: "sno", label: "S.No", unit: "-" },
          { key: "psr", label: "PSR", unit: "×10⁻³ m" },
          { key: "hsc", label: "HSC", unit: "div" },
          { key: "or", label: "OR = PSR+(HSC×LC)", unit: "×10⁻³ m" },
          { key: "cr", label: "CR = OR ± ZC", unit: "×10⁻³ m" }
        ]
      }
    ]
  },
  {
    id: 8,
    shortTitle: "Series LCR Resonance",
    title: "8. Study of the resonance frequency in series connected LCR circuits",
    unit: "Unit II / Circuits – Resonance",
    aim: "To design Series LCR circuit and determine the resonant frequency of the circuit.",
    apparatus: [
      "Inductance (L = 10 mH)",
      "Resistor (R)",
      "Capacitors (C₁ = 0.1 μF, C₂ = 0.22 μF, C₃ = 0.33 μF)",
      "Audio Frequency Function Generator",
      "Ammeter (mA)",
      "Voltmeter (V)",
      "Connection wires"
    ],
    formulas: [
      { label: "Resonant frequency", tex: "f_r = 1 / (2π √(LC))  [Hz]" },
      { label: "Resonance condition", tex: "X_L = X_C  ⇒  Z_min = R,  I_max = V / R" }
    ],
    procedure: [
      { part: "Circuit Wiring", text: "Connect Resistor R, Inductor L (10 mH), Capacitor C₁ (0.1 μF), and milliammeter (mA) in series across the Audio Frequency Function Generator and Voltmeter." },
      { part: "Power & Signal", text: "Switch ON the Function Generator and set sine wave output starting at 1000 Hz." },
      { part: "Frequency Sweep", text: "Increase frequency in steps (e.g., 1000 Hz to 8000 Hz) and note the current (mA) in the ammeter each time." },
      { part: "Identify f_r", text: "Observe that current rises to a peak (~11.5 mA around 5033 Hz for C₁) and then decreases; the peak frequency is the resonant frequency f_r." },
      { part: "Repeat for C₂, C₃", text: "Repeat for C₂ = 0.22 μF and C₃ = 0.33 μF, plot Frequency vs Current (mA), and compare calculated vs experimental f_r." }
    ],
    precautions: [
      "Keep the output amplitude of the Function Generator constant throughout the sweep.",
      "Take finer frequency steps near the resonance peak to locate f_r accurately.",
      "Switch off the Function Generator before changing capacitors."
    ],
    hasGraph: true,
    diagramType: "circuit",
    diagramTitle: "Circuit Diagram — Series LCR",
    graphTitle: "Current (mA) vs Frequency (Hz) Resonance Curve",
    controlsSchema: [
      { key: "fgOn", label: "Function Generator", type: "toggle", default: true },
      { key: "capSelect", label: "Capacitor Value", type: "select", options: [
        { value: "C1", label: "C₁ = 0.10 μF (f_r ≈ 5033 Hz)" },
        { value: "C2", label: "C₂ = 0.22 μF (f_r ≈ 3393 Hz)" },
        { value: "C3", label: "C₃ = 0.33 μF (f_r ≈ 2770 Hz)" }
      ], default: "C1" },
      { key: "freq", label: "FG Frequency (Hz)", type: "range", min: 500, max: 8500, step: 100, default: 5000 }
    ],
    constants: {
      L: 0.010, // 10 mH matching actual practical record!
      R: 435,   // Vrms = 5V => I_max = 11.5 mA matching actual record!
      Vrms: 5.0,
      capacitors: { C1: 0.10, C2: 0.22, C3: 0.33 } // µF -> fr: 5032.9 Hz, 3393.2 Hz, 2770.5 Hz
    },
    tables: [
      {
        id: "t1",
        title: "Tabular Column: Frequency vs Current for C₁, C₂, C₃",
        columns: [
          { key: "sno", label: "S.No", unit: "-" },
          { key: "freq", label: "Frequency", unit: "Hz" },
          { key: "I_C1", label: "I (C₁=0.1μF)", unit: "mA" },
          { key: "I_C2", label: "I (C₂=0.22μF)", unit: "mA" },
          { key: "I_C3", label: "I (C₃=0.33μF)", unit: "mA" }
        ]
      }
    ]
  },
  {
    id: 9,
    shortTitle: "Solar Cell V-I Characteristics",
    title: "9. Determination of V-I characteristics of a Solar Cell",
    unit: "Unit V – Optoelectronics",
    aim: "Determination of solar cell characteristics and plot the V-I Characteristics of the solar cell.",
    apparatus: [
      "Solar cell",
      "100-watt lamp (with wooden plank)",
      "Voltmeter (0–2V / 4V DC)",
      "Ammeter (250 μA / 2.5 mA)",
      "Different types of load resistances (band switch: 50Ω, 250Ω, 500Ω, 750Ω, 1kΩ, 5kΩ, 10kΩ)"
    ],
    formulas: [
      { label: "Ideal Power", tex: "P_ideal = V_OC × I_SC  [mW]" },
      { label: "Maximum Useful Power", tex: "P_max = V_m × I_m  [mW]" },
      { label: "Fill Factor", tex: "FF = (V_m × I_m) / (V_OC × I_SC)  [No unit]" }
    ],
    procedure: [
      { part: "Setup (100W Lamp / Sunlight)", text: "Place the solar cell and 100-watt lamp opposite each other on the wooden plank (or expose to sunlight). Connect Voltmeter in parallel, Ammeter in series, and Load resistance R_L." },
      { part: "Measure V_OC & I_SC", text: "Note Open Circuit Voltage V_OC (R_L = ∞) and Short Circuit Current I_SC (R_L = 0 Ω)." },
      { part: "Vary Load R_L", text: "Vary the load resistance through the band switch (50Ω, 250Ω, 500Ω, 750Ω, 1kΩ, 5kΩ, 10kΩ) and record Voltage V and Current I each time." },
      { part: "Graph & Fill Factor", text: "Plot Current I (mA) on X-axis vs Voltage V (V) on Y-axis, draw the maximum-area rectangle to find (I_m, V_m), and calculate Fill Factor." }
    ],
    precautions: [
      "The solar cell should be exposed to light before using it in the experiment.",
      "Light from the lamp should fall normally on the cell.",
      "A resistance in the cell circuit should be introduced so current does not exceed safe operating limit."
    ],
    hasGraph: true,
    diagramType: "circuit",
    diagramTitle: "Circuit Diagram — Solar Cell",
    graphTitle: "Solar Cell V-I Curve (Current I vs Voltage V & Fill Factor)",
    controlsSchema: [
      { key: "lightMode", label: "Illumination Source", type: "select", options: [
        { value: "lamp", label: "100-Watt Lamp (2V / 250 μA range)" },
        { value: "sun", label: "Sunlight Mode (4V / 2.5 mA range)" }
      ], default: "sun" },
      { key: "lampOn", label: "Light Source ON", type: "toggle", default: true },
      { key: "rlIndex", label: "Load Resistance Band Switch", type: "select", options: [
        { value: "0", label: "Short Circuit (0 Ω → I_SC)" },
        { value: "50", label: "50 Ω" },
        { value: "250", label: "250 Ω" },
        { value: "500", label: "500 Ω" },
        { value: "750", label: "750 Ω" },
        { value: "1000", label: "1 kΩ" },
        { value: "5000", label: "5 kΩ" },
        { value: "10000", label: "10 kΩ" },
        { value: "inf", label: "Open Circuit (∞ → V_OC)" }
      ], default: "500" }
    ],
    constants: {
      lamp: { Voc: 1.45, Isc_mA: 0.250, nVt: 0.19 },
      sun:  { Voc: 2.65, Isc_mA: 1.750, nVt: 0.42 } // Matches actual record: Voc=2.65V, Isc=1.75mA!
    },
    tables: [
      {
        id: "t1",
        title: "Observations & Calculations: Solar Cell V-I Characteristics",
        columns: [
          { key: "sno", label: "S.No.", unit: "-" },
          { key: "RL", label: "Load R_L", unit: "Ω" },
          { key: "V", label: "Voltage (V)", unit: "V" },
          { key: "I", label: "Current (I)", unit: "mA" },
          { key: "P", label: "Power P = V·I", unit: "mW" }
        ]
      }
    ]
  },
  {
    id: 10,
    shortTitle: "Air Wedge Wire Thickness",
    title: "10. Determination of the thickness of the given specimen by using air wedge method",
    unit: "Unit I / V – Wave Optics Interference",
    aim: "To determine the thickness of the thin wire by forming interference fringes using Air-wedge arrangement.",
    apparatus: [
      "Travelling microscope (LC = 0.001 cm)",
      "Sodium vapour lamp (λ = 5893 × 10⁻¹⁰ m)",
      "Two optically plane rectangular glass plates (with rubber band & thin wire specimen)",
      "Condensing lens",
      "Glass plate inclined at 45° and reading lens"
    ],
    formulas: [
      { label: "Thickness of thin wire", tex: "t = (λ · l) / (2 · β)  [m]" },
      { label: "Travelling microscope reading", tex: "TR = MSR + (VSC × LC),  LC = 0.001 cm" }
    ],
    procedure: [
      { part: "Air Wedge Formation", text: "Tie two plane glass plates together at one end with a rubber band and insert the thin specimen wire at the other end. Place on the horizontal bed of the travelling microscope." },
      { part: "Optical Alignment", text: "Illuminate with Sodium vapour lamp (5893 Å) through the condensing lens onto the 45° glass plate, reflecting monochromatic light normally onto the air wedge." },
      { part: "Take Readings (Eyepiece)", text: "Click 'Take Readings' to focus the camera directly into the travelling microscope eyepiece. Align the vertical cross-wire on the nᵗʰ dark/bright fringe and note MSR & VSC." },
      { part: "Fringe Counting", text: "Move the microscope screw horizontally in one direction and record readings every 5 fringes (n, n+5, n+10, ..., n+50) to find mean fringe width β." },
      { part: "Length l & Result", text: "Move microscope to the rubber band edge (R₁) and specimen wire (R₂) to find l = |R₂ − R₁|, then calculate wire thickness t = λl / (2β)." }
    ],
    precautions: [
      "Avoid backlash error by turning the horizontal screw of the travelling microscope in one direction only.",
      "Glass plates must be optically clean and free of dust.",
      "Ensure the 45° inclined glass plate reflects uniform monochromatic light."
    ],
    hasGraph: false,
    diagramType: "optics",
    diagramTitle: "Air Wedge Optical Arrangement",
    graphTitle: "No Graph Required in Manual (Calculated from Microscope Readings)",
    controlsSchema: [
      { key: "lampOn", label: "Sodium Vapour Lamp (589.3 nm)", type: "toggle", default: true },
      { key: "microX", label: "Microscope Position (cm)", type: "range", min: 3.600, max: 9.000, step: 0.001, default: 8.512 }
    ],
    constants: {
      lambdaM: 5893e-10,
      R1_cm: 8.662, // Matches actual lab record R1 = 8.662 x 10^-2 m
      R2_cm: 3.972, // Matches actual lab record R2 = 3.972 x 10^-2 m => l = 4.69 x 10^-2 m
      trueThicknessM: 1.398e-4 // ~140 µm specimen wire => beta ≈ 0.00988 cm (5 fringes ≈ 0.0494 cm)!
    },
    tables: [
      {
        id: "t1",
        title: "Table 1: Determination of fringe width β (LC = 0.001 cm)",
        columns: [
          { key: "order", label: "Order", unit: "-" },
          { key: "msr", label: "MSR", unit: "×10⁻² m" },
          { key: "vsc", label: "VSC", unit: "div" },
          { key: "tr", label: "TR", unit: "×10⁻² m" },
          { key: "w5", label: "Width of 5 fringes", unit: "×10⁻² m" },
          { key: "beta", label: "Mean β", unit: "×10⁻² m" }
        ]
      },
      {
        id: "t2",
        title: "Table 2: Distance between edge of contact & specimen wire",
        columns: [
          { key: "pos", label: "Position", unit: "-" },
          { key: "msr", label: "MSR", unit: "×10⁻² m" },
          { key: "vsc", label: "VSC", unit: "div" },
          { key: "tr", label: "TR", unit: "×10⁻² m" }
        ]
      }
    ]
  }
];

export const LEAST_COUNTS = [
  { instrument: "Spectrometer", lc: "1' (1 minute = 1/60°)", derivation: "1 MSD = 1/2°, 30 VSD = 29 MSD ⇒ LC = 1/2° − 29/60° = 1'" },
  { instrument: "Screw Gauge", lc: "0.01 mm", derivation: "Pitch = 1 mm, Head scale divisions = 100 ⇒ LC = 1/100 = 0.01 mm" },
  { instrument: "Vernier Caliper", lc: "0.01 cm", derivation: "1 MSD = 0.1 cm, 10 VSD = 9 MSD ⇒ LC = 0.1 − 0.09 = 0.01 cm" },
  { instrument: "Travelling Microscope", lc: "0.001 cm", derivation: "1 MSD = 1/20 cm (0.05 cm), 50 VSD = 49 MSD ⇒ LC = 0.05 − 0.049 = 0.001 cm" }
];

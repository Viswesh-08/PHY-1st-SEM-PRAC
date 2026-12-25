// PH23132 Physics Laboratory Manual Viva Q&A Knowledge Base (Pages 47-55) & Smart Doubt Engine
import { EXPERIMENTS, LEAST_COUNTS } from './experiments.js';

export const VIVA_QA = [
  // Exp 1 (Q1-Q5, Q71-Q75)
  { expId: 1, q: "What are the advantages of using a diode laser for particle sizing compared to other light sources?", a: "Diode lasers are compact, stable, and provide narrow bandwidths, ensuring precise measurements of scattering patterns and thus accurate determination of particle size." },
  { expId: 1, q: "What factors influence the accuracy of wavelength determination using a diffraction grating?", a: "The precision of the grating spacing, the alignment of the laser beam and grating, and the sensitivity of the measurement apparatus." },
  { expId: 1, q: "What principle governs the measurement of particle size using a diode laser?", a: "The angular distribution of scattered light, particularly the intensity and shape of the diffraction pattern, relates directly to the particle size and wavelength of the laser light." },
  { expId: 1, q: "What will happen to the order of spectrum, if particle size is decreased?", a: "If the particle size is decreased, the diffraction pattern produced by the particle with respect to the diode laser will exhibit broader diffraction angles, causing the diffraction orders to spread out further." },
  { expId: 1, q: "What is the difference between the diffraction by powder particle and grating?", a: "Diffraction by a grating produces well-defined and predictable interference patterns at specific angles based on its periodic structure, while diffraction by powder particles results in random scattering patterns with varying intensities and angles due to the particles' irregular distribution and shapes." },
  { expId: 1, q: "What parameters characterize a laser?", a: "Wavelength, output power, beam divergence, and coherence length." },
  { expId: 1, q: "How is laser wavelength measured?", a: "Using a spectrometer or an interferometer (or a diffraction grating)." },
  { expId: 1, q: "What is beam divergence?", a: "The spreading of the laser beam as it travels away from the source." },
  { expId: 1, q: "How is beam divergence quantified?", a: "Typically in milliradians (mrad) or degrees." },
  { expId: 1, q: "What is coherence length in lasers?", a: "The distance over which the laser light maintains a specific phase relationship." },

  // Exp 2 (Q6-Q11, Q76-Q81)
  { expId: 2, q: "What is the numerical aperture (NA) of an optical fiber?", a: "The numerical aperture of an optical fiber quantifies its ability to gather light and determines the range of angles over which light can enter the fiber." },
  { expId: 2, q: "What does a higher numerical aperture indicate about an optical fiber?", a: "A higher numerical aperture indicates that the fiber can capture more light from a wider range of angles, improving its light-gathering ability." },
  { expId: 2, q: "How does the numerical aperture affect the transmission characteristics of an optical fiber?", a: "A higher numerical aperture allows for greater light collection and thus can enhance the efficiency of signal transmission through the fiber." },
  { expId: 2, q: "What factors influence the acceptance angle of an optical fiber?", a: "The numerical aperture and the refractive indices of the core and cladding materials primarily influence the acceptance angle." },
  { expId: 2, q: "How does the acceptance angle affect the coupling efficiency of optical fibers?", a: "A smaller acceptance angle allows for more precise alignment and higher coupling efficiency between optical fibers or between a fiber and an optical component." },
  { expId: 2, q: "What are the implications of a larger numerical aperture in optical fiber applications?", a: "A larger numerical aperture enables better performance in applications requiring high light throughput and efficient light collection, such as in telecommunications and medical imaging." },
  { expId: 2, q: "What are the parameters of an optical fiber?", a: "Core diameter, numerical aperture, and attenuation." },
  { expId: 2, q: "How is core diameter measured?", a: "Using a microscope or optical imaging techniques." },
  { expId: 2, q: "What is fiber attenuation?", a: "The decrease in optical power as light propagates through the fiber." },
  { expId: 2, q: "How is fiber attenuation measured?", a: "Using an optical power meter at different lengths of the fiber." },
  { expId: 2, q: "What is modal dispersion in optical fibers?", a: "The spreading of light pulses in multimode fibers due to different propagation paths." },

  // Exp 3 (Q12-Q17)
  { expId: 3, q: "What is the purpose of using Helmholtz coils in studying the permeability of free space?", a: "Helmholtz coils provide a uniform magnetic field that allows precise measurement of the magnetic properties of materials, including free space." },
  { expId: 3, q: "How are Helmholtz coils configured to create a uniform magnetic field?", a: "Helmholtz coils consist of two identical circular coils placed coaxially with their centers separated by a distance equal to their radius." },
  { expId: 3, q: "What is meant by the permeability of free space (μ₀)?", a: "The permeability of free space (μ₀) is a fundamental constant that defines the magnetic properties of vacuum or free space." },
  { expId: 3, q: "What are Helmholtz coils used for in experimental physics?", a: "Helmholtz coils are used to create a uniform magnetic field for various experiments and measurements involving magnetism and electromagnetic phenomena." },
  { expId: 3, q: "How do Helmholtz coils produce a uniform magnetic field?", a: "They consist of two circular coils placed with their centers aligned and separated by a distance equal to their radius, ensuring that the magnetic field at the center between them is nearly uniform in strength and direction." },
  { expId: 3, q: "What factors affect the uniformity of the magnetic field produced by Helmholtz coils?", a: "The coil radius, the distance between the coils, and the number of turns of wire (N) are critical factors that influence the uniformity of the magnetic field." },

  // Exp 4 (Q18-Q24, Q82-Q99)
  { expId: 4, q: "What is the purpose of using a B-H curve unit in transformer core analysis?", a: "A B-H curve unit helps in understanding the magnetic properties of transformer cores, particularly hysteresis loss." },
  { expId: 4, q: "How does the B-H curve unit measure hysteresis loss?", a: "It plots the relationship between magnetic flux density (B) and magnetic field strength (H) to visualize the hysteresis loop, from which hysteresis loss can be quantified." },
  { expId: 4, q: "What does the shape of the hysteresis loop indicate about the transformer core?", a: "The shape indicates the energy lost as heat due to the magnetization and demagnetization cycles of the core material, known as hysteresis loss." },
  { expId: 4, q: "How is hysteresis loss related to the area enclosed by the hysteresis loop?", a: "The hysteresis loss is proportional to the area enclosed by the hysteresis loop on the B-H curve." },
  { expId: 4, q: "What factors influence the magnitude of hysteresis loss in a transformer core?", a: "Core material properties such as coercivity and saturation magnetization, operating frequency, and waveform characteristics of the applied magnetic field." },
  { expId: 4, q: "How can the coercivity of the core material be determined using a B-H curve unit?", a: "Coercivity is the reverse magnetic field strength required to demagnetize the core material and can be read directly from the B-H curve where the magnetization becomes zero." },
  { expId: 4, q: "What is the significance of understanding hysteresis loss in transformer design?", a: "It helps in selecting core materials that minimize energy losses and optimize transformer efficiency." },
  { expId: 4, q: "What is remanence (or residual magnetism)?", a: "The value of B that remains when the external magnetic field H is reduced to zero." },
  { expId: 4, q: "What is the difference between a hard magnetic material and a soft magnetic material in terms of the B-H curve?", a: "Hard magnetic materials have a large hysteresis loop (high coercivity and remanence), while soft magnetic materials have a narrow hysteresis loop (low coercivity and remanence)." },
  { expId: 4, q: "Why is it important to demagnetize the material before starting the B-H curve measurement?", a: "To ensure that the initial measurement starts from a known, neutral magnetic state." },

  // Exp 5 (Q25-Q30)
  { expId: 5, q: "What is the band gap of a semiconductor?", a: "The band gap is the energy difference between the valence band and the conduction band in a semiconductor, determining its electrical conductivity and optical properties." },
  { expId: 5, q: "How can the band gap of a semiconductor be determined experimentally?", a: "The band gap can be determined using techniques such as optical absorption spectroscopy, photoluminescence spectroscopy, or electrical conductivity measurements at different temperatures (reverse biased P-N diode)." },
  { expId: 5, q: "What role does temperature play in band gap measurements?", a: "Band gap measurements at different temperatures provide insights into the temperature dependence of semiconductor properties, particularly the reverse saturation current." },
  { expId: 5, q: "How do impurities or doping affect the band gap of a semiconductor?", a: "Impurities or doping can shift the position of the conduction and valence bands, altering the effective band gap and thereby affecting the semiconductor's electronic properties." },
  { expId: 5, q: "How does the band gap influence the semiconductor's conductivity?", a: "A larger band gap generally indicates lower conductivity because it requires more energy for electrons to move from the valence band to the conduction band." },
  { expId: 5, q: "What are the applications of knowing the band gap of semiconductors?", a: "It is crucial for designing semiconductor devices such as solar cells, LEDs, and transistors, where the band gap determines their efficiency, emission spectrum, and switching characteristics." },

  // Exp 6 (Q31-Q36, Q64-Q70)
  { expId: 6, q: "What is the Hall coefficient of a semiconductor?", a: "The Hall coefficient quantifies the strength and direction of the induced electric field perpendicular to both the current and magnetic field in a semiconductor under the Hall effect." },
  { expId: 6, q: "What physical principle does the Hall effect rely on?", a: "The Hall effect relies on the Lorentz force acting on moving charge carriers in the presence of a magnetic field, resulting in a transverse voltage across the conductor." },
  { expId: 6, q: "What does a positive Hall coefficient indicate about the charge carriers in a semiconductor?", a: "A positive Hall coefficient suggests that the majority charge carriers (holes) are positive, moving perpendicular to both the current and magnetic field." },
  { expId: 6, q: "How does the Hall coefficient vary with temperature in semiconductors?", a: "The Hall coefficient typically changes with temperature due to variations in carrier mobility and concentration, influencing the semiconductor's electrical properties." },
  { expId: 6, q: "What happens to the Hall voltage if the direction of magnetic field or current is reversed?", a: "The Hall voltage changes sign." },
  { expId: 6, q: "Why is the Hall effect observed more prominently in materials with low carrier concentrations?", a: "Because higher carrier densities lead to greater cancellation effects." },
  { expId: 6, q: "What are the practical applications of knowing the Hall coefficient in semiconductor research?", a: "It is essential for characterizing semiconductor materials, optimizing device performance, and understanding their electronic and magnetic properties for applications in sensors, transistors, and magnetic field detection." },

  // Exp 7 (Q37-Q42)
  { expId: 7, q: "What is the specific resistance (resistivity) of a material?", a: "The specific resistance (ρ) of a material is its inherent resistance to the flow of electric current per unit length and unit cross-sectional area." },
  { expId: 7, q: "How does a meter bridge help determine the specific resistance of a wire?", a: "A meter bridge provides a method to measure the resistance of a wire accurately by balancing it against a known resistance using a Wheatstone bridge configuration." },
  { expId: 7, q: "How does changing the position of the jockey affect the meter bridge balance?", a: "Moving the jockey along the uniform resistance wire changes the ratio R1/R2 allowing precise determination of the resistance of the wire under test." },
  { expId: 7, q: "What are the advantages of using a meter bridge over direct resistance measurement methods?", a: "The meter bridge provides a more accurate and sensitive method for measuring resistances, particularly suitable for precise determination of specific resistance in wires." },
  { expId: 7, q: "What are some practical applications of knowing the specific resistance of materials?", a: "Knowledge of specific resistance is crucial for designing electrical circuits, selecting appropriate materials for wires and components, and understanding the behavior of conductors and insulators in various applications." },

  // Exp 8 (Q43-Q48)
  { expId: 8, q: "What is the resonance frequency of a series LCR circuit?", a: "The resonance frequency is the frequency at which the inductive reactance X_L equals the capacitive reactance X_C, resulting in maximum current amplitude and minimum impedance in the circuit." },
  { expId: 8, q: "What is the significance of resonance in series LCR circuits?", a: "Resonance allows efficient transfer of energy between the inductor and capacitor, enhancing circuit performance in applications like tuning circuits and filters." },
  { expId: 8, q: "What are the conditions for maximum current amplitude in a series LCR circuit at resonance?", a: "Maximum current amplitude occurs when the impedance Z of the circuit is minimized, which happens at resonance when X_L = X_C." },
  { expId: 8, q: "How does damping affect resonance in series LCR circuits?", a: "Damping (resistance R) reduces the amplitude of resonance and broadens the bandwidth, affecting the Q factor and efficiency of the circuit." },
  { expId: 8, q: "What are some practical applications of series LCR circuits based on resonance principles?", a: "They are used in radio frequency (RF) circuits, audio amplifiers, signal filters, and oscillators where precise frequency response and tuning are critical." },

  // Exp 9 (Q49-Q56)
  { expId: 9, q: "What is V-I characteristics of a solar cell?", a: "V-I characteristics describe the relationship between the voltage (V) and current (I) output of a solar cell under varying operating conditions (load resistances)." },
  { expId: 9, q: "What is the open-circuit voltage (Voc) of a solar cell?", a: "Voc is the voltage across the solar cell terminals when no current flows (I = 0), representing its maximum possible voltage output." },
  { expId: 9, q: "How is the short-circuit current (Isc) of a solar cell determined?", a: "Isc is the current through the solar cell when the voltage across its terminals is zero (V = 0), measured by connecting the terminals with zero/very low resistance." },
  { expId: 9, q: "What does the shape of the V-I curve reveal about the solar cell's characteristics?", a: "The curve shape indicates how the solar cell responds to changes in load (resistance), with Voc and Isc providing critical points for analyzing its performance." },
  { expId: 9, q: "How are efficiency and fill factor determined from V-I characteristics?", a: "Efficiency is the ratio of maximum power output to incident light power, while the fill factor (FF = Vm·Im / (Voc·Isc)) quantifies how well the solar cell utilizes its maximum power point (Vm, Im)." },

  // Exp 10 (Q57-Q63)
  { expId: 10, q: "What is the air wedge method used for in determining specimen thickness?", a: "The air wedge method is used to measure the thickness of thin specimens/wires by observing interference patterns created by light reflecting from the wedge-shaped air gap." },
  { expId: 10, q: "How does the air wedge method exploit interference patterns to measure thickness?", a: "It utilizes interference fringes produced by the varying thickness of the air gap between two optically plane glass plates, where fringe width β relates directly to the wedge angle and specimen thickness." },
  { expId: 10, q: "What is the principle behind the interference fringes in the air wedge method?", a: "Interference fringes result from the constructive and destructive interference (superposition) of light waves reflected from the lower surface of the top glass plate and the upper surface of the bottom glass plate." },
  { expId: 10, q: "How does the angle of the wedge affect the interference pattern in the air wedge method?", a: "The angle of the wedge determines the spacing between interference fringes, with smaller angles resulting in wider spacing and vice versa (β = λl / 2t)." },
  { expId: 10, q: "What factors can affect the accuracy of thickness measurement with the air wedge method?", a: "Factors include the uniformity of wedge thickness, precision of fringe counting, backlash error in the travelling microscope, and cleanliness/quality of the optical glass plates." }
];

export const LAB_SAFETY = {
  dos: [
    "Wear proper outfit (lab coat and shoes, well tucked in shirts, etc.).",
    "Pay proper attention to the experimental procedure and adhere to it.",
    "Handle the instruments / apparatus carefully in the proper way.",
    "Know the emergency procedures, location of first aid kit / fire extinguishers.",
    "Keep work table neat and free of unnecessary objects.",
    "Check calibration/zeroing of instruments before using them."
  ],
  donts: [
    "Play, mishandle or misuse the instruments / apparatus.",
    "Expose eyes/skin to laser or thermal radiations.",
    "Touch or fidget bare / unidentified electrical wires / terminals.",
    "Touch lenses / optical surfaces with bare hands or make scratches.",
    "Use instruments beyond their operating range (screw gauge, travelling microscope, etc.)."
  ]
};

/**
 * Generates an accurate, grounded response to student doubts for the active experiment.
 */
export function answerStudentDoubt(query, activeExpId, liveReadings, finalResult) {
  const q = query.trim().toLowerCase();
  const exp = EXPERIMENTS.find(e => e.id === activeExpId) || EXPERIMENTS[0];

  if (!q) return "Ask me anything about this experiment — apparatus, procedure steps, formulas, calculations, least counts, or viva questions!";

  // Direct intent checks
  if (q.includes("viva") || q.includes("quiz") || q.includes("question")) {
    const items = VIVA_QA.filter(v => v.expId === exp.id);
    const sample = items.slice(0, 3).map((v, i) => `**Q${i + 1}: ${v.q}**\n*Ans:* ${v.a}`).join("\n\n");
    return `Here are key Viva Questions & Answers for **${exp.shortTitle}**:\n\n${sample}`;
  }

  if (q.includes("apparatus") || q.includes("equipment") || q.includes("instrument")) {
    return `**Apparatus Required for Expt ${exp.id} (${exp.shortTitle}):**\n` +
      exp.apparatus.map((a, i) => `${i + 1}. ${a}`).join("\n");
  }

  if (q.includes("aim") || q.includes("objective") || q.includes("purpose")) {
    return `**Aim of Experiment ${exp.id}:**\n${exp.aim}`;
  }

  if (q.includes("formula") || q.includes("equation") || q.includes("calculate")) {
    const fList = exp.formulas.map(f => `• **${f.label}:** \`${f.tex}\``).join("\n");
    const resList = finalResult?.summary?.length ? `\n\n**Current Calculated Result:**\n${finalResult.summary.join("\n")}` : "";
    return `**Formulas for Expt ${exp.id}:**\n${fList}${resList}`;
  }

  if (q.includes("procedure") || q.includes("step") || q.includes("how to do") || q.includes("how do i")) {
    return `**Manual Procedure for Expt ${exp.id}:**\n` +
      exp.procedure.map((p, i) => `**Step ${i + 1} (${p.part}):** ${p.text}`).join("\n");
  }

  if (q.includes("precaution") || q.includes("safety") || q.includes("care") || q.includes("do and don")) {
    return `**Precautions for Expt ${exp.id}:**\n` +
      exp.precautions.map((p, i) => `${i + 1}. ${p}`).join("\n");
  }

  if (q.includes("least count") || q.includes("lc") || q.includes("screw gauge") || q.includes("travelling microscope") || q.includes("vernier") || q.includes("spectrometer")) {
    return `**Least Counts of Measuring Instruments (Manual p.11):**\n` +
      LEAST_COUNTS.map(l => `• **${l.instrument}:** \`${l.lc}\` — ${l.derivation}`).join("\n");
  }

  if (q.includes("reading") || q.includes("result") || q.includes("value") || q.includes("current")) {
    const liveStr = (liveReadings?.readings || []).map(r => `• ${r.label}: **${r.value} ${r.unit}**`).join("\n");
    const resStr = finalResult?.summary?.length ? `\n\n**Recorded Table Result:**\n${finalResult.summary.join("\n")}` : "";
    return `**Live Readings on Bench (${exp.shortTitle}):**\n${liveStr}${resStr}`;
  }

  // Fuzzy keyword search across Viva Q&A (prefer current experiment, fallback to all)
  const words = q.replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(w => w.length > 2 && !["what", "how", "why", "the", "for", "are", "this", "that", "with", "does", "explain", "tell", "about"].includes(w));

  let bestMatch = null;
  let bestScore = 0;

  for (const item of VIVA_QA) {
    const hay = (item.q + " " + item.a).toLowerCase();
    let score = 0;
    for (const w of words) {
      if (hay.includes(w)) score += 2;
    }
    if (item.expId === exp.id) score += 1.5; // bias toward current experiment
    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && bestScore >= 3.5) {
    return `**From Lab Manual Viva Bank (Expt ${bestMatch.expId}):**\n**Q:** ${bestMatch.q}\n**A:** ${bestMatch.a}`;
  }

  // Fallback contextual answer
  return `For **Expt ${exp.id}: ${exp.shortTitle}**\n• **Aim:** ${exp.aim}\n• **Key Formula:** \`${exp.formulas[0].tex}\`\n\nYou can ask me specifically about **"apparatus"**, **"procedure"**, **"formula"**, **"precautions"**, **"least count"**, **"live readings"**, or **"viva questions"**!`;
}


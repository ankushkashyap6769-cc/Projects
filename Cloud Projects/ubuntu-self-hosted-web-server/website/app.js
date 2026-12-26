/* ==========================================================================
   APEX // MACH — Interactive Fleet, Comparator, Generations & Mach Physics
   ========================================================================== */

const AIRCRAFT = [
  {
    id: 'f22',
    name: 'F-22 Raptor',
    manufacturer: 'Lockheed Martin / Boeing',
    origin: 'USA',
    generation: '5th',
    genLabel: '5TH GEN STEALTH',
    role: 'Air Dominance',
    firstFlight: 1997,
    summary:
      'The benchmark air-superiority fighter combining extreme radar stealth, Mach 1.82 dry supercruise, and 2D thrust-vectoring agility.',
    maxMach: 2.25,
    speedKt: 1300,
    speedKmh: 2414,
    supercruiseMach: 1.82,
    ceilingFt: 65000,
    ceilingM: 19812,
    rangeNm: 460,
    rangeKm: 852,
    thrustWeight: 1.08,
    maxPayloadLb: 19000,
    maxPayloadKg: 8600,
    engines: '2 × Pratt & Whitney F119-PW-100 (35,000 lbf each)',
    radar: 'AN/APG-77(V)1 AESA Low-Probability-of-Intercept',
    scores: {
      speed: 92,
      supercruise: 98,
      stealth: 99,
      agility: 96,
      range: 70,
      payload: 72
    },
    systems: [
      '2D pitch-axis thrust vectoring nozzles (±20°)',
      'Internal weapons bays preserving 0.0001 m² RCS',
      'Integrated avionics & passive ESM sensor suite',
      'Supercruise without afterburner thermal signature'
    ],
    armament: [
      '1 × 20 mm M61A2 Vulcan rotary cannon (480 rds)',
      '6 × AIM-120D AMRAAM (internal main bay)',
      '2 × AIM-9X Sidewinder (side bays)',
      '2 × 1,000 lb GBU-32 JDAM precision bombs'
    ],
    accent: '#38BDF8',
    bgTint: ['#0C192C', '#070B12'],
    spanLabel: '44.5 FT / 13.56 M',
    lengthLabel: '62.1 FT / 18.92 M'
  },
  {
    id: 'f35',
    name: 'F-35A Lightning II',
    manufacturer: 'Lockheed Martin',
    origin: 'USA',
    generation: '5th',
    genLabel: '5TH GEN MULTIROLE',
    role: 'Stealth Strike / Multirole',
    firstFlight: 2006,
    summary:
      'A networked stealth quarter-back built around 360° Distributed Aperture infrared vision, sensor fusion, and precision standoff strike.',
    maxMach: 1.6,
    speedKt: 1058,
    speedKmh: 1960,
    supercruiseMach: 1.2,
    ceilingFt: 50000,
    ceilingM: 15240,
    rangeNm: 670,
    rangeKm: 1241,
    thrustWeight: 0.87,
    maxPayloadLb: 18000,
    maxPayloadKg: 8160,
    engines: '1 × Pratt & Whitney F135-PW-100 (43,000 lbf)',
    radar: 'AN/APG-81 AESA + AN/AAQ-37 EODAS',
    scores: {
      speed: 74,
      supercruise: 62,
      stealth: 96,
      agility: 80,
      range: 92,
      payload: 80
    },
    systems: [
      'Helmet-Mounted Display System replacing traditional HUD',
      'AN/AAQ-37 360° spherical infrared missile warning',
      'MADL stealth directional datalink for wolfpack ops',
      'Fiber-mat baked stealth skin for low maintenance'
    ],
    armament: [
      '1 × 25 mm GAU-22/A internal 4-barrel cannon',
      '4 × AIM-120 AMRAAM (internal bays, 6 w/ Sidekick)',
      '2 × 2,000 lb GBU-31 JDAM / AGM-158 JASSM',
      'Beast mode external pylons up to 18,000 lb'
    ],
    accent: '#60A5FA',
    bgTint: ['#111B2E', '#080B10'],
    spanLabel: '35.0 FT / 10.67 M',
    lengthLabel: '51.4 FT / 15.67 M'
  },
  {
    id: 'rafale',
    name: 'Dassault Rafale',
    manufacturer: 'Dassault Aviation',
    origin: 'France',
    generation: '4.5th',
    genLabel: '4.5TH GEN OMNIROLE',
    role: 'Omnirole Combat',
    firstFlight: 1986,
    summary:
      'Close-coupled delta-canard agility paired with the SPECTRA electronic warfare suite, capable of air superiority, recon, and carrier strike.',
    maxMach: 1.8,
    speedKt: 1032,
    speedKmh: 1912,
    supercruiseMach: 1.4,
    ceilingFt: 51950,
    ceilingM: 15835,
    rangeNm: 1000,
    rangeKm: 1850,
    thrustWeight: 0.99,
    maxPayloadLb: 20900,
    maxPayloadKg: 9500,
    engines: '2 × Snecma M88-2 turbofans (16,860 lbf each)',
    radar: 'Thales RBE2-AA AESA + Front Sector Optronics',
    scores: {
      speed: 82,
      supercruise: 78,
      stealth: 68,
      agility: 92,
      range: 94,
      payload: 88
    },
    systems: [
      'SPECTRA internal active/passive electronic warfare suite',
      'Close-coupled active canards for +9G / -3.2G agility',
      'Passive OSF infrared/TV tracking without radar emission',
      '14 hardpoints carrying 1.5× empty airframe weight'
    ],
    armament: [
      '1 × 30 mm GIAT 30/M791 autocannon (2,500 rpm)',
      'MBDA Meteor ramjet BVR air-to-air missiles',
      'MICA IR/RF missiles & SCALP EG cruise missiles',
      'AM39 Exocet anti-ship & AASM Hammer munitions'
    ],
    accent: '#22D3EE',
    bgTint: ['#0D212E', '#070B10'],
    spanLabel: '35.8 FT / 10.90 M',
    lengthLabel: '50.2 FT / 15.30 M'
  },
  {
    id: 'f15ex',
    name: 'F-15EX Eagle II',
    manufacturer: 'Boeing',
    origin: 'USA',
    generation: '4.5th',
    genLabel: '4.5TH GEN HEAVY',
    role: 'Air Superiority / Missile Truck',
    firstFlight: 2021,
    summary:
      'Built on an undefeated airframe lineage with digital fly-by-wire, a 29,500 lb payload capacity, and raw Mach 2.5 twin-engine velocity.',
    maxMach: 2.5,
    speedKt: 1434,
    speedKmh: 2655,
    supercruiseMach: 1.0,
    ceilingFt: 60000,
    ceilingM: 18288,
    rangeNm: 687,
    rangeKm: 1272,
    thrustWeight: 1.07,
    maxPayloadLb: 29500,
    maxPayloadKg: 13380,
    engines: '2 × GE F110-GE-129 (29,500 lbf each)',
    radar: 'AN/APG-82(V)1 AESA + EPAWSS EW Suite',
    scores: {
      speed: 99,
      supercruise: 55,
      stealth: 42,
      agility: 84,
      range: 88,
      payload: 99
    },
    systems: [
      'Eagle Passive Active Warning Survivability System (EPAWSS)',
      'Digital Fly-by-Wire unlocking outer-wing stations',
      'Large-area 10×19 in touchscreen cockpit displays',
      'Open Mission Systems architecture for hypersonic integration'
    ],
    armament: [
      '1 × 20 mm M61A1 Vulcan cannon (500 rds)',
      'Up to 12 × AIM-120 AMRAAM air-to-air missiles',
      'Outsized hypersonic & AGM-158 JASSM-ER standoff weapons',
      '29,500 lb total ordnance across 23 stations'
    ],
    accent: '#F59E0B',
    bgTint: ['#24170B', '#090B10'],
    spanLabel: '42.8 FT / 13.05 M',
    lengthLabel: '63.8 FT / 19.44 M'
  },
  {
    id: 'su57',
    name: 'Sukhoi Su-57',
    manufacturer: 'Sukhoi (UAC)',
    origin: 'Russia',
    generation: '5th',
    genLabel: '5TH GEN SUPERMANEUVERABLE',
    role: 'Multirole Air Superiority',
    firstFlight: 2010,
    summary:
      'Blends longitudinal stealth shaping and tandem internal bays with 3D thrust vectoring and multi-band radar arrays for extreme post-stall kinematics.',
    maxMach: 2.0,
    speedKt: 1150,
    speedKmh: 2130,
    supercruiseMach: 1.6,
    ceilingFt: 65600,
    ceilingM: 20000,
    rangeNm: 810,
    rangeKm: 1500,
    thrustWeight: 1.04,
    maxPayloadLb: 22000,
    maxPayloadKg: 10000,
    engines: '2 × Saturn AL-41F1 3D-TVC (33,000 lbf each)',
    radar: 'N036 Byelka multi-band X/L-band AESA',
    scores: {
      speed: 88,
      supercruise: 86,
      stealth: 82,
      agility: 98,
      range: 92,
      payload: 86
    },
    systems: [
      '3D thrust-vectoring nozzles + movable LEVCON surfaces',
      'Cheek-mounted X-band + wing-edge L-band radar arrays',
      '101KS Atoll electro-optical IRST & laser DIRCM',
      'Tandem centerline internal bays for long-range missiles'
    ],
    armament: [
      '1 × 30 mm Gryazev-Shipunov GSh-30-1 cannon',
      'R-77M & R-37M very-long-range air-to-air missiles',
      'Kh-59MK2 stealth cruise & Kh-58UShK anti-radiation',
      'Side-bay R-74M2 high-off-boresight IR missiles'
    ],
    accent: '#94A3B8',
    bgTint: ['#171E29', '#080A0E'],
    spanLabel: '46.3 FT / 14.10 M',
    lengthLabel: '65.9 FT / 20.10 M'
  },
  {
    id: 'f14',
    name: 'F-14D Super Tomcat',
    manufacturer: 'Grumman Aerospace',
    origin: 'USA',
    generation: '4th',
    genLabel: '4TH GEN LEGEND',
    role: 'Carrier Fleet Interceptor',
    firstFlight: 1970,
    summary:
      'An icon of naval aviation featuring computer-controlled variable-sweep wings, lifting-body fuselage, and long-range AWG-9/APG-71 radar.',
    maxMach: 2.34,
    speedKt: 1342,
    speedKmh: 2485,
    supercruiseMach: 0.95,
    ceilingFt: 53000,
    ceilingM: 16150,
    rangeNm: 500,
    rangeKm: 926,
    thrustWeight: 0.92,
    maxPayloadLb: 14500,
    maxPayloadKg: 6577,
    engines: '2 × GE F110-GE-400 (28,200 lbf each)',
    radar: 'AN/APG-71 Digital Radar + Dual IRST/TCS',
    scores: {
      speed: 95,
      supercruise: 48,
      stealth: 28,
      agility: 82,
      range: 84,
      payload: 70
    },
    systems: [
      'Automatic 20° to 68° variable-sweep wing geometry',
      'Wide-tunnel pancake fuselage generating 40–60% lift',
      'Two-seat Pilot + Radar Intercept Officer (RIO) crew',
      'Capable of tracking 24 targets & guiding 6 Phoenixes'
    ],
    armament: [
      '1 × 20 mm M61A1 Vulcan rotary cannon (675 rds)',
      'Up to 6 × AIM-54C Phoenix 100+ nmi missiles',
      'AIM-7 Sparrow / AIM-9 Sidewinder air-to-air load',
      'LANTIRN targeting pod + GBU-12/24 Paveway bombs'
    ],
    accent: '#FB923C',
    bgTint: ['#231510', '#07090E'],
    spanLabel: '64.1 FT SWEPT 38.2 FT',
    lengthLabel: '62.8 FT / 19.10 M'
  }
];

const GENERATIONS = [
  {
    id: 'gen1',
    era: '1944 — 1953',
    shortTitle: 'Gen 1 // Subsonic Jet Dawn',
    title: 'First Generation: Subsonic Turbojets',
    summary:
      'Early turbojet fighters replaced propellers at the close of WWII and clashed over Korea. Aerodynamics remained straight or gently swept, armed solely with machine guns and cannons.',
    pillars: [
      { k: 'PROPULSION', v: 'Centrifugal / early axial turbojets without afterburners' },
      { k: 'SPEED REGIME', v: 'Mach 0.75 – 0.90 high subsonic' },
      { k: 'AVIONICS', v: 'Optical gunsights, basic radio, early ranging radar' },
      { k: 'DOCTRINE', v: 'Visual-range gunfighting & energy tactics' }
    ],
    aircraft: ['Me 262', 'F-86 Sabre', 'MiG-15', 'Gloster Meteor']
  },
  {
    id: 'gen2',
    era: '1953 — 1960',
    shortTitle: 'Gen 2 // The Mach 2 Barrier',
    title: 'Second Generation: Supersonic Interceptors',
    summary:
      'Afterburning turbojets, area-ruled fuselages, and swept or delta wings pushed combat aircraft past Mach 2. Early heat-seeking and radar-guided missiles debuted alongside onboard search radars.',
    pillars: [
      { k: 'PROPULSION', v: 'Afterburning turbojets & shock-cone variable intakes' },
      { k: 'SPEED REGIME', v: 'Mach 1.5 – 2.2 supersonic sprint' },
      { k: 'AVIONICS', v: 'Monopulse search radar & early IR seekers' },
      { k: 'DOCTRINE', v: 'High-altitude bomber interception' }
    ],
    aircraft: ['F-104 Starfighter', 'MiG-21', 'English Electric Lightning', 'Mirage III']
  },
  {
    id: 'gen3',
    era: '1960 — 1975',
    shortTitle: 'Gen 3 // Multi-Role & BVR',
    title: 'Third Generation: Pulse-Doppler & Missiles',
    summary:
      'Look-down/shoot-down radars and semi-active radar-homing missiles promised Beyond-Visual-Range (BVR) combat, while real-world conflicts drove rapid improvements in maneuverability and gun pods.',
    pillars: [
      { k: 'PROPULSION', v: 'Early low-bypass turbofans & variable-geometry inlets' },
      { k: 'SPEED REGIME', v: 'Mach 2.0 – 2.4 heavy multirole' },
      { k: 'AVIONICS', v: 'Pulse-Doppler radar, RWR, early electro-optics' },
      { k: 'DOCTRINE', v: 'Beyond-Visual-Range interception + strike' }
    ],
    aircraft: ['F-4 Phantom II', 'MiG-23', 'Mirage F1', 'Saab 37 Viggen']
  },
  {
    id: 'gen4',
    era: '1975 — 2010+',
    shortTitle: 'Gen 4 & 4.5 // Fly-by-Wire & AESA',
    title: 'Fourth & 4.5 Generation: Energy & Agility',
    summary:
      'Relaxed static stability controlled by digital fly-by-wire, bubble canopies, HOTAS cockpits, and high-thrust turbofans created unmatched dogfighters. 4.5th-gen upgrades added AESA radars and RAM coatings.',
    pillars: [
      { k: 'PROPULSION', v: 'High-thrust turbofans (T/W > 1.0) & FADEC' },
      { k: 'AERODYNAMICS', v: 'Fly-by-wire, LERX, canards & swing wings' },
      { k: 'AVIONICS', v: 'AESA radar, helmet sights, digital EW suites' },
      { k: 'DOCTRINE', v: 'High-G energy agility + precision multirole' }
    ],
    aircraft: ['F-14 Tomcat', 'F-15EX Eagle II', 'F-16V', 'Dassault Rafale', 'Eurofighter Typhoon']
  },
  {
    id: 'gen5',
    era: '2005 — PRESENT',
    shortTitle: 'Gen 5 // Stealth & Sensor Fusion',
    title: 'Fifth Generation: Low Observability & Data Fusion',
    summary:
      'Designed from the keel up to defeat radar and infrared detection via faceted planforms, internal weapons bays, and radar-absorbent composites—fusing every sensor into a single tactical picture.',
    pillars: [
      { k: 'LOW OBSERVABLE', v: 'Aligned edges, S-duct inlets, internal bays' },
      { k: 'KINEMATICS', v: 'Dry supercruise & 2D/3D thrust vectoring' },
      { k: 'AVIONICS', v: 'LPI AESA, 360° IR EODAS, unified sensor fusion' },
      { k: 'DOCTRINE', v: 'First-look, first-shot, network quarterback' }
    ],
    aircraft: ['F-22 Raptor', 'F-35 Lightning II', 'Sukhoi Su-57', 'Chengdu J-20']
  },
  {
    id: 'gen6',
    era: '2030s HORIZON',
    shortTitle: 'Gen 6 // Loyal Wingman & Adaptive',
    title: 'Sixth Generation: Collaborative & Adaptive',
    summary:
      'Emerging programs combine broadband stealth, variable-cycle adaptive engines, directed-energy power budgets, and AI-enabled Collaborative Combat Aircraft (loyal wingmen) flying ahead of the manned node.',
    pillars: [
      { k: 'PROPULSION', v: 'Adaptive-cycle 3-stream turbofans for range & thermal sink' },
      { k: 'SURVIVABILITY', v: 'Tailless broadband stealth across RF & IR bands' },
      { k: 'TEAMING', v: 'Manned-unmanned teaming with autonomous CCA drones' },
      { k: 'DOCTRINE', v: 'Distributed kill webs across air, space & cyber' }
    ],
    aircraft: ['USAF NGAD / F-47', 'GCAP Tempest', 'FCAS SCAF']
  }
];

/* ==========================================================================
   State
   ========================================================================== */
const state = {
  unit: 'imperial', // 'imperial' | 'metric'
  filter: 'all',
  search: '',
  sort: 'speed',
  compareA: 'f22',
  compareB: 'rafale',
  activeGen: 'gen5'
};

/* ==========================================================================
   Bespoke Technical Blueprint SVG Generator (Zero broken images)
   ========================================================================== */
function getAirframePaths(id, variant) {
  switch (id) {
    case 'f22':
      return `
        <!-- F-22 Raptor planform: diamond trapezoidal wings, canted twin tails -->
        <path d="M160 22 L173 56 L184 94 L245 142 L245 162 L188 158 L190 176 L216 196 L214 208 L178 197 L172 204 L168 186 L152 186 L148 204 L142 197 L106 208 L104 196 L130 176 L132 158 L75 162 L75 142 L136 94 L147 56 Z"
          fill="url(#body-${id}-${variant})" stroke="#94A3B8" stroke-width="1.2" stroke-linejoin="round"/>
        <!-- Twin outward vertical tails -->
        <path d="M138 164 L123 196 L134 198 L146 168 Z" fill="#1E293B" stroke="#CBD5E1" stroke-width="0.9"/>
        <path d="M182 164 L197 196 L186 198 L174 168 Z" fill="#1E293B" stroke="#CBD5E1" stroke-width="0.9"/>
        <!-- Canopy -->
        <ellipse cx="160" cy="64" rx="6" ry="18" fill="#38BDF8" fill-opacity="0.45" stroke="#BAE6FD" stroke-width="0.9"/>
        <!-- Internal bay seam lines -->
        <rect x="148" y="102" width="24" height="44" rx="1" fill="none" stroke="rgba(148,163,184,0.3)" stroke-dasharray="3 2"/>
      `;
    case 'f35':
      return `
        <!-- F-35A Lightning II: single engine, clipped trapezoidal wings -->
        <path d="M160 26 L172 58 L184 96 L236 132 L236 156 L184 156 L184 172 L212 192 L210 204 L174 196 L169 205 L151 205 L146 196 L110 204 L108 192 L136 172 L136 156 L84 156 L84 132 L136 96 L148 58 Z"
          fill="url(#body-${id}-${variant})" stroke="#94A3B8" stroke-width="1.2" stroke-linejoin="round"/>
        <path d="M142 166 L128 196 L139 197 L150 170 Z" fill="#1E293B" stroke="#CBD5E1" stroke-width="0.9"/>
        <path d="M178 166 L192 196 L181 197 L170 170 Z" fill="#1E293B" stroke="#CBD5E1" stroke-width="0.9"/>
        <ellipse cx="160" cy="64" rx="6.5" ry="17" fill="#60A5FA" fill-opacity="0.45" stroke="#BAE6FD" stroke-width="0.9"/>
        <!-- Single central exhaust -->
        <circle cx="160" cy="204" r="7" fill="#0F172A" stroke="#60A5FA" stroke-width="1"/>
      `;
    case 'rafale':
      return `
        <!-- Dassault Rafale: close-coupled delta wing + forward canards -->
        <path d="M160 24 L169 62 L176 80 L205 94 L203 105 L178 103 L180 116 L238 168 L234 178 L178 175 L174 198 L165 198 L162 184 L158 184 L155 198 L146 198 L142 175 L86 178 L82 168 L140 116 L142 103 L117 105 L115 94 L144 80 L151 62 Z"
          fill="url(#body-${id}-${variant})" stroke="#94A3B8" stroke-width="1.2" stroke-linejoin="round"/>
        <!-- Single centerline vertical fin -->
        <line x1="160" y1="142" x2="160" y2="196" stroke="#E2E8F0" stroke-width="2.2"/>
        <!-- IFR Probe & Canopy -->
        <ellipse cx="160" cy="64" rx="5.5" ry="17" fill="#22D3EE" fill-opacity="0.45" stroke="#A5F3FC" stroke-width="0.9"/>
        <line x1="167" y1="45" x2="173" y2="34" stroke="#94A3B8" stroke-width="1"/>
      `;
    case 'f15ex':
      return `
        <!-- F-15EX Eagle II: twin vertical tails, square intakes, cropped delta -->
        <path d="M160 20 L170 58 L184 78 L188 100 L246 144 L246 164 L186 164 L186 176 L216 192 L214 206 L178 198 L176 206 L165 206 L163 190 L157 190 L155 206 L144 206 L142 198 L106 206 L104 192 L134 176 L134 164 L74 164 L74 144 L132 100 L136 78 L150 58 Z"
          fill="url(#body-${id}-${variant})" stroke="#94A3B8" stroke-width="1.2" stroke-linejoin="round"/>
        <!-- Upright twin tails -->
        <line x1="144" y1="160" x2="144" y2="198" stroke="#F59E0B" stroke-width="2"/>
        <line x1="176" y1="160" x2="176" y2="198" stroke="#F59E0B" stroke-width="2"/>
        <ellipse cx="160" cy="58" rx="6" ry="20" fill="#F59E0B" fill-opacity="0.38" stroke="#FDE68A" stroke-width="0.9"/>
      `;
    case 'su57':
      return `
        <!-- Sukhoi Su-57: wide blended LERX, wide-spaced twin nacelles -->
        <path d="M160 20 L171 54 L192 84 L248 140 L246 162 L192 162 L192 178 L220 194 L218 206 L186 198 L182 206 L170 206 L166 184 L154 184 L150 206 L138 206 L134 198 L102 206 L100 194 L128 178 L128 162 L74 162 L72 140 L128 84 L149 54 Z"
          fill="url(#body-${id}-${variant})" stroke="#CBD5E1" stroke-width="1.2" stroke-linejoin="round"/>
        <!-- Splinter geometric camo overlay -->
        <polygon points="160,65 190,115 160,152 130,115" fill="rgba(148,163,184,0.12)" stroke="rgba(148,163,184,0.28)" stroke-width="0.7"/>
        <!-- Wide canted tails -->
        <path d="M135 165 L120 196 L132 197 L143 168 Z" fill="#1E293B" stroke="#94A3B8" stroke-width="0.9"/>
        <path d="M185 165 L200 196 L188 197 L177 168 Z" fill="#1E293B" stroke="#94A3B8" stroke-width="0.9"/>
        <ellipse cx="160" cy="58" rx="6" ry="18" fill="#38BDF8" fill-opacity="0.4" stroke="#E2E8F0" stroke-width="0.9"/>
      `;
    case 'f14':
    default:
      return `
        <!-- F-14D Tomcat: variable-sweep wing arcs & swept combat configuration -->
        <path d="M114 96 A 75 75 0 0 0 70 156" fill="none" stroke="rgba(251, 146, 60, 0.25)" stroke-dasharray="3 3" stroke-width="1"/>
        <path d="M206 96 A 75 75 0 0 1 250 156" fill="none" stroke="rgba(251, 146, 60, 0.25)" stroke-dasharray="3 3" stroke-width="1"/>
        <path d="M160 22 L170 58 L188 86 L236 168 L224 176 L184 134 L184 170 L216 190 L214 204 L180 196 L178 206 L166 206 L164 188 L156 188 L154 206 L142 206 L140 196 L106 204 L104 190 L136 170 L136 134 L96 176 L84 168 L132 86 L150 58 Z"
          fill="url(#body-${id}-${variant})" stroke="#94A3B8" stroke-width="1.2" stroke-linejoin="round"/>
        <line x1="143" y1="164" x2="143" y2="200" stroke="#FB923C" stroke-width="2"/>
        <line x1="177" y1="164" x2="177" y2="200" stroke="#FB923C" stroke-width="2"/>
        <ellipse cx="160" cy="60" rx="6" ry="20" fill="#FB923C" fill-opacity="0.38" stroke="#FED7AA" stroke-width="0.9"/>
      `;
  }
}

function buildJetBlueprintSvg(jet, variant = 'card') {
  const viewH = variant === 'modal' ? 230 : 220;
  return `
    <svg viewBox="0 0 320 ${viewH}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-label="${jet.name} technical blueprint">
      <defs>
        <radialGradient id="bg-${jet.id}-${variant}" cx="50%" cy="46%" r="65%">
          <stop offset="0%" stop-color="${jet.bgTint[0]}"/>
          <stop offset="100%" stop-color="${jet.bgTint[1]}"/>
        </radialGradient>
        <linearGradient id="body-${jet.id}-${variant}" x1="80" y1="20" x2="240" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#334155"/>
          <stop offset="55%" stop-color="#1E293B"/>
          <stop offset="100%" stop-color="#0F172A"/>
        </linearGradient>
        <linearGradient id="exhaust-${jet.id}-${variant}" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="${jet.accent}" stop-opacity="0.65"/>
          <stop offset="100%" stop-color="${jet.accent}" stop-opacity="0"/>
        </linearGradient>
      </defs>

      <rect width="320" height="${viewH}" fill="url(#bg-${jet.id}-${variant})"/>

      <!-- Engineering radar rings & crosshairs -->
      <g stroke="rgba(148,163,184,0.1)" fill="none" stroke-width="0.8">
        <circle cx="160" cy="112" r="46"/>
        <circle cx="160" cy="112" r="82" stroke-dasharray="4 4"/>
        <circle cx="160" cy="112" r="122"/>
        <line x1="160" y1="8" x2="160" y2="${viewH - 8}"/>
        <line x1="18" y1="112" x2="302" y2="112"/>
      </g>

      <!-- Subtle afterburner / contrail lines -->
      <rect x="148" y="200" width="24" height="32" fill="url(#exhaust-${jet.id}-${variant})" opacity="0.55"/>
      <line x1="76" y1="160" x2="76" y2="225" stroke="rgba(226,232,240,0.14)" stroke-width="1"/>
      <line x1="244" y1="160" x2="244" y2="225" stroke="rgba(226,232,240,0.14)" stroke-width="1"/>

      <!-- Airframe planform -->
      <g transform="translate(0, -4)">
        ${getAirframePaths(jet.id, variant)}
      </g>

      <!-- Callout dimensions -->
      <text x="16" y="${viewH - 14}" fill="rgba(148,163,184,0.55)" font-family="JetBrains Mono, monospace" font-size="7.5" letter-spacing="1.2">
        SPAN ${jet.spanLabel}
      </text>
      <text x="304" y="${viewH - 14}" text-anchor="end" fill="${jet.accent}" fill-opacity="0.7" font-family="JetBrains Mono, monospace" font-size="7.5" letter-spacing="1.2">
        LEN ${jet.lengthLabel}
      </text>
    </svg>
  `;
}

/* ==========================================================================
   Hero Animated Twilight Starfield & Cloudscape Canvas
   ========================================================================== */
function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let stars = [];
  let clouds = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars = Array.from({ length: 75 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h * 0.65,
      r: Math.random() * 1.4 + 0.3,
      a: Math.random() * 0.6 + 0.2
    }));

    clouds = Array.from({ length: 14 }, (_, i) => ({
      x: (i / 14) * w * 1.2,
      y: h * (0.64 + Math.random() * 0.28),
      rx: 180 + Math.random() * 240,
      ry: 32 + Math.random() * 44,
      speed: 0.25 + Math.random() * 0.35,
      alpha: 0.04 + Math.random() * 0.07
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);

    // High-altitude twilight horizon glow
    const horizon = ctx.createLinearGradient(0, 0, 0, h);
    horizon.addColorStop(0, '#06090F');
    horizon.addColorStop(0.58, '#0D1726');
    horizon.addColorStop(0.84, '#1B2538');
    horizon.addColorStop(1, '#07090D');
    ctx.fillStyle = horizon;
    ctx.fillRect(0, 0, w, h);

    // Subtle warm sunset sliver on the far right horizon
    const amberGlow = ctx.createRadialGradient(w * 0.78, h * 0.78, 10, w * 0.78, h * 0.78, w * 0.45);
    amberGlow.addColorStop(0, 'rgba(245, 158, 11, 0.16)');
    amberGlow.addColorStop(0.5, 'rgba(56, 189, 248, 0.06)');
    amberGlow.addColorStop(1, 'rgba(7, 9, 13, 0)');
    ctx.fillStyle = amberGlow;
    ctx.fillRect(0, 0, w, h);

    // Stars
    for (const s of stars) {
      ctx.fillStyle = `rgba(226, 232, 240, ${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Drifting lower cloud deck
    for (const c of clouds) {
      c.x -= c.speed;
      if (c.x + c.rx < -40) c.x = w + c.rx;

      const grad = ctx.createRadialGradient(c.x, c.y, 4, c.x, c.y, c.rx);
      grad.addColorStop(0, `rgba(148, 163, 184, ${c.alpha})`);
      grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, c.rx, c.ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  resize();
  window.addEventListener('resize', resize);
  requestAnimationFrame(frame);
}

/* ==========================================================================
   Formatting Helpers (Imperial / Metric)
   ========================================================================== */
function formatSpeed(jet) {
  return state.unit === 'imperial'
    ? `Mach ${jet.maxMach.toFixed(2)} (${jet.speedKt.toLocaleString()} kt)`
    : `Mach ${jet.maxMach.toFixed(2)} (${jet.speedKmh.toLocaleString()} km/h)`;
}

function formatCeiling(jet) {
  return state.unit === 'imperial'
    ? `${jet.ceilingFt.toLocaleString()} ft`
    : `${jet.ceilingM.toLocaleString()} m`;
}

function formatRange(jet) {
  return state.unit === 'imperial'
    ? `${jet.rangeNm.toLocaleString()} nmi`
    : `${jet.rangeKm.toLocaleString()} km`;
}

function formatPayload(jet) {
  return state.unit === 'imperial'
    ? `${jet.maxPayloadLb.toLocaleString()} lb`
    : `${jet.maxPayloadKg.toLocaleString()} kg`;
}

/* ==========================================================================
   Render Fleet Hangar
   ========================================================================== */
function getFilteredFleet() {
  const q = state.search.trim().toLowerCase();
  const list = AIRCRAFT.filter((jet) => {
    const matchGen = state.filter === 'all' || jet.generation === state.filter;
    const matchQuery =
      !q ||
      jet.name.toLowerCase().includes(q) ||
      jet.role.toLowerCase().includes(q) ||
      jet.origin.toLowerCase().includes(q) ||
      jet.manufacturer.toLowerCase().includes(q);
    return matchGen && matchQuery;
  });

  list.sort((a, b) => {
    if (state.sort === 'speed') return b.maxMach - a.maxMach;
    if (state.sort === 'ceiling') return b.ceilingFt - a.ceilingFt;
    if (state.sort === 'range') return b.rangeNm - a.rangeNm;
    if (state.sort === 'thrust') return b.thrustWeight - a.thrustWeight;
    return 0;
  });

  return list;
}

function renderFleet() {
  const grid = document.getElementById('fleetGrid');
  const empty = document.getElementById('fleetEmpty');
  const jets = getFilteredFleet();

  if (jets.length === 0) {
    grid.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  grid.innerHTML = jets
    .map((jet) => {
      const isAlpha = state.compareA === jet.id;
      const isBravo = state.compareB === jet.id;
      const compareLabel = isAlpha ? 'IN ALPHA' : isBravo ? 'IN BRAVO' : '+ COMPARE';
      const selectedClass = isAlpha || isBravo ? 'selected' : '';

      return `
        <article class="jet-card" data-id="${jet.id}">
          <div class="jet-media">
            ${buildJetBlueprintSvg(jet, 'card')}
            <div class="jet-media-overlay"></div>
            <div class="jet-badges">
              <span class="badge-gen">${jet.genLabel}</span>
              <span class="badge-origin">${jet.origin}</span>
            </div>
          </div>

          <div class="jet-body">
            <div class="jet-meta">${jet.manufacturer} // ${jet.role}</div>
            <h3 class="jet-name">${jet.name}</h3>
            <p class="jet-summary">${jet.summary}</p>

            <div class="jet-metrics">
              <div class="metric-cell">
                <span class="metric-k">MAX SPEED</span>
                <span class="metric-v">M ${jet.maxMach.toFixed(2)}</span>
              </div>
              <div class="metric-cell">
                <span class="metric-k">COMBAT RADIUS</span>
                <span class="metric-v">${formatRange(jet)}</span>
              </div>
              <div class="metric-cell">
                <span class="metric-k">T/W RATIO</span>
                <span class="metric-v">${jet.thrustWeight.toFixed(2)}</span>
              </div>
            </div>

            <div class="jet-actions">
              <button type="button" class="btn-card" data-action="inspect" data-id="${jet.id}">Inspect Dossier</button>
              <button type="button" class="btn-compare ${selectedClass}" data-action="stage" data-id="${jet.id}">${compareLabel}</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ==========================================================================
   Tactical Dossier Modal
   ========================================================================== */
function openDossier(id) {
  const jet = AIRCRAFT.find((j) => j.id === id);
  if (!jet) return;

  const modal = document.getElementById('dossierModal');
  const content = document.getElementById('dossierContent');

  content.innerHTML = `
    <div class="dossier-hero">
      ${buildJetBlueprintSvg(jet, 'modal')}
      <div class="dossier-hero-scrim"></div>
    </div>
    <div class="dossier-body">
      <div class="dossier-kicker">${jet.genLabel} // ${jet.origin} // FIRST FLIGHT ${jet.firstFlight}</div>
      <h2 class="dossier-title" id="dossierTitle">${jet.name}</h2>
      <p class="dossier-desc">${jet.summary}</p>

      <div class="dossier-grid">
        <div class="dossier-spec">
          <div class="dossier-spec-k">MAXIMUM VELOCITY</div>
          <div class="dossier-spec-v">${formatSpeed(jet)}</div>
        </div>
        <div class="dossier-spec">
          <div class="dossier-spec-k">SERVICE CEILING</div>
          <div class="dossier-spec-v">${formatCeiling(jet)}</div>
        </div>
        <div class="dossier-spec">
          <div class="dossier-spec-k">COMBAT RADIUS</div>
          <div class="dossier-spec-v">${formatRange(jet)}</div>
        </div>
        <div class="dossier-spec">
          <div class="dossier-spec-k">POWERPLANT</div>
          <div class="dossier-spec-v">${jet.engines}</div>
        </div>
        <div class="dossier-spec">
          <div class="dossier-spec-k">PRIMARY RADAR</div>
          <div class="dossier-spec-v">${jet.radar}</div>
        </div>
        <div class="dossier-spec">
          <div class="dossier-spec-k">MAX ORDNANCE PAYLOAD</div>
          <div class="dossier-spec-v">${formatPayload(jet)}</div>
        </div>
      </div>

      <div class="dossier-systems">
        <div class="dossier-box">
          <h4>AVIONICS &amp; AIRFRAME TECH</h4>
          <ul>${jet.systems.map((s) => `<li>${s}</li>`).join('')}</ul>
        </div>
        <div class="dossier-box">
          <h4>WEAPONS ARCHITECTURE</h4>
          <ul>${jet.armament.map((w) => `<li>${w}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeDossier() {
  const modal = document.getElementById('dossierModal');
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

/* ==========================================================================
   Tactical Comparator & SVG Radar Envelope
   ========================================================================== */
function populateCompareSelects() {
  const selA = document.getElementById('compareSelectA');
  const selB = document.getElementById('compareSelectB');
  const optionsHtml = AIRCRAFT.map((j) => `<option value="${j.id}">${j.name} (${j.genLabel})</option>`).join('');
  selA.innerHTML = optionsHtml;
  selB.innerHTML = optionsHtml;
  selA.value = state.compareA;
  selB.value = state.compareB;
}

function renderRadarChart(jetA, jetB) {
  const svg = document.getElementById('radarChart');
  const axes = [
    { key: 'speed', label: 'TOP SPEED' },
    { key: 'supercruise', label: 'SUPERCRUISE' },
    { key: 'stealth', label: 'STEALTH' },
    { key: 'agility', label: 'AGILITY' },
    { key: 'range', label: 'RANGE' },
    { key: 'payload', label: 'PAYLOAD' }
  ];

  const cx = 190;
  const cy = 170;
  const maxR = 112;
  const rings = [25, 50, 75, 100];

  const pointAt = (idx, pct) => {
    const angle = (Math.PI * 2 * idx) / axes.length - Math.PI / 2;
    const r = (pct / 100) * maxR;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  };

  const ringPolys = rings
    .map((pct) => {
      const pts = axes.map((_, i) => pointAt(i, pct).map((n) => n.toFixed(1)).join(',')).join(' ');
      return `<polygon points="${pts}" fill="none" stroke="rgba(148,163,184,0.16)" stroke-width="1"/>`;
    })
    .join('');

  const axisLines = axes
    .map((ax, i) => {
      const [x2, y2] = pointAt(i, 100);
      const [lx, ly] = pointAt(i, 122);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" dominant-baseline="middle"
          fill="#94A3B8" font-family="JetBrains Mono, monospace" font-size="9.5" letter-spacing="0.8">${ax.label}</text>
      `;
    })
    .join('');

  const polyFor = (jet, stroke, fill) => {
    const pts = axes
      .map((ax, i) => pointAt(i, jet.scores[ax.key]).map((n) => n.toFixed(1)).join(','))
      .join(' ');
    return `<polygon points="${pts}" fill="${fill}" stroke="${stroke}" stroke-width="2" stroke-linejoin="round"/>`;
  };

  svg.innerHTML = `
    ${ringPolys}
    ${axisLines}
    ${polyFor(jetA, '#38BDF8', 'rgba(56, 189, 248, 0.22)')}
    ${polyFor(jetB, '#F59E0B', 'rgba(245, 158, 11, 0.20)')}
  `;
}

function renderCompare() {
  const jetA = AIRCRAFT.find((j) => j.id === state.compareA) || AIRCRAFT[0];
  const jetB = AIRCRAFT.find((j) => j.id === state.compareB) || AIRCRAFT[2];

  document.getElementById('legendNameA').textContent = jetA.name;
  document.getElementById('legendNameB').textContent = jetB.name;
  renderRadarChart(jetA, jetB);

  const metrics = [
    {
      label: 'Maximum Speed',
      aVal: `M ${jetA.maxMach.toFixed(2)}`,
      bVal: `M ${jetB.maxMach.toFixed(2)}`,
      aPct: (jetA.maxMach / 2.6) * 100,
      bPct: (jetB.maxMach / 2.6) * 100
    },
    {
      label: 'Service Ceiling',
      aVal: formatCeiling(jetA),
      bVal: formatCeiling(jetB),
      aPct: (jetA.ceilingFt / 68000) * 100,
      bPct: (jetB.ceilingFt / 68000) * 100
    },
    {
      label: 'Combat Radius',
      aVal: formatRange(jetA),
      bVal: formatRange(jetB),
      aPct: (jetA.rangeNm / 1100) * 100,
      bPct: (jetB.rangeNm / 1100) * 100
    },
    {
      label: 'Thrust-to-Weight Ratio',
      aVal: jetA.thrustWeight.toFixed(2),
      bVal: jetB.thrustWeight.toFixed(2),
      aPct: (jetA.thrustWeight / 1.15) * 100,
      bPct: (jetB.thrustWeight / 1.15) * 100
    },
    {
      label: 'Maximum Ordnance Payload',
      aVal: formatPayload(jetA),
      bVal: formatPayload(jetB),
      aPct: (jetA.maxPayloadLb / 31000) * 100,
      bPct: (jetB.maxPayloadLb / 31000) * 100
    },
    {
      label: 'Low-Observable Stealth Index',
      aVal: `${jetA.scores.stealth}/100`,
      bVal: `${jetB.scores.stealth}/100`,
      aPct: jetA.scores.stealth,
      bPct: jetB.scores.stealth
    }
  ];

  const container = document.getElementById('compareMetrics');
  container.innerHTML = metrics
    .map(
      (m) => `
      <div class="bar-row">
        <div class="bar-header">
          <span class="bar-label">${m.label}</span>
          <div class="bar-values">
            <span class="val-a">${m.aVal}</span>
            <span class="val-b">${m.bVal}</span>
          </div>
        </div>
        <div class="bar-tracks">
          <div class="track"><div class="fill-a" style="width:${Math.min(100, m.aPct).toFixed(1)}%"></div></div>
          <div class="track"><div class="fill-b" style="width:${Math.min(100, m.bPct).toFixed(1)}%"></div></div>
        </div>
      </div>
    `
    )
    .join('');
}

/* ==========================================================================
   Generations Timeline
   ========================================================================== */
function renderGenerations() {
  const tabsEl = document.getElementById('genTabs');
  const panelEl = document.getElementById('genPanel');

  tabsEl.innerHTML = GENERATIONS.map(
    (g) => `
      <button type="button" class="gen-tab ${g.id === state.activeGen ? 'active' : ''}" data-gen="${g.id}" role="tab">
        <span class="gen-tab-era">${g.era}</span>
        <span class="gen-tab-title">${g.shortTitle}</span>
      </button>
    `
  ).join('');

  const active = GENERATIONS.find((g) => g.id === state.activeGen) || GENERATIONS[4];
  panelEl.innerHTML = `
    <div class="gen-panel-era">${active.era}</div>
    <h3 class="gen-panel-title">${active.title}</h3>
    <p class="gen-panel-summary">${active.summary}</p>
    <div class="gen-pillars">
      ${active.pillars
        .map(
          (p) => `
          <div class="gen-pillar">
            <div class="gen-pillar-k">${p.k}</div>
            <div class="gen-pillar-v">${p.v}</div>
          </div>
        `
        )
        .join('')}
    </div>
    <div class="gen-aircraft-list">
      <span class="gen-aircraft-label">DEFINING AIRFRAMES:</span>
      ${active.aircraft.map((a) => `<span class="gen-chip">${a}</span>`).join('')}
    </div>
  `;
}

/* ==========================================================================
   Mach Physics & Shockwave Simulator
   ========================================================================== */
function initSimulator() {
  const slider = document.getElementById('machSlider');
  const airflowGroup = document.getElementById('airflowLines');

  // Populate subtle airflow streamlines
  airflowGroup.innerHTML = [48, 86, 124, 196, 234, 272]
    .map((y) => `<line x1="20" y1="${y}" x2="740" y2="${y}" />`)
    .join('');

  function updateMach(machVal) {
    const M = parseFloat(machVal);
    document.getElementById('simMachReadout').textContent = `M ${M.toFixed(2)}`;

    // Speed of sound at 36,000 ft (~216.65 K): 573.6 knots / 1062 km/h
    const tasKt = Math.round(M * 574);
    const tasKmh = Math.round(M * 1062);
    document.getElementById('simTas').textContent =
      state.unit === 'imperial' ? `${tasKt.toLocaleString()} KT` : `${tasKmh.toLocaleString()} KM/H`;

    // Stagnation skin temp at 36,000 ft (ambient -56.5°C): T0 = Ta * (1 + 0.2 * M^2 * recovery)
    const tempC = Math.round(216.65 * (1 + 0.175 * M * M) - 273.15);
    const tempF = Math.round((tempC * 9) / 5 + 32);
    document.getElementById('simTemp').textContent =
      state.unit === 'imperial' ? `${tempF}°F` : `${tempC}°C`;

    // Mach cone angle: sin(mu) = 1 / M
    const coneEl = document.getElementById('simConeAngle');
    const shockGroup = document.getElementById('shockConeGroup');
    const vaporCone = document.getElementById('vaporCone');
    const shockTop = document.getElementById('shockTop');
    const shockBot = document.getElementById('shockBot');
    const tailTop = document.getElementById('tailTop');
    const tailBot = document.getElementById('tailBot');

    if (M >= 1.0) {
      const muRad = Math.asin(1 / M);
      const muDeg = (muRad * 180) / Math.PI;
      coneEl.textContent = `${muDeg.toFixed(1)}°`;
      shockGroup.setAttribute('opacity', Math.min(1, (M - 0.96) * 4).toFixed(2));

      const dx = 470;
      const dy = Math.tan(muRad) * dx;
      shockTop.setAttribute('y2', (160 - Math.min(155, dy)).toFixed(1));
      shockBot.setAttribute('y2', (160 + Math.min(155, dy)).toFixed(1));

      const tdx = 260;
      const tdy = Math.tan(muRad) * tdx;
      tailTop.setAttribute('y2', (160 - Math.min(148, tdy)).toFixed(1));
      tailBot.setAttribute('y2', (160 + Math.min(148, tdy)).toFixed(1));
    } else {
      coneEl.textContent = 'SUBSONIC (NONE)';
      shockGroup.setAttribute('opacity', '0');
    }

    // Vapor cone peak around Mach 0.96 - 1.08
    const vaporOpacity = Math.max(0, 1 - Math.abs(M - 1.01) / 0.14);
    vaporCone.setAttribute('opacity', (vaporOpacity * 0.9).toFixed(2));

    // Nose thermal glow above Mach 1.8
    const heatOpacity = Math.max(0, (M - 1.65) / 0.75);
    document.getElementById('noseHeat').setAttribute('opacity', (heatOpacity * 0.45).toFixed(2));

    // Afterburner plume & shock diamonds
    const plume = document.getElementById('afterburnerPlume');
    const plumeOuter = document.getElementById('plumeOuter');
    const diamonds = document.getElementById('shockDiamonds');
    const plumeLen = M < 1.2 ? 75 + M * 45 : M < 1.85 ? 110 + (M - 1.2) * 55 : 175 + (M - 1.85) * 170;
    const plumeHalfH = M > 1.85 ? 14 : 9;
    plumeOuter.setAttribute('points', `462,${160 - plumeHalfH} ${462 + plumeLen},160 462,${160 + plumeHalfH}`);
    plume.setAttribute('opacity', M > 1.85 ? '0.96' : M > 1.3 ? '0.55' : '0.32');

    if (M > 1.7) {
      const count = M > 2.0 ? 4 : 3;
      diamonds.innerHTML = Array.from({ length: count }, (_, i) => {
        const x = 482 + i * 32;
        const s = 9 - i * 1.4;
        return `<polygon points="${x},${160 - s * 0.45} ${x + s},160 ${x},${160 + s * 0.45} ${x - s * 0.7},160" fill="#E0F2FE" opacity="${(0.9 - i * 0.18).toFixed(2)}"/>`;
      }).join('');
    } else {
      diamonds.innerHTML = '';
    }

    // Regime descriptions
    const badge = document.getElementById('simRegimeBadge');
    const prop = document.getElementById('simPropulsion');
    const notes = document.getElementById('simNotes');

    if (M < 0.85) {
      badge.textContent = 'SUBSONIC CRUISE // CLEAN FLOW';
      prop.textContent = 'DRY CRUISE (68% RPM)';
      notes.textContent =
        'Airflow remains smooth and compressible pressure waves travel ahead of the nose, allowing air molecules to part cleanly before the leading edge arrives.';
    } else if (M <= 1.15) {
      badge.textContent = 'TRANSONIC // VAPOR CONE';
      prop.textContent = 'MILITARY POWER (100%)';
      notes.textContent =
        'Near Mach 1.0, local airflow accelerates past the speed of sound across the upper wing, creating a sharp pressure drop that condenses ambient moisture into a visible Prandtl-Glauert vapor cone.';
    } else if (M <= 1.85) {
      badge.textContent = 'SUPERSONIC // DRY SUPERCRUISE';
      prop.textContent = 'SUPERCRUISE (DRY)';
      notes.textContent =
        'Oblique shockwaves anchor cleanly to the nose and leading edges. Fifth-generation engines like the F119 sustain supersonic flight without lighting fuel-hungry afterburners.';
    } else {
      badge.textContent = 'HIGH-MACH INTERCEPT // AFTERBURNER';
      prop.textContent = 'MAX REHEAT // SHOCK DIAMONDS';
      notes.textContent =
        'Full afterburner injects raw fuel into the exhaust stream, generating visible Mach shock diamonds while friction raises titanium and composite leading-edge temperatures sharply.';
    }

    // Sync active preset button highlight
    document.querySelectorAll('.preset-btn').forEach((btn) => {
      const target = parseFloat(btn.dataset.mach);
      btn.classList.toggle('active', Math.abs(target - M) < 0.03);
    });
  }

  slider.addEventListener('input', (e) => updateMach(e.target.value));
  document.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      slider.value = btn.dataset.mach;
      updateMach(btn.dataset.mach);
    });
  });

  // Expose refresh for unit toggling
  window.__refreshMachSim = () => updateMach(slider.value);
  updateMach(slider.value);
}

/* ==========================================================================
   Global Event Bindings & Bootstrap
   ========================================================================== */
function updateHeroUnitText() {
  document.querySelectorAll('[data-imperial][data-metric]').forEach((el) => {
    el.textContent = state.unit === 'imperial' ? el.dataset.imperial : el.dataset.metric;
  });
}

function initEvents() {
  // Unit toggle
  document.querySelectorAll('.unit-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.unit = btn.dataset.unit;
      document.querySelectorAll('.unit-btn').forEach((b) => b.classList.toggle('active', b === btn));
      updateHeroUnitText();
      renderFleet();
      renderCompare();
      if (window.__refreshMachSim) window.__refreshMachSim();
    });
  });

  // Generation filter chips
  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.filter = chip.dataset.filter;
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderFleet();
    });
  });

  // Search & Sort
  document.getElementById('fleetSearch').addEventListener('input', (e) => {
    state.search = e.target.value;
    renderFleet();
  });

  document.getElementById('fleetSort').addEventListener('change', (e) => {
    state.sort = e.target.value;
    renderFleet();
  });

  // Fleet Card actions (Inspect / Compare Stage)
  document.getElementById('fleetGrid').addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;

    if (action === 'inspect') {
      openDossier(id);
    } else if (action === 'stage') {
      if (state.compareA !== id && state.compareB !== id) {
        state.compareB = state.compareA;
        state.compareA = id;
        document.getElementById('compareSelectA').value = state.compareA;
        document.getElementById('compareSelectB').value = state.compareB;
        renderFleet();
        renderCompare();
      }
      document.getElementById('compare').scrollIntoView({ behavior: 'smooth' });
    }
  });

  // Comparator selects
  document.getElementById('compareSelectA').addEventListener('change', (e) => {
    state.compareA = e.target.value;
    renderFleet();
    renderCompare();
  });

  document.getElementById('compareSelectB').addEventListener('change', (e) => {
    state.compareB = e.target.value;
    renderFleet();
    renderCompare();
  });

  // Generations tabs
  document.getElementById('genTabs').addEventListener('click', (e) => {
    const tab = e.target.closest('.gen-tab');
    if (!tab) return;
    state.activeGen = tab.dataset.gen;
    renderGenerations();
  });

  // Modal close
  document.getElementById('dossierClose').addEventListener('click', closeDossier);
  document.getElementById('dossierModal').addEventListener('click', (e) => {
    if (e.target.id === 'dossierModal') closeDossier();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDossier();
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeroCanvas();
  populateCompareSelects();
  renderFleet();
  renderCompare();
  renderGenerations();
  initSimulator();
  initEvents();
});

import { useState } from "react";

// ─────────────────────────────────────────────────────────────────────────────
// RECURRING TASK TEMPLATES
// ─────────────────────────────────────────────────────────────────────────────

const BASE_TASKS = [
  { name: "Fertilize Turf", freq: "Every 6 weeks", next: "Mar 22" },
  { name: "Pre-Emergent Weed Spray", freq: "Twice a year", next: "Apr 1" },
  { name: "Post-Emergent Spot Spray", freq: "As needed", next: "Ongoing" },
  { name: "Shrub Trimming", freq: "Monthly", next: "Mar 15" },
  { name: "Tree Inspection & Trimming", freq: "Every 3 months", next: "May 10" },
  { name: "Mulch Refresh", freq: "Twice a year", next: "Apr 5" },
];

const LOT_TASKS = [
  { name: "Island Weed Control", freq: "Monthly", next: "Mar 12" },
  { name: "Tree Trimming in Islands", freq: "Every 3 months", next: "May 1" },
  { name: "Mulch Parking Islands", freq: "Twice a year", next: "Apr 5" },
  { name: "Edge Curb Lines", freq: "Monthly", next: "Mar 20" },
];

// ─────────────────────────────────────────────────────────────────────────────
// ZONE DATA
// ─────────────────────────────────────────────────────────────────────────────

const ZONE_DATA = {
  A: {
    label: "Building A",
    schedule: [
      { time: "6:00 AM", task: "Blow off sidewalks and front entrance" },
      { time: "7:30 AM", task: "Check irrigation heads around the building perimeter" },
      { time: "10:00 AM", task: "Hand-pull weeds in flower beds" },
      { time: "2:00 PM", task: "Walk the lawn — look for thin or bare spots" },
    ],
    alerts: [
      { type: "disease", msg: "Brown patch fungus spotted near the east bed. Skip overhead watering in this area." },
      { type: "rain", msg: "1.5\" of rain this week — hold off on irrigation and check for puddles or standing water." },
    ],
    tasks: BASE_TASKS,
  },
  B: {
    label: "Building B — Health Science",
    schedule: [
      { time: "6:00 AM", task: "Blow all walkways and building entries" },
      { time: "8:00 AM", task: "Edge turf along main sidewalks" },
      { time: "11:00 AM", task: "Spray weeds in beds with backpack sprayer" },
      { time: "1:00 PM", task: "Clear and inspect drain inlets near south parking" },
    ],
    alerts: [
      { type: "rain", msg: "Rain Thursday — drain inlets near south entrance may back up. Check them before the storm." },
    ],
    tasks: BASE_TASKS,
  },
  C: {
    label: "Building C",
    schedule: [
      { time: "6:00 AM", task: "Blow walkways to main entrance" },
      { time: "9:00 AM", task: "Trim shrubs along the building foundation" },
      { time: "12:00 PM", task: "Check irrigation — look for broken or clogged heads" },
    ],
    alerts: [],
    tasks: BASE_TASKS,
  },
  D: {
    label: "Building D",
    schedule: [
      { time: "6:00 AM", task: "Clear debris from courtyard and walkways" },
      { time: "9:00 AM", task: "Weed flower beds near main entrance" },
      { time: "2:00 PM", task: "Mow turf strip on north side" },
    ],
    alerts: [
      { type: "disease", msg: "Powdery mildew found on crape myrtles near north face. Hold off fertilizing this area." },
    ],
    tasks: BASE_TASKS,
  },
  E: {
    label: "Building E",
    schedule: [
      { time: "6:00 AM", task: "Blow off entrance and courtyard" },
      { time: "10:00 AM", task: "Refresh mulch in beds if looking thin" },
      { time: "1:00 PM", task: "Pull weeds and check for fire ant mounds" },
    ],
    alerts: [
      { type: "pest", msg: "Fire ant mounds reported near east entrance. Treat with granular fire ant bait today." },
    ],
    tasks: BASE_TASKS,
  },
  F: {
    label: "Building F",
    schedule: [
      { time: "6:00 AM", task: "Blow walkways and loading area clean" },
      { time: "9:00 AM", task: "Edge turf along south sidewalk" },
      { time: "12:00 PM", task: "Hand-water trees if no rain — check soil first" },
    ],
    alerts: [],
    tasks: BASE_TASKS,
  },
  G: {
    label: "Building G",
    schedule: [
      { time: "6:00 AM", task: "Blow parking lot islands and walkways" },
      { time: "8:30 AM", task: "Check and clear rain gutters near planters" },
      { time: "11:00 AM", task: "Spot-spray weeds in turf areas" },
    ],
    alerts: [
      { type: "rain", msg: "Soil still wet from last week. Do NOT irrigate — stick a screwdriver in the ground to check moisture first." },
    ],
    tasks: BASE_TASKS,
  },
  H: {
    label: "Building H",
    schedule: [
      { time: "6:00 AM", task: "Blow north-side entrance clean" },
      { time: "9:00 AM", task: "Weed and edge beds along walkway" },
      { time: "1:00 PM", task: "Inspect trees for dead limbs or storm damage" },
    ],
    alerts: [],
    tasks: BASE_TASKS,
  },
  LET: {
    label: "LET Building",
    schedule: [
      { time: "6:00 AM", task: "Blow parking lot strip and walkway" },
      { time: "10:00 AM", task: "Weed beds and check plant health" },
      { time: "2:00 PM", task: "Water beds if no rain this week — check soil moisture first" },
    ],
    alerts: [],
    tasks: BASE_TASKS,
  },
  "LSC-UC": {
    label: "LSC University Center",
    schedule: [
      { time: "6:00 AM", task: "Blow all entrances and outdoor seating areas" },
      { time: "8:00 AM", task: "Remove dead flowers and pick up trash from planters" },
      { time: "10:00 AM", task: "Weed sidewalk cracks and bed edges" },
      { time: "1:00 PM", task: "Check sprinklers in courtyard planters" },
    ],
    alerts: [
      { type: "disease", msg: "Yellow leaves on knock-out roses near main door. Likely black spot disease — treat with fungicide this week." },
    ],
    tasks: BASE_TASKS,
  },
  MCC: {
    label: "MCC Building",
    schedule: [
      { time: "6:00 AM", task: "Clear walkways and entrance of any debris" },
      { time: "9:00 AM", task: "Mow turf around the full perimeter" },
      { time: "12:00 PM", task: "Edge sidewalks and blow clippings off pavement" },
    ],
    alerts: [],
    tasks: BASE_TASKS,
  },
  SFC: {
    label: "SFC — Athletic Field Complex",
    schedule: [
      { time: "6:00 AM", task: "Walk the field — check for low spots, ruts, or damage" },
      { time: "8:00 AM", task: "Mow athletic turf if it is above 3 inches tall" },
      { time: "11:00 AM", task: "Run all irrigation zones — check for full coverage" },
      { time: "3:00 PM", task: "Edge the field perimeter and blow clippings aside" },
    ],
    alerts: [
      { type: "rain", msg: "2\" of rain this week. Field may be soft — keep heavy equipment off until it firms up." },
      { type: "disease", msg: "Gray leaf spot risk is HIGH right now. Keep mow height at 3\"+ — do not cut below that." },
    ],
    tasks: [
      { name: "Fertilize Athletic Turf", freq: "Every 4 weeks", next: "Mar 18" },
      { name: "Aerate & Overseed", freq: "Twice a year", next: "Oct 1" },
      { name: "Weed Control Spray", freq: "As needed", next: "Ongoing" },
      { name: "Re-stripe Field Lines", freq: "Weekly", next: "Mar 8" },
      { name: "Full Irrigation Audit", freq: "Monthly", next: "Apr 1" },
    ],
  },
  SH: {
    label: "SH Building",
    schedule: [
      { time: "6:00 AM", task: "Blow entrance and surrounding sidewalks" },
      { time: "9:00 AM", task: "Pull weeds in beds along building" },
      { time: "1:00 PM", task: "Check plants for drought stress — wilting or curling leaves" },
    ],
    alerts: [],
    tasks: BASE_TASKS,
  },
  "LOT-1": {
    label: "Parking Lot 1",
    schedule: [
      { time: "6:30 AM", task: "Blow all islands and curb lines clean" },
      { time: "9:00 AM", task: "Weed island beds and tree wells" },
      { time: "12:00 PM", task: "Walk islands — look for dead or damaged plants" },
    ],
    alerts: [
      { type: "rain", msg: "Standing water in southwest corner after rain. Flag that spot for a drainage fix." },
    ],
    tasks: LOT_TASKS,
  },
  "LOT-2": {
    label: "Parking Lot 2",
    schedule: [
      { time: "6:30 AM", task: "Blow islands and curb lines" },
      { time: "9:00 AM", task: "Weed and inspect island plants" },
    ],
    alerts: [],
    tasks: LOT_TASKS,
  },
  "LOT-3": {
    label: "Parking Lot 3",
    schedule: [
      { time: "6:30 AM", task: "Blow islands and curb lines" },
      { time: "9:00 AM", task: "Weed and check plant color for any yellowing" },
    ],
    alerts: [
      { type: "disease", msg: "Yellow leaves on island trees — could be iron deficiency. Flag for soil test and treatment." },
    ],
    tasks: LOT_TASKS,
  },
  "LOT-4": {
    label: "Parking Lot 4",
    schedule: [
      { time: "6:30 AM", task: "Blow islands and curb lines" },
      { time: "10:00 AM", task: "Pull weeds from all island beds" },
    ],
    alerts: [],
    tasks: LOT_TASKS,
  },
  "LOT-5": {
    label: "Parking Lot 5",
    schedule: [
      { time: "6:30 AM", task: "Blow far north lot clean" },
      { time: "10:00 AM", task: "Weed and check trees in islands" },
    ],
    alerts: [],
    tasks: LOT_TASKS,
  },
  "LOT-6": {
    label: "Parking Lot 6",
    schedule: [
      { time: "6:30 AM", task: "Blow south lot clean" },
      { time: "9:00 AM", task: "Weed islands and look for drainage issues" },
    ],
    alerts: [
      { type: "rain", msg: "Low spot on north end holds water after rain. Keep heavy equipment out of that area until dry." },
    ],
    tasks: LOT_TASKS,
  },
  "LOT-7": {
    label: "Parking Lot 7",
    schedule: [
      { time: "6:30 AM", task: "Blow lot and curb lines" },
      { time: "9:00 AM", task: "Weed all parking islands" },
    ],
    alerts: [],
    tasks: LOT_TASKS,
  },
  "PG-W": {
    label: "West Parking Garage",
    schedule: [
      { time: "6:30 AM", task: "Blow entrance drive and landscape strip clean" },
      { time: "9:00 AM", task: "Weed perimeter beds and check plant health" },
    ],
    alerts: [],
    tasks: [
      { name: "Perimeter Weed Control", freq: "Monthly", next: "Mar 12" },
      { name: "Shrub Trimming", freq: "Monthly", next: "Mar 15" },
      { name: "Edge & Blow Borders", freq: "Weekly", next: "Mar 8" },
    ],
  },
  "PG-E": {
    label: "East Parking Garage",
    schedule: [
      { time: "6:30 AM", task: "Blow entrance drive and landscape strips" },
      { time: "9:00 AM", task: "Weed and edge around the garage perimeter" },
    ],
    alerts: [
      { type: "rain", msg: "Roof runoff flows into the south planting bed — check for soil erosion after every rain event." },
    ],
    tasks: [
      { name: "Perimeter Weed Control", freq: "Monthly", next: "Mar 12" },
      { name: "Shrub Trimming", freq: "Monthly", next: "Mar 15" },
      { name: "Edge & Blow Borders", freq: "Weekly", next: "Mar 8" },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// SVG MAP ZONE SHAPES
// ─────────────────────────────────────────────────────────────────────────────

const MAP_ZONES = [
  // Buildings
  { id: "MCC",    x: 145, y: 132, w: 52, h: 36, label: "MCC",    type: "building" },
  { id: "LET",    x: 106, y: 172, w: 48, h: 34, label: "LET",    type: "building" },
  { id: "H",      x: 165, y: 190, w: 40, h: 30, label: "H",      type: "building" },
  { id: "D",      x: 184, y: 232, w: 42, h: 36, label: "D",      type: "building" },
  { id: "A",      x: 144, y: 266, w: 48, h: 44, label: "A",      type: "building" },
  { id: "C",      x: 196, y: 272, w: 44, h: 42, label: "C",      type: "building" },
  { id: "E",      x: 244, y: 272, w: 42, h: 42, label: "E",      type: "building" },
  { id: "B",      x: 146, y: 348, w: 65, h: 54, label: "B",      type: "building" },
  { id: "F",      x: 218, y: 350, w: 50, h: 46, label: "F",      type: "building" },
  { id: "G",      x: 270, y: 340, w: 52, h: 46, label: "G",      type: "building" },
  { id: "LSC-UC", x: 318, y: 294, w: 58, h: 46, label: "LSC UC", type: "building" },
  { id: "SFC",    x: 46,  y: 262, w: 72, h: 70, label: "SFC",    type: "special"  },
  { id: "SH",     x: 438, y: 436, w: 56, h: 46, label: "SH",     type: "building" },
  // Parking lots
  { id: "LOT-1",  x: 332, y: 304, w: 78, h: 54, label: "Lot 1",  type: "parking"  },
  { id: "LOT-2",  x: 349, y: 246, w: 80, h: 54, label: "Lot 2",  type: "parking"  },
  { id: "LOT-3",  x: 392, y: 204, w: 72, h: 40, label: "Lot 3",  type: "parking"  },
  { id: "LOT-4",  x: 352, y: 160, w: 78, h: 42, label: "Lot 4",  type: "parking"  },
  { id: "LOT-5",  x: 368, y: 115, w: 76, h: 42, label: "Lot 5",  type: "parking"  },
  { id: "LOT-6",  x: 262, y: 428, w: 98, h: 48, label: "Lot 6",  type: "parking"  },
  { id: "LOT-7",  x: 160, y: 428, w: 82, h: 48, label: "Lot 7",  type: "parking"  },
  // Garages
  { id: "PG-W",   x: 78,  y: 428, w: 72, h: 48, label: "Garage\nWest", type: "garage" },
  { id: "PG-E",   x: 370, y: 390, w: 72, h: 46, label: "Garage\nEast", type: "garage" },
];

const TYPE_STYLE = {
  building: { base: "#12381a", hover: "#1a5226", sel: "#1f6b30", stroke: "#52c464", text: "#a8f0b4" },
  parking:  { base: "#2a1e04", hover: "#3a2c08", sel: "#4a380c", stroke: "#d4a020", text: "#f8d878" },
  garage:   { base: "#141c3a", hover: "#1e2c54", sel: "#263870", stroke: "#6880f0", text: "#a8b8f8" },
  special:  { base: "#0c3020", hover: "#124032", sel: "#185244", stroke: "#38c890", text: "#90eed0" },
};

function ZoneRect({ zone, selected, onSelect }) {
  const [hov, setHov] = useState(false);
  const s = TYPE_STYLE[zone.type] || TYPE_STYLE.building;
  const fill = selected ? s.sel : hov ? s.hover : s.base;
  const lines = zone.label.split("\n");
  const fontSize = zone.w < 55 ? 8.5 : 10;

  return (
    <g
      onClick={() => onSelect(zone.id)}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{ cursor: "pointer" }}
    >
      {selected && (
        <rect
          x={zone.x - 4} y={zone.y - 4}
          width={zone.w + 8} height={zone.h + 8}
          fill="none" stroke={s.stroke} strokeWidth={1.5}
          strokeDasharray="4,3" rx={5} opacity={0.7}
        />
      )}
      <rect
        x={zone.x} y={zone.y} width={zone.w} height={zone.h}
        fill={fill} stroke={s.stroke} strokeWidth={selected ? 2 : 0.8} rx={3}
        style={{ transition: "fill 0.15s" }}
      />
      {lines.map((ln, i) => (
        <text
          key={i}
          x={zone.x + zone.w / 2}
          y={zone.y + zone.h / 2 + (i - (lines.length - 1) / 2) * (fontSize + 2)}
          textAnchor="middle" dominantBaseline="middle"
          fill={s.text} fontSize={fontSize}
          fontFamily="'DM Mono', monospace" fontWeight="600"
        >
          {ln}
        </text>
      ))}
    </g>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ALERT BADGE HELPER
// ─────────────────────────────────────────────────────────────────────────────

const ALERT_META = {
  disease: { icon: "🍂", tag: "PLANT DISEASE",      bg: "#2d1500", border: "#8a4800", tagColor: "#e07820" },
  rain:    { icon: "🌧️", tag: "OVERWATERING RISK",  bg: "#001528", border: "#005090", tagColor: "#3090e0" },
  pest:    { icon: "🐜", tag: "PEST ALERT",          bg: "#280808", border: "#901818", tagColor: "#e03030" },
};

function AlertCard({ alert }) {
  const m = ALERT_META[alert.type] || ALERT_META.rain;
  return (
    <div style={{
      background: m.bg, border: `1px solid ${m.border}`,
      borderRadius: 8, padding: "14px", marginBottom: 10,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
        <span style={{ fontSize: 18 }}>{m.icon}</span>
        <span style={{
          fontSize: 10, fontFamily: "'DM Mono', monospace",
          color: m.tagColor, letterSpacing: "1.5px", fontWeight: 600,
        }}>{m.tag}</span>
      </div>
      <div style={{ fontSize: 13, color: "#d8c8b8", lineHeight: 1.6 }}>{alert.msg}</div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// TOTAL ALERT COUNT FOR OVERVIEW
// ─────────────────────────────────────────────────────────────────────────────

const TOTAL_ALERTS = Object.values(ZONE_DATA).reduce((n, z) => n + z.alerts.length, 0);

// ─────────────────────────────────────────────────────────────────────────────
// MAIN APP
// ─────────────────────────────────────────────────────────────────────────────

export default function App() {
  const [selId, setSelId] = useState(null);
  const [tab, setTab]     = useState("schedule");

  const data = selId ? ZONE_DATA[selId] : null;
  const alertCount = data ? data.alerts.length : 0;

  const handleSelect = (id) => {
    if (selId === id) { setSelId(null); return; }
    setSelId(id);
    setTab("schedule");
  };

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long", month: "short", day: "numeric",
  });

  return (
    <div style={{
      minHeight: "100vh", background: "#090f0a",
      color: "#dff0e5", fontFamily: "'Outfit', sans-serif",
      display: "flex", flexDirection: "column",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        ::-webkit-scrollbar{width:4px;}
        ::-webkit-scrollbar-track{background:#090f0a;}
        ::-webkit-scrollbar-thumb{background:#244428;border-radius:2px;}
        button{font-family:'Outfit',sans-serif;transition:all 0.15s;}
      `}</style>

      {/* ── HEADER ─────────────────────────────────────────────────────────── */}
      <header style={{
        background: "#0d1a0f", borderBottom: "1px solid #1a3820",
        padding: "12px 22px", display: "flex",
        alignItems: "center", justifyContent: "space-between", flexShrink: 0,
      }}>
        <div>
          <div style={{ fontSize: 10, color: "#48c060", letterSpacing: "3px", fontFamily: "'DM Mono', monospace" }}>
            LSC MONTGOMERY
          </div>
          <div style={{ fontSize: 19, fontWeight: 700, letterSpacing: 0.5 }}>
            Landscape Operations
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: 9, color: "#48c060", letterSpacing: "2px", fontFamily: "'DM Mono', monospace" }}>TODAY</div>
          <div style={{ fontSize: 13, fontWeight: 500, color: "#b8d8c0" }}>{today}</div>
        </div>
      </header>

      {/* ── BODY ───────────────────────────────────────────────────────────── */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden", minHeight: 0 }}>

        {/* MAP COLUMN */}
        <div style={{
          flex: 1, padding: "16px", display: "flex",
          flexDirection: "column", minWidth: 0, overflow: "hidden",
        }}>
          <div style={{
            fontSize: 9, color: "#48c060", letterSpacing: "2px",
            fontFamily: "'DM Mono', monospace", marginBottom: 8,
          }}>
            TAP A ZONE TO VIEW DETAILS
          </div>

          <div style={{
            background: "#0d1a0f", border: "1px solid #1a3820",
            borderRadius: 10, overflow: "hidden", flex: 1,
          }}>
            <svg viewBox="0 0 660 520" width="100%" height="100%" style={{ display: "block" }}>
              <defs>
                <pattern id="parkStripes" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="7" stroke="#1e1a06" strokeWidth="1.5" />
                </pattern>
                <radialGradient id="campusGlow" cx="45%" cy="50%" r="55%">
                  <stop offset="0%" stopColor="#14301a" />
                  <stop offset="100%" stopColor="#0c1c10" />
                </radialGradient>
              </defs>

              {/* Campus ground */}
              <polygon
                points="46,490 46,298 40,258 52,228 52,178 96,144 128,110 178,88 468,88 518,110 638,126 648,264 640,390 532,490"
                fill="url(#campusGlow)" stroke="#1e4028" strokeWidth={1.5}
              />

              {/* Interior turf patches */}
              <rect x="128" y="148" width="188" height="244" fill="#112216" rx={4} opacity={0.7} />
              <rect x="328" y="96"  width="30"  height="210" fill="#112216" rx={2} opacity={0.5} />

              {/* East strip parking (visual only) */}
              <rect x="478" y="114" width="68" height="365"
                fill="url(#parkStripes)" stroke="#1c1c08" strokeWidth={1} rx={2} />
              <text x="512" y="296" textAnchor="middle" fill="#2a2a12" fontSize={8}
                fontFamily="monospace" transform="rotate(-90 512 296)">EAST PARKING</text>

              {/* Roads / paths */}
              <rect x="46"  y="332" width="454" height="10" fill="#0a1008" opacity={0.9} />
              <rect x="128" y="88"  width="10"  height="410" fill="#0a1008" opacity={0.8} />
              <rect x="326" y="96"  width="10"  height="324" fill="#0a1008" opacity={0.7} />

              {/* Courtyard circle (between A/C/E/D) */}
              <circle cx="215" cy="255" r="16" fill="#1a4028" stroke="#285038" strokeWidth={1} opacity={0.6} />

              {/* Pond near Lot 6 */}
              <ellipse cx="330" cy="420" rx="14" ry="10"
                fill="#0a2030" stroke="#1a5070" strokeWidth={1} opacity={0.8} />

              {/* All clickable zones */}
              {MAP_ZONES.map(z => (
                <ZoneRect key={z.id} zone={z} selected={selId === z.id} onSelect={handleSelect} />
              ))}

              {/* Legend */}
              <g transform="translate(8, 466)">
                {[
                  { c: TYPE_STYLE.building, l: "Building" },
                  { c: TYPE_STYLE.parking,  l: "Parking Lot" },
                  { c: TYPE_STYLE.garage,   l: "Garage" },
                  { c: TYPE_STYLE.special,  l: "Athletic" },
                ].map(({ c, l }, i) => (
                  <g key={l} transform={`translate(${i * 120}, 0)`}>
                    <rect width={10} height={10} fill={c.sel} stroke={c.stroke} strokeWidth={1} rx={2} />
                    <text x={14} y={8} fill="#5a8a68" fontSize={9} fontFamily="'DM Mono', monospace">{l}</text>
                  </g>
                ))}
              </g>
            </svg>
          </div>
        </div>

        {/* SIDE PANEL */}
        <div style={{
          width: 330, background: "#0d1a0f",
          borderLeft: "1px solid #1a3820",
          display: "flex", flexDirection: "column", overflow: "hidden",
        }}>

          {/* ── NO SELECTION ── */}
          {!selId && (
            <div style={{
              flex: 1, display: "flex", flexDirection: "column",
              alignItems: "center", justifyContent: "center",
              padding: "28px 24px", textAlign: "center",
            }}>
              <div style={{ fontSize: 44, marginBottom: 12 }}>🌿</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#c0dcc8", marginBottom: 8 }}>
                Select a Zone
              </div>
              <div style={{ fontSize: 12.5, color: "#507860", lineHeight: 1.7, maxWidth: 230 }}>
                Tap any building, parking lot, or field on the map to see today's schedule, active alerts, and recurring tasks.
              </div>

              {/* Overview stats */}
              <div style={{ marginTop: 28, width: "100%" }}>
                <div style={{
                  fontSize: 9, color: "#48c060", letterSpacing: "2px",
                  fontFamily: "'DM Mono', monospace", marginBottom: 10,
                }}>
                  CAMPUS OVERVIEW
                </div>
                {[
                  { icon: "🏢", label: "Total Zones",   value: String(MAP_ZONES.length) },
                  { icon: "⚠️", label: "Active Alerts", value: String(TOTAL_ALERTS) },
                  { icon: "📋", label: "Tasks On-File", value: "6+ per zone" },
                ].map(item => (
                  <div key={item.label} style={{
                    display: "flex", alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px", background: "#111e13",
                    borderRadius: 8, marginBottom: 8,
                    border: "1px solid #1a3020",
                  }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontSize: 15 }}>{item.icon}</span>
                      <span style={{ fontSize: 12.5, color: "#90b898" }}>{item.label}</span>
                    </div>
                    <span style={{
                      fontSize: 14, fontWeight: 700, color: "#48c060",
                      fontFamily: "'DM Mono', monospace",
                    }}>{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── ZONE SELECTED ── */}
          {selId && data && (
            <>
              {/* Zone header */}
              <div style={{ padding: "18px 18px 0" }}>
                <div style={{
                  display: "flex", alignItems: "flex-start",
                  justifyContent: "space-between", marginBottom: 12,
                }}>
                  <div>
                    <div style={{
                      fontSize: 9, color: "#48c060", letterSpacing: "2px",
                      fontFamily: "'DM Mono', monospace", marginBottom: 3,
                    }}>SELECTED ZONE</div>
                    <div style={{ fontSize: 17, fontWeight: 700, color: "#e0f0e6", lineHeight: 1.3 }}>
                      {data.label}
                    </div>
                  </div>
                  <button
                    onClick={() => setSelId(null)}
                    style={{
                      background: "transparent", border: "1px solid #244428",
                      color: "#507860", borderRadius: 6, padding: "4px 10px",
                      cursor: "pointer", fontSize: 11, flexShrink: 0,
                    }}
                  >✕ Close</button>
                </div>

                {/* Alert banner */}
                {alertCount > 0 && (
                  <div style={{
                    background: "#2a0c0c", border: "1px solid #6a1a1a",
                    borderRadius: 7, padding: "8px 12px", marginBottom: 12,
                    fontSize: 12, color: "#e89090",
                    display: "flex", alignItems: "center", gap: 8,
                  }}>
                    <span>⚠️</span>
                    <span>
                      {alertCount} active alert{alertCount > 1 ? "s" : ""} — check the Alerts tab
                    </span>
                  </div>
                )}

                {/* Tab row */}
                <div style={{ display: "flex", gap: 3 }}>
                  {[
                    { key: "schedule", label: "Schedule" },
                    { key: "alerts",   label: alertCount > 0 ? `Alerts (${alertCount})` : "Alerts" },
                    { key: "tasks",    label: "Tasks" },
                  ].map(t => (
                    <button
                      key={t.key}
                      onClick={() => setTab(t.key)}
                      style={{
                        flex: 1,
                        background: tab === t.key ? "#1a4a22" : "transparent",
                        border: tab === t.key ? "1px solid #40904c" : "1px solid #1a3020",
                        color: tab === t.key ? "#80d890" : "#406050",
                        borderRadius: "6px 6px 0 0", padding: "7px 4px",
                        cursor: "pointer", fontSize: 10,
                        fontFamily: "'DM Mono', monospace",
                        letterSpacing: "0.8px", textTransform: "uppercase",
                        fontWeight: tab === t.key ? 600 : 400,
                      }}
                    >{t.label}</button>
                  ))}
                </div>
              </div>

              {/* Tab content */}
              <div style={{
                flex: 1, overflowY: "auto", padding: "14px 18px",
                background: "#0a1209", borderTop: "1px solid #1a3820",
              }}>

                {/* SCHEDULE */}
                {tab === "schedule" && (
                  <div>
                    <div style={{
                      fontSize: 9, color: "#48c060", letterSpacing: "2px",
                      fontFamily: "'DM Mono', monospace", marginBottom: 12,
                    }}>TODAY'S SCHEDULE</div>
                    {data.schedule.map((item, i) => (
                      <div key={i} style={{
                        display: "flex", gap: 12, marginBottom: 10,
                        padding: "11px 13px", background: "#101f12",
                        borderRadius: 8, border: "1px solid #1a3820",
                      }}>
                        <div style={{
                          fontFamily: "'DM Mono', monospace", fontSize: 10,
                          color: "#48c060", whiteSpace: "nowrap",
                          minWidth: 60, paddingTop: 1,
                        }}>{item.time}</div>
                        <div style={{ fontSize: 12.5, color: "#b8d4c0", lineHeight: 1.55 }}>
                          {item.task}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* ALERTS */}
                {tab === "alerts" && (
                  <div>
                    <div style={{
                      fontSize: 9, color: "#48c060", letterSpacing: "2px",
                      fontFamily: "'DM Mono', monospace", marginBottom: 12,
                    }}>THINGS TO WATCH OUT FOR</div>
                    {data.alerts.length === 0 ? (
                      <div style={{
                        textAlign: "center", padding: "36px 20px",
                        color: "#3a6048", fontSize: 13,
                      }}>
                        <div style={{ fontSize: 30, marginBottom: 10 }}>✅</div>
                        No active alerts for this zone.
                      </div>
                    ) : (
                      data.alerts.map((a, i) => <AlertCard key={i} alert={a} />)
                    )}
                  </div>
                )}

                {/* RECURRING TASKS */}
                {tab === "tasks" && (
                  <div>
                    <div style={{
                      fontSize: 9, color: "#48c060", letterSpacing: "2px",
                      fontFamily: "'DM Mono', monospace", marginBottom: 12,
                    }}>RECURRING TASKS</div>
                    {data.tasks.map((task, i) => (
                      <div key={i} style={{
                        background: "#101f12", border: "1px solid #1a3820",
                        borderRadius: 8, padding: "11px 13px",
                        marginBottom: 9, display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start", gap: 12,
                      }}>
                        <div>
                          <div style={{
                            fontSize: 13, fontWeight: 600,
                            color: "#c8e4d0", marginBottom: 4,
                          }}>{task.name}</div>
                          <div style={{
                            fontSize: 10.5, color: "#487858",
                            fontFamily: "'DM Mono', monospace",
                          }}>{task.freq}</div>
                        </div>
                        <div style={{
                          background: "#090f0a", border: "1px solid #244428",
                          borderRadius: 6, padding: "4px 10px",
                          textAlign: "center", flexShrink: 0,
                        }}>
                          <div style={{
                            fontSize: 8, color: "#3a6048",
                            fontFamily: "'DM Mono', monospace", letterSpacing: "1px",
                          }}>NEXT</div>
                          <div style={{
                            fontSize: 11, fontWeight: 700, color: "#48c060",
                            fontFamily: "'DM Mono', monospace",
                          }}>{task.next}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

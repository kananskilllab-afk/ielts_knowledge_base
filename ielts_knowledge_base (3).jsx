import React, { useState, useMemo } from "react";

// ============================================================
//  LEARN WITH SAM & ASH — IELTS Coaching Councilor Knowledge Base
//  Single-file interactive reference tool with left-nav menu.
// ============================================================

const FONT_DISPLAY = "'Fraunces', Georgia, serif";
const FONT_BODY = "'Outfit', 'Segoe UI', sans-serif";

// ---- Color tokens ----
const C = {
  ink: "#1c1a17",
  paper: "#f6f1e7",
  card: "#fffdf8",
  line: "#e3d9c6",
  rust: "#b5482a",
  teal: "#15605c",
  gold: "#c98a16",
  muted: "#6f675a",
};

// ============================================================
//  ILLUSTRATIVE SVG VISUALS  (teaching aids — NOT real test items)
//  Lightweight inline SVGs so they always render and scale crisply.
// ============================================================

function VizFrame({ title, children, h = 170 }) {
  return (
    <figure style={{ margin: "10px 0 0" }}>
      <svg
        viewBox={`0 0 320 ${h}`}
        width="100%"
        style={{
          background: "#fffefb",
          border: `1px solid ${C.line}`,
          borderRadius: 8,
          display: "block",
        }}
        role="img"
        aria-label={title}
      >
        {children}
      </svg>
      <figcaption
        style={{
          fontSize: ".74rem",
          color: C.muted,
          marginTop: 5,
          fontStyle: "italic",
        }}
      >
        {title}
      </figcaption>
    </figure>
  );
}

// --- Task 1: Line graph ---
function LineGraphViz() {
  const a = C.teal, b = C.rust;
  const p1 = "30,120 80,110 130,95 180,70 230,60 290,40";
  const p2 = "30,90 80,85 130,75 180,80 230,55 290,58";
  return (
    <VizFrame title="Line graph — trends/changes over time">
      <line x1="30" y1="20" x2="30" y2="130" stroke={C.line} />
      <line x1="30" y1="130" x2="300" y2="130" stroke={C.line} />
      {[40, 70, 100].map((y) => (
        <line key={y} x1="30" y1={y} x2="300" y2={y} stroke="#f0e9da" />
      ))}
      <polyline points={p1} fill="none" stroke={a} strokeWidth="2.5" />
      <polyline points={p2} fill="none" stroke={b} strokeWidth="2.5" strokeDasharray="5 3" />
      <text x="38" y="150" fontSize="8" fill={C.muted}>2004</text>
      <text x="270" y="150" fontSize="8" fill={C.muted}>2012</text>
      <circle cx="250" cy="22" r="4" fill={a} />
      <text x="258" y="25" fontSize="8" fill={C.ink}>Public</text>
      <circle cx="250" cy="35" r="4" fill={b} />
      <text x="258" y="38" fontSize="8" fill={C.ink}>Private</text>
    </VizFrame>
  );
}

// --- Task 1: Bar chart ---
function BarChartViz() {
  const bars = [
    [50, 70, C.teal], [78, 95, C.rust], [106, 55, C.gold],
    [150, 88, C.teal], [178, 60, C.rust], [206, 100, C.gold],
  ];
  return (
    <VizFrame title="Bar chart — compare quantities across categories">
      <line x1="30" y1="20" x2="30" y2="130" stroke={C.line} />
      <line x1="30" y1="130" x2="300" y2="130" stroke={C.line} />
      {bars.map(([x, h, col], i) => (
        <rect key={i} x={x} y={130 - h} width="20" height={h} rx="2" fill={col} opacity="0.85" />
      ))}
      <text x="55" y="145" fontSize="8" fill={C.muted}>2020</text>
      <text x="155" y="145" fontSize="8" fill={C.muted}>2025</text>
    </VizFrame>
  );
}

// --- Task 1: Pie chart ---
function PieChartViz() {
  // slices as stroke-dasharray on circles (circumference ~ 2*pi*40 = 251)
  const segs = [
    [C.teal, 0, 100], [C.rust, 100, 70], [C.gold, 170, 50], [C.muted, 220, 31],
  ];
  return (
    <VizFrame title="Pie chart — proportions / share of a whole">
      <g transform="translate(110,75)">
        {segs.map(([col, off, len], i) => (
          <circle
            key={i}
            r="40"
            fill="none"
            stroke={col}
            strokeWidth="40"
            strokeDasharray={`${len} ${251 - len}`}
            strokeDashoffset={-off}
            transform="rotate(-90)"
          />
        ))}
      </g>
      {["Coal 40%", "Gas 28%", "Nuclear 20%", "Other 12%"].map((t, i) => (
        <g key={i}>
          <rect x="200" y={40 + i * 18} width="10" height="10" fill={segs[i][0]} />
          <text x="216" y={49 + i * 18} fontSize="8.5" fill={C.ink}>{t}</text>
        </g>
      ))}
    </VizFrame>
  );
}

// --- Task 1: Table ---
function TableViz() {
  const rows = [["UK", "1.5", "20"], ["Spain", "3.0", "6"], ["Italy", "1.8", "3"]];
  return (
    <VizFrame title="Table — exact figures across categories" h="150">
      <rect x="30" y="20" width="260" height="22" fill={C.teal} opacity="0.9" />
      {["Country", "1999", "2004"].map((t, i) => (
        <text key={i} x={45 + i * 90} y="35" fontSize="9" fill="#fff" fontWeight="bold">{t}</text>
      ))}
      {rows.map((r, ri) =>
        r.map((c, ci) => (
          <g key={`${ri}-${ci}`}>
            <rect x={30 + ci * 90} y={42 + ri * 26} width="90" height="26"
              fill={ri % 2 ? "#faf6ee" : "#fff"} stroke={C.line} />
            <text x={45 + ci * 90} y={59 + ri * 26} fontSize="9" fill={C.ink}>{c}</text>
          </g>
        ))
      )}
    </VizFrame>
  );
}

// --- Task 1: Process diagram ---
function ProcessViz() {
  const steps = ["Raw\nmaterial", "Mixing", "Heating", "Packaging"];
  return (
    <VizFrame title="Process diagram — stages of a cycle / how something is made">
      {steps.map((s, i) => (
        <g key={i}>
          <rect x={15 + i * 75} y="55" width="55" height="44" rx="6"
            fill="#fff" stroke={C.teal} strokeWidth="1.5" />
          {s.split("\n").map((ln, li) => (
            <text key={li} x={42 + i * 75} y={75 + li * 11} fontSize="8"
              fill={C.ink} textAnchor="middle">{ln}</text>
          ))}
          {i < steps.length - 1 && (
            <path d={`M${70 + i * 75},77 L${88 + i * 75},77`} stroke={C.rust}
              strokeWidth="2" markerEnd="url(#arr)" />
          )}
        </g>
      ))}
      <defs>
        <marker id="arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0,0 L6,3 L0,6 Z" fill={C.rust} />
        </marker>
      </defs>
    </VizFrame>
  );
}

// --- Task 1: Map diagram ---
function MapViz() {
  return (
    <VizFrame title="Map diagram — changes to a place (before / after)">
      <text x="80" y="22" fontSize="9" fill={C.muted} textAnchor="middle">1990</text>
      <text x="240" y="22" fontSize="9" fill={C.muted} textAnchor="middle">Now</text>
      <line x1="160" y1="30" x2="160" y2="150" stroke={C.line} strokeDasharray="4 3" />
      {/* before */}
      <rect x="30" y="40" width="100" height="100" fill="#f7f2e7" stroke={C.line} />
      <rect x="45" y="55" width="30" height="25" fill={C.teal} opacity=".4" />
      <text x="60" y="70" fontSize="7" textAnchor="middle" fill={C.ink}>field</text>
      <path d="M30,110 L130,110" stroke={C.muted} strokeWidth="2" />
      {/* after */}
      <rect x="190" y="40" width="100" height="100" fill="#f7f2e7" stroke={C.line} />
      <rect x="200" y="50" width="22" height="22" fill={C.rust} opacity=".5" />
      <rect x="228" y="50" width="22" height="22" fill={C.rust} opacity=".5" />
      <rect x="200" y="78" width="50" height="20" fill={C.gold} opacity=".5" />
      <text x="225" y="92" fontSize="7" textAnchor="middle" fill={C.ink}>houses</text>
      <path d="M190,115 L290,115" stroke={C.muted} strokeWidth="2" />
    </VizFrame>
  );
}

// --- Listening / Reading: T/F/NG visual ---
function TFNGViz() {
  const items = [["TRUE", C.teal, "agrees with text"], ["FALSE", C.rust, "contradicts text"], ["NOT GIVEN", C.muted, "no info in text"]];
  return (
    <VizFrame title="True / False / Not Given — decision logic" h="120">
      {items.map(([lbl, col, desc], i) => (
        <g key={i}>
          <rect x="30" y={20 + i * 32} width="80" height="24" rx="4" fill={col} opacity="0.9" />
          <text x="70" y={36 + i * 32} fontSize="9" fill="#fff" textAnchor="middle" fontWeight="bold">{lbl}</text>
          <text x="122" y={36 + i * 32} fontSize="9" fill={C.ink}>{desc}</text>
        </g>
      ))}
    </VizFrame>
  );
}

// --- Reading: matching headings visual ---
function MatchHeadingsViz() {
  return (
    <VizFrame title="Matching headings — pair a heading to each paragraph" h="120">
      {["i  Causes", "ii  Effects", "iii  Solutions"].map((t, i) => (
        <g key={i}>
          <rect x="20" y={25 + i * 28} width="90" height="22" rx="3" fill="#faf6ee" stroke={C.gold} />
          <text x="28" y={40 + i * 28} fontSize="8.5" fill={C.ink}>{t}</text>
        </g>
      ))}
      {["Para A", "Para B", "Para C"].map((t, i) => (
        <g key={i}>
          <rect x="210" y={25 + i * 28} width="90" height="22" rx="3" fill="#fff" stroke={C.teal} />
          <text x="218" y={40 + i * 28} fontSize="8.5" fill={C.ink}>{t}</text>
        </g>
      ))}
      <path d="M110,36 L210,80" stroke={C.rust} strokeWidth="1.5" />
      <path d="M110,64 L210,36" stroke={C.rust} strokeWidth="1.5" />
      <path d="M110,92 L210,108" stroke={C.rust} strokeWidth="1.5" />
    </VizFrame>
  );
}

// --- GT Writing: letter format visual ---
function LetterFormatViz() {
  return (
    <VizFrame title="GT Task 1 letter — greeting · body · closing" h="180">
      <rect x="30" y="15" width="260" height="155" rx="6" fill="#fff" stroke={C.line} />
      {/* greeting */}
      <text x="42" y="33" fontSize="9" fill={C.rust} fontWeight="bold">Dear John,</text>
      <text x="200" y="33" fontSize="7" fill={C.muted} fontStyle="italic">← greeting</text>
      {/* body paragraphs */}
      {[55, 85, 115].map((y, i) => (
        <g key={i}>
          <rect x="42" y={y} width="180" height="3" fill={C.line} />
          <rect x="42" y={y + 6} width="200" height="3" fill={C.line} />
          <rect x="42" y={y + 12} width="160" height="3" fill={C.line} />
          <text x="250" y={y + 8} fontSize="7" fill={C.muted} fontStyle="italic">
            bullet {i + 1}
          </text>
        </g>
      ))}
      {/* closing */}
      <text x="42" y="155" fontSize="9" fill={C.rust} fontWeight="bold">Best wishes,</text>
      <text x="42" y="167" fontSize="8.5" fill={C.ink}>Laurel</text>
      <text x="200" y="160" fontSize="7" fill={C.muted} fontStyle="italic">← closing</text>
    </VizFrame>
  );
}

// --- Speaking: cue card visual ---
function CueCardViz() {
  return (
    <VizFrame title="Part 2 cue card — speak 1–2 min after 1 min prep" h="150">
      <rect x="40" y="20" width="240" height="115" rx="8" fill="#fff" stroke={C.rust} strokeWidth="1.5" />
      <text x="55" y="42" fontSize="9.5" fill={C.ink} fontWeight="bold">Describe a book you enjoyed.</text>
      <text x="55" y="62" fontSize="8.5" fill={C.muted}>You should say:</text>
      {["• what it was", "• when you read it", "• what it was about", "• and why you enjoyed it"].map((t, i) => (
        <text key={i} x="62" y={78 + i * 13} fontSize="8.5" fill={C.ink}>{t}</text>
      ))}
    </VizFrame>
  );
}

// map of Task-1 type -> component
const TASK1_VISUALS = {
  "Line Graph": LineGraphViz,
  "Bar Chart": BarChartViz,
  "Pie Charts": PieChartViz,
  "Table Charts": TableViz,
  "Process Diagram": ProcessViz,
  "Map Diagram": MapViz,
};

// --- Multiple Choice (A/B/C/D) ---
function MCQViz() {
  const opts = [["A", "produce a new design", false], ["B", "adapt an appliance", true],
    ["C", "develop a new use", false]];
  return (
    <VizFrame title="Multiple choice — pick the correct letter" h="120">
      <text x="20" y="22" fontSize="9" fill={C.ink} fontWeight="bold">21  Students must:</text>
      {opts.map(([l, t, on], i) => (
        <g key={l}>
          <circle cx="34" cy={42 + i * 26} r="9" fill={on ? C.teal : "#fff"}
            stroke={on ? C.teal : C.line} strokeWidth="1.5" />
          <text x="34" y={45 + i * 26} fontSize="9" textAnchor="middle"
            fill={on ? "#fff" : C.muted} fontWeight="bold">{l}</text>
          <text x="50" y={45 + i * 26} fontSize="8.5" fill={C.ink}>{t}</text>
          {on && <text x="270" y={45 + i * 26} fontSize="9" fill={C.teal}>✓</text>}
        </g>
      ))}
    </VizFrame>
  );
}

// --- Gap / sentence / note completion ---
function CompletionViz() {
  return (
    <VizFrame title="Completion — fill the gap with a word from the text" h="120">
      {[
        ["The bear's colour comes from a", "gene", "."],
        ["It is found on a small number of", "islands", "."],
      ].map((row, i) => (
        <g key={i}>
          <text x="20" y={40 + i * 38} fontSize="8.5" fill={C.ink}>{row[0]}</text>
          <rect x="20" y={48 + i * 38} width="70" height="16" rx="2"
            fill="#faf6ee" stroke={C.gold} strokeDasharray="3 2" />
          <text x="55" y={60 + i * 38} fontSize="8.5" textAnchor="middle"
            fill={C.gold} fontStyle="italic">{row[1]}</text>
          <text x="96" y={60 + i * 38} fontSize="8.5" fill={C.muted}>{row[2]}</text>
        </g>
      ))}
      <text x="20" y="112" fontSize="7.5" fill={C.muted} fontStyle="italic">Write ONE WORD ONLY</text>
    </VizFrame>
  );
}

// --- Short answer ---
function ShortAnswerViz() {
  return (
    <VizFrame title="Short answer — answer within a word limit" h="110">
      <text x="20" y="30" fontSize="8.5" fill={C.ink}>Q: What protects the salmon supply?</text>
      <rect x="20" y="42" width="200" height="20" rx="3" fill="#fff" stroke={C.teal} />
      <text x="28" y="56" fontSize="9" fill={C.teal} fontWeight="bold">Tree roots</text>
      <text x="20" y="86" fontSize="7.5" fill={C.muted} fontStyle="italic">NO MORE THAN TWO WORDS</text>
    </VizFrame>
  );
}

// --- Diagram / map / plan labelling ---
function LabellingViz() {
  return (
    <VizFrame title="Labelling — label parts using the text" h="150">
      {/* simple machine cross-section */}
      <rect x="90" y="55" width="140" height="55" rx="6" fill="#f7f2e7" stroke={C.teal} strokeWidth="1.5" />
      <circle cx="120" cy="82" r="14" fill="#fff" stroke={C.rust} strokeWidth="1.5" />
      <rect x="160" y="68" width="50" height="28" fill="#fff" stroke={C.gold} strokeWidth="1.5" />
      {/* leader lines + labels */}
      <line x1="120" y1="68" x2="120" y2="35" stroke={C.muted} />
      <text x="120" y="30" fontSize="8" textAnchor="middle" fill={C.ink}>1 ____</text>
      <line x1="185" y1="68" x2="185" y2="35" stroke={C.muted} />
      <text x="185" y="30" fontSize="8" textAnchor="middle" fill={C.ink}>2 ____</text>
      <line x1="230" y1="82" x2="270" y2="82" stroke={C.muted} />
      <text x="274" y="85" fontSize="8" fill={C.ink}>3 ____</text>
    </VizFrame>
  );
}

// --- Listening: spelling / numbers focus ---
function ListenDetailViz() {
  return (
    <VizFrame title="Listen for spelling, numbers & names" h="130">
      {[
        ["Name:", "B-R-O-W-N", C.teal],
        ["Postcode:", "BH5 2OP", C.rust],
        ["Phone:", "077 8664 3091", C.gold],
      ].map(([k, v, col], i) => (
        <g key={i}>
          <text x="22" y={38 + i * 30} fontSize="9" fill={C.muted}>{k}</text>
          <rect x="95" y={26 + i * 30} width="200" height="18" rx="3"
            fill="#faf6ee" stroke={col} />
          <text x="105" y={39 + i * 30} fontSize="9.5" fill={C.ink}
            fontFamily="monospace">{v}</text>
        </g>
      ))}
    </VizFrame>
  );
}

// --- Listening: form/note completion ---
function FormNoteViz() {
  return (
    <VizFrame title="Form / note / table completion" h="135">
      <rect x="30" y="20" width="260" height="100" rx="6" fill="#fff" stroke={C.line} />
      <rect x="30" y="20" width="260" height="20" fill={C.teal} opacity="0.85" />
      <text x="40" y="34" fontSize="9" fill="#fff" fontWeight="bold">SELF-DRIVE TOURS</text>
      {[
        ["Days:", "12 days"],
        ["Distance:", "____ km"],
        ["Price:", "£525"],
      ].map(([k, v], i) => (
        <g key={i}>
          <text x="42" y={58 + i * 19} fontSize="8.5" fill={C.muted}>{k}</text>
          <text x="120" y={58 + i * 19} fontSize="8.5"
            fill={v.includes("_") ? C.gold : C.ink}
            fontStyle={v.includes("_") ? "italic" : "normal"}>{v}</text>
        </g>
      ))}
    </VizFrame>
  );
}

// listening type -> visual
const LISTENING_VISUALS = {
  "Multiple choice": MCQViz,
  Matching: MatchHeadingsViz,
  "Plan / map / diagram labelling": LabellingViz,
  "Form / note / table / flow-chart / summary completion": FormNoteViz,
  "Sentence completion": CompletionViz,
};

// reading group -> visual (extends the two already inline)
const READING_VISUALS = {
  "Multiple Choice": MCQViz,
  Completion: CompletionViz,
  "Short Answer": ShortAnswerViz,
  Labelling: LabellingViz,
};

// ============================================================
//  CONTENT DATA — derived from the workshop material
// ============================================================

const MODULES = {
  overview: {
    label: "Test Overview",
    accent: C.teal,
    icon: "◇",
  },
  listening: { label: "Listening", accent: C.teal, icon: "🎧" },
  reading: { label: "Reading", accent: C.rust, icon: "📖" },
  writing: { label: "Writing", accent: C.gold, icon: "✍️" },
  speaking: { label: "Speaking", accent: C.rust, icon: "🗣" },
  bands: { label: "Band Scales", accent: C.teal, icon: "▲" },
  reckoner: { label: "IELTS Ready Reckoner", accent: C.rust, icon: "✦" },
  resources: { label: "Councilor Resources", accent: C.gold, icon: "★" },
};

const TEST_MODULES = [
  {
    name: "Listening",
    duration: "30 min (+10 min transfer)",
    sections: "4 sections",
    qtypes: "Fill blanks, MCQs, Matching, Map/Diagram",
    skills: "Keywords, spelling, numbers",
    tip: "Audio plays ONCE — focus on synonyms.",
  },
  {
    name: "Reading",
    duration: "60 min",
    sections: "Academic: 3 passages · General: 3 sections (~5 texts)",
    qtypes: "True/False/Not Given, Matching headings, MCQs, Fill blanks",
    skills: "Skimming, scanning, main ideas",
    tip: "Don't read the full text first — find keywords.",
  },
  {
    name: "Writing",
    duration: "60 min",
    sections: "2 tasks",
    qtypes: "Task 1 — Academic: chart/diagram report · GT: letter (formal/informal)  |  Task 2 — essay (same for both)",
    skills: "Grammar, vocabulary, idea development",
    tip: "20 min on Task 1, 40 min on Task 2. Task 2 carries double weight.",
  },
  {
    name: "Speaking",
    duration: "11–14 min",
    sections: "3 parts",
    qtypes: "Interview, Cue card, Discussion",
    skills: "Fluency, pronunciation, coherence",
    tip: "Speak naturally — don't memorize answers.",
  },
];

const LISTENING_QTYPES = [
  "Multiple choice",
  "Matching",
  "Plan / map / diagram labelling",
  "Form / note / table / flow-chart / summary completion",
  "Sentence completion",
];

const LISTENING_PRACTICE = [
  "Listen for country names",
  "Listen for numbers",
  "Listen for names (spelling)",
];

const READING_QTYPES = [
  {
    group: "Matching Questions",
    items: [
      "Matching Headings — best heading for a paragraph (tests main idea)",
      "Matching Information — locate specific details in lettered paragraphs",
      "Matching Features — match statements to people / dates / places",
      "Matching Sentence Endings — join first half to correct ending",
    ],
  },
  {
    group: "True/False/Not Given & Yes/No/Not Given",
    items: [
      "T/F/NG — does statement agree with facts in the passage?",
      "Y/N/NG — does statement agree with the writer's opinion?",
    ],
  },
  {
    group: "Multiple Choice",
    items: ["Pick correct answer (A–D) or multiple from a longer list"],
  },
  {
    group: "Completion",
    items: [
      "Sentence completion using words from the text",
      "Summary / note / table / flow-chart completion",
    ],
  },
  {
    group: "Short Answer",
    items: ["Direct answers within a word limit (e.g. NO MORE THAN TWO WORDS)"],
  },
  {
    group: "Labelling",
    items: ["Diagram / plan / map labelling based on the text"],
  },
];

const READING_STEPS = [
  "Read headings / type of questions",
  "Read instructions",
  "Read questions",
  "Underline the keywords",
  "Skimming",
  "Scanning",
  "Grammar",
];

const WRITING_FORMAT = [
  { stage: "Introduction", text: "The given graph illustrates…" },
  { stage: "Overall", text: "In general, it can be clearly inferred that…" },
  {
    stage: "Body Paragraph 1",
    text:
      "Having a closer look at the graph… Additionally… It is noteworthy that… Apart from this… Likewise… Interestingly…",
  },
  { stage: "Body Paragraph 2", text: "Furthermore… Next… Moreover…" },
];

const WRITING_VOCAB = [
  { k: "Increase", v: "rise, elevate, grow, climb, surge, soar, escalate" },
  { k: "Decrease", v: "fall, decline, drop, decrease, dip, plummet" },
  {
    k: "Adverbs",
    v: "slightly, gradually, steadily, moderately, significantly, sharply, dramatically",
  },
  {
    k: "No change",
    v: "remained stable, stayed constant, showed no change, plateaued, leveled off",
  },
  {
    k: "Comparison",
    v: "higher/lower than, more/less than, compared to, in contrast, whereas, while",
  },
  { k: "Show", v: "illustrates, shows, presents, depicts, compares" },
];

const ESSAY_TYPES = [
  "Opinion Essay",
  "Discussive Essay",
  "Two-part Essay",
  "Advantages & Disadvantages Essay",
  "Direct Question Essay",
];

// ---- GT Writing Task 1: Letter (per IDP article) ----
const GT_LETTER_FEATURES = [
  "Purpose of the letter is clearly presented",
  "Tone of the letter is appropriate (formal / informal)",
  "All bullet points from the prompt are presented and extended",
  "Format is correct — greeting, body, closing",
];

const GT_LETTER_TYPES = [
  {
    style: "Formal",
    items: [
      "Letter of complaint (product, service, experience)",
      "Letter of request (refund, repair, reservation)",
      "Letter of enquiry (information, booking)",
      "Letter of recommendation (job, colleague)",
      "Letter of suggestion (ideas, plans, solutions)",
    ],
  },
  {
    style: "Informal",
    items: [
      "Letter of invitation (party, dinner, celebration)",
      "Letter of request (asking for advice / help)",
      "Letter of thanks or appreciation",
      "Letter of suggestion (ideas, plans, solutions)",
    ],
  },
];

const GT_TONE_PAIRS = [
  ["Request", "Ask"],
  ["Purchase", "Buy"],
  ["Could / Would", "Can / Will"],
  ["At your earliest convenience", "When you are free"],
  ["Respond", "Write back / reply"],
  ["Cannot", "Can't"],
  ["Furthermore", "And / also"],
  ["Can I suggest", "Can I tell you"],
  ["As you described above", "As I mentioned before"],
  ["Yours sincerely / faithfully", "Best wishes / love"],
];

const GT_SALUTATIONS = [
  ["Dear Sir / Madam", "Yours faithfully", "Formal — recipient unknown"],
  ["Dear Mr / Ms Smith", "Yours sincerely", "Formal — recipient named"],
  ["Dear John", "Best wishes / Kind regards", "Informal — friend or colleague"],
];

const CHART_TYPES = [
  "Line Graph",
  "Bar Chart",
  "Pie Charts",
  "Table Charts",
  "Process Diagram",
  "Map Diagram",
];

const SPEAKING_PARTS = [
  {
    part: "Part 1 — Introduction & Interview",
    timing: "4–5 min",
    detail:
      "Examiner confirms identity, then interviews on familiar topics (home, school, work).",
  },
  {
    part: "Part 2 — Individual Long Turn",
    timing: "3–4 min (1 min prep)",
    detail:
      "Speak 1–2 min on a cue-card topic. Examiner asks 1–2 rounding-off questions.",
  },
  {
    part: "Part 3 — Two-way Discussion",
    timing: "7–8 min",
    detail: "Abstract discussion thematically linked to the Part 2 topic.",
  },
];

const SPEAKING_CRITERIA = [
  "Fluency and coherence",
  "Lexical resource",
  "Grammatical range and accuracy",
  "Pronunciation",
];

const BAND_SENTENCES = [
  { b: "3", s: "I do exercise." },
  { b: "4", s: "I do exercise every day." },
  { b: "5", s: "I do exercise every day because it is good." },
  { b: "6", s: "I do exercise every day because it is good for my health." },
  { b: "7", s: "I exercise daily as it is beneficial for my overall health." },
  {
    b: "8",
    s:
      "I engage in daily exercise as it significantly improves my physical and mental well-being.",
  },
  {
    b: "9",
    s:
      "I consistently engage in physical exercise, as it plays a crucial role in enhancing both my physical fitness and mental well-being.",
  },
];

const LISTENING_BANDS = [
  ["39–40", "9"],
  ["37–38", "8.5"],
  ["35–36", "8"],
  ["32–34", "7.5"],
  ["30–31", "7"],
  ["26–29", "6.5"],
  ["23–25", "6"],
  ["18–22", "5.5"],
  ["16–17", "5"],
  ["13–15", "4.5"],
  ["10–12", "4"],
];

// Academic Reading — anchored to official IDP India figures
// (IDP publishes: 15→5, 23→6, 30→7, 35→8 — full table aligns with these)
const ACADEMIC_READING_BANDS = [
  ["39–40", "9"],
  ["37–38", "8.5"],
  ["35–36", "8"],
  ["33–34", "7.5"],
  ["30–32", "7"],
  ["27–29", "6.5"],
  ["23–26", "6"],
  ["19–22", "5.5"],
  ["15–18", "5"],
  ["13–14", "4.5"],
  ["10–12", "4"],
];

// General Training Reading — anchored to official IDP India figures
// (IDP publishes: 15→4, 23→5, 30→6, 34→7, 38→8 — more answers needed for the same band)
const GT_READING_BANDS = [
  ["40", "9"],
  ["39", "8.5"],
  ["37–38", "8"],
  ["36", "7.5"],
  ["34–35", "7"],
  ["32–33", "6.5"],
  ["30–31", "6"],
  ["27–29", "5.5"],
  ["23–26", "5"],
  ["19–22", "4.5"],
  ["15–18", "4"],
];

// ---- READY RECKONER DATA (verified May 2026) ----
const RR_WHO = [
  {
    q: "Who takes it?",
    a:
      "Anyone whose first language is not English and who wants to study, work, or migrate to an English-speaking country (UK, Canada, USA, Australia, New Zealand, Ireland, Germany and others). Around 4 million people take it each year.",
  },
  {
    q: "Who owns the test / content?",
    a:
      "IELTS is jointly owned by three partners — the British Council, IDP: IELTS Australia, and Cambridge University Press & Assessment. They are collectively referred to as the 'IELTS Partners'. Cambridge develops and quality-controls the test content.",
  },
  {
    q: "Who conducts it in India?",
    a:
      "In India the test is delivered by IDP Education India Pvt. Ltd. (and historically the British Council). IDP operates the booking, test centres, and results delivery nationwide.",
  },
];

const RR_WHATWHEN = [
  {
    q: "What is being assessed?",
    a:
      "Four skills on a 0–9 band scale: Listening, Reading, Writing, Speaking. Total test time is about 2 hours 45 minutes.",
  },
  {
    q: "When can you take it?",
    a:
      "Year-round. In 2026 IELTS Academic on Paper has 48 dates and General Training on Paper has 24 dates; computer-delivered has far more frequent slots. Test days are usually Thursdays and Saturdays.",
  },
  {
    q: "How is it conducted?",
    a:
      "Two formats: IELTS on Paper and IELTS on Computer. Listening, Reading and Writing are sat in one sitting; the Speaking test (face-to-face with an examiner) may be on the same day or a few days before/after.",
  },
  {
    q: "How long are scores valid?",
    a: "IELTS results are valid for 2 years from the test date.",
  },
];

const RR_TESTTYPES = [
  {
    name: "IELTS Academic",
    use: "University admission (UG/PG) abroad.",
  },
  {
    name: "IELTS General Training",
    use: "Migration, work, or non-academic training.",
  },
  {
    name: "IELTS for UKVI",
    use: "UK Visas & Immigration — extra Home-Office security/ID protocols.",
  },
  {
    name: "IELTS Life Skills (A1 & B1)",
    use: "UK family & settlement visas — speaking & listening only.",
  },
  {
    name: "One Skill Retake (OSR)",
    use: "Retake just one of the four skills (computer-delivered only).",
  },
];

// Fees verified from official IDP India site, 2026
const RR_FEES = [
  ["IELTS on Paper (Academic / GT)", "₹19,000"],
  ["IELTS on Computer (Academic / GT)", "₹19,000"],
  ["IELTS for UKVI (Paper or Computer)", "₹19,250"],
  ["IELTS Life Skills (A1 & B1)", "₹18,000"],
  ["One Skill Retake (OSR)", "₹12,650"],
];

const RR_OTHERFEES = [
  ["Rescheduling / Transfer (Academic/GT)", "₹4,750"],
  ["Rescheduling — UKVI", "₹4,850"],
  ["Rescheduling — One Skill Retake", "₹3,200"],
  ["Enquiry on Results / Rechecking (Academic/GT)", "₹14,250"],
  ["Additional TRF — first 5 reports", "Free"],
  ["Additional TRF — each extra university", "₹350"],
];

const RR_CANCEL = [
  "Cancel 9+ days before test → 25% fee deducted, balance refunded in 7–10 working days.",
  "Cancel less than 9 days before → 25% of fee charged (Academic/GT).",
  "For UKVI/Life Skills: >14 days = 75% refund · within 14 days = 50% · within 2 days = 25% · on/after test day = no refund.",
  "Minor without valid parent/guardian ID on test day → not permitted to sit; 75% refunded.",
];

const RR_PAYMENT = [
  "Credit / Debit card (Visa, Mastercard) & Net Banking",
  "Demand Draft — payable to 'IDP EDUCATION INDIA PRIVATE LIMITED', New Delhi",
  "Bank deposit at ICICI or HDFC branches via deposit slip",
];

const COUNCILOR_TIPS = [
  {
    title: "Diagnostic First",
    body:
      "Run a short band-comparison exercise (see Band Scales) so the student can see the gap between Band 5 and Band 7 phrasing before any teaching begins.",
  },
  {
    title: "One Skill Per Session",
    body:
      "Don't blend modules. Anchor each session to a single skill, model it live, then have the student practice the matching question type.",
  },
  {
    title: "Timing Drills",
    body:
      "Reinforce the clock: Listening plays once, Reading is 20 min/section, Writing is 20+40 min. Practice under time from week one.",
  },
  {
    title: "Vocabulary Upgrades",
    body:
      "Teach the increase/decrease/adverb banks for Task 1, and linking phrases for Speaking Part 3. Upgrading word choice is the fastest route from Band 6 to 7.",
  },
];

// ============================================================
//  SMALL UI PRIMITIVES
// ============================================================

function SectionTitle({ children, accent }) {
  return (
    <h2
      style={{
        fontFamily: FONT_DISPLAY,
        fontSize: "1.9rem",
        fontWeight: 600,
        color: C.ink,
        margin: "0 0 6px",
        lineHeight: 1.1,
      }}
    >
      <span style={{ color: accent }}>—</span> {children}
    </h2>
  );
}

function Card({ children, accent, style }) {
  return (
    <div
      style={{
        background: C.card,
        border: `1px solid ${C.line}`,
        borderLeft: `4px solid ${accent || C.line}`,
        borderRadius: 10,
        padding: "18px 20px",
        boxShadow: "0 1px 0 rgba(0,0,0,0.02), 0 8px 24px -18px rgba(0,0,0,0.35)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function Pill({ children, accent }) {
  return (
    <span
      style={{
        display: "inline-block",
        fontSize: ".72rem",
        fontWeight: 600,
        letterSpacing: ".04em",
        textTransform: "uppercase",
        color: accent,
        background: `${accent}14`,
        border: `1px solid ${accent}33`,
        padding: "3px 9px",
        borderRadius: 999,
      }}
    >
      {children}
    </span>
  );
}

// ============================================================
//  PANELS
// ============================================================

function OverviewPanel() {
  const acc = MODULES.overview.accent;
  return (
    <div>
      <SectionTitle accent={acc}>IELTS Test Overview</SectionTitle>
      <p style={pLead}>
        The four modules at a glance — share this with every new student in
        session one.
      </p>
      <div style={{ display: "grid", gap: 14 }}>
        {TEST_MODULES.map((m) => (
          <Card key={m.name} accent={acc}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <h3 style={h3}>{m.name}</h3>
              <Pill accent={acc}>{m.duration}</Pill>
            </div>
            <div style={gridTwo}>
              <KV k="Sections" v={m.sections} />
              <KV k="Question types" v={m.qtypes} />
              <KV k="Skills tested" v={m.skills} />
            </div>
            <p style={tipBox(acc)}>💡 {m.tip}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

function ListeningPanel() {
  const acc = MODULES.listening.accent;
  return (
    <div>
      <SectionTitle accent={acc}>Listening</SectionTitle>
      <p style={pLead}>30 minutes · 4 sections · audio plays only once.</p>
      <Card accent={acc} style={{ marginBottom: 14 }}>
        <h3 style={h3}>Question Types — Visual Guide</h3>
        <p style={{ ...li, color: C.muted, marginBottom: 4 }}>
          Illustrative formats for explaining each Listening task to students.
          (Teaching aids — not actual test items.)
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: 16,
          }}
        >
          {LISTENING_QTYPES.map((q) => {
            const Viz = LISTENING_VISUALS[q];
            return (
              <div key={q}>
                <Pill accent={acc}>{q}</Pill>
                {Viz && <Viz />}
              </div>
            );
          })}
        </div>
      </Card>
      <Card accent={acc}>
        <h3 style={h3}>Practice Focus</h3>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {LISTENING_PRACTICE.map((p) => (
            <Pill key={p} accent={acc}>
              {p}
            </Pill>
          ))}
        </div>
        <div style={{ maxWidth: 340 }}>
          <ListenDetailViz />
        </div>
        <p style={{ ...tipBox(acc), marginTop: 14 }}>
          💡 Train students on synonyms — answers rarely use the exact word
          from the question.
        </p>
      </Card>
    </div>
  );
}

function ReadingPanel() {
  const acc = MODULES.reading.accent;
  return (
    <div>
      <SectionTitle accent={acc}>Reading</SectionTitle>
      <p style={pLead}>
        60 minutes · 40 questions ·{" "}
        <b>Academic:</b> 3 long passages ·{" "}
        <b>General Training:</b> 3 sections with ~5 shorter texts (everyday,
        workplace, then one longer general-interest text).
      </p>

      <Card accent={acc} style={{ marginBottom: 14 }}>
        <h3 style={h3}>The 7-Step Approach</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {READING_STEPS.map((s, i) => (
            <span key={s} style={stepChip(acc)}>
              <b style={{ color: acc }}>{i + 1}</b> {s}
            </span>
          ))}
        </div>
      </Card>

      <div style={{ display: "grid", gap: 12 }}>
        {READING_QTYPES.map((grp) => {
          const RVz =
            grp.group.startsWith("Matching")
              ? MatchHeadingsViz
              : grp.group.startsWith("True")
              ? TFNGViz
              : READING_VISUALS[grp.group] || null;
          return (
            <Card key={grp.group} accent={acc}>
              <h3 style={{ ...h3, fontSize: "1.05rem" }}>{grp.group}</h3>
              <ul style={ul}>
                {grp.items.map((it) => (
                  <li key={it} style={li}>
                    {it}
                  </li>
                ))}
              </ul>
              {RVz && (
                <div style={{ maxWidth: 340 }}>
                  <RVz />
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}

function WritingPanel() {
  const acc = MODULES.writing.accent;
  const [tab, setTab] = useState("task1ac");
  return (
    <div>
      <SectionTitle accent={acc}>Writing</SectionTitle>
      <p style={pLead}>
        60 minutes · 2 tasks. <b>Task 1</b> (150 words, 20 min) differs by test
        type — Academic = report on a chart/diagram; General Training = letter.
        <b> Task 2</b> (250 words, 40 min) is an essay, the same format for
        both. Task 2 carries double weightage.
      </p>

      <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
        {[
          ["task1ac", "Task 1 · Academic (Report)"],
          ["task1gt", "Task 1 · General (Letter)"],
          ["task2", "Task 2 · Essay"],
        ].map(([id, lbl]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            style={tabBtn(tab === id, acc)}
          >
            {lbl}
          </button>
        ))}
      </div>

      {/* -------- ACADEMIC TASK 1 -------- */}
      {tab === "task1ac" && (
        <div style={{ display: "grid", gap: 14 }}>
          <Card accent={acc}>
            <h3 style={h3}>Chart &amp; Diagram Types — Visual Guide</h3>
            <p style={{ ...li, color: C.muted, marginBottom: 4 }}>
              Academic Task 1 = report the information from a visual (line
              graph, bar chart, pie, table, process or map). 150 words.
              Illustrative examples below — teaching aids, not actual test
              items.
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                gap: 16,
              }}
            >
              {CHART_TYPES.map((c) => {
                const Viz = TASK1_VISUALS[c];
                return (
                  <div key={c}>
                    <Pill accent={acc}>{c}</Pill>
                    {Viz && <Viz />}
                  </div>
                );
              })}
            </div>
          </Card>
          <Card accent={acc}>
            <h3 style={h3}>Report Structure</h3>
            {WRITING_FORMAT.map((f) => (
              <div key={f.stage} style={{ marginBottom: 10 }}>
                <Pill accent={acc}>{f.stage}</Pill>
                <p style={{ ...li, marginTop: 6 }}>{f.text}</p>
              </div>
            ))}
          </Card>
          <Card accent={acc}>
            <h3 style={h3}>Useful Vocabulary</h3>
            <div style={gridTwo}>
              {WRITING_VOCAB.map((row) => (
                <KV key={row.k} k={row.k} v={row.v} />
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* -------- GENERAL TRAINING TASK 1 (LETTER) -------- */}
      {tab === "task1gt" && (
        <div style={{ display: "grid", gap: 14 }}>
          <Card accent={acc}>
            <h3 style={h3}>What Examiners Look For (Task Achievement)</h3>
            <p style={{ ...li, color: C.muted, marginBottom: 8 }}>
              Per IDP IELTS — four features that drive your task-achievement
              score on a GT letter.
            </p>
            <ol style={ol}>
              {GT_LETTER_FEATURES.map((f) => (
                <li key={f} style={li}>{f}</li>
              ))}
            </ol>
            <div style={{ maxWidth: 360, marginTop: 8 }}>
              <LetterFormatViz />
            </div>
          </Card>

          <Card accent={acc}>
            <h3 style={h3}>Letter Types — Formal vs Informal</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 14,
              }}
            >
              {GT_LETTER_TYPES.map((grp) => (
                <div key={grp.style}>
                  <Pill accent={acc}>{grp.style}</Pill>
                  <ul style={{ ...ul, marginTop: 6 }}>
                    {grp.items.map((it) => (
                      <li key={it} style={li}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>

          <Card accent={acc}>
            <h3 style={h3}>Greeting → Closing must match</h3>
            <table style={feeTable}>
              <thead>
                <tr>
                  <th style={{ ...feeTd, fontWeight: 600 }}>Greeting</th>
                  <th style={{ ...feeTd, fontWeight: 600 }}>Closing</th>
                  <th style={{ ...feeTd, fontWeight: 600 }}>When to use</th>
                </tr>
              </thead>
              <tbody>
                {GT_SALUTATIONS.map(([g, c, w]) => (
                  <tr key={g}>
                    <td style={feeTd}><b style={{ color: acc }}>{g}</b></td>
                    <td style={feeTd}><b style={{ color: acc }}>{c}</b></td>
                    <td style={{ ...feeTd, color: C.muted }}>{w}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card accent={acc}>
            <h3 style={h3}>Tone — Formal ↔ Informal Pairs</h3>
            <p style={{ ...li, color: C.muted, marginBottom: 8 }}>
              Teach students these as paired upgrades. The same idea, two
              registers.
            </p>
            <table style={feeTable}>
              <thead>
                <tr>
                  <th style={{ ...feeTd, fontWeight: 600 }}>Formal</th>
                  <th style={{ ...feeTd, fontWeight: 600 }}>Informal</th>
                </tr>
              </thead>
              <tbody>
                {GT_TONE_PAIRS.map(([f, i]) => (
                  <tr key={f}>
                    <td style={feeTd}>{f}</td>
                    <td style={{ ...feeTd, color: C.muted }}>{i}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          <Card accent={acc}>
            <h3 style={h3}>Coaching Note — Handle the Bullet Points</h3>
            <p style={li}>
              Every GT prompt gives three bullet points. <b>All three</b> must
              be addressed. Watch for hidden multi-part bullets — "describe
              when <i>and</i> why", or plurals like "types of accommodation"
              (means more than one). Each bullet earns its own paragraph in the
              body. No addresses required.
            </p>
          </Card>
        </div>
      )}

      {/* -------- TASK 2 -------- */}
      {tab === "task2" && (
        <div style={{ display: "grid", gap: 14 }}>
          <Card accent={acc}>
            <h3 style={h3}>Essay Types</h3>
            <ul style={ul}>
              {ESSAY_TYPES.map((e) => (
                <li key={e} style={li}>
                  {e}
                </li>
              ))}
            </ul>
          </Card>
          <Card accent={acc}>
            <h3 style={h3}>Coaching Note</h3>
            <p style={li}>
              Identify the essay type from the prompt first — the structure
              follows from it. A 250-word essay needs an introduction, two
              developed body paragraphs, and a conclusion, written in roughly 40
              minutes. Task 2 is the same for Academic and General Training,
              and counts for two-thirds of the Writing band.
            </p>
          </Card>
        </div>
      )}
    </div>
  );
}

function SpeakingPanel() {
  const acc = MODULES.speaking.accent;
  return (
    <div>
      <SectionTitle accent={acc}>Speaking</SectionTitle>
      <p style={pLead}>11–14 minutes · face-to-face · three parts.</p>

      <Card accent={acc} style={{ marginBottom: 14 }}>
        <h3 style={h3}>Assessment Criteria</h3>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {SPEAKING_CRITERIA.map((c) => (
            <Pill key={c} accent={acc}>
              {c}
            </Pill>
          ))}
        </div>
      </Card>

      <div style={{ display: "grid", gap: 12 }}>
        {SPEAKING_PARTS.map((p) => (
          <Card key={p.part} accent={acc}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <h3 style={{ ...h3, fontSize: "1.05rem" }}>{p.part}</h3>
              <Pill accent={acc}>{p.timing}</Pill>
            </div>
            <p style={li}>{p.detail}</p>
            {p.part.startsWith("Part 2") && (
              <div style={{ maxWidth: 340 }}>
                <CueCardViz />
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  );
}

function BandsPanel() {
  const acc = MODULES.bands.accent;
  return (
    <div>
      <SectionTitle accent={acc}>Band Scales</SectionTitle>
      <p style={pLead}>
        Use these to show students exactly what "one band higher" looks like.
      </p>

      <Card accent={acc} style={{ marginBottom: 14 }}>
        <h3 style={h3}>Band-wise Sentence Comparison</h3>
        <p style={{ ...li, marginBottom: 12, color: C.muted }}>
          Base idea: talking about exercise.
        </p>
        <div style={{ display: "grid", gap: 8 }}>
          {BAND_SENTENCES.map((row) => (
            <div key={row.b} style={bandRow}>
              <span style={bandTag(acc)}>Band {row.b}</span>
              <span style={{ ...li, margin: 0 }}>{row.s}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card accent={acc}>
        <h3 style={h3}>Listening Band Scores (raw → band)</h3>
        <p style={{ ...li, color: C.muted, marginBottom: 10 }}>
          One unified table — Academic and General Training use the same scale.
        </p>
        <BandGrid rows={LISTENING_BANDS} acc={acc} />
      </Card>

      <Card accent={MODULES.reading.accent} style={{ marginTop: 14 }}>
        <h3 style={h3}>Academic Reading Band Scores</h3>
        <p style={{ ...li, color: C.muted, marginBottom: 10 }}>
          Academic passages are denser, so fewer correct answers are needed for
          the same band. Anchor points published by IDP: 15→5, 23→6, 30→7,
          35→8.
        </p>
        <BandGrid rows={ACADEMIC_READING_BANDS} acc={MODULES.reading.accent} />
      </Card>

      <Card accent={MODULES.reading.accent} style={{ marginTop: 14 }}>
        <h3 style={h3}>General Training Reading Band Scores</h3>
        <p style={{ ...li, color: C.muted, marginBottom: 10 }}>
          GT texts are everyday/workplace material — easier, so you need{" "}
          <b>more</b> correct answers for the same band. IDP anchors: 15→4,
          23→5, 30→6, 34→7, 38→8.
        </p>
        <BandGrid rows={GT_READING_BANDS} acc={MODULES.reading.accent} />
        <p style={{ ...li, color: C.muted, fontSize: ".8rem", marginTop: 10, fontStyle: "italic" }}>
          Conversion is indicative — Cambridge adjusts slightly per test version.
        </p>
      </Card>
    </div>
  );
}

function BandGrid({ rows, acc }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
        gap: 8,
      }}
    >
      {rows.map(([range, band]) => (
        <div key={range} style={scoreCell(acc)}>
          <div style={{ fontSize: ".8rem", color: C.muted }}>{range}</div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: "1.5rem",
              fontWeight: 600,
              color: acc,
            }}
          >
            {band}
          </div>
        </div>
      ))}
    </div>
  );
}

function ReckonerPanel() {
  const acc = MODULES.reckoner.accent;
  return (
    <div>
      <SectionTitle accent={acc}>IELTS Ready Reckoner</SectionTitle>
      <p style={pLead}>
        The full who / what / when / how of IELTS — ownership, conduct, test
        types and India fees. A quick-reference fact sheet for councilors.
      </p>

      <Card accent={acc} style={{ marginBottom: 14 }}>
        <h3 style={h3}>Who is Behind the Test</h3>
        {RR_WHO.map((r) => (
          <div key={r.q} style={{ marginBottom: 12 }}>
            <Pill accent={acc}>{r.q}</Pill>
            <p style={{ ...li, marginTop: 6 }}>{r.a}</p>
          </div>
        ))}
      </Card>

      <Card accent={acc} style={{ marginBottom: 14 }}>
        <h3 style={h3}>What, When &amp; How it is Conducted</h3>
        {RR_WHATWHEN.map((r) => (
          <div key={r.q} style={{ marginBottom: 12 }}>
            <Pill accent={acc}>{r.q}</Pill>
            <p style={{ ...li, marginTop: 6 }}>{r.a}</p>
          </div>
        ))}
      </Card>

      <Card accent={acc} style={{ marginBottom: 14 }}>
        <h3 style={h3}>Test Types</h3>
        <div style={{ display: "grid", gap: 8 }}>
          {RR_TESTTYPES.map((t) => (
            <div key={t.name} style={bandRow}>
              <span style={{ ...bandTag(acc), width: 150, fontSize: ".68rem" }}>
                {t.name}
              </span>
              <span style={{ ...li, margin: 0 }}>{t.use}</span>
            </div>
          ))}
        </div>
      </Card>

      <Card accent={acc} style={{ marginBottom: 14 }}>
        <h3 style={h3}>Fees in India — 2026</h3>
        <table style={feeTable}>
          <tbody>
            {RR_FEES.map(([label, fee]) => (
              <tr key={label}>
                <td style={feeTd}>{label}</td>
                <td style={{ ...feeTd, textAlign: "right", fontWeight: 600, color: acc }}>
                  {fee}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <p style={{ ...li, color: C.muted, marginTop: 8, fontSize: ".82rem" }}>
          Fee is uniform across all cities and centres (Chennai, Mumbai, Delhi,
          Ahmedabad, etc.). Source: official IDP IELTS India, effective Apr 2026.
        </p>
      </Card>

      <Card accent={acc} style={{ marginBottom: 14 }}>
        <h3 style={h3}>Other Charges</h3>
        <table style={feeTable}>
          <tbody>
            {RR_OTHERFEES.map(([label, fee]) => (
              <tr key={label}>
                <td style={feeTd}>{label}</td>
                <td style={{ ...feeTd, textAlign: "right", fontWeight: 600, color: acc }}>
                  {fee}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <div style={{ display: "grid", gap: 14, gridTemplateColumns: "1fr" }}>
        <Card accent={acc}>
          <h3 style={h3}>Cancellation &amp; Refund</h3>
          <ul style={ul}>
            {RR_CANCEL.map((c) => (
              <li key={c} style={li}>
                {c}
              </li>
            ))}
          </ul>
        </Card>
        <Card accent={acc}>
          <h3 style={h3}>Payment Methods</h3>
          <ul style={ul}>
            {RR_PAYMENT.map((p) => (
              <li key={p} style={li}>
                {p}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}

function ResourcesPanel() {
  const acc = MODULES.resources.accent;
  return (
    <div>
      <SectionTitle accent={acc}>Councilor Resources</SectionTitle>
      <p style={pLead}>
        Quick coaching principles for the Learn with Sam &amp; Ash workflow.
      </p>
      <div style={{ display: "grid", gap: 12 }}>
        {COUNCILOR_TIPS.map((t) => (
          <Card key={t.title} accent={acc}>
            <h3 style={h3}>{t.title}</h3>
            <p style={li}>{t.body}</p>
          </Card>
        ))}
        <Card accent={acc}>
          <h3 style={h3}>Session Flow Cheat-Sheet</h3>
          <ol style={ol}>
            <li style={li}>Diagnostic band check (5 min)</li>
            <li style={li}>Teach one skill + model it live (15 min)</li>
            <li style={li}>Timed practice on matching question type (20 min)</li>
            <li style={li}>Review errors + assign homework (10 min)</li>
          </ol>
        </Card>
      </div>
    </div>
  );
}

// ---- shared mini components ----
function KV({ k, v }) {
  return (
    <div>
      <div
        style={{
          fontSize: ".7rem",
          textTransform: "uppercase",
          letterSpacing: ".05em",
          color: C.muted,
          fontWeight: 600,
        }}
      >
        {k}
      </div>
      <div style={{ fontSize: ".92rem", color: C.ink, lineHeight: 1.4 }}>
        {v}
      </div>
    </div>
  );
}

// ============================================================
//  ROOT
// ============================================================

export default function App() {
  const [active, setActive] = useState("overview");
  const [query, setQuery] = useState("");

  const panels = {
    overview: <OverviewPanel />,
    listening: <ListeningPanel />,
    reading: <ReadingPanel />,
    writing: <WritingPanel />,
    speaking: <SpeakingPanel />,
    bands: <BandsPanel />,
    reckoner: <ReckonerPanel />,
    resources: <ResourcesPanel />,
  };

  const navKeys = Object.keys(MODULES);
  const filtered = useMemo(() => {
    if (!query.trim()) return navKeys;
    return navKeys.filter((k) =>
      MODULES[k].label.toLowerCase().includes(query.toLowerCase())
    );
  }, [query]);

  return (
    <div
      style={{
        fontFamily: FONT_BODY,
        background: C.paper,
        backgroundImage:
          "radial-gradient(circle at 12% 8%, rgba(21,96,92,0.06), transparent 40%), radial-gradient(circle at 90% 90%, rgba(181,72,42,0.06), transparent 40%)",
        minHeight: "100vh",
        color: C.ink,
        display: "flex",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,600&family=Outfit:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; }
        .nav-btn:hover { background: rgba(0,0,0,0.04); }
        ::selection { background: ${C.gold}44; }
      `}</style>

      {/* ---- SIDEBAR ---- */}
      <aside
        style={{
          width: 256,
          flexShrink: 0,
          background: C.ink,
          color: C.paper,
          padding: "26px 18px",
          position: "sticky",
          top: 0,
          height: "100vh",
          overflowY: "auto",
        }}
      >
        <div style={{ marginBottom: 22 }}>
          <div
            style={{
              fontSize: ".68rem",
              letterSpacing: ".22em",
              textTransform: "uppercase",
              color: C.gold,
              fontWeight: 600,
            }}
          >
            Learn with Sam &amp; Ash
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: "1.45rem",
              lineHeight: 1.05,
              marginTop: 6,
            }}
          >
            IELTS Coaching
            <br />
            Knowledge Base
          </div>
        </div>

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search modules…"
          style={{
            width: "100%",
            padding: "9px 12px",
            borderRadius: 8,
            border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(255,255,255,0.06)",
            color: C.paper,
            fontFamily: FONT_BODY,
            fontSize: ".88rem",
            marginBottom: 18,
            outline: "none",
          }}
        />

        <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {filtered.map((k) => {
            const m = MODULES[k];
            const on = active === k;
            return (
              <button
                key={k}
                className="nav-btn"
                onClick={() => setActive(k)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  textAlign: "left",
                  width: "100%",
                  padding: "10px 12px",
                  borderRadius: 8,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: FONT_BODY,
                  fontSize: ".92rem",
                  fontWeight: on ? 600 : 400,
                  color: on ? C.ink : C.paper,
                  background: on ? C.paper : "transparent",
                  borderLeft: on
                    ? `4px solid ${m.accent}`
                    : "4px solid transparent",
                  transition: "all .15s",
                }}
              >
                <span style={{ fontSize: "1rem", width: 20 }}>{m.icon}</span>
                {m.label}
              </button>
            );
          })}
          {filtered.length === 0 && (
            <div style={{ fontSize: ".82rem", color: "rgba(255,255,255,0.4)" }}>
              No modules match.
            </div>
          )}
        </nav>

        <div
          style={{
            marginTop: 28,
            paddingTop: 18,
            borderTop: "1px solid rgba(255,255,255,0.12)",
            fontSize: ".72rem",
            color: "rgba(255,255,255,0.45)",
            lineHeight: 1.5,
          }}
        >
          Councilor reference tool · built from the Day 1 workshop material.
        </div>
      </aside>

      {/* ---- MAIN ---- */}
      <main style={{ flex: 1, padding: "40px clamp(20px, 5vw, 64px)", maxWidth: 980 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            marginBottom: 26,
          }}
        >
          <Pill accent={MODULES[active].accent}>
            {MODULES[active].icon} {MODULES[active].label}
          </Pill>
          <span style={{ fontSize: ".8rem", color: C.muted }}>
            IDP · International English Language Testing System
          </span>
        </div>
        {panels[active]}
      </main>
    </div>
  );
}

// ============================================================
//  STYLE OBJECTS
// ============================================================
const pLead = {
  fontSize: "1rem",
  color: C.muted,
  margin: "0 0 22px",
  maxWidth: 620,
  lineHeight: 1.5,
};
const h3 = {
  fontFamily: FONT_DISPLAY,
  fontSize: "1.15rem",
  fontWeight: 600,
  margin: "0 0 12px",
  color: C.ink,
};
const li = { fontSize: ".92rem", lineHeight: 1.55, color: "#3a352d", margin: "4px 0" };
const ul = { margin: 0, paddingLeft: 18 };
const ol = { margin: 0, paddingLeft: 20 };
const gridTwo = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: 14,
  marginTop: 14,
};
const tipBox = (acc) => ({
  marginTop: 14,
  marginBottom: 0,
  fontSize: ".88rem",
  background: `${acc}10`,
  border: `1px dashed ${acc}55`,
  borderRadius: 8,
  padding: "9px 12px",
  color: "#3a352d",
});
const tabBtn = (on, acc) => ({
  padding: "8px 16px",
  borderRadius: 999,
  border: `1px solid ${on ? acc : C.line}`,
  background: on ? acc : C.card,
  color: on ? "#fff" : C.ink,
  fontFamily: FONT_BODY,
  fontWeight: 500,
  fontSize: ".88rem",
  cursor: "pointer",
});
const stepChip = (acc) => ({
  fontSize: ".84rem",
  padding: "6px 11px",
  borderRadius: 8,
  background: `${acc}0d`,
  border: `1px solid ${acc}33`,
  color: "#3a352d",
});
const bandRow = {
  display: "flex",
  alignItems: "center",
  gap: 12,
  padding: "8px 10px",
  borderRadius: 8,
  background: "#faf6ee",
  border: `1px solid ${C.line}`,
};
const bandTag = (acc) => ({
  flexShrink: 0,
  fontSize: ".74rem",
  fontWeight: 600,
  color: "#fff",
  background: acc,
  padding: "4px 9px",
  borderRadius: 6,
  width: 64,
  textAlign: "center",
});
const scoreCell = (acc) => ({
  textAlign: "center",
  padding: "10px 6px",
  borderRadius: 8,
  background: "#faf6ee",
  border: `1px solid ${acc}33`,
});
const feeTable = { width: "100%", borderCollapse: "collapse" };
const feeTd = {
  padding: "9px 4px",
  borderBottom: `1px solid ${C.line}`,
  fontSize: ".9rem",
  color: "#3a352d",
  verticalAlign: "top",
};

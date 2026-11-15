export const SITE = {
  title: "Nabigha MOGHARBEL",
  href: "https://nabigha-mogharbel.github.io/portfolio/",
  author: "Nabigha MOGHARBEL",
  dir: "ltr",
  locale: {
    lang: "en-US",
    options: {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    },
  },


  favicon: "/favicon.ico",
  prerender: true,
  npmCDN: "https://cdn.jsdelivr.net/npm",

  license: {
    label: "CC-BY-4.0",
    href: "https://creativecommons.org/licenses/by/4.0/",
  },
}

export const PROFILE = {
  name: SITE.title,
  interests: [
    {
      title: "Modeling and system biology of bacterial growth",
      text: '"All models are wrong, but some are useful." - George Box',
    },
    {
      title: "Microbiology and biotechnology",
      text: "Production of heterologous proteins and balancing between production and bacterial growth.",
    },
    {
      title: "Structural biology and proteomics",
      text: "Findings on the systems level lead us to investigate at the molecular and structural levels.",
    },
    {
      title: "Design and presentation",
      text: "Figures and slides that explain the science, with some care for how they look.",
    },
    {
      title: "Programming",
      text: "Tools and software for analysis, interactive plots and pipelines.",
    },
    {
      title: "Genomics and evolution",
      text: "Comparative genomics and molecular evolution, currently through a Snakemake project.",
    },
  ]
}

export const NAV_LINKS = [
  { href: `/publications`, label: "Publications" },
  { href: `/lifeJourney`, label: "Life Journey" },
]



export const FOOTER = {
  iconSize: "1.5rem",
}
export const fmt = (n: number) => String(Math.round(n * 100) / 100);

export const DA1 =
  "M308 196 C312 180 330 176 338 186 C346 196 328 204 324 194 C320 184 342 178 360 182 C378 186 382 204 368 210 C354 216 342 210 350 202 C358 194 374 198 376 208 C378 218 358 222 342 218 C324 214 306 210 310 200";
export const DA2 =
  "M322 208 C332 220 356 222 368 214 C380 206 380 190 368 186 C356 182 344 190 350 198 C356 206 366 202 362 194 M316 182 C324 172 342 172 354 176";

export const RIBOS_FULL = [
  [262, 186, 40],
  [272, 214, -30],
  [287, 172, 75],
  [256, 203, 10],
  [298, 230, -60],
  [314, 164, 25],
  [336, 164, -45],
  [354, 164, 60],
  [442, 164, -20],
  [460, 164, 50],
  [498, 198, 15],
  [502, 216, -70],
  [490, 226, 35],
  [508, 186, -15],
  [404, 178, 80],
  [424, 182, -40],
  [428, 236, 20],
  [448, 186, 0],
  [466, 182, 0],
  [484, 188, 0],
];
export const RIBOS_ACE = [
  [262, 186, 40],
  [287, 172, 75],
  [298, 230, -60],
  [336, 164, -45],
  [442, 164, -20],
  [498, 198, 15],
  [448, 186, 0],
  [466, 182, 0],
];
export const isAce = (r) =>
  RIBOS_ACE.some((a) => a[0] === r[0] && a[1] === r[1] && a[2] === r[2]);
export const REMOVED = RIBOS_FULL.filter((r) => !isAce(r)); // where the acetate cell carries enzymes instead of ribosomes
export const Q_BLOBS = [
  [322, 176, 5, 3.5, 20],
  [430, 214, 5, 3.6, -25],
  [418, 196, 4.5, 3.4, 60],
  [458, 204, 5, 3.6, 10],
  [344, 238, 4.5, 3.2, -15],
  [466, 222, 4.5, 3.2, 40],
  [292, 222, 4.6, 3.2, 30],
  [270, 176, 4.6, 3.2, -40],
  [312, 238, 4.5, 3.2, 15],
  [356, 236, 4, 3, 70],
];
export const SYN_X = [330, 415, 445];
export const MEDIUM = [
  [214, 72],
  [246, 104],
  [280, 68],
  [316, 108],
  [350, 76],
  [412, 104],
  [446, 70],
  [482, 108],
  [518, 74],
  [548, 112],
  [212, 150],
  [552, 160],
  [208, 214],
  [556, 228],
];

export const ribosGroup = (list, short) => {
  const mrna = short
    ? "M436 190 C446 182 456 192 466 186 S474 182 478 186"
    : "M436 190 C446 182 456 192 466 186 S480 178 494 190";
  return (
    `<path class="e-mrna" d="${mrna}"/>` +
    list
      .map(
        ([x, y, a]) =>
          `<use href="#ribo" transform="translate(${x} ${y}) rotate(${a})"/>`,
      )
      .join("")
  );
};
export const qGroup = () =>
  Q_BLOBS.map(
    ([x, y, rx, ry, a]) =>
      `<ellipse class="e-q" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})"/>`,
  ).join("");
export const enzCluster = () =>
  '<ellipse class="e-enz" cx="404" cy="206" rx="5.5" ry="4"/><ellipse class="e-enz" cx="412" cy="213" rx="4.5" ry="3.6"/><ellipse class="e-enz" cx="398" cy="214" rx="4.5" ry="3.4"/>';
export const enzExtra = () =>
  REMOVED.map(
    ([x, y, a]) =>
      `<ellipse class="e-enz" cx="${x}" cy="${y}" rx="5.6" ry="4.1" transform="rotate(${a} ${x} ${y})"/>`,
  ).join("");

export const memGroup = (kind) => {
  const top = [308, 324, 340, 356, 404, 420, 436, 452];
  const bottom = [296, 312, 458, 466];
  let s = top
    .map(
      (x) =>
        `<rect class="e-porin" x="${x}" y="135" width="4" height="10" rx="1.5"/>`,
    )
    .join("");
  s += bottom
    .map(
      (x) =>
        `<rect class="e-porin" x="${x}" y="255" width="4" height="10" rx="1.5"/>`,
    )
    .join("");
  s += `<rect class="${kind === "G" ? "e-pts" : "e-actp"}" x="372" y="147" width="16" height="11" rx="3"/>`;
  s +=
    '<rect class="e-porin" x="371.5" y="135" width="4.5" height="10" rx="1.5"/><rect class="e-porin" x="384" y="135" width="4.5" height="10" rx="1.5"/>';
  s +=
    '<rect class="e-etc" x="366" y="242" width="12" height="14" rx="3"/><rect class="e-etc" x="384" y="242" width="12" height="14" rx="3"/>';
  s +=
    '<rect class="e-etc" x="294" y="145" width="12" height="14" rx="3"/><rect class="e-etc" x="398" y="145" width="12" height="14" rx="3"/>';
  for (const x of SYN_X) {
    s += `<rect class="e-syn" x="${x - 5}" y="244" width="10" height="8" rx="2"/><rect class="e-syn" x="${x - 1.5}" y="238" width="3" height="6"/><circle class="e-syn" cx="${x}" cy="232" r="6.5"/>`;
  }
  return s;
};

export const defsMarkup = `<defs>
<g id="ribo"><ellipse class="e-rl" cx="0" cy="0" rx="5" ry="4.2"/><ellipse class="e-rs" cx="-0.8" cy="-4.6" rx="3.3" ry="2.3"/></g>
<g id="glc"><path class="e-glc" d="M0 -4.5 L3.9 -2.25 V2.25 L0 4.5 L-3.9 2.25 V-2.25Z" stroke-width="1" stroke-linejoin="round"/></g>
<g id="ace"><circle class="e-ace" cx="-2" cy="0" r="2.8"/><circle class="e-ace" cx="2.4" cy="-1.2" r="2.2"/></g>
<path id="dA1p" d="${DA1}"/>
<path id="dA2p" d="${DA2}"/>
<path id="pili" d="M300 138 l-3 -11 M316 138 l2 -12 M332 138 l-2 -10 M348 138 l3 -11 M412 138 l-3 -11 M428 138 l2 -12 M444 138 l-2 -10 M460 138 l3 -11 M330 262 l-2 10 M360 262 l3 11 M395 262 l-2 10 M430 262 l2 11"/>
<g id="caps"><rect class="e-om" x="230" y="140" width="300" height="120" rx="60" stroke-width="4"/><rect class="e-pg" x="236" y="146" width="288" height="108" rx="54" stroke-width="1.3" stroke-dasharray="2 2"/><rect class="e-im" x="242" y="152" width="276" height="96" rx="48" stroke-width="2.4"/><rect class="e-imd" x="242" y="152" width="276" height="96" rx="48" stroke-width="4" stroke-dasharray="0.1 5"/></g>
<g id="nuc"><ellipse class="e-nuc" cx="346" cy="196" rx="50" ry="28" opacity="0.75"/><use href="#dA2p" class="e-dna" stroke-width="1.6"/></g>
<g id="protsG">${qGroup()}${enzCluster()}</g>
<g id="protsA">${qGroup()}${enzCluster()}${enzExtra()}</g>
<g id="ribosG">${ribosGroup(RIBOS_FULL, false)}</g>
<g id="ribosA">${ribosGroup(RIBOS_ACE, true)}</g>
<g id="memG">${memGroup("G")}</g>
<g id="memA">${memGroup("A")}</g>
</defs>`;

export const FLAG = {
  L: [
    ["M256 249", "q-8 8 -2 18 t4 18 t-4 18", "q8 8 2 18 t-4 18 t4 18", "0s"],
    ["M305 262", "q-8 8 -2 18 t4 18 t-4 18", "q8 8 2 18 t-4 18 t4 18", "-0.7s"],
  ],
  R: [
    ["M504 249", "q8 8 2 18 t-4 18 t4 18", "q-8 8 -2 18 t4 18 t-4 18", "-0.3s"],
    ["M455 262", "q8 8 2 18 t-4 18 t4 18", "q-8 8 -2 18 t4 18 t-4 18", "-1s"],
  ],
};
export const flagella = (side) =>
  FLAG[side]
    .map(
      ([m, d1, d2, b]) =>
        `<path class="e-flag" d="${m} ${d1}"><animate attributeName="d" values="${m} ${d1};${m} ${d2};${m} ${d1}" dur="1.5s" begin="${b}" repeatCount="indefinite"/></path>`,
    )
    .join("");

// sp scales every process: 0.5 for the glucose cell, 1.5 for the acetate cell (three times slower)
export const animated = (kind, sp) => {
  const sub = kind === "G" ? "glc" : "ace";
  let s = "";
  for (const b of [0, -1.6]) {
    s += `<g><animateMotion dur="${fmt(3.2 * sp)}s" begin="${fmt(b * sp)}s" repeatCount="indefinite" path="M380 66 V150 L380 158 C384 176 398 190 404 204"/><use href="#${sub}"/><circle class="e-atp" cx="3.4" cy="-3.4" r="2" opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;0.6;0.61;1" dur="${fmt(3.2 * sp)}s" begin="${fmt(b * sp)}s" repeatCount="indefinite"/></circle></g>`;
  }
  for (const b of [0, -0.9]) {
    s += `<circle class="e-nadh" r="2.4"><animateMotion dur="${fmt(1.8 * sp)}s" begin="${fmt(b * sp)}s" repeatCount="indefinite" path="M404 210 C400 225 394 235 391 242"/></circle>`;
  }
  for (const [p, b] of [
    ["M392 255 H415 V251", 0],
    ["M392 255 H445 V251", -0.6],
    ["M372 255 H330 V251", -1.2],
  ]) {
    s += `<circle class="e-hp" r="1.8"><animateMotion dur="${fmt(1.8 * sp)}s" begin="${fmt(b * sp)}s" repeatCount="indefinite" path="${p}"/></circle>`;
  }
  let atp = [
    ["M330 226 Q300 220 276 208", 0],
    ["M415 226 Q430 205 448 190", -0.8],
    ["M445 226 Q470 210 485 190", -1.6],
  ];
  if (kind === "A") atp = atp.slice(1);
  for (const [p, b] of atp) {
    s += `<circle class="e-atp" r="3"><animateMotion dur="${fmt(2.4 * sp)}s" begin="${fmt(b * sp)}s" repeatCount="indefinite" path="${p}"/></circle>`;
  }
  const chains = [
    ["M448 190 q-4 6 1 11 t-2 11", 0],
    ["M466 186 q4 6 -1 11 t2 11 t-2 9", -1],
  ];
  if (kind === "G") chains.push(["M484 192 q-4 6 1 11 t-2 11", -2]);
  for (const [d, b] of chains) {
    s += `<path class="e-nas" pathLength="1" stroke-dasharray="1" d="${d}"><animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;0.7;1" dur="${fmt(3 * sp)}s" begin="${fmt(b * sp)}s" repeatCount="indefinite"/></path>`;
  }
  for (const x of SYN_X) {
    s += `<line class="e-rot" x1="${x}" y1="232" x2="${x}" y2="227"><animateTransform attributeName="transform" type="rotate" from="0 ${x} 232" to="360 ${x} 232" dur="${fmt(1.2 * sp)}s" repeatCount="indefinite"/></line>`;
  }
  return s;
};

export const cellInner = (kind) => {
  const isG = kind === "G";
  const sp = (isG ? 10 : 30) / 20;
  const sym = isG ? "glc" : "ace";
  const [ribos, prots, mem] = isG
    ? ["ribosG", "protsG", "memG"]
    : ["ribosA", "protsA", "memA"];
  const medium = MEDIUM.map(
    ([x, y]) => `<use href="#${sym}" x="${x}" y="${y}"/>`,
  ).join("");
  let cell =
    '<use href="#caps"/>' +
    flagella("L") +
    flagella("R") +
    '<use href="#pili" class="e-pili"/>' +
    '<use href="#nuc"/><use href="#dA1p" class="e-dna" stroke-width="2.2"/>' +
    `<use href="#${prots}"/><use href="#${ribos}"/><use href="#${mem}"/>` +
    animated(kind, sp);
  if (!isG)
    cell = `<g transform="translate(380 200) scale(0.84) translate(-380 -200)">${cell}</g>`; // acetate cells are smaller
  return `<g opacity="0.6">${medium}</g>${cell}`;
};

export const conditions = [
  {
    kind: "G",
    name: "Glucose",
    speed: "fast growth",
    mu: "0.75",
    doubling: "55 min",
    alloc: [24, 29, 43],
    note: "Many ribosomes, fewer enzymes.",
    label:
      "E. coli growing on glucose: many ribosomes, fast uptake and ATP production",
  },
  {
    kind: "A",
    name: "Acetate",
    speed: "slow growth",
    mu: "0.25",
    doubling: "2.8 h",
    alloc: [11.5, 41.5, 43],
    note: "Fewer ribosomes, more enzymes.",
    label:
      "E. coli growing on acetate: fewer ribosomes and more metabolic enzymes, everything runs about three times slower",
  },
];

export const legend = [
  { icon: '<use href="#glc"/>', label: "glucose" },
  { icon: '<use href="#ace"/>', label: "acetate" },
  { icon: '<use href="#ribo"/>', label: "ribosome (R)" },
  {
    icon: '<ellipse class="e-enz" rx="6" ry="4.4"/>',
    label: "metabolic enzyme (P)",
  },
  {
    icon: '<ellipse class="e-q" rx="6" ry="4.4"/>',
    label: "housekeeping protein (Q)",
  },
];

// Portrait slot: a photo if `photo` is set, otherwise a small drawing of the same cell.
export const portraitHtml = `<svg
    viewBox="0 0 322 303"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    role="img"
>
<title>dark/light theme</title>
    <g>
        <path
            d="M124.75 165.75L125.25 168.25L124.5 173.75L125.25 175.5L127.5 177V177.75L126.25 179.25L122.5 181.25L121 183L121.5 185.25L125.25 188.5L126 190.25L125.25 193.25L122.5 196.75V199L124 201L130 205.5L134 209.5L141 221L147.5 235.75L156.75 266.75L158.5 269.75L160.25 271.25L170.25 275.25L182.25 277.5L194.5 281L206.25 283.5L225.75 286.25L235.5 288.75L262 291L276.5 293.25L291.5 294L301 295.25L309.25 297L320.25 301L321.5 302.75H0V251L9.75 249.5L23 250.25L28.75 249L36.75 250.25H40L48.75 248.25L53 246.75L60.25 242.75L69.75 235.25L75 230L78.25 228.25L104.25 198.75L112.25 181.5L115 172.25L117 162.25L117.75 161.25L119 161L124.75 165.75ZM29.25 189L28.75 191.5L26.25 194L24.25 197.75L20.75 200L9.25 203.25L0 203V192.5L4.75 192L7.75 192.5L12.75 190L16.5 190.25L26.25 188H28L29.25 189ZM38.5 169.5L46.25 170L48.25 171L49.5 173L48.25 176.25L45.75 177.75H43.75L39.5 176.5L36 177H22L13 179.5L0 181.75V168.5L2.75 168.25L12.25 165H21.5L38.5 169.5ZM129.25 158.25L132.5 162.25L134 166L133.5 171L131 174.5L131.75 171.75L131.5 165.5L130.5 163L127.75 159.75L127.5 158.75L128 158L129.25 158.25ZM66 0.750019C66 0.750019 72.4627 0.74995 77.5 0.750019L88.5 0.75L99 0.5C99 0.5 108.8 2.25588 113.643 2.25588C114.019 2.25587 114.394 2.24503 114.767 2.22853C114.863 2.33904 114.96 2.44807 115.055 2.55764C116.104 3.76766 116.987 4.81316 117.666 5.65139C118.444 6.61135 118.598 6.86086 118.429 6.60549C120.636 9.9383 123.731 14.1089 125.671 16.8047C126.784 18.3516 127.701 19.6573 128.437 20.7666C128.631 21.0596 128.799 21.3199 128.944 21.5488C128.167 23.9648 127.746 26.5413 127.746 29.2158C127.746 37.166 131.458 44.2483 137.242 48.8272C138.975 55.0142 143.027 60.2318 148.403 63.4815C148.484 63.9279 148.571 64.3965 148.667 64.878C149.413 68.6302 150.468 72.051 151.163 74.2891C151.191 74.3783 151.218 74.466 151.244 74.5518C151.281 78.1685 151.331 82.4332 151.366 86.8057L151 86.5L148.75 86.75L148 87.75L148.25 89.75L149.5 91L151.39 90.5274C151.427 97.6303 151.398 104.617 151.165 109.201C151.088 110.715 151.015 111.984 150.949 113.048C150.182 114.794 149.202 117.152 148.338 119.832L144.75 123.25L144.5 124.5L145.5 125.5L146.876 125.271C146.803 125.532 146.708 125.857 146.576 126.283C146.563 126.325 146.548 126.371 146.532 126.421C146.278 126.712 145.845 127.22 145.38 127.83C145.158 128.121 144.242 129.316 143.324 130.986C142.932 131.7 141.819 133.77 141.057 136.655C140.756 137.793 139.009 144.235 141.736 151.657L140.75 152.25L135.5 153L133 149L132.5 146.25L136.25 132.5L138.5 117L142.5 106.25L143.25 101.75L142.75 101H141.5L139.75 102.5L137.5 106.25L136.75 109.75L135.75 111L135.25 110.25L135 104.25L133.5 94.5L131.25 91.5L128 90L126.5 87.75L124.5 68.75L123.25 62.75L122.25 60.75L121 60.5L119.75 61.75L118.75 64L117.25 70.75L114 79L110.75 84.75L108 88L103.25 92.5L100.25 94.5L92 98L86.5 99.5L78 100.5L61.75 100.75L48 98.5L35.5 93L27.5 87.5L26 87L23.25 87.5L21 87.25L19.25 85L18 81.5L13.75 73.75L1.5 42.5L0 41.5V22L2.75 21.5L4.5 19.75L6 15.5L9 10L19.25 1.75002L25.25 0.750019H31.5H37.75H47H58.5H66ZM22.25 118.5L24.75 120L25.75 121.75L26.25 125.25L28.5 128L27.5 129.5L26.25 130.25L23.25 130.5L17.75 128L7.75 127.5L7 125.75L8.25 122.75L10.75 120.25L15.5 118L19 117.75L22.25 118.5ZM29 14.25L23.25 15L20.75 16.25L18 19L14 25.75L11.75 34.75V45.25L13.5 55.5L16.25 64.75L19.5 72L26.5 81.75L32.75 87.75L37.75 91L47.25 95.25L56.25 97.25L72 98.25L77 98L82.25 97.5L94.75 94.75L103.75 89.5L108.75 84.25L111.75 79.5L114.75 72.5L117.25 62.75L118.25 49.5L117.75 41L115.25 29.5L113.5 25L110 20.75L106 15L100.449 14.5L62 14L29 14.25Z"
            fill-rule="evenodd"
            clip-rule="evenodd"
            fill="currentColor"
        />
    </g>
</svg>`;
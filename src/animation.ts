type COND = "G" | "A"
interface CONDOBJ{
        kind: COND,
        name: string,
        speed: string,
        mu: string,
        doubling: string,
        alloc: number[],
        note: string,
        label:string
}
export const conditions : CONDOBJ[] = [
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
interface FLAG {
    L: string[][],
    R: string[][]
}
const Flag: FLAG = {
    "L": [
        ["M256 249", "q-8 8 -2 18 t4 18 t-4 18", "q8 8 2 18 t-4 18 t4 18", "0s"],
        ["M305 262", "q-8 8 -2 18 t4 18 t-4 18", "q8 8 2 18 t-4 18 t4 18", "-0.7s"],
    ],
    "R": [
        ["M504 249", "q8 8 2 18 t-4 18 t4 18", "q-8 8 -2 18 t4 18 t-4 18", "-0.3s"],
        ["M455 262", "q8 8 2 18 t-4 18 t4 18", "q-8 8 -2 18 t4 18 t-4 18", "-1s"],
    ],
};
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
export const isAce = (r: number[]) =>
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

const ribosGroup = (list: number[][], short: boolean) => {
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
const qGroup = () =>
    Q_BLOBS.map(
        ([x, y, rx, ry, a]) =>
            `<ellipse class="e-q" cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${x} ${y})"/>`,
    ).join("");
const enzCluster = () =>
    '<ellipse class="e-enz" cx="404" cy="206" rx="5.5" ry="4"/><ellipse class="e-enz" cx="412" cy="213" rx="4.5" ry="3.6"/><ellipse class="e-enz" cx="398" cy="214" rx="4.5" ry="3.4"/>';
const enzExtra = () =>
    REMOVED.map(
        ([x, y, a]) =>
            `<ellipse class="e-enz" cx="${x}" cy="${y}" rx="5.6" ry="4.1" transform="rotate(${a} ${x} ${y})"/>`,
    ).join("");

const memGroup = (kind: COND) => {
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




// sp scales every process: 0.5 for the glucose cell, 1.5 for the acetate cell (three times slower)
const animated = (kind: COND, sp: number) => {
    const sub = kind === "G" ? "glc" : "ace";
    let s = "";
    for (const b of [0, -1.6]) {
        s += `<g><animateMotion dur="${fmt(3.2 * sp)}s" begin="${fmt(b * sp)}s" repeatCount="indefinite" path="M380 66 V150 L380 158 C384 176 398 190 404 204"/><use href="#${sub}"/><circle class="e-atp" cx="3.4" cy="-3.4" r="2" opacity="0"><animate attributeName="opacity" values="0;0;1;1" keyTimes="0;0.6;0.61;1" dur="${fmt(3.2 * sp)}s" begin="${fmt(b * sp)}s" repeatCount="indefinite"/></circle></g>`;
    }
    for (const b of [0, -0.9]) {
        s += `<circle class="e-nadh" r="2.4"><animateMotion dur="${fmt(1.8 * sp)}s" begin="${fmt(Number(b) * sp)}s" repeatCount="indefinite" path="M404 210 C400 225 394 235 391 242"/></circle>`;
    }
    for (const [p, b] of [
        ["M392 255 H415 V251", 0],
        ["M392 255 H445 V251", -0.6],
        ["M372 255 H330 V251", -1.2],
    ]) {
        s += `<circle class="e-hp" r="1.8"><animateMotion dur="${fmt(1.8 * sp)}s" begin="${fmt(Number(b) * sp)}s" repeatCount="indefinite" path="${p}"/></circle>`;
    }
    let atp = [
        ["M330 226 Q300 220 276 208", 0],
        ["M415 226 Q430 205 448 190", -0.8],
        ["M445 226 Q470 210 485 190", -1.6],
    ];
    if (kind === "A") atp = atp.slice(1);
    for (const [p, b] of atp) {
        s += `<circle class="e-atp" r="3"><animateMotion dur="${fmt(2.4 * sp)}s" begin="${fmt(Number(b) * sp)}s" repeatCount="indefinite" path="${p}"/></circle>`;
    }
    const chains = [
        ["M448 190 q-4 6 1 11 t-2 11", 0],
        ["M466 186 q4 6 -1 11 t2 11 t-2 9", -1],
    ];
    if (kind === "G") chains.push(["M484 192 q-4 6 1 11 t-2 11", -2]);
    for (const [d, b] of chains) {
        s += `<path class="e-nas" pathLength="1" stroke-dasharray="1" d="${d}"><animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;0.7;1" dur="${fmt(3 * sp)}s" begin="${fmt(Number(b) * sp)}s" repeatCount="indefinite"/></path>`;
    }
    for (const x of SYN_X) {
        s += `<line class="e-rot" x1="${x}" y1="232" x2="${x}" y2="227"><animateTransform attributeName="transform" type="rotate" from="0 ${x} 232" to="360 ${x} 232" dur="${fmt(1.2 * sp)}s" repeatCount="indefinite"/></line>`;
    }
    return s;
};

const flagella = (side: "L" | "R") =>
    Flag[side]
        .map(
            ([m, d1, d2, b]) =>
                `<path class="e-flag" d="${m} ${d1}"><animate attributeName="d" values="${m} ${d1};${m} ${d2};${m} ${d1}" dur="1.5s" begin="${b}" repeatCount="indefinite"/></path>`,
        )
        .join("");
export const cellInner = (kind: COND) => {
    const isG = kind === "G";
    const sp : number = (isG ? 10 : 30) / 20;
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
export interface Publication {
  id: string;
  type: "article";
  author: string[];
  title: string;
  year: number;
  journal: string;
  doi?: string;
  url?: string;
  abstract?: string;
  keywords?: string[];
  publisher?: string;
  volume?: string;
  pages?: string;
  issn?: string;
  elocationId?: string;
  eprint?: string;
}

export const publications: Publication[] = [
  {
    id: "Zodage2026",
    type: "article",
    author: [
      "Aniket Zodage",
      "Justin Chen",
      "Nabigha Mogharbel",
      "Hidde de Jong",
      "Suckjoon Jun",
    ],
    title:
      "Fluorescent proteins misreport ribosome abundance under translation inhibition",
    year: 2026,
    journal: "bioRxiv",
    doi: "10.64898/2026.09.17.752513",
    url: "https://www.biorxiv.org/content/early/2026/10/05/2026.09.17.752513",
    eprint:
      "https://www.biorxiv.org/content/early/2026/10/05/2026.09.17.752513.full.pdf",
    elocationId: "2026.09.17.752513",
    publisher: "Cold Spring Harbor Laboratory",
    keywords: [
      "Fluorescent proteins",
      "Resource allocation",
      "Translation inhibition",
      "E. coli",
    ],
    abstract: `Fluorescent proteins are widely used as quantitative reporters of protein abundance in living cells. Here we show that this relationship can break down under translation inhibition: the cellular ribosomal abundance can increase while fluorescence intensity remains unchanged or even decreases. Using fluorescent reporters of ribosome abundance in Escherichia coli and Bacillus subtilis, we find that cellular fluorescence intensity quantitatively tracks ribosome abundance, inferred by RNA-to-protein ratio, under nutrient-limited growth but that is no longer true during chloramphenicol treatment. In E. coli, the discrepancy occurs with transcriptional and translational reporters and with both ribosomal protein and ribosomal RNA promoters. To distinguish changes in fluorescence output per reporter from changes in reporter abundance, we constructed a fluorescent protein-LacZ dual reporter in which fluorescence and an independent enzymatic estimate of reporter abundance are obtained from the same protein. Under translation inhibition, LacZ-derived reporter abundance increases whereas fluorescence intensity remains approximately constant, showing that fluorescence output per unit reporter abundance decreases. In a companion study, Bakshi and colleagues demonstrate that the effect extends to other fluorescent proteins and other translation inhibitors, indicating that it is not specific to a particular fluorescent protein or translation inhibitor. Our results show that fluorescent-protein calibration can be condition-dependent and cannot be assumed to transfer across physiological perturbations.`,
  },
  {
    id: "WINALAI2026",
    type: "article",
    author: [
      "Chanidapa Winalai",
      "Nabigha Mogharbel",
      "Dominique J. Bicout",
    ],
    title: "Heterogeneity in diagnostic trajectories of ADNI participants",
    year: 2026,
    journal: "Journal of Neuroscience Methods",
    volume: "431",
    pages: "110748",
    issn: "0165-0270",
    doi: "10.1016/j.jneumeth.2026.110748",
    url: "https://www.sciencedirect.com/science/article/pii/S0165027026000786",
    keywords: [
      "ADNI",
      "Alzheimer’s disease",
      "Diagnostic trajectories",
    ],
    abstract: `Understanding Alzheimer’s Disease (AD) progression requires careful consideration of the substantial diversity observed across participants and their clinical trajectories. Using comprehensive data from the Alzheimer’s Disease Neuroimaging Initiative (ADNI), this study characterizes heterogeneity in participant demographics, cognitive performance, visit patterns, and diagnostic trajectories across 2430 individuals followed for up to 15 years. We identified significant demographic variation across diagnostic groups, with education showing particularly strong associations with diagnostic status. Cognitive performance showed very large differences across diagnostic categories, though substantial score overlap between groups helps explain the diagnostic instability observed over time. The number of diagnostic transitions strongly correlated with visit frequency, an important consideration when interpreting apparent trajectory complexity in longitudinal research. Remarkably, nearly half of all diagnostic transitions represented improvements rather than progression, challenging assumptions of unidirectional disease course. These findings clearly demonstrate that participants do not exhibits equivalent diagnostic trajectories. Therefore, we recommend that all studies utilizing DNA data for further analysis including progression modeling, clinical trial design, and interpretation of longitudinal AD studies, first conduct a trajectory analysis as described in this work.`,
  },
];
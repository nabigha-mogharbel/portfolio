export interface CV {
  id: string;
  category: "education" | "research" | "professional";
  title: string;
  orgs: string[];
  orgUrls: string[];
  startDate: string;
  endDate: string;
  location: string;
}

export const education: CV[] = [
  {
    id: "biohealth2024",
    category: "education",
    title: "MSc BioHealth Engineering",
    orgs: ["Université Grenoble Alpes"],
    orgUrls: ["https://www.univ-grenoble-alpes.fr/"],
    startDate: "2024-09",
    endDate: "2026-09",
    location: "Grenoble, France",
  },
  {
    id: "human-molecular-diagnostics",
    category: "education",
    title: "M2 Human Molecular Diagnostics",
    orgs: ["Lebanese University"],
    orgUrls: ["https://www.ul.edu.lb/"],
    startDate: "2020-09",
    endDate: "2021-10",
    location: "Lebanon",
  },
  {
    id: "cellular-molecular-biology",
    category: "education",
    title: "M1 Cellular & Molecular Biology",
    orgs: ["Lebanese University"],
    orgUrls: ["https://www.ul.edu.lb/"],
    startDate: "2019-09",
    endDate: "2020-07",
    location: "Lebanon",
  },
  {
    id: "life-earth-sciences",
    category: "education",
    title: "BSc Life & Earth Sciences",
    orgs: ["Lebanese University"],
    orgUrls: ["https://www.ul.edu.lb/"],
    startDate: "2016-09",
    endDate: "2019-07",
    location: "Lebanon",
  },
];


export const experiences: CV[] = [
  {
    id: "microcosme-m2-2026",
    category: "research",
    title: "Research Internship - Systems Biology",
    orgs: ["MICROCOSME-INRIA", "BIOP-LIPhy"],
    orgUrls: [
      "https://team.inria.fr/microcosme/",
      "https://liphy.univ-grenoble-alpes.fr/en/research/teams/biop-fluctuations-regulations-and-evolution-living-systems",
    ],
    startDate: "2026-02",
    endDate: "2026-07",
    location: "Grenoble, France",
  },
  {
    id: "microcosme-m1-2025",
    category: "research",
    title: "Research internship - Systems Biology",
    orgs: ["MICROCOSME-INRIA"],
    orgUrls: ["https://team.inria.fr/microcosme/"],
    startDate: "2025-04",
    endDate: "2025-07",
    location: "Grenoble, France",
  },
  {
    id: "epsp-timc-m1-2025",
    category: "research",
    title: "Research Intern - Data Analysis & Machine Learning",
    orgs: ["EPSP-TIMC"],
    orgUrls: [
      "https://www.timc.fr/axes-recherche/equipes-recherche/epsp/",
    ],
    startDate: "2025-02",
    endDate: "2025-04",
    location: "Grenoble, France"
  },
  {
    id: "codebrave-trainer",
    category: "professional",
    title: "Robotics and Programming Trainer",
    orgs: ["CodeBrave"],
    orgUrls: ["https://www.codebrave.org/"],
    startDate: "2024-06",
    endDate: "2025-06",
    location: "Remote",
  },
  {
    id: "vianeos-ios-developer",
    category: "professional",
    title: "iOS Developer",
    orgs: ["Vianeos"],
    orgUrls: ["https://www.vianeos.com/en/home-vianeos"],
    startDate: "2023-08",
    endDate: "2024-06",
    location: "Tripoli, Lebanon"
  },
  {
    id: "codi-tech-full-stack",
    category: "professional",
    title: "Full-Stack Developer",
    orgs: ["Codi-Tech"],
    orgUrls: ["https://www.codi-tech.com/"],
    startDate: "2022-10",
    endDate: "2023-06",
    location: "Tripoli, Lebanon",
  },
];
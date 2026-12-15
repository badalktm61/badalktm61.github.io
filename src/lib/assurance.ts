// Assurance: edit this file to add notes, charts and lectures to each level.
// `href` can be a page on this site (e.g. '/assurance-foundation-chart-book/') or a full link.
export type Material = { label: string; kind: string; href: string; note?: string };
export type Level = {
  slug: 'foundation' | 'application' | 'advisory';
  name: string;
  step: 1 | 2 | 3;
  stage: 'Begin' | 'Build' | 'Beyond';
  blurb: string;
  materials: Material[];
};

export const ASSURANCE_LEVELS: Level[] = [
  {
    slug: 'foundation',
    name: 'Foundation',
    step: 1,
    stage: 'Begin',
    blurb: 'The core ideas of assurance, explained simply, with charts for quick revision.',
    materials: [
      {
        label: 'Assurance Foundation Chart Book',
        kind: 'Chart book',
        href: '/assurance-foundation-chart-book/',
        note: '9 charts. Read online, expand, or download the PDF.',
      },
      {
        label: 'Assurance lectures (ICAN)',
        kind: 'Video lectures',
        href: 'https://www.youtube.com/playlist?list=PLTpqr2v_K_oRmCLhkjVS3KRhru_A9SLH2',
        note: 'Full playlist of 15 lectures on YouTube.',
      },
    ],
  },
  {
    slug: 'application',
    name: 'Application',
    step: 2,
    stage: 'Build',
    blurb: 'Assurance applied to practical audit questions, with worked examples.',
    materials: [],
  },
  {
    slug: 'advisory',
    name: 'Advisory',
    step: 3,
    stage: 'Beyond',
    blurb: 'Assurance beyond the syllabus: judgement and real-world cases.',
    materials: [],
  },
];

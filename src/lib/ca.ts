// CA Classes: edit this file to add subjects and study material.
// Each level has subjects; each subject has materials (charts, notes, videos, question banks).
// `href` can be a page on this site (e.g. '/assurance-foundation-chart-book/') or a full link.
export type Material = { label: string; kind: string; href: string; note?: string };
export type Subject = { name: string; summary: string; materials: Material[] };
export type CaLevel = {
  slug: 'foundation' | 'application' | 'advisory';
  name: string;
  step: 1 | 2 | 3;
  stage: 'Begin' | 'Build' | 'Beyond';
  blurb: string;
  subjects: Subject[];
};

export const CA_LEVELS: CaLevel[] = [
  {
    slug: 'foundation',
    name: 'Foundation',
    step: 1,
    stage: 'Begin',
    blurb: 'Start with the core ideas, explained simply, with charts for quick revision.',
    subjects: [
      {
        name: 'Assurance',
        summary: 'Concept of assurance, regulation, engagements, ethics, independence and confidentiality.',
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
    ],
  },
  {
    slug: 'application',
    name: 'Application',
    step: 2,
    stage: 'Build',
    blurb: 'Apply the concepts to practical questions, with worked examples and revision charts.',
    subjects: [],
  },
  {
    slug: 'advisory',
    name: 'Advisory',
    step: 3,
    stage: 'Beyond',
    blurb: 'Go beyond the syllabus: judgement, advice and real-world cases.',
    subjects: [],
  },
];

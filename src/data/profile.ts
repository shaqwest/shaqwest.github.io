export interface ToolItem {
  name: string;
  stack: string;
  description: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  details: string;
}

export interface SkillGroup {
  category: string;
  items: string;
}

export const profile = {
  name: 'Muhammad Syauqi Abdurrahman (Syauqi)',
  headline: 'Software Engineer — Full-Stack, Systems Tooling & QA',
  location: 'Yogyakarta, Indonesia (Remote-ready)',
  email: 'mhmdsyauqi05@gmail.com',
  githubUrl: 'https://github.com/shaqwest',
  githubHandle: 'github.com/shaqwest',
  resumePath: '/resume.pdf',
};

export const additionalTools: ToolItem[] = [
  {
    name: 'Context (context_app_v2)',
    stack: 'Flutter, Firebase Firestore, Manifest V3 Chrome Extension',
    description: 'Cross-platform link and note manager with browser extension sync.',
    repoUrl: 'https://github.com/shaqwest/context-eco-v2',
  },
  {
    name: 'EWE Toolkit (v5.0.0)',
    stack: 'Python, CustomTkinter, GitHub Actions (PyInstaller)',
    description: 'Batch image sorting desktop utility with automated Windows/macOS CI/CD builds.',
  },
];

export const experience: ExperienceItem[] = [
  {
    period: '2026 – Present',
    role: 'Freelance AI Data Evaluator',
    organization: 'Outlier / Alignerr / Productive Playhouse',
    summary: 'Bilingual code/model evaluation and video object-tracking annotation.',
  },
  {
    period: 'Mar 2026 – Jul 2026',
    role: 'Quality Assurance Engineer',
    organization: 'FWD (Remote)',
    summary: 'UAT and regression test execution for insurance core systems on IBM i (AS/400) and DBeaver.',
  },
  {
    period: 'Aug 2025 – Dec 2025',
    role: 'Technical Writer',
    organization: 'UGM × Ministry of Energy & Mineral Resources (MinerbaOne)',
    summary:
      'System documentation across Helpdesk, RKAB, Feasibility Study, MODI migration, and OSS BKPM sync; built Google Apps Script automation for MoM and sprint logs.',
  },
  {
    period: 'May 2025 – Aug 2025',
    role: 'Junior Odoo Developer',
    organization: 'PT Doodex Jaya Makmur',
    summary: 'Custom ERP module development and business-logic customization.',
  },
  {
    period: 'Jul 2024 – Mar 2025',
    role: 'R&D Engineer',
    organization: 'PT Stechoq Robotika Indonesia',
    summary: 'Image-based machine learning prototypes and technical demos.',
  },
  {
    period: 'May 2021 – Nov 2023',
    role: 'Web Programmer',
    organization: 'GAMANTARAY, Universitas Gadjah Mada',
    summary: 'Web application development for marine and naval research initiatives.',
  },
];

export const education: EducationItem[] = [
  {
    period: 'B.Sc. Degree',
    title: 'B.Sc. Computer Science (International Undergraduate Program)',
    institution: 'Universitas Gadjah Mada',
    details: 'Thesis: 2D CNN regularization with dropout and early stopping across MNIST, CIFAR-10, and Flowers.',
  },
  {
    period: 'Exchange',
    title: 'IISMA Exchange Semester',
    institution: 'University of Exeter (UK)',
    details: 'Selected scholarship recipient; completed coursework in Business Administration and Management.',
  },
  {
    period: 'Certification',
    title: 'TOEFL iBT',
    institution: 'ETS',
    details: 'Score: 94 / 120.',
  },
];

export const technicalIndex: SkillGroup[] = [
  {
    category: 'Languages',
    items: 'Python, Dart, TypeScript, JavaScript, SQL, C++',
  },
  {
    category: 'Frameworks & UI',
    items: 'Flutter, PySide6, CustomTkinter, Astro, Odoo',
  },
  {
    category: 'Backend & Data',
    items: 'Supabase, PostgreSQL (pgvector), Deno Edge Functions, Firebase Firestore, pandas, MongoDB',
  },
  {
    category: 'QA, Automation & CI/CD',
    items: 'UAT & Regression Testing, IBM i (AS/400), DBeaver, GitHub Actions, PyInstaller, Gradle, Google Apps Script',
  },
];
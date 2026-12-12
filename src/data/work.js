import osms from '@/screenshots/osms.png';
import wcdr from '@/screenshots/wcdr.png';
import mppsc from '@/screenshots/mppsc.png';
import mpbse from '@/screenshots/mpbse.png';
import { personalProjects } from './personalProjects';

export const links = {
  email: 'drenu5864@gmail.com',
  github: 'https://github.com/renudeshmukh940',
  linkedin: 'https://www.linkedin.com/in/renu-deshmukh-2a422a1b1/',
  hackerrank: 'https://www.hackerrank.com/profile/deshmukhrenu4',
  resume: '/RenuResume.pdf',
};

export const services = [
  {
    id: 'document-automation',
    title: 'Document automation',
    deliverables: ['PDF and image intake', 'Field validation and a review queue', 'Spreadsheet export or database integration'],
    description: 'Turn scanned forms, PDFs, and handwritten records into structured data your team can review, export, and use.',
    project: 'osms',
  },
  {
    id: 'ai-assistants',
    title: 'AI assistants & workflows',
    deliverables: ['A chat interface for your portal', 'Answers grounded in your documentation', 'Workflow integrations and handoff to staff'],
    description: 'Build assistants that answer common questions and connect repetitive tasks across the tools your team already uses.',
    project: 'chayan',
  },
  {
    id: 'analytics',
    title: 'Dashboards & reporting',
    deliverables: ['SQL data preparation', 'Interactive Power BI reports', 'Scheduled refresh and export setup'],
    description: 'Connect SQL data to Power BI reports that make trends, operational bottlenecks, and follow-up work visible.',
    project: 'mppsc',
  },
  {
    id: 'web-portals',
    title: 'Web portals & internal tools',
    deliverables: ['Application forms with validation', 'Role-based approval screens', 'Status tracking and reporting'],
    description: 'Build forms, review queues, and operational tools around the rules and approvals your process needs.',
    project: 'mpbse',
  },
];

export const professionalProjects = [
  {
    slug: 'osms',
    title: 'OSMS Document Digitization',
    organization: 'Online School Management System',
    role: 'Document processing pipeline and review interface',
    category: 'Document AI',
    description: 'Converted handwritten school registers into validated records with OCR, a review grid, and Excel export.',
    problem: 'Handwritten school registers needed to be digitized into consistent, usable records for an education workflow.',
    contributions: [
      'Built an OCR pipeline with image preprocessing and handwriting recognition using EasyOCR and Tesseract.',
      'Mapped raw recognition output to the original register columns and added validation before storage in SQL Server.',
      'Built the review grid and Excel export so operators could inspect and use the extracted records.',
    ],
    outcome: 'The workflow automated extraction and transcription while giving operators a place to review the structured output.',
    stack: ['Python', 'EasyOCR', 'Tesseract', 'SQL Server', 'Excel'],
    image: osms.src,
    link: 'https://osms.mponline.gov.in/Portal/SMS/Home/Home.aspx',
  },
  {
    slug: 'chayan',
    title: 'Chayan Recruitment Portal',
    organization: 'Women and Child Development Department',
    role: 'AI chatbot and recruitment workflows',
    category: 'AI automation',
    description: 'Deployed a portal chatbot and built workflows for applications, document review, and vacancies.',
    problem: 'The recruitment portal needed to handle recurring applicant questions alongside document verification, objections, and vacancy collection.',
    contributions: [
      'Designed and deployed an AI chatbot in the Chayan Portal using n8n workflows and LLM APIs.',
      'Developed application and document verification modules and implemented vacancy collection across administrative levels.',
      'Contributed to merit list generation, SQL optimization, and user acceptance testing.',
    ],
    outcome: 'Applicants could ask common questions inside the portal, and staff had workflows for collecting and reviewing recruitment information.',
    stack: ['n8n', 'LLM APIs', 'ASP.NET MVC', 'C#', 'SQL Server'],
    image: wcdr.src,
    link: 'https://chayan.mponline.gov.in/Portal/Services/WCDR/WCDRHome.aspx',
  },
  {
    slug: 'mppsc',
    title: 'MPPSC Examination Portal',
    organization: 'Madhya Pradesh Public Service Commission',
    role: 'Reporting, SQL workflows, and document extraction',
    category: 'Data analytics',
    description: 'Built Power BI reports for application trends, objections, and refunds, backed by optimized SQL workflows.',
    problem: 'Examination operations needed visibility into applications, objections, and refunds across a large volume of records.',
    contributions: [
      'Built Power BI dashboards for application trends, objection resolution, and refund activity.',
      'Optimized SQL queries used in application, result, and refund workflows processing more than 100,000 candidate records.',
      'Automated admit card and call letter generation and built an OCR and LLM pipeline for extracting structured requirements from rulebooks.',
    ],
    outcome: 'Staff could monitor application and refund activity from dashboards and use structured rulebook data for form generation.',
    stack: ['Power BI', 'SQL Server', 'ASP.NET MVC', 'OCR', 'LLMs'],
    image: mppsc.src,
    link: 'https://mppsc.mponline.gov.in/Portal/Examinations/MPPSC/Attestation/Home/Home.aspx',
  },
  {
    slug: 'mpbse',
    title: 'MPBSE Student Applications',
    organization: 'Madhya Pradesh Board of Secondary Education',
    role: 'Application modules, upload validation, and SQL',
    category: 'Web portals',
    description: 'Built application workflows and document quality checks for a secondary education portal.',
    problem: 'Student applications for classes 9–12 needed dependable submission and correction workflows, with quality checks on uploaded documents.',
    contributions: [
      'Developed main, late-fee, and edit application modules and contributed to result processing.',
      'Added photo and document checks, including detection of blank, blurred, or unreadable uploads.',
      'Optimized SQL queries and stored procedures and collaborated on testing and bug fixes.',
    ],
    outcome: 'The portal could catch unusable uploads before manual review and support application corrections and results.',
    stack: ['ASP.NET MVC', 'C#', 'SQL Server', 'Python', 'JavaScript'],
    image: mpbse.src,
    link: 'https://mpbse.mponline.gov.in/MPBSE/MPBSE',
  },
  {
    slug: 'ai-foundation-club',
    title: 'AI Foundation Club',
    organization: 'In-house project',
    role: 'Architecture discussions and community projects',
    category: 'Web portals',
    description: 'A community platform for sharing research and projects on transformers, LLMs, and generative AI.',
    problem: 'An AI community needed a central place to exchange research and collaborate on open-source projects.',
    contributions: ['Led architectural discussions and supported community-driven AI projects.'],
    outcome: 'The platform brings learning resources and community projects into one place.',
    stack: ['Next.js', 'React', 'Framer Motion', 'Python'],
    image: '/images/projects/aiclub.png',
    link: 'https://ai-club-sepia.vercel.app/',
  },
];

export const featuredProjects = professionalProjects.slice(0, 3);
export { personalProjects };

import Head from 'next/head';
import Link from 'next/link';
import { useRef } from 'react';
import { JourneyRoute, JourneyTimeline } from './Journey';
import { ArrowUpRight, BarChart3, Database, FileScan, MessagesSquare, Plus, Download, X } from 'lucide-react';
import { links, professionalProjects } from '@/data/work';
import { ProjectCTA } from './PortfolioSections';
import styles from './Journey.module.css';

const milestones = [
  {
    year: '2023', label: 'Data', dates: 'Mar – May 2023', icon: Database,
    title: 'From raw data to reports', employer: 'Intern · ART Technology',
    summary: 'At ART Technology, I wrote Python scripts to combine data from multiple sources and used SQL Server to prepare it for Power BI dashboards and SSRS reports.',
    insight: 'When a number looks wrong on a dashboard, I trace it back through the SQL query and the original source. I use the same approach when checking data extracted by an AI model.',
    work: ['Wrote and optimized SQL queries in SSMS and worked with SSIS.', 'Built Python scripts to collect, clean, and combine data from multiple sources.'],
    stack: ['Python', 'SQL Server', 'Power BI', 'SSRS'],
  },
  {
    year: '2023', label: 'Analytics', dates: 'Jul 2023 – Nov 2024', icon: BarChart3,
    title: 'Reporting for 100,000+ candidate records',
    summary: 'I optimized SQL queries behind the MPPSC exam portal and built dashboards for applications, objections and refunds. I also used OCR and language models to turn rulebook text into form requirements.',
    insight: 'A rulebook and a database describe the same exam in different ways. Extracting requirements into separate fields lets the team use those rules when generating application forms.',
    projects: ['mppsc'],
  },
  {
    year: '2024', label: 'Automation', dates: 'Nov 2024 – Present', icon: MessagesSquare,
    title: 'An AI assistant for applicants',
    summary: 'I connected n8n workflows to language model APIs so applicants could ask questions inside the Chayan portal. For recruitment staff, I built tools to collect vacancies and verify documents.',
    insight: 'I separate conversational help from administrative decisions. The assistant handles recurring questions, while staff use dedicated screens to review applications and documents.',
    projects: ['chayan'],
  },
  {
    year: '2026', label: 'Document AI', dates: 'Jan 2026 – Present', icon: FileScan,
    title: 'Turning handwritten registers into data',
    summary: 'I used EasyOCR and Tesseract to read handwritten school registers, matched the text to the original columns and built a review grid so operators could check the records before export.',
    insight: 'Recognizing a name is only part of the job. It also has to land in the right row and column. For school registers I paired recognition with validation and human review. For student applications I added checks for blank or blurry uploads.',
    projects: ['osms', 'mpbse'],
  },
];

function CareerCard({ entry }) {
  const dialog = useRef(null);
  const projects = (entry.projects || []).map((slug) => professionalProjects.find((project) => project.slug === slug));
  const tools = entry.stack || [...new Set(projects.flatMap((project) => project.stack))];
  return (
    <article className={styles.card}>
      <p className="site-kicker">{entry.employer || 'Software Developer · MPOnline Limited'}</p>
      <h2>{entry.title}</h2>
      <p>{entry.summary}</p>
      <ul className="tag-list">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        My contributions <Plus size={17} />
      </button>
      <dialog ref={dialog} aria-label={entry.title} onClick={(event) => {
        if (event.target === dialog.current) dialog.current.close();
      }}>
        <div>
          <button type="button" aria-label="Close contributions" onClick={() => dialog.current.close()}><X size={20} /></button>
          <p className="site-kicker">My contributions</p>
          <h2>{entry.title}</h2>
          {projects.length ? projects.map((project) => (
            <div key={project.slug}>
              <h3>{project.organization}</h3>
              <ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          )) : <ul>{entry.work.map((item) => <li key={item}>{item}</li>)}</ul>}
          <h3>What I learned</h3>
          <p>{entry.insight}</p>
        </div>
      </dialog>
      {projects.map((project) => (
        <Link key={project.slug} className="site-text-link" href={'/work/' + project.slug}>{project.title} <ArrowUpRight size={16} /></Link>
      ))}
    </article>
  );
}

export default function Experience() {
  return (
    <main>
      <Head>
        <title>Professional Journey | Renu Deshmukh</title>
        <meta name="description" content="Explore Renu Deshmukh’s work in reporting, public service platforms, and document AI at ART Technology and MPOnline." />
      </Head>
      <header className={styles.hero}>
        <div className={'site-container ' + styles.intro}>
          <div>
            <p className="site-kicker">Bhopal, India · 2023 to present</p>
            <h1>Professional<br /><em>Journey</em></h1>
            <p>From my first SQL reports to AI systems for public services, explore the projects that shaped how I build software.</p>
            <a className="site-button site-button-outline" href={links.resume} download>Download résumé <Download size={16} /></a>
          </div>
          <JourneyRoute milestones={milestones} label="Jump to a career milestone" />
        </div>
      </header>
      <JourneyTimeline milestones={milestones} label="Career milestones" Card={CareerCard} />
      <section className={'site-container ' + styles.community}>
        <div>
          <p className="site-kicker">AI Foundation Club</p>
          <h2>Learning AI together</h2>
        </div>
        <div>
          <p>I led architecture discussions for an in-house community platform where developers share research on transformers and large language models and collaborate on open-source projects.</p>
          <Link className="site-text-link" href="/work/ai-foundation-club">Explore the club project <ArrowUpRight size={16} /></Link>
        </div>
      </section>
      <ProjectCTA />
    </main>
  );
}

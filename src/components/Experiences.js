import Head from 'next/head';
import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'framer-motion';
import { ArrowUpRight, BarChart3, Database, FileScan, MessagesSquare, Plus, Download } from 'lucide-react';
import { links, professionalProjects } from '@/data/work';
import { ProjectCTA } from './PortfolioSections';
import styles from './Journey.module.css';

const milestones = [
  {
    year: '2023', label: 'Data', dates: 'Mar – May 2023', icon: Database,
    title: 'From raw data to reports', employer: 'Intern · ART Technology',
    summary: 'I started with SQL Server and Python, collecting and cleaning data for custom Power BI and SSRS reports.',
    work: ['Wrote and optimized SQL queries in SSMS and worked with SSIS.', 'Built Python scripts to collect, clean, and combine data from multiple sources.'],
    stack: ['Python', 'SQL Server', 'Power BI', 'SSRS'],
  },
  {
    year: '2023', label: 'Analytics', dates: 'Jul 2023 – Nov 2024', icon: BarChart3,
    title: 'Reporting for 100,000+ candidate records',
    summary: 'For the MPPSC examination portal, I optimized SQL queries and built dashboards to track applications, objections, and refunds.',
    projects: ['mppsc'],
  },
  {
    year: '2024', label: 'Automation', dates: 'Nov 2024 – Present', icon: MessagesSquare,
    title: 'An AI assistant for applicants',
    summary: 'I integrated an n8n and LLM chatbot into the Chayan recruitment portal and built tools for vacancy collection and document review.',
    projects: ['chayan'],
  },
  {
    year: '2026', label: 'Document AI', dates: 'Jan 2026 – Present', icon: FileScan,
    title: 'Turning handwritten registers into data',
    summary: 'I built an OCR pipeline for school registers and added photo and document quality checks to student applications.',
    projects: ['osms', 'mpbse'],
  },
];

function Milestone({ entry }) {
  const projects = (entry.projects || []).map((slug) => professionalProjects.find((project) => project.slug === slug));
  const tools = entry.stack || [...new Set(projects.flatMap((project) => project.stack))];
  const Icon = entry.icon;
  return (
    <li id={entry.label.replace(' ', '-')} className={styles.entry}>
      <div className={styles.date}>{entry.dates}</div>
      <span className={styles.marker}><Icon size={20} /></span>
      <article>
        <p className="site-kicker">{entry.employer || 'Software Developer · MPOnline Limited'}</p>
        <h2>{entry.title}</h2>
        <p>{entry.summary}</p>
        <ul className="tag-list">{tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        <details>
          <summary>My contributions <Plus size={17} /></summary>
          {projects.length ? projects.map((project) => (
            <div key={project.slug}>
              <h3>{project.organization}</h3>
              <ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          )) : <ul>{entry.work.map((item) => <li key={item}>{item}</li>)}</ul>}
        </details>
        {projects.map((project) => (
          <Link key={project.slug} className="site-text-link" href={'/work/' + project.slug}>{project.title} <ArrowUpRight size={16} /></Link>
        ))}
      </article>
    </li>
  );
}

export default function Experience() {
  const timeline = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start 70%', 'end 75%'] });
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
          <nav className={styles.route} aria-label="Jump to a career milestone">
            <svg viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="journey-line"><stop stopColor="#34b99c" /><stop offset="1" stopColor="#7787ed" /></linearGradient>
              </defs>
              <motion.path d="M66 231 C138 231 132 132 216 132 S295 171 366 171 S453 54 528 54"
                stroke="url(#journey-line)" strokeWidth="3" fill="none"
                initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.65, ease: 'easeInOut' }} />
            </svg>
            {milestones.map(({ year, label, icon: Icon }, index) => (
              <a key={label} href={'#' + label.replace(' ', '-')} style={{ '--step': index }}>
                <span><Icon size={21} /></span>
                <strong>{label}</strong><small>{year}</small>
              </a>
            ))}
          </nav>
        </div>
      </header>
      <div className={'site-container ' + styles.timeline} ref={timeline}>
        <div className={styles.track}><motion.div style={{ scaleY: reduced ? 1 : scrollYProgress }} /></div>
        <ol>{milestones.map((entry) => <Milestone key={entry.label} entry={entry} />)}</ol>
      </div>
      <ProjectCTA />
    </main>
  );
}

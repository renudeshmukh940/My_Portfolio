import Head from 'next/head';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, BarChart3, Database, FileScan, MessagesSquare, Plus, Download, X, ArrowDown } from 'lucide-react';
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

const milestoneId = (entry) => entry.label.replace(' ', '-');

function Milestone({ entry, index, active, phase, reduced }) {
  const dialog = useRef(null);
  const projects = (entry.projects || []).map((slug) => professionalProjects.find((project) => project.slug === slug));
  const tools = entry.stack || [...new Set(projects.flatMap((project) => project.stack))];
  // One unit of phase is the distance between two card centers.
  const offset = useTransform(phase, value => Math.max(-1, Math.min(1, index - value)));
  const y = useTransform(offset, [-1, 1], ['-103%', '103%']);
  const rotateX = useTransform(offset, [-1, 1], [12, -12]);
  const scale = useTransform(offset, [-1, 0, 1], [.88, 1, .88]);
  const opacity = useTransform(offset, [-1, -.5, -.2, .2, .5, 1], [0, .85, 1, 1, .85, 0]);
  return (
    <motion.div
      className={styles.slide}
      inert={active ? undefined : ''}
      aria-hidden={!active}
      style={reduced ? { opacity: active ? 1 : 0 } : { y, rotateX, scale, opacity }}
    >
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
    </motion.div>
  );
}

function Timeline({ reduced }) {
  const timeline = useRef(null);
  const [active, setActive] = useState(0);
  const last = milestones.length - 1;
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 440, damping: 36, mass: .7, restDelta: .0001 });
  const turn = useTransform(progress, [0, 1], [-45, 225]);
  // Ease near each reading position without starting a timed transition.
  const phase = useTransform(progress, value => {
    const chapter = value * last;
    const fraction = chapter % 1;
    return Math.floor(chapter) + fraction * fraction * (3 - 2 * fraction);
  });
  const hue = useTransform(progress, [0, 1], ['#33c6a7', '#8879f4']);
  useMotionValueEvent(reduced ? scrollYProgress : progress, 'change', value => setActive(Math.round(value * last)));
  const current = milestones[active];
  const Icon = current.icon;

  return (
    <section ref={timeline} className={styles.timeline} aria-label="Career milestones" style={{ '--count': milestones.length }}>
      <div className={styles.targets} aria-hidden="true">
        {milestones.map((entry, index) => (
          <span key={entry.label} id={milestoneId(entry)} style={{ top: (100 * index / last) + '%' }} />
        ))}
      </div>
      <motion.div className={styles.stage} style={{ '--accent': reduced ? '#33c6a7' : hue }}>
        <div className={'site-container ' + styles.scene}>
          <div className={styles.dial} aria-hidden="true">
            <motion.div className={styles.orbit} style={{ rotate: reduced ? 0 : turn }} />
            <motion.div key={active} className={styles.readout}
              initial={reduced ? false : { opacity: 0, scale: .86 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .42 }}>
              <span className={styles.marker}><Icon size={24} /></span>
              <strong>{current.year}</strong>
              <span>{current.dates}</span>
            </motion.div>
          </div>
          <div className={styles.deck} aria-live="polite">
            <span className="sr-only">{current.dates}</span>
            {milestones.map((entry, index) => (
              <Milestone key={entry.label} entry={entry} index={index} active={index === active} phase={phase} reduced={reduced} />
            ))}
          </div>
          <nav className={styles.steps} aria-label="Select experience">
            <div className={styles.track}><motion.div style={{ scaleX: reduced ? active / last : progress }} /></div>
            {milestones.map((entry, index) => (
              <a key={entry.label} href={'#' + milestoneId(entry)} aria-current={active === index ? 'step' : undefined}>
                {entry.label}
              </a>
            ))}
          </nav>
          <p className={styles.hint}>0{active + 1} / 0{milestones.length} <ArrowDown size={14} /> {active === last ? 'Continue' : 'Scroll to explore'}</p>
        </div>
      </motion.div>
    </section>
  );
}

export default function Experience() {
  const reduced = useReducedMotion();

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
      <Timeline reduced={reduced} />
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

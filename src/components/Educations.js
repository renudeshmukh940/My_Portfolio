import Head from 'next/head';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, Calculator, GraduationCap, MapPin } from 'lucide-react';
import styles from './Education.module.css';

const school = 'Urban Higher Secondary School';
const studies = [
  {
    label: 'Class 10', year: '2017', dates: 'Apr 2016 – Mar 2017', icon: BookOpen,
    title: 'Secondary school', institution: school, city: 'Balaghat',
    summary: 'Mathematics was the subject I most wanted to pursue in higher secondary school.',
    subjects: ['Mathematics', 'Science', 'Social science'],
  },
  {
    label: 'Class 12', year: '2019', dates: 'Apr 2018 – Mar 2019', icon: Calculator,
    title: 'Higher secondary mathematics', institution: school, city: 'Balaghat',
    summary: 'I studied mathematics, physics and chemistry before moving to Bhopal to pursue computer science.',
    subjects: ['Mathematics', 'Physics', 'Chemistry'],
  },
  {
    label: 'B.Tech', year: '2023', dates: 'Aug 2019 – Jun 2023', icon: GraduationCap,
    title: 'B.Tech in Computer Science', institution: 'Rajiv Gandhi Proudyogiki Vishwavidyalaya', city: 'Bhopal',
    summary: 'I studied data structures and algorithms alongside data analytics. In my final semester, I put Python and SQL to work preparing reports at ART Technology.',
    subjects: ['Python', 'SQL', 'Data analytics', 'Data structures', 'Algorithms'],
  },
];

function Campus() {
  return (
    <svg className={styles.campus} viewBox="0 0 400 126" aria-hidden="true" fill="none" stroke="currentColor" strokeLinejoin="round">
      <g className={styles.sky}>
        <circle cx="200" cy="89" r="75" fill="#ffce7630" />
        <circle cx="200" cy="89" r="88" opacity=".4" />
        <path d="M46 42h14m-7-7v14m264-26h10m-5-5v10M84 15h8m-4-4v8M360 58h12m-6-6v12" />
      </g>
      <g className={styles.campusLines} strokeWidth="1.4">
        <path d="M0 121h400M22 121V78h116m124 0h116v43M22 86h116m124 0h116" />
        <path d="M127 74l73-36 73 36zM139 74v7h122v-7M200 38V13l22 6-22 6M135 115h130l6 6H129z" />
        <circle cx="200" cy="59" r="7" />
        {[147, 166, 185, 209, 228, 247].map(x => <rect key={x} x={x} y="81" width="6" height="34" />)}
        {[35, 56, 77, 98, 119, 273, 294, 315, 336, 357].map(x => (
          <path key={x} d={`M${x} 114v-14a5 5 0 0 1 10 0v14z`} />
        ))}
      </g>
    </svg>
  );
}

function EducationCard({ entry }) {
  const Icon = entry.icon;
  return (
    <article className={styles.record} id={entry.label.replace(' ', '-')}>
      <div className={styles.year}>
        <Icon size={32} strokeWidth={1.5} />
        <strong>{entry.year}</strong>
        <span>{entry.dates}</span>
        {entry.label === 'B.Tech' && <Campus />}
      </div>
      <div className={styles.details}>
        <p className="site-kicker">{entry.label === 'B.Tech' ? 'Undergraduate degree' : entry.label}</p>
        <h2>{entry.title}</h2>
        <p className={styles.institution}>{entry.institution}</p>
        <span><MapPin size={15} /> {entry.city}, Madhya Pradesh</span>
        <p>{entry.summary}</p>
        <ul className="tag-list" aria-label="Subjects">
          {entry.subjects.map(subject => <li key={subject}>{subject}</li>)}
        </ul>
      </div>
    </article>
  );
}

export default function Education() {
  return (
    <main className={"site-container " + styles.page}>
      <Head>
        <title>Education | Renu Deshmukh</title>
        <meta name="description" content="From school in Balaghat to a B.Tech in Computer Science at Rajiv Gandhi Proudyogiki Vishwavidyalaya in Bhopal." />
      </Head>
      <header className={styles.intro}>
        <div>
          <p className="site-kicker">Academic background</p>
          <h1>Education</h1>
        </div>
        <nav className={styles.years} aria-label="Jump to graduation year">
          {studies.map(entry => (
            <a key={entry.year} href={'#' + entry.label.replace(' ', '-')} aria-label={entry.label + ', ' + entry.year}>
              {entry.year}
            </a>
          ))}
        </nav>
      </header>
      <section className={styles.records} aria-label="Degrees and schooling">
        {[...studies].reverse().map(entry => <EducationCard key={entry.label} entry={entry} />)}
      </section>
      <section className={styles.community}>
        <div>
          <p className="site-kicker">Beyond the classroom</p>
          <h2>From coursework to code</h2>
        </div>
        <div>
          <p>My first reports used SQL and Python. Today I use those same tools to turn school registers into searchable records and build dashboards for examination teams.</p>
          <div className="site-actions">
            <Link className="site-text-link" href="/ExperiencesPage">Experience <ArrowUpRight size={16} /></Link>
            <Link className="site-text-link" href="/achievements">Certifications <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

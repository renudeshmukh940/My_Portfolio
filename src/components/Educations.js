import Head from 'next/head';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, BookOpen, Calculator, GraduationCap, MapPin } from 'lucide-react';
import { JourneyRoute, JourneyTimeline } from './Journey';
import styles from './Journey.module.css';

const school = 'Urban Higher Secondary School';
const studies = [
  {
    label: 'Class 10', year: '2017', dates: 'Apr 2016 – Mar 2017', icon: BookOpen,
    title: 'Secondary school', institution: school, city: 'Balaghat',
    summary: 'I studied mathematics alongside science and social science. In the next stage of school, I chose to focus on mathematics.',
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

function EducationCard({ entry }) {
  const Icon = entry.icon;
  return (
    <article className={styles.card}>
      <div className={styles.schoolHeader}>
        <p className="site-kicker">{entry.label}</p>
        <span><MapPin size={15} /> {entry.city}, MP</span>
      </div>
      <h2>{entry.title}</h2>
      <p>{entry.summary}</p>
      <ul className="tag-list" aria-label="Subjects">
        {entry.subjects.map(subject => <li key={subject}>{subject}</li>)}
      </ul>
      <div className={styles.schoolName}><Icon size={22} />{entry.institution}</div>
    </article>
  );
}

export default function Education() {
  return (
    <main>
      <Head>
        <title>Education | Renu Deshmukh</title>
        <meta name="description" content="From school in Balaghat to a B.Tech in Computer Science at Rajiv Gandhi Proudyogiki Vishwavidyalaya in Bhopal." />
      </Head>
      <header className={styles.hero}>
        <div className={'site-container ' + styles.intro}>
          <div>
            <p className="site-kicker">Madhya Pradesh, India · 2016–2023</p>
            <h1>Academic<br /><em>Journey</em></h1>
            <p>From mathematics in Balaghat to computer science in Bhopal, my studies led me to my first role in data analytics.</p>
            <a className="site-button site-button-outline" href="#Class-10">Explore my education <ArrowDown size={16} /></a>
          </div>
          <JourneyRoute milestones={studies} label="Jump to an education milestone" variant="education" />
        </div>
      </header>
      <JourneyTimeline milestones={studies} label="Education milestones" Card={EducationCard} />
      <section className={'site-container ' + styles.community}>
        <div>
          <p className="site-kicker">Beyond the classroom</p>
          <h2>From coursework to code</h2>
        </div>
        <div>
          <p>My first reports used SQL and Python. Today I use those same tools to turn school registers into searchable records and build dashboards for examination teams.</p>
          <div className="site-actions">
            <Link className="site-text-link" href="/ExperiencesPage">Professional Journey <ArrowUpRight size={16} /></Link>
            <Link className="site-text-link" href="/achievements">Certifications <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}

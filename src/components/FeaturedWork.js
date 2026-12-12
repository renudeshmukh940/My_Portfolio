import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Bot, Check, RotateCcw, ScanLine } from 'lucide-react';
import { featuredProjects } from '@/data/work';
import styles from './FeaturedWork.module.css';

function Register() {
  const [extracted, setExtracted] = useState(false);
  return (
    <div className={styles.demo}>
      <div className={styles.paper} data-extracted={extracted}>
        <strong>{extracted ? 'Extracted records' : 'School register'}</strong>
        {['A. Sharma', 'S. Verma', 'N. Patel'].map((name, index) => (
          <div key={name}><span>0{index + 1}</span><span>{name}</span><span>Class {index + 8}</span>{extracted && <Check size={14} />}</div>
        ))}
      </div>
      <button type="button" onClick={() => setExtracted(!extracted)}>
        {extracted ? <><RotateCcw size={14} /> Reset sample</> : <><ScanLine size={14} /> Extract rows</>}
      </button>
    </div>
  );
}

function Assistant() {
  const [topic, setTopic] = useState('Edit form');
  const answers = {
    'Edit form': 'Open Edit Application, update your details, then review the changes.',
    'Documents': 'Check that every page is readable before you upload your documents.',
  };
  return (
    <div className={styles.demo}>
      <div className={styles.chat}>
        <strong><Bot size={17} /> Applicant assistant</strong>
        <p key={topic} aria-live="polite">{answers[topic]}</p>
      </div>
      <div>{Object.keys(answers).map((name) => <button key={name} type="button" aria-pressed={topic === name} onClick={() => setTopic(name)}>{name}</button>)}</div>
    </div>
  );
}

function Report() {
  const [metric, setMetric] = useState('Applications');
  const series = { Applications: [42, 62, 55, 78, 66, 95], Refunds: [50, 31, 45, 19, 34, 14] };
  return (
    <div className={styles.demo}>
      <div className={styles.report}>
        <strong>{metric} by month</strong>
        <div>{series[metric].map((value, index) => (
          <span key={index} style={{ height: value + '%' }} title={String(value)}>
            <small>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][index]}</small>
            <span className="sr-only">{value}</span>
          </span>
        ))}</div>
      </div>
      <div>{Object.keys(series).map((name) => <button key={name} type="button" aria-pressed={metric === name} onClick={() => setMetric(name)}>{name}</button>)}</div>
    </div>
  );
}

const previews = { osms: Register, chayan: Assistant, mppsc: Report };

export function CaseDemo({ slug }) {
  const Preview = previews[slug];
  if (!Preview) return null;
  return (
    <section className={styles.card} data-project={slug}>
      <h2 className="site-kicker">Try it with sample data</h2>
      <Preview />
    </section>
  );
}

export default function FeaturedWork() {
  return (
    <div className="work-grid">
      {featuredProjects.map((project) => {
        const Preview = previews[project.slug];
        return (
          <article className={styles.card} key={project.slug} data-project={project.slug}>
            <Preview />
            <div className={styles.body}>
              <p className="site-kicker">{project.category}</p>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <Link className="site-text-link" href={`/work/${project.slug}`} aria-label={`Read case study for ${project.title}`}>Read case study <ArrowUpRight size={16} /></Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

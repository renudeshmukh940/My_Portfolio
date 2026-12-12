import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { SiDotnet, SiPython, SiReact } from 'react-icons/si';
import { ArrowUpRight, BrainCircuit, ChartColumn, Database, Pause, Play, ScanText, Workflow, X } from 'lucide-react';
import { personalProjects, professionalProjects } from '@/data/work';
import { animateGalaxy } from './galaxyMotion';
import styles from './SkillGalaxy.module.css';

const skills = [
  { name: 'Python', icon: SiPython, color: '#326daf', matches: /^Python$/i },
  { name: 'n8n', icon: Workflow, color: '#ea5264', matches: /^n8n$/i },
  { name: 'Power BI', icon: ChartColumn, color: '#ce8b04', matches: /^Power\s?BI$/i },
  { name: 'React', icon: SiReact, color: '#008bb5', matches: /React|Next\.?JS/i },
  { name: 'SQL Server', icon: Database, color: '#c34839', matches: /^SQL Server$/i },
  { name: 'OCR', icon: ScanText, color: '#007e69', matches: /OCR/i },
  { name: 'ASP.NET', icon: SiDotnet, color: '#6843cc', matches: /ASP\.NET/i },
  { name: 'LLMs', icon: BrainCircuit, color: '#9853c6', matches: /LLM/i },
];

const projects = [...professionalProjects, ...personalProjects];

export default function SkillGalaxy() {
  const stage = useRef(null);
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => animateGalaxy(stage.current), []);
  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);

  const related = selected && projects.filter((project) => {
    const tools = project.stack ?? project.techStack.split(', ');
    return tools.some((tool) => selected.matches.test(tool));
  });

  return (
    <section className={styles.galaxy} aria-label="Explore projects by skill">
      <div className={styles.stage} ref={stage} data-paused={paused || Boolean(selected)}>
        <canvas aria-hidden="true" />
        {skills.map(({ name, icon: Icon, color }, index) => (
          <button type="button" key={name} aria-haspopup="dialog" className={styles.skill}
            style={{ '--accent': color, '--angle': `${index * 45}deg` }}
            onClick={() => setSelected(skills[index])}>
            <span><Icon size={23} aria-hidden="true" /></span>
            <strong>{name}</strong>
          </button>
        ))}
      </div>
      <div className={styles.caption}>
        Select a skill to see projects
        <button type="button" aria-label={paused ? 'Resume galaxy motion' : 'Pause galaxy motion'} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={13} /> : <Pause size={13} />}
        </button>
      </div>
      <dialog className={styles.modal} ref={dialog} aria-labelledby="skill-title"
        onClose={() => {
          if (!dialog.current.open) setSelected(null);
        }}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}>
        <div>
          <header>
            <h2 id="skill-title">{selected?.name} projects</h2>
            <button type="button" aria-label="Close projects" onClick={() => dialog.current.close()}><X size={19} /></button>
          </header>
          {related?.map((project) => (
            <Link key={project.slug ?? project.id} href={project.slug ? `/work/${project.slug}` : project.link || project.code}>
              <span>{project.title}<small>{project.slug ? 'Case study' : project.link ? 'Interactive demo' : 'GitHub repository'}</small></span>
              <ArrowUpRight size={17} />
            </Link>
          ))}
        </div>
      </dialog>
    </section>
  );
}

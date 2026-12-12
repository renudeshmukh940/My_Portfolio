import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { skills, usesSkill } from '@/data/skills';
import { ArrowUpRight, Moon, Pause, Play, Sun, X } from 'lucide-react';
import { personalProjects, professionalProjects } from '@/data/work';
import { animateGalaxy } from './galaxyMotion';
import styles from './SkillGalaxy.module.css';

const projects = [...professionalProjects, ...personalProjects];

export default function SkillGalaxy() {
  const stage = useRef(null);
  const dialog = useRef(null);
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);
  const [night, setNight] = useState(false);

  useEffect(() => animateGalaxy(stage.current), []);
  useEffect(() => {
    if (selected) dialog.current.showModal();
  }, [selected]);

  const related = selected && projects.filter((project) => usesSkill(project, selected));

  return (
    <section className={styles.galaxy} aria-label="Explore projects by skill" data-night={night}>
      <div className={styles.stage} ref={stage} data-night={night} data-paused={paused || Boolean(selected)}>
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
        <button type="button" aria-label={night ? 'Switch to daylight' : 'Switch to deep space'} title={night ? 'Daylight' : 'Deep space'} onClick={() => setNight(!night)}>
          {night ? <Sun size={15} /> : <Moon size={15} />}
        </button>
        <button className={styles.motion} type="button" aria-label={paused ? 'Resume galaxy motion' : 'Pause galaxy motion'} onClick={() => setPaused(!paused)}>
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

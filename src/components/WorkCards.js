import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Github, Play } from 'lucide-react';

export function WorkCard({ project, onDetails, featured = false }) {
  const title = project.slug
    ? <Link href={`/work/${project.slug}`}>{project.title}</Link>
    : <button type="button" onClick={() => onDetails(project)}>{project.title}</button>;

  return (
    <article className="work-card" data-featured={featured} data-professional={Boolean(project.slug)}>
      <div className="work-card-image">
        <Image src={project.image} alt="" fill sizes="(max-width: 680px) 92vw, (max-width: 960px) 45vw, 400px" />
      </div>
      <div className="work-card-body">
        <p className="site-kicker">{project.category}</p>
        <h3>{title}<ArrowUpRight aria-hidden="true" size={20} /></h3>
        <p className="work-card-description">{project.description}</p>
        {project.stack && <ul className="tag-list" aria-label="Tools">{project.stack.slice(0, 3).map((tool) => <li key={tool}>{tool}</li>)}</ul>}
      </div>
    </article>
  );
}

export function PersonalProjectLinks({ project }) {
  return (
    <div className="site-actions">
      {project.link && <Link className="site-button site-button-primary" href={project.link}>Open demo <ArrowUpRight size={16} /></Link>}
      {project.code && <a className="site-button site-button-outline" href={project.code} target="_blank" rel="noreferrer"><Github size={17} /> {project.id === 1 ? 'GitHub profile' : 'Source on GitHub'}</a>}
      {project.video && <a className="site-button site-button-outline" href={project.video} target="_blank" rel="noreferrer"><Play size={16} /> Watch demo</a>}
    </div>
  );
}

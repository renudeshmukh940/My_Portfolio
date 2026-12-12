import { Showcase } from './Scenes';
import { useRef, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Search, X } from 'lucide-react';
import { skills, usesSkill } from '@/data/skills';
import { PersonalProjectLinks, WorkCard } from '@/components/WorkCards';
import { ProjectCTA } from '@/components/PortfolioSections';
import { personalProjects, professionalProjects } from '@/data/work';

const filters = [
  { label: 'All work', matches: () => true },
  { label: 'Professional', matches: (project) => Boolean(project.slug) },
  { label: 'Personal', matches: (project) => Boolean(project.id) },
  { label: 'AI & automation', matches: (project) => ['Document AI', 'AI automation'].includes(project.category) || ['ai', 'machine_learning'].includes(project.tag) },
  { label: 'Data & BI', matches: (project) => project.category === 'Data analytics' || project.tag === 'data_analyst' },
  { label: 'Web & apps', matches: (project) => project.category === 'Web portals' || project.tag === 'sda' },
];

export default function ProjectCatalog({ professionalOnly = false }) {
  const [filter, setFilter] = useState(0);
  const [query, setQuery] = useState('');
  const [skillName, setSkillName] = useState('');
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const trigger = useRef(null);
  const projects = professionalOnly ? professionalProjects : [...professionalProjects, ...personalProjects];
  const skill = skills.find((item) => item.name === skillName);
  const visible = projects.filter(filters[filter].matches).filter((project) => {
    const text = [project.title, project.description, project.organization, project.category, project.techStack, ...(project.stack ?? [])].join(' ');
    return (!skill || usesSkill(project, skill)) && text.toLowerCase().includes(query.trim().toLowerCase());
  });
  const title = professionalOnly ? 'Professional work' : 'Project catalog';

  function showDetails(project) {
    trigger.current = document.activeElement;
    setSelected(project);
    dialog.current.showModal();
  }

  function closeDetails() {
    setSelected(null);
    trigger.current?.focus();
  }

  return (
    <main>
      <Head>
        <title>{title} | Renu Deshmukh</title>
        <meta name="description" content="Explore Renu Deshmukh’s work in document AI, automation, data analytics, and web applications." />
      </Head>
      <section className="site-container site-section site-catalog">
        <div className="scene-heading">
          <header className="site-page-heading">
            {professionalOnly && <Link href="/projects" className="site-text-link"><ArrowLeft size={16} /> All projects</Link>}
            <h1>{title}</h1>
            <p>{professionalOnly ? 'Public service systems, document automation, reporting, and community projects.' : 'Browse client work, public service platforms, and hands-on builds in AI, analytics, and software.'}</p>
          </header>
          <Showcase key={filter + skillName + query} items={visible} onOpen={showDetails} />
        </div>
        <div className="catalog-controls">
          {!professionalOnly && (
            <div role="group" aria-label="Filter work" className="site-filter-list">
              {filters.map(({ label }, index) => (
                <button type="button" key={label} aria-pressed={filter === index} onClick={() => setFilter(index)}>{label}</button>
              ))}
            </div>
          )}
          <div className="catalog-search">
            <label className="site-search">
              <Search size={17} aria-hidden="true" />
              <input type="search" aria-label="Search projects" placeholder="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} />
            </label>
            <select aria-label="Filter by skill" value={skillName} onChange={(event) => setSkillName(event.target.value)}>
              <option value="">All skills</option>
              {skills.map(({ name }) => <option key={name}>{name}</option>)}
            </select>
          </div>
        </div>
        <div className="catalog-count">
          <span role="status">{visible.length ? `${visible.length} ${visible.length === 1 ? 'project' : 'projects'}` : 'No projects match these filters.'}</span>
          {(filter > 0 || query || skillName) && <button type="button" onClick={() => {
            setFilter(0);
            setQuery('');
            setSkillName('');
          }}>Clear filters <X size={14} /></button>}
        </div>
        <div className="work-grid" key={filter + skillName}>
          {visible.map((project) => <WorkCard key={project.slug || project.id} project={project} onDetails={showDetails} />)}
        </div>
      </section>
      <dialog ref={dialog} className="project-dialog" onClose={closeDetails} aria-labelledby="project-dialog-title">
        <button type="button" className="dialog-close" aria-label="Close project details" onClick={() => dialog.current.close()}><X size={20} /></button>
        {selected && (
          <>
            <div className="dialog-image"><Image src={selected.image} alt="" fill sizes="(max-width: 650px) 94vw, 650px" /></div>
            <div className="dialog-body">
              <p className="site-kicker">{selected.category} · Personal project</p>
              <h2 id="project-dialog-title">{selected.title}</h2>
              <p>{selected.description}</p>
              <p className="dialog-stack">{selected.techStack}</p>
              <PersonalProjectLinks project={selected} />
            </div>
          </>
        )}
      </dialog>
      <ProjectCTA />
    </main>
  );
}

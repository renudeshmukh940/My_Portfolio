import { CaseDemo } from '@/components/FeaturedWork';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { ProjectCTA } from '@/components/PortfolioSections';
import { professionalProjects, services } from '@/data/work';

export function getStaticPaths() {
  return { paths: professionalProjects.map(({ slug }) => ({ params: { slug } })), fallback: false };
}

export function getStaticProps({ params }) {
  const project = professionalProjects.find(({ slug }) => slug === params.slug);
  return project ? { props: { project } } : { notFound: true };
}

export default function CaseStudy({ project }) {
  const service = services.find(({ project: slug }) => slug === project.slug);
  const current = professionalProjects.findIndex(({ slug }) => slug === project.slug);
  const next = professionalProjects[(current + 1) % professionalProjects.length];

  return (
    <main>
      <Head>
        <title>{project.title} | Renu Deshmukh</title>
        <meta name="description" content={project.description} />
      </Head>
      <article className="site-container site-section case-study">
        <header className="site-page-heading">
          <Link className="site-text-link" href="/projects"><ArrowLeft size={16} /> All work</Link>
          <p className="site-kicker">{project.category} · {project.organization}</p>
          <h1>{project.title}</h1>
          <p>{project.description}</p>
        </header>
        <div className="case-image">
          <Image src={project.image} alt={`Screenshot of ${project.title}`} fill priority sizes="(max-width: 1240px) 92vw, 1200px" />
        </div>
        <div className="case-content">
          <div className="case-narrative">
            <section><h2>The problem</h2><p>{project.problem}</p></section>
            <section><h2>What I built</h2><ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul></section>
            <CaseDemo slug={project.slug} />
            <section><h2>What it delivered</h2><p>{project.outcome}</p></section>
          </div>
          <aside className="case-meta" aria-label="Project details">
            <h2>My role</h2>
            <p>{project.role}</p>
            <h2>Tools used</h2>
            <ul className="tag-list">{project.stack.map((tool) => <li key={tool}>{tool}</li>)}</ul>
            <a className="site-text-link" href={project.link} target="_blank" rel="noreferrer">Visit project <ArrowUpRight size={16} /></a>
            {service && <Link className="site-button site-button-primary" href={`/contacts?service=${service.id}`}>Discuss a similar project <ArrowUpRight size={16} /></Link>}
          </aside>
        </div>
        <Link className="next-case" href={`/work/${next.slug}`}>
          <span><small className="site-kicker">Next case study</small>{next.title}</span>
          <ArrowUpRight />
        </Link>
      </article>
      <ProjectCTA />
    </main>
  );
}

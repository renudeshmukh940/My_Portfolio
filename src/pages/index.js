import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, ChartNoAxesCombined, CodeXml, Download, ScanLine, Workflow } from 'lucide-react';
import WorkflowPreview from '@/components/WorkflowPreview';
import { WorkCard } from '@/components/WorkCards';
import { ProjectCTA, SectionHeading } from '@/components/PortfolioSections';
import { featuredProjects, links, services } from '@/data/work';

const serviceIcons = [ScanLine, Workflow, ChartNoAxesCombined, CodeXml];
const toolkit = ['Python', 'n8n', 'SQL Server', 'Power BI', 'ASP.NET', 'React'];

export default function Home() {
  return (
    <main>
      <Head>
        <title>Renu Deshmukh | AI Automation & Data Solutions</title>
        <meta name="description" content="Renu Deshmukh builds document processing pipelines, AI assistants, Power BI dashboards, and web portals. Explore selected work and discuss your project." />
      </Head>
      <section className="portfolio-hero" aria-labelledby="hero-heading">
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <p className="site-kicker hero-role"><span /> AI & data engineer</p>
            <h1 id="hero-heading">I build AI tools that <em>automate manual work.</em></h1>
            <p className="hero-description">I&apos;m Renu Deshmukh. I build document pipelines, AI assistants, and dashboards for teams working with complex data and repetitive processes.</p>
            <div className="site-actions">
              <Link className="site-button site-button-primary" href="/#selected-work">View selected work <ArrowDown size={17} /></Link>
              <Link className="site-button site-button-outline" href="/contacts">Discuss a project <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <WorkflowPreview />
        </div>
        <div className="site-container hero-toolkit">
          <span className="site-kicker">Tools I build with</span>
          <ul aria-label="Core technologies">{toolkit.map((tool) => <li key={tool}>{tool}</li>)}</ul>
        </div>
      </section>
      <section id="selected-work" className="site-section site-container" aria-labelledby="selected-work-heading">
        <SectionHeading id="selected-work-heading" title="Selected work" description="Document processing, AI support, and reporting built for real operating teams." href="/projects" linkText="Browse all work" />
        <div className="work-grid">
          {featuredProjects.map((project) => <WorkCard key={project.slug} project={project} featured />)}
        </div>
      </section>
      <section id="services" className="services-section" aria-labelledby="services-heading">
        <div className="site-section site-container">
          <SectionHeading id="services-heading" title="What I can build for you" description="Tell me where your process gets stuck. I can help build the tools that move it forward." />
          <div className="services-grid">
            {services.map(({ id, title, description, project }, index) => {
              const Icon = serviceIcons[index];
              return (
                <article className="service-card" key={id}>
                  <span className="service-icon"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <div className="service-links">
                    <Link href={`/contacts?service=${id}`} aria-label={`Discuss this service · ${title}`}>Discuss this service <ArrowUpRight size={15} /></Link>
                    <Link href={`/work/${project}`} aria-label={`See example · ${title}`}>See example</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="site-section site-container home-about" aria-labelledby="home-about-heading">
        <Image src="/images/profile/my_img.jpg" alt="Renu Deshmukh" width={160} height={160} className="home-about-photo" />
        <div>
          <h2 id="home-about-heading">Hi, I&apos;m Renu.</h2>
          <p>I&apos;ve worked on public service platforms at MPOnline, building application workflows, data tools, and automation used in education and recruitment.</p>
        </div>
        <div className="site-actions">
          <Link className="site-button site-button-outline" href="/about">About me <ArrowUpRight size={16} /></Link>
          <a className="site-button site-button-plain" href={links.resume} download>Résumé <Download size={16} /></a>
        </div>
      </section>
      <ProjectCTA />
    </main>
  );
}

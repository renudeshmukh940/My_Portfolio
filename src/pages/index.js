import { ServicePaths } from '@/components/Scenes';
import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, ChartNoAxesCombined, CodeXml, Download, ScanLine, Workflow } from 'lucide-react';
import SkillGalaxy from '@/components/SkillGalaxy';
import FeaturedWork from '@/components/FeaturedWork';
import { ProjectCTA, SectionHeading } from '@/components/PortfolioSections';
import { links, services } from '@/data/work';

const serviceIcons = [ScanLine, Workflow, ChartNoAxesCombined, CodeXml];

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
            <h1 id="hero-heading">I build AI tools for <em>everyday work.</em></h1>
            <p className="hero-description">I&apos;m Renu Deshmukh. I help teams digitize records, answer routine questions, and track operations with AI and data tools.</p>
            <div className="site-actions">
              <Link className="site-button site-button-primary" href="/#selected-work">View selected work <ArrowDown size={17} /></Link>
              <Link className="site-button site-button-outline" href="/contacts">Discuss a project <ArrowUpRight size={17} /></Link>
            </div>
          </div>
          <SkillGalaxy />
        </div>
      </section>
      <section id="selected-work" className="site-section site-container" aria-labelledby="selected-work-heading">
        <SectionHeading id="selected-work-heading" title="Selected work" description="Try these interactive examples with sample data, then explore the projects behind them." href="/projects" linkText="Browse all work" />
        <FeaturedWork />
      </section>
      <section id="services" className="services-section" aria-labelledby="services-heading">
        <div className="site-section site-container">
          <SectionHeading id="services-heading" title="What I can build for you" description="Tell me where your process gets stuck. I can help build the tools that move it forward." />
          <ServicePaths />
          <div className="services-grid">
            {services.map(({ id, title, description, project, deliverables }, index) => {
              const Icon = serviceIcons[index];
              return (
                <article className="service-card" key={id}>
                  <span className="service-icon"><Icon size={23} strokeWidth={1.7} aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <details>
                    <summary>What’s included</summary>
                    <ul>{deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
                  </details>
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

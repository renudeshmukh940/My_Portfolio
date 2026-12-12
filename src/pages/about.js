import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Download } from 'lucide-react';
import { ProjectCTA } from '@/components/PortfolioSections';
import { links } from '@/data/work';

const skills = ['Python', 'OCR', 'LLMs', 'n8n', 'SQL Server', 'Power BI', 'C#', 'ASP.NET MVC', 'React', 'Angular'];

export default function About() {
  return (
    <main>
      <Head>
        <title>About | Renu Deshmukh</title>
        <meta name="description" content="Meet Renu Deshmukh, an engineer working across AI automation, data, and web applications." />
      </Head>
      <section className="site-container site-section about-layout">
        <div className="about-copy">
          <header className="site-page-heading">
            <p className="site-kicker">About me</p>
            <h1>I&apos;m Renu Deshmukh.</h1>
            <p>I build AI automation, dashboards, and web applications for workflows that need to work reliably in practice.</p>
          </header>
          <p>As an Assistant System Engineer at MPOnline Limited, I&apos;ve contributed to public service systems for school administration, examinations, and recruitment. My work has included writing SQL, building application modules, and integrating document processing and AI assistants into existing portals.</p>
          <p>I started in data and reporting, building dashboards and data workflows. That experience shapes how I build automation: I focus on making the output usable for the people who need to review it and act on it.</p>
          <ul className="tag-list about-skills" aria-label="Tools and skills">{skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
          <div className="site-actions">
            <Link className="site-button site-button-primary" href="/ExperiencesPage">Professional experience <ArrowUpRight size={16} /></Link>
            <a className="site-button site-button-outline" href={links.resume} download>Download résumé <Download size={16} /></a>
          </div>
          <div className="about-more">
            <Link className="site-text-link" href="/Educations">Education <ArrowUpRight size={15} /></Link>
            <Link className="site-text-link" href="/achievements">Achievements <ArrowUpRight size={15} /></Link>
          </div>
        </div>
        <div className="about-photo">
          <Image src="/images/profile/my_img.jpg" alt="Renu Deshmukh" fill priority sizes="(max-width: 760px) 92vw, 460px" />
        </div>
      </section>
      <ProjectCTA />
    </main>
  );
}

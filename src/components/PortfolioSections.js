import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function SectionHeading({ id, title, description, href, linkText }) {
  return (
    <div className="site-section-heading">
      <div>
        <h2 id={id}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {href && <Link className="site-text-link" href={href}>{linkText} <ArrowUpRight size={17} /></Link>}
    </div>
  );
}

export function ProjectCTA() {
  return (
    <section className="site-cta">
      <div className="site-container site-cta-inner">
        <div>
          <h2>Have a workflow in mind?</h2>
          <p>Tell me what your team does today and what you&apos;d like to make easier.</p>
        </div>
        <Link className="site-button site-button-light" href="/contacts">Discuss a project <ArrowUpRight size={17} /></Link>
      </div>
    </section>
  );
}

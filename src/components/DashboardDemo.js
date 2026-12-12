import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

export default function DashboardDemo({ title, description, embed, children }) {
  return (
    <main className="site-container site-section">
      <Head>
        <title>{title} | Renu Deshmukh</title>
        <meta name="description" content={description} />
      </Head>
      <header className="site-page-heading">
        <Link className="site-text-link" href="/projects"><ArrowLeft size={16} /> All work</Link>
        <p className="site-kicker">Power BI demo</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </header>
      <div className="dashboard-embed">
        <iframe src={embed} title={`${title} Power BI dashboard`} loading="lazy" allowFullScreen />
        <a className="site-text-link" href={embed} target="_blank" rel="noreferrer">Open dashboard in Power BI <ArrowUpRight size={16} /></a>
      </div>
      <section className="dashboard-insights" aria-labelledby="dashboard-insights">
        <h2 id="dashboard-insights">Insights from the analysis</h2>
        {children}
      </section>
    </main>
  );
}

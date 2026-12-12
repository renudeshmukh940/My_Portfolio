import { Envelope } from '@/components/Scenes';
import { useState } from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { ArrowUpRight, Linkedin, Mail } from 'lucide-react';
import ContactForm from '@/components/ContactUs';
import { links, services } from '@/data/work';

export default function Contacts() {
  const [filled, setFilled] = useState(0);
  const { query } = useRouter();
  const service = services.find(({ id }) => id === query.service);

  return (
    <main className="site-container site-section inquiry-layout">
      <Head>
        <title>Discuss a Project | Renu Deshmukh</title>
        <meta name="description" content="Discuss an AI automation, document processing, analytics, or web application project with Renu Deshmukh." />
      </Head>
      <div className="site-page-heading inquiry-heading">
        <h1>Let&apos;s discuss your project.</h1>
        <p>Share the problem you&apos;re trying to solve, who uses the workflow, and what you&apos;d like to build.</p>
        <div className="inquiry-links">
          <a href={`mailto:${links.email}`}><Mail size={19} /> {links.email} <ArrowUpRight size={15} /></a>
          <a href={links.linkedin}><Linkedin size={19} /> LinkedIn <ArrowUpRight size={15} /></a>
        </div>
        <Envelope filled={filled} />
      </div>
      <ContactForm onProgress={setFilled} suggestedSubject={service?.title ?? ''} />
    </main>
  );
}

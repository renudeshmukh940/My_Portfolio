import { Showcase } from '@/components/Scenes';
import { useRef, useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import { Expand, X } from 'lucide-react';

const awards = [
    {
        image: '/images/articles/Building_with_the_claude_API.jpg',
        title: 'Building with the Claude API by Anthropic ',
    },
{
        image: '/images/articles/AI_fundamental_DataBrick.jpeg',
        title: 'DataBricks Accredited AI Agent Fundamentals by DataBricks',
    },

    {
        image: '/images/articles/Intro_Model_Context_Protocol.jpg',
        title: 'Introduction to Model Context Protocol by Anthropic ',
    },
     

    {
        image: '/images/articles/Python_Programming.jpeg',
        title: 'Programming for Everybody (Getting Started with Python) by coursera',
    },
    {
        image: '/images/articles/SIH.png',
        title: 'Smart India Hackathon (Violence Detection)'
    },
    {
        image: '/images/articles/SQl(Advanced).png',
        title: 'SQL (Advanced) Certificate by HackerRank',
    },
    {
        image: '/images/articles/SQL.png',
        title: 'SQL (Intermediate) Certificate by HackerRank',
    },

    {
        image: '/images/articles/Tableau_Udemy.jpg',
        title: 'Tableau 2022 Data Science From Zero to Hero by Udemy ',
    },
   
    
    {
        image: '/images/articles/SqlBootCamp.jpg',
        title: 'Data The Ultimate SQL Bootcamp by Udemy',
    },
    {
        image: '/images/articles/Python(Basic).png',
        title: 'Python (Basic) Certificate by HackerRank',
    },
    {
        image: '/images/articles/WebDevelopmentBootCamp.png',
        title: 'Web Development by Udemy',
    },
    
    {
        image: '/images/articles/ASP.NetMVC.jpg',
        title: 'The Complete ASP.NET MVC 5 By Udemy',
    },
    {
        image: '/images/articles/Python.jpg',
        title: 'Python By 365 Data Science',
    },
   
    
   
];

const recognition = [
  { title: 'On the Spot Award · MPOnline Limited', date: 'January 2025', image: '/images/articles/Renu Deshmukh.jpg' },
  { title: 'Institute Innovation Council Internship Coordinator', date: '2021–2022' },
  { title: 'Vigyan Manthan Yatra · MP Council of Science and Technology', date: '15–23 October 2016', image: '/images/articles/MP Councial.jpg' },
];

export default function Achievements() {
  const [selected, setSelected] = useState(null);
  const modal = useRef(null);

  function openAward(award) {
    setSelected(award);
    modal.current.showModal();
  }

  return (
    <main className="site-container site-section">
      <Head>
        <title>Achievements | Renu Deshmukh</title>
        <meta name="description" content="Renu Deshmukh’s certifications, technical learning, and awards." />
      </Head>
      <div className="scene-heading">
        <header className="site-page-heading">
          <h1>Achievements</h1>
          <p>Certifications and recognition across AI, software development, and analytics.</p>
        </header>
        <Showcase items={awards} onOpen={openAward} awards />
      </div>
      <div className="credential-grid">
        {awards.map((award) => (
          <button key={award.image} type="button" onClick={() => openAward(award)} aria-haspopup="dialog">
            <Image src={award.image} alt="" width={440} height={300} />
            <span>{award.title}<Expand size={16} /></span>
          </button>
        ))}
      </div>
      <h2 className="recognition-title">Awards &amp; recognition</h2>
      {recognition.map((award) => (
        <div key={award.title} className="recognition-row">
          {award.image ? <button type="button" onClick={() => openAward(award)}>{award.title} <Expand size={16} /></button> : <span>{award.title}</span>}
          <small>{award.date}</small>
        </div>
      ))}
      <dialog className="credential-preview" ref={modal} aria-labelledby="award-title">
        <header>
          <h2 id="award-title">{selected?.title}</h2>
          <button type="button" onClick={() => modal.current.close()} aria-label="Close preview"><X size={20} /></button>
        </header>
        {selected && <Image src={selected.image} alt={selected.title} width={1200} height={900} />}
      </dialog>
    </main>
  );
}

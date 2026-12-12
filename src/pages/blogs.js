import { Book } from '@/components/Scenes';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';

const articles = [
  { title: 'Generative AI: The New Frontier', date: 'April 25, 2026', description: 'How generative AI is used to automate tasks and support creative work.', href: '/Blog/Blog4', category: 'Generative AI' },
  { title: 'Transformers in Deep Learning', date: 'March 23, 2026', description: 'A guide to transformer architecture and its role in deep learning.', href: '/Blog/Blog3', category: 'Machine learning' },
  { title: 'Workflow Automation with n8n', date: 'October 14, 2025', description: 'A look at n8n and the workflows you can build with it.', href: '/Blog/Blog2', category: 'Automation' },
  { title: 'AI Agents: The Future of Automation and Intelligence', date: 'September 14, 2025', description: 'A walkthrough of AI agent architecture, workflows, and code.', href: '/Blog/Blog1', category: 'Generative AI' },
];

const categories = ['All', 'Generative AI', 'Machine learning', 'Automation'];

export default function Blogs() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const visible = articles.filter((article) => (category === 'All' || article.category === category) &&
    `${article.title} ${article.description}`.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <main className="site-container site-section">
      <Head>
        <title>Writing | Renu Deshmukh</title>
        <meta name="description" content="Technical articles on AI agents, transformers, and workflow automation." />
      </Head>
      <div className="scene-heading">
        <header className="site-page-heading">
          <h1>Writing</h1>
          <p>Technical notes on AI agents, deep learning, and workflow automation.</p>
        </header>
        <Book topic={category} />
      </div>
      <div className="catalog-controls">
        <div className="site-filter-list" role="group" aria-label="Filter articles">
          {categories.map((item) => <button key={item} type="button" aria-pressed={item === category} onClick={() => setCategory(item)}>{item}{item === category && <motion.span layoutId="topic-line" className="topic-line" />}</button>)}
        </div>
        <label className="site-search">
          <Search size={17} aria-hidden="true" />
          <span className="sr-only">Search articles</span>
          <input type="search" placeholder="Search articles" value={query} onChange={(event) => setQuery(event.target.value)} />
        </label>
      </div>
      {visible.length === 0 && <p role="status">No articles match your search.</p>}
      <div className="article-list">
        {visible.map((article) => (
          <motion.article layout="position" key={article.href}>
            <p className="site-kicker">{article.category} · {article.date}</p>
            <h2><Link href={article.href}>{article.title}<ArrowUpRight size={22} /></Link></h2>
            <p>{article.description}</p>
          </motion.article>
        ))}
      </div>
    </main>
  );
}

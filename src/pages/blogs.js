import { Book } from '@/components/Scenes';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowUpRight, Search } from 'lucide-react';

import { articles } from '@/data/articles';
import ArticleArt from '@/components/ArticleArt';
import styles from '@/components/Writing.module.css';

const categories = ['All', ...new Set(articles.map(article => article.category))];

export default function Blogs() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');
  const visible = articles.filter((article) => (category === 'All' || article.category === category) &&
    [article.title, article.category, article.description, ...article.chapters.flatMap(c => [c.title, ...c.text])]
      .join(' ').toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <main className="site-container site-section">
      <Head>
        <title>Writing | Renu Deshmukh</title>
        <meta name="description" content="Practical articles on inference engineering, AI agents, transformers and automation." />
      </Head>
      <div className="scene-heading">
        <header className="site-page-heading">
          <h1>Writing</h1>
          <p>How AI systems work, from attention layers to the first token on your screen.</p>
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
      <div className={styles.list}>
        {visible.map((article) => (
          <motion.article layout="position" key={article.href}>
            <ArticleArt id={article.id} />
            <div>
              <p className="site-kicker">{article.category} · {article.minutes} min read</p>
              <h2><Link href={article.href}>{article.title}<ArrowUpRight size={22} /></Link></h2>
              <p>{article.description}</p>
              <small>{article.date}</small>
            </div>
          </motion.article>
        ))}
      </div>
    </main>
  );
}

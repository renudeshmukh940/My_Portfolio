import { useRef, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { articles } from '@/data/articles';
import ArticleArt from './ArticleArt';
import { Demo, TokenStream } from './ArticleDemos';
import styles from './Writing.module.css';

function LatencyLab() {
  const [values, setValues] = useState([600, 81, 25]);
  const [start, tokens, gap] = values;
  const decode = (tokens - 1) * gap;
  const total = start + decode;
  return (
    <figure className={styles.lab} id="demo">
      <figcaption className="site-kicker">Response time calculator</figcaption>
      <output aria-live="polite">{(total / 1000).toFixed(2)} s</output>
      <div className={styles.bar}><span style={{ width: (100 * start / total) + '%' }} /></div>
      <p>First token {start} ms · Remaining tokens {decode} ms</p>
      {[
        ['First token delay', 100, 3000, 50, 'ms'],
        ['Output tokens', 1, 401, 1, 'tokens'],
        ['Gap between tokens', 5, 100, 5, 'ms'],
      ].map(([label, min, max, step, unit], i) => (
        <label key={label}>
          <span>{label}</span><strong>{values[i]} {unit}</strong>
          <input type="range" min={min} max={max} step={step} value={values[i]}
            onChange={event => setValues(values.map((v, j) => i === j ? Number(event.target.value) : v))} />
        </label>
      ))}
      <TokenStream key={values.join('-')} delay={start} tokens={tokens} gap={gap} />
      <small>Illustrative timing with a constant token gap. Total time = first token delay + (output tokens − 1) × gap.</small>
    </figure>
  );
}

function Example({ code: [name, snippet] }) {
  const [message, setMessage] = useState('Copy');
  const code = useRef(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet);
      setMessage('Copied');
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code.current);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      setMessage('Selected · copy manually');
    }
  }
  return (
    <figure className={styles.code}>
      <figcaption>{name} <button type="button" onClick={copy} aria-live="polite">{message}</button></figcaption>
      <pre tabIndex={0}><code ref={code}>{snippet}</code></pre>
    </figure>
  );
}

function Notes() {
  const [notes, setNotes] = useState([]);
  function add(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const text = form.elements.note.value.trim();
    if (!text) return;
    setNotes([text, ...notes]);
    form.reset();
  }
  return (
    <details className={styles.notes}>
      <summary>Reading notes</summary>
      <form onSubmit={add}>
        <label>Notes stay on this page until you leave or refresh.
          <textarea name="note" required rows={3} aria-label="New reading note" />
        </label>
        <button className="site-button site-button-outline">Add note</button>
      </form>
      <ul aria-live="polite">{notes.map((note, i) => <li key={i}>{note}</li>)}</ul>
    </details>
  );
}

export default function Article({ id }) {
  const index = articles.findIndex(item => item.id === id);
  const { title, category, description, date, chapters, sources, minutes } = articles[index];
  const next = articles[(index + 1) % articles.length];
  return (
    <main className={'site-container ' + styles.reader}>
      <Head>
        <title>{title} | Renu Deshmukh</title>
        <meta name="description" content={description} />
      </Head>
      <Link className="site-text-link" href="/blogs"><ArrowLeft size={16} /> All writing</Link>
      <article>
        <header className={styles.hero}>
          <div>
            <p className="site-kicker">{category} · {minutes} min read</p>
            <h1>{title}</h1>
            <p className={styles.deck}>{description}</p>
            <p className={styles.byline}>Renu Deshmukh <span>·</span> {date}</p>
            <a className={'site-text-link ' + styles.jump} href="#demo">
              {['Trace an agent decision', 'Try the workflow', 'Explore attention', 'Try denoising', 'Simulate a response'][id - 1]}
              <ArrowRight size={17} />
            </a>
          </div>
          <ArticleArt id={id} />
        </header>
        <div className={styles.layout}>
          <nav className={styles.contents} aria-label="In this article">
            <p className="site-kicker">In this article</p>
            {chapters.map((chapter, i) => (
              <a key={chapter.title} href={'#part-' + i}><span>0{i + 1}</span>{chapter.title}</a>
            ))}
          </nav>
          <div className={styles.prose}>
            {chapters.map(({ title, text, code, lab }, i) => (
              <section key={title} id={'part-' + i}>
                <h2>{title}</h2>
                {text.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                {i === (id === 4 ? 2 : 1) && !lab && <Demo id={id} />}
                {code && <Example code={code} />}
                {lab && <LatencyLab />}
              </section>
            ))}
            <div className={styles.sources}>
              <h2>Further reading</h2>
              {sources.map(([label, url]) => <a key={url} href={url}>{label} <ArrowUpRight size={15} /></a>)}
            </div>
            <Notes />
            <Link href={next.href} className={styles.next}>
              <span className="site-kicker">Read next</span>
              <strong>{next.title} <ArrowRight size={22} /></strong>
            </Link>
          </div>
        </div>
      </article>
    </main>
  );
}

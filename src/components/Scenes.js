import { useState, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Bot, BarChart3, FileScan, CodeXml } from 'lucide-react';
import { services } from '@/data/work';

export function Showcase({ items, onOpen, awards = false }) {
  const [index, setIndex] = useState(0);
  const touch = useRef(null);
  const count = items.length;
  const current = count ? index % count : 0;
  const selected = items[current];
  if (!selected) return null;
  const advance = delta => setIndex((current + delta + count) % count);
  return (
    <div className="showcase" data-projects={!awards} aria-label={awards ? 'Featured certificates' : 'Project preview'} role="group">
      <div className="showcase-stack" onTouchStart={e => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={e => {
          const dx = e.changedTouches[0].clientX - touch.current;
          if (Math.abs(dx) > 50) advance(dx < 0 ? 1 : -1);
        }}>
        {Array.from({ length: Math.min(count, 3) }, (_, i) => {
          const item = items[(current + i) % count];
          const image = <Image src={item.image} alt="" fill sizes="(max-width: 600px) 68vw, 320px" />;
          const props = { className: 'showcase-panel', 'aria-label': 'View ' + item.title };
          if (i) return <div key={item.id || item.slug || item.image} className="showcase-panel" aria-hidden="true">{image}</div>;
          return item.slug ? <Link key={item.id || item.slug || item.image} {...props} href={'/work/' + item.slug}>{image}</Link>
            : <button key={item.id || item.slug || item.image} {...props} type="button" onClick={() => onOpen(item)}>{image}</button>;
        })}
      </div>
      <div className="showcase-controls">
        <button type="button" aria-label="Previous preview" disabled={count === 1} onClick={() => advance(-1)}><ArrowLeft size={17} /></button>
        <span aria-live="polite">{selected.title}</span>
        <button type="button" aria-label="Next preview" disabled={count === 1} onClick={() => advance(1)}><ArrowRight size={17} /></button>
      </div>
    </div>
  );
}

const paths = [
  ['Paper records', 'Scan a register', 'Read the handwriting', 'Review the spreadsheet'],
  ['Support requests', 'Ask a question', 'Run an n8n workflow', 'Get a portal reply'],
  ['Scattered data', 'Connect SQL tables', 'Calculate metrics', 'Explore a dashboard'],
  ['Manual approvals', 'Submit a form', 'Validate the fields', 'Route for approval'],
];

export function ServicePaths() {
  const [active, setActive] = useState(0);
  const service = services[active];
  return (
    <div className="path-picker">
      <div className="site-filter-list" role="group" aria-label="Choose a workflow">
        {paths.map(([topic], i) => <button key={topic} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>{topic}</button>)}
      </div>
      <div className="path-steps" key={active} aria-live="polite">
        {paths[active].slice(1).map((step, i) => <div key={step} style={{ '--step': i }}><small>0{i+1}</small>{step}</div>)}
        <Link className="site-text-link" href={'/work/' + service.project}>See project <ArrowUpRight size={16} /></Link>
      </div>
    </div>
  );
}

export function Portrait() {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const tilt = useTransform(scrollYProgress, [0, .5, 1], [24, -6, -24]);
  return (
    <div className="portrait" ref={ref}>
      <motion.div className="portrait-frame" style={{ rotateY: reduced ? 0 : tilt }}>
        <div className="about-photo">
          <Image src="/images/profile/my_img.jpg" alt="Renu Deshmukh" fill priority sizes="(max-width: 760px) 92vw, 460px" />
        </div>
        {[['Document AI', FileScan, 'Document-AI'], ['Analytics', BarChart3, 'Analytics'], ['Automation', Bot, 'Automation']].map(([name, Icon, id]) =>
          <Link key={id} href={'/ExperiencesPage#' + id}><Icon size={18} />{name}<ArrowUpRight size={13} /></Link>)}
      </motion.div>
    </div>
  );
}

export function Book({ topic }) {
  return (
    <div className="book" aria-hidden="true">
      <div className="book-spread" key={topic}>
        <div><CodeXml size={32} /><i /><i /><i /></div>
        <div><i /><i /><i /><i /><i /></div>
        <div className="book-leaf"><i /><i /><i /><i /></div>
      </div>
    </div>
  );
}

export function Envelope({ filled }) {
  return (
    <div className="letter" aria-hidden="true">
      <div className="letter-note">
        <strong>Project inquiry</strong>
        {[0,1,2,3].map(i => <i key={i} data-filled={i < filled} />)}
      </div>
      <div className="letter-front" />
      <div className="letter-seal"><ArrowUpRight size={20} /></div>
    </div>
  );
}

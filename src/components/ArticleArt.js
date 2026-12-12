import { useState } from 'react';
import styles from './Writing.module.css';

const palettes = [
  ['#472116', '#b3441d', '#ffce77'],
  ['#142e34', '#12615d', '#78efce'],
  ['#201b41', '#5142a4', '#dcbdff'],
  ['#42182d', '#ae3854', '#ffb692'],
  ['#31150e', '#aa3410', '#ffba58'],
];

function Lines({ id }) {
  if (id === 5) return Array.from({ length: 32 }, (_, i) => (
    <path key={i} d={`M-10 ${65 + i * 4} C125 ${260 - i * 6} 120 ${-95 + i * 5} 230 ${120 + i * 2} S350 ${-60 + i * 7} 510 ${95 + i * 4}`} />
  ));
  if (id === 4) return Array.from({ length: 42 }, (_, i) => (
    <ellipse key={i} transform={`rotate(${i * 7} 250 130)`} cx="276" cy="130" rx={68 + i} ry="53" />
  ));
  if (id === 3) return [0, 1, 2, 3, 4, 5].map(i => (
    <g key={i}>
      {[0, 1, 2, 3, 4, 5].map(j => <path key={j} opacity={i === j ? 1 : .42} d={`M100 ${40 + i * 36} C240 ${40 + i * 36} 260 ${40 + j * 36} 400 ${40 + j * 36}`} />)}
      {[100, 400].map(x => <circle key={x} cx={x} cy={40 + i * 36} r="7" fill="currentColor" />)}
    </g>
  ));
  if (id === 2) return (
    <g strokeWidth="3">
      <path strokeDasharray="7 7" d="M0 130H180Q210 130 210 100V85Q210 55 240 55H500M180 130Q210 130 210 160V175Q210 205 240 205H500" />
      {[[90,130],[210,130],[325,55],[405,205]].map(([x,y]) => (
        <g key={x} transform={`translate(${x} ${y})`}>
          <rect width="50" height="50" x="-25" y="-25" rx="12" fill="var(--shade)" />
          <path d="M-8 0H8M0 -8V8" />
        </g>
      ))}
    </g>
  );
  return [0, 60, 120].map(angle => (
    <g key={angle} transform={`rotate(${angle} 250 130)`}>
      <ellipse cx="250" cy="130" rx="124" ry="54" />
      <ellipse cx="250" cy="130" rx="118" ry="47" opacity=".45" />
      <circle cx="374" cy="130" r="8" fill="currentColor" />
    </g>
  ));
}

export default function ArticleArt({ id }) {
  const [play, setPlay] = useState(0);
  const [shade, glow, light] = palettes[id - 1];
  return (
    <div className={styles.cover} data-topic={id} style={{ '--shade': shade, '--glow-color': glow, color: light }}>
      <svg key={play} aria-hidden="true" viewBox="0 0 500 260" fill="none" stroke="currentColor" strokeWidth="1.35">
        <g className={styles.lines}><Lines id={id} /></g>
      </svg>
      <button className={styles.replay} type="button" onClick={() => setPlay(play + 1)}>↻ Replay</button>
    </div>
  );
}

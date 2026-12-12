import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Mail, FileCheck2, HardDrive, MessageSquare, Play, RotateCcw, Check, X, Pause } from 'lucide-react';
import s from './ArticleDemos.module.css';

const scenarios = [
  ['New PDF', 'form.pdf', 'Saved a new file.'],
  ['Duplicate PDF', 'form.pdf', 'Found the existing Drive ID. Skipped upload.'],
  ['Wrong format', 'photo.jpg', 'Sent to manual review. Only PDFs are accepted.'],
  ['Slack offline', 'form.pdf', 'Slack is unavailable. The Drive ID is saved.'],
  ['No attachment', 'No files', 'No attachment found. Nothing to process.'],
];
const nodes = [['Gmail', Mail], ['IF', FileCheck2], ['Drive', HardDrive], ['Slack', MessageSquare]];

function Workflow() {
  const [choice, setChoice] = useState(0);
  const [step, setStep] = useState(0);
  const [retry, setRetry] = useState(false);
  const reduced = useReducedMotion();
  const [, file, result] = scenarios[choice];
  const stopped = choice === 2 || choice === 4;
  const failed = choice === 3 && !retry;
  const messages = [
    'Received a sample email. ' + file,
    stopped ? result : 'PDF accepted. Checking the attachment ID.',
    choice === 1 ? result : 'Uploaded once and stored Drive ID D-042.',
    failed ? result : 'Sent one Slack notification for D-042.',
  ].slice(0, stopped ? 2 : 4);
  const done = step > messages.length;
  const running = step > 0 && !done;
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep(step + 1), 720);
    return () => clearTimeout(timer);
  }, [running, step]);

  function reset(value) {
    setChoice(value);
    setStep(0);
    setRetry(false);
  }
  function run() {
    const resume = done && failed;
    setRetry(resume);
    setStep(reduced ? messages.length + 1 : resume ? 4 : 1);
  }
  return (
    <>
      <div className={s.choices} role="group" aria-label="Sample email scenario">
        {scenarios.map(([name], i) => <button key={name} aria-pressed={choice === i} onClick={() => reset(i)}>{name}</button>)}
      </div>
      <ol className={s.nodes}>
        {nodes.map(([label, Icon], i) => {
          const status = i >= messages.length ? 'idle' : step === i + 1 ? 'active' : step <= i ? 'idle'
            : (i === 3 && failed) || (i === 1 && stopped) ? 'stop' : 'done';
          return (
            <li key={label} data-state={status}>
              <span><Icon size={21} />{status === 'done' && <Check size={14} />}{status === 'stop' && <X size={14} />}</span>
              {label}
            </li>
          );
        })}
      </ol>
      <div className={s.status} role="status">
        {step === 0 ? file + ' · Ready to run' : running ? messages[step - 1] :
          stopped || failed ? result : (choice === 1 ? 'Reused D-042. No new upload.' : 'One upload saved as D-042.') + ' One Slack message sent.'}
      </div>
      <div className={s.actions}>
        <button className="site-button site-button-primary" disabled={running} onClick={run}><Play size={15} />
          {running ? 'Running…' : done && failed ? 'Retry Slack' : done ? 'Run again' : 'Run workflow'}
        </button>
        <button onClick={() => reset(choice)}><RotateCcw size={15} /> Reset</button>
      </div>
      {done && <ol className={s.log}>{messages.map(m => <li key={m}>{m}</li>)}</ol>}
      <small>Local simulation with sample data. No account connections or external messages. Retry assumes Slack is back online.</small>
    </>
  );
}

function Attention() {
  const [score, setScore] = useState(2);
  const form = 1 / (1 + Math.exp(-score));
  return (
    <>
      <blockquote>The clerk scanned the form because <b>it</b> was handwritten.</blockquote>
      {['form', 'clerk'].map((word, i) => {
        const percent = ((i ? 1 - form : form) * 100).toFixed(1) + '%';
        return <div className={s.weight} key={word}>{word}<div><span style={{ width: percent }} /></div>{percent}</div>;
      })}
      <label>Score for “form” <strong>{score}</strong>
        <input type="range" min="-5" max="5" step=".5" value={score} onChange={e => setScore(Number(e.target.value))} />
      </label>
      <small>The score for “clerk” stays at zero. Move the slider to zero to give both words equal weight.</small>
    </>
  );
}

function Diffusion() {
  const [stage, setStage] = useState(3);
  return (
    <>
      <svg className={s.scene} viewBox="0 0 360 152" role="img" aria-label="Illustrated school at sunrise with adjustable noise">
        <defs>
          <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence baseFrequency=".45" numOctaves="3" seed="7" /><feColorMatrix type="saturate" values="0" /></filter>
          <linearGradient id="dawn" x2="0" y2="1"><stop stopColor="#743a5e"/><stop offset="1" stopColor="#ffbc68"/></linearGradient>
        </defs>
        <rect width="360" height="152" fill="url(#dawn)" />
        <circle cx="246" cy="71" r="38" fill="#ffe6a2"/>
        <path d="M0 95Q64 46 154 95T360 67V152H0Z" fill="#8e5050" />
        <path d="M0 132H52V88H135V62L180 32L225 62V88H308V132H360V152H0Z" fill="#372136" />
        <path d="M169 132V102A11 11 0 0 1 191 102V132" fill="#ffce7f" />
        <circle cx="180" cy="66" r="10" fill="#ffce7f" />
        {[66,90,114,237,261,285].map(x => <rect key={x} x={x} y="99" width="10" height="16" fill="#ffce7f" />)}
        <g opacity={1 - stage / 10}>
          <rect width="360" height="152" fill="#847882" />
          <rect width="360" height="152" filter="url(#grain)" />
        </g>
      </svg>
      <label>Denoising step <strong>{stage} / 10</strong>
        <input type="range" min="0" max="10" value={stage} onChange={e => setStage(Number(e.target.value))} />
      </label>
      <small>Illustration only. Moving the slider reveals a fixed drawing through noise. A real sampler predicts updates at every step.</small>
    </>
  );
}

const cases = [
  ['Pending', 'Check status', 'Pending review', 'Wait for a reviewer'],
  ['Unreadable', 'Check status', 'Look up file rule', 'Request a clearer scan'],
  ['Timeout', 'Check status', 'No response', 'Hand off to staff'],
];
function Agent() {
  const [selected, setSelected] = useState(0);
  return (
    <>
      <div className={s.choices} role="group" aria-label="Application status">
        {cases.map(([name], i) => <button key={name} aria-pressed={selected === i} onClick={() => setSelected(i)}>{name}</button>)}
      </div>
      <ol key={selected} className={s.trace}>
        {cases[selected].slice(1).map((item,i) => <li key={item} style={{ '--wait': i * 220 + 'ms' }}><span>0{i + 1}</span>{item}</li>)}
      </ol>
      <small>Choose a case to compare the assistant’s next action. These paths use sample observations.</small>
    </>
  );
}

export function Demo({ id }) {
  const [title, Component] = {
    1: ['Trace an agent decision', Agent],
    2: ['Test the n8n workflow', Workflow],
    3: ['Explore attention weights', Attention],
    4: ['From noise to a courtyard', Diffusion],
  }[id];
  return (
    <figure id="demo" className={s.demo}>
      <figcaption>{title}</figcaption>
      <Component />
    </figure>
  );
}

export function TokenStream({ delay, tokens, gap }) {
  const [playing, setPlaying] = useState(false);
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!playing) return;
    const start = performance.now();
    let frame;
    function tick(now) {
      const elapsed = now - start - delay;
      const n = elapsed < 0 ? 0 : 1 + Math.floor(elapsed / gap);
      setCount(Math.min(n, tokens));
      if (n < tokens) frame = requestAnimationFrame(tick);
      else setPlaying(false);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, delay, tokens, gap]);
  return (
    <div className={s.stream}>
      <button onClick={() => { setCount(0); setPlaying(!playing); }}>
        {playing ? <Pause size={16} /> : <Play size={16} />}{playing ? 'Stop' : 'Play timing'}
      </button>
      <progress value={count} max={tokens} aria-label="Simulated tokens received" />
      <span>{playing && !count ? 'Waiting…' : count + ' / ' + tokens}</span>
    </div>
  );
}

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import styles from './Journey.module.css';

export function JourneyRoute({ milestones, label, variant = 'career' }) {
  const reduced = useReducedMotion();
  const path = variant === 'education'
    ? 'M66 231 C170 231 177 102 288 102 S430 158 522 54'
    : 'M66 231 C138 231 132 132 216 132 S295 171 366 171 S453 54 528 54';
  return (
    <nav className={styles.route} data-route={variant} aria-label={label}>
      <svg viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="journey-line"><stop stopColor="var(--teal)" /><stop offset="1" stopColor="var(--alt)" /></linearGradient>
        </defs>
        <motion.path d={path}
          stroke="url(#journey-line)" strokeWidth="3" fill="none"
          initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.65, ease: 'easeInOut' }} />
      </svg>
      {milestones.map(({ year, label, icon: Icon }, index) => (
        <a key={label} href={'#' + milestoneId(label)} style={{ '--step': index }}>
          <span><Icon size={21} /></span>
          <strong>{label}</strong><small>{year}</small>
        </a>
      ))}
    </nav>
  );
}

const milestoneId = label => label.replace(' ', '-');

function Milestone({ Card, entry, index, active, phase, reduced }) {
  // One unit of phase is the distance between two card centers.
  const offset = useTransform(phase, value => Math.max(-1, Math.min(1, index - value)));
  const y = useTransform(offset, [-1, 1], ['-103%', '103%']);
  const rotateX = useTransform(offset, [-1, 1], [12, -12]);
  const scale = useTransform(offset, [-1, 0, 1], [.88, 1, .88]);
  const opacity = useTransform(offset, [-1, -.5, -.2, .2, .5, 1], [0, .85, 1, 1, .85, 0]);
  return (
    <motion.div
      className={styles.slide}
      inert={active ? undefined : ''}
      aria-hidden={!active}
      style={reduced ? { opacity: active ? 1 : 0 } : { y, rotateX, scale, opacity }}
    >
      <Card entry={entry} />
    </motion.div>
  );
}

export function JourneyTimeline({ milestones, label, Card }) {
  const reduced = useReducedMotion();
  const timeline = useRef(null);
  const [active, setActive] = useState(0);
  const last = milestones.length - 1;
  const { scrollYProgress } = useScroll({ target: timeline, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 440, damping: 36, mass: .7, restDelta: .0001 });
  const turn = useTransform(progress, [0, 1], [-45, 225]);
  // Ease near each reading position without starting a timed transition.
  const phase = useTransform(progress, value => {
    const chapter = value * last;
    const fraction = chapter % 1;
    return Math.floor(chapter) + fraction * fraction * (3 - 2 * fraction);
  });
  const mix = useTransform(progress, [0, 1], ['0%', '85%']);
  useMotionValueEvent(reduced ? scrollYProgress : progress, 'change', value => setActive(Math.round(value * last)));
  const current = milestones[active];
  const Icon = current.icon;

  return (
    <section ref={timeline} className={styles.timeline} aria-label={label} style={{ '--count': milestones.length }}>
      <div className={styles.targets} aria-hidden="true">
        {milestones.map((entry, index) => (
          <span key={entry.label} id={milestoneId(entry.label)} style={{ top: (100 * index / last) + '%' }} />
        ))}
      </div>
      <motion.div className={styles.stage} style={{ '--mix': reduced ? '0%' : mix }}>
        <div className={'site-container ' + styles.scene}>
          <div className={styles.dial} aria-hidden="true">
            <motion.div className={styles.orbit} style={{ rotate: reduced ? 0 : turn }} />
            <motion.div key={active} className={styles.readout}
              initial={reduced ? false : { opacity: 0, scale: .86 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .42 }}>
              <span className={styles.marker}><Icon size={24} /></span>
              <strong>{current.year}</strong>
              <span>{current.dates}</span>
            </motion.div>
          </div>
          <div className={styles.deck} aria-live="polite">
            <span className="sr-only">{current.dates}</span>
            {milestones.map((entry, index) => (
              <Milestone Card={Card} key={entry.label} entry={entry} index={index} active={index === active} phase={phase} reduced={reduced} />
            ))}
          </div>
          <nav className={styles.steps} aria-label={label}>
            <div className={styles.track}><motion.div style={{ scaleX: reduced ? active / last : progress }} /></div>
            {milestones.map((entry, index) => (
              <a key={entry.label} href={'#' + milestoneId(entry.label)} aria-current={active === index ? 'step' : undefined}>
                {entry.label}
              </a>
            ))}
          </nav>
          <p className={styles.hint}>0{active + 1} / 0{milestones.length} <ArrowDown size={14} /> {active === last ? 'Continue' : 'Scroll to explore'}</p>
        </div>
      </motion.div>
    </section>
  );
}

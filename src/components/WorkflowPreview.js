import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight, BarChart3, Check, Database, FileScan, FileText, MessageCircle,
  ScanLine, Settings2, Table2, Workflow,
} from 'lucide-react';

const workflows = [
  {
    slug: 'osms',
    label: 'Document AI',
    icon: ScanLine,
    title: 'Register to structured data',
    steps: [
      { label: 'Source document', sample: 'sample_register.pdf', icon: FileText },
      { label: 'Extract & validate', sample: 'OCR · Field checks', icon: FileScan },
      { label: 'Review records', sample: 'Structured rows · Excel export', icon: Table2 },
    ],
  },
  {
    slug: 'chayan',
    label: 'AI assistant',
    icon: MessageCircle,
    title: 'Question to guided response',
    steps: [
      { label: 'Applicant question', sample: 'How do I correct my form?', icon: MessageCircle },
      { label: 'Route the request', sample: 'n8n · LLM workflow', icon: Workflow },
      { label: 'Answer in the portal', sample: 'Use the Edit Application section.', icon: Check },
    ],
  },
  {
    slug: 'mppsc',
    label: 'Analytics',
    icon: BarChart3,
    title: 'Application data to dashboard',
    steps: [
      { label: 'Application records', sample: 'Applications · Objections · Refunds', icon: Database },
      { label: 'Prepare reporting data', sample: 'SQL · Joins and aggregates', icon: Settings2 },
      { label: 'Track application trends', sample: 'Power BI · Operations dashboard', icon: BarChart3 },
    ],
  },
];

export default function WorkflowPreview() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef([]);
  const reduceMotion = useReducedMotion();
  const workflow = workflows[selected];

  function navigateTabs(event) {
    const indexes = {
      ArrowRight: (selected + 1) % workflows.length,
      ArrowLeft: (selected - 1 + workflows.length) % workflows.length,
      Home: 0,
      End: workflows.length - 1,
    };
    const next = indexes[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return (
    <div className="workflow-preview">
      <div className="workflow-toolbar">
        <span className="site-kicker"><Workflow size={15} aria-hidden="true" /> Workflow preview</span>
        <span className="workflow-sample"><span /> Sample data</span>
      </div>
      <div className="workflow-tabs" role="tablist" aria-label="Workflows">
        {workflows.map(({ label, icon: Icon }, index) => (
          <button key={label} type="button" role="tab" id={`workflow-tab-${index}`} aria-selected={index === selected} aria-controls={`workflow-panel-${index}`} tabIndex={index === selected ? 0 : -1} ref={(node) => { tabs.current[index] = node; }} onKeyDown={navigateTabs} onClick={() => setSelected(index)}>
            <Icon size={15} aria-hidden="true" /> {label}
          </button>
        ))}
      </div>
      {workflows.map(({ slug }, index) => (
        <div key={slug} id={`workflow-panel-${index}`} role="tabpanel" aria-labelledby={`workflow-tab-${index}`} tabIndex={0} hidden={index !== selected}>
          {index === selected && (
            <>
              <div className="workflow-stage">
                <div className="workflow-decoration" aria-hidden="true"><div /><div /><div /></div>
                <h2>{workflow.title}</h2>
                <ol className="workflow-steps">
                  {workflow.steps.map(({ label, sample, icon: Icon }, step) => (
                    <motion.li key={label} initial={reduceMotion ? false : { opacity: 0.5, x: -9 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: reduceMotion ? 0 : 0.34, delay: reduceMotion ? 0 : 0.17 + step * 0.22 }}>
                      <span className="workflow-step-icon"><Icon size={17} strokeWidth={1.8} aria-hidden="true" /></span>
                      <span className="workflow-step-label"><strong>{label}</strong><small>{sample}</small></span>
                      <motion.span className="workflow-done" initial={reduceMotion ? false : { opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.24, delay: reduceMotion ? 0 : 0.38 + step * 0.22 }} aria-hidden="true"><Check size={13} strokeWidth={2.3} /></motion.span>
                    </motion.li>
                  ))}
                </ol>
              </div>
              <div className="workflow-footer">
                <span>{workflow.label} in practice</span>
                <Link href={`/work/${workflow.slug}`}>View case study <ArrowUpRight size={15} /></Link>
              </div>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Check, Moon, Palette, Sun } from 'lucide-react';

export const Theme = createContext(null);

export function ThemeProvider({ children }) {
  const [night, setNight] = useState(false);
  useEffect(() => {
    setNight(document.documentElement.classList.contains('dark'));
  }, []);

  function toggle() {
    const next = document.documentElement.classList.toggle('dark');
    setNight(next);
    try {
      localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
    } catch {
      // The current session still works when storage is disabled.
    }
  }

  return <Theme.Provider value={{ night, toggle }}>{children}</Theme.Provider>;
}

export function ThemeSwitch() {
  const { night, toggle } = useContext(Theme);
  const label = night ? 'Switch to light mode' : 'Switch to dark mode';
  return (
    <button className="theme-switch" type="button" aria-label={label} title={label} onClick={toggle}>
      {night ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

const palettes = [
  ['iris', 'Iris', '#6642df', '#eb8dce', '#ece6ff'],
  ['ember', 'Ember', '#bc421d', '#f7aa43', '#ffe7cd'],
  ['tide', 'Tide', '#1457c7', '#40c9da', '#dbf4ff'],
];

export function PalettePicker() {
  const root = useRef(null);
  const trigger = useRef(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('iris');
  useEffect(() => {
    setCurrent(document.documentElement.dataset.palette || 'iris');
    const close = event => {
      if (!root.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener('pointerdown', close);
    return () => document.removeEventListener('pointerdown', close);
  }, []);

  function choose(id) {
    document.documentElement.dataset.palette = id;
    setCurrent(id);
    try { localStorage.setItem('portfolio-palette', id); } catch {}
  }

  return (
    <div className="palette-picker" ref={root} onKeyDown={event => {
      if (event.key === 'Escape') { setOpen(false); trigger.current.focus(); }
    }} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <button type="button" className="theme-switch" aria-label="Choose color palette" title="Choose color palette"
        aria-expanded={open} ref={trigger} onClick={() => setOpen(!open)}><Palette size={19} /></button>
      {open && <div className="palette-options" role="group" aria-label="Color palette">
        <p className="site-kicker">Color palette</p>
        {palettes.map(([id, name, ...colors]) => (
          <button key={id} type="button" onClick={() => choose(id)} aria-pressed={current === id}>
            <span>{colors.map(color => <i key={color} style={{ background: color }} />)}</span>
            {name}{current === id && <Check size={17} />}
          </button>
        ))}
      </div>}
    </div>
  );
}

import { createContext, useContext, useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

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

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Menu, X } from 'lucide-react';
import { links } from '@/data/work';
import { PalettePicker, ThemeSwitch } from './Theme';

const navigation = [
  { href: '/projects', label: 'Work' },
  { href: '/#services', label: 'Services' },
  { href: '/ExperiencesPage', label: 'Professional Journey' },
  { href: '/about', label: 'About' },
  { href: '/blogs', label: 'Writing' },
];

export function Brand() {
  return (
    <Link href="/" className="site-brand">
      <span className="site-brand-mark"><ArrowDownRight size={20} strokeWidth={2.4} aria-hidden="true" /></span>
      <span>Renu Deshmukh</span>
    </Link>
  );
}

export function PortfolioHeader() {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const router = useRouter();
  const close = () => setOpen(false);

  useEffect(() => {
    router.events.on('routeChangeStart', close);
    router.events.on('hashChangeStart', close);
    return () => {
      router.events.off('routeChangeStart', close);
      router.events.off('hashChangeStart', close);
    };
  }, [router.events]);

  return (
    <header className="site-header" onKeyDown={(event) => {
      if (open && event.key === 'Escape') {
        close();
        toggle.current?.focus();
      }
    }}>
      <a className="site-skip" href="#main-content">Skip to content</a>
      <div className="site-container site-nav-row">
        <Brand />
        <PalettePicker />
        <ThemeSwitch />
        <button ref={toggle} type="button" className="site-nav-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="site-navigation" className="site-navigation" data-open={open} aria-label="Main navigation">
          {navigation.map(({ href, label }) => {
            const isCurrent = router.pathname === href;
            const isWork = label === 'Work' && ['/work/[slug]', '/CompanyProjects'].includes(router.pathname);
            return <Link key={href} href={href} data-active={isCurrent || isWork} aria-current={isCurrent ? 'page' : undefined} onClick={close}>{label}</Link>;
          })}
          <Link className="site-button site-button-primary site-mobile-contact" href="/contacts" onClick={close}>Discuss a project <ArrowUpRight size={16} /></Link>
        </nav>
        <Link href="/contacts" className="site-button site-button-outline site-nav-contact">Discuss a project <ArrowUpRight size={16} /></Link>
      </div>
    </header>
  );
}

export function PortfolioFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="site-footer-main">
          <div>
            <Brand />
            <p>AI automation, analytics, and web applications.</p>
          </div>
          <nav className="site-footer-links" aria-label="More portfolio pages">
            <Link href="/CompanyProjects">Professional work</Link>
            <Link href="/ExperiencesPage">Experience</Link>
            <Link href="/Educations">Education</Link>
            <Link href="/achievements">Achievements</Link>
            <Link href={links.resume}>Résumé</Link>
          </nav>
          <div className="site-socials">
            <a href={links.github} aria-label="GitHub"><Github size={19} /></a>
            <a href={links.linkedin} aria-label="LinkedIn"><Linkedin size={19} /></a>
            <a href={links.hackerrank}>HackerRank <ArrowUpRight size={13} /></a>
          </div>
        </div>
        <div className="site-footer-bottom">
          <span>© {new Date().getFullYear()} Renu Deshmukh</span>
          <a href={`mailto:${links.email}`}>{links.email}</a>
        </div>
      </div>
    </footer>
  );
}

import Head from 'next/head';
import { useRouter } from 'next/router';
import localFont from 'next/font/local';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from '@/components/Theme';
import { PortfolioFooter, PortfolioHeader } from '@/components/PortfolioShell';
import '@/styles/globals.css';
import '@/styles/portfolio.css';
import '@/styles/theme.css';
import '@/styles/studio.css';
import '@/styles/scenes.css';

const outfit = localFont({
  src: '../fonts/outfit-latin-wght-normal.woff2',
  weight: '100 900',
  variable: '--font-portfolio',
  display: 'swap',
  adjustFontFallback: false,
});
const redesigned = new Set(['/', '/projects', '/CompanyProjects', '/work/[slug]', '/contacts', '/about', '/blogs', '/Educations', '/ExperiencesPage']);

export default function App({ Component, pageProps }) {
  const { pathname } = useRouter();
  const isArticle = pathname.startsWith('/Blog/');

  return (
    <MotionConfig reducedMotion="user">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/fav/favicon1.ico" />
      </Head>
      <ThemeProvider>
        <div className={`${outfit.variable} portfolio-site`}>
          <PortfolioHeader />
          <div id="main-content" tabIndex={-1} className={isArticle ? 'site-legacy site-article' : redesigned.has(pathname) ? undefined : 'site-legacy'}>
            {isArticle && <div className="reading-progress" aria-hidden="true" />}
            <Component {...pageProps} />
          </div>
          <PortfolioFooter />
        </div>
      </ThemeProvider>
    </MotionConfig>
  );
}

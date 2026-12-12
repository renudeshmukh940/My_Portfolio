import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en" data-palette="ember">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: "try { if (localStorage.getItem('portfolio-theme') === 'dark') document.documentElement.classList.add('dark') } catch {}" }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

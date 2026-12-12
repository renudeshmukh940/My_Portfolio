import { Html, Head, Main, NextScript } from 'next/document'

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <script dangerouslySetInnerHTML={{ __html: "try { if (localStorage.getItem('portfolio-theme') === 'dark') document.documentElement.classList.add('dark'); const palette = localStorage.getItem('portfolio-palette'); if(['iris','ember','tide'].includes(palette)) document.documentElement.dataset.palette = palette } catch {}" }} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  )
}

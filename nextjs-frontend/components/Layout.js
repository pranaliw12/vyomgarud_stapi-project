import Head from 'next/head';
import Link from 'next/link';

export default function Layout({ children }) {
  return (
    <div>
      <Head>
        <title>My Blog - Travel Stories & Tips</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Explore travel stories, tips, and guides from around the world" />
      </Head>
      <header className="header">
        <h1>
          <Link href="/">My Blog</Link>
        </h1>
        <nav>
          <Link href="/">Articles</Link>
          <Link href="/">Categories</Link>
          <Link href="/">About</Link>
          <button className="cta-button">Download App</button>
        </nav>
      </header>
      <main className="container">{children}</main>
      <footer>
        <p>© 2025 My Blog. Built with <a href="https://strapi.io" target="_blank" rel="noopener noreferrer">Strapi</a> & <a href="https://nextjs.org" target="_blank" rel="noopener noreferrer">Next.js</a></p>
      </footer>
    </div>
  )
}

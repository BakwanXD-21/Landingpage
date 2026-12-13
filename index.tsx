// pages/index.tsx
import Head from 'next/head';

export default function Home() {
  return (
    <>
      <Head>
        <title>Website Saya</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>🚀 Website Saya</h1>
          <p style={styles.subtitle}>Selamat datang di halaman sederhana</p>
        </header>

        <main style={styles.main}>
          <section style={styles.card}>
            <h2>Tentang</h2>
            <p>
              Ini adalah website statis yang di-deploy ke GitHub Pages.
              Dibuat dengan Next.js dan TypeScript.
            </p>
          </section>

          <section style={styles.card}>
            <h2>Fitur</h2>
            <ul>
              <li>Simple & ringan</li>
              <li>Responsive</li>
              <li>Siap deploy GitHub Pages</li>
            </ul>
          </section>

          <section style={styles.card}>
            <h2>Kontak</h2>
            <p>
              Email: <a href="mailto:email@example.com">email@example.com</a>
            </p>
            <p>
              GitHub:{' '}
              <a href="https://github.com/username" target="_blank" rel="noreferrer">
                @username
              </a>
            </p>
          </section>
        </main>

        <footer style={styles.footer}>
          <p>© {new Date().getFullYear()} Nama Anda. All rights reserved.</p>
        </footer>
      </div>
    </>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    fontFamily: 'system-ui, -apple-system, sans-serif',
    maxWidth: '800px',
    margin: '0 auto',
    padding: '20px',
    lineHeight: 1.6,
    color: '#333',
  },
  header: {
    textAlign: 'center',
    padding: '40px 20px',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    borderRadius: '12px',
    marginBottom: '24px',
  },
  title: { margin: 0, fontSize: '2rem' },
  subtitle: { margin: '8px 0 0', opacity: 0.9 },
  main: { display: 'flex', flexDirection: 'column', gap: '16px' },
  card: {
    padding: '20px',
    border: '1px solid #e0e0e0',
    borderRadius: '12px',
    background: '#fafafa',
  },
  footer: {
    textAlign: 'center',
    marginTop: '40px',
    padding: '20px',
    borderTop: '1px solid #e0e0e0',
    color: '#888',
    fontSize: '0.9rem',
  },
};

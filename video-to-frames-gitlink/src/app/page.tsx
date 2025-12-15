import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ textAlign: 'center', maxWidth: '640px', width: '100%', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <p style={{ textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.75rem', color: '#64748b' }}>Frames Extractor</p>
      <h1 style={{ fontSize: '2.5rem', fontWeight: 600, color: '#0f172a' }}>Video to Frames</h1>
      <p style={{ fontSize: '1.125rem', color: '#475569', lineHeight: 1.6 }}>
        This is a minimal placeholder repository. The full application lives privately at
        <Link href="https://videotoframes.com/" target="_blank" rel="noreferrer" style={{ color: '#2563eb', marginLeft: 4 }}>
          https://videotoframes.com/
        </Link>
        .
      </p>
      <p style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
        This page exists solely to provide a public GitHub landing page and does not contain production logic.
      </p>
    </main>
  )
}

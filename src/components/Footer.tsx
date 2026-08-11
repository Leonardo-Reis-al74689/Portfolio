export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid var(--border)',
        padding: '2rem 1.5rem',
        textAlign: 'center',
      }}
    >
      <p
        style={{
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: '0.78rem',
          color: 'var(--muted)',
        }}
      >
        Built with React + Vite + TypeScript &mdash; Leonardo Reis &copy; {new Date().getFullYear()}
      </p>
    </footer>
  );
}

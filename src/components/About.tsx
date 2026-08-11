export default function About() {
  return (
    <section id="about">
      <p className="section-title">
        About <span>Me</span>
      </p>
      <div className="section-divider" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem',
          alignItems: 'start',
        }}
      >
        {/* Bio */}
        <div>
          <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: '1.2rem' }}>
            I'm a Computer Science Engineer currently pursuing my{' '}
            <span style={{ color: 'var(--text)' }}>Master's degree at UTAD</span> (Universidade de
            Trás-os-Montes e Alto Douro), Portugal. I focus on full-stack web development, primarily
            with the <span style={{ color: 'var(--primary)' }}>JavaScript/TypeScript</span> ecosystem
            (React, Node.js, Express) and{' '}
            <span style={{ color: 'var(--primary)' }}>Python</span> (Flask).
          </p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: '1.2rem' }}>
            I've worked in agile, cross-functional teams delivering production features — from REST
            API endpoints to real-time React dashboards — for clients ranging from logistics
            platforms in Colombia to cannabis-cultivation management systems.
          </p>
          <p style={{ color: 'var(--muted)', lineHeight: 1.9 }}>
            I'm fluent in <span style={{ color: 'var(--text)' }}>Portuguese</span>,{' '}
            <span style={{ color: 'var(--text)' }}>English</span>, and{' '}
            <span style={{ color: 'var(--text)' }}>Spanish</span>, and I pick up new technologies
            fast. Right now I'm actively looking for my next junior role.
          </p>
        </div>

        {/* Quick facts */}
        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.8rem',
          }}
        >
          <h3
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              marginBottom: '1.4rem',
              color: 'var(--text)',
              letterSpacing: '0.05em',
              textTransform: 'uppercase',
              fontSize: '0.8rem',
            }}
          >
            Quick Facts
          </h3>
          {[
            ['Location', 'Amarante, Portugal'],
            ['Degree', "Master's in Computer Engineering"],
            ['University', 'UTAD — Vila Real, PT'],
            ['Focus', 'Full-Stack Web Development'],
            ['Status', 'Open to opportunities'],
            ['Email', 'leonardomreis3@gmail.com'],
          ].map(([label, value]) => (
            <div
              key={label}
              style={{
                display: 'flex',
                gap: '0.8rem',
                marginBottom: '0.9rem',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  color: 'var(--primary)',
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.8rem',
                  minWidth: '90px',
                  paddingTop: '2px',
                }}
              >
                {label}
              </span>
              <span style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{value}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';

const roles = ['Full-Stack Developer', 'React & Node.js Developer', 'Python & Flask Developer'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 35);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <div
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 1.5rem',
      }}
    >
      {/* Background grid decoration */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle at 20% 50%, rgba(79,142,247,0.08) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,107,107,0.06) 0%, transparent 40%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: '900px', width: '100%' }} className="fade-up">
        <p
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.9rem',
            color: 'var(--primary)',
            marginBottom: '1.2rem',
            letterSpacing: '0.05em',
          }}
        >
          &gt; Hello, world. I'm
        </p>

        <h1
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(3rem, 9vw, 6rem)',
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: '-0.02em',
            marginBottom: '1rem',
          }}
        >
          Leonardo Reis
        </h1>

        <div
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: 'clamp(1.2rem, 3.5vw, 2rem)',
            fontWeight: 500,
            color: 'var(--muted)',
            marginBottom: '1.8rem',
            minHeight: '2.5rem',
          }}
        >
          <span style={{ color: 'var(--primary)' }}>{displayed}</span>
          <span
            style={{
              display: 'inline-block',
              width: '2px',
              height: '1.1em',
              background: 'var(--accent)',
              marginLeft: '3px',
              verticalAlign: 'text-bottom',
              animation: 'blink 1s step-end infinite',
            }}
          />
        </div>

        <p
          style={{
            maxWidth: '580px',
            color: 'var(--muted)',
            fontSize: '1.05rem',
            lineHeight: 1.75,
            marginBottom: '2.5rem',
          }}
        >
          Computer Science Engineer (MSc, UTAD) specialising in JavaScript & Python ecosystems.
          I build clean, scalable web apps — from REST APIs to React dashboards — and I'm looking
          for my next opportunity.
        </p>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a
            href="#projects"
            style={{
              padding: '0.75rem 1.8rem',
              background: 'var(--primary)',
              color: '#fff',
              borderRadius: '8px',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'opacity 0.2s, transform 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = '0.85';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.opacity = '1';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            style={{
              padding: '0.75rem 1.8rem',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              borderRadius: '8px',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'border-color 0.2s, transform 0.2s',
              display: 'inline-block',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            }}
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '6px',
          color: 'var(--muted)',
          fontSize: '0.7rem',
          fontFamily: "'JetBrains Mono', monospace",
          letterSpacing: '0.1em',
          animation: 'fadeUp 1.2s 0.8s ease both',
          opacity: 0,
        }}
      >
        <span>scroll</span>
        <div
          style={{
            width: '1px',
            height: '40px',
            background: 'linear-gradient(to bottom, var(--muted), transparent)',
          }}
        />
      </div>

      <style>{`
        @keyframes blink {
          50% { opacity: 0; }
        }
      `}</style>
    </div>
  );
}

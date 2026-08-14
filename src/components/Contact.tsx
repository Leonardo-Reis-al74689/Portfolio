export default function Contact() {
  return (
    <section id="contact">
      <p className="section-title">
        Get in <span>Touch</span>
      </p>
      <div className="section-divider" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          alignItems: 'start',
        }}
      >
        {/* Left — message */}
        <div>
          <p
            style={{
              color: 'var(--muted)',
              lineHeight: 1.8,
              marginBottom: '1.5rem',
              fontSize: '1.05rem',
            }}
          >
            I'm currently open to junior full-stack, frontend and backend opportunities. Whether you have a
            role, want to collaborate, or just want to say hi — my inbox is always open.
          </p>
          <a
            href="mailto:leonardomreis3@gmail.com"
            style={{
              display: 'inline-block',
              padding: '0.75rem 2rem',
              background: 'var(--primary)',
              color: '#fff',
              borderRadius: '8px',
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: '0.95rem',
              transition: 'opacity 0.2s, transform 0.2s',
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
            Say Hello
          </a>
        </div>

        {/* Right — links */}
        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '12px',
            padding: '1.8rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
          }}
        >
          {[
            {
              label: 'Email',
              value: 'leonardomreis3@gmail.com',
              href: 'mailto:leonardomreis3@gmail.com',
            },
            {
              label: 'LinkedIn',
              value: 'in/leonardo-magalhães-reis',
              href: 'https://www.linkedin.com/in/leonardo-magalh%C3%A3es-reis-4188b0201/',
            },
            {
              label: 'GitHub',
              value: 'Leonardo-Reis-al74689',
              href: 'https://github.com/Leonardo-Reis-al74689',
            },
          ].map(({ label, value, href }) => (
            <a
              key={label}
              href={href}
              target={label === 'Email' ? undefined : '_blank'}
              rel={label === 'Email' ? undefined : 'noopener noreferrer'}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.8rem 1rem',
                border: '1px solid var(--border)',
                borderRadius: '8px',
                transition: 'border-color 0.2s, background 0.2s',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--primary)';
                (e.currentTarget as HTMLElement).style.background = 'rgba(79,142,247,0.06)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
                (e.currentTarget as HTMLElement).style.background = 'transparent';
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.75rem',
                  color: 'var(--primary)',
                  minWidth: '64px',
                }}
              >
                {label}
              </span>
              <span style={{ color: 'var(--muted)', fontSize: '0.88rem' }}>{value}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

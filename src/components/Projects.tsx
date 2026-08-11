interface Project {
  name: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
  image?: string;
}

const projects: Project[] = [
  {
    name: 'FullStack Task Manager',
    description:
      'Complete task-management application with user authentication (JWT), rate limiting, CSRF/XSS protection, CI/CD via GitHub Actions, and Docker-based deployment. Full test coverage ~90-95%.',
    tech: ['Python', 'Flask', 'Angular 17', 'TypeScript', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/Leonardo-Reis-al74689/FullStack-Task-Manager',
    live: 'https://taskmanager-frontend-pi.vercel.app/',
    image: '/projects/task-manager.png',
  },
  {
    name: 'Article Code Generator',
    description:
      'Landing page built with Next.js and React that allows the creation, verification, and registration of article codes. Deployed to Vercel.',
    tech: ['Next.js', 'React', 'TypeScript', 'CSS'],
    github: 'https://github.com/Leonardo-Reis-al74689/LandingPageCreateArticles',
    live: 'https://landing-page-create-articles.vercel.app/',
    image: '/projects/article-code.png',
  },
  {
    name: 'Sprint Manager — Odoo 17',
    description:
      'Sprint management module for the Odoo 17 ERP platform, enabling agile sprint tracking directly within the enterprise environment.',
    tech: ['Python', 'Odoo 17', 'XML', 'ORM'],
    github: 'https://github.com/Leonardo-Reis-al74689/Project_sprint',
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <p className="section-title">
        Featured <span>Projects</span>
      </p>
      <div className="section-divider" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {projects.map((p) => (
          <div
            key={p.name}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
              transition: 'border-color 0.2s, transform 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(79,142,247,0.4)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
              (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
            }}
          >
            {/* Screenshot thumbnail */}
            {p.image ? (
              <a
                href={p.live ?? p.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: 'block', position: 'relative', overflow: 'hidden', flexShrink: 0 }}
                title={p.live ? 'Open live demo' : 'Open GitHub repo'}
              >
                <img
                  src={p.image}
                  alt={`${p.name} screenshot`}
                  style={{
                    width: '100%',
                    height: '190px',
                    objectFit: 'cover',
                    objectPosition: 'top',
                    display: 'block',
                    transition: 'transform 0.35s ease',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1.04)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLImageElement).style.transform = 'scale(1)'; }}
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(11,15,26,0.5)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    opacity: 0,
                    transition: 'opacity 0.25s',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = '1'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = '0'; }}
                >
                  <span style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    color: '#fff',
                    background: 'rgba(79,142,247,0.9)',
                    padding: '6px 18px',
                    borderRadius: '20px',
                    pointerEvents: 'none',
                  }}>
                    {p.live ? 'Open Live Demo' : 'View on GitHub'}
                  </span>
                </div>
              </a>
            ) : (
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '120px',
                  background: 'rgba(79,142,247,0.06)',
                  borderBottom: '1px solid var(--border)',
                  flexShrink: 0,
                }}
              >
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                  <path d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" stroke="#4F8EF7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}

            {/* Card body */}
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>

            <h3
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontWeight: 700,
                fontSize: '1.05rem',
                color: 'var(--text)',
                marginBottom: '0.6rem',
              }}
            >
              {p.name}
            </h3>

            <p
              style={{
                color: 'var(--muted)',
                fontSize: '0.88rem',
                lineHeight: 1.7,
                flexGrow: 1,
                marginBottom: '1.2rem',
              }}
            >
              {p.description}
            </p>

            {/* Tech tags */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.4rem',
                marginBottom: '1.4rem',
              }}
            >
              {p.tech.map((t) => (
                <span
                  key={t}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.7rem',
                    color: 'var(--muted)',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)',
                    padding: '2px 8px',
                    borderRadius: '4px',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Links */}
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: 'auto' }}>
              <a
                href={p.github}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: 'var(--muted)', transition: 'color 0.2s' }}
                title="GitHub Repository"
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = 'var(--text)')
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLElement).style.color = 'var(--muted)')
                }
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12" />
                </svg>
              </a>

              {p.live && (
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: 'var(--primary)',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    transition: 'opacity 0.2s',
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.opacity = '0.75')
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.opacity = '1')
                  }
                >
                  Live Demo
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <polyline points="15 3 21 3 21 9" />
                    <line x1="10" y1="14" x2="21" y2="3" />
                  </svg>
                </a>
              )}
            </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

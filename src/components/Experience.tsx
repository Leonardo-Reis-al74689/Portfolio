interface Job {
  role: string;
  company: string;
  period: string;
  tech: string;
  bullets: string[];
}

const jobs: Job[] = [
  {
    role: 'Teacher',
    company: 'SHARKCODERS — Marco de Canaveses',
    period: '2026 · Present · Part-time',
    tech: 'Artificial Intelligence · Programming · Robotics · Game Development',
    bullets: [
      'Teach children and teenagers how to create with artificial intelligence, programming, robotics, games, and applications.',
      'Guide practical projects that build logical reasoning, creativity, focus, and confidence with technology.',
      'Support learners across age groups and levels through SharkCoders\' hands-on teaching methodology.',
    ],
  },
  {
    role: 'Junior Full-Stack Developer',
    company: 'Cannabud.ai',
    period: '2025 · 1 Week Work Experience · Full-time',
    tech: 'Python (Flask) · React · PostgreSQL',
    bullets: [
      'Developed full-stack features for a cannabis cultivation management platform.',
      'Implemented batch and plant management modules with lot tracking and lifecycle monitoring.',
      'Built REST API endpoints in Flask and integrated them with a React front-end.',
      'Worked with PostgreSQL for structured data storage including plant records and inventory management.',
    ],
  },
  {
    role: 'Junior Full-Stack Developer',
    company: '4AllSoftware — Partnership with Carryt, Colombia',
    period: '2024 · 4 months · Full-time',
    tech: 'TypeScript · JavaScript · React · Node.js (Express)',
    bullets: [
      'Contributed to four concurrent projects for Carryt, the largest last-mile delivery platform in Colombia.',
      'Developed a TypeScript-based REST API for user management and delivery route administration.',
      'Built a React front-end with integrated mapping and real-time data visualisation for a large-scale logistics DB.',
      'Implemented a JavaScript back-end service for a mobile delivery app focused on driver and parcel management.',
      'Created a React dashboard for real-time tracking of routes, packages, drivers, and deliveries.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <p className="section-title">
        Work <span>Experience</span>
      </p>
      <div className="section-divider" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {jobs.map((job, i) => (
          <div
            key={i}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '2rem',
              position: 'relative',
              transition: 'border-color 0.2s',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(79,142,247,0.4)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor = 'var(--border)';
            }}
          >
            {/* Top accent line */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: '2rem',
                width: '40px',
                height: '2px',
                background: 'var(--primary)',
                borderRadius: '0 0 2px 2px',
              }}
            />

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginBottom: '0.5rem',
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    color: 'var(--text)',
                  }}
                >
                  {job.role}
                </h3>
                <p
                  style={{
                    color: 'var(--primary)',
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 500,
                    fontSize: '0.95rem',
                    marginTop: '2px',
                  }}
                >
                  {job.company}
                </p>
              </div>
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.78rem',
                  color: 'var(--muted)',
                  background: 'rgba(79,142,247,0.08)',
                  padding: '4px 10px',
                  borderRadius: '20px',
                  border: '1px solid rgba(79,142,247,0.2)',
                  whiteSpace: 'nowrap',
                }}
              >
                {job.period}
              </span>
            </div>

            <p
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: '0.78rem',
                color: 'var(--accent)',
                marginBottom: '1.2rem',
              }}
            >
              {job.tech}
            </p>

            <ul style={{ paddingLeft: '1.2rem' }}>
              {job.bullets.map((b, j) => (
                <li
                  key={j}
                  style={{
                    color: 'var(--muted)',
                    fontSize: '0.92rem',
                    lineHeight: 1.7,
                    marginBottom: '0.4rem',
                  }}
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

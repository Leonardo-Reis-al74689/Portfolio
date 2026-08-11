const skillGroups = [
  {
    label: 'Languages',
    color: '#4F8EF7',
    skills: ['JavaScript', 'TypeScript', 'Python', 'C++', 'C#'],
  },
  {
    label: 'Front-End',
    color: '#FF6B6B',
    skills: ['React', 'Next.js', 'Vue.js', 'Angular', 'HTML5', 'CSS3'],
  },
  {
    label: 'Back-End',
    color: '#63D9A4',
    skills: ['Node.js', 'Express.js', 'Flask', '.NET'],
  },
  {
    label: 'Database & Cloud',
    color: '#F6C90E',
    skills: ['PostgreSQL', 'SQL', 'AWS'],
  },
  {
    label: 'Tools & DevOps',
    color: '#C77DFF',
    skills: ['Git', 'GitHub', 'BitBucket', 'Docker', 'GitHub Actions', 'Power BI'],
  },
  {
    label: 'Other',
    color: '#8892A4',
    skills: ['FlutterFlow', 'WPF', 'Odoo 17', 'Pydantic', 'JWT', 'REST APIs'],
  },
];

export default function Skills() {
  return (
    <section id="skills">
      <p className="section-title">
        Technical <span>Skills</span>
      </p>
      <div className="section-divider" />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {skillGroups.map((group) => (
          <div
            key={group.label}
            style={{
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '12px',
              padding: '1.5rem',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginBottom: '1rem',
              }}
            >
              <span
                style={{
                  display: 'inline-block',
                  width: '8px',
                  height: '8px',
                  borderRadius: '50%',
                  background: group.color,
                  flexShrink: 0,
                }}
              />
              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: '0.8rem',
                  color: group.color,
                  textTransform: 'uppercase',
                  letterSpacing: '0.07em',
                }}
              >
                {group.label}
              </h3>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {group.skills.map((s) => (
                <span
                  key={s}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.78rem',
                    color: 'var(--text)',
                    background: `${group.color}12`,
                    border: `1px solid ${group.color}30`,
                    padding: '4px 10px',
                    borderRadius: '6px',
                    transition: 'background 0.2s',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.background = `${group.color}28`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = `${group.color}12`;
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

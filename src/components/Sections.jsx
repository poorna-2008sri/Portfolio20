import { profile, expertise, projects, achievements, education } from '../data'

function Icon({ name }) {
  const common = { width: 26, height: 26, fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round' }
  switch (name) {
    case 'ai':
      return <svg {...common}><circle cx="12" cy="12" r="3" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.5 2.5M16.5 16.5L19 19M19 5l-2.5 2.5M7.5 16.5L5 19" /></svg>
    case 'arch':
      return <svg {...common}><path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" /></svg>
    case 'code':
      return <svg {...common}><path d="M8 6l-6 6 6 6M16 6l6 6-6 6M13 4l-2 16" /></svg>
    case 'infra':
      return <svg {...common}><rect x="3" y="4" width="18" height="6" rx="1" /><rect x="3" y="14" width="18" height="6" rx="1" /><path d="M7 7h.01M7 17h.01" /></svg>
    case 'web':
      return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></svg>
    case 'design':
      return <svg {...common}><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2L12 3z" /></svg>
    default:
      return null
  }
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="wrap about-grid">
        <div className="reveal">
          <p className="eyebrow">01 / About Me</p>
          <h2 className="section-title">Learning today. <span className="gradient-text">Building for tomorrow.</span></h2>
        </div>
        <div className="reveal about-body">
          <p>{profile.summary}</p>
          <p className="about-current">I am especially interested in <strong>AI &amp; machine learning, software development, and UI/UX design</strong> — and excited to keep learning through hands-on projects and collaboration.</p>
          <div className="about-edu">
            {education.map((e) => <div key={e.degree} className="edu-row"><span className="edu-year">{e.year}</span><span><strong>{e.degree}</strong><br /><em>{e.school}</em></span></div>)}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Expertise() {
  return (
    <section className="section" id="expertise">
      <div className="wrap">
        <div className="reveal section-head">
          <p className="eyebrow">02 / Capabilities</p>
          <h2 className="section-title">Skills I am developing</h2>
          <p className="section-lead">A growing toolkit across programming, web technologies, and creative design.</p>
        </div>
        <div className="expertise-grid">
          {expertise.map((e, i) => (
            <article className="card expertise-card reveal" key={e.title}>
              <div className="expertise-icon">< Icon name={e.icon} /></div>
              <div className="expertise-no">0{i + 1}</div>
              <h3>{e.title}</h3>
              <p className="expertise-blurb">{e.blurb}</p>
              <ul>
                {e.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Projects() {
  return (
    <section className="section" id="work">
      <div className="wrap">
        <div className="reveal section-head">
          <p className="eyebrow">03 / Selected Projects</p>
          <h2 className="section-title">Ideas explored through projects</h2>
        </div>
        <div className="projects-grid">
          {projects.map((p) => (
            <article className={`card project-card reveal ${p.featured ? 'featured' : ''}`} key={p.name}>
              {p.featured && <span className="project-flag">★ Flagship</span>}
              <div className="project-tag">{p.tag}</div>
              <h3>{p.name}</h3>
              <p>{p.desc}</p>
              <div className="project-stack">
                {p.stack.map((s) => <span key={s}>{s}</span>)}
              </div>
              {p.link && (
                <a className="project-link" href={`https://${p.link}`} target="_blank" rel="noreferrer">
                  {p.link} ↗
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Achievements() {
  return (
    <section className="section" id="impact">
      <div className="wrap">
        <div className="reveal section-head">
          <p className="eyebrow">04 / Highlights</p>
          <h2 className="section-title">Certifications & participation</h2>
        </div>
        <div className="achieve-list">
          {achievements.map((a, i) => (
            <div className="achieve-row reveal card" key={i}>
              <span className="achieve-no gradient-text">0{i + 1}</span>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="wrap contact-inner reveal">
        <p className="eyebrow">05 / Let's connect</p>
        <h2 className="contact-title">Let’s connect and <span className="gradient-text">create something.</span></h2>
        <p className="section-lead" style={{ margin: '0 auto 2.4rem' }}>
          I’m always interested in learning, collaborating, and exploring new ideas. Feel free to reach out!
        </p>
        <a className="btn btn-primary contact-mail" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
        <div className="contact-links">
          <a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={`/${profile.resume}`} target="_blank" rel="noreferrer">Résumé (PDF) ↗</a>
        </div>
        <footer className="footer">
          © {new Date().getFullYear()} {profile.name}. Designed with curiosity and built with React, Three.js &amp; GSAP.
        </footer>
      </div>
    </section>
  )
}

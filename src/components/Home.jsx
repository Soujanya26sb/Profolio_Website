import NetworkBackground from './NetworkBackground';

export default function Home() {
  return (
    <section id="home" className="hero">
      <NetworkBackground />
      <div className="hero-content" style={{ background: 'rgba(30, 58, 138, 0.3)', padding: '3rem', borderRadius: '1rem', width: '100%' }}>
        <h1 className="hero-name" style={{ background: 'linear-gradient(135deg, #00ffcc 0%, #667eea 50%, #f093fb 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SOUJANYA S BADAWADAGI</h1>
        <p className="hero-title">Full Stack Development</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '0', margin: '0 auto 2rem', maxWidth: 900 }}>
          {['Java','JavaScript','React.js','Spring Boot','Node.js','MongoDB','MySQL','REST APIs','Git','Docker','Postman'].map((s, i, arr) => (
            <span key={i} style={{ display: 'flex', alignItems: 'center' }}>
              <span style={{ color: '#a5b4fc', fontSize: '0.9rem', fontWeight: 600, padding: '0 10px', whiteSpace: 'nowrap' }}>{s}</span>
              {i < arr.length - 1 && <span style={{ color: '#667eea', opacity: 0.5 }}>|</span>}
            </span>
          ))}
        </div>
        
        <div className="profile-photo">
          <img src="/passport_size.jpg" alt="Soujanya S Badawadagi" />
        </div>

        <a href="/Soujanya_Resume.pdf" download className="btn-download">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/>
          </svg>
          Download CV
        </a>
      </div>
    </section>
  )
}

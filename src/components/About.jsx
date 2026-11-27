export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">

        {/* Professional Summary */}
        <div className="summary-wrapper">
          <h2 className="section-title">PROFESSIONAL SUMMARY</h2>
          <div className="summary-card">
            <div className="summary-quote">"</div>
            <p className="summary-text">
              Entry-level <span className="highlight">Software Engineer</span> with hands-on experience developing and debugging
              web applications through a full-stack internship and projects. Skilled in building application features,
              <span className="highlight"> integrating APIs</span>, working with databases, and solving development issues.
              Eager to contribute strong <span className="highlight">programming and problem-solving skills</span> while learning new technologies.
            </p>
            <div className="summary-tags">
              <span className="stag">🚀 Full Stack</span>
              <span className="stag">⚛️ React.js</span>
              <span className="stag">🌱 Spring Boot</span>
              <span className="stag">🗄️ MongoDB</span>
              <span className="stag">☕ Java</span>
              <span className="stag">🔧 REST APIs</span>
            </div>
          </div>
        </div>

        {/* Education */}
        <div className="education-section" style={{ marginTop: '5rem' }}>
          <h2 className="section-title">🎓 EDUCATION</h2>
          <div className="edu-card-new">
            <div className="edu-left">
              <div className="edu-year-badge">2021 – 2025</div>
              <div className="edu-degree-icon">🏛️</div>
            </div>
            <div className="edu-right">
              <h3>Bachelor of Technology</h3>
              <h4>Computer Science & Engineering</h4>
              <p className="edu-university">📍 Presidency University, Bangalore</p>
              <div className="edu-details">
                <span className="edu-badge">🎯 GPA: 7.2</span>
                <span className="edu-badge">✅ Graduated: 2025</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

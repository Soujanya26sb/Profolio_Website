import { motion } from 'framer-motion'

export default function RealWorldProject() {
  return (
    <section id="real-world" className="section" style={{ background: 'radial-gradient(ellipse at top, rgba(0,255,204,0.06), #000 60%)' }}>
      <div className="container">
        <span style={{ display: 'block', textAlign: 'center', color: '#00ffcc', fontWeight: 700, letterSpacing: 4, fontSize: '0.85rem', textTransform: 'uppercase', marginBottom: '0.75rem' }}>Deployed & Live</span>
        <h2 className="section-title" style={{ color: '#00ffcc' }}>🌐 REAL-WORLD PROJECT</h2>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          style={{
            maxWidth: 900,
            margin: '0 auto',
            background: 'rgba(255,255,255,0.03)',
            border: '2px solid rgba(0,255,204,0.3)',
            borderRadius: 20,
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          <div style={{ position: 'absolute', inset: '0 0 auto 0', height: 4, background: 'linear-gradient(90deg, #00ffcc, #667eea)' }} />
          <div style={{ height: 220, overflow: 'hidden', position: 'relative' }}>
            <img
              src="https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900&h=400&fit=crop"
              alt="SriSaiRaghav Technologies"
              style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.7)' }}
            />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.65) 100%)' }} />
            <span style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(0,255,204,0.15)', border: '1px solid #00ffcc', color: '#00ffcc', padding: '6px 16px', borderRadius: 30, fontSize: '0.8rem', fontWeight: 700 }}>🟢 LIVE</span>
            <span style={{ position: 'absolute', bottom: 16, left: 16, fontSize: '2rem', background: 'rgba(0,0,0,0.6)', padding: '8px 12px', borderRadius: 12, backdropFilter: 'blur(6px)' }}>🏢</span>
          </div>
          <div style={{ padding: '2rem' }}>
            <span style={{ display: 'inline-block', background: 'rgba(0,255,204,0.12)', color: '#00ffcc', padding: '5px 14px', borderRadius: 20, fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', marginBottom: '1rem' }}>Full-Stack · Live Deployment</span>
            <h3 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff', marginBottom: '0.5rem', fontFamily: "'Space Grotesk', sans-serif" }}>SriSaiRaghav Technologies – Business Website</h3>
            <a href="https://srisairaghavtechnologies.com" target="_blank" rel="noreferrer" style={{ color: '#00ffcc', fontSize: '0.9rem', fontWeight: 600, textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 6, marginBottom: '1.25rem' }}>
              🔗 srisairaghavtechnologies.com
            </a>
            <ul style={{ color: '#a0aec0', lineHeight: 1.9, fontSize: '0.95rem', paddingLeft: '1.2rem', marginBottom: '1.5rem' }}>
              <li>Designed and developed a full-stack business website with responsive pages, navigation, service/content sections, contact functionality, and mobile-friendly UI.</li>
              <li>Implemented frontend and backend functionality, integrated required web features, and tested across different screen sizes.</li>
              <li>Deployed to a live custom domain using GoDaddy and configured for public access.</li>
              <li>Published for Google search visibility, making it accessible as a real-world deployed project.</li>
            </ul>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {['HTML', 'CSS', 'JavaScript', 'Full-Stack', 'GoDaddy', 'Live Deployment'].map((t, i) => (
                <span key={i} style={{ background: 'rgba(0,255,204,0.08)', border: '1px solid rgba(0,255,204,0.3)', color: '#e2e8f0', fontSize: '0.78rem', fontWeight: 600, padding: '4px 12px', borderRadius: 8 }}>{t}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

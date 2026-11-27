import { motion } from 'framer-motion'

export default function ClientWork() {
  const clientProjects = [
  {
    name: 'Agent Mark',
    icon: '🧠',
    accent: '#a855f7',
    subtitle: 'AI-Powered Enterprise Analytics Platform',
    description: 'Contributed as a Full Stack Developer Intern on Agent Mark, a conversational business-intelligence platform. Built the streaming response UI with real-time packet rendering, a persistent "Thinking…" indicator, collapsible reasoning panel, Sources Accordion, like/dislike feedback system, "Change Response" modal, message branching, and reusable dashboard widgets on top of REST API integrations.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Zustand'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop'
  },
  {
    name: 'Sigma',
    icon: '🗂️',
    accent: '#00ffcc',
    subtitle: 'Multi-Tenant AI Knowledge Platform',
    description: 'Worked on Sigma, a multi-tenant AI knowledge platform providing chat and retrieval-augmented search over connected data sources. Contributed to the Next.js frontend and FastAPI backend integration, supporting tenant-onboarding flow, Alembic migrations, tenant frontend deployment, and UI for the scheduled-task subsystem in the admin panel.',
    tech: ['Next.js', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Vespa'],
    image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=500&fit=crop'
  },
  {
    name: 'And AI FLO',
    icon: '⚡',
    accent: '#f59e0b',
    subtitle: 'No-Code Workflow Automation Platform',
    description: 'Contributed to And AI FLO, a self-hostable workflow automation platform (fork of Activepieces) connecting 280+ apps through a visual no-code builder. Worked on the React/TypeScript flow-builder UI with React Flow and Zustand, including scheduler configuration, workflow interfaces, schema mapping, runtime validation, and fallback handling.',
    tech: ['React', 'TypeScript', 'React Flow', 'Zustand', 'Fastify'],
    image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&h=500&fit=crop'
  },
  {
    name: 'Dograh',
    icon: '🎙️',
    accent: '#ec4899',
    subtitle: 'Self-Hostable Voice AI Agent Platform',
    description: 'Contributed to Dograh, an open-source voice AI agent platform. Worked on the Next.js/TypeScript frontend with React Flow covering visual workflow builder with custom call-flow nodes, telephony configuration for Twilio, Vonage, and Telnyx, outbound campaign screens, and run analytics dashboards.',
    tech: ['Next.js', 'TypeScript', 'React Flow', 'Python', 'FastAPI'],
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop'
  },
  {
    name: 'Sukoon Travels',
    icon: '🌏',
    accent: '#3b82f6',
    subtitle: 'Travel Agency Website',
    description: 'Built a full-featured Next.js 14 travel agency website for Sukoon Travels. Implemented animated hero section, dynamic upcoming-tours listing with live backend API, tour-details modal, in-app PDF itinerary viewer, lead-capture query form with React Hook Form, Zod validation, and Meta Pixel conversion tracking.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Zod'],
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=500&fit=crop'
  },
  {
    name: 'Ethereal Escapes',
    icon: '✈️',
    accent: '#10b981',
    subtitle: 'Travel Booking Platform',
    description: 'Developed a travel booking platform supporting hotel, flight, rental car, tour, and package reservation workflows. Implemented reusable booking services, CRUD operations, REST APIs, and MongoDB persistence. Built dynamic and responsive frontend workflows using React and Next.js integrated with backend APIs for end-to-end booking functionality.',
    tech: ['Next.js', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=500&fit=crop'
  }
]

  return (
    <section id="client-work" className="section client-work-section">
      <div className="container">
        <span className="client-work-eyebrow">VYNS Global · AndAI Platforms Pvt. Ltd.</span>
        <h2 className="section-title client-work-title">CLIENT PROJECTS</h2>
        <p className="client-work-subtitle">
          Real client work delivered as a Full Stack Developer Intern — hands-on contributions across six production products, from AI chat platforms to voice agents, workflow automation, and travel applications.
        </p>

        <div className="client-work-grid">
          {clientProjects.map((project, index) => (
            <motion.div
              key={index}
              className={`client-work-card${clientProjects.length % 2 === 1 && index === clientProjects.length - 1 ? ' client-work-card--wide' : ''}`}
              style={{ '--accent': project.accent }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -6 }}
            >
              <div className="client-work-image">
                <img src={project.image} alt={project.name} loading="lazy" />
                <div className="client-work-image-overlay" />
                <span className="client-work-icon">{project.icon}</span>
              </div>
              <div className="client-work-content">
                <span className="client-work-tag">Client Work</span>
                <h3>{project.name}</h3>
                <p className="client-work-role">{project.subtitle}</p>
                <p className="client-work-desc">{project.description}</p>
                <div className="client-work-pills">
                  {project.tech.map((t, i) => (
                    <span key={i} className="client-work-pill">{t}</span>
                  ))}
                </div>
              </div>
              <span className="client-work-glow" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default function Projects() {
  const projects = [
    
    {
      name: 'VetPawTner – Veterinary Clinic Management System',
      description: 'Complete clinic management system with normalized MySQL schema, RESTful APIs using Spring Boot, secure authentication, role-based access, Hibernate/JPA ORM, and a responsive React front-end for appointments, pet records, treatments, and billing.',
      tech: ['Java', 'Spring Boot', 'React', 'MySQL'],
      category: 'Full-Stack Web App',
      icon: '🐾',
      color: '#00ffcc',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop'
    },
    {
      name: 'E-Commerce Website',
      description: 'Responsive e-commerce interface with dynamic product listings, interactive UI components, client-side logic for user interactions, and smooth navigation. Deployed as a fully functional frontend application.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend Web App',
      icon: '🛒',
      color: '#667eea',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=500&fit=crop'
    },
    {
      name: 'Water & Electricity Tracking App',
      description: 'Mobile app to monitor daily water and electricity usage with consumption goals, interactive charts, real-time Firebase Cloud Messaging alerts, and local storage with cloud synchronization.',
      tech: ['Java', 'Firebase', 'Android'],
      category: 'Android Application',
      icon: '💧',
      color: '#3b82f6',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop'
    },
    {
      name: 'Voice / Textual Bot Mobile App',
      description: 'Conversational mobile app supporting both voice commands and text input with real-time response generation for a seamless and engaging user experience.',
      tech: ['Voice AI', 'Text Interaction', 'Mobile'],
      category: 'Mobile Application',
      icon: '🤖',
      color: '#f59e0b',
      image: 'https://images.unsplash.com/photo-1589254065878-42c9da997008?w=800&h=500&fit=crop'
    },
    {
      name: 'Quiz Portal',
      description: 'Real-time quiz platform with secure database integration, leaderboard functionality, automated result calculation, and performance analytics including accuracy and time tracking.',
      tech: ['Java Swing', 'MySQL'],
      category: 'Desktop Application',
      icon: '🧠',
      color: '#a855f7',
      image: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&h=500&fit=crop'
    },
    {
      name: 'Rear View Camera & Navigation System',
      description: 'Vehicle assistance system integrating a camera module with Raspberry Pi for real-time video feed, navigation support, obstacle detection, and distance measurement.',
      tech: ['Raspberry Pi', 'Python', 'Embedded'],
      category: 'Embedded System',
      icon: '📷',
      color: '#ec4899',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=500&fit=crop'
    },
    {
      name: 'Tea Shop Web Application',
      description: 'Interactive web application with dynamic menu display, order processing, and inventory management using component-based architecture and two-way data binding.',
      tech: ['ReactJS', 'CSS', 'JavaScript'],
      category: 'Frontend Web App',
      icon: '🍵',
      color: '#10b981',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&h=500&fit=crop'
    },
    {
      name: 'Fun Game App',
      description: 'Browser-based interactive game featuring real-time animations, scoring logic, and responsive controls with engaging UI design and smooth gameplay mechanics.',
      tech: ['HTML', 'CSS', 'JavaScript'],
      category: 'Frontend Web App',
      icon: '🎮',
      color: '#f97316',
      image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&h=500&fit=crop'
    },
    {
      name: 'Comparative Analysis of OTT Platforms',
      description: 'Data-driven analysis comparing OTT platforms based on user engagement, subscription growth, and content popularity with visualized insights and performance trends.',
      tech: ['Data Analysis', 'Visualization', 'Excel'],
      category: 'Data Analysis',
      icon: '📊',
      color: '#06b6d4',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=500&fit=crop'
    }
  ]

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">🚀 PROJECTS</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card" style={{ '--proj-color': project.color }}>
              <div className="project-image">
                <img src={project.image} alt={project.name} loading="lazy" />
                <div className="project-image-overlay" />
                <span className="project-icon-badge">{project.icon}</span>
              </div>
              <div className="project-content">
                <span className="project-category">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="project-tech-pills">
                  {project.tech.map((t, i) => (
                    <span key={i} className="tech-pill">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }) {
  return (
    <div style={styles.card}>
      {project.image && (
        <img 
          src={project.image} 
          alt={project.title} 
          style={styles.image}
          onError={(e) => { e.target.style.display = 'none' }}
        />
      )}
      <div style={styles.content}>
        <h3 style={styles.title}>{project.title}</h3>
        <p style={styles.description}>{project.description}</p>
        {project.technologies && project.technologies.length > 0 && (
          <div style={styles.techs}>
            {project.technologies.map(tech => (
              <span key={tech} style={styles.tech}>{tech}</span>
            ))}
          </div>
        )}
        {project.link && (
          <a href={project.link} target="_blank" rel="noopener noreferrer" style={styles.link}>
            Посмотреть проект →
          </a>
        )}
      </div>
    </div>
  );
}

const styles = {
  card: {
    background: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  content: {
    padding: '20px',
  },
  title: {
    fontSize: '20px',
    marginBottom: '10px',
    color: '#333',
  },
  description: {
    color: '#666',
    lineHeight: '1.5',
    marginBottom: '15px',
  },
  techs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '15px',
  },
  tech: {
    background: '#f0f0f0',
    padding: '4px 12px',
    borderRadius: '15px',
    fontSize: '12px',
    color: '#667eea',
  },
  link: {
    color: '#667eea',
    textDecoration: 'none',
    fontWeight: '500',
  },
};

export default ProjectCard;
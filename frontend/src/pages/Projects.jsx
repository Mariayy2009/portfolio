import { useState, useEffect } from 'react';
import axios from 'axios';
import ProjectCard from '../components/ProjectCard';

function Projects({ showToast }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/projects');
      setProjects(data);
    } catch (error) {
      showToast('Ошибка загрузки проектов', 'error');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loader" style={{ marginTop: '100px' }}></div>;
  }

  return (
    <div style={styles.page}>
      <div className="container">
        <h1 style={styles.title}>Мои проекты</h1>
        {projects.length === 0 ? (
          <p style={styles.empty}>Пока нет проектов. Зайдите в админку, чтобы добавить.</p>
        ) : (
          <div style={styles.grid}>
            {projects.map(project => (
              <ProjectCard key={project._id} project={project} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    padding: '40px 0',
    minHeight: '70vh',
  },
  title: {
    fontSize: '36px',
    textAlign: 'center',
    color: 'white',
    marginBottom: '40px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '30px',
  },
  empty: {
    textAlign: 'center',
    color: 'white',
    fontSize: '18px',
  },
};

export default Projects;
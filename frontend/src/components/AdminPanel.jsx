import { useState, useEffect } from 'react';
import axios from 'axios';

function AdminPanel({ token, showToast }) {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({
    title: '',
    description: '',
    technologies: '',
    link: '',
  });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/projects');
      setProjects(data);
    } catch (error) {
      showToast('Ошибка загрузки', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const projectData = {
      ...form,
      technologies: form.technologies.split(',').map(t => t.trim()),
    };
    
    try {
      if (editingId) {
        await axios.put(`/api/projects/${editingId}`, projectData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        showToast('Проект обновлен', 'success');
      } else {
        await axios.post('/api/projects', projectData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        showToast('Проект добавлен', 'success');
      }
      
      setForm({ title: '', description: '', technologies: '', link: '' });
      setEditingId(null);
      fetchProjects();
    } catch (error) {
      showToast('Ошибка сохранения', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Удалить проект?')) {
      try {
        await axios.delete(`/api/projects/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        showToast('Проект удален', 'success');
        fetchProjects();
      } catch (error) {
        showToast('Ошибка удаления', 'error');
      }
    }
  };

  const handleEdit = (project) => {
    setForm({
      title: project.title,
      description: project.description,
      technologies: project.technologies.join(', '),
      link: project.link || '',
    });
    setEditingId(project._id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const cancelEdit = () => {
    setForm({ title: '', description: '', technologies: '', link: '' });
    setEditingId(null);
  };

  if (loading) return <div className="loader" style={{ marginTop: '100px' }}></div>;

  return (
    <div style={styles.container}>
      <div className="container">
        <h1 style={styles.title}>Админ-панель</h1>
        
        <div style={styles.formCard}>
          <h2>{editingId ? 'Редактировать проект' : 'Добавить проект'}</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Название проекта"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <textarea
              placeholder="Описание"
              rows="4"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
            <input
              type="text"
              placeholder="Технологии (через запятую)"
              value={form.technologies}
              onChange={(e) => setForm({ ...form, technologies: e.target.value })}
            />
            <input
              type="url"
              placeholder="Ссылка на проект (опционально)"
              value={form.link}
              onChange={(e) => setForm({ ...form, link: e.target.value })}
            />
            <div style={styles.formActions}>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Обновить' : 'Добавить'}
              </button>
              {editingId && (
                <button type="button" onClick={cancelEdit} className="btn" style={styles.cancelBtn}>
                  Отмена
                </button>
              )}
            </div>
          </form>
        </div>
        
        <div style={styles.projectsList}>
          <h2>Мои проекты</h2>
          {projects.length === 0 ? (
            <p>Нет проектов</p>
          ) : (
            projects.map(project => (
              <div key={project._id} style={styles.projectItem}>
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description.substring(0, 100)}...</p>
                </div>
                <div style={styles.actions}>
                  <button onClick={() => handleEdit(project)} style={styles.editBtn}>
                    ✏️
                  </button>
                  <button onClick={() => handleDelete(project._id)} style={styles.deleteBtn}>
                    🗑️
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '40px 0',
    minHeight: '70vh',
  },
  title: {
    fontSize: '36px',
    textAlign: 'center',
    color: 'white',
    marginBottom: '40px',
  },
  formCard: {
    background: 'white',
    padding: '30px',
    borderRadius: '12px',
    marginBottom: '40px',
  },
  formActions: {
    display: 'flex',
    gap: '10px',
  },
  cancelBtn: {
    background: '#a0aec0',
    color: 'white',
  },
  projectsList: {
    background: 'white',
    padding: '30px',
    borderRadius: '12px',
  },
  projectItem: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px',
    borderBottom: '1px solid #eee',
  },
  actions: {
    display: 'flex',
    gap: '10px',
  },
  editBtn: {
    background: '#4299e1',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  deleteBtn: {
    background: '#e53e3e',
    color: 'white',
    border: 'none',
    padding: '5px 10px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default AdminPanel;
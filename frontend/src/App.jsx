import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import Home from './pages/Home'
axios.defaults.baseURL = 'http://localhost:5000'

// Страница проектов
function Projects() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/projects')
      .then(res => {
        setProjects(res.data)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="loader"></div>

  return (
    <div className="projects-page">
      <div className="container">
        <h1>Мои проекты</h1>
        {projects.length === 0 ? (
          <p className="empty">Пока нет проектов. Зайдите в админку, чтобы добавить.</p>
        ) : (
          <div className="projects-grid">
            {projects.map(project => (
              <div key={project._id} className="project-card">
                <div className="card-content">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.technologies?.length > 0 && (
                    <div className="techs">
                      {project.technologies.map(tech => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  )}
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer">Посмотреть проект →</a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// Страница входа
function Login({ setToken, showToast }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await axios.post('/api/auth/login', { email, password })
      setToken(data.token)
      localStorage.setItem('token', data.token)
      showToast('Вход выполнен успешно!', 'success')
      navigate('/admin')
    } catch (error) {
      showToast(error.response?.data?.message || 'Ошибка входа', 'error')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Вход в админ-панель</h2>
        <form onSubmit={handleSubmit}>
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Пароль" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button type="submit" className="btn-primary" disabled={loading}>{loading ? 'Вход...' : 'Войти'}</button>
        </form>
        <p className="hint">admin@example.com / admin123</p>
      </div>
    </div>
  )
}

// Админ-панель
function AdminPanel({ token, showToast }) {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({ title: '', description: '', technologies: '', link: '' })
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const { data } = await axios.get('/api/projects')
      setProjects(data)
      setLoading(false)
    } catch (error) {
      showToast('Ошибка загрузки', 'error')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const projectData = { ...form, technologies: form.technologies.split(',').map(t => t.trim()) }
    try {
      if (editingId) {
        await axios.put(`/api/projects/${editingId}`, projectData, { headers: { Authorization: `Bearer ${token}` } })
        showToast('Проект обновлен', 'success')
      } else {
        await axios.post('/api/projects', projectData, { headers: { Authorization: `Bearer ${token}` } })
        showToast('Проект добавлен', 'success')
      }
      setForm({ title: '', description: '', technologies: '', link: '' })
      setEditingId(null)
      fetchProjects()
    } catch (error) {
      showToast('Ошибка сохранения', 'error')
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Удалить проект?')) {
      try {
        await axios.delete(`/api/projects/${id}`, { headers: { Authorization: `Bearer ${token}` } })
        showToast('Проект удален', 'success')
        fetchProjects()
      } catch (error) {
        showToast('Ошибка удаления', 'error')
      }
    }
  }

  const handleEdit = (project) => {
    setForm({ title: project.title, description: project.description, technologies: project.technologies.join(', '), link: project.link || '' })
    setEditingId(project._id)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) return <div className="loader"></div>

  return (
    <div className="admin-page">
      <div className="container">
        <h1>Админ-панель</h1>
        
        <div className="admin-form">
          <h2>{editingId ? 'Редактировать проект' : 'Добавить проект'}</h2>
          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Название" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
            <textarea placeholder="Описание" rows="4" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            <input type="text" placeholder="Технологии (через запятую)" value={form.technologies} onChange={(e) => setForm({ ...form, technologies: e.target.value })} />
            <input type="url" placeholder="Ссылка (опционально)" value={form.link} onChange={(e) => setForm({ ...form, link: e.target.value })} />
            <div className="form-actions">
              <button type="submit" className="btn-primary">{editingId ? 'Обновить' : 'Добавить'}</button>
              {editingId && <button type="button" onClick={() => { setForm({ title: '', description: '', technologies: '', link: '' }); setEditingId(null) }} className="btn-cancel">Отмена</button>}
            </div>
          </form>
        </div>
        
        <div className="projects-list">
          <h2>Мои проекты</h2>
          {projects.map(project => (
            <div key={project._id} className="project-item">
              <div>
                <h3>{project.title}</h3>
                <p>{project.description.substring(0, 100)}...</p>
              </div>
              <div className="actions">
                <button onClick={() => handleEdit(project)} className="btn-edit">✏️</button>
                <button onClick={() => handleDelete(project._id)} className="btn-delete">🗑️</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// NotFound
function NotFound() {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>Страница не найдена</p>
      <Link to="/" className="btn-primary">Вернуться на главную</Link>
    </div>
  )
}

// Главный компонент App
function App() {
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [toast, setToast] = useState(null)

  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])

  const showToast = (message, type) => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  const handleLogout = () => {
    setToken(null)
    window.location.href = '/'
  }

  return (
    <BrowserRouter>
      <header className="header">
        <div className="container">
          <Link to="/" className="logo">Мое Портфолио</Link>
          <nav>
            <Link to="/">Главная</Link>
            <Link to="/projects">Проекты</Link>
            {token ? (
              <>
                <Link to="/admin">Админка</Link>
                <button onClick={handleLogout} className="logout-btn">Выйти</button>
              </>
            ) : (
              <Link to="/login">Вход</Link>
            )}
          </nav>
        </div>
      </header>
      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/login" element={<Login setToken={setToken} showToast={showToast} />} />
          <Route path="/admin" element={token ? <AdminPanel token={token} showToast={showToast} /> : <Login setToken={setToken} showToast={showToast} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026 Мое Портфолио. Все права защищены.</p>
        </div>
      </footer>
      
      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
    </BrowserRouter>
  )
}

export default App
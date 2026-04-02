import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={styles.hero}>
      <div className="container" style={styles.container}>
        <h1 style={styles.title}>Привет, я Сайт-резюме</h1>
        <p style={styles.subtitle}>
          Создай свое резюме онлайн  или презентуй свои работы и поделись им с работодателями. Быстро, просто и бесплатно!
        </p>
        <Link to="/projects" className="btn btn-primary" style={styles.btn}>
          Посмотреть проекты
        </Link>
      </div>
      
      <div style={styles.about}>
        <div className="container">
          <h2 style={styles.sectionTitle}>О сайте</h2>
          <p style={styles.aboutText}>
            Современный сайт-портфолио, созданный для демонстрации профессиональных навыков и проектов. Разработан с использованием актуальных веб-технологий.
          </p>
          <h2 style={styles.sectionTitle}>Возможности сайта:</h2>
          <p style={styles.aboutText}>
            🎨 Современный дизайн<br />
            Градиентный фон, адаптивная верстка, плавные анимации.
          </p>
          <p style={styles.aboutText}>
            📁 Управление проектами через админ-панель<br />
            Авторизованный администратор может добавлять, редактировать и удалять проекты. Все изменения мгновенно отображаются на сайте.
          </p>
          <p style={styles.aboutText}>
            🔐 Безопасная аутентификация<br />
            Вход в админ-панель защищен. Пароли пользователей хранятся в захешированном виде.
          </p>
          <p style={styles.aboutText}>
            ⚡ Интерактивность<br />
            Индикаторы загрузки, всплывающие уведомления о действиях, плавная навигация между страницами.
          </p>
          
          <h3 style={styles.skillsTitle}>Технологический стек:</h3>
          <div style={styles.skills}>
            {['React', 'JavaScript', 'Node.js', 'MongoDB', 'HTML/CSS'].map(skill => (
              <span key={skill} style={styles.skillBadge}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  hero: {
    minHeight: '80vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  container: {
    textAlign: 'center',
    padding: '80px 20px',
  },
  title: {
    fontSize: '48px',
    color: 'white',
    marginBottom: '20px',
  },
  subtitle: {
    fontSize: '20px',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: '30px',
    maxWidth: '600px',
    margin: '0 auto 30px',
  },
  btn: {
    display: 'inline-block',
    fontSize: '18px',
    padding: '12px 30px',
  },
  about: {
    background: 'white',
    padding: '60px 20px',
    borderRadius: '30px 30px 0 0',
  },
  sectionTitle: {
    fontSize: '32px',
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333',
  },
  aboutText: {
    fontSize: '18px',
    textAlign: 'center',
    maxWidth: '800px',
    margin: '0 auto 40px',
    color: '#666',
    lineHeight: '1.6',
  },
  skillsTitle: {
    fontSize: '24px',
    textAlign: 'center',
    marginBottom: '20px',
    color: '#333',
  },
  skills: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '12px',
  },
  skillBadge: {
    background: '#667eea',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '20px',
    fontSize: '14px',
  },
};

export default Home;
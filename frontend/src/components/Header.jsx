import { Link, useNavigate } from 'react-router-dom';

function Header({ token, setToken }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setToken(null);
    navigate('/');
  };

  return (
    <header style={styles.header}>
      <div className="container" style={styles.container}>
        <Link to="/" style={styles.logo}>
          Мое Портфолио
        </Link>
        <nav style={styles.nav}>
          <Link to="/" style={styles.link}>Главная</Link>
          <Link to="/projects" style={styles.link}>Проекты</Link>
          {token ? (
            <>
              <Link to="/admin" style={styles.link}>Админка</Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>Выйти</button>
            </>
          ) : (
            <Link to="/login" style={styles.link}>Вход</Link>
          )}
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    background: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 20px',
  },
  logo: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#667eea',
    textDecoration: 'none',
  },
  nav: {
    display: 'flex',
    gap: '20px',
    alignItems: 'center',
  },
  link: {
    textDecoration: 'none',
    color: '#333',
    fontSize: '16px',
  },
  logoutBtn: {
    background: '#e53e3e',
    color: 'white',
    border: 'none',
    padding: '6px 15px',
    borderRadius: '6px',
    cursor: 'pointer',
  },
};

export default Header;
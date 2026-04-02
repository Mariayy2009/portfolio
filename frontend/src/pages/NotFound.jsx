import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={styles.container}>
      <h1 style={styles.code}>404</h1>
      <p style={styles.text}>Страница не найдена</p>
      <Link to="/" className="btn btn-primary">
        Вернуться на главную
      </Link>
    </div>
  );
}

const styles = {
  container: {
    textAlign: 'center',
    padding: '100px 20px',
    minHeight: '70vh',
  },
  code: {
    fontSize: '80px',
    color: 'white',
    marginBottom: '20px',
  },
  text: {
    fontSize: '24px',
    color: 'white',
    marginBottom: '30px',
  },
};

export default NotFound;
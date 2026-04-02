function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <p>&copy; 2026 Мое Портфолио. Все права защищены.</p>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    background: '#2d3748',
    color: 'white',
    padding: '20px 0',
    marginTop: '50px',
  },
  container: {
    textAlign: 'center',
  },
};

export default Footer;
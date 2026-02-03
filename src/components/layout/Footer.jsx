const Footer = () => {
  return (
    <footer style={{
      backgroundColor: '#f8f9fa',
      padding: '2rem 0',
      textAlign: 'center',
      borderTop: '1px solid #e9ecef',
      marginTop: 'auto'
    }}>
      <div className="container">
        <p>&copy; {new Date().getFullYear()} UNIQLO. All rights reserved.</p>
        <div style={{ marginTop: '1rem' }}>
          <a href="#" style={{ margin: '0 10px', color: '#666', textDecoration: 'none' }}>Terms</a>
          <a href="#" style={{ margin: '0 10px', color: '#666', textDecoration: 'none' }}>Privacy</a>
          <a href="#" style={{ margin: '0 10px', color: '#666', textDecoration: 'none' }}>Contact</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
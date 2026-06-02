function Footer() {
  return (
    <footer style={{
      textAlign: 'center',
      padding: '30px 20px', // Más espaciado vertical para pantallas táctiles
      backgroundColor: '#1e1e24',
      color: '#abb2bf',
      fontSize: '14px',
      borderTop: '1px solid #282c34',
      lineHeight: '1.6'     // Mejor legibilidad en teléfonos
    }}>
      <p style={{ margin: '0 0 10px 0' }}>© 2026 TechAcademy. Todos los derechos reservados.</p>
      <p style={{ margin: 0, fontSize: '12px', color: '#5c6370' }}>
        Desarrollado de manera independiente para Evaluación Comparativa Frontend.
      </p>
    </footer>
  );
}

export default Footer;
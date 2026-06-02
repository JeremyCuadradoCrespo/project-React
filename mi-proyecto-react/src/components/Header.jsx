function Header() {
  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      flexWrap: 'wrap', // Permite que los elementos bajen si no entran
      gap: '15px',      // Espacio entre el logo y los enlaces en móvil
      padding: '20px 5%',
      backgroundColor: '#1e1e24',
      color: '#fff',
      boxShadow: '0 2px 5px rgba(0,0,0,0.2)'
    }}>
      <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#61dafb', minWidth: '150px' }}>
        TechAcademy_
      </div>
      <nav style={{ width: 'auto' }}>
        <ul style={{ 
          display: 'flex', 
          listStyle: 'none', 
          gap: '20px', 
          margin: 0, 
          padding: 0,
          flexWrap: 'wrap' // Los enlaces también se acomodan en celulares pequeños
        }}>
          <li><a href="#inicio" style={{ color: '#fff', textDecoration: 'none' }}>Inicio</a></li>
          <li><a href="#contacto" style={{ color: '#fff', textDecoration: 'none' }}>Inscribirse</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
function Hero() {
  return (
    <section id="inicio" style={{
      padding: '60px 5%',
      textAlign: 'center',
      backgroundColor: '#282c34',
      color: '#fff',
      backgroundImage: 'linear-gradient(135deg, #282c34 0%, #1a1c20 100%)'
    }}>
      <h1 style={{ 
        fontSize: 'clamp(26px, 5vw, 42px)', 
        marginBottom: '20px', 
        color: '#fff',
        lineHeight: '1.2'
      }}>
        Domina el Desarrollo Frontend con <span style={{ color: '#61dafb' }}>React</span>
      </h1>
      <p style={{ fontSize: '16px', maxWidth: '600px', margin: '0 auto 30px auto', color: '#abb2bf', lineHeight: '1.6' }}>
        Aprende a construir interfaces interfaces modernas, dinámicas y ultra rápidas desde cero con los dos frameworks más demandados.
      </p>
      <a href="#contacto" style={{
        backgroundColor: '#61dafb',
        color: '#282c34',
        padding: '12px 30px',
        fontSize: '16px',
        fontWeight: 'bold',
        textDecoration: 'none',
        borderRadius: '5px',
        display: 'inline-block'
      }}>
        Comenzar Ahora
      </a>
    </section>
  );
}

export default Hero;
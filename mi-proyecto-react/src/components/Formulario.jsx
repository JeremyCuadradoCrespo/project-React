import { useState } from 'react';
import Input from './Input';

function Formulario() {
  const [formData, setFormData] = useState({ nombre: '', email: '', framework: '', motivacion: '' });
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const validarFormulario = () => {
    let erroresDetectados = {};
    if (!formData.nombre.trim()) erroresDetectados.nombre = 'El nombre completo es obligatorio';
    if (!formData.email.trim()) {
      erroresDetectados.email = 'El correo electrónico es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      erroresDetectados.email = 'Introduce un correo electrónico válido';
    }
    if (!formData.framework) erroresDetectados.framework = 'Debes seleccionar una tecnología';
    if (!formData.motivacion.trim()) {
      erroresDetectados.motivacion = 'La motivación es obligatoria';
    } else if (formData.motivacion.length < 20) {
      erroresDetectados.motivacion = 'Mínimo 20 caracteres';
    }
    return erroresDetectados;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validaciones = validarFormulario();
    if (Object.keys(validaciones).length === 0) {
      setErrores({});
      setEnviado(true);
    } else {
      setErrores(validaciones);
      setEnviado(false);
    }
  };

  return (
    <section id="contacto" style={{ padding: '60px 5%', backgroundColor: '#f8f9fa' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto', padding: '25px', backgroundColor: '#fff', borderRadius: '8px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '20px', color: '#1e1e24' }}>Aplica a una Beca</h2>
        {enviado && <div style={{ backgroundColor: '#d4edda', color: '#155724', padding: '12px', borderRadius: '5px', marginBottom: '20px', textAlign: 'center', fontWeight: 'bold' }}>¡Postulación enviada con éxito!</div>}
        <form onSubmit={handleSubmit}>
          <Input label="Nombre Completo" type="text" name="nombre" value={formData.nombre} onChange={handleChange} error={errores.nombre} />
          <Input label="Correo Électrónico" type="email" name="email" value={formData.email} onChange={handleChange} error={errores.email} />
          <div style={{ marginBottom: '20px', display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '8px', color: '#333', textAlign: 'left' }}>Tecnología de Preferencia</label>
            <select name="framework" value={formData.framework} onChange={handleChange} style={{ padding: '10px', borderRadius: '4px', border: errores.framework ? '2px solid #dc3545' : '1px solid #ced4da', backgroundColor: '#fff' }}>
              <option value="">-- Selecciona --</option>
              <option value="react">React.js</option>
              <option value="vue">Vue.js</option>
            </select>
            {errores.framework && <span style={{ color: '#dc3545', fontSize: '12px', marginTop: '5px', textAlign: 'left' }}>{errores.framework}</span>}
          </div>
          <div style={{ marginBottom: '25px', display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '8px', color: '#333', textAlign: 'left' }}>¿Por qué deberías obtener esta beca?</label>
            <textarea name="motivacion" value={formData.motivacion} onChange={handleChange} rows="4" style={{ padding: '10px', borderRadius: '4px', border: errores.motivacion ? '2px solid #dc3545' : '1px solid #ced4da', fontFamily: 'inherit' }} />
            {errores.motivacion && <span style={{ color: '#dc3545', fontSize: '12px', marginTop: '5px', textAlign: 'left' }}>{errores.motivacion}</span>}
          </div>
          <button type="submit" style={{ width: '100%', padding: '12px', background: '#1e1e24', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' }}>Enviar Solicitud</button>
        </form>
      </div>
    </section>
  );
}

export default Formulario;
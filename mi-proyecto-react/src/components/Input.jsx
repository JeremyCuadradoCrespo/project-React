function Input({ label, type, name, value, onChange, error }) {
  return (
    <div style={{ marginBottom: '15px', display: 'flex', flexDirection: 'column' }}>
      <label style={{ fontWeight: 'bold', marginBottom: '5px', textAlign: 'left', color: '#333' }}>{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        style={{
          padding: '10px',
          borderRadius: '4px',
          border: error ? '2px solid #dc3545' : '1px solid #ced4da',
          fontSize: '14px'
        }}
      />
      {error && <span style={{ color: '#dc3545', fontSize: '12px', marginTop: '5px', textAlign: 'left' }}>{error}</span>}
    </div>
  );
}

export default Input;
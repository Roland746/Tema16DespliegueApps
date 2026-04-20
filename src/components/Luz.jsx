import { useState } from 'react';
import Saludo from './Saludo';

function Luz() {
  const [verde, setVerde] = useState(false);

  return (
    <div className="recuadro">
      <Saludo />

      <div style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          backgroundColor: verde ? 'green' : 'red',
        }} />
        <button style={{ marginTop: '16px' }} onClick={() => setVerde(v => !v)}>
          {verde ? 'Cambiar a rojo' : 'Cambiar a verde'}
        </button>
      </div>
    </div>
  );
}

export default Luz;

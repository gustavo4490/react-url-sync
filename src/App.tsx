import React from 'react';
import { useUrlState } from './lib'; // Importamos el hook desde nuestro archivo de entrada

function App() {
  // Usamos el hook para un campo de búsqueda
  const [searchTerm, setSearchTerm] = useUrlState('q', '');

  // Probamos con un número
  const [page, setPage] = useUrlState('page', 1);

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>Prueba del Hook `useUrlState`</h1>

      <hr/>

      <h2>Prueba con String:</h2>
      <p>Escribe en el campo y observa la URL. El parámetro "q" debería cambiar.</p>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Buscar..."
        style={{ fontSize: '1.2rem', padding: '5px' }}
      />
      <p>Valor actual: <strong>{searchTerm}</strong></p>

      <hr/>

      <h2>Prueba con Número:</h2>
      <p>Usa los botones y observa el parámetro "page" en la URL.</p>
      <button onClick={() => setPage(page - 1)}>Anterior</button>
      <strong style={{ margin: '0 15px', fontSize: '1.5rem' }}>{page}</strong>
      <button onClick={() => setPage(page + 1)}>Siguiente</button>
    </div>
  );
}

export default App;
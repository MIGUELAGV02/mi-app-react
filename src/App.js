import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stage, setStage] = useState('');

  // Detectar rama actual (desde variables de entorno en build time)
  const getApiUrl = () => {
    // Esta variable se inyectará en el build desde GitHub Actions
    const branch = process.env.REACT_APP_GIT_BRANCH || 'main';
    
    if (branch === 'dev') {
      return 'https://14wvhutf6e.execute-api.us-east-2.amazonaws.com/dev/hola';
    }
    return 'https://14wvhutf6e.execute-api.us-east-2.amazonaws.com/prod/hola';
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const apiUrl = getApiUrl();
        const response = await axios.get(apiUrl);
        setMessage(response.data.message);
        setStage(response.data.stage);
        setError('');
      } catch (err) {
        setError('Error al consumir el API: ' + err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>API Gateway Consumer</h1>
      {loading && <p>Cargando...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && (
        <div>
          <p><strong>Stage:</strong> {stage}</p>
          <p><strong>Mensaje:</strong> {message}</p>
          <p><strong>Timestamp:</strong> {new Date().toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}

export default App;
import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error-message-container">
      <div className="error-icon">⚠️</div>
      <h3>Ocurrió un error</h3>
      <p>{message || 'No se pudo cargar la información'}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-retry">
          Reintentar
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;

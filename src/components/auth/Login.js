import React from 'react';
import { useMsal } from '@azure/msal-react';
import { loginRequest } from '../../config/authConfig';
import '../../styles/Login.css';

const Login = () => {
  const { instance } = useMsal();

  const handleLogin = async () => {
    try {
      await instance.loginPopup(loginRequest);
    } catch (error) {
      console.error('Error during login:', error);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>Gestor de Tareas Davivienda</h1>
          <p>Inicia sesión con tu cuenta de Microsoft</p>
        </div>
        <button onClick={handleLogin} className="btn-login">
          Iniciar Sesión con Microsoft
        </button>
      </div>
    </div>
  );
};

export default Login;

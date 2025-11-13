import React from 'react';
import { useMsal } from '@azure/msal-react';

const SignOutButton = () => {
  const { instance } = useMsal();

  const handleLogout = async () => {
    try {
      await instance.logoutPopup({
        postLogoutRedirectUri: '/',
        mainWindowRedirectUri: '/',
      });
    } catch (error) {
      console.error('Error during logout:', error);
    }
  };

  return (
    <button onClick={handleLogout} className="btn-logout">
      Cerrar Sesión
    </button>
  );
};

export default SignOutButton;

import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useMsal } from '@azure/msal-react';
import SignOutButton from '../auth/SignOutButton';
import '../../styles/Navbar.css';

const Navbar = () => {
  const { accounts } = useMsal();
  const navigate = useNavigate();
  const userName = accounts[0]?.name || accounts[0]?.username || 'Usuario';

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/">
            <h2>📝 Gestor de Tareas</h2>
          </Link>
        </div>
        
        <div className="navbar-menu">
          <Link to="/" className="navbar-link">
            Mis Tareas
          </Link>
          <button 
            onClick={() => navigate('/nueva-tarea')} 
            className="btn-new-task"
          >
            + Nueva Tarea
          </button>
        </div>

        <div className="navbar-user">
          <span className="user-name">👤 {userName}</span>
          <SignOutButton />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

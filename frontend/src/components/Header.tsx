import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <h1>Service Catalog</h1>
      <nav>
        <Link to="/">Services</Link>
        <Link to="/tickets">Tickets</Link>
        <Link to="/reports">Reports</Link>
        {user?.role === 'ADMIN' && <Link to="/categories">Categories</Link>}
        <div className="user-info">
          <span>{user?.fullName}</span>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </nav>
    </header>
  );
};

export default Header;

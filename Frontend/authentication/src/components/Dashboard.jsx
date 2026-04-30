import React from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    // Clear any user data/tokens here if applicable
    navigate('/signin');
  };

  return (
    <div className="dashboard">
      <h1>Welcome to Dashboard</h1>
      <p>You have successfully logged in.</p>
      <button className="btn-logout" onClick={handleLogout}>Log Out</button>
    </div>
  );
};

export default Dashboard;

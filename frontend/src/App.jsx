import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, NavLink, Navigate } from 'react-router-dom';
import api from './api';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SpareParts from './pages/SpareParts';
import StockIn from './pages/StockIn';
import StockOut from './pages/StockOut';
import './App.css';

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    api.get('/auth/me')
      .then(r => setUser(r.data.username))
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  const logout = async () => {
    await api.post('/auth/logout');
    setUser(null);
  };

  if (checking) return <div className="loading">Loading...</div>;
  if (!user) return <Login onLogin={setUser} />;

  return (
    <BrowserRouter>
      <nav>
        <span className="brand">⚙ Spare Parts</span>
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/spare-parts">Spare Parts</NavLink>
        <NavLink to="/stock-in">Stock In</NavLink>
        <NavLink to="/stock-out">Stock Out</NavLink>
        <button className="logout-btn" onClick={logout}>Logout ({user})</button>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/spare-parts" element={<SpareParts />} />
          <Route path="/stock-in" element={<StockIn />} />
          <Route path="/stock-out" element={<StockOut />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

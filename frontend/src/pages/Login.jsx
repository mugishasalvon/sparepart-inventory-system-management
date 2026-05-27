import { useState } from 'react';
import api from '../api';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await api.post('/auth/login', form);
      onLogin(res.data.username);
    } catch {
      setError('Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login-background">
        <div className="floating-icons">
          <div className="icon-item">⚙️</div>
          <div className="icon-item">🔧</div>
          <div className="icon-item">🔩</div>
          <div className="icon-item">⚡</div>
          <div className="icon-item">🛠️</div>
          <div className="icon-item">🔨</div>
          <div className="icon-item">📦</div>
          <div className="icon-item">🏭</div>
        </div>
      </div>
      
      <div className="login-container">
        <div className="login-left">
          <div className="brand-section">
            <div className="brand-logo">
              <div className="logo-icon">⚙️</div>
              <h1>SpareParts Pro</h1>
            </div>
            <p className="brand-tagline">Professional Inventory Management System</p>
          </div>
          
          <div className="spare-parts-visual">
            <div className="parts-grid">
              <div className="part-item gear">⚙️</div>
              <div className="part-item bolt">🔩</div>
              <div className="part-item wrench">🔧</div>
              <div className="part-item screw">🪚</div>
              <div className="part-item hammer">🔨</div>
              <div className="part-item tool">🛠️</div>
            </div>
            <div className="visual-text">
              <h3>🏭 Industrial Grade</h3>
              <p>Manage your spare parts inventory with precision and efficiency</p>
            </div>
          </div>
        </div>
        
        <div className="login-right">
          <form className="modern-login-form" onSubmit={submit}>
            <div className="form-header">
              <h2>Welcome Back</h2>
              <p>Sign in to your account</p>
            </div>
            
            {error && (
              <div className="error-alert">
                <span className="error-icon">⚠️</span>
                {error}
              </div>
            )}
            
            <div className="input-group">
              <div className="input-wrapper">
                <span className="input-icon">👤</span>
                <input 
                  name="username" 
                  placeholder="Username" 
                  value={form.username} 
                  onChange={handle} 
                  required 
                />
              </div>
            </div>
            
            <div className="input-group">
              <div className="input-wrapper">
                <span className="input-icon">🔒</span>
                <input 
                  name="password" 
                  type="password" 
                  placeholder="Password" 
                  value={form.password} 
                  onChange={handle} 
                  required 
                />
              </div>
            </div>
            
            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner">⏳</span>
                  Signing in...
                </>
              ) : (
                <>
                  <span className="btn-icon">🚀</span>
                  Sign In
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
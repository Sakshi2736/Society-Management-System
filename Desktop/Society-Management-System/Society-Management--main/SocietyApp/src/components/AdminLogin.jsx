import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './AdminLogin.css';
import { FaUser, FaLock } from 'react-icons/fa';

export default function AdminLogin() {
  const [admin, setAdmin] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setAdmin(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await api.adminLogin({
        username: admin.username, 
        password: admin.password 
      });

      console.log('Response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        
        // Store admin token and user data
        localStorage.setItem('token', data.token);
        localStorage.setItem('currentUser', JSON.stringify(data.user));
        
        navigate('/admin/complaints');
      } else {
        let errorMessage = 'Invalid admin credentials';
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch {
          errorMessage = response.statusText || errorMessage;
        }
        setError(errorMessage);
      }
    } catch (err) {
      setError('Failed to connect to server');
      console.error('Login error:', err);
    }
  };

  return (
    <div className="admin-login-bg">
      <div className="admin-login-container">
        <form className="admin-login-form" onSubmit={handleSubmit}>
          <h2 className="admin-login-title">Admin Login</h2>
          {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}
          <div className="form-group">
            <label className="form-label">
              <FaUser /> Username
            </label>
            <input 
              name="username" 
              value={admin.username} 
              onChange={handleChange} 
              required 
              placeholder="Enter your username" 
              className="form-control"
            />
          </div>
          <div className="form-group">
            <label className="form-label">
              <FaLock /> Password
            </label>
            <input 
              type="password" 
              name="password" 
              value={admin.password} 
              onChange={handleChange} 
              required 
              placeholder="Enter your password" 
              className="form-control"
            />
          </div>
          <button type="submit" className="admin-login-btn">Login</button>
        </form>
      </div>
    </div>
  );
} 
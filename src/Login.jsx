import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setCredentials((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', credentials);

      if (response.status === 200 && response.data?.token) {
        localStorage.setItem('token', response.data.token);
        navigate('/dashboard');
      } else {
        setError('Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to login. Please try again.');
    }
  };

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <h1>Login</h1>
        <p style={styles.subtitle}>Enter your email and password to access the dashboard.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label} htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={credentials.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <label style={styles.label} htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={credentials.password}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>Login</button>
        </form>

        {error && <div style={styles.error}>{error}</div>}
      </section>
    </main>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    background: '#f3f4fb',
    fontFamily: 'Inter, system-ui, sans-serif',
    padding: '24px',
  },
  card: {
    width: '100%',
    maxWidth: '520px',
    borderRadius: '24px',
    background: '#ffffff',
    padding: '34px',
    boxShadow: '0 24px 60px rgba(15, 23, 42, 0.12)',
  },
  subtitle: {
    marginTop: '8px',
    color: '#6b7280',
    lineHeight: 1.7,
  },
  form: {
    display: 'grid',
    gap: '16px',
    marginTop: '24px',
  },
  label: {
    fontSize: '0.95rem',
    fontWeight: 600,
    color: '#334155',
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    borderRadius: '14px',
    border: '1px solid #d1d5db',
    background: '#f8fafc',
    outline: 'none',
    fontSize: '1rem',
  },
  button: {
    marginTop: '8px',
    padding: '16px',
    borderRadius: '14px',
    border: 'none',
    background: '#4f46e5',
    color: '#ffffff',
    fontSize: '1rem',
    fontWeight: 700,
    cursor: 'pointer',
  },
  error: {
    marginTop: '18px',
    padding: '14px 18px',
    borderRadius: '14px',
    background: '#fef2f2',
    color: '#b91c1c',
  },
};

export default Login;

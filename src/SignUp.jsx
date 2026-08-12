import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage(null);
    setError(null);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/signup', formData);

      if (response.status === 201) {
        setMessage('Registration successful. Redirecting to login...');
        setTimeout(() => {
          navigate('/login');
        }, 800);
      }
    } catch (err) {
      const apiMessage = err.response?.data?.message || 'Registration failed. Please try again.';
      setError(apiMessage);
    }
  };

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <h1>Create an account</h1>
        <p style={styles.subtitle}>Enter your details to register and then sign in.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label} htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            value={formData.username}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <label style={styles.label} htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <label style={styles.label} htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength={6}
            style={styles.input}
          />

          <button type="submit" style={styles.button}>Sign Up</button>
        </form>

        {message && <div style={{ ...styles.toast, ...styles.success }}>{message}</div>}
        {error && <div style={{ ...styles.toast, ...styles.error }}>{error}</div>}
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
  toast: {
    marginTop: '20px',
    padding: '14px 18px',
    borderRadius: '14px',
    fontSize: '0.95rem',
  },
  success: {
    background: '#ecfdf5',
    color: '#166534',
  },
  error: {
    background: '#fef2f2',
    color: '#b91c1c',
  },
};

export default SignUp;

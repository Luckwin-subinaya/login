import React from 'react';
import { useNavigate } from 'react-router-dom';

const DummyDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <main style={styles.page}>
      <section style={styles.card}>
        <div style={styles.header}>
          <div>
            <h1 style={styles.title}>Secure Portal Access Verified</h1>
            <p style={styles.subtitle}>You’re now inside the protected dashboard. Use the logout button below to end your session.</p>
          </div>
          <button style={styles.logoutButton} onClick={handleLogout}>Logout</button>
        </div>

        <div style={styles.content}>
          <p>This is a secure view intended for authenticated users only. The token is removed from local storage when logging out.</p>
        </div>
      </section>
    </main>
  );
};

const styles = {
  page: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    padding: '24px',
    fontFamily: 'Inter, system-ui, sans-serif',
    background: '#eef2ff',
  },
  card: {
    width: '100%',
    maxWidth: '700px',
    padding: '36px',
    borderRadius: '26px',
    background: '#ffffff',
    boxShadow: '0 24px 64px rgba(15, 23, 42, 0.12)',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '18px',
    marginBottom: '28px',
  },
  title: {
    margin: 0,
    fontSize: '2rem',
    color: '#111827',
  },
  subtitle: {
    margin: '8px 0 0',
    color: '#475569',
    lineHeight: 1.7,
  },
  logoutButton: {
    padding: '14px 20px',
    borderRadius: '14px',
    border: 'none',
    background: '#ef4444',
    color: '#ffffff',
    fontWeight: 700,
    cursor: 'pointer',
  },
  content: {
    padding: '22px 0 0',
    color: '#334155',
    lineHeight: 1.8,
    fontSize: '1rem',
  },
};

export default DummyDashboard;

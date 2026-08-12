import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

const SignUp = () => (
  <main style={styles.page}>
    <section style={styles.panel}>
      <h1>Sign Up</h1>
      <p>Sign up form placeholder. Connect this to your sign-up flow.</p>
    </section>
  </main>
);

const Login = () => (
  <main style={styles.page}>
    <section style={styles.panel}>
      <h1>Login</h1>
      <p>Login form placeholder. Connect this to your login flow.</p>
    </section>
  </main>
);

const DummyDashboard = () => (
  <main style={styles.page}>
    <section style={styles.panel}>
      <h1>Dashboard</h1>
      <p>You are viewing a protected dashboard route.</p>
    </section>
  </main>
);

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('authToken');
  return token ? children : <Navigate to="/login" replace />;
};

const App = () => (
  <Router>
    <Routes>
      <Route path="/signup" element={<SignUp />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DummyDashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  </Router>
);

const styles = {
  page: {
    minHeight: '100vh',
    display: 'grid',
    placeItems: 'center',
    background: '#eef2ff',
    margin: 0,
    padding: '24px',
    fontFamily: 'Inter, system-ui, sans-serif',
  },
  panel: {
    width: '100%',
    maxWidth: '560px',
    borderRadius: '24px',
    background: '#fff',
    padding: '32px',
    boxShadow: '0 20px 60px rgba(15, 23, 42, 0.12)',
  },
};

export default App;

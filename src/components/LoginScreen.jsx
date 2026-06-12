/**
 * LoginScreen.jsx
 * Login form. Calls logIn() from storage.js; on success, notifies App with
 * the authenticated username so it can render the notes dashboard.
 */

import { useState } from 'react';
import { logIn } from '../utils/storage';
import styles from './AuthScreen.module.css';

export default function LoginScreen({ onLoggedIn, onGoToSignup }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await logIn(username.trim(), password);
    setLoading(false);
    if (result.error) {
      setError(result.error);
    } else {
      onLoggedIn(username.trim());
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.appName}>Journal</h1>
        <p className={styles.tagline}>Your private space to write.</p>
        <h2 className={styles.formTitle}>Welcome back</h2>
        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            className={styles.input}
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            autoFocus
            autoComplete="username"
          />
          <input
            className={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            autoComplete="current-password"
          />
          {error && <p className={styles.error}>{error}</p>}
          <button className={styles.button} type="submit" disabled={loading}>
            {loading ? 'Signing in…' : 'Log in'}
          </button>
        </form>
        <p className={styles.switchText}>
          No account?{' '}
          <button className={styles.link} onClick={onGoToSignup}>Sign up</button>
        </p>
      </div>
    </div>
  );
}

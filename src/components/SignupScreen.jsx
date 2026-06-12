/**
 * SignupScreen.jsx
 * Registration form. Collects username + password, calls signUp() from storage.js,
 * then notifies the parent (App) to switch to the login view on success.
 */

import { useState } from 'react';
import { signUp } from '../utils/storage';
import styles from './AuthScreen.module.css';

export default function SignupScreen({ onSignedUp, onGoToLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await signUp(username.trim(), password);
    setLoading(false);
    if (result.error) {
      setError(result.error);
    } else {
      onSignedUp(username.trim());
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.appName}>Journal</h1>
        <p className={styles.tagline}>Your private space to write.</p>
        <h2 className={styles.formTitle}>Create account</h2>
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
            autoComplete="new-password"
          />
          {error && <p className={styles.error}>{error}</p>}
          <button className={styles.button} type="submit" disabled={loading}>
            {loading ? 'Creating…' : 'Sign up'}
          </button>
        </form>
        <p className={styles.switchText}>
          Already have an account?{' '}
          <button className={styles.link} onClick={onGoToLogin}>Log in</button>
        </p>
      </div>
    </div>
  );
}

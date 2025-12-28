'use client'

import { useActionState } from 'react';
import { authenticate } from '@/lib/actions';
import styles from './login-form.module.css';

export default function LoginForm() {
  const [errorMessage, formAction, isPending] = useActionState(
    authenticate,
    undefined
  );

  return (
    <form action={formAction} className={styles.container}>
      <h1 style={{ textAlign: 'center' }}>Login</h1>
      <div className={styles.inputGroup}>
        <label className={styles.label} htmlFor="email">
          Email
        </label>
        <input
          className={styles.input}
          id="email"
          type="email"
          name="email"
          placeholder="admin@example.com"
          required
        />
      </div>
      <div className={styles.inputGroup}>
        <label className={styles.label} htmlFor="password">
          Password
        </label>
        <input
          className={styles.input}
          id="password"
          type="password"
          name="password"
          placeholder="******"
          required
          minLength={6}
        />
      </div>
      <div aria-live="polite" aria-atomic="true">
        {errorMessage && <p className={styles.error}>{errorMessage}</p>}
      </div>
      <button className={styles.button} aria-disabled={isPending} type="submit">
        {isPending ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
}

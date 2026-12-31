import { useState } from 'react';
import { db } from './supabaseClient';
import { check } from './useTable';
export default function Auth({ recovery, done }) {
  const [mode, setMode] = useState(location.pathname === '/signup' ? 'signup' : 'login');
  const [msg, setMsg] = useState('');
  const m = recovery ? 'reset' : mode;
  async function submit(e) {
    e.preventDefault();
    const { email, password, confirm, name } = Object.fromEntries(new FormData(e.target));
    if ((m === 'signup' || m === 'reset') && password !== confirm) return setMsg('Passwords do not match.');
    const url = location.origin;
    const r = m === 'login' ? await db.auth.signInWithPassword({ email, password })
      : m === 'signup' ? await db.auth.signUp({ email, password, options: { emailRedirectTo: url, data: { full_name: name } } })
      : m === 'forgot' ? await db.auth.resetPasswordForEmail(email, { redirectTo: url })
      : await db.auth.updateUser({ password });
    if (r.error) return setMsg(r.error.message);
    if (m === 'reset') done();
    else if (m !== 'login') setMsg('Check your email for the link.');
  }
  return (
    <form className="card auth" onSubmit={submit}>
      <h1>FocusFlow</h1>
      {m === 'signup' && <input name="name" placeholder="Full name" required />}
      {m !== 'reset' && <input name="email" type="email" placeholder="Email" required />}
      {m !== 'forgot' && <input name="password" type="password" placeholder="Password" minLength="6" required />}
      {(m === 'signup' || m === 'reset') && <input name="confirm" type="password" placeholder="Confirm password" required />}
      <button className="pri">{{ login: 'Sign in', signup: 'Create account', forgot: 'Send reset link', reset: 'Save password' }[m]}</button>
      {(m === 'login' || m === 'signup') && <button type="button" onClick={async () => check(await db.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin } }))}>Continue with Google</button>}
      <p>{msg}</p>
      {!recovery && <button type="button" onClick={() => setMode(m === 'login' ? 'signup' : 'login')}>{m === 'login' ? 'Create account' : 'Back to sign in'}</button>}
      {m === 'login' && <button type="button" onClick={() => setMode('forgot')}>Forgot password</button>}
    </form>
  );
}

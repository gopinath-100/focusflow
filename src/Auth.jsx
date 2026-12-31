import { useState } from 'react';
import { Link } from 'react-router-dom';
import { db } from './supabaseClient';
import { check } from './useTable';
import './auth.css';
const text = {
  login: ['Welcome back', 'Sign in to continue your focus streak.', 'Sign in'],
  signup: ['Create your account', 'Start planning in under a minute.', 'Create account'],
  forgot: ['Forgot password?', 'We will email you a reset link.', 'Send reset link'],
  reset: ['Set a new password', 'Choose at least 6 characters.', 'Save password']
};
export default function Auth({ recovery, done }) {
  const [mode, setMode] = useState(location.pathname === '/signup' ? 'signup' : 'login');
  const [msg, setMsg] = useState('');
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const m = recovery ? 'reset' : mode;
  const change = next => { setMode(next); setMsg(''); };
  async function submit(e) {
    e.preventDefault();
    const { email, password, confirm, name } = Object.fromEntries(new FormData(e.target));
    if ((m === 'signup' || m === 'reset') && password !== confirm) return setMsg('Passwords do not match.');
    setBusy(true);
    const url = location.origin;
    const r = m === 'login' ? await db.auth.signInWithPassword({ email, password })
      : m === 'signup' ? await db.auth.signUp({ email, password, options: { emailRedirectTo: url, data: { full_name: name } } })
      : m === 'forgot' ? await db.auth.resetPasswordForEmail(email, { redirectTo: url })
      : await db.auth.updateUser({ password });
    setBusy(false);
    if (r.error) return setMsg(r.error.message);
    if (m === 'reset') done();
    else if (m !== 'login') setMsg('Check your email for the link.');
  }
  const google = async () => check(await db.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin } }));
  const pass = show ? 'text' : 'password';
  return (
    <div className="ax">
      <aside>
        <Link to="/" className="ax-logo">◷ FocusFlow</Link>
        <div>
          <h2>Focus better. Achieve more.</h2>
          <p>Your tasks, schedule and focus sessions in one calm workspace.</p>
          <ul><li>Plan assignments and deadlines</li><li>Study with a Pomodoro timer</li><li>Track your focus time</li></ul>
        </div>
        <small>Made for students</small>
      </aside>
      <section>
        <form onSubmit={submit}>
          <Link to="/" className="ax-back">← Back to home</Link>
          <h1>{text[m][0]}</h1>
          <p>{text[m][1]}</p>
          {(m === 'login' || m === 'signup') && <>
            <button type="button" className="ax-google" onClick={google}><b>G</b> Continue with Google</button>
            <div className="ax-or">or use email</div>
          </>}
          {m === 'signup' && <label>Full name<input name="name" autoComplete="name" required /></label>}
          {m !== 'reset' && <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@college.edu" required /></label>}
          {m !== 'forgot' && <label>Password<input name="password" type={pass} minLength="6" autoComplete={m === 'login' ? 'current-password' : 'new-password'} required /></label>}
          {(m === 'signup' || m === 'reset') && <label>Confirm password<input name="confirm" type={pass} autoComplete="new-password" required /></label>}
          {m !== 'forgot' && <div className="ax-row">
            <label><input type="checkbox" checked={show} onChange={e => setShow(e.target.checked)} /> Show password</label>
            {m === 'login' && <button type="button" className="ax-link" onClick={() => change('forgot')}>Forgot password?</button>}
          </div>}
          <button className="pri" disabled={busy}>{busy ? 'Please wait…' : text[m][2]}</button>
          <p role="status">{msg}</p>
          {!recovery && <p className="ax-switch">{m === 'login' ? 'New to FocusFlow?' : 'Already have an account?'} <button type="button" className="ax-link" onClick={() => change(m === 'login' ? 'signup' : 'login')}>{m === 'login' ? 'Create account' : 'Sign in'}</button></p>}
        </form>
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { NavLink, Route, Routes } from 'react-router-dom';
import { db } from './supabaseClient';
import { check, useTable } from './useTable';
import Auth from './Auth.jsx';
import Crud from './Crud.jsx';
import Timer, { useTimer } from './Timer.jsx';

const taskFields = [['title', 'Task title'], ['subject', 'Subject'], ['due_date', 'Due date', 'date'], ['priority', 'Priority', '', ['Medium', 'Low', 'High']], ['status', 'Status', '', ['Pending', 'In Progress', 'Completed']], ['description', 'Description']];
const eventFields = [['title', 'Event title'], ['event_date', 'Date', 'date'], ['start_time', 'Start', 'time'], ['end_time', 'End', 'time']];

function Profile({ user }) {
  const [p, setP] = useState(null);
  useEffect(() => { db.from('profiles').select('*').eq('id', user.id).maybeSingle().then(r => setP(check(r).data || {})); }, [user.id]);
  if (!p) return <p>Loading…</p>;
  async function submit(e) {
    e.preventDefault();
    const row = Object.fromEntries(new FormData(e.target));
    if (!check(await db.from('profiles').upsert({ ...row, id: user.id, email: user.email })).error) alert('Profile saved.');
  }
  return (
    <form className="card auth" onSubmit={submit}>
      <h1>Profile</h1><p>{user.email}</p>
      {['full_name', 'institution', 'department', 'academic_year'].map(k => <input key={k} name={k} placeholder={k.replace('_', ' ')} defaultValue={p[k] || user.user_metadata[k] || ''} />)}
      <button className="pri">Save profile</button>
    </form>
  );
}

function Home({ user }) {
  const tasks = useTable('tasks', 'due_date');
  const events = useTable('calendar_events', 'event_date');
  const sessions = useTable('focus_sessions', 'started_at');
  const timer = useTimer(sessions.save);
  const today = new Date().toLocaleDateString('en-CA');
  const done = tasks.rows.filter(t => t.status === 'Completed').length;
  const open = tasks.rows.filter(t => t.status !== 'Completed');
  const focus = sessions.rows.filter(s => new Date(s.started_at).toLocaleDateString('en-CA') === today).reduce((a, s) => a + s.minutes, 0);
  const stats = [['Total tasks', tasks.rows.length], ['Completed', done], ['Pending', open.length], ['Overdue', open.filter(t => t.due_date && t.due_date < today).length], ['Focus today', focus + ' min'], ['Productivity', (tasks.rows.length ? Math.round(done / tasks.rows.length * 100) : 0) + '%']];
  return (
    <>
      <nav>
        {['Dashboard', 'Tasks', 'Timer', 'Calendar', 'History', 'Profile'].map((n, i) => <NavLink key={n} to={i ? '/' + n.toLowerCase() : '/'} end>{n}</NavLink>)}
        <button onClick={() => db.auth.signOut()}>Sign out</button>
      </nav>
      <main>
        <Routes>
          <Route path="/tasks" element={<Crud title="My tasks" table={tasks} fields={taskFields} />} />
          <Route path="/timer" element={<Timer t={timer} />} />
          <Route path="/calendar" element={<Crud title="Schedule" table={events} fields={eventFields} />} />
          <Route path="/history" element={<><h1>Focus history</h1>{sessions.rows.map(s => <div key={s.id} className="card">{new Date(s.started_at).toLocaleString()}, {s.minutes} min</div>)}</>} />
          <Route path="/profile" element={<Profile user={user} />} />
          <Route path="*" element={<><h1>Let’s make today productive</h1><div className="grid">{stats.map(([l, v]) => <div key={l} className="card">{l}<h2>{v}</h2></div>)}</div><h2>Upcoming</h2>{open.slice(0, 5).map(t => <div key={t.id} className="card">{t.title} <small>{t.due_date}</small></div>)}</>} />
        </Routes>
      </main>
    </>
  );
}

export default function App() {
  const [session, setSession] = useState();
  const [recovery, setRecovery] = useState(false);
  useEffect(() => {
    const { data } = db.auth.onAuthStateChange((event, s) => { if (event === 'PASSWORD_RECOVERY') setRecovery(true); setSession(s); });
    return () => data.subscription.unsubscribe();
  }, []);
  if (session === undefined) return <p>Loading…</p>;
  if (!session || recovery) return <Auth recovery={recovery} done={() => setRecovery(false)} />;
  return <Home key={session.user.id} user={session.user} />;
}

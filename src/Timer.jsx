import { useEffect, useState } from 'react';
const modes = { Focus: 25, 'Short break': 5, 'Long break': 15 };
export function useTimer(save) {
  const [mins, setMins] = useState(modes);
  const [mode, setMode] = useState('Focus');
  const [left, setLeft] = useState(1500);
  const [end, setEnd] = useState(0);
  const [count, setCount] = useState(0);
  const go = (m, list = mins) => { setMode(m); setEnd(0); setLeft(list[m] * 60); };
  useEffect(() => {
    if (!end) return;
    const id = setInterval(() => {
      const s = Math.max(0, Math.round((end - Date.now()) / 1000));
      setLeft(s);
      if (s) return;
      clearInterval(id);
      if (mode !== 'Focus') return go('Focus');
      save({ minutes: mins.Focus, started_at: new Date(Date.now() - mins.Focus * 60000).toISOString() });
      setCount(count + 1);
      go((count + 1) % 4 ? 'Short break' : 'Long break');
    }, 500);
    return () => clearInterval(id);
  }, [end]);
  return { mins, mode, left, count, running: !!end, go,
    toggle: () => setEnd(end ? 0 : Date.now() + left * 1000),
    change: (m, v) => { const list = { ...mins, [m]: Math.max(1, +v || 1) }; setMins(list); go(mode, list); } };
}
export default function Timer({ t }) {
  return (
    <div className="card">
      <div className="row">{Object.keys(modes).map(m => <button key={m} className={m === t.mode ? 'pri' : ''} onClick={() => t.go(m)}>{m}</button>)}</div>
      <div className="clock">{String(Math.floor(t.left / 60)).padStart(2, '0')}:{String(t.left % 60).padStart(2, '0')}</div>
      <div className="row">
        <button className="pri" onClick={t.toggle}>{t.running ? 'Pause' : 'Start'}</button>
        <button onClick={() => t.go(t.mode)}>Reset</button>
        <button onClick={() => t.go(t.mode === 'Focus' ? 'Short break' : 'Focus')}>Skip</button>
        <span>{t.count} sessions done</span>
      </div>
      <p>Minutes: {Object.keys(modes).map(m => <label key={m}> {m} <input type="number" min="1" value={t.mins[m]} onChange={e => t.change(m, e.target.value)} style={{ width: 70 }} /></label>)}</p>
    </div>
  );
}

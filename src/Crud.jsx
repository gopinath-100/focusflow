import { useState } from 'react';
export default function Crud({ title, table, fields }) {
  const [edit, setEdit] = useState(null);
  const [q, setQ] = useState('');
  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    const row = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v || null]));
    if (await table.save(row, edit?.id)) { setEdit(null); form.reset(); }
  }
  return (
    <>
      <h1>{title}</h1>
      <form key={edit?.id || 'new'} className="card row" onSubmit={submit}>
        {fields.map(([name, label, type, options]) => options
          ? <select key={name} name={name} defaultValue={edit?.[name] || options[0]}>{options.map(o => <option key={o}>{o}</option>)}</select>
          : <input key={name} name={name} type={type} aria-label={label} placeholder={label} defaultValue={edit?.[name] || ''} required={name === 'title' || name === 'event_date'} />)}
        <button className="pri">{edit ? 'Save' : 'Add'}</button>
      </form>
      <input placeholder="Search" value={q} onChange={e => setQ(e.target.value)} />
      {table.rows.filter(r => Object.values(r).join(' ').toLowerCase().includes(q.toLowerCase())).map(r => (
        <div key={r.id} className="card row">
          <div className="grow"><b>{r.title}</b><br /><small>{fields.slice(1).map(f => r[f[0]]).filter(Boolean).join(', ')}</small></div>
          <button onClick={() => setEdit(r)}>Edit</button>
          <button onClick={() => confirm('Delete this item?') && table.remove(r.id)}>Delete</button>
        </div>
      ))}
    </>
  );
}

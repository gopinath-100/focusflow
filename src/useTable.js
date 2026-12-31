import { useCallback, useEffect, useState } from 'react';
import { db } from './supabaseClient';
export const check = r => { if (r.error) alert(r.error.message); return r; };
export function useTable(name, order) {
  const [rows, setRows] = useState([]);
  const load = useCallback(async () => setRows(check(await db.from(name).select('*').order(order)).data || []), [name, order]);
  useEffect(() => { load(); }, [load]);
  const run = async query => { const r = check(await query); load(); return !r.error; };
  return {
    rows,
    save: (row, id) => run(id ? db.from(name).update(row).eq('id', id) : db.from(name).insert(row)),
    remove: id => run(db.from(name).delete().eq('id', id))
  };
}

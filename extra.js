// Profile and calendar events (loaded after the main script in index.html)
let events = [], profile = {}, loadedFor = null, editEvent = null;
async function loadExtra() {
  const uid = user.id;
  const [e, p] = await Promise.all([
    db.from('calendar_events').select('*').order('event_date').order('start_time'),
    db.from('profiles').select('*').eq('id', uid).maybeSingle()
  ]);
  if (user?.id !== uid) return;
  events = ok(e).data || []; profile = ok(p).data || {}; render();
}
function ensure() { if (loadedFor !== user.id) { loadedFor = user.id; events = []; profile = {}; loadExtra(); } }
const monthGrid = pages.Calendar;
pages.Calendar = () => {
  ensure();
  const x = events.find(v => v.id === editEvent) || {};
  return `${monthGrid()}<h2 style="margin-top:24px">Events</h2><div class="card row">
  <input id="et" class="grow" placeholder="Event title" value="${esc(x.title)}"><input id="ed" type="date" value="${x.event_date || ''}">
  <input id="es" type="time" aria-label="Start time" value="${x.start_time || ''}"><input id="ee" type="time" aria-label="End time" value="${x.end_time || ''}">
  <button class="pri" onclick="saveEvent()">${x.id ? 'Save event' : 'Add event'}</button></div>` +
  (events.map(v => `<div class="card row"><div class="grow"><b>${esc(v.title)}</b><br><small>${v.event_date} ${(v.start_time || '').slice(0, 5)} ${v.end_time ? 'to ' + v.end_time.slice(0, 5) : ''}</small></div>
  <button onclick="editEvent='${v.id}';render()">Edit</button><button onclick="delEvent('${v.id}')">Delete</button></div>`).join('') || '<p>No events yet.</p>');
};
async function saveEvent() {
  const v = id => $(id).value.trim();
  if (!v('et') || !v('ed')) return alert('Enter a title and date.');
  const row = { title: v('et'), event_date: v('ed'), start_time: v('es') || null, end_time: v('ee') || null };
  const r = ok(await (editEvent ? db.from('calendar_events').update(row).eq('id', editEvent) : db.from('calendar_events').insert(row)));
  if (!r.error) { editEvent = null; loadExtra(); }
}
async function delEvent(id) { if (confirm('Delete this event?')) { ok(await db.from('calendar_events').delete().eq('id', id)); loadExtra(); } }
const fields = { full_name: 'Full name', institution: 'Institution', department: 'Department', academic_year: 'Academic year' };
pages.Profile = () => {
  ensure();
  return `<h1>Profile</h1><div class="card"><p>${esc(user.email)}</p>${Object.entries(fields).map(([k, l]) =>
    `<p><label>${l}<br><input id="p_${k}" style="width:100%" value="${esc(profile[k])}"></label></p>`).join('')}<button class="pri" onclick="saveProfile()">Save profile</button></div>`;
};
async function saveProfile() {
  const row = { id: user.id, email: user.email };
  for (const k in fields) row[k] = $('p_' + k).value.trim() || null;
  if (!ok(await db.from('profiles').upsert(row)).error) { alert('Profile saved.'); loadExtra(); }
}

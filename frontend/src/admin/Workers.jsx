import { useState } from 'react';
import { useAdminData } from '../lib/useAdminData';
import { apiPost, apiPut, apiDelete } from '../lib/api';

const inputCls =
  'w-full min-h-[42px] px-3 rounded-xl bg-white text-slate-900 border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400';
const labelCls = 'block text-xs font-semibold text-muted mb-1.5';

export default function Workers() {
  const { data: workers, setData, loading } = useAdminData('/workers', []);
  const [form, setForm] = useState(null);

  function addNew() {
    setForm({ id: '', name: '', username: '', password: '', role: 'worker' });
  }
  function edit(w) {
    setForm({ ...w, password: '' });
  }
  async function save() {
    if (!form.name || !form.username) return;
    try {
      if (form.id) {
        const payload = { name: form.name, username: form.username, role: form.role };
        if (form.password) payload.password = form.password;
        const res = await apiPut(`/workers/${form.id}`, payload);
        setData((prev) => prev.map((x) => (x.id === form.id ? res.user : x)));
      } else {
        const res = await apiPost('/workers', {
          name: form.name,
          username: form.username,
          password: form.password,
          role: form.role,
        });
        setData((prev) => [...prev, res.user]);
      }
      setForm(null);
    } catch (err) {
      alert(err.message || 'Could not save worker.');
    }
  }
  async function remove(id) {
    try {
      await apiDelete(`/workers/${id}`);
      setData((prev) => prev.filter((x) => x.id !== id));
    } catch (err) {
      alert(err.message || 'Could not delete worker.');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">Workers</h1>
          <p className="text-muted text-sm mt-1">Staff accounts and roles</p>
        </div>
        {!form && (
          <button onClick={addNew} className="px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:brightness-110">
            + Add Worker
          </button>
        )}
      </div>

      {form && (
        <div className="bg-surface border border-white/10 rounded-2xl p-5 mb-6 space-y-3">
          <h2 className="font-display font-bold text-white">{form.id ? 'Edit Worker' : 'New Worker'}</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Full Name</label>
              <input className={inputCls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>Username</label>
              <input className={inputCls} value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Password {form.id ? '(leave blank to keep)' : ''}</label>
              <input type="password" className={inputCls} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>Role</label>
              <select className={inputCls} value={form.role} disabled={form.role === 'admin'} onChange={(e) => setForm({ ...form, role: e.target.value })}>
                <option value="worker">Worker (customer-facing)</option>
                <option value="admin">Admin (full control)</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2.5 rounded-xl bg-accent text-bg text-sm font-bold">Save</button>
            <button onClick={() => setForm(null)} className="px-4 py-2.5 rounded-xl bg-white/5 text-muted text-sm font-semibold">Cancel</button>
          </div>
        </div>
      )}

      {loading ? (
        <div className="bg-surface border border-white/10 rounded-2xl p-10 text-center text-muted">
          Loading…
        </div>
      ) : workers.length === 0 ? (
        <div className="bg-surface border border-white/10 rounded-2xl p-10 text-center text-muted">
          No workers yet.
        </div>
      ) : (
      <div className="space-y-3">
        {workers.map((w) => (
          <div key={w.id} className="bg-surface border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/15 text-primary-light grid place-items-center font-bold">
                {w.name ? w.name[0].toUpperCase() : '?'}
              </div>
              <div>
                <div className="font-semibold text-white">{w.name}</div>
                <div className="text-muted text-xs">@{w.username}</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full ${
                  w.role === 'admin' ? 'bg-gold/15 text-gold' : 'bg-accent/10 text-accent'
                }`}
              >
                {w.role}
              </span>
              <button onClick={() => edit(w)} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary/10 text-primary-light hover:bg-primary/20">Edit</button>
              {w.role !== 'admin' && (
                <button onClick={() => remove(w.id)} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20">Delete</button>
              )}
            </div>
          </div>
        ))}
      </div>
      )}
    </div>
  );
}

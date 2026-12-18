import { useState } from 'react';
import { PROJECTS } from '../lib/constants';
import { useAdminData } from '../lib/useAdminData';
import { apiPost, apiPut, apiDelete } from '../lib/api';

const inputCls =
  'w-full min-h-[42px] px-3 rounded-xl bg-white text-slate-900 border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400';
const labelCls = 'block text-xs font-semibold text-muted mb-1.5';

const blank = {
  slug: '',
  title: '',
  type: '',
  status: 'live',
  description: '',
  preview: '',
  previewClass: 'preview-blue',
  screens: '',
};

export default function PortfolioManager() {
  const { data: projects, setData, offline } = useAdminData('/portfolio', PROJECTS);
  const [form, setForm] = useState(null);

  function edit(p) {
    setForm({ ...p, screens: p.screens.map((s) => `${s.label}|${s.src}`).join('\n') });
  }
  function addNew() {
    setForm({ ...blank });
  }
  async function save() {
    const p = {
      ...form,
      slug: form.slug || form.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      screens: (form.screens || '')
        .split('\n')
        .map((l) => {
          const [label, src] = l.split('|');
          return { label: (label || '').trim(), src: (src || '').trim() };
        })
        .filter((s) => s.label && s.src),
    };
    try {
      if (form.id) {
        const res = await apiPut(`/portfolio/${form.id}`, p);
        setData((prev) => prev.map((x) => (x.id === form.id ? res.project : x)));
      } else {
        const res = await apiPost('/portfolio', p);
        setData((prev) => [...prev, res.project]);
      }
      setForm(null);
    } catch (err) {
      alert(err.message || 'Could not save project.');
    }
  }
  async function remove(p) {
    if (p.id) {
      try {
        await apiDelete(`/portfolio/${p.id}`);
      } catch (err) {
        alert(err.message || 'Could not delete project.');
        return;
      }
    }
    setData((prev) => prev.filter((x) => (p.id ? x.id !== p.id : x.slug !== p.slug)));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">Portfolio</h1>
          <p className="text-muted text-sm mt-1">Manage your projects</p>
        </div>
        {!form && (
          <button
            onClick={addNew}
            className="px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-bold hover:brightness-110"
          >
            + Add Project
          </button>
        )}
      </div>

      {offline && (
        <div className="mb-4 text-xs text-gold bg-gold/10 border border-gold/20 rounded-lg px-3 py-2">
          Editing sample data — connect the backend to persist changes.
        </div>
      )}

      {form && (
        <div className="bg-surface border border-white/10 rounded-2xl p-5 mb-6 space-y-3">
          <h2 className="font-display font-bold text-white">
            {form.slug ? 'Edit Project' : 'New Project'}
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Title</label>
              <input className={inputCls} value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
            </div>
            <div>
              <label className={labelCls}>Type</label>
              <input className={inputCls} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Status</label>
            <select className={inputCls} value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
              <option value="live">Live</option>
              <option value="progress">In Development</option>
            </select>
          </div>
          <div>
            <label className={labelCls}>Description</label>
            <textarea className={`${inputCls} min-h-[80px]`} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Preview Image URL</label>
            <input className={inputCls} value={form.preview} onChange={(e) => setForm({ ...form, preview: e.target.value })} />
          </div>
          <div>
            <label className={labelCls}>Screens (one per line: Label|URL)</label>
            <textarea
              className={`${inputCls} min-h-[90px]`}
              value={form.screens}
              onChange={(e) => setForm({ ...form, screens: e.target.value })}
              placeholder={'Rooms|images/portfolio/x.png\nReports|images/portfolio/y.png'}
            />
          </div>
          <div className="flex gap-2">
            <button onClick={save} className="px-4 py-2.5 rounded-xl bg-accent text-bg text-sm font-bold">Save</button>
            <button onClick={() => setForm(null)} className="px-4 py-2.5 rounded-xl bg-white/5 text-muted text-sm font-semibold">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p.slug} className="bg-surface border border-white/10 rounded-2xl overflow-hidden">
            {p.preview && (
              <img src={p.preview} alt={p.title} className="w-full h-32 object-cover object-top" />
            )}
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-semibold text-white">{p.title}</h3>
                <span className="text-[10px] uppercase tracking-wide px-2 py-0.5 rounded-full bg-primary/10 text-primary-light">
                  {p.type}
                </span>
              </div>
              <p className="text-muted text-xs mt-2 line-clamp-2">{p.description}</p>
              <div className="flex gap-2 mt-3">
                <button onClick={() => edit(p)} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary/10 text-primary-light hover:bg-primary/20">Edit</button>
                <button onClick={() => remove(p)} className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

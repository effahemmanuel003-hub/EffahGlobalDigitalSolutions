import { useState } from 'react';
import { SERVICES, VALUES, PROCESS_STEPS } from '../lib/constants';
import { apiPut } from '../lib/api';

const inputCls =
  'w-full min-h-[42px] px-3 rounded-xl bg-white text-slate-900 border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400';
const labelCls = 'block text-xs font-semibold text-muted mb-1.5';

const TABS = [
  { key: 'services', label: 'Services' },
  { key: 'values', label: 'Values' },
  { key: 'process', label: 'Process' },
];

export default function ContentManager() {
  const [tab, setTab] = useState('services');
  const [services, setServices] = useState(SERVICES);
  const [values, setValues] = useState(VALUES);
  const [process, setProcess] = useState(PROCESS_STEPS);
  const [saved, setSaved] = useState(false);

  const patch = (setList) => (i, p) => setList((prev) => prev.map((x, idx) => (idx === i ? { ...x, ...p } : x)));
  const remove = (setList) => (i) => setList((prev) => prev.filter((_, idx) => idx !== i));

  async function markSaved() {
    try {
      await apiPut('/content', { services, values, process });
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      alert(err.message || 'Could not save content.');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">Site Content</h1>
          <p className="text-muted text-sm mt-1">Edit services, values and process steps</p>
        </div>
        <button onClick={markSaved} className="px-4 py-2.5 rounded-xl bg-accent text-bg text-sm font-bold">
          {saved ? '✓ Saved' : 'Save Changes'}
        </button>
      </div>

      <div className="flex gap-2 mb-5 flex-wrap">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold ${
              tab === t.key
                ? 'bg-primary/15 text-white border border-primary/20'
                : 'bg-surface text-muted border border-white/10'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'services' && (
        <div className="space-y-3">
          {services.map((s, i) => (
            <div key={i} className="bg-surface border border-white/10 rounded-2xl p-4 space-y-2">
              <input
                className={inputCls}
                value={s.title}
                onChange={(e) => patch(setServices)(i, { title: e.target.value })}
              />
              <textarea
                className={`${inputCls} min-h-[70px]`}
                value={s.description}
                onChange={(e) => patch(setServices)(i, { description: e.target.value })}
              />
              <button onClick={() => remove(setServices)(i)} className="text-xs text-red-400">
                Remove
              </button>
            </div>
          ))}
          <button
            onClick={() =>
              setServices((p) => [
                ...p,
                { icon: '✦', title: 'New Service', description: '', linkText: 'Learn More' },
              ])
            }
            className="text-sm font-semibold text-primary-light hover:text-white"
          >
            + Add service
          </button>
        </div>
      )}

      {tab === 'values' && (
        <div className="space-y-3">
          {values.map((v, i) => (
            <div key={i} className="bg-surface border border-white/10 rounded-2xl p-4 space-y-2">
              <input
                className={inputCls}
                value={v.title}
                onChange={(e) => patch(setValues)(i, { title: e.target.value })}
              />
              <input
                className={inputCls}
                value={v.description}
                onChange={(e) => patch(setValues)(i, { description: e.target.value })}
              />
              <button onClick={() => remove(setValues)(i)} className="text-xs text-red-400">
                Remove
              </button>
            </div>
          ))}
          <button
            onClick={() => setValues((p) => [...p, { symbol: '✦', title: 'New Value', description: '' }])}
            className="text-sm font-semibold text-primary-light hover:text-white"
          >
            + Add value
          </button>
        </div>
      )}

      {tab === 'process' && (
        <div className="space-y-3">
          {process.map((p, i) => (
            <div key={i} className="bg-surface border border-white/10 rounded-2xl p-4 space-y-2">
              <input
                className={inputCls}
                value={p.title}
                onChange={(e) => patch(setProcess)(i, { title: e.target.value })}
              />
              <textarea
                className={`${inputCls} min-h-[70px]`}
                value={p.description}
                onChange={(e) => patch(setProcess)(i, { description: e.target.value })}
              />
              <button onClick={() => remove(setProcess)(i)} className="text-xs text-red-400">
                Remove
              </button>
            </div>
          ))}
          <button
            onClick={() =>
              setProcess((p) => [...p, { number: String(p.length + 1).padStart(2, '0'), title: 'New Step', description: '' }])
            }
            className="text-sm font-semibold text-primary-light hover:text-white"
          >
            + Add step
          </button>
        </div>
      )}
    </div>
  );
}

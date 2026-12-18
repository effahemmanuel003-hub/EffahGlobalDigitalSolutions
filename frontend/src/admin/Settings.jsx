import { useState } from 'react';
import { BUSINESS } from '../lib/constants';
import { apiPut } from '../lib/api';

const inputCls =
  'w-full min-h-[44px] px-3 rounded-xl bg-white text-slate-900 border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400';
const labelCls = 'block text-xs font-semibold text-muted mb-1.5';
const sectionCls = 'bg-surface border border-white/10 rounded-2xl p-5 mb-5';

export default function Settings() {
  const [form, setForm] = useState({
    ...BUSINESS,
    printerWidth: 80,
    defaultTax: 0,
    receiptFooter: 'Thank you for your business!',
    notifyEmail: 'effahemmanuel003@gmail.com',
    whatsappNotifyEnabled: true,
  });
  const [saved, setSaved] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }
  async function save() {
    try {
      await apiPut('/settings', form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      alert(err.message || 'Could not save settings.');
    }
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">Settings</h1>
          <p className="text-muted text-sm mt-1">Business info, receipts and notifications</p>
        </div>
        <button onClick={save} className="px-4 py-2.5 rounded-xl bg-accent text-bg text-sm font-bold">
          {saved ? '✓ Saved' : 'Save Settings'}
        </button>
      </div>

      <div className={sectionCls}>
        <h2 className="font-display font-bold text-white mb-4">Business Information</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>Brand Name</label>
            <input className={inputCls} value={form.brandName} onChange={(e) => update('brandName', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Tagline</label>
            <input className={inputCls} value={form.brandTagline} onChange={(e) => update('brandTagline', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Owner Full Name</label>
            <input className={inputCls} value={form.fullName} onChange={(e) => update('fullName', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>DBA (Doing Business As)</label>
            <input className={inputCls} value={form.dba} onChange={(e) => update('dba', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Address</label>
            <input className={inputCls} value={form.address} onChange={(e) => update('address', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Location</label>
            <input className={inputCls} value={form.location} onChange={(e) => update('location', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Phone</label>
            <input className={inputCls} value={form.phone} onChange={(e) => update('phone', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>WhatsApp Number</label>
            <input className={inputCls} value={form.whatsapp} onChange={(e) => update('whatsapp', e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Email</label>
            <input className={inputCls} value={form.email} onChange={(e) => update('email', e.target.value)} />
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h2 className="font-display font-bold text-white mb-4">Receipt Configuration</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <div>
            <label className={labelCls}>Printer Width (mm)</label>
            <input className={inputCls} type="number" value={form.printerWidth} onChange={(e) => update('printerWidth', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Default Tax (%)</label>
            <input className={inputCls} type="number" step="0.1" value={form.defaultTax} onChange={(e) => update('defaultTax', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Receipt Footer</label>
            <input className={inputCls} value={form.receiptFooter} onChange={(e) => update('receiptFooter', e.target.value)} />
          </div>
        </div>
      </div>

      <div className={sectionCls}>
        <h2 className="font-display font-bold text-white mb-4">Notifications</h2>
        <div className="space-y-3">
          <div>
            <label className={labelCls}>Notification Email (Resend)</label>
            <input className={inputCls} value={form.notifyEmail} onChange={(e) => update('notifyEmail', e.target.value)} />
            <p className="text-muted text-xs mt-1">New inquiries are emailed here via Resend.</p>
          </div>
          <label className="flex items-center gap-2 text-sm text-text cursor-pointer">
            <input
              type="checkbox"
              checked={form.whatsappNotifyEnabled}
              onChange={(e) => update('whatsappNotifyEnabled', e.target.checked)}
              className="w-4 h-4 accent-[#22d3a6]"
            />
            Send WhatsApp notifications (TextMeBot)
          </label>
        </div>
      </div>
    </div>
  );
}

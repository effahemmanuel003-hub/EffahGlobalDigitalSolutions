import { useState, useMemo } from 'react';
import { BUSINESS } from '../lib/constants';
import { apiPost } from '../lib/api';
import {
  formatCurrency,
  formatDateTime,
  genReceiptNumber,
  calcServiceTotals,
  buildReceiptHtml,
  buildReceiptText,
  printHtml,
  sendWhatsApp,
} from '../lib/receipt';

const inputCls =
  'w-full min-h-[44px] px-3 rounded-xl bg-white text-slate-900 border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400';
const labelCls = 'block text-xs font-semibold text-muted mb-1.5';
const emptyService = { name: '', price: '' };

export default function ReceiptGenerator() {
  const [number, setNumber] = useState(genReceiptNumber());
  const [date] = useState(formatDateTime());
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [services, setServices] = useState([{ ...emptyService }]);
  const [discount, setDiscount] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [paid, setPaid] = useState('');
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState(false);

  const totals = useMemo(
    () => calcServiceTotals(services, Number(discount), Number(taxRate)),
    [services, discount, taxRate]
  );
  const change = paid !== '' ? Math.max(0, Number(paid) - totals.total) : '';

  const updateService = (i, f, v) =>
    setServices((p) => p.map((s, x) => (x === i ? { ...s, [f]: v } : s)));
  const addService = () => setServices((p) => [...p, { ...emptyService }]);
  const removeService = (i) => setServices((p) => p.filter((_, x) => x !== i));

  const html = buildReceiptHtml({
    number,
    date,
    customerName,
    customerPhone,
    services,
    discount: Number(discount),
    taxRate: Number(taxRate),
    paid: paid === '' ? null : Number(paid),
    change: change === '' ? null : change,
    notes,
    business: BUSINESS,
  });

  const text = buildReceiptText({
    number,
    date,
    customerName,
    customerPhone,
    services,
    discount: Number(discount),
    taxRate: Number(taxRate),
    paid: paid === '' ? null : Number(paid),
    change: change === '' ? null : change,
    notes,
    business: BUSINESS,
  });

  function handleWhatsApp() {
    sendWhatsApp(customerPhone, text);
  }

  async function handleSave() {
    try {
      await apiPost('/documents', {
        kind: 'receipt',
        number,
        data: { html, text, phone: customerPhone },
      });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      alert('Could not save — check the backend connection.');
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">New Receipt</h1>
          <p className="text-muted text-sm mt-1">80mm thermal receipt · Xprinter XP-80</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => printHtml(html, `Receipt ${number}`)}
            className="px-4 py-2.5 rounded-xl bg-accent text-bg text-sm font-bold hover:brightness-110 transition"
          >
            🖨 Print
          </button>
          <button
            onClick={handleWhatsApp}
            className="px-4 py-2.5 rounded-xl bg-[#168b65] text-white text-sm font-bold hover:bg-[#117650] transition"
          >
            ✆ Send on WhatsApp
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2.5 rounded-xl bg-white/10 text-white border border-white/15 text-sm font-bold hover:bg-white/15 transition"
          >
            {saved ? '✓ Saved' : '💾 Save'}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="bg-surface border border-white/10 rounded-2xl p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Receipt #</label>
              <input className={inputCls} value={number} onChange={(e) => setNumber(e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Date</label>
              <input className={inputCls} value={date} readOnly />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={labelCls}>Customer Name</label>
              <input
                className={inputCls}
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Walk-in customer"
              />
            </div>
            <div>
              <label className={labelCls}>Phone</label>
              <input
                className={inputCls}
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="Optional"
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Services</label>
            <div className="space-y-2">
              {services.map((s, i) => (
                <div key={i} className="border border-white/10 rounded-xl p-2 space-y-2">
                  <input
                    className={inputCls}
                    placeholder="Service (e.g. Website Design)"
                    value={s.name}
                    onChange={(e) => updateService(i, 'name', e.target.value)}
                  />
                  <div className="flex gap-2">
                    <input
                      className={`${inputCls} flex-1`}
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="Price (GH₵)"
                      value={s.price}
                      onChange={(e) => updateService(i, 'price', e.target.value)}
                    />
                    <button
                      onClick={() => removeService(i)}
                      className="w-11 shrink-0 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20"
                      title="Remove"
                    >
                      ✕
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button
              onClick={addService}
              className="mt-2 text-xs font-semibold text-primary-light hover:text-white"
            >
              + Add service
            </button>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className={labelCls}>Discount (₵)</label>
              <input
                className={inputCls}
                type="number"
                min="0"
                step="0.01"
                value={discount}
                onChange={(e) => setDiscount(e.target.value)}
              />
            </div>
            <div>
              <label className={labelCls}>Tax %</label>
              <input
                className={inputCls}
                type="number"
                min="0"
                step="0.1"
                value={taxRate}
                onChange={(e) => setTaxRate(e.target.value)}
              />
            </div>
            <div>
              <label className={labelCls}>Amount Paid</label>
              <input
                className={inputCls}
                type="number"
                min="0"
                step="0.01"
                value={paid}
                onChange={(e) => setPaid(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Notes</label>
            <textarea
              className={`${inputCls} min-h-[70px] resize-y`}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional note"
            />
          </div>

          <div className="bg-bg rounded-xl p-4 text-sm space-y-1">
            <div className="flex justify-between text-muted">
              <span>Subtotal</span>
              <span className="text-text">{formatCurrency(totals.subtotal)}</span>
            </div>
            {totals.tax > 0 && (
              <div className="flex justify-between text-muted">
                <span>Tax ({Number(taxRate) || 0}%)</span>
                <span className="text-text">{formatCurrency(totals.tax)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-white text-base pt-1 border-t border-white/10">
              <span>Total</span>
              <span>{formatCurrency(totals.total)}</span>
            </div>
            {change !== '' && (
              <div className="flex justify-between text-accent">
                <span>Change</span>
                <span>{formatCurrency(change)}</span>
              </div>
            )}
          </div>
        </div>

        <div className="bg-surface border border-white/10 rounded-2xl p-5">
          <div className="text-sm font-semibold text-muted mb-3">Preview (80mm)</div>
          <div className="receipt-preview" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </div>
  );
}

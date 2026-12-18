import { useState, useMemo } from 'react';
import { BUSINESS } from '../lib/constants';
import { apiPost } from '../lib/api';
import {
  formatCurrency,
  formatDateTime,
  genReceiptNumber,
  calcTotals,
  buildPersonalReceiptHtml,
  buildPersonalReceiptText,
  printHtml,
  sendWhatsApp,
} from '../lib/receipt';

const inputCls =
  'w-full min-h-[44px] px-3 rounded-xl bg-white text-slate-900 border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400';
const labelCls = 'block text-xs font-semibold text-muted mb-1.5';
const emptyItem = { name: '', qty: 1, price: '' };

export default function PersonalReceipt() {
  const [number, setNumber] = useState(genReceiptNumber());
  const [date] = useState(formatDateTime());
  const [title, setTitle] = useState('SALES RECEIPT');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [items, setItems] = useState([{ ...emptyItem }]);
  const [showQty, setShowQty] = useState(true);
  const [itemLabel, setItemLabel] = useState('ITEM');
  const [qtyLabel, setQtyLabel] = useState('QTY');
  const [amountLabel, setAmountLabel] = useState('AMOUNT');
  const [totalLabel, setTotalLabel] = useState('TOTAL');
  const [discount, setDiscount] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [paid, setPaid] = useState('');
  const [notes, setNotes] = useState('');
  const [saved, setSaved] = useState(false);

  const totals = useMemo(
    () => calcTotals(items, Number(discount), Number(taxRate)),
    [items, discount, taxRate]
  );
  const change = paid !== '' ? Math.max(0, Number(paid) - totals.total) : '';

  const updateItem = (i, f, v) =>
    setItems((p) => p.map((it, x) => (x === i ? { ...it, [f]: v } : it)));
  const addItem = () => setItems((p) => [...p, { ...emptyItem }]);
  const removeItem = (i) => setItems((p) => p.filter((_, x) => x !== i));

  const data = {
    number,
    date,
    title,
    customerName,
    customerPhone,
    items,
    showQty,
    itemLabel,
    qtyLabel,
    amountLabel,
    totalLabel,
    discount: Number(discount),
    taxRate: Number(taxRate),
    paid: paid === '' ? null : Number(paid),
    change: change === '' ? null : change,
    notes,
    business: BUSINESS,
  };

  const html = buildPersonalReceiptHtml(data);
  const text = buildPersonalReceiptText(data);

  function handleWhatsApp() {
    sendWhatsApp(customerPhone, text);
  }

  async function handleSave() {
    try {
      await apiPost('/documents', {
        kind: 'personal',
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
          <h1 className="font-display text-2xl font-extrabold text-white">Personal Receipt</h1>
          <p className="text-muted text-sm mt-1">Customizable 80mm receipt for any sale</p>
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
        <div className="space-y-4">
          <div className="bg-surface border border-white/10 rounded-2xl p-5 space-y-3">
            <h2 className="font-display font-bold text-white">Design Layout</h2>
            <div>
              <label className={labelCls}>Receipt Title</label>
              <input className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <label className="flex items-center gap-2 text-sm text-text cursor-pointer">
              <input
                type="checkbox"
                checked={showQty}
                onChange={(e) => setShowQty(e.target.checked)}
                className="w-4 h-4 accent-[#22d3a6]"
              />
              Show quantity column
            </label>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={labelCls}>Item column</label>
                <input className={inputCls} value={itemLabel} onChange={(e) => setItemLabel(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Qty column</label>
                <input className={inputCls} value={qtyLabel} onChange={(e) => setQtyLabel(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Amount column</label>
                <input className={inputCls} value={amountLabel} onChange={(e) => setAmountLabel(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Total label</label>
                <input className={inputCls} value={totalLabel} onChange={(e) => setTotalLabel(e.target.value)} />
              </div>
            </div>
          </div>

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
                <input className={inputCls} value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Walk-in customer" />
              </div>
              <div>
                <label className={labelCls}>Phone</label>
                <input className={inputCls} value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="For WhatsApp" />
              </div>
            </div>

            <div>
              <label className={labelCls}>{itemLabel || 'Items'}</label>
              <div className="space-y-2">
                {items.map((it, i) => (
                  <div key={i} className="border border-white/10 rounded-xl p-2 space-y-2">
                    <input
                      className={inputCls}
                      placeholder="Item"
                      value={it.name}
                      onChange={(e) => updateItem(i, 'name', e.target.value)}
                    />
                    <div className="flex gap-2">
                      {showQty && (
                        <input
                          className={`${inputCls} w-20 text-center`}
                          type="number"
                          min="1"
                          placeholder="Qty"
                          value={it.qty}
                          onChange={(e) => updateItem(i, 'qty', e.target.value)}
                        />
                      )}
                      <input
                        className={`${inputCls} flex-1`}
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="Price (GH₵)"
                        value={it.price}
                        onChange={(e) => updateItem(i, 'price', e.target.value)}
                      />
                      <button
                        onClick={() => removeItem(i)}
                        className="w-11 shrink-0 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20"
                        title="Remove"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={addItem} className="mt-2 text-xs font-semibold text-primary-light hover:text-white">
                + Add item
              </button>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className={labelCls}>Discount (₵)</label>
                <input className={inputCls} type="number" min="0" step="0.01" value={discount} onChange={(e) => setDiscount(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Tax %</label>
                <input className={inputCls} type="number" min="0" step="0.1" value={taxRate} onChange={(e) => setTaxRate(e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Amount Paid</label>
                <input className={inputCls} type="number" min="0" step="0.01" value={paid} onChange={(e) => setPaid(e.target.value)} />
              </div>
            </div>

            <div>
              <label className={labelCls}>Notes</label>
              <textarea className={`${inputCls} min-h-[70px] resize-y`} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Optional note" />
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
                <span>{totalLabel || 'Total'}</span>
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
        </div>

        <div className="bg-surface border border-white/10 rounded-2xl p-5">
          <div className="text-sm font-semibold text-muted mb-3">Preview (80mm)</div>
          <div className="receipt-preview" dangerouslySetInnerHTML={{ __html: html }} />
        </div>
      </div>
    </div>
  );
}


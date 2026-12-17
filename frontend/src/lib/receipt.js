import { BUSINESS } from './constants';

export function formatCurrency(amount) {
  const n = Number(amount || 0);
  return `GH₵${n.toFixed(2)}`;
}

export function formatDateTime(d = new Date()) {
  const pad = (x) => String(x).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(
    d.getHours()
  )}:${pad(d.getMinutes())}`;
}

export function genReceiptNumber(prefix = 'RCT') {
  const d = new Date();
  const stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(
    d.getDate()
  ).padStart(2, '0')}`;
  const rand = String(Math.floor(1000 + Math.random() * 9000));
  return `${prefix}-${stamp}-${rand}`;
}

export function calcTotals(items, discount = 0, taxRate = 0) {
  const subtotal = items.reduce(
    (sum, it) => sum + Number(it.qty || 0) * Number(it.price || 0),
    0
  );
  const discountAmount = Number(discount || 0);
  const taxable = Math.max(0, subtotal - discountAmount);
  const tax = taxable * (Number(taxRate || 0) / 100);
  const total = taxable + tax;
  return { subtotal, discountAmount, tax, total };
}

function esc(s) {
  return String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])
  );
}

function itemRows(items) {
  return items
    .filter((it) => it.name && Number(it.qty) > 0)
    .map((it) => {
      const lineTotal = Number(it.qty) * Number(it.price);
      return `<tr><td>${esc(it.name)}</td><td class="r">${it.qty}</td><td class="r">${formatCurrency(
        it.price
      )}</td><td class="r">${formatCurrency(lineTotal)}</td></tr>`;
    })
    .join('');
}

function headerHtml(b) {
  return `<div class="center"><h2>${esc(b.dba || b.brandName)}</h2><div class="small">${esc(
    b.fullName || ''
  )}</div><div class="small">${esc(b.address || '')}</div><div class="small">Tel: ${esc(
    b.phone || ''
  )}</div>${b.email ? `<div class="small">${esc(b.email)}</div>` : ''}</div><div class="divider"></div>`;
}

export function buildReceiptHtml({
  number,
  date,
  customerName,
  customerPhone,
  items,
  discount = 0,
  taxRate = 0,
  paid,
  change,
  notes,
  business,
}) {
  const b = business || BUSINESS;
  const totals = calcTotals(items, discount, taxRate);
  return `${headerHtml(b)}
    <div><b>Receipt:</b> ${esc(number)}</div>
    <div><b>Date:</b> ${esc(date)}</div>
    ${customerName ? `<div><b>Customer:</b> ${esc(customerName)}</div>` : ''}
    ${customerPhone ? `<div><b>Phone:</b> ${esc(customerPhone)}</div>` : ''}
    <div class="divider"></div>
    <table><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Price</th><th class="r">Total</th></tr></thead><tbody>${itemRows(
      items
    )}</tbody></table>
    <div class="divider"></div>
    <div><span>Subtotal:</span><span class="r">${formatCurrency(totals.subtotal)}</span></div>
    ${discount ? `<div><span>Discount:</span><span class="r">-${formatCurrency(discount)}</span></div>` : ''}
    ${taxRate ? `<div><span>Tax (${taxRate}%):</span><span class="r">${formatCurrency(totals.tax)}</span></div>` : ''}
    <div class="divider"></div>
    <div class="big"><span>TOTAL:</span><span class="r">${formatCurrency(totals.total)}</span></div>
    ${paid != null && paid !== '' ? `<div><span>Paid:</span><span class="r">${formatCurrency(paid)}</span></div>` : ''}
    ${change != null && change !== '' ? `<div><span>Change:</span><span class="r">${formatCurrency(change)}</span></div>` : ''}
    ${notes ? `<div class="divider"></div><div class="small">${esc(notes)}</div>` : ''}
    <div class="divider"></div>
    <div class="center small">Thank you for your business!</div>
    <div class="center small">${esc(b.brandName || '')} — Digital Solutions</div>`;
}

export function buildQuoteHtml({
  number,
  date,
  validUntil,
  customerName,
  customerPhone,
  items,
  discount = 0,
  taxRate = 0,
  notes,
  business,
}) {
  const b = business || BUSINESS;
  const totals = calcTotals(items, discount, taxRate);
  return `${headerHtml(b)}
    <div class="center big">QUOTATION</div>
    <div class="divider"></div>
    <div><b>Quote:</b> ${esc(number)}</div>
    <div><b>Date:</b> ${esc(date)}</div>
    ${validUntil ? `<div><b>Valid until:</b> ${esc(validUntil)}</div>` : ''}
    ${customerName ? `<div><b>Customer:</b> ${esc(customerName)}</div>` : ''}
    ${customerPhone ? `<div><b>Phone:</b> ${esc(customerPhone)}</div>` : ''}
    <div class="divider"></div>
    <table><thead><tr><th>Item</th><th class="r">Qty</th><th class="r">Price</th><th class="r">Total</th></tr></thead><tbody>${itemRows(
      items
    )}</tbody></table>
    <div class="divider"></div>
    <div><span>Subtotal:</span><span class="r">${formatCurrency(totals.subtotal)}</span></div>
    ${discount ? `<div><span>Discount:</span><span class="r">-${formatCurrency(discount)}</span></div>` : ''}
    ${taxRate ? `<div><span>Tax (${taxRate}%):</span><span class="r">${formatCurrency(totals.tax)}</span></div>` : ''}
    <div class="divider"></div>
    <div class="big"><span>TOTAL:</span><span class="r">${formatCurrency(totals.total)}</span></div>
    ${notes ? `<div class="divider"></div><div class="small">${esc(notes)}</div>` : ''}
    <div class="divider"></div>
    <div class="center small">This quote is valid for the period shown above.</div>
    <div class="center small">Thank you for choosing ${esc(b.brandName || '')}.</div>`;
}

export function printHtml(html, title = 'Print') {
  const win = window.open('', '_blank', 'width=340,height=640');
  if (!win) {
    alert('Please allow pop-ups to print.');
    return false;
  }
  win.document.write(`<!DOCTYPE html><html><head><meta charset="utf-8"><title>${title}</title><style>
    @page { size: 80mm auto; margin: 0; }
    * { box-sizing: border-box; }
    body { font-family: 'Courier New', Courier, monospace; font-size: 12px; width: 80mm; margin: 0; padding: 10px; color: #000; background: #fff; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 2px 0; vertical-align: top; }
    .r { text-align: right; }
    .center { text-align: center; }
    .divider { border-top: 1px dashed #000; margin: 6px 0; }
    h2 { font-size: 15px; margin: 2px 0; }
    .small { font-size: 10px; }
    .big { font-size: 14px; font-weight: bold; }
  </style></head><body>${html}<script>
    window.onload = function () { window.focus(); window.print(); };
    window.onafterprint = function () { window.close(); };
  <\/script></body></html>`);
  win.document.close();
  return true;
}


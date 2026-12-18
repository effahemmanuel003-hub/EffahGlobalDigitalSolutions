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

export function calcServiceTotals(services, discount = 0, taxRate = 0) {
  const subtotal = services.reduce((sum, s) => sum + Number(s.price || 0), 0);
  const discountAmount = Number(discount || 0);
  const taxable = Math.max(0, subtotal - discountAmount);
  const tax = taxable * (Number(taxRate || 0) / 100);
  const total = taxable + tax;
  return { subtotal, discountAmount, tax, total };
}

function serviceRows(services) {
  return services
    .filter((s) => s.name && Number(s.price) > 0)
    .map(
      (s) =>
        `<div class="row"><span>${esc(s.name)}</span><span>${formatCurrency(s.price)}</span></div>`
    )
    .join('');
}

export function buildReceiptHtml({
  number,
  date,
  customerName,
  customerPhone,
  services,
  discount = 0,
  taxRate = 0,
  paid,
  change,
  notes,
  business,
}) {
  const b = business || BUSINESS;
  const totals = calcServiceTotals(services, discount, taxRate);
  return `
    <div class="center">
      <div class="brand">${esc((b.dba || b.brandName).toUpperCase())}</div>
      <div>DBA: ${esc(b.fullName || '')}</div>
      <div>${esc(b.address || '')}</div>
      <div>${esc(b.location || 'Ghana')}</div>
      <div>Tel: ${esc(b.phone || '')}</div>
      ${b.whatsapp ? `<div>WhatsApp: ${esc(b.whatsapp)}</div>` : ''}
      ${b.email ? `<div>${esc(b.email)}</div>` : ''}
      <div class="title">OFFICIAL SALES RECEIPT</div>
    </div>
    <div class="info">
      <div><b>Rcpt No:</b> ${esc(number)}</div>
      <div><b>Date:</b> ${esc(date)}</div>
      <div><b>Client:</b> ${esc(customerName || 'Walk-in')}</div>
      ${customerPhone ? `<div><b>Phone:</b> ${esc(customerPhone)}</div>` : ''}
    </div>
    <div class="services">${serviceRows(services)}</div>
    <div class="totals">
      <div class="row"><span>SUBTOTAL:</span><span>${formatCurrency(totals.subtotal)}</span></div>
      ${discount ? `<div class="row dim"><span>DISCOUNT:</span><span>-${formatCurrency(discount)}</span></div>` : ''}
      ${taxRate ? `<div class="row dim"><span>TAX (${taxRate}%):</span><span>${formatCurrency(totals.tax)}</span></div>` : ''}
      <div class="row grand"><span>TOTAL:</span><span>${formatCurrency(totals.total)}</span></div>
      ${paid != null && paid !== '' ? `<div class="row"><span>Total Paid:</span><span>${formatCurrency(paid)}</span></div>` : ''}
      ${change != null && change !== '' ? `<div class="row bold"><span>CHANGE:</span><span>${formatCurrency(change)}</span></div>` : ''}
    </div>
    ${notes ? `<div class="notes">${esc(notes)}</div>` : ''}
    <div class="foot center">
      <div class="bold">RETURN POLICY</div>
      <div>Returns accepted within 72 hours with original receipt only.</div>
    </div>
    <div class="center thanks">Thank you for your business!</div>
  `;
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
    body { font-family: 'Courier New', Courier, monospace; font-size: 14px; width: 80mm; margin: 0; padding: 6mm 5mm; color: #000; background: #fff; line-height: 1.5; }
    .center { text-align: center; }
    .brand { font-size: 16px; font-weight: bold; text-transform: uppercase; margin-bottom: 4px; }
    .title { font-size: 14px; font-weight: bold; margin-top: 8px; }
    .info { border-top: 1px dashed #000; border-bottom: 1px dashed #000; padding: 5px 0; margin: 7px 0; }
    .services { padding: 4px 0; }
    .row { display: flex; justify-content: space-between; gap: 8px; }
    .row.dim { color: #555; }
    .row.bold { font-weight: bold; }
    .row.grand { font-size: 15px; font-weight: bold; }
    .totals { border-top: 1px dashed #000; margin-top: 5px; padding-top: 5px; }
    .notes { border-top: 1px dashed #000; margin-top: 5px; padding-top: 5px; font-size: 12px; }
    .foot { border-top: 1px dashed #000; margin-top: 10px; padding-top: 5px; font-size: 12px; }
    .thanks { margin-top: 8px; font-size: 13px; font-weight: bold; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 2px 0; vertical-align: top; }
    .r { text-align: right; }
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


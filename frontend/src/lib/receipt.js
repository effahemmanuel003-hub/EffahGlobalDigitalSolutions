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

export function normalizeWhatsApp(phone) {
  const n = String(phone || '').replace(/\D/g, '');
  if (n.startsWith('233') && n.length === 12) return n;
  if (n.startsWith('0') && n.length === 10) return '233' + n.slice(1);
  if (n.length === 9) return '233' + n;
  return n;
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

export function calcServiceTotals(services, discount = 0, taxRate = 0) {
  const subtotal = services.reduce((sum, s) => sum + Number(s.price || 0), 0);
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

const LOGO_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" width="64" height="64"><defs><linearGradient id="eg-bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#132645"/><stop offset="1" stop-color="#081225"/></linearGradient><linearGradient id="eg-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f8d68a"/><stop offset="1" stop-color="#efb94f"/></linearGradient></defs><rect x="4" y="4" width="120" height="120" rx="30" fill="url(#eg-bg)" stroke="#22406b" stroke-width="2.5"/><path d="M86 18h24v24" fill="none" stroke="#22d3a6" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="86" cy="18" r="3.8" fill="#22d3a6"/><circle cx="110" cy="42" r="3.8" fill="#22d3a6"/><text x="61" y="80" text-anchor="middle" font-family="Arial, sans-serif" font-size="56" font-weight="800" fill="url(#eg-gold)" letter-spacing="-4">EG</text></svg>';

// Header lines (plain text) — real name first, then "Doing Business As", then company.
function headerLines(b) {
  return [
    (b.fullName || '').toUpperCase(),
    'Doing Business As',
    b.dba || b.brandName || '',
    b.address || '',
    b.location || '',
    `Tel: ${b.phone || ''}`,
    b.whatsapp ? `WhatsApp: ${b.whatsapp}` : '',
    b.email || '',
  ].filter((l) => l && l.trim());
}

function headerHtml(b) {
  const html = headerLines(b)
    .map((l, i) => {
      if (i === 0) return `<div class="name">${esc(l)}</div>`;
      if (i === 2) return `<div class="co">${esc(l)}</div>`;
      return `<div>${esc(l)}</div>`;
    })
    .join('');
  return `<div class="center logo">${LOGO_SVG}</div><div class="center">${html}</div>`;
}

function footerHtml() {
  return '<div class="center thanks">Thank you for choosing Effah Global Digital Solutions!</div>';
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
  return `${headerHtml(b)}
    <div class="center title">OFFICIAL SALES RECEIPT</div>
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
    ${footerHtml()}`;
}

export function buildQuoteHtml({
  number,
  date,
  validUntil,
  customerName,
  customerPhone,
  services,
  discount = 0,
  taxRate = 0,
  notes,
  business,
}) {
  const b = business || BUSINESS;
  const totals = calcServiceTotals(services, discount, taxRate);
  return `${headerHtml(b)}
    <div class="center title">QUOTATION</div>
    <div class="info">
      <div><b>Quote No:</b> ${esc(number)}</div>
      <div><b>Date:</b> ${esc(date)}</div>
      ${validUntil ? `<div><b>Valid until:</b> ${esc(validUntil)}</div>` : ''}
      <div><b>Client:</b> ${esc(customerName || '')}</div>
      ${customerPhone ? `<div><b>Phone:</b> ${esc(customerPhone)}</div>` : ''}
    </div>
    <div class="services">${serviceRows(services)}</div>
    <div class="totals">
      <div class="row"><span>SUBTOTAL:</span><span>${formatCurrency(totals.subtotal)}</span></div>
      ${discount ? `<div class="row dim"><span>DISCOUNT:</span><span>-${formatCurrency(discount)}</span></div>` : ''}
      ${taxRate ? `<div class="row dim"><span>TAX (${taxRate}%):</span><span>${formatCurrency(totals.tax)}</span></div>` : ''}
      <div class="row grand"><span>TOTAL:</span><span>${formatCurrency(totals.total)}</span></div>
    </div>
    ${notes ? `<div class="notes">${esc(notes)}</div>` : ''}
    ${footerHtml()}`;
}

export function buildPersonalReceiptHtml({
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
  discount = 0,
  taxRate = 0,
  paid,
  change,
  notes,
  business,
}) {
  const b = business || BUSINESS;
  const totals = calcTotals(items, discount, taxRate);
  const itemCol = esc(itemLabel || 'ITEM');
  const qtyCol = esc(qtyLabel || 'QTY');
  const amtCol = esc(amountLabel || 'AMOUNT');
  const totLabel = esc(totalLabel || 'TOTAL');
  const thead = showQty
    ? `<thead><tr><th>${itemCol}</th><th class="c">${qtyCol}</th><th class="r">${amtCol}</th></tr></thead>`
    : `<thead><tr><th>${itemCol}</th><th class="r">${amtCol}</th></tr></thead>`;
  const body = items
    .filter((it) => it.name && Number(it.price) > 0)
    .map((it) => {
      const qty = Number(it.qty || 1);
      const lineTotal = qty * Number(it.price);
      const qtyCell = showQty ? `<td class="c">${qty}</td>` : '';
      const nameCell = showQty
        ? `${esc(it.name)} <span class="sub">@ ${formatCurrency(it.price)}</span>`
        : esc(it.name);
      return `<tr><td>${nameCell}</td>${qtyCell}<td class="r">${formatCurrency(lineTotal)}</td></tr>`;
    })
    .join('');
  return `${headerHtml(b)}
    <div class="center title">${esc(title || 'SALES RECEIPT')}</div>
    <div class="info">
      <div><b>Rcpt No:</b> ${esc(number)}</div>
      <div><b>Date:</b> ${esc(date)}</div>
      <div><b>Client:</b> ${esc(customerName || 'Walk-in')}</div>
      ${customerPhone ? `<div><b>Phone:</b> ${esc(customerPhone)}</div>` : ''}
    </div>
    <table>${thead}<tbody>${body}</tbody></table>
    <div class="totals">
      <div class="row"><span>SUBTOTAL:</span><span>${formatCurrency(totals.subtotal)}</span></div>
      ${discount ? `<div class="row dim"><span>DISCOUNT:</span><span>-${formatCurrency(discount)}</span></div>` : ''}
      ${taxRate ? `<div class="row dim"><span>TAX (${taxRate}%):</span><span>${formatCurrency(totals.tax)}</span></div>` : ''}
      <div class="row grand"><span>${totLabel}:</span><span>${formatCurrency(totals.total)}</span></div>
      ${paid != null && paid !== '' ? `<div class="row"><span>Total Paid:</span><span>${formatCurrency(paid)}</span></div>` : ''}
      ${change != null && change !== '' ? `<div class="row bold"><span>CHANGE:</span><span>${formatCurrency(change)}</span></div>` : ''}
    </div>
    ${notes ? `<div class="notes">${esc(notes)}</div>` : ''}
    ${footerHtml()}`;
}

// ===== Plain-text builders (for WhatsApp) =====
function textDoc({ title, number, date, customerName, customerPhone, itemLines, totalLines, notes, business }) {
  const b = business || BUSINESS;
  return [
    ...headerLines(b),
    '',
    title,
    `Rcpt No: ${number}`,
    `Date: ${date}`,
    `Client: ${customerName || 'Walk-in'}`,
    customerPhone ? `Phone: ${customerPhone}` : '',
    '--------------------------------',
    ...itemLines,
    '--------------------------------',
    ...totalLines,
    notes ? notes : '',
    '',
    'Thank you for choosing Effah Global Digital Solutions!',
  ]
    .filter((l) => l !== '')
    .join('\n');
}

export function buildReceiptText({ number, date, customerName, customerPhone, services, discount = 0, taxRate = 0, paid, change, notes, business }) {
  const totals = calcServiceTotals(services, discount, taxRate);
  const itemLines = services
    .filter((s) => s.name && Number(s.price) > 0)
    .map((s) => `${s.name} — ${formatCurrency(s.price)}`);
  const totalLines = [
    `SUBTOTAL: ${formatCurrency(totals.subtotal)}`,
    discount ? `DISCOUNT: -${formatCurrency(discount)}` : '',
    taxRate ? `TAX (${taxRate}%): ${formatCurrency(totals.tax)}` : '',
    `TOTAL: ${formatCurrency(totals.total)}`,
    paid != null && paid !== '' ? `Total Paid: ${formatCurrency(paid)}` : '',
    change != null && change !== '' ? `CHANGE: ${formatCurrency(change)}` : '',
  ].filter(Boolean);
  return textDoc({ title: 'OFFICIAL SALES RECEIPT', number, date, customerName, customerPhone, itemLines, totalLines, notes, business });
}

export function buildQuoteText({ number, date, validUntil, customerName, customerPhone, services, discount = 0, taxRate = 0, notes, business }) {
  const totals = calcServiceTotals(services, discount, taxRate);
  const itemLines = services
    .filter((s) => s.name && Number(s.price) > 0)
    .map((s) => `${s.name} — ${formatCurrency(s.price)}`);
  const totalLines = [
    `SUBTOTAL: ${formatCurrency(totals.subtotal)}`,
    discount ? `DISCOUNT: -${formatCurrency(discount)}` : '',
    `TOTAL: ${formatCurrency(totals.total)}`,
  ].filter(Boolean);
  return textDoc({ title: 'QUOTATION', number, date, customerName, customerPhone, itemLines, totalLines, notes, business });
}

export function buildPersonalReceiptText({ number, date, title, customerName, customerPhone, items, showQty, totalLabel, discount = 0, taxRate = 0, paid, change, notes, business }) {
  const totals = calcTotals(items, discount, taxRate);
  const itemLines = items
    .filter((it) => it.name && Number(it.price) > 0)
    .map((it) => {
      const qty = Number(it.qty || 1);
      const lineTotal = qty * Number(it.price);
      return showQty ? `${it.name} x${qty} — ${formatCurrency(lineTotal)}` : `${it.name} — ${formatCurrency(lineTotal)}`;
    });
  const totalLines = [
    `SUBTOTAL: ${formatCurrency(totals.subtotal)}`,
    discount ? `DISCOUNT: -${formatCurrency(discount)}` : '',
    `${totalLabel || 'TOTAL'}: ${formatCurrency(totals.total)}`,
    paid != null && paid !== '' ? `Total Paid: ${formatCurrency(paid)}` : '',
    change != null && change !== '' ? `CHANGE: ${formatCurrency(change)}` : '',
  ].filter(Boolean);
  return textDoc({ title: title || 'SALES RECEIPT', number, date, customerName, customerPhone, itemLines, totalLines, notes, business });
}

export function sendWhatsApp(phone, text) {
  const n = normalizeWhatsApp(phone);
  if (!n) {
    alert('Enter the customer phone number to send on WhatsApp.');
    return;
  }
  window.open(`https://wa.me/${n}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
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
    .logo { margin-bottom: 6px; }
    .logo svg { display: inline-block; }
    .name { font-size: 16px; font-weight: bold; text-transform: uppercase; margin-bottom: 2px; }
    .co { font-weight: bold; }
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
    th { border-bottom: 1px solid #000; }
    .c { text-align: center; }
    .r { text-align: right; }
    .sub { font-size: 10px; color: #555; }
  </style></head><body>${html}<script>
    window.onload = function () { window.focus(); window.print(); };
    window.onafterprint = function () { window.close(); };
  <\/script></body></html>`);
  win.document.close();
  return true;
}



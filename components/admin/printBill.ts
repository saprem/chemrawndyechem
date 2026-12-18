import { Bill } from '@/lib/types';
import { billSubtotal, billTax, billTotal, lineAmount, taxAmount } from '@/lib/ledger';
import { formatCurrency, formatDate } from '@/lib/format';
import { siteConfig } from '@/lib/siteConfig';

function esc(s: unknown): string {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Opens a clean, self-contained invoice in a new window and triggers the
 * browser's print dialog (which can also "Save as PDF"). Nothing from the admin
 * UI bleeds into the printout because it's rendered in its own document.
 */
export function printBill(bill: Bill): void {
  const rows = bill.items
    .map((it, i) => {
      const base = lineAmount(it.quantity, it.rate);
      const tax = taxAmount(base, it.taxPercent);
      return `<tr>
        <td class="num">${i + 1}</td>
        <td>${esc(it.product)}${it.hsn ? `<div class="muted">HSN: ${esc(it.hsn)}</div>` : ''}</td>
        <td class="num">${esc(it.quantity)} ${esc(it.unit)}</td>
        <td class="num">${formatCurrency(it.rate)}</td>
        <td class="num">${esc(it.taxPercent)}%</td>
        <td class="num">${formatCurrency(base + tax)}</td>
      </tr>`;
    })
    .join('');

  const title = bill.type === 'sale' ? 'TAX INVOICE' : 'PURCHASE BILL';
  const partyLabel = bill.type === 'sale' ? 'Bill To' : 'Supplier';

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<title>${esc(bill.billNo)}</title>
<style>
  * { box-sizing: border-box; }
  body { font-family: -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; color: #1f2937; margin: 0; padding: 32px; }
  .head { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0ea5e9; padding-bottom: 16px; }
  .company { font-size: 20px; font-weight: 700; color: #0369a1; }
  .muted { color: #6b7280; font-size: 12px; }
  h1 { font-size: 22px; letter-spacing: 1px; margin: 0 0 4px; }
  .meta { text-align: right; font-size: 13px; }
  .grid { display: flex; justify-content: space-between; gap: 24px; margin: 24px 0; }
  .box { flex: 1; }
  .label { text-transform: uppercase; font-size: 11px; color: #9ca3af; letter-spacing: .5px; margin-bottom: 4px; }
  table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; }
  th { background: #f1f5f9; text-align: left; padding: 8px; font-size: 11px; text-transform: uppercase; color: #475569; }
  td { padding: 8px; border-bottom: 1px solid #e5e7eb; }
  td.num, th.num { text-align: right; }
  .totals { margin-top: 16px; margin-left: auto; width: 280px; font-size: 13px; }
  .totals .row { display: flex; justify-content: space-between; padding: 4px 0; }
  .totals .grand { border-top: 2px solid #0ea5e9; margin-top: 6px; padding-top: 8px; font-size: 16px; font-weight: 700; color: #0369a1; }
  .foot { margin-top: 40px; font-size: 12px; color: #6b7280; display: flex; justify-content: space-between; }
  .sign { margin-top: 48px; text-align: right; font-size: 13px; }
  @media print { body { padding: 0; } .noprint { display: none; } }
</style>
</head>
<body>
  <div class="head">
    <div>
      <div class="company">${esc(siteConfig.companyName)}</div>
      <div class="muted">${esc(siteConfig.address.line1)}<br/>${esc(siteConfig.address.line2)}, ${esc(siteConfig.address.country)}</div>
      <div class="muted">${esc(siteConfig.phoneDisplay)} · ${esc(siteConfig.email)}</div>
    </div>
    <div class="meta">
      <h1>${title}</h1>
      <div><strong>No:</strong> ${esc(bill.billNo)}</div>
      <div><strong>Date:</strong> ${esc(formatDate(bill.date))}</div>
      ${bill.paymentDeadline ? `<div><strong>Due:</strong> ${esc(formatDate(bill.paymentDeadline))}</div>` : ''}
    </div>
  </div>

  <div class="grid">
    <div class="box">
      <div class="label">${partyLabel}</div>
      <div><strong>${esc(bill.partyName)}</strong></div>
      ${bill.partyAddress ? `<div class="muted">${esc(bill.partyAddress)}</div>` : ''}
      ${bill.partyGstin ? `<div class="muted">GSTIN: ${esc(bill.partyGstin)}</div>` : ''}
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th class="num">#</th>
        <th>Description</th>
        <th class="num">Qty</th>
        <th class="num">Rate</th>
        <th class="num">Tax</th>
        <th class="num">Amount</th>
      </tr>
    </thead>
    <tbody>${rows}</tbody>
  </table>

  <div class="totals">
    <div class="row"><span>Subtotal</span><span>${formatCurrency(billSubtotal(bill))}</span></div>
    <div class="row"><span>Tax</span><span>${formatCurrency(billTax(bill))}</span></div>
    <div class="row grand"><span>Total</span><span>${formatCurrency(billTotal(bill))}</span></div>
    ${bill.amountPaid > 0 ? `<div class="row"><span>Paid</span><span>${formatCurrency(bill.amountPaid)}</span></div>` : ''}
    ${
      bill.amountPaid > 0 && billTotal(bill) - bill.amountPaid > 0
        ? `<div class="row"><span>Balance</span><span>${formatCurrency(billTotal(bill) - bill.amountPaid)}</span></div>`
        : ''
    }
  </div>

  ${bill.notes ? `<div class="foot"><div><div class="label">Notes</div>${esc(bill.notes)}</div></div>` : ''}

  <div class="sign">For ${esc(siteConfig.companyName)}<br/><br/><br/>Authorised Signatory</div>

  <script>
    window.onload = function () { window.focus(); window.print(); };
  </script>
</body>
</html>`;

  const w = window.open('', '_blank', 'width=840,height=1000');
  if (!w) {
    alert('Please allow pop-ups for this site to print bills.');
    return;
  }
  w.document.open();
  w.document.write(html);
  w.document.close();
}

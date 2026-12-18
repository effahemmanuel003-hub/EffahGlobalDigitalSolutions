import { Link } from 'react-router-dom';
import { useAdminData } from '../lib/useAdminData';

export default function Documents() {
  const { data: docs, offline } = useAdminData('/documents', []);

  const receipts = docs.filter((d) => d.kind === 'receipt');
  const quotes = docs.filter((d) => d.kind === 'quote');

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">Documents</h1>
          <p className="text-muted text-sm mt-1">Receipts and quotations (80mm thermal print)</p>
        </div>
        <div className="flex gap-2">
          <Link
            to="/admin/documents/receipt"
            className="px-4 py-2.5 rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white text-sm font-bold hover:-translate-y-0.5 transition"
          >
            + New Receipt
          </Link>
          <Link
            to="/admin/documents/quote"
            className="px-4 py-2.5 rounded-xl bg-accent/15 text-accent border border-accent/20 text-sm font-bold hover:bg-accent/25 transition"
          >
            + New Quote
          </Link>
          <Link
            to="/admin/documents/personal"
            className="px-4 py-2.5 rounded-xl bg-gold/15 text-gold border border-gold/20 text-sm font-bold hover:bg-gold/25 transition"
          >
            + Personal Receipt
          </Link>
        </div>
      </div>

      {offline && (
        <div className="mb-4 text-xs text-gold bg-gold/10 border border-gold/20 rounded-lg px-3 py-2">
          Connect the backend to save and sync documents across devices.
        </div>
      )}

      {docs.length === 0 ? (
        <div className="bg-surface border border-white/10 rounded-2xl p-10 text-center">
          <p className="text-muted">No saved documents yet.</p>
          <p className="text-sm text-muted mt-2">
            Create your first receipt or quote above — it prints on 80mm thermal paper.
          </p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {receipts.length > 0 && (
            <section className="bg-surface border border-white/10 rounded-2xl p-5">
              <h2 className="font-display font-bold text-white mb-3">Receipts</h2>
              <ul className="space-y-2">
                {receipts.map((r) => (
                  <li key={r.id} className="flex justify-between text-sm text-muted">
                    <span className="text-text">{r.number}</span>
                    <span>{new Date(r.createdAt).toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {quotes.length > 0 && (
            <section className="bg-surface border border-white/10 rounded-2xl p-5">
              <h2 className="font-display font-bold text-white mb-3">Quotes</h2>
              <ul className="space-y-2">
                {quotes.map((q) => (
                  <li key={q.id} className="flex justify-between text-sm text-muted">
                    <span className="text-text">{q.number}</span>
                    <span>{new Date(q.createdAt).toLocaleString()}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  );
}

import { Link } from 'react-router-dom';
import { useAdminData } from '../lib/useAdminData';
import { printHtml } from '../lib/receipt';
import { apiDelete } from '../lib/api';

const KIND_LABEL = { receipt: 'Receipt', quote: 'Quote', personal: 'Personal' };

export default function Documents() {
  const { data: docs, setData, offline } = useAdminData('/documents', []);

  function reprint(doc) {
    if (doc.data && doc.data.html) {
      printHtml(doc.data.html, `${KIND_LABEL[doc.kind] || 'Document'} ${doc.number}`);
    } else {
      alert('No saved content for this document.');
    }
  }

  async function remove(id) {
    try {
      await apiDelete(`/documents/${id}`);
      setData((prev) => prev.filter((d) => d.id !== id));
    } catch (err) {
      alert(err.message || 'Could not delete document.');
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">Documents</h1>
          <p className="text-muted text-sm mt-1">Saved receipts, quotes and personal receipts</p>
        </div>
        <div className="flex flex-wrap gap-2">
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
          Connect the backend to save and sync documents.
        </div>
      )}

      {docs.length === 0 ? (
        <div className="bg-surface border border-white/10 rounded-2xl p-10 text-center">
          <p className="text-muted">No saved documents yet.</p>
          <p className="text-sm text-muted mt-2">
            Create a receipt, quote, or personal receipt above and tap Save to keep it here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {docs.map((d) => (
            <div
              key={d.id}
              className="bg-surface border border-white/10 rounded-2xl p-4 flex items-center justify-between gap-3"
            >
              <div>
                <div className="font-semibold text-white">{d.number}</div>
                <div className="text-muted text-xs mt-0.5">
                  <span className="uppercase tracking-wide text-accent font-semibold">
                    {KIND_LABEL[d.kind] || d.kind}
                  </span>
                  {' · '}
                  {new Date(d.createdAt).toLocaleString()}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => reprint(d)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-accent/10 text-accent hover:bg-accent/20"
                >
                  Print
                </button>
                <button
                  onClick={() => remove(d.id)}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 hover:bg-red-500/20"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

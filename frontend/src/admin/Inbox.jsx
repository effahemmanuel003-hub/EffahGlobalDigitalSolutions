import { useAdminData } from '../lib/useAdminData';
import { apiPut, apiDelete } from '../lib/api';

export default function Inbox() {
  const { data: messages, setData, loading } = useAdminData('/messages', []);

  async function markRead(id) {
    try {
      await apiPut(`/messages/${id}`, { status: 'read' });
      setData((prev) => prev.map((m) => (m.id === id ? { ...m, status: 'read' } : m)));
    } catch (err) {
      alert(err.message || 'Could not update message.');
    }
  }

  async function remove(id) {
    try {
      await apiDelete(`/messages/${id}`);
      setData((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      alert(err.message || 'Could not delete message.');
    }
  }

  const newCount = messages.filter((m) => m.status === 'new').length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-white">Inbox</h1>
          <p className="text-muted text-sm mt-1">
            Messages and project inquiries{newCount > 0 ? ` · ${newCount} new` : ''}
          </p>
        </div>
      </div>

      {loading ? (
        <div className="bg-surface border border-white/10 rounded-2xl p-10 text-center text-muted">
          Loading…
        </div>
      ) : messages.length === 0 ? (
        <div className="bg-surface border border-white/10 rounded-2xl p-10 text-center text-muted">
          No messages yet.
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`bg-surface border rounded-2xl p-5 ${
                m.status === 'new' ? 'border-primary/40' : 'border-white/10'
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  {m.status === 'new' && (
                    <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0 mt-1.5"></span>
                  )}
                  <div>
                    <div className="font-semibold text-white">
                      {m.name}
                      {m.service && (
                        <span className="ml-2 text-xs font-normal text-primary-light">
                          {m.service}
                        </span>
                      )}
                    </div>
                    <div className="text-muted text-sm mt-0.5">
                      {m.phone}
                      {m.email ? ` · ${m.email}` : ''}
                    </div>
                  </div>
                </div>
                <span className="text-xs text-muted">
                  {new Date(m.createdAt).toLocaleString()}
                </span>
              </div>

              <p className="text-text text-sm mt-3 bg-bg/60 rounded-lg px-3 py-2">{m.message}</p>

              <div className="flex gap-2 mt-3">
                {m.status === 'new' && (
                  <button
                    onClick={() => markRead(m.id)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-accent/10 text-accent hover:bg-accent/20"
                  >
                    Mark read
                  </button>
                )}
                <a
                  href={`https://wa.me/${m.phone.replace(/^0/, '233')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-primary/10 text-primary-light hover:bg-primary/20"
                >
                  Reply on WhatsApp
                </a>
                <button
                  onClick={() => remove(m.id)}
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

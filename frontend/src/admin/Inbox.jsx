import { useAdminData } from '../lib/useAdminData';

const MOCK = [
  {
    id: 'm1',
    name: 'Akosua Mensah',
    phone: '0244123456',
    email: 'akosua@example.com',
    service: 'Website Design & Development',
    message: 'I need a website for my fashion business.',
    status: 'new',
    createdAt: new Date(Date.now() - 3600e3).toISOString(),
  },
  {
    id: 'm2',
    name: 'Kwame Boateng',
    phone: '0208123456',
    email: '',
    service: 'POS & Inventory System',
    message: 'Looking for a POS system for my shop in Kintampo.',
    status: 'read',
    createdAt: new Date(Date.now() - 86400e3).toISOString(),
  },
];

export default function Inbox() {
  const { data: messages, setData, offline } = useAdminData('/messages', MOCK);

  function markRead(id) {
    setData((prev) => prev.map((m) => (m.id === id ? { ...m, status: 'read' } : m)));
  }

  function remove(id) {
    setData((prev) => prev.filter((m) => m.id !== id));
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

      {offline && (
        <div className="mb-4 text-xs text-gold bg-gold/10 border border-gold/20 rounded-lg px-3 py-2">
          Showing sample data — connect the backend to sync real messages.
        </div>
      )}

      {messages.length === 0 ? (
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

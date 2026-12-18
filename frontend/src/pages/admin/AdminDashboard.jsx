import { useEffect } from 'react';
import { Routes, Route, NavLink, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Inbox from '../../admin/Inbox';
import Documents from '../../admin/Documents';
import ReceiptGenerator from '../../admin/ReceiptGenerator';
import QuoteGenerator from '../../admin/QuoteGenerator';
import PersonalReceipt from '../../admin/PersonalReceipt';
import PortfolioManager from '../../admin/PortfolioManager';
import ContentManager from '../../admin/ContentManager';
import Workers from '../../admin/Workers';
import Settings from '../../admin/Settings';

const NAV_ITEMS = [
  { to: '/admin/inbox', label: 'Inbox', icon: '✉' },
  { to: '/admin/documents', label: 'Documents', icon: '▤' },
  { to: '/admin/portfolio', label: 'Portfolio', icon: '◫' },
  { to: '/admin/content', label: 'Content', icon: '✎' },
  { to: '/admin/workers', label: 'Workers', icon: '☺' },
  { to: '/admin/settings', label: 'Settings', icon: '⚙' },
];

export default function AdminDashboard() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate('/admin/login', { replace: true });
  }, [loading, user, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg text-muted">
        Loading…
      </div>
    );
  }
  if (!user) return null;

  const isAdmin = user.role === 'admin';
  const navItems = isAdmin ? NAV_ITEMS : NAV_ITEMS.filter((n) => n.to === '/admin/inbox');

  function handleLogout() {
    logout();
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="flex min-h-screen bg-bg text-text">
      <aside className="w-64 shrink-0 bg-[#0b1830] border-r border-white/10 flex flex-col sticky top-0 h-screen">
        <div className="p-5 border-b border-white/10 flex items-center gap-3">
          <img src="/logo.jpeg" alt="logo" width={40} height={40} />
          <div>
            <div className="font-display font-extrabold text-white text-sm leading-tight">
              Effah Global
            </div>
            <div className="text-[10px] text-muted uppercase tracking-widest">
              {isAdmin ? 'Admin Panel' : 'Worker Panel'}
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 admin-scroll overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition ${
                  isActive
                    ? 'bg-primary/15 text-white border border-primary/20'
                    : 'text-muted hover:bg-white/5 hover:text-white border border-transparent'
                }`
              }
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-full bg-accent/15 text-accent grid place-items-center font-bold">
              {user.username ? user.username[0].toUpperCase() : 'U'}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-semibold text-white truncate">{user.username}</div>
              <div className="text-[10px] uppercase tracking-wide text-accent">{user.role}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full py-2.5 rounded-xl text-sm font-semibold bg-white/5 hover:bg-white/10 text-muted hover:text-white transition"
          >
            Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <main className="flex-1 p-6 lg:p-8">
          <Routes>
            <Route index element={<Navigate to="/admin/inbox" replace />} />
            <Route path="inbox" element={<Inbox />} />
            {isAdmin && (
              <>
                <Route path="documents" element={<Documents />} />
                <Route path="documents/receipt" element={<ReceiptGenerator />} />
                <Route path="documents/quote" element={<QuoteGenerator />} />
                <Route path="documents/personal" element={<PersonalReceipt />} />
                <Route path="portfolio" element={<PortfolioManager />} />
                <Route path="content" element={<ContentManager />} />
                <Route path="workers" element={<Workers />} />
                <Route path="settings" element={<Settings />} />
              </>
            )}
            <Route path="*" element={<Navigate to="/admin/inbox" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

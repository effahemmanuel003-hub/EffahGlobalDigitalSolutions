import { useState } from 'react';
import { useNavigate, Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AdminLogin() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isWorker = searchParams.get('role') === 'worker';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(username.trim().toLowerCase(), password);
      navigate('/admin/inbox', { replace: true });
    } catch (err) {
      const msg =
        err && err.message === 'Failed to fetch'
          ? 'Cannot reach the server. Make sure the backend is running (see README).'
          : (err && err.message) || 'Login failed.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg px-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <img src="/logo.jpeg" alt="Effah Global logo" width={72} height={72} />
          <h1 className="font-display font-extrabold text-2xl mt-4 text-white">
            {isWorker ? 'Worker Login' : 'Admin Login'}
          </h1>
          <p className="text-muted text-sm mt-1">
            {isWorker ? 'Sign in to access the worker dashboard' : 'Sign in to manage your website'}
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-surface border border-white/10 rounded-2xl p-7 shadow-2xl"
        >
          <div className="mb-4">
            <label htmlFor="username" className="block text-sm font-semibold text-text mb-2">
              Username
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full min-h-[48px] px-4 rounded-xl bg-white text-slate-900 border border-slate-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400"
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-semibold text-text mb-2">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full min-h-[48px] px-4 rounded-xl bg-white text-slate-900 border border-slate-200 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 placeholder:text-slate-400"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <div className="mb-4 text-sm text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full min-h-[50px] rounded-xl bg-gradient-to-br from-primary to-primary-dark text-white font-bold hover:-translate-y-0.5 transition disabled:opacity-60"
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <p className="text-center mt-6 text-muted text-sm">
          <Link to="/" className="text-primary-light hover:text-white">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}

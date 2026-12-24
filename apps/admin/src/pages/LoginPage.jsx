import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, ArrowRight } from 'lucide-react';
import { ThemeToggle } from '@kannan/ui';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('admin@kannanfurniture.com');
  const [password, setPassword] = useState('Admin@1234');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/commercial', { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[var(--bg-primary)] px-4 py-12">
      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      <div className="w-full max-w-md rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 shadow-xl sm:p-10">
        <div className="flex items-center gap-3">
          <img
            src="/images/logo.png"
            alt="Shri Kannan Industries"
            className="h-12 w-12 object-contain"
          />
          <div>
            <p className="font-serif text-2xl font-semibold leading-none text-[var(--brand-primary)]">
              Shri Kannan
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
              Admin Console
            </p>
          </div>
        </div>

        <h1 className="mt-8 font-serif text-3xl font-medium text-[var(--text-primary)]">
          Sign in to manage content
        </h1>
        <p className="mt-1.5 text-sm text-[var(--text-muted)]">
          Protected admin portal for Commercial Catalogue &amp; Contact settings.
        </p>

        {error && (
          <div className="mt-5 rounded-xl border border-[var(--accent-crimson)]/40 bg-[var(--accent-crimson)]/10 px-4 py-3 text-xs font-medium text-[var(--accent-crimson)]">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Admin Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-4 py-3 text-sm text-[var(--text-primary)] outline-none focus:border-[var(--brand-primary)]"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-primary)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F2E8] transition-colors hover:bg-[var(--brand-deep)] disabled:opacity-60"
          >
            <Lock className="h-3.5 w-3.5" />
            {submitting ? 'Signing in...' : 'Sign In'}
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </form>

        <p className="mt-6 text-center text-[11px] text-[var(--text-muted)]">
          Default local admin: <code>admin@kannanfurniture.com</code> / <code>Admin@1234</code>
        </p>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const highlights = [
  'Swipe through high-fit collaborators instead of cold searching.',
  'Unlock matches only when interest is mutual.',
  'Keep your brand or creator presence polished from day one.',
];

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await api.post('/auth/login', form);
      login(data);
      navigate(data.onboardingComplete ? '/feed' : '/onboarding');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl items-center px-5 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full gap-8 lg:grid-cols-[1fr_460px] lg:items-center">
        <section className="max-w-2xl">
          <div className="eyebrow">Welcome back</div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.96] tracking-[-0.045em] text-ink sm:text-6xl">
            Pick up the partnerships that were already building momentum.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink/64">
            Log in to review your latest profile views, matches, and discovery opportunities in one place.
          </p>

          <div className="mt-10 space-y-5 border-t border-ink/10 pt-6">
            {highlights.map((item) => (
              <div key={item} className="flex gap-4">
                <span className="mt-1 h-2.5 w-2.5 rounded-full bg-clay-400" />
                <p className="text-base leading-7 text-ink/66">{item}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="panel p-7 sm:p-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">Sign in</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink">Your account</h2>
          <p className="mt-3 text-sm leading-7 text-ink/58">Continue where your last match left off.</p>

          {error ? (
            <div className="mt-6 rounded-[1.5rem] border border-clay-300/60 bg-clay-50 px-4 py-3 text-sm text-clay-700">
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label className="label">Email</label>
              <input
                className="field"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                className="field"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="Your password"
              />
            </div>
            <button disabled={loading} type="submit" className="btn-primary mt-2 w-full py-3.5">
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <p className="mt-6 text-sm text-ink/52">
            Don&apos;t have an account yet?{' '}
            <Link to="/register" className="font-semibold text-clay-600 hover:text-ink">
              Create one
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
};

export default LoginPage;

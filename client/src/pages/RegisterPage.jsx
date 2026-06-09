import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const roles = [
  { value: 'influencer', emoji: '✦', title: 'Influencer', desc: 'Show your voice, audience, and collaboration fit.' },
  { value: 'brand', emoji: '◐', title: 'Brand', desc: 'Present your campaigns with more clarity and intent.' },
];

const RegisterPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'influencer' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => setForm((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await api.post('/auth/register', form);
      login(data);
      navigate('/onboarding');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-screen max-w-7xl items-center px-5 py-12 sm:px-6 lg:px-8">
      <div className="grid w-full gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
        <section className="max-w-2xl lg:pt-8">
          <div className="eyebrow">Create your account</div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.96] tracking-[-0.045em] text-ink sm:text-6xl">
            Build a profile that looks considered before your first match even happens.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink/64">
            Start as a creator or a brand, then refine the details that make each partnership click.
          </p>

          <div className="mt-10 space-y-4">
            {roles.map((role) => (
              <div key={role.value} className="story-grid pb-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-lg text-clay-600 soft-ring">
                    {role.emoji}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{role.title}</h2>
                    <p className="mt-1 text-base leading-7 text-ink/62">{role.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel p-7 sm:p-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">Register</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink">Join InfluenceMatch</h2>
          <p className="mt-3 text-sm leading-7 text-ink/58">Set up your account and move straight into onboarding.</p>

          {error ? (
            <div className="mt-6 rounded-[1.5rem] border border-clay-300/60 bg-clay-50 px-4 py-3 text-sm text-clay-700">
              {error}
            </div>
          ) : null}

          <form onSubmit={handleSubmit} className="mt-7 space-y-4">
            <div>
              <label className="label">Full name</label>
              <input className="field" name="name" value={form.name} onChange={handleChange} required placeholder="Your name" />
            </div>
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
                minLength={6}
                required
                placeholder="Minimum 6 characters"
              />
            </div>
            <div>
              <label className="label">I&apos;m joining as</label>
              <div className="grid gap-3 sm:grid-cols-2">
                {roles.map((role) => {
                  const active = form.role === role.value;

                  return (
                    <label
                      key={role.value}
                      className={`cursor-pointer rounded-[1.75rem] border px-4 py-4 transition ${
                        active
                          ? 'border-ink bg-ink text-linen shadow-soft'
                          : 'border-ink/10 bg-white/68 text-ink hover:border-ink/20 hover:bg-white'
                      }`}
                    >
                      <input
                        className="hidden"
                        type="radio"
                        name="role"
                        value={role.value}
                        checked={active}
                        onChange={handleChange}
                      />
                      <div className="text-xl">{role.emoji}</div>
                      <div className="mt-3 font-display text-2xl font-semibold tracking-[-0.03em]">{role.title}</div>
                      <p className={`mt-2 text-sm leading-6 ${active ? 'text-linen/75' : 'text-ink/58'}`}>{role.desc}</p>
                    </label>
                  );
                })}
              </div>
            </div>
            <button disabled={loading} type="submit" className="btn-primary mt-2 w-full py-3.5">
              {loading ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-sm text-ink/52">
            Already have an account?{' '}
            <Link to="/login" className="font-semibold text-clay-600 hover:text-ink">
              Sign in
            </Link>
          </p>
        </section>
      </div>
    </div>
  );
};

export default RegisterPage;

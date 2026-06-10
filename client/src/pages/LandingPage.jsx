import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Thoughtful discovery',
    desc: 'A focused swipe flow that feels quick, not chaotic.',
  },
  {
    title: 'Profiles with substance',
    desc: 'Audience fit, interests, budgets, and collaboration style upfront.',
  },
  {
    title: 'Mutual-intent matching',
    desc: 'Connections unlock only when both sides are interested.',
  },
  {
    title: 'Clear momentum',
    desc: 'Track traction and recent matches in a calm dashboard.',
  },
];

const LandingPage = () => {
  return (
    <div>
      <header className="border-b border-ink/8 bg-linen/80 px-5 py-4 backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link to="/" className="font-display text-2xl font-semibold tracking-[-0.04em] text-ink">
            Creator<span className="text-clay-500">Sync</span>
          </Link>
          <div className="flex gap-2">
            <Link to="/login" className="btn-secondary px-4 py-2 text-sm">
              Sign in
            </Link>
            <Link to="/register" className="btn-primary px-4 py-2 text-sm">
              Get started
            </Link>
          </div>
        </div>
      </header>

      <div className="page-shell pb-16 pt-12 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <section className="max-w-xl">
            <div className="eyebrow">Creator partnerships</div>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-[-0.04em] text-ink sm:text-5xl lg:text-[3.4rem]">
              Pair <span className="gradient-text">brands</span> and <span className="gradient-text">creators</span> with clarity.
            </h1>
            <p className="page-lead">
              CreatorSync keeps discovery calm and strategically clear, so you can focus on fit and timing instead of noise.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary px-6 py-3">
                Get started
              </Link>
              <Link to="/login" className="btn-secondary px-6 py-3">
                Sign in
              </Link>
            </div>
          </section>

          <section className="panel p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-medium text-ink/55">Featured match</p>
              <span className="rounded-full bg-tide-100 px-2.5 py-1 text-xs font-medium text-tide-700">Live</span>
            </div>

            <div className="mt-6 flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-xl text-linen">
                🎥
              </div>
              <div>
                <p className="text-sm text-ink/50">Travel creator × boutique retreat</p>
                <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
                  Editorial fit, aligned audience
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-4 border-t border-ink/8 pt-5 sm:grid-cols-3">
              <div>
                <p className="text-xs text-ink/45">Audience overlap</p>
                <p className="mt-1 text-lg font-semibold text-tide-700">81%</p>
              </div>
              <div>
                <p className="text-xs text-ink/45">Campaign mood</p>
                <p className="mt-1 text-lg font-semibold text-clay-600">Cinematic</p>
              </div>
              <div>
                <p className="text-xs text-ink/45">Match type</p>
                <p className="mt-1 text-lg font-semibold text-ink">Mutual unlock</p>
              </div>
            </div>
          </section>
        </div>

        <section className="mt-20">
          <div className="max-w-lg">
            <h2 className="section-heading">Built for better first impressions</h2>
            <p className="mt-3 section-copy">
              Premium without the clutter — every screen supports faster, more confident collaboration choices.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {features.map((feature) => (
              <div key={feature.title} className="panel p-5 sm:p-6">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink/58">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default LandingPage;

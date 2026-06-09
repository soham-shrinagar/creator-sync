import React from 'react';
import { Link } from 'react-router-dom';

const features = [
  {
    title: 'Thoughtful discovery',
    desc: 'Browse collaborators through a focused swipe flow that feels quick, not chaotic.',
  },
  {
    title: 'Profiles with substance',
    desc: 'See audience fit, interests, budgets, and collaboration style before you commit.',
  },
  {
    title: 'Mutual-intent matching',
    desc: 'Connections unlock only when both sides are genuinely interested.',
  },
  {
    title: 'Clear momentum',
    desc: 'Track traction, recent matches, and profile performance in a calm dashboard.',
  },
];

const LandingPage = () => {
  return (
    <div className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <section className="max-w-3xl">
            <div className="eyebrow">Creator partnerships, made sharper</div>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.95] tracking-[-0.045em] text-ink sm:text-6xl lg:text-7xl">
              A more human way to pair <span className="gradient-text">brands</span> and <span className="gradient-text">influencers</span>.
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/66">
              InfluenceMatch keeps the process visually calm and strategically clear, so creators and brands can
              focus on chemistry, fit, and timing instead of noise.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/register" className="btn-primary px-6 py-3.5">
                Start matching
              </Link>
              <Link to="/login" className="btn-secondary px-6 py-3.5">
                Sign in
              </Link>
            </div>

            <div className="mt-12 grid gap-5 border-t border-ink/10 pt-6 sm:grid-cols-3">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-ink/46">Profile depth</p>
                <p className="mt-2 text-2xl font-semibold text-ink">Audience, budget, style</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-ink/46">Decision speed</p>
                <p className="mt-2 text-2xl font-semibold text-ink">Swipe-first discovery</p>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-ink/46">Post-match clarity</p>
                <p className="mt-2 text-2xl font-semibold text-ink">Clean analytics and history</p>
              </div>
            </div>
          </section>

          <section className="relative">
            <div className="absolute -right-8 top-8 h-28 w-28 rounded-full bg-clay-200/60 blur-3xl" />
            <div className="absolute -left-8 bottom-10 h-32 w-32 rounded-full bg-tide-200/60 blur-3xl" />
            <div className="panel relative overflow-hidden p-6 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="eyebrow">Live pairing snapshot</div>
                <p className="text-sm font-medium text-ink/55">Updated in real time</p>
              </div>

              <div className="mt-8 grid gap-6 sm:grid-cols-[0.8fr_1.2fr]">
                <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-sage-100 via-white to-clay-100 p-6 soft-ring">
                  <div className="absolute right-4 top-4 text-4xl opacity-70">✦</div>
                  <p className="text-[11px] uppercase tracking-[0.24em] text-ink/45">Featured match</p>
                  <div className="mt-10 space-y-3">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-ink text-2xl text-linen">
                      🎥
                    </div>
                    <div>
                      <p className="text-sm text-ink/55">Travel creator</p>
                      <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">Meets boutique retreat</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-5">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.24em] text-ink/45">Why it works</p>
                    <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink">
                      Visual fit, aligned audience, and a campaign tone that already matches.
                    </h2>
                  </div>

                  <div className="space-y-4 border-t border-ink/10 pt-4">
                    <div className="flex items-end justify-between gap-4">
                      <p className="text-sm text-ink/58">Audience overlap</p>
                      <p className="text-xl font-semibold text-tide-700">81%</p>
                    </div>
                    <div className="flex items-end justify-between gap-4">
                      <p className="text-sm text-ink/58">Campaign mood</p>
                      <p className="text-xl font-semibold text-clay-600">Editorial + cinematic</p>
                    </div>
                    <div className="flex items-end justify-between gap-4">
                      <p className="text-sm text-ink/58">Decision speed</p>
                      <p className="text-xl font-semibold text-sage-700">One swipe, mutual unlock</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-20 grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          <section>
            <div className="eyebrow">Product principles</div>
            <h2 className="mt-5 section-heading max-w-xl">
              Minimal where it should be, memorable where it counts.
            </h2>
            <p className="mt-5 max-w-xl section-copy">
              The platform is designed to feel premium without feeling busy. Every screen is meant to support faster,
              more confident collaboration choices.
            </p>
          </section>

          <section className="space-y-5">
            {features.map((feature, index) => (
              <div key={feature.title} className="story-grid pb-5">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
                    {feature.title}
                  </h3>
                  <span className="text-sm font-semibold uppercase tracking-[0.2em] text-ink/34">0{index + 1}</span>
                </div>
                <p className="mt-3 max-w-2xl text-base leading-8 text-ink/62">{feature.desc}</p>
              </div>
            ))}
          </section>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;

import React from 'react';
import { Link } from 'react-router-dom';

const creatorTiles = [
  { name: 'Ava Studio', niche: 'Travel reels', stat: '8.4%', tone: 'from-[#ff5c35] to-[#f6c453]' },
  { name: 'Noor Creates', niche: 'Beauty reviews', stat: '92K', tone: 'from-[#6557ff] to-[#00b894]' },
  { name: 'Frame Lab', niche: 'Food films', stat: '14', tone: 'from-[#00b894] to-[#f6c453]' },
];

const partnerLogos = ['GlowHaus', 'WildMode', 'Northline', 'Pixel Pantry', 'AuraWear', 'Freshly'];

const steps = [
  {
    label: 'Signal',
    title: 'Profiles show the work behind the vibe.',
    copy: 'Audience, campaign interests, budgets, handles, and availability sit in one decision-ready profile.',
  },
  {
    label: 'Match',
    title: 'Mutual interest keeps outreach warm.',
    copy: 'Creators and brands only move forward when both sides see a real collaboration fit.',
  },
  {
    label: 'Move',
    title: 'Dashboards turn momentum into next steps.',
    copy: 'Track likes, match rate, recent partnerships, and the signals that make your profile perform.',
  },
];

const LandingPage = () => {
  return (
    <div className="kinetic-bg min-h-screen overflow-hidden">
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-white/[0.72] px-4 py-3 backdrop-blur-xl sm:px-6">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 text-lg font-extrabold text-ink">
            <span className="brand-mark">CS</span>
            CreatorSync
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

      <main>
        <section className="page-shell grid min-h-[calc(100vh-4.25rem)] gap-10 pb-10 pt-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:pt-14">
          <div className="reveal-up max-w-2xl">
            <div className="eyebrow">Creator partnerships, made premium</div>
            <h1 className="mt-5 text-5xl font-extrabold leading-[0.93] text-ink sm:text-6xl lg:text-7xl">
              Where creators and brands find their best-fit collab.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink/[0.64]">
              CreatorSync turns discovery into a polished workspace for profiles, swipe-based intent, mutual matches, and partnership momentum.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/register" className="btn-primary px-6 py-3">
                Start matching
              </Link>
              <a href="#story" className="btn-secondary px-6 py-3">
                See the flow
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-3 overflow-hidden rounded-lg border border-ink/10 bg-white/[0.64] backdrop-blur">
              {[
                ['2-way', 'Intent'],
                ['81%', 'Fit signals'],
                ['1 place', 'Workflow'],
              ].map(([value, label], index) => (
                <div key={label} className={`p-4 ${index ? 'border-l border-ink/10' : ''}`}>
                  <p className="text-2xl font-extrabold text-ink">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.12em] text-ink/42">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="scroll-stage relative min-h-[36rem]">
            <div className="absolute left-0 top-6 hidden w-44 rotate-[-8deg] rounded-lg border border-ink/10 bg-white/[0.88] p-3 shadow-lift backdrop-blur md:block">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/42">Brand brief</p>
              <div className="mt-3 h-20 rounded-lg bg-gradient-to-br from-[#14171f] via-[#6557ff] to-[#00b894]" />
              <p className="mt-3 text-sm font-extrabold text-ink">Summer launch</p>
              <p className="mt-1 text-xs leading-5 text-ink/52">Looking for cinematic creators with strong saved-post rates.</p>
            </div>

            <div className="float-card mx-auto max-w-[31rem] rounded-[1.25rem] border border-ink/10 bg-[#11131b] p-3 shadow-[0_34px_100px_rgba(20,23,31,0.28)]">
              <div className="rounded-[1rem] bg-white p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#ff5c35]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#f6c453]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#00b894]" />
                  </div>
                  <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-white">Live discovery</span>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-[0.95fr_1.05fr]">
                  <div className="relative min-h-[24rem] overflow-hidden rounded-lg bg-[#f7eee8]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_10%,rgba(255,92,53,0.32),transparent_12rem),radial-gradient(circle_at_80%_18%,rgba(101,87,255,0.2),transparent_10rem)]" />
                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                      <span className="rounded-full bg-white/[0.82] px-3 py-1 text-xs font-bold text-ink">Creator</span>
                      <span className="rounded-full bg-[#00b894] px-3 py-1 text-xs font-bold text-white">81% fit</span>
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-5">
                      <div className="mb-5 h-44 rounded-[2rem] bg-gradient-to-br from-[#ff5c35] via-[#f6c453] to-[#6557ff] shadow-ember" />
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/46">Travel creator</p>
                      <h2 className="mt-2 text-3xl font-extrabold leading-none text-ink">Ava Studio</h2>
                      <p className="mt-2 text-sm leading-6 text-ink/[0.58]">Cinematic reels for boutique hospitality and weekend escapes.</p>
                    </div>
                  </div>

                  <div className="grid gap-3">
                    {creatorTiles.map((tile, index) => (
                      <div key={tile.name} className={`rounded-lg border border-ink/10 bg-white p-4 shadow-soft ${index === 1 ? 'translate-x-3' : ''}`}>
                        <div className="flex items-center gap-3">
                          <span className={`h-11 w-11 rounded-lg bg-gradient-to-br ${tile.tone}`} />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-extrabold text-ink">{tile.name}</p>
                            <p className="text-xs text-ink/50">{tile.niche}</p>
                          </div>
                          <p className="text-lg font-extrabold text-ink">{tile.stat}</p>
                        </div>
                      </div>
                    ))}
                    <div className="mesh-dark rounded-lg p-4 text-white">
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/52">Campaign pulse</p>
                      <div className="mt-4 grid grid-cols-3 gap-2">
                        {['Likes', 'Matches', 'Rate'].map((label, index) => (
                          <div key={label}>
                            <p className="text-2xl font-extrabold">{[48, 12, '25%'][index]}</p>
                            <p className="text-xs text-white/52">{label}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="float-card-delay absolute bottom-4 right-0 hidden w-56 rounded-lg border border-ink/10 bg-white/90 p-4 shadow-lift backdrop-blur md:block">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/42">Match unlocked</p>
              <div className="mt-4 flex -space-x-3">
                <span className="h-12 w-12 rounded-full border-4 border-white bg-gradient-to-br from-[#ff5c35] to-[#f6c453]" />
                <span className="h-12 w-12 rounded-full border-4 border-white bg-gradient-to-br from-[#6557ff] to-[#00b894]" />
              </div>
              <p className="mt-4 text-sm font-bold leading-6 text-ink/66">Both sides liked the partnership angle.</p>
            </div>
          </div>
        </section>

        <section className="overflow-hidden border-y border-ink/10 bg-white/[0.58] py-4 backdrop-blur">
          <div className="marquee-track flex w-max gap-3">
            {[...partnerLogos, ...partnerLogos].map((logo, index) => (
              <span key={`${logo}-${index}`} className="rounded-full border border-ink/10 bg-white px-5 py-2 text-sm font-extrabold text-ink/56">
                {logo}
              </span>
            ))}
          </div>
        </section>

        <section id="story" className="page-shell py-16 sm:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <div className="eyebrow">Scroll the workflow</div>
            <h2 className="mt-5 section-heading">
              From first impression to ready-to-message, every screen has a job.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.label} className="scroll-lift glass-panel p-5" style={{ animationDelay: `${index * 120}ms` }}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-ink text-sm font-extrabold text-white">
                  0{index + 1}
                </span>
                <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.16em] text-ink/42">{step.label}</p>
                <h3 className="mt-3 text-2xl font-extrabold leading-tight text-ink">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ink/60">{step.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="page-shell pb-16">
          <div className="mesh-dark overflow-hidden rounded-[1.25rem] px-5 py-8 text-white sm:px-8 lg:px-10">
            <div className="grid gap-8 md:grid-cols-[1fr_0.78fr] md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/50">CreatorSync workspace</p>
                <h2 className="mt-3 max-w-3xl text-3xl font-extrabold leading-tight sm:text-5xl">
                  Make the next partnership feel less like cold outreach and more like obvious timing.
                </h2>
              </div>
              <div>
                <p className="text-base leading-7 text-white/66">
                  Build a profile, discover relevant collaborators, match through mutual intent, and keep traction visible.
                </p>
                <Link to="/register" className="mt-6 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-extrabold text-ink transition hover:-translate-y-0.5">
                  Create your profile
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default LandingPage;

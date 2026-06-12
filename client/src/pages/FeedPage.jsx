import React from 'react';
import CategoryTag from '../components/CategoryTag';

const brandProfiles = [
  {
    id: 'glowhaus',
    name: 'GlowHaus',
    category: 'Beauty',
    audience: 'Gen Z skincare buyers',
    budget: 'Premium',
    location: 'Mumbai, India',
    campaign: 'Creator-led launch for a clean SPF serum with reels, routine content, and launch-week stories.',
    tags: ['Beauty', 'Lifestyle', 'Health & Fitness'],
    fit: 92,
    gradient: 'from-[#ff5c35] via-[#f6c453] to-[#6557ff]',
  },
  {
    id: 'wildmode',
    name: 'WildMode',
    category: 'Fashion',
    audience: 'Streetwear shoppers',
    budget: 'Mid',
    location: 'Bengaluru, India',
    campaign: 'Capsule-drop storytelling for creators who can blend styling, movement, and everyday wear.',
    tags: ['Fashion', 'Entertainment', 'Lifestyle'],
    fit: 86,
    gradient: 'from-[#14171f] via-[#6557ff] to-[#00b894]',
  },
  {
    id: 'pixel-pantry',
    name: 'Pixel Pantry',
    category: 'Food & Beverage',
    audience: 'Urban food explorers',
    budget: 'Micro',
    location: 'Delhi, India',
    campaign: 'Short-form tasting notes and neighborhood discovery content for a new ready-to-cook range.',
    tags: ['Food & Beverage', 'Travel', 'Lifestyle'],
    fit: 79,
    gradient: 'from-[#00b894] via-[#3fd0b0] to-[#f6c453]',
  },
  {
    id: 'northline',
    name: 'Northline',
    category: 'Travel',
    audience: 'Premium weekend travelers',
    budget: 'Premium',
    location: 'Goa, India',
    campaign: 'Boutique-stay campaign looking for cinematic creators with strong saves and itinerary content.',
    tags: ['Travel', 'Photography', 'Lifestyle'],
    fit: 88,
    gradient: 'from-[#6557ff] via-[#8b7cff] to-[#ff5c35]',
  },
];

const BrandCard = ({ brand, index }) => (
  <article className="panel group overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
    <div className={`h-36 bg-gradient-to-br ${brand.gradient} p-4 text-white`}>
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/[0.18] px-3 py-1 text-xs font-extrabold backdrop-blur">
          Brand brief
        </span>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-extrabold text-ink">
          {brand.fit}% fit
        </span>
      </div>
      <div className="mt-10 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/[0.64]">{brand.category}</p>
          <h2 className="mt-1 text-3xl font-extrabold leading-none">{brand.name}</h2>
        </div>
        <span className="hidden h-12 w-12 rounded-lg border border-white/[0.24] bg-white/[0.14] backdrop-blur sm:block" />
      </div>
    </div>

    <div className="p-5">
      <div className="grid gap-2 sm:grid-cols-3">
        {[
          ['Audience', brand.audience],
          ['Budget', brand.budget],
          ['Location', brand.location],
        ].map(([label, value]) => (
          <div key={label} className="rounded-lg bg-ink/[0.035] px-3 py-2">
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink/38">{label}</p>
            <p className="mt-1 truncate text-sm font-extrabold text-ink">{value}</p>
          </div>
        ))}
      </div>

      <p className="mt-4 text-sm leading-6 text-ink/[0.64]">{brand.campaign}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {brand.tags.map((tag, tagIndex) => (
          <CategoryTag key={tag} label={tag} index={tagIndex + index} />
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-ink/10 pt-4">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-ink/42">Open brief</p>
        <span className="rounded-full bg-ink px-3 py-1.5 text-sm font-extrabold text-white transition group-hover:bg-[#6557ff]">
          Review
        </span>
      </div>
    </div>
  </article>
);

const FeedPage = () => {
  return (
    <div className="page-shell">
      <div className="mx-auto max-w-6xl">
        <div className="glass-panel flex flex-col gap-5 p-5 md:flex-row md:items-end md:justify-between sm:p-6">
          <div>
            <div className="eyebrow">Brand discovery</div>
            <h1 className="mt-4 page-title">Browse brand briefs</h1>
            <p className="page-lead">
              A curated brand-only board for creators to review campaigns, fit signals, and collaboration context without swiping.
            </p>
          </div>
          <span className="w-fit rounded-full border border-ink/10 bg-white/[0.78] px-4 py-2 text-sm font-extrabold text-ink/[0.58]">
            {brandProfiles.length} active briefs
          </span>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {brandProfiles.map((brand, index) => (
            <BrandCard key={brand.id} brand={brand} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeedPage;

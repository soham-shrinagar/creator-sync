import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { daysUntil, deliverableRows, money, niches } from '../../components/campaignUtils';
import RecommendedCampaignCard from '../../components/RecommendedCampaignCard';
import { useAuth } from '../../context/AuthContext';
import useRecommendations from '../../hooks/useRecommendations';

const DealDiscoveryPage = () => {
  const { user } = useAuth();
  const [campaigns, setCampaigns] = useState([]);
  const [filters, setFilters] = useState({ contentType: '', niche: '', location: '', minPay: '', maxPay: '', sort: 'newest' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { recommendations, loading: recommendationsLoading, registerView, trackEvent } = useRecommendations(20);

  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setLoading(true);
    api.get(`/campaigns/discover?${params.toString()}`)
      .then(({ data }) => setCampaigns(data))
      .catch((err) => setError(err.response?.data?.message || 'Could not load deals'))
      .finally(() => setLoading(false));
  }, [filters]);

  const update = (key, value) => setFilters((current) => ({ ...current, [key]: value }));

  return (
    <div className="page-shell">
      <div className="border-b border-ink/10 pb-6">
        <div className="eyebrow">Creator Deals</div>
        <h1 className="mt-4 page-title">Open Deals</h1>
      </div>

      {recommendations.length ? (
        <section className="mt-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 className="text-2xl font-extrabold text-ink">Deals you&apos;ll love</h2>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {recommendations.slice(0, 5).map((recommendation) => (
              <RecommendedCampaignCard
                key={recommendation.targetId}
                recommendation={recommendation}
                registerView={registerView}
                onTrack={trackEvent}
              />
            ))}
          </div>
        </section>
      ) : recommendationsLoading ? (
        <div className="mt-6 flex gap-4 overflow-hidden">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-72 min-w-[18rem] animate-pulse rounded-lg border border-ink/10 bg-white" />
          ))}
        </div>
      ) : null}

      <div className="mt-6 grid gap-3 rounded-lg border border-ink/10 bg-white/85 p-4 lg:grid-cols-6">
        <select className="field" value={filters.contentType} onChange={(event) => update('contentType', event.target.value)}>
          <option value="">Any content</option>
          <option value="reel">Reels</option>
          <option value="story">Stories</option>
          <option value="static_post">Static Posts</option>
        </select>
        <input className="field" type="number" placeholder="Min pay" value={filters.minPay} onChange={(event) => update('minPay', event.target.value)} />
        <input className="field" type="number" placeholder="Max pay" value={filters.maxPay} onChange={(event) => update('maxPay', event.target.value)} />
        <select className="field" value={filters.niche} onChange={(event) => update('niche', event.target.value)}>
          <option value="">All niches</option>
          {niches.map((niche) => <option key={niche} value={niche}>{niche}</option>)}
        </select>
        <input className="field" placeholder="Location" value={filters.location} onChange={(event) => update('location', event.target.value)} />
        <select className="field" value={filters.sort} onChange={(event) => update('sort', event.target.value)}>
          <option value="newest">Newest</option>
          <option value="highest_pay">Highest Pay</option>
          <option value="deadline">Deadline Soonest</option>
        </select>
      </div>

      {error ? <div className="mt-5 rounded-lg border border-[#d64f4f]/25 bg-[#fff0ef] px-4 py-3 text-sm font-bold text-[#a8322b]">{error}</div> : null}

      {loading ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">{Array.from({ length: 4 }).map((_, index) => <div key={index} className="h-72 animate-pulse rounded-lg border border-ink/10 bg-white" />)}</div>
      ) : campaigns.length ? (
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {campaigns.map((campaign) => {
            const minFollowers = campaign.requirements?.minFollowers || 0;
            const followerCount = user?.follower_count || 0;
            const blocked = minFollowers > followerCount;
            const endsIn = daysUntil(campaign.applicationDeadline);
            return (
              <article key={campaign._id} className={`panel p-5 ${blocked ? 'opacity-60' : ''}`}>
                <div className="flex gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink text-lg font-extrabold text-white">
                    {(campaign.brandProfile?.displayName || campaign.brand?.name || 'B').slice(0, 1)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-extrabold text-ink">{campaign.brandProfile?.displayName || campaign.brand?.name || 'Brand'}</p>
                    <p className="text-sm font-bold text-ink/45">{campaign.brandProfile?.brandCategory || 'Brand campaign'}</p>
                  </div>
                </div>
                <h2 className="mt-5 text-2xl font-extrabold text-ink">{campaign.title}</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {deliverableRows(campaign).map((item) => <span key={item.key} className="rounded-full bg-ink/[0.06] px-3 py-1 text-xs font-bold">{item.label} x {item.count}</span>)}
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="label">Pay per creator</p>
                    <p className="text-2xl font-extrabold text-[#0f7655]">{money(campaign.budgetPerCreator)}</p>
                  </div>
                  <span className={`rounded-full px-3 py-1 text-xs font-extrabold ${endsIn !== null && endsIn < 3 ? 'bg-[#ffe1df] text-[#a8322b]' : 'bg-ink/[0.06] text-ink/55'}`}>
                    {endsIn === null ? 'Deadline open' : `Ends in ${endsIn} days`}
                  </span>
                </div>
                <div className="mt-5">
                  {blocked ? (
                    <button type="button" disabled className="btn-secondary w-full">Requires {minFollowers.toLocaleString('en-IN')} followers</button>
                  ) : (
                    <Link className="btn-primary w-full" to={`/creator/deals/${campaign._id}`}>View Deal</Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="panel mt-6 p-8 text-center">
          <h2 className="text-2xl font-extrabold">No open deals match your filters</h2>
        </div>
      )}
    </div>
  );
};

export default DealDiscoveryPage;

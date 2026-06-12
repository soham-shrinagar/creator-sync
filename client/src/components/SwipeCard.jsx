import React, { useState } from 'react';
import CategoryTag from './CategoryTag';

const SwipeCard = ({ profile, onSwipe }) => {
  const [animating, setAnimating] = useState(null);
  const BASE_URL = 'http://localhost:5001';

  const handleSwipe = (action) => {
    setAnimating(action);
    setTimeout(() => {
      onSwipe(profile.user._id, action);
      setAnimating(null);
    }, 400);
  };

  const avatarSrc = profile.avatar
    ? `${BASE_URL}/uploads/${profile.avatar}`
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.displayName)}&background=4b7f75&color=fff&size=300`;

  const tags = profile.role === 'influencer' ? profile.interests : profile.campaignInterests;

  const animClass = animating === 'like'
    ? 'animate-swipe-right'
    : animating === 'pass'
      ? 'animate-swipe-left'
      : '';

  const stats = profile.role === 'influencer'
    ? [
        { label: 'Platform', value: profile.platform || '—' },
        {
          label: 'Followers',
          value: profile.followerCount >= 1000
            ? `${(profile.followerCount / 1000).toFixed(1)}K`
            : profile.followerCount || '—',
        },
        { label: 'Engagement', value: profile.engagementRate ? `${profile.engagementRate}%` : '—' },
      ]
    : [
        { label: 'Category', value: profile.brandCategory || '—' },
        { label: 'Budget', value: profile.budgetTier || '—' },
        { label: 'Audience', value: profile.targetAudience || '—' },
      ];

  return (
    <div className={`relative w-full max-w-[27rem] ${animClass}`}>
      <div className="absolute -left-4 top-8 h-24 w-24 rounded-full bg-[#ff5c35]/[0.18] blur-2xl" />
      <div className="absolute -right-5 bottom-20 h-28 w-28 rounded-full bg-[#6557ff]/[0.18] blur-2xl" />
      <article className="relative overflow-hidden rounded-[1.25rem] border border-ink/10 bg-white shadow-[0_30px_90px_rgba(20,23,31,0.18)]">
        <div className="relative h-[25rem] overflow-hidden bg-ink">
          <img src={avatarSrc} alt={profile.displayName} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11131b] via-[#11131b]/[0.24] to-transparent" />
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/28 to-transparent" />

          <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-extrabold capitalize text-ink/68 backdrop-blur">
              {profile.role}
            </span>
            {profile.location ? (
              <span className="rounded-full bg-ink/70 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                {profile.location}
              </span>
            ) : null}
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <div className="mb-3 inline-flex rounded-full bg-white/[0.12] px-3 py-1 text-xs font-bold text-white/[0.76] backdrop-blur">
              Ready for a brand-fit review
            </div>
            <h2 className="text-4xl font-extrabold leading-none text-white sm:text-5xl">{profile.displayName}</h2>
            {profile.role === 'influencer' && profile.handle ? (
              <p className="mt-1 text-sm text-white/75">{profile.handle}</p>
            ) : null}
          </div>
        </div>

        <div className="space-y-4 px-4 py-5 sm:px-5">
          {profile.bio ? <p className="text-sm leading-6 text-ink/65 line-clamp-3">{profile.bio}</p> : null}

          <div className="grid gap-2 border-y border-ink/10 py-3 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label} className="rounded-lg bg-gradient-to-br from-ink/[0.045] to-white px-3 py-2">
                <p className="text-xs font-bold uppercase tracking-[0.1em] text-ink/38">{item.label}</p>
                <p className="mt-1 truncate text-sm font-extrabold text-ink">{item.value}</p>
              </div>
            ))}
          </div>

          {tags?.length ? (
            <div className="flex flex-wrap gap-1.5">
              {tags.slice(0, 4).map((tag, index) => (
                <CategoryTag key={tag} label={tag} index={index} />
              ))}
            </div>
          ) : null}

          <div className="flex gap-2 pt-1">
            <button onClick={() => handleSwipe('pass')} className="btn-secondary flex-1">
              Pass
            </button>
            <button onClick={() => handleSwipe('like')} className="btn-primary flex-1">
              Like
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};

export default SwipeCard;

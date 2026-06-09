import React, { useState } from 'react';
import CategoryTag from './CategoryTag';

const SwipeCard = ({ profile, onSwipe }) => {
  const [animating, setAnimating] = useState(null);
  const BASE_URL = 'http://localhost:5000';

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
    <div className={`relative w-full max-w-[26rem] ${animClass}`}>
      <article className="relative overflow-hidden rounded-[2.2rem] border border-ink/10 bg-white/80 shadow-[0_28px_70px_rgba(57,46,30,0.14)] backdrop-blur-xl">
        <div className="relative h-[25rem] overflow-hidden">
          <img src={avatarSrc} alt={profile.displayName} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171d1b] via-[#171d1b]/20 to-transparent" />

          <div className="absolute left-5 right-5 top-5 flex items-center justify-between gap-3">
            <span className="rounded-full bg-white/85 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink soft-ring">
              {profile.role}
            </span>
            {profile.location ? (
              <span className="rounded-full bg-ink/70 px-3 py-1.5 text-xs font-medium text-linen backdrop-blur">
                {profile.location}
              </span>
            ) : null}
          </div>

          <div className="absolute bottom-5 left-5 right-5">
            <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] text-white">{profile.displayName}</h2>
            {profile.role === 'influencer' && profile.handle ? (
              <p className="mt-2 text-sm font-medium text-white/78">{profile.handle}</p>
            ) : null}
          </div>
        </div>

        <div className="space-y-6 px-5 py-6 sm:px-6">
          {profile.bio ? <p className="text-sm leading-7 text-ink/70">{profile.bio}</p> : null}

          <div className="grid gap-4 border-y border-ink/10 py-4 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/40">{item.label}</p>
                <p className="mt-2 text-sm font-semibold leading-6 text-ink">{item.value}</p>
              </div>
            ))}
          </div>

          {tags?.length ? (
            <div className="flex flex-wrap gap-2">
              {tags.slice(0, 5).map((tag, index) => (
                <CategoryTag key={tag} label={tag} index={index} />
              ))}
            </div>
          ) : null}

          <div className="flex gap-3">
            <button onClick={() => handleSwipe('pass')} className="btn-secondary flex-1 border-clay-200 text-clay-700">
              Pass
            </button>
            <button onClick={() => handleSwipe('like')} className="btn-primary flex-1 bg-ink">
              Like
            </button>
          </div>
        </div>
      </article>
    </div>
  );
};

export default SwipeCard;

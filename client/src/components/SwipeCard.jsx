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
    <div className={`relative w-full max-w-[24rem] ${animClass}`}>
      <article className="overflow-hidden rounded-[1.75rem] border border-ink/8 bg-white/85 shadow-[0_20px_50px_rgba(57,46,30,0.1)]">
        <div className="relative h-[22rem] overflow-hidden">
          <img src={avatarSrc} alt={profile.displayName} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#171d1b] via-[#171d1b]/15 to-transparent" />

          <div className="absolute left-4 right-4 top-4 flex items-center justify-between gap-2">
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs capitalize text-ink/60">
              {profile.role}
            </span>
            {profile.location ? (
              <span className="rounded-full bg-ink/65 px-2.5 py-1 text-xs text-linen backdrop-blur">
                {profile.location}
              </span>
            ) : null}
          </div>

          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-white">{profile.displayName}</h2>
            {profile.role === 'influencer' && profile.handle ? (
              <p className="mt-1 text-sm text-white/75">{profile.handle}</p>
            ) : null}
          </div>
        </div>

        <div className="space-y-4 px-4 py-5 sm:px-5">
          {profile.bio ? <p className="text-sm leading-6 text-ink/65 line-clamp-3">{profile.bio}</p> : null}

          <div className="grid gap-3 border-y border-ink/8 py-3 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label}>
                <p className="text-xs text-ink/42">{item.label}</p>
                <p className="mt-1 text-sm font-medium text-ink">{item.value}</p>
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
            <button onClick={() => handleSwipe('pass')} className="btn-secondary flex-1 border-clay-200 text-clay-700">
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

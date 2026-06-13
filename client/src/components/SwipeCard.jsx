import React from 'react';
import CategoryTag from './CategoryTag';
import { avatarUrl } from '../utils/images';

const SwipeCard = ({ profile, onSwipe }) => {
  const avatarSrc = avatarUrl(profile, profile.displayName);

  const isCreator = profile.role === 'influencer' || profile.role === 'creator';
  const tags = isCreator ? profile.interests : profile.campaignInterests;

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
    <article className="group flex min-h-full flex-col overflow-hidden rounded-lg border border-ink/10 bg-white shadow-[0_18px_50px_rgba(8,7,11,0.08)] transition duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-[0_28px_80px_rgba(8,7,11,0.13)]">
      <div className="flex min-h-full flex-1 flex-col">
        <div className="relative aspect-[16/10] overflow-hidden border-b border-ink/10 bg-ink/[0.035]">
          <img src={avatarSrc} alt={profile.displayName} className="h-full w-full object-cover" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#08070b]/40 to-transparent" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
          <div className="min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h2 className="break-words text-2xl font-extrabold leading-tight text-ink">{profile.displayName}</h2>
                {isCreator && profile.handle ? (
                  <p className="mt-1 break-words text-sm font-bold text-[#4140c8]">{profile.handle}</p>
                ) : null}
              </div>
              <span className="shrink-0 rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-bold capitalize text-ink/55">
                {profile.role}
              </span>
            </div>
            {profile.location ? (
              <p className="mt-2 text-sm font-bold text-ink/45">{profile.location}</p>
            ) : null}
          </div>

          <div className="min-h-[4.5rem]">
            {profile.bio ? (
              <p className="text-sm leading-6 text-ink/65 line-clamp-3">{profile.bio}</p>
            ) : (
              <p className="text-sm leading-6 text-ink/38">No bio added yet.</p>
            )}
          </div>

          <div className="grid gap-2 border-y border-ink/10 py-3 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label} className="min-w-0 rounded-lg bg-ink/[0.035] px-3 py-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.11em] text-ink/38">{item.label}</p>
                <p className="mt-1 break-words text-sm font-extrabold leading-tight text-ink sm:text-base">{item.value}</p>
              </div>
            ))}
          </div>

          <div className="min-h-[2.5rem]">
            {tags?.length ? (
              <div className="flex flex-wrap gap-1.5">
                {tags.slice(0, 5).map((tag, index) => (
                  <CategoryTag key={tag} label={tag} index={index} />
                ))}
              </div>
            ) : (
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/35">No categories yet</p>
            )}
          </div>

          <div className="mt-auto flex gap-2 pt-1">
            <button
              onClick={() => onSwipe(profile.user._id, 'like')}
              disabled={profile.likedByMe}
              className={`inline-flex flex-1 items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition ${
                profile.likedByMe
                  ? 'border border-ink/10 bg-ink/[0.05] text-ink/45'
                  : 'bg-ink text-white hover:bg-ink/88'
              }`}
            >
              {profile.likedByMe ? 'Liked' : 'Like'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default SwipeCard;

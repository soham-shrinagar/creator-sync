import React from 'react';
import { Link } from 'react-router-dom';
import CategoryTag from './CategoryTag';
import { avatarUrl } from '../utils/images';

const SwipeCard = ({ profile, onSwipe }) => {
  const avatarSrc = avatarUrl(profile, profile.displayName);
  const profilePath = `/profile/${profile.user._id}`;

  const isCreator = profile.role === 'influencer' || profile.role === 'creator';
  const tags = isCreator ? profile.interests : profile.campaignInterests;

  const stats = profile.role === 'influencer' || profile.role === 'creator'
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
      <Link
        to={profilePath}
        className="relative block aspect-[5/4] overflow-hidden border-b border-ink/10 bg-[linear-gradient(180deg,rgba(8,7,11,0.03)_0%,rgba(8,7,11,0.06)_100%)]"
        aria-label={`View ${profile.displayName}'s profile`}
      >
        <img
          src={avatarSrc}
          alt={profile.displayName}
          className="h-full w-full object-contain p-4 transition duration-300 group-hover:scale-[1.02]"
        />
        <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-ink/70 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white opacity-0 transition duration-300 group-hover:opacity-100">
          View profile
        </span>
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-4 p-4 sm:p-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0">
              <Link
                to={profilePath}
                className="break-words text-2xl font-extrabold leading-tight text-ink transition hover:text-[#4140c8]"
              >
                {profile.displayName}
              </Link>
              {isCreator && profile.handle ? (
                <p className="mt-1 break-words text-sm font-bold text-[#4140c8]">{profile.handle}</p>
              ) : null}
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              {typeof profile.fitPercent === 'number' ? (
                <span className="rounded-full bg-[#4140c8] px-3 py-1 text-xs font-extrabold text-white">
                  {profile.fitPercent}% fit
                </span>
              ) : null}
              <span className="rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-bold capitalize text-ink/55">
                {profile.role}
              </span>
            </div>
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
            type="button"
            onClick={() => onSwipe(profile.user._id, 'like')}
            disabled={profile.likedByMe}
            className={`inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-bold transition ${
              profile.likedByMe
                ? 'border border-ink/10 bg-ink/[0.05] text-ink/45'
                : 'bg-ink text-white hover:bg-ink/88'
            }`}
          >
            {profile.likedByMe ? 'Liked' : 'Like'}
          </button>
        </div>
      </div>
    </article>
  );
};

export default SwipeCard;

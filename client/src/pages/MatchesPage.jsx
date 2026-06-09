import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import CategoryTag from '../components/CategoryTag';

const BASE_URL = 'http://localhost:5000';

const MatchesPage = () => {
  const navigate = useNavigate();
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const { data } = await api.get('/matches');
        setMatches(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load matches');
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-32 animate-pulse rounded-[2rem] bg-white/72" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="panel p-8 sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">Matches</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink">Couldn&apos;t load matches</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink/62">{error}</p>
        </div>
      </div>
    );
  }

  if (!matches.length) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="panel p-8 sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">No matches yet</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink">The right ones will build up here</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink/62">
            Keep swiping and mutual interest will turn this into a clean, living shortlist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-end">
        <div>
          <div className="eyebrow">Mutual connections</div>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-[-0.045em] text-ink sm:text-6xl">
            Every match, organized without the clutter.
          </h1>
        </div>
        <p className="max-w-xl text-base leading-8 text-ink/62">
          Open any profile to review details again, compare fit, and decide which partnership deserves your next step.
        </p>
      </div>

      <div className="panel overflow-hidden">
        {matches.map(({ matchId, matchedAt, profile }, index) => {
          const avatarSrc = profile.avatar
            ? `${BASE_URL}/uploads/${profile.avatar}`
            : `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.displayName)}&background=4b7f75&color=fff&size=200`;
          const tags = profile.role === 'influencer' ? profile.interests : profile.campaignInterests;

          return (
            <button
              key={matchId}
              onClick={() => navigate(`/profile/${profile.user._id}`)}
              className={`grid w-full gap-5 px-5 py-5 text-left transition hover:bg-ink/[0.03] sm:grid-cols-[88px_1fr_auto] sm:items-center sm:px-6 ${
                index ? 'border-t border-ink/10' : ''
              }`}
            >
              <img src={avatarSrc} alt={profile.displayName} className="h-20 w-20 rounded-[1.4rem] object-cover shadow-soft" />

              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-ink">{profile.displayName}</h2>
                  <span className="rounded-full border border-ink/10 bg-white/76 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/46">
                    {profile.role}
                  </span>
                </div>
                <p className="mt-2 text-sm text-ink/52">Matched on {new Date(matchedAt).toLocaleDateString()}</p>
                {tags?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {tags.slice(0, 4).map((tag, tagIndex) => (
                      <CategoryTag key={tag} label={tag} index={tagIndex} />
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="justify-self-start sm:justify-self-end">
                <span className="text-sm font-semibold text-clay-600">Open profile</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MatchesPage;

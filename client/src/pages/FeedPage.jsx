import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import SwipeCard from '../components/SwipeCard';
import MatchModal from '../components/MatchModal';

const discoveryNotes = [
  'Profiles surface based on role compatibility, not randomness.',
  'Passing keeps the feed moving without clutter.',
  'Mutual likes instantly turn into visible matches.',
];

const FeedPage = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [matchProfile, setMatchProfile] = useState(null);

  const fetchFeed = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/swipe/feed');
      setProfiles(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not load your discovery feed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeed();
  }, []);

  const currentProfile = profiles[0];

  const handleSwipe = async (toUserId, action) => {
    const swipedProfile = profiles.find((profile) => profile.user._id === toUserId);

    try {
      const { data } = await api.post('/swipe', { toUserId, action });
      setProfiles((current) => current.slice(1));
      if (action === 'like' && data.matchCreated && swipedProfile) {
        setMatchProfile(swipedProfile);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Swipe failed');
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1fr_0.8fr]">
          <div className="h-48 animate-pulse rounded-[2rem] bg-white/65" />
          <div className="mx-auto h-[44rem] w-full max-w-[26rem] animate-pulse rounded-[2.2rem] bg-white/75" />
          <div className="h-48 animate-pulse rounded-[2rem] bg-white/65" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="panel p-8 sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">Discovery feed</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink">Couldn&apos;t load the feed</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink/62">{error}</p>
          <button onClick={fetchFeed} className="btn-primary mt-8">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1fr_0.8fr] lg:items-start">
        <section className="max-w-sm">
          <div className="eyebrow">Discovery</div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
            Swipe through the profiles that feel right.
          </h1>
          <p className="mt-5 text-base leading-8 text-ink/64">
            The feed stays focused so you can judge fit fast, without wading through a noisy directory.
          </p>

          <div className="mt-8 space-y-4 border-t border-ink/10 pt-5">
            {discoveryNotes.map((note) => (
              <div key={note} className="flex gap-4">
                <span className="mt-2 h-2 w-2 rounded-full bg-tide-400" />
                <p className="text-sm leading-7 text-ink/62">{note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="flex justify-center">
          {currentProfile ? (
            <SwipeCard profile={currentProfile} onSwipe={handleSwipe} />
          ) : (
            <div className="panel w-full max-w-xl p-8 text-center sm:p-10">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">You&apos;re caught up</p>
              <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink">No more profiles right now</h2>
              <p className="mx-auto mt-4 max-w-md text-base leading-7 text-ink/62">
                Check back in a little while for fresh collaborators, or refresh the feed to see if someone new arrived.
              </p>
              <button onClick={fetchFeed} className="btn-primary mt-8">
                Refresh feed
              </button>
            </div>
          )}
        </section>

        <section className="lg:pt-10">
          <div className="rounded-[2rem] border border-ink/10 bg-white/62 p-6 shadow-soft">
            <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">How to evaluate</p>
            <div className="mt-6 space-y-5">
              <div className="story-grid pb-4">
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">Audience fit</p>
                <p className="mt-2 text-sm leading-7 text-ink/62">Look for overlapping interests, tone, and demographic relevance.</p>
              </div>
              <div className="story-grid pb-4">
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">Collaboration style</p>
                <p className="mt-2 text-sm leading-7 text-ink/62">Use bios, campaign types, and availability to gauge working chemistry.</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">Move decisively</p>
                <p className="mt-2 text-sm leading-7 text-ink/62">A quick pass is cleaner than indecision, and mutual likes are surfaced immediately.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {matchProfile ? <MatchModal matchedProfile={matchProfile} onClose={() => setMatchProfile(null)} /> : null}
    </div>
  );
};

export default FeedPage;

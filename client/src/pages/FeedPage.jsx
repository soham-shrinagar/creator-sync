import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import SwipeCard from '../components/SwipeCard';
import MatchModal from '../components/MatchModal';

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
      <div className="page-shell flex justify-center">
        <div className="h-[38rem] w-full max-w-[24rem] animate-pulse rounded-[1.75rem] bg-white/70" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-shell flex justify-center py-12">
        <div className="panel w-full max-w-md p-8 text-center">
          <h2 className="page-title">Couldn&apos;t load the feed</h2>
          <p className="page-lead mx-auto">{error}</p>
          <button onClick={fetchFeed} className="btn-primary mt-6">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <div className="mx-auto max-w-md text-center">
        <h1 className="page-title">Discover</h1>
        <p className="page-lead mx-auto">
          Swipe through profiles that match your role. Like to connect, pass to keep moving.
        </p>
      </div>

      <div className="mx-auto mt-8 flex max-w-md justify-center">
        {currentProfile ? (
          <SwipeCard profile={currentProfile} onSwipe={handleSwipe} />
        ) : (
          <div className="panel w-full p-8 text-center">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">
              You&apos;re caught up
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink/58">
              Check back later for fresh collaborators, or refresh to see if someone new arrived.
            </p>
            <button onClick={fetchFeed} className="btn-primary mt-6">
              Refresh feed
            </button>
          </div>
        )}
      </div>

      {matchProfile ? <MatchModal matchedProfile={matchProfile} onClose={() => setMatchProfile(null)} /> : null}
    </div>
  );
};

export default FeedPage;

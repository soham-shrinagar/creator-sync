import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import SwipeCard from '../components/SwipeCard';

const FeedPage = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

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

  const handleSwipe = async (toUserId, action) => {
    try {
      await api.post('/swipe', { toUserId, action });
      setProfiles((current) => current.map((profile) => (
        profile.user._id === toUserId ? { ...profile, likedByMe: true } : profile
      )));
    } catch (err) {
      setError(err.response?.data?.message || 'Could not like this profile');
    }
  };

  if (loading) {
    return (
      <div className="page-shell flex justify-center">
        <div className="grid w-full max-w-5xl gap-4 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-72 animate-pulse rounded-lg border border-ink/10 bg-white shadow-soft" />
          ))}
        </div>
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
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col gap-5 border-b border-ink/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="eyebrow">Discovery queue</div>
            <h1 className="mt-4 page-title">Discover</h1>
            <p className="page-lead">
              Scroll through profiles that match your role. Like anyone worth revisiting; cards stay in place.
            </p>
          </div>
          <button onClick={fetchFeed} className="btn-secondary w-fit">
            Refresh
          </button>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-5xl">
        {profiles.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {profiles.map((profile) => (
              <SwipeCard key={profile._id} profile={profile} onSwipe={handleSwipe} />
            ))}
          </div>
        ) : (
          <div className="panel w-full p-8 text-center">
            <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-ink">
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
    </div>
  );
};

export default FeedPage;

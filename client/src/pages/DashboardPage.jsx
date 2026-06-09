import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import StatCard from '../components/StatCard';

const BASE_URL = 'http://localhost:5000';

const getRelativeTime = (dateString) => {
  const now = new Date();
  const target = new Date(dateString);
  const diffMs = now - target;
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffMinutes = Math.floor(diffMs / (1000 * 60));

  if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffMinutes > 0) return `${diffMinutes} minute${diffMinutes > 1 ? 's' : ''} ago`;
  return 'Just now';
};

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/analytics/dashboard');
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load dashboard');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="h-72 animate-pulse rounded-[2.4rem] bg-white/76" />
          <div className="grid gap-4 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-40 animate-pulse rounded-[1.8rem] bg-white/76" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="panel p-8 sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">Dashboard</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink">Couldn&apos;t load dashboard</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink/62">{error}</p>
        </div>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="panel p-8 sm:p-10">
          <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] text-ink">No dashboard data</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.08fr_0.92fr]">
        <section className="panel p-7 sm:p-9">
          <div className="eyebrow">Performance overview</div>
          <h1 className="mt-6 font-display text-5xl font-semibold tracking-[-0.05em] text-ink sm:text-6xl">
            Your collaboration momentum at a glance.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-ink/62">
            Use this view to understand how often interest is turning into actual matches and where your profile is gaining traction.
          </p>

          <div className="mt-10 grid gap-5 border-t border-ink/10 pt-6 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/40">Match rate</p>
              <p className="mt-2 font-display text-5xl font-semibold tracking-[-0.05em] text-clay-600">{stats.matchRate}%</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/40">Likes sent</p>
              <p className="mt-2 text-2xl font-semibold text-ink">{stats.likesSent}</p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/40">Passes sent</p>
              <p className="mt-2 text-2xl font-semibold text-ink">{stats.passesSent}</p>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <StatCard label="Total Matches" value={stats.totalMatches} color="brand" />
          <StatCard label="Likes Received" value={stats.likesReceived} color="teal" />
          <StatCard label="Match Rate" value={`${stats.matchRate}%`} color="orange" sub={`${stats.likesSent} likes sent`} />
          <StatCard label="Profile Views" value={stats.profileViews} color="rose" sub={`${stats.passesSent} passes sent`} />
        </section>
      </div>

      <section className="mt-10 panel overflow-hidden">
        <div className="border-b border-ink/10 px-6 py-6 sm:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">Recent activity</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink">Recent matches</h2>
        </div>

        {stats.recentMatches?.length ? (
          <div>
            {stats.recentMatches.map(({ matchId, matchedAt, profile }, index) => {
              const avatarSrc = profile.avatar
                ? `${BASE_URL}/uploads/${profile.avatar}`
                : `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.displayName)}&background=4b7f75&color=fff&size=200`;

              return (
                <Link
                  key={matchId}
                  to={`/profile/${profile.user._id}`}
                  className={`grid gap-4 px-6 py-5 transition hover:bg-ink/[0.03] sm:grid-cols-[72px_1fr_auto] sm:items-center sm:px-8 ${
                    index ? 'border-t border-ink/10' : ''
                  }`}
                >
                  <img src={avatarSrc} alt={profile.displayName} className="h-16 w-16 rounded-[1.2rem] object-cover shadow-soft" />
                  <div>
                    <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{profile.displayName}</p>
                    <p className="mt-1 text-sm capitalize text-ink/52">{profile.role}</p>
                  </div>
                  <p className="text-sm font-medium text-ink/48">{getRelativeTime(matchedAt)}</p>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className="px-6 py-10 text-center text-base text-ink/56 sm:px-8">
            No recent matches yet.
          </div>
        )}
      </section>
    </div>
  );
};

export default DashboardPage;

import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import CategoryTag from '../components/CategoryTag';
import MatchModal from '../components/MatchModal';
import { useAuth } from '../context/AuthContext';

const BASE_URL = 'http://localhost:5000';

const DetailGrid = ({ items }) => (
  <div className="grid gap-4 sm:grid-cols-2">
    {items.map((item) => (
      <div key={item.label} className="rounded-2xl border border-ink/8 bg-white/50 px-4 py-3">
        <p className="text-xs text-ink/45">{item.label}</p>
        <p className="mt-1 text-sm font-medium text-ink">
          {item.value === 0 ? '0' : item.value || '—'}
        </p>
      </div>
    ))}
  </div>
);

const ProfilePage = () => {
  const { user } = useAuth();
  const { userId } = useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [actionError, setActionError] = useState('');
  const [matchProfile, setMatchProfile] = useState(null);

  const isOwnProfile = !userId;

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      setLoadError('');
      setActionError('');
      try {
        const { data } = await api.get(isOwnProfile ? '/profile/me' : `/profile/${userId}`);
        setProfile(data);
      } catch (err) {
        setLoadError(err.response?.data?.message || 'Could not load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [isOwnProfile, userId]);

  const handleSwipe = async (action) => {
    try {
      setActionError('');
      const { data } = await api.post('/swipe', { toUserId: profile.user._id, action });
      if (action === 'like' && data.matchCreated) {
        setMatchProfile(profile);
      }
      if (action === 'pass') {
        navigate('/feed');
      }
    } catch (err) {
      setActionError(err.response?.data?.message || 'Action failed');
    }
  };

  if (loading) {
    return (
      <div className="page-shell">
        <div className="h-[28rem] animate-pulse rounded-2xl bg-white/70" />
      </div>
    );
  }

  if (loadError || !profile) {
    return (
      <div className="page-shell flex justify-center py-12">
        <div className="panel w-full max-w-md p-8 text-center">
          <h2 className="page-title">Profile unavailable</h2>
          <p className="page-lead mx-auto">{loadError || 'This profile could not be found.'}</p>
        </div>
      </div>
    );
  }

  const avatarSrc = profile.avatar
    ? `${BASE_URL}/uploads/${profile.avatar}`
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.displayName)}&background=4b7f75&color=fff&size=240`;

  const tags = profile.role === 'influencer' ? profile.interests : profile.campaignInterests;
  const canSwipe = !isOwnProfile && profile.user?._id !== user?._id && profile.user?.role !== user?.role;

  const details = profile.role === 'influencer'
    ? [
        { label: 'Platform', value: profile.platform },
        { label: 'Followers', value: profile.followerCount || 0 },
        { label: 'Engagement', value: profile.engagementRate ? `${profile.engagementRate}%` : '—' },
        { label: 'Availability', value: profile.availability },
        { label: 'Past brands', value: profile.pastBrands?.length ? profile.pastBrands.join(', ') : '—' },
      ]
    : [
        { label: 'Category', value: profile.brandCategory },
        { label: 'Target audience', value: profile.targetAudience },
        { label: 'Budget tier', value: profile.budgetTier },
        { label: 'Campaign types', value: profile.campaignTypes?.length ? profile.campaignTypes.join(', ') : '—' },
        { label: 'Active campaigns', value: profile.activeCampaigns?.length ? profile.activeCampaigns.join(', ') : '—' },
      ];

  return (
    <div className="page-shell">
      {actionError ? (
        <div className="mb-5 rounded-2xl border border-clay-300/60 bg-clay-50 px-4 py-3 text-sm text-clay-700">
          {actionError}
        </div>
      ) : null}

      <section className="panel overflow-hidden">
        <div className="grid lg:grid-cols-[280px_1fr]">
          <div className="relative min-h-[18rem] overflow-hidden lg:min-h-[22rem]">
            <img src={avatarSrc} alt={profile.displayName} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c2320]/40 via-transparent to-transparent lg:hidden" />
          </div>

          <div className="p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-ink/8 bg-white/70 px-2.5 py-1 text-xs capitalize text-ink/50">
                {profile.role}
              </span>
              {profile.location ? (
                <span className="rounded-full border border-ink/8 bg-linen/80 px-2.5 py-1 text-xs text-ink/55">
                  {profile.location}
                </span>
              ) : null}
            </div>

            <h1 className="mt-4 font-display text-3xl font-semibold tracking-[-0.04em] text-ink sm:text-4xl">
              {profile.displayName}
            </h1>
            {profile.handle ? <p className="mt-2 text-base font-medium text-clay-600">{profile.handle}</p> : null}
            <p className="mt-4 max-w-2xl text-sm leading-7 text-ink/62">{profile.bio || 'No bio added yet.'}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {profile.website ? (
                <a href={profile.website} target="_blank" rel="noreferrer" className="btn-secondary text-sm">
                  Visit website
                </a>
              ) : null}

              {isOwnProfile ? (
                <Link to="/edit-profile" className="btn-primary text-sm">
                  Edit profile
                </Link>
              ) : canSwipe ? (
                <>
                  <button onClick={() => handleSwipe('pass')} className="btn-secondary border-clay-200 text-sm text-clay-700">
                    Pass
                  </button>
                  <button onClick={() => handleSwipe('like')} className="btn-primary text-sm">
                    Like profile
                  </button>
                </>
              ) : (
                <span className="rounded-full border border-ink/8 bg-white/70 px-3 py-2 text-sm text-ink/50">
                  View only
                </span>
              )}
            </div>

            {tags?.length ? (
              <div className="mt-5 flex flex-wrap gap-1.5">
                {tags.map((tag, index) => (
                  <CategoryTag key={tag} label={tag} index={index} />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink">
          {profile.role === 'influencer' ? 'Collaboration details' : 'Campaign details'}
        </h2>
        <div className="mt-4">
          <DetailGrid items={details} />
        </div>
      </section>

      {matchProfile ? <MatchModal matchedProfile={matchProfile} onClose={() => setMatchProfile(null)} /> : null}
    </div>
  );
};

export default ProfilePage;

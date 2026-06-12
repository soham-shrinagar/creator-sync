import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import CategoryTag from '../components/CategoryTag';
import { useAuth } from '../context/AuthContext';

const BASE_URL = 'http://localhost:5001';

const DetailGrid = ({ items }) => (
  <div className="grid gap-3 sm:grid-cols-2">
    {items.map((item) => (
      <div key={item.label} className="rounded-lg border border-ink/10 bg-white/[0.82] px-4 py-3 shadow-soft backdrop-blur transition hover:-translate-y-0.5">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink/42">{item.label}</p>
        <p className="mt-2 text-sm font-bold text-ink">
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
      await api.post('/swipe', { toUserId: profile.user._id, action });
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
        <div className="h-[28rem] animate-pulse rounded-lg border border-ink/10 bg-white" />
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
        <div className="mb-5 rounded-lg border border-[#ff7a1a]/25 bg-[#fff5ec] px-4 py-3 text-sm font-bold text-[#b64c00]">
          {actionError}
        </div>
      ) : null}

      <section className="panel overflow-hidden">
        <div className="grid lg:grid-cols-[340px_1fr]">
          <div className="relative min-h-[20rem] overflow-hidden bg-ink lg:min-h-[28rem]">
            <img src={avatarSrc} alt={profile.displayName} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#11131b]/[0.72] via-[#11131b]/[0.12] to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/[0.12] bg-white/[0.12] p-4 text-white backdrop-blur-xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-white/56">
                {profile.role === 'influencer' ? 'Creator profile' : 'Brand profile'}
              </p>
              <p className="mt-2 text-sm leading-6 text-white/[0.76]">
                {profile.role === 'influencer' ? 'Audience, proof, and partnership preferences.' : 'Campaign context, audience, and collaboration needs.'}
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-bold capitalize text-ink/50">
                {profile.role}
              </span>
              {profile.location ? (
                <span className="rounded-full border border-ink/10 bg-ink/[0.035] px-3 py-1 text-xs font-bold text-ink/55">
                  {profile.location}
                </span>
              ) : null}
            </div>

            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-none text-ink sm:text-5xl">
              {profile.displayName}
            </h1>
            {profile.handle ? <p className="mt-2 text-base font-bold text-[#4140c8]">{profile.handle}</p> : null}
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
                  <button onClick={() => handleSwipe('pass')} className="btn-secondary text-sm">
                    Pass
                  </button>
                  <button onClick={() => handleSwipe('like')} className="btn-primary text-sm">
                    Like profile
                  </button>
                </>
              ) : (
                <span className="rounded-full border border-ink/10 bg-white px-3 py-2 text-sm font-bold text-ink/50">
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

      <section className="mt-8 grid gap-5 lg:grid-cols-[0.78fr_1.22fr]">
        <div className="glass-panel p-5">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-ink/42">Fit snapshot</p>
          <h2 className="mt-4 text-2xl font-extrabold leading-tight text-ink">
            {profile.role === 'influencer' ? 'Collaboration details' : 'Campaign details'}
          </h2>
          <p className="mt-3 text-sm leading-6 text-ink/[0.58]">
            Review the signals that matter before a brand or creator gets your next message.
          </p>
        </div>
        <div>
          <DetailGrid items={details} />
        </div>
      </section>
    </div>
  );
};

export default ProfilePage;

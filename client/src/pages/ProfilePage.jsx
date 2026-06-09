import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import CategoryTag from '../components/CategoryTag';
import MatchModal from '../components/MatchModal';
import { useAuth } from '../context/AuthContext';

const BASE_URL = 'http://localhost:5000';

const Section = ({ title, children }) => (
  <section className="border-t border-ink/10 pt-6">
    <h3 className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink">{title}</h3>
    <div className="mt-4">{children}</div>
  </section>
);

const DetailGrid = ({ items }) => (
  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {items.map((item) => (
      <div key={item.label}>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/40">{item.label}</p>
        <p className="mt-2 text-sm font-semibold leading-7 text-ink">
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
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-[32rem] animate-pulse rounded-[2.4rem] bg-white/75" />
      </div>
    );
  }

  if (loadError || !profile) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <div className="panel p-8 sm:p-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/44">Profile</p>
          <h2 className="mt-3 font-display text-4xl font-semibold tracking-[-0.04em] text-ink">Profile unavailable</h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink/62">
            {loadError || 'This profile could not be found.'}
          </p>
        </div>
      </div>
    );
  }

  const avatarSrc = profile.avatar
    ? `${BASE_URL}/uploads/${profile.avatar}`
    : `https://ui-avatars.com/api/?name=${encodeURIComponent(profile.displayName)}&background=4b7f75&color=fff&size=240`;

  const tags = profile.role === 'influencer' ? profile.interests : profile.campaignInterests;
  const canSwipe = !isOwnProfile && profile.user?._id !== user?._id && profile.user?.role !== user?.role;

  const influencerDetails = [
    { label: 'Platform', value: profile.platform },
    { label: 'Followers', value: profile.followerCount || 0 },
    { label: 'Engagement', value: profile.engagementRate ? `${profile.engagementRate}%` : '—' },
    { label: 'Availability', value: profile.availability },
    { label: 'Past brands', value: profile.pastBrands?.length ? profile.pastBrands.join(', ') : '—' },
  ];

  const brandDetails = [
    { label: 'Category', value: profile.brandCategory },
    { label: 'Target audience', value: profile.targetAudience },
    { label: 'Budget tier', value: profile.budgetTier },
    { label: 'Campaign types', value: profile.campaignTypes?.length ? profile.campaignTypes.join(', ') : '—' },
    { label: 'Active campaigns', value: profile.activeCampaigns?.length ? profile.activeCampaigns.join(', ') : '—' },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {actionError ? (
        <div className="mb-6 rounded-[1.5rem] border border-clay-300/60 bg-clay-50 px-4 py-3 text-sm text-clay-700">
          {actionError}
        </div>
      ) : null}

      <section className="panel overflow-hidden">
        <div className="grid lg:grid-cols-[360px_1fr]">
          <div className="relative min-h-[24rem] overflow-hidden">
            <img src={avatarSrc} alt={profile.displayName} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1c2320]/45 via-transparent to-transparent" />
          </div>

          <div className="p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full border border-ink/10 bg-white/72 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-ink/55">
                {profile.role}
              </span>
              {profile.location ? (
                <span className="rounded-full border border-ink/10 bg-linen/80 px-3 py-1.5 text-sm font-medium text-ink/65">
                  {profile.location}
                </span>
              ) : null}
            </div>

            <h1 className="mt-6 font-display text-5xl font-semibold tracking-[-0.05em] text-ink sm:text-6xl">
              {profile.displayName}
            </h1>
            {profile.handle ? <p className="mt-3 text-lg font-medium text-clay-600">{profile.handle}</p> : null}
            <p className="mt-5 max-w-3xl text-base leading-8 text-ink/66">{profile.bio || 'No bio added yet.'}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              {profile.website ? (
                <a href={profile.website} target="_blank" rel="noreferrer" className="btn-secondary">
                  Visit website
                </a>
              ) : null}

              {isOwnProfile ? (
                <Link to="/edit-profile" className="btn-primary">
                  Edit profile
                </Link>
              ) : canSwipe ? (
                <>
                  <button onClick={() => handleSwipe('pass')} className="btn-secondary border-clay-200 text-clay-700">
                    Pass
                  </button>
                  <button onClick={() => handleSwipe('like')} className="btn-primary">
                    Like profile
                  </button>
                </>
              ) : (
                <div className="rounded-full border border-ink/10 bg-white/70 px-4 py-3 text-sm text-ink/58">
                  This profile is view-only.
                </div>
              )}
            </div>

            {tags?.length ? (
              <div className="mt-8 flex flex-wrap gap-2">
                {tags.map((tag, index) => (
                  <CategoryTag key={tag} label={tag} index={index} />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <div className="mt-12 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <section className="space-y-8">
          <Section title="Profile snapshot">
            <p className="max-w-xl text-base leading-8 text-ink/64">
              {profile.role === 'influencer'
                ? 'A quick view into this creator’s platform, collaboration style, and past brand signals.'
                : 'A quick view into this brand’s campaign style, audience focus, and current collaboration setup.'}
            </p>
          </Section>

          <Section title={profile.role === 'influencer' ? 'Collaboration details' : 'Campaign details'}>
            <DetailGrid items={profile.role === 'influencer' ? influencerDetails : brandDetails} />
          </Section>
        </section>

        <section className="space-y-8">
          <Section title={profile.role === 'influencer' ? 'What stands out' : 'What this brand is looking for'}>
            <p className="text-base leading-8 text-ink/64">
              {profile.role === 'influencer'
                ? 'Use the tags, audience signals, and availability to judge whether the collaboration style fits your next campaign.'
                : 'Use the campaign interests, budget positioning, and active brief cues to decide whether this partnership is worth pursuing.'}
            </p>
          </Section>

          {profile.role === 'influencer' ? (
            <Section title="Audience and craft">
              <DetailGrid
                items={[
                  { label: 'Platform', value: profile.platform },
                  { label: 'Engagement rate', value: profile.engagementRate ? `${profile.engagementRate}%` : '—' },
                  { label: 'Availability', value: profile.availability },
                ]}
              />
            </Section>
          ) : (
            <Section title="Brand setup">
              <DetailGrid
                items={[
                  { label: 'Category', value: profile.brandCategory },
                  { label: 'Budget', value: profile.budgetTier },
                  { label: 'Audience', value: profile.targetAudience },
                ]}
              />
            </Section>
          )}
        </section>
      </div>

      {matchProfile ? <MatchModal matchedProfile={matchProfile} onClose={() => setMatchProfile(null)} /> : null}
    </div>
  );
};

export default ProfilePage;

import React, { useEffect, useState } from 'react';
import api from '../api/axios';

const INTEREST_OPTIONS = ['Lifestyle', 'Sports', 'Fashion', 'Travel', 'Tech', 'Food & Beverage', 'Gaming', 'Health & Fitness', 'Beauty', 'Finance', 'Education', 'Entertainment', 'Parenting', 'Automotive', 'Pets'];
const PLATFORM_OPTIONS = ['Instagram', 'YouTube', 'TikTok', 'Twitter', 'LinkedIn', 'Other'];
const CAMPAIGN_TYPE_OPTIONS = ['Story mention', 'Dedicated post', 'Long-term ambassador', 'Event coverage', 'Product review', 'Reel/Short video', 'Blog/Article'];
const BRAND_CATEGORY_OPTIONS = ['Sports', 'Tourism', 'Fashion', 'Technology', 'Food & Beverage', 'Health & Wellness', 'Automotive', 'Finance', 'Education', 'Entertainment', 'FMCG', 'Real Estate', 'Other'];
const AVAILABILITY_OPTIONS = ['Paid only', 'Gifting only', 'Both'];
const BUDGET_OPTIONS = ['Micro (< ₹10k)', 'Mid (₹10k–₹50k)', 'Premium (₹50k+)'];

const emptyForm = {
  displayName: '', bio: '', location: '', website: '', avatar: null,
  handle: '', platform: '', followerCount: '', engagementRate: '', interests: [], availability: '', pastBrands: '',
  brandCategory: '', targetAudience: '', campaignInterests: [], budgetTier: '', campaignTypes: [], activeCampaigns: '', role: 'influencer',
};

const SectionBlock = ({ title, copy, children }) => (
  <section className="border-t border-ink/10 pt-7 first:border-t-0 first:pt-0">
    <div className="mb-6">
      <h2 className="font-display text-3xl font-semibold tracking-[-0.04em] text-ink">{title}</h2>
      <p className="mt-2 max-w-2xl text-sm leading-7 text-ink/58">{copy}</p>
    </div>
    {children}
  </section>
);

const EditProfilePage = () => {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get('/profile/me');
        setForm({
          ...emptyForm,
          ...data,
          pastBrands: data.pastBrands?.join(', ') || '',
          activeCampaigns: data.activeCampaigns?.join(', ') || '',
          followerCount: data.followerCount ?? '',
          engagementRate: data.engagementRate ?? '',
          role: data.role,
          avatar: null,
        });
      } catch (err) {
        setError(err.response?.data?.message || 'Could not load profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const isInfluencer = form.role === 'influencer';
  const setField = (field, value) => setForm((current) => ({ ...current, [field]: value }));
  const toggleSelection = (field, value) => setForm((current) => ({
    ...current,
    [field]: current[field].includes(value) ? current[field].filter((item) => item !== value) : [...current[field], value],
  }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (key === 'role') return;
        if (value === null || value === '') return;
        if (Array.isArray(value)) {
          payload.append(key, JSON.stringify(value));
          return;
        }
        if (key === 'avatar' && value instanceof File) {
          payload.append('avatar', value);
          return;
        }
        payload.append(key, value);
      });

      payload.set('pastBrands', JSON.stringify(form.pastBrands.split(',').map((item) => item.trim()).filter(Boolean)));
      payload.set('activeCampaigns', JSON.stringify(form.activeCampaigns.split(',').map((item) => item.trim()).filter(Boolean)));

      await api.put('/profile/me', payload, { headers: { 'Content-Type': 'multipart/form-data' } });
      setSuccess('Profile updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not update profile');
    } finally {
      setSaving(false);
    }
  };

  const pillClass = (selected) => `rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
    selected
      ? 'border-ink bg-ink text-linen'
      : 'border-ink/10 bg-white/75 text-ink/62 hover:border-ink/20 hover:bg-white hover:text-ink'
  }`;

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="h-[40rem] animate-pulse rounded-[2.4rem] bg-white/75" />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[300px_1fr]">
        <aside className="self-start lg:sticky lg:top-28">
          <div className="eyebrow">Profile settings</div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
            Refine how you show up.
          </h1>
          <p className="mt-5 text-base leading-8 text-ink/64">
            Update the details that influence first impressions, fit quality, and how confidently someone decides to match with you.
          </p>
        </aside>

        <form onSubmit={handleSubmit} className="panel space-y-8 p-6 sm:p-8 lg:p-10">
          {error ? (
            <div className="rounded-[1.5rem] border border-clay-300/60 bg-clay-50 px-4 py-3 text-sm text-clay-700">
              {error}
            </div>
          ) : null}
          {success ? (
            <div className="rounded-[1.5rem] border border-tide-300/60 bg-tide-50 px-4 py-3 text-sm text-tide-700">
              {success}
            </div>
          ) : null}

          <SectionBlock
            title="Core identity"
            copy="Keep the essentials current so your profile reads clearly in search, swipes, and deeper profile views."
          >
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="label">Display name</label>
                <input className="field" value={form.displayName} onChange={(e) => setField('displayName', e.target.value)} required />
              </div>
              <div>
                <label className="label">Location</label>
                <input className="field" value={form.location} onChange={(e) => setField('location', e.target.value)} required />
              </div>
              <div className="md:col-span-2">
                <label className="label">Bio</label>
                <textarea className="field min-h-[150px]" value={form.bio} onChange={(e) => setField('bio', e.target.value)} required maxLength={400} />
              </div>
              <div>
                <label className="label">Website</label>
                <input className="field" value={form.website} onChange={(e) => setField('website', e.target.value)} />
              </div>
              <div>
                <label className="label">Avatar</label>
                <input
                  className="field file:mr-4 file:rounded-full file:border-0 file:bg-ink file:px-4 file:py-2 file:text-linen"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setField('avatar', e.target.files?.[0] || null)}
                />
              </div>
            </div>
          </SectionBlock>

          {isInfluencer ? (
            <>
              <SectionBlock
                title="Creator details"
                copy="These are the signals brands use to understand your platform fit, size, and likely collaboration style."
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="label">Handle</label>
                    <input className="field" value={form.handle} onChange={(e) => setField('handle', e.target.value)} required />
                  </div>
                  <div>
                    <label className="label">Platform</label>
                    <select className="field" value={form.platform} onChange={(e) => setField('platform', e.target.value)} required>
                      <option value="">Select platform</option>
                      {PLATFORM_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label">Follower count</label>
                    <input className="field" type="number" min="0" value={form.followerCount} onChange={(e) => setField('followerCount', e.target.value)} required />
                  </div>
                  <div>
                    <label className="label">Engagement rate (%)</label>
                    <input className="field" type="number" min="0" step="0.1" value={form.engagementRate} onChange={(e) => setField('engagementRate', e.target.value)} required />
                  </div>
                </div>
              </SectionBlock>

              <SectionBlock
                title="Collaboration preferences"
                copy="Use interests, availability, and partner history to make your fit legible before anyone even clicks like."
              >
                <div className="space-y-7">
                  <div>
                    <label className="label">Interests</label>
                    <div className="flex flex-wrap gap-3">
                      {INTEREST_OPTIONS.map((option) => (
                        <button type="button" key={option} className={pillClass(form.interests.includes(option))} onClick={() => toggleSelection('interests', option)}>
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="label">Availability</label>
                    <div className="flex flex-wrap gap-3">
                      {AVAILABILITY_OPTIONS.map((option) => (
                        <button type="button" key={option} className={pillClass(form.availability === option)} onClick={() => setField('availability', option)}>
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="label">Past brands</label>
                    <input className="field" value={form.pastBrands} onChange={(e) => setField('pastBrands', e.target.value)} placeholder="Comma-separated list" />
                  </div>
                </div>
              </SectionBlock>
            </>
          ) : (
            <>
              <SectionBlock
                title="Brand positioning"
                copy="These details help creators understand the space you operate in, the audience you want, and the scale you can support."
              >
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="label">Brand category</label>
                    <select className="field" value={form.brandCategory} onChange={(e) => setField('brandCategory', e.target.value)} required>
                      <option value="">Select category</option>
                      {BRAND_CATEGORY_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label">Target audience</label>
                    <input className="field" value={form.targetAudience} onChange={(e) => setField('targetAudience', e.target.value)} required />
                  </div>
                  <div>
                    <label className="label">Budget tier</label>
                    <select className="field" value={form.budgetTier} onChange={(e) => setField('budgetTier', e.target.value)} required>
                      <option value="">Select budget tier</option>
                      {BUDGET_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="label">Active campaigns</label>
                    <input className="field" value={form.activeCampaigns} onChange={(e) => setField('activeCampaigns', e.target.value)} required />
                  </div>
                </div>
              </SectionBlock>

              <SectionBlock
                title="Campaign preferences"
                copy="The more specific your interests and campaign formats are, the easier it becomes for the right creators to self-select."
              >
                <div className="space-y-7">
                  <div>
                    <label className="label">Campaign interests</label>
                    <div className="flex flex-wrap gap-3">
                      {INTEREST_OPTIONS.map((option) => (
                        <button type="button" key={option} className={pillClass(form.campaignInterests.includes(option))} onClick={() => toggleSelection('campaignInterests', option)}>
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="label">Campaign types</label>
                    <div className="flex flex-wrap gap-3">
                      {CAMPAIGN_TYPE_OPTIONS.map((option) => (
                        <button type="button" key={option} className={pillClass(form.campaignTypes.includes(option))} onClick={() => toggleSelection('campaignTypes', option)}>
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </SectionBlock>
            </>
          )}

          <div className="border-t border-ink/10 pt-6">
            <button disabled={saving} className="btn-primary">
              {saving ? 'Saving changes…' : 'Save changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfilePage;

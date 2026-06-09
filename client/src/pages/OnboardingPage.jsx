import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const INTEREST_OPTIONS = ['Lifestyle', 'Sports', 'Fashion', 'Travel', 'Tech', 'Food & Beverage', 'Gaming', 'Health & Fitness', 'Beauty', 'Finance', 'Education', 'Entertainment', 'Parenting', 'Automotive', 'Pets'];
const PLATFORM_OPTIONS = ['Instagram', 'YouTube', 'TikTok', 'Twitter', 'LinkedIn', 'Other'];
const CAMPAIGN_TYPE_OPTIONS = ['Story mention', 'Dedicated post', 'Long-term ambassador', 'Event coverage', 'Product review', 'Reel/Short video', 'Blog/Article'];
const BRAND_CATEGORY_OPTIONS = ['Sports', 'Tourism', 'Fashion', 'Technology', 'Food & Beverage', 'Health & Wellness', 'Automotive', 'Finance', 'Education', 'Entertainment', 'FMCG', 'Real Estate', 'Other'];
const AVAILABILITY_OPTIONS = ['Paid only', 'Gifting only', 'Both'];
const BUDGET_OPTIONS = ['Micro (< ₹10k)', 'Mid (₹10k–₹50k)', 'Premium (₹50k+)'];

const defaultForm = {
  displayName: '',
  bio: '',
  location: '',
  website: '',
  avatar: null,
  handle: '',
  platform: '',
  followerCount: '',
  engagementRate: '',
  interests: [],
  availability: '',
  pastBrands: '',
  brandCategory: '',
  targetAudience: '',
  campaignInterests: [],
  budgetTier: '',
  campaignTypes: [],
  activeCampaigns: '',
};

const stepTitles = ['Essentials', 'Positioning', 'Match details'];

const StepSummary = ({ currentStep, step, title }) => {
  const active = currentStep === step;
  const complete = step < currentStep;

  return (
    <div className="flex gap-4">
      <div className={`flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold ${
        complete
          ? 'bg-ink text-linen'
          : active
            ? 'border border-ink bg-white text-ink'
            : 'border border-ink/10 bg-white/60 text-ink/45'
      }`}
      >
        {complete ? '✓' : step}
      </div>
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-ink/40">
          {complete ? 'Complete' : active ? 'Current step' : 'Upcoming'}
        </p>
        <p className="mt-1 font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{title}</p>
      </div>
    </div>
  );
};

const SectionLead = ({ title, copy }) => (
  <div className="border-b border-ink/10 pb-5">
    <h2 className="font-display text-4xl font-semibold tracking-[-0.04em] text-ink">{title}</h2>
    <p className="mt-3 max-w-2xl text-base leading-8 text-ink/62">{copy}</p>
  </div>
);

const OnboardingPage = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(defaultForm);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const isInfluencer = user?.role === 'influencer';

  const stepValid = useMemo(() => {
    if (step === 1) {
      return form.displayName.trim() && form.bio.trim() && form.location.trim();
    }
    if (step === 2) {
      return isInfluencer
        ? form.interests.length > 0 && form.availability
        : form.brandCategory && form.targetAudience.trim() && form.campaignInterests.length > 0;
    }
    return isInfluencer
      ? form.handle.trim() && form.platform && form.followerCount !== '' && form.engagementRate !== ''
      : form.budgetTier && form.campaignTypes.length > 0 && form.activeCampaigns.trim();
  }, [form, isInfluencer, step]);

  const setField = (name, value) => setForm((current) => ({ ...current, [name]: value }));

  const toggleSelection = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: current[field].includes(value)
        ? current[field].filter((item) => item !== value)
        : [...current[field], value],
    }));
  };

  const nextStep = () => {
    if (!stepValid) {
      setError('Please complete all required fields before continuing.');
      return;
    }
    setError('');
    setStep((current) => Math.min(current + 1, 3));
  };

  const prevStep = () => {
    setError('');
    setStep((current) => Math.max(current - 1, 1));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!stepValid) {
      setError('Please complete all required fields before finishing onboarding.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      const payload = new FormData();
      Object.entries(form).forEach(([key, value]) => {
        if (value === null || value === '') return;
        if (Array.isArray(value)) {
          payload.append(key, JSON.stringify(value));
          return;
        }
        if (key === 'avatar' && value instanceof File) {
          payload.append(key, value);
          return;
        }
        payload.append(key, value);
      });

      if (form.pastBrands.trim()) {
        payload.set('pastBrands', JSON.stringify(form.pastBrands.split(',').map((item) => item.trim()).filter(Boolean)));
      }

      if (form.activeCampaigns.trim()) {
        payload.set('activeCampaigns', JSON.stringify(form.activeCampaigns.split(',').map((item) => item.trim()).filter(Boolean)));
      }

      await api.put('/profile/me', payload, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      updateUser({ onboardingComplete: true });
      navigate('/feed');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not complete onboarding');
    } finally {
      setLoading(false);
    }
  };

  const pillClass = (selected) => `rounded-full border px-4 py-2.5 text-sm font-semibold transition ${
    selected
      ? 'border-ink bg-ink text-linen'
      : 'border-ink/10 bg-white/75 text-ink/62 hover:border-ink/20 hover:bg-white hover:text-ink'
  }`;

  const stepCopy = [
    {
      title: 'Set the basics',
      copy: 'Start with the details people notice first: your name, location, biography, and the link that adds context.',
    },
    {
      title: isInfluencer ? 'Define your positioning' : 'Define your campaign lens',
      copy: isInfluencer
        ? 'Choose the niches and collaboration style that help brands understand your space immediately.'
        : 'Choose the category and interest signals that tell creators where your campaigns naturally belong.',
    },
    {
      title: isInfluencer ? 'Add your platform proof' : 'Add your campaign details',
      copy: isInfluencer
        ? 'Finish with platform, handle, and performance details that turn a profile into a stronger decision.'
        : 'Finish with budget, campaign types, and live opportunities so creators can judge fit with confidence.',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
        <aside className="self-start lg:sticky lg:top-28">
          <div className="eyebrow">Onboarding</div>
          <h1 className="mt-6 font-display text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-ink">
            Build your {user?.role} profile with more intent.
          </h1>
          <p className="mt-5 text-base leading-8 text-ink/64">
            Three steps, one clean profile, and a better first impression once you enter the feed.
          </p>

          <div className="mt-10 space-y-7">
            {stepTitles.map((title, index) => (
              <StepSummary key={title} currentStep={step} step={index + 1} title={title} />
            ))}
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="panel p-6 sm:p-8 lg:p-10">
          {error ? (
            <div className="mb-6 rounded-[1.5rem] border border-clay-300/60 bg-clay-50 px-4 py-3 text-sm text-clay-700">
              {error}
            </div>
          ) : null}

          <SectionLead title={stepCopy[step - 1].title} copy={stepCopy[step - 1].copy} />

          <div className="mt-8">
            {step === 1 ? (
              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="label">Display name</label>
                  <input className="field" value={form.displayName} onChange={(e) => setField('displayName', e.target.value)} required />
                </div>
                <div>
                  <label className="label">Location</label>
                  <input className="field" value={form.location} onChange={(e) => setField('location', e.target.value)} required placeholder="City, Country" />
                </div>
                <div className="md:col-span-2">
                  <label className="label">Bio</label>
                  <textarea
                    className="field min-h-[150px]"
                    value={form.bio}
                    onChange={(e) => setField('bio', e.target.value)}
                    required
                    maxLength={400}
                    placeholder="Tell people what makes you a strong collaboration fit."
                  />
                </div>
                <div>
                  <label className="label">Website</label>
                  <input className="field" value={form.website} onChange={(e) => setField('website', e.target.value)} placeholder="https://example.com" />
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
            ) : null}

            {step === 2 ? (
              isInfluencer ? (
                <div className="space-y-7">
                  <div>
                    <label className="label">Interests / niches</label>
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
                    <label className="label">Past brand partners</label>
                    <input className="field" value={form.pastBrands} onChange={(e) => setField('pastBrands', e.target.value)} placeholder="Nike, Airbnb, Red Bull" />
                  </div>
                </div>
              ) : (
                <div className="space-y-7">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label className="label">Brand category</label>
                      <select className="field" value={form.brandCategory} onChange={(e) => setField('brandCategory', e.target.value)} required>
                        <option value="">Select a category</option>
                        {BRAND_CATEGORY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="label">Target audience</label>
                      <input className="field" value={form.targetAudience} onChange={(e) => setField('targetAudience', e.target.value)} required placeholder="Gen Z beauty shoppers" />
                    </div>
                  </div>
                  <div>
                    <label className="label">Campaign interest tags</label>
                    <div className="flex flex-wrap gap-3">
                      {INTEREST_OPTIONS.map((option) => (
                        <button type="button" key={option} className={pillClass(form.campaignInterests.includes(option))} onClick={() => toggleSelection('campaignInterests', option)}>
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )
            ) : null}

            {step === 3 ? (
              isInfluencer ? (
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label className="label">Handle</label>
                    <input className="field" value={form.handle} onChange={(e) => setField('handle', e.target.value)} required placeholder="@yourhandle" />
                  </div>
                  <div>
                    <label className="label">Primary platform</label>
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
                    <input className="field" type="number" min="0" value={form.followerCount} onChange={(e) => setField('followerCount', e.target.value)} required placeholder="25000" />
                  </div>
                  <div>
                    <label className="label">Engagement rate (%)</label>
                    <input className="field" type="number" min="0" step="0.1" value={form.engagementRate} onChange={(e) => setField('engagementRate', e.target.value)} required placeholder="3.5" />
                  </div>
                </div>
              ) : (
                <div className="space-y-7">
                  <div className="grid gap-5 md:grid-cols-2">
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
                      <input className="field" value={form.activeCampaigns} onChange={(e) => setField('activeCampaigns', e.target.value)} required placeholder="Summer drop, festive launch" />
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
              )
            ) : null}
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button type="button" onClick={prevStep} disabled={step === 1} className="btn-secondary disabled:cursor-not-allowed disabled:opacity-40">
              Back
            </button>

            {step < 3 ? (
              <button type="button" onClick={nextStep} className="btn-primary">
                Continue
              </button>
            ) : (
              <button type="submit" disabled={loading} className="btn-primary">
                {loading ? 'Saving…' : 'Complete onboarding'}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};

export default OnboardingPage;

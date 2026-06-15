const creatorRoles = ['influencer', 'creator'];

const isCreatorRole = (role) => creatorRoles.includes(role);

const BUDGET_RANK = {
  'Micro (< ₹10k)': 1,
  'Mid (₹10k–₹50k)': 2,
  'Premium (₹50k+)': 3,
};

const AVAILABILITY_RANK = {
  'Gifting only': 1,
  'Both': 2,
  'Paid only': 3,
};

const PRIORITY_WEIGHTS = {
  niche: { niche: 0.45, money: 0.15, collab: 0.15, requirements: 0.15, location: 0.10 },
  money: { niche: 0.15, money: 0.45, collab: 0.10, requirements: 0.20, location: 0.10 },
  collab: { niche: 0.20, money: 0.10, collab: 0.45, requirements: 0.15, location: 0.10 },
  requirements: { niche: 0.15, money: 0.20, collab: 0.10, requirements: 0.45, location: 0.10 },
  balanced: { niche: 0.30, money: 0.20, collab: 0.20, requirements: 0.20, location: 0.10 },
};

const overlapScore = (left = [], right = []) => {
  if (!left.length || !right.length) return 0;
  const leftSet = new Set(left.map((item) => item.toLowerCase()));
  const matches = right.filter((item) => leftSet.has(item.toLowerCase())).length;
  const union = new Set([...left.map((i) => i.toLowerCase()), ...right.map((i) => i.toLowerCase())]).size;
  return Math.round((matches / union) * 100);
};

const computeNicheScore = (viewer, target) => {
  const viewerIsCreator = isCreatorRole(viewer.role);
  const viewerNiches = viewerIsCreator ? viewer.interests : viewer.campaignInterests;
  const targetNiches = viewerIsCreator ? target.campaignInterests : target.interests;

  let score = overlapScore(viewerNiches, targetNiches);

  if (!viewerIsCreator && target.brandCategory && viewer.campaignInterests?.includes(target.brandCategory)) {
    score = Math.min(100, score + 15);
  }
  if (viewerIsCreator && target.brandCategory && viewer.interests?.includes(target.brandCategory)) {
    score = Math.min(100, score + 15);
  }

  return score;
};

const computeMoneyScore = (viewer, target) => {
  const viewerIsCreator = isCreatorRole(viewer.role);
  const availability = viewerIsCreator ? viewer.availability : target.availability;
  const budgetTier = viewerIsCreator ? target.budgetTier : viewer.budgetTier;

  if (!availability || !budgetTier) return 40;

  const budgetRank = BUDGET_RANK[budgetTier] || 0;
  if (!budgetRank) return 40;

  if (availability === 'Paid only') {
    if (budgetRank >= 2) return 100;
    if (budgetRank === 1) return 55;
  }
  if (availability === 'Gifting only') {
    return budgetRank === 1 ? 85 : 70;
  }
  if (availability === 'Both') {
    return 60 + budgetRank * 12;
  }

  return 50;
};

const computeCollabScore = (viewer, target) => {
  const viewerIsCreator = isCreatorRole(viewer.role);
  const brandTypes = viewerIsCreator ? target.campaignTypes : viewer.campaignTypes;
  const creatorPlatform = viewerIsCreator ? viewer.platform : target.platform;

  if (!brandTypes?.length) return 35;

  let score = 50 + Math.min(brandTypes.length, 4) * 8;

  const videoPlatforms = ['Instagram', 'YouTube', 'TikTok'];
  const hasVideoCollab = brandTypes.some((type) => /reel|video|story|post/i.test(type));
  if (hasVideoCollab && videoPlatforms.includes(creatorPlatform)) {
    score = Math.min(100, score + 20);
  }

  return Math.min(100, score);
};

const computeRequirementsScore = (viewer, target) => {
  const viewerIsCreator = isCreatorRole(viewer.role);
  const availability = viewerIsCreator ? viewer.availability : target.availability;
  const budgetTier = viewerIsCreator ? target.budgetTier : viewer.budgetTier;
  const activeCampaigns = viewerIsCreator ? target.activeCampaigns : viewer.activeCampaigns;

  let score = 30;

  if (availability === 'Both') score += 25;
  else if (availability) score += 15;

  if (budgetTier) score += 15;
  if (activeCampaigns?.length) score += Math.min(25, activeCampaigns.length * 8);

  const viewerAudience = viewerIsCreator ? viewer.targetAudience : target.targetAudience;
  const targetAudience = viewerIsCreator ? target.targetAudience : viewer.targetAudience;
  if (viewerAudience && targetAudience) {
    const viewerWords = viewerAudience.toLowerCase().split(/\W+/).filter(Boolean);
    const targetWords = new Set(targetAudience.toLowerCase().split(/\W+/).filter(Boolean));
    const shared = viewerWords.filter((word) => targetWords.has(word)).length;
    score += Math.min(15, shared * 5);
  }

  return Math.min(100, score);
};

const computeLocationScore = (viewer, target, locationFilter = '') => {
  const viewerLoc = (viewer.location || '').trim().toLowerCase();
  const targetLoc = (target.location || '').trim().toLowerCase();
  const filterLoc = (locationFilter || '').trim().toLowerCase();

  if (!targetLoc) return filterLoc ? 0 : 40;
  if (filterLoc && !targetLoc.includes(filterLoc)) return 0;
  if (filterLoc && targetLoc.includes(filterLoc)) return 100;
  if (viewerLoc && targetLoc && (viewerLoc.includes(targetLoc) || targetLoc.includes(viewerLoc))) return 100;

  const viewerParts = viewerLoc.split(/[,\s]+/).filter(Boolean);
  const targetParts = targetLoc.split(/[,\s]+/).filter(Boolean);
  const shared = viewerParts.filter((part) => targetParts.includes(part)).length;
  if (shared) return 60 + shared * 15;

  return 35;
};

const computeMatchScore = (viewerProfile, targetProfile, options = {}) => {
  const priority = PRIORITY_WEIGHTS[options.priority] ? options.priority : 'balanced';
  const weights = PRIORITY_WEIGHTS[priority];

  const breakdown = {
    niche: computeNicheScore(viewerProfile, targetProfile),
    money: computeMoneyScore(viewerProfile, targetProfile),
    collab: computeCollabScore(viewerProfile, targetProfile),
    requirements: computeRequirementsScore(viewerProfile, targetProfile),
    location: computeLocationScore(viewerProfile, targetProfile, options.location),
  };

  const weighted = Object.entries(weights).reduce(
    (sum, [key, weight]) => sum + breakdown[key] * weight,
    0,
  );

  const fitPercent = Math.max(0, Math.min(100, Math.round(weighted)));

  return { fitPercent, breakdown, priority };
};

const buildProfileFilter = (viewerProfile, query = {}) => {
  const filter = {};
  const viewerIsCreator = isCreatorRole(viewerProfile.role);

  if (query.location) {
    filter.location = { $regex: query.location.trim(), $options: 'i' };
  }

  if (query.niche) {
    const nicheField = viewerIsCreator ? 'campaignInterests' : 'interests';
    filter[nicheField] = query.niche;
  }

  if (query.availability && !viewerIsCreator) {
    filter.availability = query.availability;
  }

  if (query.budgetTier && viewerIsCreator) {
    filter.budgetTier = query.budgetTier;
  }

  if (query.campaignType && viewerIsCreator) {
    filter.campaignTypes = query.campaignType;
  }

  return filter;
};

const sortProfiles = (profiles, sortBy) => {
  const sorted = [...profiles];

  switch (sortBy) {
    case 'followers':
      return sorted.sort((a, b) => (b.followerCount || 0) - (a.followerCount || 0));
    case 'engagement':
      return sorted.sort((a, b) => (b.engagementRate || 0) - (a.engagementRate || 0));
    case 'recent':
      return sorted.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    case 'budget':
      return sorted.sort(
        (a, b) => (BUDGET_RANK[b.budgetTier] || 0) - (BUDGET_RANK[a.budgetTier] || 0),
      );
    case 'location':
      return sorted.sort((a, b) => (a.location || '').localeCompare(b.location || ''));
    case 'recommended':
    default:
      return sorted.sort((a, b) => (b.fitPercent || 0) - (a.fitPercent || 0));
  }
};

module.exports = {
  computeMatchScore,
  buildProfileFilter,
  sortProfiles,
  isCreatorRole,
  creatorRoles,
};

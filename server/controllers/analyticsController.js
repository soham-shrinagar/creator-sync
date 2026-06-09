const Swipe = require('../models/Swipe');
const Match = require('../models/Match');
const Profile = require('../models/Profile');

const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const likesReceived = await Swipe.countDocuments({ toUser: userId, action: 'like' });
    const likesSent = await Swipe.countDocuments({ fromUser: userId, action: 'like' });
    const passesSent = await Swipe.countDocuments({ fromUser: userId, action: 'pass' });
    const totalMatches = await Match.countDocuments({
      $or: [{ user1: userId }, { user2: userId }],
    });

    const recentMatches = await Match.find({
      $or: [{ user1: userId }, { user2: userId }],
    }).sort({ createdAt: -1 }).limit(5);

    const enrichedRecent = await Promise.all(
      recentMatches.map(async (match) => {
        const otherId = match.user1.toString() === userId.toString() ? match.user2 : match.user1;
        const profile = await Profile.findOne({ user: otherId }).populate('user', 'name role');
        return { matchId: match._id, matchedAt: match.createdAt, profile };
      })
    );

    const profileViews = await Swipe.countDocuments({ toUser: userId });

    return res.json({
      likesReceived,
      likesSent,
      passesSent,
      totalMatches,
      profileViews,
      recentMatches: enrichedRecent.filter((item) => item.profile),
      matchRate: likesSent > 0 ? ((totalMatches / likesSent) * 100).toFixed(1) : 0,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { getDashboardStats };

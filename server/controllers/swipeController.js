const Swipe = require('../models/Swipe');
const Match = require('../models/Match');
const User = require('../models/User');
const Profile = require('../models/Profile');

const creatorRoles = ['influencer', 'creator'];

const recordSwipe = async (req, res) => {
  const { toUserId, action } = req.body;
  const fromUserId = req.user._id;

  if (!toUserId || !action) {
    return res.status(400).json({ message: 'toUserId and action are required' });
  }

  if (action !== 'like') {
    return res.status(400).json({ message: 'Action must be like' });
  }

  if (fromUserId.toString() === toUserId) {
    return res.status(400).json({ message: 'Cannot swipe on yourself' });
  }

  try {
    const targetUser = await User.findById(toUserId);
    if (!targetUser) {
      return res.status(404).json({ message: 'Target user not found' });
    }

    if (!targetUser.onboardingComplete) {
      return res.status(400).json({ message: 'Target user has not completed onboarding' });
    }

    if (targetUser.role === req.user.role) {
      return res.status(400).json({ message: 'You can only swipe on users of the opposite role' });
    }

    await Swipe.findOneAndUpdate(
      { fromUser: fromUserId, toUser: toUserId },
      { action },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    let matchCreated = false;
    let matchData = null;

    if (action === 'like') {
      const reverseSwipe = await Swipe.findOne({
        fromUser: toUserId,
        toUser: fromUserId,
        action: 'like',
      });

      if (reverseSwipe) {
        const existingMatch = await Match.findOne({
          $or: [
            { user1: fromUserId, user2: toUserId },
            { user1: toUserId, user2: fromUserId },
          ],
        });

        if (!existingMatch) {
          const orderedIds = [fromUserId.toString(), toUserId].sort();
          const match = await Match.create({
            users: [fromUserId, toUserId],
            user1: orderedIds[0],
            user2: orderedIds[1],
          });
          matchCreated = true;
          matchData = match;
        }
      }
    }

    return res.json({ success: true, matchCreated, match: matchData });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getFeed = async (req, res) => {
  try {
    const currentUser = req.user;
    const oppositeRole = creatorRoles.includes(currentUser.role) ? ['brand'] : creatorRoles;

    const usersToShow = await User.find({
      role: { $in: oppositeRole },
      _id: { $ne: currentUser._id },
      onboardingComplete: true,
    }).select('_id');

    const userIds = usersToShow.map((user) => user._id);
    const likesByMe = await Swipe.find({
      fromUser: currentUser._id,
      toUser: { $in: userIds },
      action: 'like',
    }).select('toUser');
    const likedIds = new Set(likesByMe.map((swipe) => swipe.toUser.toString()));

    const profiles = await Profile.find({ user: { $in: userIds } })
      .populate('user', 'name email role')
      .limit(20);

    return res.json(profiles.map((profile) => ({
      ...profile.toObject(),
      likedByMe: likedIds.has(profile.user._id.toString()),
    })));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { recordSwipe, getFeed };

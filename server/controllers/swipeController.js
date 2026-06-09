const Swipe = require('../models/Swipe');
const Match = require('../models/Match');
const User = require('../models/User');
const Profile = require('../models/Profile');

const recordSwipe = async (req, res) => {
  const { toUserId, action } = req.body;
  const fromUserId = req.user._id;

  if (!toUserId || !action) {
    return res.status(400).json({ message: 'toUserId and action are required' });
  }

  if (!['like', 'pass'].includes(action)) {
    return res.status(400).json({ message: 'Action must be like or pass' });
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
    const swipedByMe = await Swipe.find({ fromUser: currentUser._id }).select('toUser');
    const swipedIds = swipedByMe.map((swipe) => swipe.toUser.toString());
    swipedIds.push(currentUser._id.toString());

    const oppositeRole = currentUser.role === 'influencer' ? 'brand' : 'influencer';

    const usersToShow = await User.find({
      role: oppositeRole,
      _id: { $nin: swipedIds },
      onboardingComplete: true,
    }).select('_id');

    const userIds = usersToShow.map((user) => user._id);

    const profiles = await Profile.find({ user: { $in: userIds } })
      .populate('user', 'name email role')
      .limit(20);

    return res.json(profiles);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

module.exports = { recordSwipe, getFeed };

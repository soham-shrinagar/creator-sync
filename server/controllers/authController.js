const User = require('../models/User');
const Profile = require('../models/Profile');
const jwt = require('jsonwebtoken');

const generateToken = (id) => jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

const authUserPayload = (user, includeToken = false) => {
  const payload = {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    display_name: user.display_name,
    profile_pic: user.profile_pic,
    auth_provider: user.auth_provider,
    instagram_handle: user.instagram_handle,
    instagram_profile_pic: user.instagram_profile_pic,
    instagram_verified: user.instagram_verified,
    instagram_last_synced_at: user.instagram_last_synced_at,
    follower_count: user.follower_count,
    following_count: user.following_count,
    media_count: user.media_count,
    engagement_rate: user.engagement_rate,
    avg_like_count: user.avg_like_count,
    avg_comment_count: user.avg_comment_count,
    onboardingComplete: user.onboardingComplete,
  };

  if (includeToken) {
    payload.token = generateToken(user._id);
  }

  return payload;
};

const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (!['influencer', 'brand'].includes(role)) {
    return res.status(400).json({ message: 'Role must be influencer or brand' });
  }

  try {
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    const user = await User.create({
      name,
      email,
      password,
      role,
      display_name: name,
      auth_provider: 'local',
    });
    await Profile.create({ user: user._id, role, displayName: name });

    return res.status(201).json(authUserPayload(user, true));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    return res.json(authUserPayload(user, true));
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

const getMe = async (req, res) => res.json(authUserPayload(req.user));

module.exports = { registerUser, loginUser, getMe, authUserPayload };

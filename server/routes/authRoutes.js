const express = require('express');
const passport = require('passport');
const { registerUser, loginUser, getMe } = require('../controllers/authController');
const { protect, requireAuth } = require('../middleware/authMiddleware');

const router = express.Router();

const clientUrl = () => process.env.CLIENT_URL || 'http://127.0.0.1:5173';

const clientPath = (path) => `${clientUrl()}${path}`;

const dashboardPath = (role) => {
  const path = role === 'brand'
    ? '/brand/dashboard'
    : role === 'creator' || role === 'influencer'
      ? '/creator/dashboard'
      : '/onboarding/role';
  return clientPath(path);
};

const saveIntendedRole = (req, res, next) => {
  const role = req.query.role;
  req.session.intended_role = ['brand', 'creator'].includes(role) ? role : null;
  next();
};

const requireStrategy = (name) => (req, res, next) => {
  if (!passport._strategy(name)) {
    return res.status(503).json({ message: `${name} OAuth is not configured` });
  }
  return next();
};

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/me', protect, getMe);
router.get('/session', requireAuth, getMe);

router.get('/google', requireStrategy('google'), saveIntendedRole, passport.authenticate('google', {
  scope: ['profile', 'email'],
}));

router.get('/google/callback', requireStrategy('google'), passport.authenticate('google', {
  failureRedirect: clientPath('/login'),
}), (req, res) => {
  return res.redirect(dashboardPath(req.user.role));
});

router.get('/instagram', requireStrategy('instagram'), saveIntendedRole, passport.authenticate('instagram'));

router.get('/instagram/callback', requireStrategy('instagram'), passport.authenticate('instagram', {
  failureRedirect: clientPath('/login'),
}), (req, res) => {
  return res.redirect(dashboardPath(req.user.role));
});

router.get('/logout', (req, res) => {
  req.logout(() => {
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      return res.redirect(clientPath('/'));
    });
  });
});

router.post('/logout', (req, res) => {
  req.logout(() => {
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      return res.json({ success: true });
    });
  });
});

module.exports = router;

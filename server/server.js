const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const path = require('path');
const fs = require('fs');
const dns = require('dns');
const session = require('express-session');
const MongoStore = require('connect-mongo').default;
const passport = require('passport');
const cron = require('node-cron');
const connectDB = require('./config/db');
const configurePassport = require('./config/passport');
const { initMessengerSocket } = require('./services/messengerSocket');
const User = require('./models/User');
const { fetchVerifiedForUser, markInstagramTokenExpired } = require('./services/instagramService');

dotenv.config({ path: path.join(__dirname, '.env') });

const dnsServers = process.env.MONGO_DNS_SERVERS
  ?.split(',')
  .map((server) => server.trim())
  .filter(Boolean);

if (dnsServers?.length) {
  dns.setServers(dnsServers);
}

const app = express();
const server = http.createServer(app);
const uploadsDir = path.join(__dirname, 'uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || process.env.JWT_SECRET || 'creatorsync-dev-session',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
  },
}));
configurePassport();
app.use(passport.initialize());
app.use(passport.session());
app.use('/uploads', express.static(uploadsDir));

app.use('/api/auth', require('./routes/authRoutes'));
app.use('/auth', require('./routes/authRoutes'));
app.use('/api/user', require('./routes/userRoutes'));
app.use('/api/profile', require('./routes/profileRoutes'));
app.use('/api/swipe', require('./routes/swipeRoutes'));
app.use('/api/matches', require('./routes/matchRoutes'));
app.use('/api/analytics', require('./routes/analyticsRoutes'));
app.use('/api/instagram', require('./routes/instagramRoutes'));
app.use('/api/messenger', require('./routes/messengerRoutes'));

app.get('/', (req, res) => res.send('CreatorSync API is running'));

app.use((err, req, res, next) => {
  if (err) {
    return res.status(400).json({ message: err.message || 'Request failed' });
  }
  return next();
});

const startServer = async () => {
  await connectDB();
  cron.schedule('0 3 * * *', async () => {
    try {
      const users = await User.find({ instagram_verified: true, instagram_access_token: { $exists: true, $ne: '' } });
      await Promise.all(users.map(async (user) => {
        try {
          await fetchVerifiedForUser(user);
        } catch (error) {
          if (error.response?.data?.error?.code === 190) {
            await markInstagramTokenExpired(user._id);
          }
        }
      }));
    } catch (error) {
      console.error(`Instagram refresh failed: ${error.message}`);
    }
  });
  initMessengerSocket(server);
  const PORT = process.env.PORT || 5000;
  server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
};

startServer().catch((error) => {
  console.error(`Server startup failed: ${error.message}`);
  process.exit(1);
});

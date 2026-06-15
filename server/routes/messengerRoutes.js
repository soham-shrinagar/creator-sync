const express = require('express');
const multer = require('multer');
const path = require('path');
const {
  createConversation,
  getConversations,
  getMessages,
  markConversationRead,
  sendMessage,
} = require('../controllers/messengerController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '..', 'uploads')),
  filename: (req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-z0-9._-]/gi, '-').toLowerCase();
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}-${safeName}`);
  },
});
const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

router.get('/conversations', protect, getConversations);
router.post('/conversations', protect, createConversation);
router.get('/conversations/:conversationId/messages', protect, getMessages);
router.post('/conversations/:conversationId/read', protect, markConversationRead);
router.post('/conversations/:conversationId/messages', protect, upload.single('attachment'), sendMessage);

module.exports = router;

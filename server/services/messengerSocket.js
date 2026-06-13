const jwt = require('jsonwebtoken');
const { WebSocket, WebSocketServer } = require('ws');
const Conversation = require('../models/Conversation');
const Message = require('../models/Message');
const User = require('../models/User');

const onlineUsers = new Map();

const parseToken = (request) => {
  const url = new URL(request.url, 'http://localhost');
  return url.searchParams.get('token');
};

const sendJson = (socket, payload) => {
  if (socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(payload));
  }
};

const broadcastToParticipants = (conversation, payload) => {
  conversation.participants.forEach((participantId) => {
    const sockets = onlineUsers.get(participantId.toString());
    if (!sockets) return;

    sockets.forEach((socket) => sendJson(socket, payload));
  });
};

const verifySocketUser = async (request) => {
  const token = parseToken(request);
  if (!token) return null;

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return User.findById(decoded.id).select('-password');
  } catch {
    return null;
  }
};

const initMessengerSocket = (server) => {
  const wss = new WebSocketServer({ server, path: '/ws/messenger' });

  wss.on('connection', async (socket, request) => {
    const user = await verifySocketUser(request);

    if (!user) {
      sendJson(socket, { type: 'error', message: 'Authentication required' });
      socket.close(1008, 'Authentication required');
      return;
    }

    const userId = user._id.toString();
    const currentSockets = onlineUsers.get(userId) || new Set();
    currentSockets.add(socket);
    onlineUsers.set(userId, currentSockets);

    sendJson(socket, { type: 'connected', userId });

    socket.on('message', async (raw) => {
      try {
        const payload = JSON.parse(raw.toString());

        if (payload.type === 'ping') {
          sendJson(socket, { type: 'pong' });
          return;
        }

        if (payload.type !== 'message') {
          sendJson(socket, { type: 'error', message: 'Unsupported websocket event' });
          return;
        }

        const body = String(payload.body || '').trim();
        if (!body) {
          sendJson(socket, { type: 'error', message: 'Message cannot be empty' });
          return;
        }

        const conversation = await Conversation.findOne({
          _id: payload.conversationId,
          participants: user._id,
        });

        if (!conversation) {
          sendJson(socket, { type: 'error', message: 'Conversation not found' });
          return;
        }

        const message = await Message.create({
          conversation: conversation._id,
          sender: user._id,
          body,
          readBy: [user._id],
        });

        conversation.lastMessage = body;
        conversation.lastMessageAt = message.createdAt;
        await conversation.save();

        const populated = await message.populate('sender', 'name role');
        broadcastToParticipants(conversation, {
          type: 'message',
          conversationId: conversation._id,
          message: populated,
        });
      } catch (error) {
        sendJson(socket, { type: 'error', message: error.message || 'Realtime message failed' });
      }
    });

    socket.on('close', () => {
      const sockets = onlineUsers.get(userId);
      if (!sockets) return;

      sockets.delete(socket);
      if (sockets.size === 0) {
        onlineUsers.delete(userId);
      }
    });
  });

  return wss;
};

module.exports = { initMessengerSocket };

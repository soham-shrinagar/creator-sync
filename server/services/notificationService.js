const Notification = require('../models/Notification');
const { notifyUser } = require('./messengerSocket');

const createNotification = async (userId, type, title, message, link = '') => {
  const notification = await Notification.create({
    user: userId,
    type,
    title,
    message,
    link,
  });

  notifyUser(userId, {
    type: 'notification',
    notification,
  });

  return notification;
};

module.exports = { createNotification };

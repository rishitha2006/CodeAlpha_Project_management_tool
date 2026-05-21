const Notification = require("../models/Notification");

// GET USER NOTIFICATIONS
exports.getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(notifications);

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};

// MARK AS READ
exports.markAsRead = async (req, res) => {
  try {

    await Notification.findByIdAndUpdate(
      req.params.id,
      { read: true }
    );

    res.json({
      message: "Notification marked as read",
    });

  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
};
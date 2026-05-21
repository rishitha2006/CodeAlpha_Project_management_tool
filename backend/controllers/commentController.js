const Comment = require("../models/Comment");

// ADD COMMENT
exports.addComment = async (req, res) => {
  try {
    const { text, taskId } = req.body;

    const comment = await Comment.create({
      text,
      taskId,
      userId: req.user.id,
    });

    res.status(201).json(comment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET COMMENTS FOR TASK
exports.getComments = async (req, res) => {
  try {
    const comments = await Comment.find({
      taskId: req.params.taskId,
    }).populate("userId", "name");

    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
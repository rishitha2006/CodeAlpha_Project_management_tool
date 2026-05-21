const Task = require("../models/Task");
const Notification = require("../models/Notification");


// ==============================
// CREATE TASK
// ==============================
exports.createTask = async (req, res) => {

  try {

    const {
  title,
  description,
  projectId,
  assignedTo,
  priority,
  deadline,
} = req.body;

    // CREATE TASK
  const task = await Task.create({
  title,
  description,
  projectId,
  assignedTo,
  priority,
  deadline,
});

    // CREATE NOTIFICATION
    await Notification.create({
      message: `New task created: ${title}`,
      userId: req.user.id,
    });

    // SEND RESPONSE
    res.status(201).json(task);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};


// ==============================
// GET TASKS BY PROJECT
// ==============================
exports.getTasksByProject = async (req, res) => {

  try {

    const tasks = await Task.find({
      projectId: req.params.projectId,
    });

    res.json(tasks);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};


// ==============================
// UPDATE TASK STATUS
// ==============================
exports.updateTaskStatus = async (req, res) => {

  try {

    const { status } = req.body;

    // UPDATE TASK
    const task = await Task.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    // CREATE NOTIFICATION
    await Notification.create({
      message: `Task moved to ${status}`,
      userId: req.user.id,
    });

    // SEND RESPONSE
    res.json(task);

  } catch (err) {

    res.status(500).json({
      message: err.message,
    });

  }
};
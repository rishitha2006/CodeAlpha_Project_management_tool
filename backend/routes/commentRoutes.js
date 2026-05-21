const express = require("express");
const router = express.Router();

const {
  addComment,
  getComments,
} = require("../controllers/commentController");

const auth = require("../middleware/authMiddleware");

// add comment
router.post("/", auth, addComment);

// get comments by task
router.get("/:taskId", auth, getComments);

module.exports = router;
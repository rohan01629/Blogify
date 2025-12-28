const express = require("express");
const {
  addComment,
  getCommentsByPost,
  deleteComment,
} = require("../controllers/commentController");

const protect = require("../middleware/protect");

const router = express.Router();

router.post("/posts/:postId/comments", protect, addComment);
router.get("/posts/:postId/comments", getCommentsByPost);
router.delete("/comments/:id", protect, deleteComment);

module.exports = router;

const express=require("express");
const {
    createPost,
    getPosts,
    getPostById,
    updatePost,
    deletePost,
    likePost,
} = require("../controllers/postController");

const protect = require("../middleware/protect");

const router=express.Router();

router.get("/",getPosts);
router.get("/:id",getPostById);
router.post("/",protect,createPost);
router.put("/:id",protect,updatePost);
router.delete("/:id",protect,deletePost);
router.put("/:id/like",protect,likePost);

module.exports=router;
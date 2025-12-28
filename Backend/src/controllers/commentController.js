const Comment=require("../models/Comment");
const Post=require("../models/Post");


const addComment=async(req,res)=>{
    try{
        const{text}=req.body;

        if(!text){
            return res.status(400).json({message:"Comment text required"});

        }
        const post= await Post.findById(req.params.postId);
        if(!post){
            return res.status(404).json({message:"Post not found"});

        }
        const comment = await Comment.create({
            text,
            post:post._id,
            user:req.user._id,
        });
        res.status(201).json(comment);
    }catch(error){
        res.status(500).json({message:"Failed to add comment"});
    }
};

const getCommentsByPost=async(req,res)=>{
    try{
        const comments=await Comment.find({post:req.params.postId})
        .populate("user","name")
        .sort({createdAt:-1});

        res.json(comments);
    }catch(error){
        res.status(500).json({message:"Failed to fetch comments"});
    }
};

const deleteComment=async(req,res)=>{
    try{
        const comment=await Comment.findById(req.params.id);

        if(!comment){
            return res.status(404).json({message:"Comment not found"});

        }
        if(comment.user.toString() !==req.user._id.toString()){
            return res.status(403).json({message:"Not Authorized"});
        }

        await comment.deleteOne();
        res.json({message:"Comment deleted"});
    }catch (error) {
  console.error("ADD COMMENT ERROR:", error);
  res.status(500).json({
    message: "Failed to add comment",
    error: error.message,
  });
}

};

module.exports={
    addComment,
    getCommentsByPost,
    deleteComment,
};
const Post= require("../models/Post");

//create Post
const createPost=async(req,res)=>{
    try{
        const{title,content}=req.body;

        if(!title || !content){
            return res.status(400).json({message:"Title and content required"});

        }
        const post = await Post.create({
            title,
            content,
            author:req.user._id,
        });
        res.status(201).json(post);
    }catch(error){
        res.status(500).json({message:"Failed to create post"});
    }
};
//Get Post
// const getPosts = async(req,res)=>{
    // try{
    //     const post=await Post.find()
    //     .populate("author","name email")
    //     .sort({createdAt:-1});

    //     res.json(posts);
    // }catch(error){
    //     res.status(500).json({message:"Failed to fetch posts"});
    // }
//};

// Pagination
const getPosts=async(req,res)=>{
    try{
        const page=Math.max(1,Number(req.query.Page) || 1);
        const limit=Math.min(50,Number(req.query.limit) || 10);
        const skip=(page-1) * limit;

        //count total posts
        const totalPosts=await Post.countDocuments();

        //optimized query

        const posts=await Post.find()
        .select("title content author likes createdAt")
        .populate("author","name email")
        .sort({createdAt:-1})
        .skip(skip)
        .limit(limit);

        //response
        res.json({
            success:true,
            pagination:{
                page,
                limit,
                totalPages:Math.ceil(totalPosts/limit),
                totalItems:totalPosts,

            },
            data:posts,
        });




    }catch(error){
        res.status(500).json({message:"Failed to fetch posts"});
    }
};



//Get single Post
const getPostById = async(req,res)=>{
    try{
        const post=await Post.findById(req.params.id)
        .populate("author","name email");

        if(!post){
            return res.status(404).json({message:"Post not found"});
        }
        res.json(post);
    }catch(error){
        res.status(500).json({message:"Invalid Post ID"});
    }
};

//Update Post(Only Author)

const updatePost = async(req,res)=>{
    try{
        const post=await Post.findById(req.params.id);

        if(!post){
            return res.status(404).json({message:"Post Not Found"});
        }
        if(post.author.toString() !== req.user._id.toString()){
            return res.status(403).json({message:"Not Authorized"});
        }
        post.title=req.body.title || post.title;
        post.content=req.body.content || post.content;

        const updatedPost = await post.save();
        res.json(updatedPost);
    }catch(error){
        res.status(500).json({message:"Failed to update post"});
    }
};

const deletePost= async(req,res)=>{
    try{
        const post=await Post.findById(req.params.id);

        if(!post){
            return res.status(404).json({message:"post not found"});
        }
        if(post.author.toString() !== req.user._id.toString()){
            return res.status(403).json({message:"Not Authorized"});

        }
        await post.deleteOne();
        res.json({message:"post deleted"});
    }catch(error){
        res.status(500).json({message:"Failed to delete post"});
    }
};

const likePost = async(req,res)=>{
    try{
        const post =await Post.findById(req.params.id);
        if(!post){
           return res.status(404).json({message:"Post not found"});
        }
        const userId=req.user._id;
        if(post.likes.includes(userId)){
            //unlike
            post.likes.pull(userId);
        }else{
            //like
            post.likes.push(userId);
        }
        await post.save();

        res.json({
            likesCount:post.likes.length,
            likedByUser:post.likes.includes(userId),
        });
    }catch(error){
        res.status(500).json({message:"Failed to like post"});
    }
}

module.exports = {
  createPost,
  getPosts,
  getPostById,
  updatePost,
  deletePost,
  likePost,
};
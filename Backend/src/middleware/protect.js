const jwt=require("jsonwebtoken");
const User=require("../models/User");

const protect = async(req,res,next)=>{
    try{
        const header=req.headers.authorization || "";
        const token = header.startsWith("Bearer") ? header.split(" ")[1]
        : null;

        if(!token){
            return res.status(401).json({message:"No token,authorization denied"});
        }
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select("-password");

        if(!req.user){
            return res.status(401).json({message:"User not Found"});
        }
        next();

    }catch(error){
        res.status(401).json({message:"Token invalid"});
    }
};
module.exports=protect;
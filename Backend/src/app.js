const express=require("express");
const authRoutes=require("./routes/authRoutes");
const postRoutes=require("./routes/postRoutes");
const commentRoutes=require("./routes/commentRoutes");
const app = express();
app.use(express.json());

//Routes
app.use("/api/auth",authRoutes);
app.use("/api/posts",postRoutes);
app.use("/api",commentRoutes);
//health check route
app.get("/",(req,res)=>{
    res.send("Blog API is Running")
});

module.exports=app;
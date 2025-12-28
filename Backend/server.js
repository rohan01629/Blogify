const express=require("express");
const mongoose=require("mongoose");
const dotenv=require("dotenv").config();

const app=require("./src/app");

mongoose
    .connect(process.env.MONGO_URI)
    .then(()=>console.log("MongoDB is Connected"))
    .catch((e)=>{
        console.error("MongoDB Error",e.message);
        process.exit(1);
    });
    const PORT = process.env.PORT || 5000;
    app.listen(PORT,()=>
    console.log(`Server is running on PORT  ${PORT}`)
);
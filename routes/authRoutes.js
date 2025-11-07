const express =require("express");
const { create } = require("../../hynox-auth-services/hynox-auth-service/models/Organization");
const router=express.Router();
require('dotenv').config(); 
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_KEY);

router.post("/signup",async (req,res)=>{
    const{email,password,role}=req.body;
    if(!email || !password) return res.status(400).json({error:"Missing required fields"});
    const {data,error}=await supabase.auth.signUp({
        email,
        password,
        options:{data:{role}}
    });
    if(error) return res.status(400).json({message:error.message});
    userId=data.user.id;
    accessToken=data.session.access_token;
    return res.status(200).json({message:"User created successfully",userId,accessToken});
});

router.post("/login",async (req,res)=>{
    const{email,password}=req.body;
    if(!email || !password) return res.status(400).json({error:"Missing required fields"});
    const {data,error}=await supabase.auth.signInWithPassword({email,password});
    if(error) return res.status(400).json({error:error.message});
    userId=data.user.id;
    accessToken=data.session.access_token;
    return res.status(200).json({message:"User logged in successfully",userId,accessToken});
})

module.exports=router;
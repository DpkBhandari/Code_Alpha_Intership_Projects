const router=require("express").Router();
const jwt=require("jsonwebtoken");
const User=require("../models/User");
const {protect}=require("../middleware/auth");
const sign=(id)=>jwt.sign({id},process.env.JWT_SECRET,{expiresIn:"7d"});
router.post("/register",async(req,res,next)=>{
  try{
    const{name,email,password}=req.body;
    if(!name||!email||!password) return res.status(400).json({error:"All fields required"});
    if(await User.findOne({email})) return res.status(409).json({error:"Email already registered"});
    const user=await User.create({name,email,password});
    res.status(201).json({token:sign(user._id),user:{_id:user._id,name:user.name,email:user.email,role:user.role}});
  }catch(err){next(err);}
});
router.post("/login",async(req,res,next)=>{
  try{
    const{email,password}=req.body;
    const user=await User.findOne({email}).select("+password");
    if(!user||!(await user.comparePassword(password))) return res.status(401).json({error:"Invalid email or password"});
    res.json({token:sign(user._id),user:{_id:user._id,name:user.name,email:user.email,role:user.role}});
  }catch(err){next(err);}
});
router.get("/me",protect,(req,res)=>res.json({user:{_id:req.user._id,name:req.user.name,email:req.user.email,role:req.user.role}}));
module.exports=router;

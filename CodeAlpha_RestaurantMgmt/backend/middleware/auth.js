const jwt=require("jsonwebtoken");
const User=require("../models/User");
exports.protect=async(req,res,next)=>{
  try{
    const auth=req.headers.authorization;
    if(!auth?.startsWith("Bearer ")) return res.status(401).json({error:"Auth required"});
    const decoded=jwt.verify(auth.split(" ")[1],process.env.JWT_SECRET);
    const user=await User.findById(decoded.id);
    if(!user||!user.isActive) return res.status(401).json({error:"User not found"});
    req.user=user; next();
  }catch{ res.status(401).json({error:"Invalid token"}); }
};
exports.optionalAuth=async(req,res,next)=>{
  try{ const auth=req.headers.authorization; if(auth?.startsWith("Bearer ")){const d=jwt.verify(auth.split(" ")[1],process.env.JWT_SECRET);req.user=await User.findById(d.id);} }catch{}
  next();
};
exports.adminOnly=(req,res,next)=>{ if(req.user?.role!=="admin") return res.status(403).json({error:"Admin only"}); next(); };

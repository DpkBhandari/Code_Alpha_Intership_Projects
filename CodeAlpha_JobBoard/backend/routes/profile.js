const router=require("express").Router();
const{protect}=require("../middleware/auth");
const Profile=require("../models/Profile");
router.use(protect);
router.get("/",async(req,res,next)=>{try{const p=await Profile.findOne({user:req.user._id});res.json({profile:p});}catch(err){next(err);}});
router.put("/",async(req,res,next)=>{try{const p=await Profile.findOneAndUpdate({user:req.user._id},{...req.body,user:req.user._id},{new:true,upsert:true,runValidators:true});res.json({profile:p});}catch(err){next(err);}});
module.exports=router;

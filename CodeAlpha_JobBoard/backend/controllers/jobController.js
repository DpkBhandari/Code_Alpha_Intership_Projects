const Job=require("../models/Job");
const Application=require("../models/Application");
exports.getJobs=async(req,res,next)=>{
  try{
    const{page=1,limit=10,search,category,type,experience,location}=req.query;
    const query={isActive:true};
    if(search)query.$or=[{title:{$regex:search,$options:"i"}},{company:{$regex:search,$options:"i"}},{skills:{$in:[new RegExp(search,"i")]}}];
    if(category&&category!=="all")query.category=category;
    if(type&&type!=="all")query.type=type;
    if(experience&&experience!=="all")query.experience=experience;
    if(location)query.location={$regex:location,$options:"i"};
    const skip=(Number(page)-1)*Number(limit);
    const[jobs,total]=await Promise.all([Job.find(query).populate("employer","name email").sort({createdAt:-1}).skip(skip).limit(Number(limit)),Job.countDocuments(query)]);
    res.json({jobs,pagination:{total,page:Number(page),pages:Math.ceil(total/Number(limit))}});
  }catch(err){next(err);}
};
exports.getJob=async(req,res,next)=>{
  try{
    const job=await Job.findById(req.params.id).populate("employer","name email");
    if(!job)return res.status(404).json({error:"Job not found"});
    let hasApplied=false;
    if(req.user){const app=await Application.findOne({job:req.params.id,applicant:req.user._id});hasApplied=!!app;}
    res.json({job,hasApplied});
  }catch(err){next(err);}
};
exports.createJob=async(req,res,next)=>{
  try{const job=await Job.create({...req.body,employer:req.user._id});res.status(201).json({job});}catch(err){next(err);}
};
exports.updateJob=async(req,res,next)=>{
  try{const job=await Job.findOneAndUpdate({_id:req.params.id,employer:req.user._id},req.body,{new:true,runValidators:true});if(!job)return res.status(404).json({error:"Not found"});res.json({job});}catch(err){next(err);}
};
exports.deleteJob=async(req,res,next)=>{
  try{const job=await Job.findOneAndDelete({_id:req.params.id,employer:req.user._id});if(!job)return res.status(404).json({error:"Not found"});await Application.deleteMany({job:req.params.id});res.json({message:"Deleted"});}catch(err){next(err);}
};
exports.getMyJobs=async(req,res,next)=>{
  try{const jobs=await Job.find({employer:req.user._id}).sort({createdAt:-1});res.json({jobs});}catch(err){next(err);}
};

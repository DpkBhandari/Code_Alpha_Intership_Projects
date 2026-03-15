const Application=require("../models/Application");
const Job=require("../models/Job");
exports.apply=async(req,res,next)=>{
  try{
    const job=await Job.findById(req.params.jobId);
    if(!job||!job.isActive)return res.status(404).json({error:"Job not found"});
    const exists=await Application.findOne({job:req.params.jobId,applicant:req.user._id});
    if(exists)return res.status(409).json({error:"Already applied"});
    const app=await Application.create({job:req.params.jobId,applicant:req.user._id,coverLetter:req.body.coverLetter,resumeUrl:req.body.resumeUrl});
    await Job.findByIdAndUpdate(req.params.jobId,{$inc:{applicationCount:1}});
    const populated=await app.populate([{path:"job",select:"title company"},{path:"applicant",select:"name email"}]);
    res.status(201).json({application:populated});
  }catch(err){next(err);}
};
exports.getMyApplications=async(req,res,next)=>{
  try{const apps=await Application.find({applicant:req.user._id}).populate("job","title company location type salary isActive").sort({createdAt:-1});res.json({applications:apps});}catch(err){next(err);}
};
exports.getJobApplications=async(req,res,next)=>{
  try{
    const job=await Job.findOne({_id:req.params.jobId,employer:req.user._id});
    if(!job)return res.status(403).json({error:"Not authorized"});
    const apps=await Application.find({job:req.params.jobId}).populate("applicant","name email").sort({createdAt:-1});
    res.json({applications:apps,job});
  }catch(err){next(err);}
};
exports.updateStatus=async(req,res,next)=>{
  try{
    const app=await Application.findById(req.params.id).populate("job");
    if(!app)return res.status(404).json({error:"Not found"});
    const job=await Job.findOne({_id:app.job._id,employer:req.user._id});
    if(!job)return res.status(403).json({error:"Not authorized"});
    app.status=req.body.status;if(req.body.notes)app.notes=req.body.notes;
    await app.save();res.json({application:app});
  }catch(err){next(err);}
};

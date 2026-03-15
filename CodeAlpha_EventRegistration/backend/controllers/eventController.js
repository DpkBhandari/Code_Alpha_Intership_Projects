const Event=require("../models/Event");
const Registration=require("../models/Registration");
exports.getEvents=async(req,res,next)=>{
  try{
    const{page=1,limit=9,search,category,upcoming}=req.query;
    const query={isActive:true};
    if(search)query.$or=[{title:{$regex:search,$options:"i"}},{description:{$regex:search,$options:"i"}},{location:{$regex:search,$options:"i"}}];
    if(category&&category!=="all")query.category=category;
    if(upcoming==="true")query.date={$gte:new Date()};
    const skip=(Number(page)-1)*Number(limit);
    const[events,total]=await Promise.all([Event.find(query).populate("organizer","name email").sort({date:1}).skip(skip).limit(Number(limit)),Event.countDocuments(query)]);
    res.json({events,pagination:{total,page:Number(page),pages:Math.ceil(total/Number(limit))}});
  }catch(err){next(err);}
};
exports.getEvent=async(req,res,next)=>{
  try{
    const event=await Event.findById(req.params.id).populate("organizer","name email");
    if(!event)return res.status(404).json({error:"Event not found"});
    let isRegistered=false;
    if(req.user){const reg=await Registration.findOne({event:req.params.id,user:req.user._id});isRegistered=!!reg;}
    res.json({event,isRegistered});
  }catch(err){next(err);}
};
exports.createEvent=async(req,res,next)=>{
  try{
    const event=await Event.create({...req.body,organizer:req.user._id});
    res.status(201).json({event});
  }catch(err){next(err);}
};
exports.updateEvent=async(req,res,next)=>{
  try{
    const event=await Event.findOneAndUpdate({_id:req.params.id,organizer:req.user._id},req.body,{new:true,runValidators:true});
    if(!event)return res.status(404).json({error:"Not found or not authorized"});
    res.json({event});
  }catch(err){next(err);}
};
exports.deleteEvent=async(req,res,next)=>{
  try{
    const event=await Event.findOneAndDelete({_id:req.params.id,organizer:req.user._id});
    if(!event)return res.status(404).json({error:"Not found or not authorized"});
    await Registration.deleteMany({event:req.params.id});
    res.json({message:"Event deleted"});
  }catch(err){next(err);}
};

const Registration=require("../models/Registration");
const Event=require("../models/Event");
exports.register=async(req,res,next)=>{
  try{
    const event=await Event.findById(req.params.eventId);
    if(!event||!event.isActive)return res.status(404).json({error:"Event not found"});
    const exists=await Registration.findOne({event:event._id,user:req.user._id});
    if(exists)return res.status(409).json({error:"Already registered for this event"});
    const status=event.isFull?"waitlisted":"confirmed";
    const reg=await Registration.create({event:event._id,user:req.user._id,status,notes:req.body.notes,ticketCount:req.body.ticketCount||1});
    if(status==="confirmed")await Event.findByIdAndUpdate(event._id,{$inc:{registrationCount:1}});
    const populated=await reg.populate([{path:"event",select:"title date location"},{path:"user",select:"name email"}]);
    res.status(201).json({registration:populated,message:status==="confirmed"?"Registered successfully!":"Added to waitlist"});
  }catch(err){next(err);}
};
exports.cancelRegistration=async(req,res,next)=>{
  try{
    const reg=await Registration.findOne({_id:req.params.id,user:req.user._id});
    if(!reg)return res.status(404).json({error:"Registration not found"});
    if(reg.status==="confirmed")await Event.findByIdAndUpdate(reg.event,{$inc:{registrationCount:-1}});
    reg.status="cancelled";await reg.save();
    res.json({message:"Registration cancelled"});
  }catch(err){next(err);}
};
exports.getUserRegistrations=async(req,res,next)=>{
  try{
    const regs=await Registration.find({user:req.user._id,status:{$ne:"cancelled"}}).populate("event","title date location category image").sort({createdAt:-1});
    res.json({registrations:regs});
  }catch(err){next(err);}
};
exports.getEventRegistrations=async(req,res,next)=>{
  try{
    const event=await Event.findOne({_id:req.params.eventId,organizer:req.user._id});
    if(!event)return res.status(403).json({error:"Not authorized"});
    const regs=await Registration.find({event:req.params.eventId,status:{$ne:"cancelled"}}).populate("user","name email").sort({createdAt:-1});
    res.json({registrations:regs,count:regs.length});
  }catch(err){next(err);}
};

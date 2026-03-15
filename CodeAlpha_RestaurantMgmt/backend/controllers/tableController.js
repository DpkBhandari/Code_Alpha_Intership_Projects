const Table=require("../models/Table");
exports.getTables=async(req,res,next)=>{try{const tables=await Table.find().sort({number:1}).populate("currentOrder","orderNumber status total");res.json({tables});}catch(err){next(err);}};
exports.createTable=async(req,res,next)=>{try{const t=await Table.create(req.body);res.status(201).json({table:t});}catch(err){next(err);}};
exports.updateTable=async(req,res,next)=>{try{const t=await Table.findByIdAndUpdate(req.params.id,req.body,{new:true});if(!t)return res.status(404).json({error:"Not found"});res.json({table:t});}catch(err){next(err);}};

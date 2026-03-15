const MenuItem=require("../models/MenuItem");
exports.getMenu=async(req,res,next)=>{try{const{category,available}=req.query;const q={};if(category&&category!=="all")q.category=category;if(available==="true")q.isAvailable=true;const items=await MenuItem.find(q).sort({category:1,name:1});res.json({items});}catch(err){next(err);}};
exports.createItem=async(req,res,next)=>{try{const item=await MenuItem.create(req.body);res.status(201).json({item});}catch(err){next(err);}};
exports.updateItem=async(req,res,next)=>{try{const item=await MenuItem.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!item)return res.status(404).json({error:"Not found"});res.json({item});}catch(err){next(err);}};
exports.deleteItem=async(req,res,next)=>{try{const item=await MenuItem.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({error:"Not found"});res.json({message:"Deleted"});}catch(err){next(err);}};

const Inventory=require("../models/Inventory");
exports.getInventory=async(req,res,next)=>{try{const{lowStock}=req.query;const items=await Inventory.find().sort({name:1});const result=lowStock==="true"?items.filter(i=>i.isLow):items;res.json({items:result,lowStockCount:items.filter(i=>i.isLow).length});}catch(err){next(err);}};
exports.createItem=async(req,res,next)=>{try{const item=await Inventory.create(req.body);res.status(201).json({item});}catch(err){next(err);}};
exports.updateItem=async(req,res,next)=>{try{const item=await Inventory.findByIdAndUpdate(req.params.id,req.body,{new:true,runValidators:true});if(!item)return res.status(404).json({error:"Not found"});res.json({item});}catch(err){next(err);}};
exports.deleteItem=async(req,res,next)=>{try{await Inventory.findByIdAndDelete(req.params.id);res.json({message:"Deleted"});}catch(err){next(err);}};

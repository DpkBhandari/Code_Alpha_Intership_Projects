const Order=require("../models/Order");
const MenuItem=require("../models/MenuItem");
const Table=require("../models/Table");
exports.createOrder=async(req,res,next)=>{
  try{
    const{items,tableNumber,orderType,customerName,customerPhone,notes}=req.body;
    if(!items||!items.length)return res.status(400).json({error:"At least one item required"});
    const populated=await Promise.all(items.map(async i=>{const m=await MenuItem.findById(i.menuItem);if(!m)throw new Error(`Item ${i.menuItem} not found`);return{menuItem:m._id,name:m.name,price:m.price,quantity:i.quantity,notes:i.notes};}));
    let table=null;
    if(tableNumber){table=await Table.findOne({number:tableNumber});if(table&&table.status==="available"){table.status="occupied";await table.save();}}
    const order=await Order.create({items:populated,table:table?._id,tableNumber,orderType,customerName,customerPhone,notes,servedBy:req.user._id});
    if(table){table.currentOrder=order._id;await table.save();}
    const populated_order=await order.populate("items.menuItem","name price");
    res.status(201).json({order:populated_order});
  }catch(err){next(err);}
};
exports.getOrders=async(req,res,next)=>{try{const{status,date,page=1,limit=20}=req.query;const q={};if(status&&status!=="all")q.status=status;if(date){const d=new Date(date);q.createdAt={$gte:d,$lt:new Date(d.getTime()+86400000)};}const skip=(Number(page)-1)*Number(limit);const[orders,total]=await Promise.all([Order.find(q).sort({createdAt:-1}).skip(skip).limit(Number(limit)).populate("table","number"),Order.countDocuments(q)]);res.json({orders,pagination:{total,page:Number(page),pages:Math.ceil(total/Number(limit))}});}catch(err){next(err);}};
exports.updateOrderStatus=async(req,res,next)=>{
  try{
    const{status}=req.body;
    const order=await Order.findByIdAndUpdate(req.params.id,{status},{new:true}).populate("table","number");
    if(!order)return res.status(404).json({error:"Not found"});
    if(status==="served"||status==="cancelled"){const t=await require("../models/Table").findById(order.table);if(t){t.status="available";t.currentOrder=null;await t.save();}}
    res.json({order});
  }catch(err){next(err);}
};
exports.getDailyReport=async(req,res,next)=>{
  try{
    const today=new Date();today.setHours(0,0,0,0);const tomorrow=new Date(today);tomorrow.setDate(tomorrow.getDate()+1);
    const orders=await Order.find({createdAt:{$gte:today,$lt:tomorrow},status:{$ne:"cancelled"}});
    const revenue=orders.reduce((s,o)=>s+o.total,0);
    const byStatus={pending:0,preparing:0,ready:0,served:0};orders.forEach(o=>byStatus[o.status]=(byStatus[o.status]||0)+1);
    res.json({date:today,totalOrders:orders.length,revenue,byStatus});
  }catch(err){next(err);}
};

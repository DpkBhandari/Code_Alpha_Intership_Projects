const mongoose=require("mongoose");
const orderItemSchema=new mongoose.Schema({menuItem:{type:mongoose.Schema.Types.ObjectId,ref:"MenuItem",required:true},name:String,price:Number,quantity:{type:Number,required:true,min:1},notes:String},{_id:false});
const orderSchema=new mongoose.Schema({
  orderNumber:{type:String,unique:true},
  table:{type:mongoose.Schema.Types.ObjectId,ref:"Table"},
  tableNumber:Number,
  items:[orderItemSchema],
  status:{type:String,enum:["pending","preparing","ready","served","cancelled"],default:"pending"},
  orderType:{type:String,enum:["dine-in","takeaway","delivery"],default:"dine-in"},
  subtotal:{type:Number,default:0},
  tax:{type:Number,default:0},
  total:{type:Number,default:0},
  customerName:{type:String,trim:true},
  customerPhone:{type:String,trim:true},
  notes:{type:String,maxlength:500},
  servedBy:{type:mongoose.Schema.Types.ObjectId,ref:"User"}
},{timestamps:true});
orderSchema.pre("save",function(next){
  if(this.isNew){this.orderNumber=`ORD-${Date.now().toString().slice(-6)}`;}
  this.subtotal=this.items.reduce((s,i)=>s+(i.price*i.quantity),0);
  this.tax=Math.round(this.subtotal*0.05);
  this.total=this.subtotal+this.tax;
  next();
});
orderSchema.index({status:1});orderSchema.index({createdAt:-1});
module.exports=mongoose.model("Order",orderSchema);

const mongoose=require("mongoose");
const registrationSchema=new mongoose.Schema({
  event:{type:mongoose.Schema.Types.ObjectId,ref:"Event",required:true},
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  status:{type:String,enum:["confirmed","waitlisted","cancelled"],default:"confirmed"},
  ticketCount:{type:Number,default:1,min:1,max:10},
  notes:{type:String,maxlength:500},
  confirmedAt:{type:Date,default:Date.now}
},{timestamps:true});
registrationSchema.index({event:1,user:1},{unique:true});
registrationSchema.index({user:1,createdAt:-1});
module.exports=mongoose.model("Registration",registrationSchema);

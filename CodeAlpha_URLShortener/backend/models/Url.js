const mongoose=require("mongoose");
const {nanoid}=require("nanoid");
const clickSchema=new mongoose.Schema({timestamp:{type:Date,default:Date.now},ip:String,browser:String,os:String,device:{type:String,default:"desktop"},referer:{type:String,default:"Direct"}},{_id:false});
const urlSchema=new mongoose.Schema({
  originalUrl:{type:String,required:true,trim:true},
  shortCode:{type:String,required:true,unique:true,default:()=>nanoid(7)},
  customSlug:{type:String,unique:true,sparse:true,trim:true,lowercase:true},
  title:{type:String,trim:true,maxlength:200},
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User"},
  isActive:{type:Boolean,default:true},
  expiresAt:{type:Date},
  clickLimit:{type:Number},
  totalClicks:{type:Number,default:0},
  uniqueClicks:{type:Number,default:0},
  clicks:[clickSchema],
  qrCode:String,
  tags:[{type:String,trim:true,lowercase:true}]
},{timestamps:true});
urlSchema.index({shortCode:1});
urlSchema.index({user:1,createdAt:-1});
urlSchema.virtual("effectiveCode").get(function(){return this.customSlug||this.shortCode;});
urlSchema.methods.isAccessible=function(){
  if(!this.isActive)return false;
  if(this.expiresAt&&new Date()>this.expiresAt)return false;
  if(this.clickLimit&&this.totalClicks>=this.clickLimit)return false;
  return true;
};
urlSchema.set("toJSON",{virtuals:true});
module.exports=mongoose.model("Url",urlSchema);

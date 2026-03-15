const mongoose=require("mongoose");
const profileSchema=new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,unique:true},
  bio:{type:String,maxlength:1000},
  skills:[{type:String,trim:true,lowercase:true}],
  experience:[{company:String,role:String,from:Date,to:Date,current:{type:Boolean,default:false},description:String}],
  education:[{institution:String,degree:String,field:String,from:Date,to:Date}],
  resumeUrl:{type:String},
  linkedIn:{type:String},
  github:{type:String},
  portfolio:{type:String},
  location:{type:String},
  expectedSalary:{type:Number}
},{timestamps:true});
module.exports=mongoose.model("Profile",profileSchema);

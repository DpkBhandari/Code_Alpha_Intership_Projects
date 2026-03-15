const mongoose=require("mongoose");
const jobSchema=new mongoose.Schema({
  title:{type:String,required:true,trim:true,maxlength:200},
  company:{type:String,required:true,trim:true,maxlength:100},
  description:{type:String,required:true,trim:true,maxlength:5000},
  requirements:[{type:String,trim:true}],
  skills:[{type:String,trim:true,lowercase:true}],
  location:{type:String,required:true,trim:true},
  type:{type:String,enum:["full-time","part-time","contract","internship","remote"],default:"full-time"},
  experience:{type:String,enum:["fresher","1-2 years","3-5 years","5+ years"],default:"fresher"},
  salary:{min:{type:Number},max:{type:Number},currency:{type:String,default:"INR"}},
  category:{type:String,enum:["tech","design","marketing","sales","finance","hr","operations","other"],default:"tech"},
  employer:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  isActive:{type:Boolean,default:true},
  applicationCount:{type:Number,default:0},
  deadline:{type:Date}
},{timestamps:true});
jobSchema.index({title:"text",company:"text",description:"text"});
jobSchema.index({category:1,type:1});
jobSchema.index({employer:1});
module.exports=mongoose.model("Job",jobSchema);

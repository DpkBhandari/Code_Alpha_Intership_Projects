const mongoose=require("mongoose");
const applicationSchema=new mongoose.Schema({
  job:{type:mongoose.Schema.Types.ObjectId,ref:"Job",required:true},
  applicant:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  coverLetter:{type:String,maxlength:2000},
  resumeUrl:{type:String},
  status:{type:String,enum:["applied","reviewing","shortlisted","rejected","hired"],default:"applied"},
  notes:{type:String,maxlength:1000}
},{timestamps:true});
applicationSchema.index({job:1,applicant:1},{unique:true});
applicationSchema.index({applicant:1,createdAt:-1});
applicationSchema.index({job:1,status:1});
module.exports=mongoose.model("Application",applicationSchema);

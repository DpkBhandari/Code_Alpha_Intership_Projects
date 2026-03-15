const mongoose=require("mongoose");
const eventSchema=new mongoose.Schema({
  title:{type:String,required:true,trim:true,maxlength:200},
  description:{type:String,required:true,trim:true,maxlength:2000},
  date:{type:Date,required:true},
  endDate:{type:Date},
  location:{type:String,required:true,trim:true},
  category:{type:String,enum:["conference","workshop","webinar","meetup","concert","sports","other"],default:"other"},
  capacity:{type:Number,required:true,min:1},
  price:{type:Number,default:0},
  image:{type:String,default:""},
  organizer:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},
  isActive:{type:Boolean,default:true},
  tags:[{type:String,trim:true,lowercase:true}],
  registrationCount:{type:Number,default:0}
},{timestamps:true});
eventSchema.index({date:1});
eventSchema.index({category:1});
eventSchema.virtual("isFull").get(function(){return this.registrationCount>=this.capacity;});
eventSchema.set("toJSON",{virtuals:true});
module.exports=mongoose.model("Event",eventSchema);

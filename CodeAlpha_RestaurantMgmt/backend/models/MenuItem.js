const mongoose=require("mongoose");
const menuItemSchema=new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:100},
  description:{type:String,trim:true,maxlength:500},
  price:{type:Number,required:true,min:0},
  category:{type:String,required:true,enum:["starter","main","dessert","beverage","special"],default:"main"},
  isAvailable:{type:Boolean,default:true},
  isVeg:{type:Boolean,default:false},
  image:{type:String,default:""},
  preparationTime:{type:Number,default:15},
  tags:[String]
},{timestamps:true});
menuItemSchema.index({category:1});
module.exports=mongoose.model("MenuItem",menuItemSchema);

const mongoose=require("mongoose");
const inventorySchema=new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:100},
  category:{type:String,required:true,enum:["vegetable","meat","dairy","grain","spice","beverage","other"],default:"other"},
  quantity:{type:Number,required:true,min:0},
  unit:{type:String,required:true,enum:["kg","g","L","ml","pieces","dozen"],default:"kg"},
  minThreshold:{type:Number,required:true,min:0},
  costPerUnit:{type:Number,default:0},
  supplier:{type:String,trim:true}
},{timestamps:true});
inventorySchema.virtual("isLow").get(function(){return this.quantity<=this.minThreshold;});
inventorySchema.set("toJSON",{virtuals:true});
module.exports=mongoose.model("Inventory",inventorySchema);

const router=require("express").Router();
const{protect}=require("../middleware/auth");
const Url=require("../models/Url");
router.use(protect);
router.get("/overview",async(req,res,next)=>{
  try{
    const urls=await Url.find({user:req.user._id}).select("shortCode customSlug title totalClicks uniqueClicks isActive");
    const totalClicks=urls.reduce((s,u)=>s+u.totalClicks,0);
    const totalUniqueClicks=urls.reduce((s,u)=>s+u.uniqueClicks,0);
    res.json({totalUrls:urls.length,totalClicks,totalUniqueClicks,activeUrls:urls.filter(u=>u.isActive).length});
  }catch(err){next(err);}
});
router.get("/:id",async(req,res,next)=>{
  try{
    const url=await Url.findOne({_id:req.params.id,user:req.user._id});
    if(!url)return res.status(404).json({error:"Not found"});
    const browsers={},devices={},hourly=new Array(24).fill(0),daily={};
    url.clicks.forEach(c=>{browsers[c.browser]=(browsers[c.browser]||0)+1;devices[c.device]=(devices[c.device]||0)+1;hourly[new Date(c.timestamp).getHours()]++;const day=new Date(c.timestamp).toISOString().split("T")[0];daily[day]=(daily[day]||0)+1;});
    const toArr=obj=>Object.entries(obj).map(([name,count])=>({name,count})).sort((a,b)=>b.count-a.count);
    res.json({url:url.toJSON(),analytics:{totalClicks:url.totalClicks,uniqueClicks:url.uniqueClicks,browsers:toArr(browsers),devices:toArr(devices),hourly,daily:Object.entries(daily).sort((a,b)=>a[0].localeCompare(b[0])).map(([date,count])=>({date,count})).slice(-30)}});
  }catch(err){next(err);}
});
module.exports=router;

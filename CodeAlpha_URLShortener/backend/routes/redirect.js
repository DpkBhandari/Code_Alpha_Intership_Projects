const router=require("express").Router();
const Url=require("../models/Url");
const{trackClick}=require("../controllers/urlController");
const FRONTEND=process.env.FRONTEND_URL||"http://localhost:5173";
router.get("/:code",async(req,res)=>{
  const{code}=req.params;
  if(["api","favicon.ico"].includes(code))return res.status(404).end();
  try{
    const url=await Url.findOne({$or:[{shortCode:code},{customSlug:code}]});
    if(!url)return res.redirect(FRONTEND);
    if(!url.isAccessible())return res.status(410).json({error:"Link expired"});
    trackClick(url,req);
    res.redirect(301,url.originalUrl);
  }catch(e){res.status(500).json({error:"Server error"});}
});
module.exports=router;

const QRCode=require("qrcode");
const UAParser=require("ua-parser-js");
const Url=require("../models/Url");
const BASE=()=>process.env.BASE_URL||"http://localhost:5001";
exports.createUrl=async(req,res,next)=>{
  try{
    const{originalUrl,customSlug,title,expiresAt,clickLimit,tags}=req.body;
    if(!originalUrl) return res.status(400).json({error:"originalUrl is required"});
    if(customSlug&&await Url.findOne({customSlug})) return res.status(409).json({error:"Custom slug taken"});
    const data={originalUrl,title,expiresAt,clickLimit,tags};
    if(customSlug)data.customSlug=customSlug;
    if(req.user)data.user=req.user._id;
    const url=await Url.create(data);
    const shortUrl=`${BASE()}/${url.effectiveCode}`;
    url.qrCode=await QRCode.toDataURL(shortUrl,{width:256,margin:2});
    await url.save();
    res.status(201).json({url:{...url.toJSON(),shortUrl}});
  }catch(err){next(err);}
};
exports.getUrls=async(req,res,next)=>{
  try{
    const{page=1,limit=9,search}=req.query;
    const query={user:req.user._id};
    if(search)query.$or=[{originalUrl:{$regex:search,$options:"i"}},{title:{$regex:search,$options:"i"}}];
    const skip=(Number(page)-1)*Number(limit);
    const[urls,total]=await Promise.all([Url.find(query).sort({createdAt:-1}).skip(skip).limit(Number(limit)).select("-clicks"),Url.countDocuments(query)]);
    res.json({urls:urls.map(u=>({...u.toJSON(),shortUrl:`${BASE()}/${u.effectiveCode}`})),pagination:{total,page:Number(page),pages:Math.ceil(total/Number(limit))}});
  }catch(err){next(err);}
};
exports.updateUrl=async(req,res,next)=>{
  try{
    const allowed=["title","isActive","expiresAt","clickLimit","tags"];
    const update={};allowed.forEach(k=>{if(req.body[k]!==undefined)update[k]=req.body[k];});
    const url=await Url.findOneAndUpdate({_id:req.params.id,user:req.user._id},update,{new:true}).select("-clicks");
    if(!url)return res.status(404).json({error:"Not found"});
    res.json({url:{...url.toJSON(),shortUrl:`${BASE()}/${url.effectiveCode}`}});
  }catch(err){next(err);}
};
exports.deleteUrl=async(req,res,next)=>{
  try{
    const url=await Url.findOneAndDelete({_id:req.params.id,user:req.user._id});
    if(!url)return res.status(404).json({error:"Not found"});
    res.json({message:"Deleted"});
  }catch(err){next(err);}
};
exports.trackClick=async(urlDoc,req)=>{
  try{
    const ua=new UAParser(req.headers["user-agent"]);
    const ip=req.ip||"unknown";
    const isUnique=!urlDoc.clicks.some(c=>c.ip===ip);
    urlDoc.clicks.push({ip,browser:ua.getBrowser().name||"Unknown",os:ua.getOS().name||"Unknown",device:ua.getDevice().type||"desktop",referer:req.headers.referer||"Direct"});
    urlDoc.totalClicks+=1;if(isUnique)urlDoc.uniqueClicks+=1;
    if(urlDoc.clicks.length>1000)urlDoc.clicks=urlDoc.clicks.slice(-1000);
    await urlDoc.save();
  }catch(e){console.error(e.message);}
};

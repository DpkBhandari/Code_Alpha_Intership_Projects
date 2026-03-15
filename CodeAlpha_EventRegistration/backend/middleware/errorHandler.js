module.exports=(err,_req,res,_next)=>{
  console.error(err);
  if(err.name==="ValidationError") return res.status(400).json({error:Object.values(err.errors).map(e=>e.message).join(". ")});
  if(err.code===11000) return res.status(409).json({error:`${Object.keys(err.keyValue)[0]} already exists`});
  if(err.name==="JsonWebTokenError") return res.status(401).json({error:"Invalid token"});
  if(err.name==="TokenExpiredError") return res.status(401).json({error:"Token expired"});
  res.status(err.status||500).json({error:err.message||"Server error"});
};

const router=require("express").Router();
const{protect,optionalAuth}=require("../middleware/auth");
const{createUrl,getUrls,updateUrl,deleteUrl}=require("../controllers/urlController");
router.post("/",optionalAuth,createUrl);
router.use(protect);
router.get("/",getUrls);
router.patch("/:id",updateUrl);
router.delete("/:id",deleteUrl);
module.exports=router;

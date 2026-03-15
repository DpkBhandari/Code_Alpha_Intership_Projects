const router=require("express").Router();
const{protect}=require("../middleware/auth");
const{apply,getMyApplications,getJobApplications,updateStatus}=require("../controllers/applicationController");
router.use(protect);
router.post("/:jobId",apply);
router.get("/my",getMyApplications);
router.get("/job/:jobId",getJobApplications);
router.patch("/:id/status",updateStatus);
module.exports=router;
